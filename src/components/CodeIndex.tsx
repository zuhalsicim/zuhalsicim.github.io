// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { PEERPUSH_ATLAS } from "../config.ts";
import { REPO_LABELS } from "../data/code-index.ts";
import { MORE_REPOS, type MoreRepo } from "../data/profile.ts";
import type { Lang } from "../data/types.ts";
import { STRINGS } from "../i18n.ts";

const groups = [
  {
    id: "vericore",
    name: "VeriCore",
    en: "Formal proofs in Lean and checks in Rust",
    de: "Formale Beweise in Lean und Prüfungen in Rust",
    tr: "Lean ispatları ve Rust kontrolleri",
  },
  {
    id: "physdeck",
    name: "PhysDeck",
    en: "Physics simulations, graphics and games",
    de: "Physiksimulationen, Grafik und Spiele",
    tr: "Fizik benzetimleri, grafikler ve oyunlar",
  },
  {
    id: "invaria",
    name: "Invaria",
    en: "Numerical checks and machine learning experiments",
    de: "Numerische Prüfungen und Experimente zum maschinellen Lernen",
    tr: "Sayısal kontroller ve makine öğrenmesi deneyleri",
  },
  {
    id: "other",
    name: "",
    en: "SQL, GPU computing, scientific software and more",
    de: "SQL, GPU-Programmierung, wissenschaftliche Software und mehr",
    tr: "SQL, GPU hesaplamaları, bilimsel yazılım ve diğerleri",
  },
];
const url = (r: MoreRepo) => r.href ?? "https://github.com/zuhalsicim/" + r.name;
const grouped: Record<string, MoreRepo[]> = {};
for (const repo of MORE_REPOS) {
  const key = groups.find((g) => g.id === new URL(url(repo)).pathname.split("/")[2])?.id ?? "other";
  (grouped[key] ??= []).push(repo);
}
export function CodeIndex({ lang }: { lang: Lang }) {
  const t = STRINGS[lang];
  return (
    <div id="more">
      <div className="index-heading">
        <h3>{t.moreRepos}</h3>
        <a href="https://github.com/zuhalsicim?tab=repositories">GitHub ↗</a>
      </div>
      {groups.map((g) => (
        <details className="fold" key={g.id}>
          <summary>
            <span>
              {g.name ||
                { en: "Other repositories", de: "Weitere Repositories", tr: "Diğer depolar" }[lang]}
              <span className="subline">{g[lang]}</span>
            </span>
          </summary>
          <ul className="repo-links">
            {grouped[g.id]?.map((repo) => (
              <li key={repo.name}>
                <a href={url(repo)}>{repo.name}</a>
                <p>
                  {(REPO_LABELS[repo.name] ?? repo.what)[lang]}{" "}
                  {repo.liveUrl && (
                    <a href={repo.liveUrl}>
                      {repo.liveUrl.startsWith("https://proof-api.") ? "API" : t.tryDemo} ↗
                    </a>
                  )}
                </p>
              </li>
            ))}
          </ul>
          {g.id === "invaria" && lang === "en" && (
            <>
              <p className="atlas-more">
                <a href="/blackwell-atlas/">Blackwell GPU precision atlas</a>
                {" · "}
                <a href="https://github.com/zuhalsicim/invaria/blob/main/benchmarks/BLACKWELL_GPU_VERIFICATION_STUDY.md">
                  Read the verification study
                </a>
              </p>
              <p className="launch-listing">
                <a href={PEERPUSH_ATLAS.href} target="_blank" rel="noopener">
                  <img
                    src={PEERPUSH_ATLAS.badgeUrl}
                    alt="Blackwell sm_120 Precision Atlas on PeerPush"
                    width={230}
                    height={65}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </a>
              </p>
            </>
          )}
        </details>
      ))}
    </div>
  );
}
