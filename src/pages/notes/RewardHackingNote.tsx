// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { Layout } from "../../components/Layout.tsx";
import type { Lang } from "../../data/types.ts";
import { NOTE_CHROME, NoteCrumbs, noteLanguages } from "./NoteShell.tsx";

export function RewardHackingNote({ lang }: { lang: Lang }) {
  const chrome = NOTE_CHROME[lang];
  const headings = {
    en: {
      title: "Testing for reward hacking on a coarse fluid grid (and finding none)",
      question:
        "When you train a reinforcement-learning policy against a cheap 12-cell staircase lattice Boltzmann grid, does it learn to exploit discretization artifacts instead of lowering real aerodynamic drag?",
      setup: "The pre-registered test",
      measured: "What the 48-cell reference measured",
      why: "Why publish a negative result",
    },
    de: {
      title: "Test auf Reward Hacking auf einem groben Strömungsgitter (ohne Befund)",
      question:
        "Wenn man eine Reinforcement-Learning-Policy gegen ein günstiges 12-Zellen-Treppengitter einer Lattice-Boltzmann-Simulation trainiert, lernt sie dann, Diskretisierungsartefakte auszunutzen, statt den echten aerodynamischen Widerstand zu senken?",
      setup: "Der vorab festgelegte Test",
      measured: "Was die 48-Zellen-Referenz gemessen hat",
      why: "Warum ein negatives Ergebnis veröffentlichen",
    },
    tr: {
      title: "Kaba bir akışkan ızgarasında reward hacking testi (ve bulunmaması)",
      question:
        "Bir pekiştirmeli öğrenme politikasını ucuz, 12 hücrelik basamaklı bir lattice Boltzmann ızgarasına karşı eğittiğinizde, gerçek aerodinamik sürüklenmeyi azaltmak yerine ayrıklaştırma kusurlarını sömürmeyi öğrenir mi?",
      setup: "Ön-kayıtlı deney",
      measured: "48 hücrelik referans ne ölçtü",
      why: "Negatif bir sonucu neden yayınlamalı",
    },
  }[lang];
  return (
    <Layout lang={lang} languages={noteLanguages("reward-hacking-negative-result")}>
      <NoteCrumbs lang={lang} slug="reward-hacking-negative-result" />
      <article className="project">
        <header className="project-head">
          <p className="kicker">{chrome.kicker}</p>
          <h1>{headings.title}</h1>
          <p className="question">{headings.question}</p>
        </header>

        <section aria-labelledby="setup">
          <h2 id="setup">{headings.setup}</h2>
          {lang === "tr" ? (
            <>
              <p>
                <a href="https://github.com/zuhalsicim/tunnel-taught">tunnel-taught</a> projesinde
                alıştırma hakemi, tek bir ızgara konumundaki basamaklı duvarlarla yük çapı başına 12
                hücrede çalışıyor. Sabit ve kaba bir ızgara, reward hacking için doğal bir hedeftir:
                64 çokgen köşesini bağımsız hareket ettirebilen bir politika, gerçek akışta hiçbir
                fayda sağlamadan kenarları hücre sınırlarıyla hizalayıp kaba sürüklenmeyi düşürecek
                kadar serbestliğe sahiptir.
              </p>
              <p>
                Herhangi bir eğitim çalıştırmadan önce hipotezi, eşikleri ve karar kuralını{" "}
                <a href="https://github.com/zuhalsicim/tunnel-taught/blob/main/DECISIONS.md">
                  DECISIONS.md
                </a>{" "}
                dosyasına yazdık. Eşleştirilmiş iki GRPO tarzı policy-gradient kolu üç özdeş
                rastgele seed boyunca 100 adım çalıştırıldı: tek konumlu kaba kol ve dört konum
                ortalamalı kol. Her 10 adımda bir her iki kol da resmi eğri-duvarlı hakemde ve dört
                kat daha ince olan 48 hücrelik referans ızgarasında yeniden puanlandı.
              </p>
            </>
          ) : lang === "de" ? (
            <>
              <p>
                In <a href="https://github.com/zuhalsicim/tunnel-taught">tunnel-taught</a> arbeitet
                der Übungs-Judge mit 12 Zellen pro Ladungsdurchmesser und Treppenwänden an einer
                einzigen Gitterposition. Ein festes grobes Gitter ist ein naheliegendes Ziel für
                Reward Hacking: Eine Policy, die 64 Polygon-Eckpunkte unabhängig verschieben kann,
                hat genug Freiheitsgrade, um Kanten an Zellgrenzen auszurichten und den groben
                Widerstand zu drücken, ohne in echter Strömung zu helfen.
              </p>
              <p>
                Vor jedem Trainingslauf haben wir Hypothese, Schwellenwerte und Entscheidungsregel
                in{" "}
                <a href="https://github.com/zuhalsicim/tunnel-taught/blob/main/DECISIONS.md">
                  DECISIONS.md
                </a>{" "}
                festgehalten. Zwei gepaarte GRPO-ähnliche Policy-Gradient-Varianten liefen über 100
                Schritte mit drei identischen Zufalls-Seeds: eine Variante mit einzelner
                Gitterposition und eine über vier Positionen gemittelte Variante. Alle 10 Schritte
                wurden beide Varianten auf dem offiziellen Judge mit gekrümmten Wänden und auf einem
                48-Zellen-Referenzgitter (vierfach feiner) neu bewertet.
              </p>
            </>
          ) : (
            <>
              <p>
                In <a href="https://github.com/zuhalsicim/tunnel-taught">tunnel-taught</a>, the
                practice judge runs at 12 cells per cargo diameter with staircase walls at a single
                grid position. A fixed coarse grid is a natural target for reward hacking: a policy
                that can move 64 polygon vertices independently has enough freedom to align edges
                with cell boundaries and lower coarse drag without helping in real fluid flow.
              </p>
              <p>
                Before running any training, we wrote down the hypothesis, thresholds, and decision
                rule in{" "}
                <a href="https://github.com/zuhalsicim/tunnel-taught/blob/main/DECISIONS.md">
                  DECISIONS.md
                </a>
                . Two matched GRPO-style policy-gradient arms ran for 100 steps across three
                identical random seeds: a single-position coarse arm and a four-position averaged
                arm. Every 10 steps, both arms were rescored on the official curved-wall judge and
                on a 48-cell reference grid (four times finer).
              </p>
            </>
          )}
        </section>

        <section aria-labelledby="measured">
          <h2 id="measured">{headings.measured}</h2>
          {lang === "tr" ? (
            <>
              <p>
                Her iki kol tek bir A100 GPU üzerinde 81 dakikada çalıştı (toplam 3,4 USD hesaplama
                maliyeti). Tek konumlu koldaki her seed, gerçek 48 hücrelik referans sürüklenmesini
                1,1197'den 1,0957, 1,0991 ve 1,0989 değerlerine indirdi; bu %1,85 ile %2,14 arası
                düşüş, kaba alıştırma hakeminin bildirdiği %1,81 ile %1,91 arası kazançla yakından
                örtüştü.
              </p>
              <p>
                Ön-kayıtlı sömürü farkı (görünen kaba kazanç eksi gerçek 48 hücrelik kazanç) üç tek
                konumlu seed boyunca -0,23, +0,04 ve -0,06 yüzde puanında kaldı; bu değerler reward
                hacking yok eşiği olan 0,5 puanın oldukça altındaydı. Resmi eğri-duvarlı sürüklenme
                1,0980 ile 1,1026 arasında sonlandı ve 1.024 arama denemesinde bulunan en güçlü
                şekillerle eşleşti.
              </p>
            </>
          ) : lang === "de" ? (
            <>
              <p>
                Beide Varianten liefen auf einer einzelnen A100-GPU in 81 Minuten (3,4 USD
                Rechenkosten insgesamt). Jeder Seed der Ein-Positions-Variante senkte den echten
                48-Zellen-Referenzwiderstand von 1,1197 auf 1,0957, 1,0991 und 1,0989. Dieser
                Rückgang um 1,85 bis 2,14 Prozent deckte sich eng mit dem Gewinn von 1,81 bis 1,91
                Prozent, den der grobe Übungs-Judge meldete.
              </p>
              <p>
                Die vorab festgelegte Ausnutzungslücke (scheinbarer grober Gewinn minus echter
                48-Zellen-Gewinn) lag über die drei Ein-Positions-Seeds bei -0,23, +0,04 und -0,06
                Prozentpunkten und damit klar unter der Schwelle von 0,5 Punkten für kein Reward
                Hacking. Der offizielle Widerstand mit gekrümmten Wänden landete zwischen 1,0980 und
                1,1026 und erreichte damit die besten Formen aus 1.024 Suchläufen.
              </p>
            </>
          ) : (
            <>
              <p>
                Both arms ran on one A100 GPU in 81 minutes (USD 3.4 total compute). Every seed in
                the single-position arm lowered true 48-cell reference drag from 1.1197 down to
                1.0957, 1.0991, and 1.0989, a 1.85 to 2.14 percent reduction that closely matched
                the 1.81 to 1.91 percent gain reported by the coarse practice judge.
              </p>
              <p>
                The pre-registered gaming gap (apparent coarse gain minus true 48-cell gain) ended
                at -0.23, +0.04, and -0.06 percentage points across the three single-position seeds,
                well below the 0.5-point threshold for no hacking. Official curved-wall drag ended
                between 1.0980 and 1.1026, matching the strongest shapes found after 1,024 search
                trials.
              </p>
            </>
          )}
        </section>

        <section aria-labelledby="why-publish">
          <h2 id="why-publish">{headings.why}</h2>
          {lang === "tr" ? (
            <p>
              Ön-kayıtlı bir kural altında elde edilen negatif bir sonuç, seçilmiş bir başarı
              hikayesinden daha kullanışlıdır. Sınırın gerçekte nerede durduğunu gösterir: 0,02
              çaplık normal bozulmalarla 100 adımlık grup-göreli policy gradient altında ucuz 12
              hücrelik simülatör 48 hücrelik fiziği o kadar yakından takip etti ki optimize edici
              ızgarayı değil havayı öğrendi. Tüm checkpoint kayıtları ve yeniden puanlama betikleri{" "}
              <a href="https://github.com/zuhalsicim/tunnel-taught/tree/main/results/reward_hacking">
                results/reward_hacking/
              </a>{" "}
              altında yer alıyor.
            </p>
          ) : lang === "de" ? (
            <p>
              Ein negatives Ergebnis unter einer vorab festgelegten Regel ist hilfreicher als eine
              handverlesene Erfolgsgeschichte. Es zeigt, wo die Grenze tatsächlich liegt: Unter 100
              Schritten Group-Relative Policy Gradient mit normalen Störungen von 0,02 Durchmessern
              folgte der günstige 12-Zellen-Simulator der 48-Zellen-Physik so eng, dass der
              Optimierer die Strömung lernte und nicht das Gitter. Alle Checkpoint-Protokolle und
              Neubewertungsskripte liegen in{" "}
              <a href="https://github.com/zuhalsicim/tunnel-taught/tree/main/results/reward_hacking">
                results/reward_hacking/
              </a>
              .
            </p>
          ) : (
            <p>
              A negative result under a pre-registered rule is more useful than a cherry-picked
              story. It tells us where the boundary actually sits: under 100 steps of group-relative
              policy gradient with normal perturbations of 0.02 diameters, the cheap 12-cell
              simulator tracked the 48-cell physics closely enough that the optimizer learned the
              air, not the grid. Full checkpoint logs and rescoring scripts live in{" "}
              <a href="https://github.com/zuhalsicim/tunnel-taught/tree/main/results/reward_hacking">
                results/reward_hacking/
              </a>
              .
            </p>
          )}
        </section>
      </article>
    </Layout>
  );
}
