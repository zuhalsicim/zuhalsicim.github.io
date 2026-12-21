// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { useEffect, useState, useSyncExternalStore } from "react";
import type { BugCodeLine, BugPuzzleItem } from "../data/bug-puzzles-extra.ts";
import type { Lang, Localized } from "../data/types.ts";

const LINE_LABEL: Localized<string> = {
  en: "Line",
  de: "Zeile",
  tr: "Satır",
};

const UI_COPY: Localized<{
  readonly progress: string;
  readonly thisWeek: string;
  readonly firstTry: string;
  readonly copyScore: string;
  readonly copied: string;
  readonly shareTitle: string;
  readonly shareFirstTry: string;
  readonly counterexampleLabel: string;
  readonly sourceLabel: string;
  readonly loadMore: string;
}> = {
  en: {
    progress: "Solved {solved} / {total} · First try: {first}",
    thisWeek: "Featured this week",
    firstTry: "First try",
    copyScore: "Copy score grid",
    copied: "Score copied",
    shareTitle: "Bug Hunt",
    shareFirstTry: "first try",
    counterexampleLabel: "Failing input:",
    sourceLabel: "Verified source",
    loadMore: "Loading 4 more real bugs...",
  },
  de: {
    progress: "Gelöst {solved} / {total} · Erster Versuch: {first}",
    thisWeek: "Rätsel der Woche",
    firstTry: "Erster Versuch",
    copyScore: "Ergebnis kopieren",
    copied: "Kopiert",
    shareTitle: "Bug-Suche",
    shareFirstTry: "erster Versuch",
    counterexampleLabel: "Gegenbeispiel:",
    sourceLabel: "Geprüfte Quelle",
    loadMore: "Lade 4 weitere echte Bugs...",
  },
  tr: {
    progress: "Çözülen {solved} / {total} · İlk deneme: {first}",
    thisWeek: "Bu haftanın sorusu",
    firstTry: "İlk deneme",
    copyScore: "Skor tablosunu kopyala",
    copied: "Kopyalandı",
    shareTitle: "Hata Avı",
    shareFirstTry: "ilk deneme",
    counterexampleLabel: "Hatalı girdi:",
    sourceLabel: "Doğrulanmış kaynak",
    loadMore: "4 gerçek hata daha yükleniyor...",
  },
};

const BASE_PUZZLES: readonly BugPuzzleItem[] = [
  {
    id: "rk4",
    title: {
      en: "Puzzle 1: fluid.incompressible_rk4 (PhiFlow #219)",
      de: "Rätsel 1: fluid.incompressible_rk4 (PhiFlow #219)",
      tr: "Bulmaca 1: fluid.incompressible_rk4 (PhiFlow #219)",
    },
    prompt: {
      en: "All smoke tests pass. Click the line that quietly drops fourth-order accuracy to third order.",
      de: "Alle Smoke-Tests bestehen. Klicken Sie auf die Zeile, die stillschweigend von vierter auf dritte Konvergenzordnung abfällt.",
      tr: "Tüm duman testleri geçiyor. Dördüncü mertebe doğruluğu sessizce üçüncü mertebeye düşüren satıra tıklayın.",
    },
    lines: [
      {
        text: "rhs1 = rhs(v)",
        hint: {
          en: "Stage 1 evaluates the initial slope at v. That is standard RK4.",
          de: "Stufe 1 wertet die Anfangssteigung bei v aus. Das ist reguläres RK4.",
          tr: "1. aşama v noktasındaki başlangıç eğimini hesaplar. Bu standart RK4.",
        },
      },
      {
        text: "v2 = make_incompressible(v + 0.5 * dt * rhs1)",
        hint: {
          en: "Midpoint update using rhs1 is correct.",
          de: "Der Mittelpunktschritt mit rhs1 ist korrekt.",
          tr: "rhs1 ile yapılan orta nokta güncellemesi doğru.",
        },
      },
      {
        text: "rhs2 = rhs(v2)",
        hint: {
          en: "Stage 2 evaluates the slope at the first midpoint.",
          de: "Stufe 2 wertet die Steigung am ersten Mittelpunkt aus.",
          tr: "2. aşama ilk orta noktadaki eğimi hesaplar.",
        },
      },
      {
        text: "v3 = make_incompressible(v + 0.5 * dt * rhs2)",
        hint: {
          en: "Second midpoint update using rhs2 is correct.",
          de: "Der zweite Mittelpunktschritt mit rhs2 ist korrekt.",
          tr: "rhs2 ile yapılan ikinci orta nokta güncellemesi doğru.",
        },
      },
      {
        text: "rhs3 = rhs(v3)",
        hint: {
          en: "Stage 3 evaluates the slope at the second midpoint.",
          de: "Stufe 3 wertet die Steigung am zweiten Mittelpunkt aus.",
          tr: "3. aşama ikinci orta noktadaki eğimi hesaplar.",
        },
      },
      {
        text: "v4 = make_incompressible(v + dt * rhs2)",
        bug: true,
        hint: {
          en: "Found it.",
          de: "Gefunden.",
          tr: "Buldunuz.",
        },
      },
      {
        text: "rhs4 = rhs(v4)",
        hint: {
          en: "Stage 4 calls rhs on v4; look one line above at how v4 was built.",
          de: "Stufe 4 ruft rhs auf v4 auf; prüfen Sie eine Zeile darüber, wie v4 berechnet wurde.",
          tr: "4. aşama v4 üzerinde rhs çağırıyor; v4'ün bir satır yukarıda nasıl kurulduğuna bakın.",
        },
      },
      {
        text: "v_next = v + (dt / 6.0) * (rhs1 + 2 * rhs2 + 2 * rhs3 + rhs4)",
        hint: {
          en: "The 1-2-2-1 Simpson weights are standard RK4; the error enters earlier.",
          de: "Die 1-2-2-1-Simpson-Gewichte sind reguläres RK4; der Fehler tritt früher auf.",
          tr: "1-2-2-1 Simpson ağırlıkları standart RK4'tür; hata daha önce giriyor.",
        },
      },
    ],
    explanation: {
      en: "Line 6 updates v4 with rhs2 instead of rhs3. Every simulation finishes cleanly, yet halving dt shows temporal convergence order 3.05 instead of 4. Switching to rhs3 restored 4.06 (merged in tum-pbs/PhiFlow#219).",
      de: "Zeile 6 aktualisiert v4 mit rhs2 statt rhs3. Jede Simulation läuft sauber durch, doch beim Halbieren von dt sinkt die zeitliche Konvergenzordnung auf 3,05 statt 4. Der Wechsel auf rhs3 stellte 4,06 wieder her (gemerged in tum-pbs/PhiFlow#219).",
      tr: "6. satır v4'ü rhs3 yerine rhs2 ile güncelliyor. Her simülasyon hatasız tamamlanıyor, ancak dt yarıya indirildiğinde zaman yakınsama mertebesi 4 yerine 3,05 çıkıyor. rhs3'e geçmek mertebeyi 4,06'ya geri getirdi (tum-pbs/PhiFlow#219 içinde merge edildi).",
    },
    counterexample: {
      en: "Halving dt on a smooth 2D vortex: measured order 3.05 before fix, 4.06 after switching rhs2 -> rhs3.",
      de: "Halbieren von dt bei einem glatten 2D-Wirbel: gemessene Ordnung 3,05 vor dem Fix, 4,06 nach rhs2 -> rhs3.",
      tr: "Düzgün 2D girdapta dt yarıya indirildiğinde: düzeltme öncesi mertebe 3,05, rhs2 -> rhs3 sonrası 4,06.",
    },
    sourceUrl: "https://github.com/tum-pbs/PhiFlow/pull/219",
  },
  {
    id: "pcm24",
    title: {
      en: "Puzzle 2: OpenAI WAV converter (mistral-common #529)",
      de: "Rätsel 2: OpenAI-WAV-Konverter (mistral-common #529)",
      tr: "Bulmaca 2: OpenAI WAV dönüştürücüsü (mistral-common #529)",
    },
    prompt: {
      en: "The exported WAV stays playable and passes format checks. Click the line that zeros out 2^-20 samples.",
      de: "Die exportierte WAV-Datei bleibt abspielbar und besteht Formatprüfungen. Klicken Sie auf die Zeile, die Samples um 2^-20 auf Null setzt.",
      tr: "Dışa aktarılan WAV çalınabilir kalıyor ve biçim kontrollerinden geçiyor. 2^-20 düzeyindeki örnekleri sıfırlayan satıra tıklayın.",
    },
    lines: [
      {
        text: "with sf.SoundFile(io.BytesIO(raw_bytes)) as f:",
        hint: {
          en: "Opening the WAV in memory preserves header metadata.",
          de: "Das Öffnen der WAV-Datei im Speicher behält die Header-Metadaten bei.",
          tr: "WAV dosyasını bellekte açmak başlık üstverisini korur.",
        },
      },
      {
        text: "    samples = f.read(dtype='float32')",
        hint: {
          en: "IEEE float32 has 24 bits of significand precision, so 24-bit PCM fits exactly.",
          de: "IEEE float32 hat 24 Bit Mantissenpräzision, sodass 24-Bit-PCM exakt hineinpasst.",
          tr: "IEEE float32, 24 bitlik anlamlı basamak hassasiyetine sahip olduğu için 24-bit PCM tam sığar.",
        },
      },
      {
        text: "    rate, fmt = f.samplerate, f.format",
        hint: {
          en: "Reading samplerate and format is fine, though notice what metadata was not kept.",
          de: "samplerate und format zu lesen ist in Ordnung; achten Sie darauf, welche Metadaten fehlen.",
          tr: "samplerate ve format değerlerini okumak doğru, ancak hangi üstverinin saklanmadığına dikkat edin.",
        },
      },
      {
        text: "buffer = io.BytesIO()",
        hint: {
          en: "Allocating an output buffer does not alter sample values.",
          de: "Das Anlegen eines Ausgabepuffers verändert keine Sample-Werte.",
          tr: "Çıktı tamponu ayırmak örnek değerlerini değiştirmez.",
        },
      },
      {
        text: "sf.write(buffer, samples, rate, format=fmt)",
        bug: true,
        hint: {
          en: "Found it.",
          de: "Gefunden.",
          tr: "Buldunuz.",
        },
      },
      {
        text: "buffer.seek(0)",
        hint: {
          en: "Rewinding the buffer cursor happens after encoding.",
          de: "Das Zurücksetzen des Pufferzeigers erfolgt erst nach dem Kodieren.",
          tr: "Tampon imlecini başa almak kodlamadan sonra gerçekleşir.",
        },
      },
    ],
    explanation: {
      en: "Line 5 calls sf.write without forwarding subtype=f.subtype, so soundfile defaults WAV output to PCM_16. Samples around 2^-20 round to 0.0 or jump to 32x their true amplitude (fixed in mistralai/mistral-common#529).",
      de: "Zeile 5 ruft sf.write ohne subtype=f.subtype auf, sodass soundfile für WAV standardmäßig PCM_16 wählt. Samples um 2^-20 werden auf 0,0 gerundet oder auf das 32-Fache ihrer echten Amplitude angehoben (behoben in mistralai/mistral-common#529).",
      tr: "5. satır sf.write çağrısında subtype=f.subtype bilgisini iletmiyor; bu yüzden soundfile WAV çıktısını varsayılan olarak PCM_16'ya düşürüyor. 2^-20 civarındaki örnekler 0,0'a yuvarlanıyor veya gerçek genliklerinin 32 katına sıçrıyor (mistralai/mistral-common#529 içinde düzeltildi).",
    },
    counterexample: {
      en: "24-bit PCM input sample 2^-20: silently written as 0.0 or quantized to 32x amplitude under PCM_16 default.",
      de: "24-Bit-PCM-Sample 2^-20: stillschweigend als 0,0 geschrieben oder unter PCM_16 auf 32x quantisiert.",
      tr: "24-bit PCM giriş örneği 2^-20: varsayılan PCM_16 altında sessizce 0,0 veya 32x genliğe yuvarlanır.",
    },
    sourceUrl: "https://github.com/mistralai/mistral-common/pull/529",
  },
];

const PROGRESS_KEY = "bug-puzzle-progress-v1";

interface ProgressState {
  readonly solved: Record<string, number>;
  readonly attempts: Record<string, number>;
}

const EMPTY_PROGRESS: ProgressState = { solved: {}, attempts: {} };
let cachedProgressRaw: string | null | undefined;
let cachedProgress: ProgressState = EMPTY_PROGRESS;
const progressListeners = new Set<() => void>();

function getProgressSnapshot(): ProgressState {
  if (typeof window === "undefined") return EMPTY_PROGRESS;
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (raw === cachedProgressRaw) return cachedProgress;
    cachedProgressRaw = raw;
    if (!raw) {
      cachedProgress = EMPTY_PROGRESS;
      return cachedProgress;
    }
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) {
      cachedProgress = EMPTY_PROGRESS;
      return cachedProgress;
    }
    const rec = parsed as { solved?: Record<string, number>; attempts?: Record<string, number> };
    cachedProgress = {
      solved: rec.solved && typeof rec.solved === "object" ? rec.solved : {},
      attempts: rec.attempts && typeof rec.attempts === "object" ? rec.attempts : {},
    };
    return cachedProgress;
  } catch {
    return EMPTY_PROGRESS;
  }
}

function getServerProgressSnapshot(): ProgressState {
  return EMPTY_PROGRESS;
}

function subscribeProgress(listener: () => void): () => void {
  progressListeners.add(listener);
  if (typeof window === "undefined") {
    return () => {
      progressListeners.delete(listener);
    };
  }
  const onStorage = (event: StorageEvent) => {
    if (event.key === PROGRESS_KEY || event.key === null) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    progressListeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function writeProgress(state: ProgressState): void {
  const serialized = JSON.stringify(state);
  cachedProgressRaw = serialized;
  cachedProgress = state;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(PROGRESS_KEY, serialized);
    } catch {
      // Ignore storage quota or private-mode errors.
    }
  }
  for (const listener of progressListeners) listener();
}

function weeklyFeaturedIndex(total: number): number {
  const weekNumber = Math.floor(Date.now() / 604_800_000);
  return total > 0 ? weekNumber % total : 0;
}

export function BugPuzzle({
  lang = "en",
  onSolve,
}: {
  readonly lang?: Lang;
  readonly onSolve?: (solvedCount: number) => void;
}) {
  const ui = UI_COPY[lang];
  const [extra, setExtra] = useState<readonly BugPuzzleItem[] | null>(null);
  const [featuredIdx, setFeaturedIdx] = useState<number | null>(null);
  const [selected, setSelected] = useState<Record<string, number>>({});
  const progress = useSyncExternalStore(
    subscribeProgress,
    getProgressSnapshot,
    getServerProgressSnapshot,
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    void import("../data/bug-puzzles-extra.ts").then((mod) => {
      if (!active) return;
      setExtra(mod.EXTRA_PUZZLES);
      setFeaturedIdx(weeklyFeaturedIndex(BASE_PUZZLES.length + mod.EXTRA_PUZZLES.length));
    });
    return () => {
      active = false;
    };
  }, []);

  const puzzles = extra ? [...BASE_PUZZLES, ...extra] : BASE_PUZZLES;

  const solvedCount = puzzles.filter((p) => {
    const pick = selected[p.id];
    const pickedBug = pick !== undefined && p.lines[pick]?.bug === true;
    return pickedBug || progress.solved[p.id] !== undefined;
  }).length;

  const firstTryCount = puzzles.filter((p) => progress.solved[p.id] === 1).length;

  const handleCopyScore = async () => {
    const marks = puzzles
      .map((p) => {
        const tries = progress.solved[p.id];
        if (tries === 1) return "🟩";
        if (tries !== undefined) return "🟨";
        return "⬜";
      })
      .join("");
    const text = `${ui.shareTitle} ${String(solvedCount)}/${String(puzzles.length)} (${String(firstTryCount)} ${ui.shareFirstTry}) ${marks}\nhttps://zuhalsicimkaradavut.com/#playground`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => {
        setCopied(false);
      }, 1800);
    } catch {
      // Ignore clipboard denials in restricted contexts.
    }
  };

  return (
    <div className="bug-puzzle">
      <div className="bug-puzzle-bar">
        <span className="bug-puzzle-progress">
          {ui.progress
            .replace("{solved}", String(solvedCount))
            .replace("{total}", String(puzzles.length))
            .replace("{first}", String(firstTryCount))}
        </span>
        <button
          type="button"
          className="lab-btn bug-copy-btn"
          onClick={() => {
            void handleCopyScore();
          }}
        >
          {copied ? ui.copied : ui.copyScore}
        </button>
      </div>

      {puzzles.map((puzzle, pIndex) => {
        const picked = selected[puzzle.id];
        const chosenLine: BugCodeLine | undefined =
          picked === undefined ? undefined : puzzle.lines[picked];
        const storedTries = progress.solved[puzzle.id];
        const solved = chosenLine?.bug === true || storedTries !== undefined;
        const isFeatured = pIndex === featuredIdx;
        return (
          <div key={puzzle.id} className="bug-puzzle-card">
            <div className="bug-puzzle-head">
              <p className="bug-puzzle-title">{puzzle.title[lang]}</p>
              <span className="bug-puzzle-tags">
                {isFeatured && <span className="bug-tag">{ui.thisWeek}</span>}
                {storedTries === 1 && <span className="bug-tag is-ok">{ui.firstTry}</span>}
              </span>
            </div>
            <p className="bug-puzzle-prompt">{puzzle.prompt[lang]}</p>
            <ol className="bug-puzzle-code">
              {puzzle.lines.map((line, index) => {
                const isPicked = picked === index;
                const stateClass = isPicked
                  ? line.bug
                    ? " is-correct"
                    : " is-wrong"
                  : storedTries !== undefined && line.bug
                    ? " is-correct"
                    : "";
                return (
                  <li key={line.text}>
                    <button
                      type="button"
                      className={`bug-puzzle-line${stateClass}`}
                      aria-pressed={isPicked}
                      onClick={() => {
                        const nextSelected = { ...selected, [puzzle.id]: index };
                        setSelected(nextSelected);
                        const prevAttempts = progress.attempts[puzzle.id] ?? 0;
                        const nextAttempts = prevAttempts + 1;
                        const alreadySolved = progress.solved[puzzle.id];
                        const nextProgress: ProgressState = {
                          attempts: { ...progress.attempts, [puzzle.id]: nextAttempts },
                          solved:
                            line.bug === true && alreadySolved === undefined
                              ? { ...progress.solved, [puzzle.id]: nextAttempts }
                              : progress.solved,
                        };
                        writeProgress(nextProgress);

                        if (onSolve) {
                          const totalSolved = puzzles.filter((p) => {
                            const pick = nextSelected[p.id];
                            return (
                              (pick !== undefined && p.lines[pick]?.bug === true) ||
                              nextProgress.solved[p.id] !== undefined
                            );
                          }).length;
                          if (totalSolved > 0) onSolve(totalSolved);
                        }
                      }}
                    >
                      <span className="bug-puzzle-num" aria-hidden="true">
                        {index + 1}
                      </span>
                      <code>{line.text}</code>
                    </button>
                  </li>
                );
              })}
            </ol>
            {chosenLine && (
              <p
                className={`bug-puzzle-feedback ${chosenLine.bug === true ? "is-correct" : "is-wrong"}`}
                role="status"
              >
                {chosenLine.bug === true
                  ? puzzle.explanation[lang]
                  : `${LINE_LABEL[lang]} ${String((picked ?? 0) + 1)}: ${chosenLine.hint[lang]}`}
              </p>
            )}
            {!chosenLine && solved && (
              <p className="bug-puzzle-feedback is-correct" role="status">
                {puzzle.explanation[lang]}
              </p>
            )}
            {solved && puzzle.counterexample && (
              <p className="bug-puzzle-counterexample">
                <strong>{ui.counterexampleLabel}</strong> {puzzle.counterexample[lang]}
                {puzzle.sourceUrl && (
                  <>
                    {" "}
                    <a href={puzzle.sourceUrl}>{ui.sourceLabel} →</a>
                  </>
                )}
              </p>
            )}
          </div>
        );
      })}

      {extra === null && (
        <p className="note" role="status">
          {ui.loadMore}
        </p>
      )}
    </div>
  );
}
