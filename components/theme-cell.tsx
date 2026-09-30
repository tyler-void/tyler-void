"use client";

import * as React from "react";

type Theme = "night" | "paper";

const KEY = "nn-theme";
const root = () => document.documentElement;
const current = (): Theme => (root().dataset.theme === "paper" ? "paper" : "night");

/* The theme lives on <html data-theme>, set before paint by the layout script; watch it there. */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(root(), { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

function stored(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

/* A Masthead cell that switches NIGHT / PAPER and remembers the choice in nn-theme. */
export function ThemeCell() {
  const theme = React.useSyncExternalStore(subscribe, current, () => null);

  // Until the reader chooses, follow the system preference as it changes.
  React.useEffect(() => {
    const light = matchMedia("(prefers-color-scheme: light)");
    const follow = () => {
      if (!stored()) root().dataset.theme = light.matches ? "paper" : "night";
    };
    light.addEventListener("change", follow);
    return () => light.removeEventListener("change", follow);
  }, []);

  const toggle = () => {
    const next: Theme = current() === "paper" ? "night" : "paper";
    root().dataset.theme = next;
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // Private mode: the switch still works for this page view.
    }
  };

  return (
    <button type="button" className="nn-mast__cell tv-theme" onClick={toggle}>
      <span className="nn-mast__ref" aria-hidden="true">D4</span>
      <span className="nn-mast__label tv-theme__words">
        <span data-word="night">Night</span>
        <span className="tv-theme__slash"> / </span>
        <span data-word="paper">Paper</span>
      </span>
      {theme ? <span className="nn-sr">, theme: {theme}</span> : null}
    </button>
  );
}
