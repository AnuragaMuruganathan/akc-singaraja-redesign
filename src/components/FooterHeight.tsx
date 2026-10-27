"use client";

import { useEffect } from "react";

/**
 * Publishes the footer's height as --footer-h on <html>, so the last section
 * can be exactly "one screen minus the footer" and the two fill a screen together.
 */
export function FooterHeight() {
  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const root = document.documentElement;
    const observer = new ResizeObserver(([entry]) => {
      root.style.setProperty("--footer-h", `${entry.borderBoxSize[0].blockSize}px`);
    });
    observer.observe(footer);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--footer-h");
    };
  }, []);
  return null;
}
