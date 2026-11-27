import { createElement, lazy, type ComponentType } from "react";

type PageModule = { default: ComponentType };

export type LazyPage = ComponentType & { preload: () => Promise<void> };

/**
 * A route component loaded as its own chunk. Once `preload()` has resolved it renders synchronously,
 * so neither the prerender nor the browser's first (hydration) render ever suspends — both produce
 * the same markup and React keeps the prerendered HTML instead of throwing it away.
 */
export function lazyPage(load: () => Promise<PageModule>): LazyPage {
  let Loaded: ComponentType | null = null;
  const loadAndKeep = () =>
    load().then((mod) => {
      Loaded = mod.default;
      return mod;
    });
  const Lazy = lazy(loadAndKeep);
  return Object.assign(() => createElement(Loaded ?? Lazy), {
    preload: () => loadAndKeep().then(() => undefined),
  });
}
