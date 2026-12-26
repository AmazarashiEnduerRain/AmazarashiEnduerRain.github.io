"use client";

import { useEffect } from "react";

// Keep direct links to works usable inside both native disclosures.
export function WorkAnchor() {
  useEffect(() => {
    function reveal() {
      let id;
      try {
        id = decodeURIComponent(window.location.hash.slice(1));
      } catch {
        return;
      }
      if (!id) return;
      const work = document.getElementById(id);
      if (!(work instanceof HTMLDetailsElement)) return;
      const creator = work.closest<HTMLDetailsElement>("details.creator");
      if (!creator) return;
      creator.open = true;
      work.open = true;
      work.querySelector("summary")?.focus({ preventScroll: true });
      work.scrollIntoView({ block: "center" });
    }

    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);
  return null;
}
