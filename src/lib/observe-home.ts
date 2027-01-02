// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

/** Only load the archive controls and the interactive rule table near the end of the page. */
export function observeHome() {
  const target = document.getElementById("rule-30");
  if (!target) return;
  const load = () =>
    void import("./reading-tools.ts").then(({ enhanceReading }) => {
      enhanceReading(target);
    });
  if (!("IntersectionObserver" in window)) {
    load();
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();
        load();
      }
    },
    { rootMargin: "700px" },
  );
  observer.observe(target);
  const openSource = document.getElementById("open-source");
  if (openSource) observer.observe(openSource);
}
