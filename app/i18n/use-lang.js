"use client";

import { useCallback, useSyncExternalStore } from "react";
import { LANG_KEY } from "./lang-script";
import { revealFrom } from "./view-transition";

// Idioma do site inteiro (pt ou en), no mesmo molde do tema (use-theme.js):
// a escolha fica no navegador (localStorage "lang") e vira data-lang no <html>.
// O HTML exportado sai em português; no navegador, o React troca para o idioma escolhido.

const listeners = new Set();
const read = () => (document.documentElement.dataset.lang === "en" ? "en" : "pt");
const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export function setLang(next) {
  const root = document.documentElement;
  root.dataset.lang = next;
  root.lang = next === "en" ? "en" : "pt-BR";
  try { localStorage.setItem(LANG_KEY, next); } catch { /* navegação privada: vale só nesta página */ }
  listeners.forEach((listener) => listener());
}

export function useLang() {
  return useSyncExternalStore(subscribe, read, () => "pt");
}

/** Troca de idioma com o círculo saindo do botão clicado. */
export function useSetLang() {
  return useCallback((next, event) => {
    if (read() === next) return;
    revealFrom(event, () => setLang(next));
  }, []);
}

/** Par de textos: L("Olá", "Hello"). Use em listas fora dos componentes; o t() escolhe. */
export const L = (pt, en) => ({ pt, en });

/**
 * t("Olá", "Hello") devolve o texto do idioma atual.
 * t(L("Olá", "Hello")) também funciona; qualquer outro valor volta como veio.
 */
export function useT() {
  const lang = useLang();
  return useCallback((a, b) => {
    if (b !== undefined) return lang === "en" ? b : a;
    if (a && typeof a === "object" && "pt" in a && "en" in a) return a[lang];
    return a;
  }, [lang]);
}
