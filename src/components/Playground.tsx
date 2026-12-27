// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentType,
  type KeyboardEvent,
} from "react";
import type { Lang } from "../data/types.ts";
import {
  BADGE_IDS,
  getBadgesSnapshot,
  getServerBadgesSnapshot,
  subscribeBadges,
  unlockStoredBadge,
  type BadgeId,
} from "../lib/badges.ts";
import { useReducedMotion } from "../lib/motion.ts";
import { BugPuzzle } from "./BugPuzzle.tsx";

type TabId = "wind" | "float32" | "bugs" | "optics" | "qec";

const TAB_IDS: readonly TabId[] = ["wind", "float32", "bugs", "optics", "qec"];

interface LabProps {
  readonly lang: Lang;
  readonly onUnlockBadge: (id: BadgeId) => void;
}

interface ShellCopy {
  readonly title: string;
  readonly lede: string;
  readonly tablistLabel: string;
  readonly tabs: Readonly<Record<TabId, string>>;
  readonly badgesHeading: string;
  readonly badgesCount: string;
  readonly badgeUnlockedPrefix: string;
  readonly badges: Readonly<Record<BadgeId, { readonly name: string; readonly hint: string }>>;
  readonly previewHeading: string;
  readonly previewBody: string;
  readonly startFlow: string;
  readonly loading: string;
  readonly noJsFallback: string;
  readonly soundOff: string;
  readonly soundOn: string;
}

const SHELL_COPY: Readonly<Record<Lang, ShellCopy>> = {
  en: {
    title: "Interactive playground",
    lede: "Five live experiments behind my projects: sculpt a low-drag fairing in a fluid solver, freeze float32 diffusion, catch a silent bug, trigger optical FFT aliasing, and decode planar surface-code QEC errors.",
    tablistLabel: "Interactive labs",
    tabs: {
      wind: "Wind Tunnel",
      float32: "Float32 Freeze",
      bugs: "Spot the Bug",
      optics: "Optical Aliasing",
      qec: "QEC Surface Code",
    },
    badgesHeading: "Lab badges",
    badgesCount: "{count} / 7 badges unlocked",
    badgeUnlockedPrefix: "Badge unlocked:",
    badges: {
      streamliner: {
        name: "Streamliner",
        hint: "Reduce wind tunnel drag by at least 15% vs bare cargo.",
      },
      "beat-ai": {
        name: "Beat the AI",
        hint: "Beat the 27% AI fairing drag-reduction baseline in the wind tunnel.",
      },
      sculptor: {
        name: "Custom Sculptor",
        hint: "Draw or erase custom fairing cells on the wind tunnel canvas.",
      },
      precision: {
        name: "Precision Detective",
        hint: "Freeze at least 80% of float32 updates at 288 K or higher.",
      },
      "bug-hunter": {
        name: "Bug Hunter",
        hint: "Catch a real silent bug in PhiFlow #219 or mistral-common #529.",
      },
      "cliff-finder": {
        name: "Cliff Finder",
        hint: "Cross the 40.4 mm optical aliasing boundary and observe FFT wrap-around.",
      },
      "qec-decoder": {
        name: "QEC Decoder",
        hint: "Decode a multi-qubit surface-code error chain cleanly with zero logical error.",
      },
    },
    previewHeading: "2D Lattice-Boltzmann Wind Tunnel",
    previewBody:
      "Sculpt a nose cone and tapered tail around the red cargo block and watch the live vortex wake and drag meter respond.",
    startFlow: "Start flow",
    loading: "Loading simulation...",
    noJsFallback: "Enable JavaScript to run the live fluid, float32, bug, and optics labs.",
    soundOff: "Sound off",
    soundOn: "Sound on",
  },
  de: {
    title: "Interaktives Labor",
    lede: "Fünf Live-Experimente aus meinen Projekten: eine strömungsgünstige Verkleidung im Windkanal formen, float32 einfrieren, einen stillen Fehler finden, optisches FFT-Aliasing auslösen und Surface-Code-QEC-Fehler korrigieren.",
    tablistLabel: "Interaktive Labore",
    tabs: {
      wind: "Windkanal",
      float32: "Float32-Stillstand",
      bugs: "Fehler finden",
      optics: "Optik-Aliasing",
      qec: "QEC Surface Code",
    },
    badgesHeading: "Labor-Abzeichen",
    badgesCount: "{count} / 7 Abzeichen freigeschaltet",
    badgeUnlockedPrefix: "Abzeichen freigeschaltet:",
    badges: {
      streamliner: {
        name: "Stromlinie",
        hint: "Widerstand im Windkanal um mindestens 15 % senken.",
      },
      "beat-ai": {
        name: "KI geschlagen",
        hint: "Die 27 % Widerstandsreduktion der KI-Referenzform im Windkanal übertreffen.",
      },
      sculptor: {
        name: "Formgeber",
        hint: "Eigene Verkleidungszellen direkt im Windkanal zeichnen oder radieren.",
      },
      precision: {
        name: "Präzisionsdetektiv",
        hint: "Mindestens 80 % der float32-Updates bei 288 K oder höher einfrieren.",
      },
      "bug-hunter": {
        name: "Fehlerjäger",
        hint: "Einen echten stillen Fehler in PhiFlow #219 oder mistral-common #529 finden.",
      },
      "cliff-finder": {
        name: "Grenzgänger",
        hint: "Die Aliasing-Grenze von 40,4 mm überschreiten und FFT-Wrap-around beobachten.",
      },
      "qec-decoder": {
        name: "QEC-Decoder",
        hint: "Eine Mehr-Qubit-Fehlerkette im Surface Code ohne logischen Fehler korrigieren.",
      },
    },
    previewHeading: "2D-Lattice-Boltzmann-Windkanal",
    previewBody:
      "Formen Sie Nase und Heck um den roten Frachtblock und beobachten Sie Wirbelschleppe und Widerstand live.",
    startFlow: "Strömung starten",
    loading: "Simulation wird geladen...",
    noJsFallback:
      "Aktivieren Sie JavaScript, um die Live-Labore für Strömung, float32, Code-Fehler und Optik auszuführen.",
    soundOff: "Ton aus",
    soundOn: "Ton an",
  },
  tr: {
    title: "Etkileşimli laboratuvar",
    lede: "Projelerimin arkasındaki beş canlı deney: akışkan çözücüde düşük sürüklenmeli kaporta tasarlayın, float32 difüzyonunu dondurun, sessiz bir hatayı yakalayın, optik FFT örtüşmesini görün ve yüzey kodu QEC hatalarını çözün.",
    tablistLabel: "Etkileşimli laboratuvarlar",
    tabs: {
      wind: "Rüzgar Tüneli",
      float32: "Float32 Donması",
      bugs: "Hatayı Bul",
      optics: "Optik Örtüşme",
      qec: "QEC Yüzey Kodu",
    },
    badgesHeading: "Laboratuvar rozetleri",
    badgesCount: "{count} / 7 rozet açıldı",
    badgeUnlockedPrefix: "Rozet açıldı:",
    badges: {
      streamliner: {
        name: "Akış Ustası",
        hint: "Rüzgar tünelinde sürüklenmeyi çıplak yüke göre en az %15 azaltın.",
      },
      "beat-ai": {
        name: "AI'yi Geç",
        hint: "Rüzgar tünelinde %27 sürüklenme azaltımı taban çizgisini geçin.",
      },
      sculptor: {
        name: "Özel Tasarımcı",
        hint: "Rüzgar tüneli tuvalinde özel kaporta hücreleri çizin veya silin.",
      },
      precision: {
        name: "Hassasiyet Dedektifi",
        hint: "288 K veya üzerinde float32 güncellemelerinin en az %80'ini dondurun.",
      },
      "bug-hunter": {
        name: "Hata Avcısı",
        hint: "PhiFlow #219 veya mistral-common #529 içinde gerçek bir sessiz hatayı yakalayın.",
      },
      "cliff-finder": {
        name: "Sınır Kaşifi",
        hint: "40,4 mm optik örtüşme sınırını geçip FFT sarmalanmasını gözlemleyin.",
      },
      "qec-decoder": {
        name: "QEC Çözücü",
        hint: "Yüzey kodunda çok kübitli bir hata zincirini mantıksal hata olmadan çözün.",
      },
    },
    previewHeading: "2D Lattice-Boltzmann Rüzgar Tüneli",
    previewBody:
      "Kırmızı yük bloğu etrafında burun ve kuyruk şekillendirin, canlı girdap izi ile sürüklenme ölçerinin tepkisini izleyin.",
    startFlow: "Akışı başlat",
    loading: "Simülasyon yükleniyor...",
    noJsFallback:
      "Canlı akışkan, float32, kod hatası ve optik laboratuvarlarını çalıştırmak için JavaScript'i etkinleştirin.",
    soundOff: "Ses kapalı",
    soundOn: "Ses açık",
  },
};

export function Playground({ lang }: { readonly lang: Lang }) {
  const copy = SHELL_COPY[lang];
  const baseId = useId();
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [activeTab, setActiveTab] = useState<TabId>("wind");
  const badges = useSyncExternalStore(subscribeBadges, getBadgesSnapshot, getServerBadgesSnapshot);
  const [announcement, setAnnouncement] = useState("");
  const [windRequested, setWindRequested] = useState(false);
  const [soundOn, setSoundOn] = useState(false);

  // Open the wind tunnel on mount when the visitor arrives via a shared #fairing= link.
  useEffect(() => {
    if (typeof window === "undefined" || !window.location.hash.startsWith("#fairing=")) return;
    const rafId = window.requestAnimationFrame(() => {
      setWindRequested(true);
    });
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const [WindComp, setWindComp] = useState<ComponentType<LabProps> | null>(null);
  const [Float32Comp, setFloat32Comp] = useState<ComponentType<LabProps> | null>(null);
  const [OpticsComp, setOpticsComp] = useState<ComponentType<LabProps> | null>(null);
  const [QecComp, setQecComp] = useState<ComponentType<LabProps> | null>(null);

  const unlockBadge = useCallback(
    (id: BadgeId) => {
      if (unlockStoredBadge(id)) {
        setAnnouncement(`${copy.badgeUnlockedPrefix} ${copy.badges[id].name}`);
        if (soundOn) {
          void import("../lib/sound.ts").then((mod) => {
            mod.playCue("unlock");
          });
        }
      }
    },
    [copy.badgeUnlockedPrefix, copy.badges, soundOn],
  );

  // Auto-load Wind Tunnel only when scrolled into view (and not in reduced-motion mode).
  useEffect(() => {
    if (reducedMotion || windRequested) return;
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setWindRequested(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
    };
  }, [reducedMotion, windRequested]);

  useEffect(() => {
    let active = true;
    if (activeTab === "wind" && windRequested && !WindComp) {
      void import("./WindTunnelLab.tsx").then((mod) => {
        if (active) setWindComp(() => mod.WindTunnelLab);
      });
    } else if (activeTab === "float32" && !Float32Comp) {
      void import("./Float32Lab.tsx").then((mod) => {
        if (active) setFloat32Comp(() => mod.Float32Lab);
      });
    } else if (activeTab === "optics" && !OpticsComp) {
      void import("./OpticsLab.tsx").then((mod) => {
        if (active) setOpticsComp(() => mod.OpticsLab);
      });
    } else if (activeTab === "qec" && !QecComp) {
      void import("./QecLab.tsx").then((mod) => {
        if (active) setQecComp(() => mod.QecLab);
      });
    }
    return () => {
      active = false;
    };
  }, [activeTab, windRequested, WindComp, Float32Comp, OpticsComp, QecComp]);

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % TAB_IDS.length;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + TAB_IDS.length) % TAB_IDS.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = TAB_IDS.length - 1;
    else return;

    event.preventDefault();
    const nextTab = TAB_IDS[nextIndex] ?? "wind";
    setActiveTab(nextTab);
    tabRefs.current[nextIndex]?.focus();
  };

  const handleBugSolve = useCallback(
    (solvedCount: number) => {
      if (solvedCount > 0) unlockBadge("bug-hunter");
    },
    [unlockBadge],
  );

  const badgeCountText = copy.badgesCount.replace("{count}", String(badges.length));

  return (
    <section
      ref={sectionRef}
      id="playground"
      className="section-surface playground"
      aria-labelledby="playground-title"
    >
      <h2 id="playground-title">{copy.title}</h2>
      <p className="section-lede playground-lede">{copy.lede}</p>

      <div className="badge-tray" role="group" aria-label={copy.badgesHeading}>
        <div className="badge-tray-head">
          <span className="badge-tray-count">{badgeCountText}</span>
          <span className="badge-toast" role="status" aria-live="polite">
            {announcement}
          </span>
          <button
            type="button"
            className="sound-toggle needs-js"
            aria-pressed={soundOn}
            onClick={() => {
              const next = !soundOn;
              setSoundOn(next);
              if (next) {
                void import("../lib/sound.ts").then((mod) => {
                  mod.playCue("tick");
                });
              }
            }}
          >
            {soundOn ? copy.soundOn : copy.soundOff}
          </button>
        </div>
        <ul className="badge-list">
          {BADGE_IDS.map((id) => {
            const unlocked = badges.includes(id);
            const meta = copy.badges[id];
            return (
              <li
                key={id}
                className={unlocked ? "badge-pill is-unlocked" : "badge-pill"}
                title={meta.hint}
              >
                <span className="badge-dot" aria-hidden="true">
                  {unlocked ? "✓" : ""}
                </span>
                <span>{meta.name}</span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="playground-tabs needs-js" role="tablist" aria-label={copy.tablistLabel}>
        {TAB_IDS.map((id, index) => {
          const selected = activeTab === id;
          return (
            <button
              key={id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={`${baseId}-tab-${id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${id}`}
              tabIndex={selected ? 0 : -1}
              className="playground-tab"
              onClick={() => {
                setActiveTab(id);
                if (id === "wind" && !windRequested) setWindRequested(true);
              }}
              onKeyDown={(event) => {
                handleTabKeyDown(event, index);
              }}
            >
              {copy.tabs[id]}
            </button>
          );
        })}
      </div>

      <noscript>
        <p className="note">{copy.noJsFallback}</p>
      </noscript>

      <div
        id={`${baseId}-panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${activeTab}`}
        className="playground-panel needs-js"
      >
        {activeTab === "wind" &&
          (WindComp ? (
            <WindComp lang={lang} onUnlockBadge={unlockBadge} />
          ) : windRequested ? (
            <div className="lab-placeholder" role="status">
              {copy.loading}
            </div>
          ) : (
            <div className="lab-preview">
              <p className="lab-preview-title">{copy.previewHeading}</p>
              <p className="lab-preview-body">{copy.previewBody}</p>
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  setWindRequested(true);
                }}
              >
                {copy.startFlow}
              </button>
            </div>
          ))}

        {activeTab === "float32" &&
          (Float32Comp ? (
            <Float32Comp lang={lang} onUnlockBadge={unlockBadge} />
          ) : (
            <div className="lab-placeholder" role="status">
              {copy.loading}
            </div>
          ))}

        {activeTab === "bugs" && <BugPuzzle lang={lang} onSolve={handleBugSolve} />}

        {activeTab === "optics" &&
          (OpticsComp ? (
            <OpticsComp lang={lang} onUnlockBadge={unlockBadge} />
          ) : (
            <div className="lab-placeholder" role="status">
              {copy.loading}
            </div>
          ))}

        {activeTab === "qec" &&
          (QecComp ? (
            <QecComp lang={lang} onUnlockBadge={unlockBadge} />
          ) : (
            <div className="lab-placeholder" role="status">
              {copy.loading}
            </div>
          ))}
      </div>
    </section>
  );
}
