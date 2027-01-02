// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { createRoot } from "react-dom/client";
import { useState } from "react";
import type { Lang } from "../data/types.ts";
import { unlockStoredBadge } from "../lib/badges.ts";
import { Float32Lab } from "./Float32Lab.tsx";
import { OpticsLab } from "./OpticsLab.tsx";
import { WindTunnelLab } from "./WindTunnelLab.tsx";

const results = {
  en: [
    "Recorded test results",
    "Cases that failed a physics check",
    "Undertrained",
    "The full-precision network passed the release criteria. One test case failed a physics check.",
    "Both accuracy tests passed. The most frequent failure was a cold spot away from the wall.",
    "The undertrained network failed at least one physics check on every test case.",
  ],
  de: [
    "Messergebnisse",
    "Fälle mit verletzten physikalischen Bedingungen",
    "Zu kurz trainiert",
    "Das Modell in voller Genauigkeit erfüllte die Freigabekriterien. Ein Fall verletzte eine physikalische Bedingung.",
    "Beide Genauigkeitstests bestanden. Meist lag der kälteste Punkt abseits der Wand.",
    "Das zu kurz trainierte Modell verletzte in jedem Fall mindestens eine Bedingung.",
  ],
  tr: [
    "Kaydedilmiş sonuçlar",
    "Fizik kontrolünü geçemeyen örnekler",
    "Eksik eğitim",
    "Tam hassasiyetli model sürüm koşullarını sağladı. Bir örnek fizik kontrolünden geçemedi.",
    "İki doğruluk testi de geçti. En yaygın sorun en soğuk noktanın duvardan uzakta olmasıydı.",
    "Yeterince eğitilmemiş model her örnekte en az bir fizik kontrolünden kaldı.",
  ],
} as const;
function Cooling({ lang }: { lang: Lang }) {
  const [choice, set] = useState(1);
  const copy = results[lang],
    n = [1, 749, 1000][choice] ?? 749;
  return (
    <div className="cooling-study">
      <p className="eyebrow">{copy[0]}</p>
      <p>{copy[1]}</p>
      <div className="link-row">
        {["Float32", "Int8", copy[2]].map((label, i) => (
          <button
            type="button"
            className="lab-btn"
            aria-pressed={choice === i}
            key={label}
            onClick={() => {
              set(i);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <strong>
          {n.toLocaleString(lang)} / {(1000).toLocaleString(lang)}
        </strong>
        <progress value={n} max={1000} aria-label={copy[1]} />
        <p>{copy[choice + 3]}</p>
      </div>
      <a href="https://github.com/zuhalsicim/cooling-surrogate/blob/b345d258e6c71d80317ef280a71a3ebc0e884cf0/results/evaluation.json">
        evaluation.json ↗
      </a>
    </div>
  );
}
export function mountTrial(panel: HTMLElement, id: string) {
  const locale = panel.dataset.lang;
  const lang = locale === "tr" || locale === "de" ? locale : "en";
  const Lab =
    id === "tunnel-taught"
      ? WindTunnelLab
      : id === "differentiable-optics"
        ? OpticsLab
        : Float32Lab;
  const root = createRoot(panel);
  root.render(
    id === "cooling-surrogate" ? (
      <Cooling lang={lang} />
    ) : (
      <Lab lang={lang} onUnlockBadge={unlockStoredBadge} />
    ),
  );
  return () => {
    root.unmount();
  };
}
