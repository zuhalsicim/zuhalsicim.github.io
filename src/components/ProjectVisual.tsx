// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import type { Lang, Localized, ProjectSlug } from "../data/types.ts";

const illustrations: Readonly<Record<ProjectSlug, Localized<string>>> = {
  "tunnel-taught": {
    en: "Streamlines curl into vortices behind a shell wrapped around a cube.",
    de: "Hinter der Hülle eines Würfels rollen sich die Strömungslinien zu Wirbeln auf.",
    tr: "Bir küpü saran kabuğun arkasında akış çizgileri girdaplara dönüşüyor.",
  },
  "mixed-precision-stencils": {
    en: "A feather rests on a digital scale that still reads zero.",
    de: "Auf der Digitalwaage liegt eine Feder. Die Anzeige bleibt bei null.",
    tr: "Dijital terazinin üzerinde bir tüy var. Ekran hâlâ sıfırı gösteriyor.",
  },
  "cooling-surrogate": {
    en: "A jagged red line from a heat source meets a filter. A smooth blue curve emerges.",
    de: "Eine gezackte rote Linie aus einer Wärmequelle trifft auf einen Filter. Dahinter verläuft eine glatte blaue Kurve.",
    tr: "Isı kaynağından çıkan kırmızı zikzak, filtreden sonra düzgün bir mavi eğriye dönüşüyor.",
  },
  "differentiable-optics": {
    en: "A laser beam spreads into wavefronts and converges on a detector.",
    de: "Ein Laserstrahl breitet sich in Wellenfronten aus und wird auf einem Detektor gebündelt.",
    tr: "Lazer ışını dalga cepheleri hâlinde yayılıp bir algılayıcı üzerinde odaklanıyor.",
  },
  "tenant-guard": {
    en: "A guard shines a light on someone crossing between separate rooms.",
    de: "Ein Wächter beleuchtet eine Person auf dem Steg zwischen getrennten Räumen.",
    tr: "Bir nöbetçi ayrı odalar arasındaki geçitten yürüyen birine ışık tutuyor.",
  },
  "cancel-before-synthesis": {
    en: "A red tangle crosses parallel lines on one side of two opposing blue shapes. The lines on the other side are clear.",
    de: "Ein rotes Knäuel überlagert parallele Linien. Hinter zwei blauen Formen verlaufen die Linien frei.",
    tr: "Kırmızı bir düğüm paralel çizgileri kaplıyor. İki mavi şeklin ardından çizgiler açıkça görülüyor.",
  },
  "release-gate": {
    en: "An open green door, a hazy amber doorway and a barred red door show three possible release decisions.",
    de: "Eine offene grüne Tür, ein trüber gelber Durchgang und eine gesperrte rote Tür stehen für drei mögliche Freigabeentscheidungen.",
    tr: "Açık yeşil kapı, puslu sarı geçit ve kapalı kırmızı kapı üç olası yayın kararını gösteriyor.",
  },
  "table-aware-chunking": {
    en: "A crack runs through a table in a document and splits the last rows into fragments.",
    de: "Ein Riss läuft quer durch eine Tabelle im Dokument und zerteilt die letzten Zeilen.",
    tr: "Belgedeki tabloyu boydan boya geçen bir çatlak son satırları parçalıyor.",
  },
  "how-many-questions": {
    en: "A few marked answers sit beside a large circle filled with tiny A+ grades.",
    de: "Neben wenigen angekreuzten Antworten steht ein großer Kreis voller kleiner Bestnoten.",
    tr: "Birkaç işaretli yanıtın yanında küçük A+ notlarıyla dolu büyük bir daire var.",
  },
  "sql-under-compression": {
    en: "A small cube beside a large disk tips the scales against a cylinder.",
    de: "Ein kleiner Würfel und eine große Scheibe wiegen zusammen mehr als ein Zylinder.",
    tr: "Bir kefedeki küçük küp ve büyük disk, diğer kefedeki silindirden ağır geliyor.",
  },
  "spec-decode-under-load": {
    en: "A blue lane bends around a queue of red blocks while a green lane runs straight ahead.",
    de: "Eine blaue Spur weicht einer Reihe roter Blöcke aus. Die grüne Spur verläuft geradeaus.",
    tr: "Mavi şerit kırmızı blok sırasının çevresinden dolanırken yeşil şerit dümdüz ilerliyor.",
  },
  "int4-gemv-cuda": {
    en: "Small green diamonds flow through one channel while larger red blocks bunch up in the other.",
    de: "Kleine grüne Rauten fließen durch einen Kanal. Im anderen stauen sich größere rote Blöcke.",
    tr: "Bir kanaldan küçük yeşil eşkenar dörtgenler akarken diğerinde büyük kırmızı bloklar birikiyor.",
  },
  "gpu-fleet-scheduling": {
    en: "A mirror shows a neat blue suit. Behind it, clips hold the fabric together over exposed hardware.",
    de: "Im Spiegel sitzt der blaue Anzug glatt. Am Rücken halten Klammern den Stoff über der sichtbaren Hardware zusammen.",
    tr: "Aynada düzgün görünen mavi giysiyi arkada donanımın üzerine tutturulmuş mandallar bir arada tutuyor.",
  },
};

interface Props {
  readonly lang: Lang;
  readonly slug: ProjectSlug;
  readonly badge: string;
  readonly eager?: boolean;
}

/**
 * Editorial illustration thumbnail for a project card or page header, paired with a crisp
 * punchline badge rendered in real typography rather than baked into the image.
 */
export function ProjectVisual({ lang, slug, badge, eager = false }: Props) {
  return (
    <span className="pv-frame">
      <img
        className="pv-img"
        src={`/thumbs/${slug}.webp`}
        alt={illustrations[slug][lang]}
        width={720}
        height={405}
        loading={eager ? "eager" : "lazy"}
        decoding={eager ? "sync" : "async"}
        fetchPriority={eager ? "high" : undefined}
      />
      <span className="pv-badge">{badge}</span>
    </span>
  );
}
