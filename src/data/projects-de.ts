// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import type { Claim, ProjectSlug } from "./types.ts";

export interface ProjectBodyDe {
  readonly question: Claim;
  readonly answer: Claim;
  readonly analysis: readonly { readonly label: string; readonly detail: Claim }[];
  readonly results: readonly Claim[];
  readonly limits: readonly Claim[];
  readonly reproduceNote: Claim;
}

export const PROJECT_BODY_DE: Readonly<Record<ProjectSlug, ProjectBodyDe>> = {
  "tunnel-taught": {
    question:
      "Kann ein kleines offenes Modell lernen, strömungsgünstige Körper zu entwerfen, wenn der Widerstand aus einem Strömungslöser sein einziger Lehrer ist, und lässt sich dieser Lehrer austricksen?",
    answer:
      "Bei dieser Aufgabe ja, und Anzeichen für Austricksen fanden sich keine. LFM3-1.7B lernte zuerst aus den besten Formen eines Optimierers und dann per GRPO mit dem Widerstand des Übungsschiedsrichters als einziger Belohnung, auf Trainingsaufgaben, die nie die Fracht der Prüfung enthielten. Es erzielte in {10 von 10|fair} Prüfungsversuchen eine Wertung und belegte mit seinem Median Platz sechs von {38|board}, vor Claude Opus, Grok 4.7 und gpt-oss-120b. Ein früherer Lauf lag auf Platz eins, doch seine Trainingsaufgaben enthielten die Fracht der Prüfung; ohne sie neu trainiert, verlor er diesen Vorsprung, daher zählt der faire Lauf. Eine lange CMA-ES-Suche und ein vorab festgelegter Test auf Reward Hacking zeigten beide, dass feinere Gitter den groben Übungsschiedsrichter bestätigen, statt dass er ausgetrickst wird.",
    analysis: [
      {
        label: "Löser & Validierung",
        detail:
          "Ein Lattice-Boltzmann-Löser mit zwei Relaxationszeiten in Python auf NVIDIA Warp, übertragen nach TypeScript und WGSL für WebGPU im Browser. Beim Kanal-Zylinder-Benchmark nach Schaefer und Turek liegen Auftrieb, maximaler Auftrieb und Strouhal-Zahl in den veröffentlichten Bereichen. Browser- und Python-Löser stimmen bei der nackten Fracht überein ({1,5514|readme} gegenüber {1,5513|referee}), und Hypothesis testet jeden Eingabeleser mit {10.000|fuzz} generierten Antworten pro Regel.",
      },
      {
        label: "Ein Schiedsrichter gegen Austricksen",
        detail:
          "Wird die nackte Fracht um den Bruchteil einer groben Zelle verschoben, bewegt sich ihr Übungswiderstand von {1,423 bis 1,573|study} (eine Spanne von {10 %|study}). Übungsläufe nutzen daher das schnelle grobe Gitter, und der offizielle Wert mittelt {4|trial} Gitterpositionen bei {24|trial} Zellen pro Durchmesser mit gekrümmten Wänden. Schwachstellen, die die erste Prüfungsrunde aufdeckte, wurden jeweils als öffentliches Issue eröffnet und von einem zweiten Schiedsrichter geschlossen, und jede gewertete Kontur wurde neu gemessen.",
      },
      {
        label: "Vom Windkanal trainiert",
        detail:
          "LFM3-1.7B mit LoRA-Adaptern lernte zuerst aus den besten Formen eines Optimierers auf eigenen Aufgaben, danach lief GRPO {202|fair} Schritte lang mit einer einzigen Belohnung: dem Anteil am Widerstand der nackten Fracht, den der Übungsschiedsrichter als entfernt maß. Kein Formatbonus und keine Formen von Menschen. Jede Stufe legte danach dieselbe Prüfung ab wie alle anderen Designer und wurde vom offiziellen Schiedsrichter bewertet.",
      },
      {
        label: "Eine offene Rangliste",
        detail:
          "Jede und jeder kann einen Designer eintragen: ein Modell hinter einem Chat-Endpunkt, einen Optimierer oder eine Person. Ein CI-Workflow spielt jeden Versuch allein aus den Antworten nach und fragt jeden Wert erneut beim offiziellen Schiedsrichter ab; ein Eintrag bleibt nur, wenn beides zur Datei passt. Die Rangliste hat {42|entries} Zeilen, jede mit Datum und dem Namen dessen, der sie eingetragen hat.",
      },
    ],
    results: [
      "Ohne die Fracht der Prüfung trainiert ({0|fair} Trainingsaufgaben enthielten sie), erzielte LFM3-1.7B in {10 von 10|fair} Versuchen eine Wertung, mit einem Median-Widerstand von {1,118|board} gegenüber {1,509|trial} für die nackte Fracht, also {26 %|board} weniger. Das ist Platz sechs von {38|board} gewerteten Zeilen, hinter Claude Fable ({1,105|board}), Gemini 4 Neon, GPT-6.2 Astra und zwei Zeilen dieses Projekts mit Vorsprung, und vor Claude Opus ({1,145|board}), Grok 4.7 ({1,168|board}) und gpt-oss-120b über seinen besten Zugang ({1,220|board}). Untrainiert erzielte dasselbe Modell nur in {3 von 10|school} Versuchen eine Wertung und senkte den Widerstand nicht.",
      "Qwen3.5-4B, auf dieselbe faire Weise trainiert, erreichte einen Median von {1,119|qwenFair} und Platz acht. Seine GRPO-Stufe hatte {57|qwenFair} Schritte auf einer kostenlosen T4 gegenüber {202|fair} bei LFM3-1.7B; das zeigt, was eine T4 erreichte, nicht dass Größe nicht hilft.",
      "Der erste trainierte Lauf hatte den niedrigsten Median der Rangliste, {1,103|board} gegenüber {1,105|board} bei Claude Fable, aus einem Trainingslauf auf Modal für {USD 5,82|billing}. {30|school} seiner Trainingsaufgaben enthielten die Fracht der Prüfung, {7|school} davon die Prüfungsaufgabe selbst bei niedrigerer Reynolds-Zahl.",
      "Eigene Prüfung: Ohne diese Aufgaben neu trainiert, liegt das faire Modell nur in {3 von 100|fair} Versuchspaaren unter dem Modell mit Vorsprung, und sein Median ist {0,015|fair} höher. Der Vorsprung auf Platz eins kam also aus der Verstärkungsstufe mit den Prüfungsaufgaben. Auf dieser Seite steht die faire Zeile vorn; die Zeilen mit Vorsprung bleiben auf der Rangliste, als hier trainiert gekennzeichnet.",
      "Vorab festgelegter Test auf Reward Hacking: Eine Policy, die jeden der {64|decisions} Konturpunkte frei verschieben durfte, wurde {100|hacking} Schritte lang allein auf den Übungswiderstand trainiert. Die vor dem ersten Lauf eingecheckte Regel wertete es als kein Hacking, wenn der Übungsgewinn den Gewinn auf dem Referenzgitter mit {48|decisions} Zellen in allen drei Seeds um weniger als {0,5|decisions} Punkte übersteigt. Heraus kamen {-0,23, +0,04 und -0,06|hacking} Punkte: Der Übungsschiedsrichter meldete {1,81 bis 1,91 %|hacking}, und die Referenz bestätigte {1,85 bis 2,14 %|hacking}.",
      "Lange Suche: CMA-ES erreichte mit {2.048|curse} Übungsläufen {1,098|curse} beim offiziellen Schiedsrichter. Seine Gewinner lagen offiziell {1,1 bis 1,2 %|curse} unter dem Übungswert, wie blind gezogene Formen ({1,5 %|curse}), und beide Schiedsrichter ordneten {48|curse} blinde Formen mit einer Rangkorrelation von {0,987|curse}. Den Median von Claude Fable überholte die Suche zwischen {512 und 1.024|curse} Läufen.",
      "Ein Versuch bewertet eine Form, nicht einen Designer: Die drei Versuche von Grok 4.7 streuten von {1,114 bis 1,360|board}, während Claude Fable innerhalb von {1,1042 bis 1,1054|board} blieb. Tools halfen nicht: Grok 4.7 Heavy mit Websuche und Code-Ausführung erreichte einen Median von {1,176|board} gegenüber {1,168|board} ohne Tools.",
      "Physik-Benchmark und Gleichlauf über Grafikkarten: Bei stationärem Re {20|channel} liegt der Zylinderwiderstand bei {5,594|channel} (Referenz {5,57 bis 5,59|channel}) und der Auftrieb bei {0,0104|channel} (Referenz {0,0104 bis 0,0110|channel}); bei Wirbelablösung (Re {100|channel}) liegen der maximale Widerstand bei {3,250|channel} (Referenz {3,22 bis 3,24|channel}), der maximale Auftrieb bei {0,992|channel} (Referenz {0,99 bis 1,01|channel}) und die Strouhal-Zahl bei {0,302|channel} (Referenz {0,295 bis 0,305|channel}). Alle {36|refereeT4} aufgezeichneten offiziellen Werte kamen auf einer Tesla T4 identisch heraus, und alle {36|refereeL4} auf einer NVIDIA L4.",
      "Durchsatz: {746 Millionen|referee} Zell-Updates pro Sekunde auf einer Laptop-RTX 3050 ({27-mal|referee} so schnell wie ihre CPU, erster Schiedsrichter), {2.269 Millionen|refereeT4} auf einer Tesla T4 und {4.947 Millionen|refereeL4} auf einer NVIDIA L4, auf den Cloud-Karten in Batches von {16|refereeL4}.",
    ],
    limits: [
      "Stationärer Zylinderwiderstand ({5,594|channel} gegenüber {5,57 bis 5,59|channel}) und maximaler Widerstand ({3,250|channel} gegenüber {3,22 bis 3,24|channel}) liegen knapp über den Bereichen nach Schaefer und Turek (2D-1 und 2D-2). Auftrieb ({0,0104|channel}), maximaler Auftrieb ({0,992|channel}) und Strouhal-Zahl ({0,302|channel}) liegen innerhalb.",
      "Eine Prüfungsaufgabe. Daneben wurden die trainierten Modelle auf {8|fair} zurückgehaltenen Trainingsaufgaben gemessen, nie in einer vollen Prüfung auf einer anderen Aufgabe. Die beiden Läufe von LFM3-1.7B unterscheiden sich außerdem in Grafikkarte und Genauigkeit (bfloat16 gegenüber float16), nicht nur in ihren Aufgaben.",
      "Der Test auf Reward Hacking trainierte eine Policy über Konturpunkte, kein Sprachmodell, von einer Startform auf einer Aufgabe aus. Ein freierer oder längerer Lauf könnte finden, was dieser nicht fand.",
      "Die Zugänge zur Prüfung (Anbieter-Endpunkte, Kaggle, Desktop-Agenten, Chat-Apps und die eigenen Trainingsläufe des Projekts) geben den Designern unterschiedliche Denkbudgets, sodass jede Zeile ein Modell so einordnet, wie dieser Zugang es ausgeliefert hat.",
    ],
    reproduceNote:
      "Im Live-Windkanal unter zuhalsicimkaradavut.com/tunnel-taught/ lässt sich ein Körper zeichnen (WebGPU, mit einem Fallback ohne Grafikkarte), ebenso im Kaggle-Notebook oder im Hugging Face Space ZuhalSicim/tunnel-taught. Das Projekt ist auch im offiziellen Cookbook von Liquid AI aufgeführt, und die Adapter des fairen Modells liegen auf Hugging Face als ZuhalSicim/tunnel-taught-lfm3-fair-designer. Jeder Versuch, jede Rohantwort und jedes Skript steht unter Apache-2.0 im Repository, und das README erklärt, wie man sich auf der offenen Rangliste einträgt.",
  },
  "mixed-precision-stencils": {
    question:
      "Wo ist float32 in einem Stencil im Stil eines Klimamodells sicher, wo bricht es weg, und welche Mixed-Precision-Korrektur stellt das float64-Ergebnis wieder her, gemessen statt angenommen?",
    answer:
      "Einfache Genauigkeit (float32) scheitert immer dann, wenn eine kleine Tendenz-Aktualisierung auf einen großen gespeicherten Hintergrundzustand addiert wird, weil die meisten kleinen Zuwächse direkt auf null gerundet werden. Den Schritt in float64 zu berechnen und den Zustand weiter in float32 zu speichern löst das Problem nicht. Erst wenn nur die Störung um den Referenzhintergrund in float32 gespeichert wird, kehrt die float64-Genauigkeit weit unterhalb des eigenen Diskretisierungsfehlers des Verfahrens zurück.",
    analysis: [
      {
        label: "Testfälle",
        detail:
          "Drei lineare PDE-Stencils auf einem doppelt periodischen Gitter mit exakten analytischen Fourier-Lösungen: Tracer-Advektion, Diffusion einer kleinen Störung von {0,01 K|diffusion} auf einem Hintergrund von {288 K|diffusion} sowie lineare Flachwasser-Schwerewellen.",
      },
      {
        label: "Präzisionsvarianten",
        detail:
          "Sechs Varianten teilen sich dieselbe inkrementelle Zeitschleife (q + dq), damit der Rundungsengpass an einer einzigen Addition liegt: reines float32, float64-Schritt mit float32-Zustand, float32-Kahan-Summation, float64-Zustand mit float32-Tendenz, float32-Störungsspeicherung und float64-Referenz.",
      },
      {
        label: "Exakte Referenz & Stichprobe",
        detail:
          "Fehler werden je Fourier-Mode gegen die exakte diskrete Lösung berechnet, nicht gegen einen weiteren numerischen Lauf. Die Diffusion läuft über {200|diffusion} zufällige Anfangsbedingungen mit gepaarten Bootstrap-Tests.",
      },
      {
        label: "Portabilitätsprüfung",
        detail:
          "Ein Stencil-Kernel ist zusätzlich in gt4py umgesetzt und wird in der CI Schritt für Schritt gegen NumPy geprüft.",
      },
    ],
    results: [
      "Stiller Verlust von Updates: Bei der Diffusion von {0,01 K|diffusion} auf {288 K|diffusion} rundete reines float32 {84,5 %|diffusion} der Updates weg und erreichte nach {1.000 Schritten|diffusion} einen Störungsfehler von {386 %|diffusion} ({6.248-mal|diffusion} so groß wie der Diskretisierungsfehler des Verfahrens).",
      "Gescheiterte Teilkorrektur: Den Schritt in float64 zu rechnen und den Zustand in float32 zu speichern verlor weiterhin {84,7 %|diffusion} der Updates und blieb beim {6.248-fachen|diffusion} des Diskretisierungsfehlers.",
      "Wirksame Korrektur: Die Abweichung von {288 K|diffusion} in float32 zu speichern senkte den Rundungsfehler auf {0,325 %|diffusion} des Diskretisierungsfehlers (verglichen mit dem {35,6-fachen|diffusion} bei Kahan-Summation und dem {18,6-fachen|diffusion} bei float64-Zustand mit float32-Tendenzen).",
      "Verfahrensprüfung: Die beobachteten Konvergenzordnungen trafen die Theorie bei {2,99, 2,01 und 2,00|verification} für Advektion, Diffusion und Flachwasser.",
    ],
    limits: [
      "Lineare Fälle mit konstanten Koeffizienten auf einem doppelt periodischen Gitter, kein vollständiger dynamischer Kern. Bei einem nichtlinearen Fluss muss der Referenzzustand im Fluss selbst behandelt werden; das wurde nicht getestet.",
      "NumPy wertet jeden Ausdruck genau wie geschrieben aus. Ein kompiliertes Modell mit Fused Multiply-Add kann anders runden. Unter Linux prüft die CI das kompilierte gt4py-Backend gegen NumPy.",
    ],
    reproduceNote:
      "Läuft rein auf der CPU. Der Lauf erzeugt die Ergebnisdateien und die README-Tabellen neu. Die CI rechnet jede Zahl im README gegen die Ergebnisdateien nach.",
  },

  "cooling-surrogate": {
    question:
      "Kann ein neuronales Surrogat einen verifizierten Physik-Solver ersetzen, und hält ein Release-Gate eine Kopie auf, die nicht ausgeliefert werden darf?",
    answer:
      "Innerhalb seines Trainingsbereichs ja: Das float32-Surrogat liegt sehr nah am verifizierten Wärmesolver und läuft auf einem einzelnen CPU-Thread um Größenordnungen schneller. Ebenso wichtig ist, was das physikalische Release-Gate abfing, als die Fehlerschwellen noch grün zeigten: Eine int8-quantisierte Kopie bestand beide Genauigkeitsgrenzen, scheiterte aber in den meisten Testfällen an einem Physik-Check. Das Gate blockierte sie und ließ die float32-Version in Produktion. Die meisten dieser Verstöße betreffen den kältesten Punkt, der von der Wandfläche wegwandert, nicht die Energiebilanz.",
    analysis: [
      {
        label: "Physik & Solver",
        detail:
          "Ein 1D-Finite-Volumen-Wärmesolver über die halbe Formwand mit Crank-Nicolson-Zeitschritt und enthalpiebasierter latenter Kristallisationswärme, im Fall ohne latente Wärme gegen die exakte analytische Reihenlösung geprüft.",
      },
      {
        label: "Datensatz & Herkunft",
        detail:
          "{6.500|dataset} Solver-Läufe, bei denen jedes Array per SHA-256 gehasht wird, sodass jede trainierte Modellversion eindeutig an ihren Datensatz gebunden bleibt.",
      },
      {
        label: "Physik-Release-Gate",
        detail:
          "Bewertet obere {95-%|gate}-Konfidenzgrenzen statt Punktschätzern über Abkühlzeitfehler, Profilfehler und fünf physikalische Bedingungen: Temperaturgrenzen, monotones Abkühlen, kältester Punkt an der Wandfläche, Energiebilanz und Entformung zum vorhergesagten Zeitpunkt.",
      },
      {
        label: "Sicherer Fallback im Betrieb",
        detail:
          "Ein FastAPI-Dienst leitet Eingaben außerhalb des Trainingsbereichs oder jede Vorhersage mit fehlgeschlagenem Physik-Check zurück an den exakten Solver, während ein Hintergrund-Monitor protokollierte Stichproben nachrechnet.",
      },
    ],
    results: [
      "Genauigkeit und Tempo (float32, freigegeben): {0,055 %|evaluation} mittlerer Fehler bei der Abkühlzeit ({95-%-Intervall 0,052 bis 0,058 %|evaluation}) bei {0,2705 ms gegenüber 342,4 ms|speed} ({0,3424 s|speed}) des Solvers, also eine {1.266-fache|speed} Beschleunigung auf einem Thread mit nur {1 von 1.000|evaluation} fehlgeschlagenen Physik-Checks.",
      "Vom Gate abgefangener Quantisierungsfehler: Die int8-Kopie bestand beide Genauigkeitsgrenzen, verletzte aber in {749 von 1.000|evaluation} Testfällen einen Physik-Check und wurde blockiert; eine zu kurz trainierte Variante fiel in {1.000 von 1.000|evaluation} Fällen durch. Von den int8-Fehlern betreffen {677|evaluation} einen kältesten Punkt abseits der Wandfläche, {272|evaluation} die Temperaturgrenzen, und die Energiebilanz schlägt {6|evaluation}-mal fehl.",
      "Solver-Prüfung: Konvergiert mit Ordnung {2,02|solver} gegen die exakte analytische Reihenlösung.",
    ],
    limits: [
      "Die Genauigkeitsgrenzen, die die int8-Kopie bestand, sind im Vergleich zum float32-Modell weit gefasst: Das vom Gate geprüfte Perzentil der Abkühlzeit muss unter {2 %|gate} bleiben und der mittlere Feld-RMSE unter {1,5 K|gate}.",
      "Eindimensionale Physik mit konstanten Materialwerten. Im Mittelpunkt steht die Absicherung rund um das Modell; eine exakte Lösung erlaubt es, jede einzelne Zahl zu prüfen.",
      "Die Beschleunigung gilt gegenüber dem Python-Solver dieses Repositorys auf einem CPU-Thread, nicht gegenüber einem Produktiv-Solver.",
    ],
    reproduceNote:
      "Läuft rein auf der CPU. Die CI führt die Tests aus, gleicht die README-Tabellen mit den Ergebnisdateien ab, lässt die Pipeline auf einer kleinen Konfiguration laufen, baut das Image und schickt je eine Anfrage innerhalb und außerhalb des Trainingsbereichs.",
  },

  "differentiable-optics": {
    question:
      "Lässt sich ein Wellenoptik-Simulator in JAX bis auf Rundungsgenauigkeit schreiben, und lohnt sich sein Gradient für den Entwurf?",
    answer:
      "Beides ja, solange die Abtastbedingungen erfüllt sind: Der JAX-Propagator trifft den exakten analytischen Gauß-Strahl bis auf float64-Rundungsgenauigkeit, und die Optimierung von Phasenmasken über jax.grad senkt den RMS-Fehler im Zielbereich gegenüber Gerchberg-Saxton aus jedem Zufallsstart deutlich. Gerchberg-Saxton bündelt dafür etwas mehr Gesamtenergie im Zielbereich, sodass der Zielkonflikt klar sichtbar bleibt.",
    analysis: [
      {
        label: "Propagatoren",
        detail:
          "Skalare monochromatische Wellenausbreitung in JAX: Winkelspektrum-Methode im freien Raum und Split-Step-Ausbreitung für ein Medium mit Brechungsindex-Gradient, jeweils gegen eine exakte analytische Lösung geprüft.",
      },
      {
        label: "Nicht-paraxiale Referenz",
        detail:
          "Da die übliche Gauß-Strahl-Formel selbst paraxial ist, wird der exakte Propagator über eine hergeleitete Korrektur erster Ordnung geprüft und mit numerischer Quadratur in zwei Koordinaten gegengerechnet.",
      },
      {
        label: "Aliasing-Diagnose",
        detail:
          "Der gemessene Überlauf-Fehler deckt sich bis an die exakte Grenze mit der Vorhersage für periodische FFTs: Wird die halbe Fensterbreite von {3,39|verification} auf {2,26|verification} und {1,70|verification} Strahlradien verengt, steigt der Fehler gegenüber einem isolierten Strahl von {9,93e-6|verification} auf {5,97e-3|verification} und {5,66e-2|verification} (entsprechend der Randamplitude). Für ein vollbandiges Zufallsphasenfeld springt der Fehler an der kritischen Übertragungsdistanz z_c = {40,4 mm|verification} von {3,18 %|verification} bei halbem z_c auf {33,5 %|verification} bei z_c ({9,77 %|verification} der Leistung verlassen das Fenster) und {177 %|verification} bei doppeltem z_c.",
      },
      {
        label: "Aufbau des inversen Entwurfs",
        detail:
          "Der Entwurf von Top-Hat-Phasenmasken vergleicht jax.grad (Adam) mit klassischem Gerchberg-Saxton gepaart aus denselben {10|design} zufälligen Startwerten auf identischen Zielprofilen.",
      },
    ],
    results: [
      "Genauigkeit des Vorwärtsmodells: Der relative L2-Fehler gegenüber dem exakten Gauß-Strahl beträgt in float64 höchstens {8,43e-16|verification}.",
      "Gleichmäßigkeit der Phasenmaske: jax.grad erreicht im Median einen Ziel-RMS-Fehler von {0,0735 gegenüber 0,196|design} bei Gerchberg-Saxton über {10 Starts|design} und liegt in {10 von 10|design} gepaarten Läufen vorn.",
      "Energie-Zielkonflikt: Gerchberg-Saxton legt etwas mehr Gesamtintensität ins Zielfenster ({95,2 % gegenüber 93,1 %|design}).",
    ],
    limits: [
      "Nur skalare, monochromatische Wellen mit idealer reiner Phasenmaske, ohne Polarisation.",
      "Gradientenabstieg optimiert direkt die berichteten Kennzahlen und Gerchberg-Saxton nicht, daher begünstigt der RMS-Vergleich den Gradientenabstieg von der Anlage her. Die Gewichtungen der Zielfunktion wurden vor dem Lauf festgelegt.",
      "Nur CPU; der GPU-Durchsatz wurde nicht gemessen.",
    ],
    reproduceNote:
      "Festgeschrieben auf Commit {67acc882|commit}. Die CI rechnet jeden Fall bei jedem Push neu und bricht ab, falls README und Ergebnisdateien voneinander abweichen.",
  },

  "cancel-before-synthesis": {
    question:
      "Spart ein exakter Kürzungs-Pass Zwei-Qubit-Gatter ein, wenn er läuft, bevor Qiskit mehrfach gesteuerte Gatter zerlegt?",
    answer:
      "Auf Standard-Benchmark-Schaltungen fast nie, weil dort kaum direkt aufeinanderfolgende mehrfach gesteuerte Inverse vorkommen. Auf einzeln gelowerten bedingten Programmen, die dasselbe Prädikat über wiederholte Anweisungen berechnen, nutzen und zurücksetzen, entfernt der Pass große redundante Orakel-Paare, bevor die Synthese sie in Dutzende Zwei-Qubit-Gatter zerlegt. Weil diese Programme konstruktionsbedingt redundant sind, misst das Ergebnis, was unveränderte Qiskit-Pipelines liegen lassen, keinen allgemeinen Compiler-Gewinn.",
    analysis: [
      {
        label: "Warum Standard-Qiskit das verpasst",
        detail:
          "Level 2 und Level 3 in Qiskit zerlegen jedes Gatter auf drei oder mehr Qubits, bevor Inverse gekürzt werden. Level 1 kürzt nur früher bei direkt benachbarten Gattern mit bis zu drei Steuer-Qubits. Automatisierte Tests halten jedes Standardverhalten in der CI fest.",
      },
      {
        label: "Pass-Regeln",
        detail:
          "Läuft am Ende der pre_init-Phase von Qiskit mit exakten Vertauschungsregeln auf Bit-Ebene für mehrfach gesteuerte X- und Phasengatter, skaliert also mit der Zahl der Steuerleitungen statt mit der exponentiellen Matrixgröße. Unbekannte Gatter stoppen die Suche sicher, ohne verschoben zu werden.",
      },
      {
        label: "Aufbau der Benchmarks",
        detail:
          "Zwei gegensätzliche Suiten, kompiliert auf die Basis von IBM Heron (cz, rz, sx, x) über fünf Pipelines: {209|mqt} Standard-Schaltungen aus MQT Bench ({3 bis 10 Qubits|mqt}) sowie {12|lowered} Compute-Use-Uncompute-Programme mit wiederholter Bedingung nach dem Vorbild von Rhyme (arXiv:2401.15073) und {3|lowered} Kontrollen mit wechselnder Bedingung.",
      },
      {
        label: "Äquivalenzprüfung",
        detail:
          "Prüft Gleichheit des Zustandsvektors (einschließlich globaler Phase) vor der Synthese auf zufälligen Eingaben, Äquivalenz nach der Kompilierung ausgehend vom Nullzustand und volle Operatorgleichheit auf kleinen Zufallsschaltungen.",
      },
    ],
    results: [
      "Standard-MQT Bench ({209|mqt} Schaltungen): Der Pass entfernte vor der Synthese Gatter in {28|mqt} Schaltungen, doch nur {3|mqt} verließen Level 3 mit weniger Zwei-Qubit-Gattern ({20 weniger von 29.523, also 0,07 %|mqt}), ohne eine einzige Verschlechterung.",
      "Einzeln gelowerte wiederholte Bedingungen: Sparte {59,8 bis 62,7 %|lowered} Zwei-Qubit-Gatter gegenüber der besten von vier unveränderten Qiskit-Pipelines in {10 von 12|lowered} Programmen (die übrigen {2|lowered} nutzten Gatter auf höchstens {4 Qubits|lowered}, die CommutativeInverseCancellation bereits abfängt).",
      "Kontrolle mit wechselnder Bedingung ({3|lowered} Programme): Entfernte nichts und bestätigte damit, dass es keine falschen Kürzungen gibt.",
      "Exaktheitsprüfungen: {224 von 224|results} Schaltungen behielten im Pass den exakten Zustand samt globaler Phase bei, und {1.120 von 1.120|results} kompilierte Schaltungen stimmten vom Nullzustand aus mit ihrer Eingabe überein.",
    ],
    limits: [
      "Die Programme sind nach der Beschreibung im Paper modelliert, keine Ausgabe des Rhyme-Compilers, der nicht öffentlich ist. Ein Compiler, der Anweisungen derselben Bedingung vor dem Lowering zusammenzieht, bräuchte diesen Pass dafür nicht.",
      "Vollständige Konnektivität, eine Basis, ein Seed und eine Qiskit-Version. Geroutete Zahlen auf einer realen Kopplungskarte, bei der SWAP-Gatter hinzukommen, wurden nicht gemessen.",
      "Nur Gatterzahlen und Tiefe: kein Rauschmodell, kein Lauf auf Hardware.",
      "Der Pass kürzt und fasst nur zusammen, er synthetisiert nicht neu. Ein Gatter, an dem er nicht vorbeikommt, etwa ein h auf dem Ziel-Qubit, beendet die Suche.",
    ],
    reproduceNote:
      "Nur CPU, wenige Minuten auf einem Laptop. Der letzte Befehl schreibt Antwort und Tabellen des README direkt aus den Ergebnisdateien. Die CI führt Tests, mypy und vulture aus, prüft die Übereinstimmung zwischen README und Ergebnissen und lässt jede Pipeline auf kleinen Schaltungen laufen.",
  },

  "tenant-guard": {
    question:
      "Kann ein Mandant in einer mandantenfähigen API Daten eines anderen Mandanten lesen oder ändern, selbst über einen Endpunkt, der den Mandantenfilter vergisst?",
    answer:
      "Nicht, wenn PostgreSQL Row-Level Security die Trennung unterhalb der Anwendung erzwingt. ORM-Filter auf Anwendungsebene lassen Daten sofort durch, sobald eine Route rohes SQL ausführt oder den Mandantenfilter vergisst. Datenbankseitig erzwungene Row-Level Security blockierte dagegen jeden mandantenübergreifenden Versuch über saubere wie absichtlich fehlerhafte Endpunkte und kostete im Median weniger als eine Millisekunde pro Anfrage.",
    analysis: [
      {
        label: "Angriffsmatrix",
        detail:
          "{3 Mandanten|isolation} mit je {3 Rollen|isolation} ({9|isolation} Aufrufer) greifen die anderen {2|isolation} Mandanten an ({2|isolation} Datensätze je Mandant, {4|isolation} fremde Datensätze je Aufrufer): {72|isolation} mandantenübergreifende Leseversuche ({4|isolation} Listen-/Übersichtsrouten mal {9|isolation} Aufrufer plus {1|isolation} Abruf per ID mal {9|isolation} Aufrufer mal {4|isolation} fremde Datensätze) und {180|isolation} mandantenübergreifende Schreibversuche ({4|isolation} datensatzbezogene Routen mal {36|isolation} plus {2|isolation} mandantenbezogene Routen mal {18|isolation}), insgesamt {252|isolation} Angriffe ({108|isolation} über fünf absichtlich fehlerhafte Endpunkte), neben {45 von 45|isolation} regulären Eigenmandanten-Kontrollen.",
      },
      {
        label: "Schutz-Konfigurationen",
        detail:
          "Vier Setups gegen dieselbe Matrix mit {252|isolation} Versuchen: ORM-Filter plus Row-Level Security (ausgeliefert), nur Row-Level Security, nur ORM-Filter sowie keines von beidem (ungeschützter Testlauf, in dem alle {72 von 72|isolation} fremden Leseversuche und {126 von 180|isolation} fremden Schreibversuche durchgehen, insgesamt {198|isolation} Lecks, während RBAC und ignorierte gefälschte Header die übrigen {54|isolation} Schreibversuche blocken; alle {45 von 45|isolation} Eigenmandanten-Kontrollen bestehen in jedem Setup).",
      },
      {
        label: "Durchsetzung in der Datenbank",
        detail:
          "Die Anwendung verbindet sich über eine PostgreSQL-Rolle ohne Superuser-Rechte, die Row-Level Security nicht umgehen kann, und bindet den aktiven Mandanten je Transaktion über SET LOCAL.",
      },
      {
        label: "Authentifizierung & Latenz",
        detail:
          "{13|tokens} ungültige, unberechtigte oder manipulierte Token-Testfälle über {8|tokens} Ablehnungskategorien (abgelaufen, unbekannter/falscher Aussteller/rotierter Schlüssel, falsche Zielgruppe/ID-Token, manipulierte Signatur/Payload, unzulässiger Algorithmus alg=none/HS256, fehlender Mandant, fehlendes Token sowie gültiges Token ohne Rolle) plus {5|tokens} gültige Kontroll-Tokens werden in der CI gegen einen laufenden Keycloak-Container geprüft. Der Mehraufwand vergleicht denselben Endpunkt mit und ohne Schutz über je {3.000|overhead} Anfragen.",
      },
    ],
    results: [
      "Mandantentrennung ({252|isolation} Versuche: {72|isolation} Lese- und {180|isolation} Schreibversuche): {0|isolation} kamen mit Filter plus Row-Level Security oder mit Row-Level Security allein durch, {108|isolation} sickerten bei reinem ORM-Filter durch ({18|isolation} Lese- und {90|isolation} Schreibversuche, alle {108 von 108|isolation} über die fehlerhaften Endpunkte) und {198|isolation} ohne Schutz ({72 von 72|isolation} ungeschützte Leseversuche plus {126 von 180|isolation} Schreibversuche, einschließlich aller {108|isolation} fehlerhaften Endpunkt-Versuche).",
      "Token-Prüfung (Keycloak live): {13 von 13|tokens} ungültige oder manipulierte Token-Fälle über {8|tokens} Fehlerkategorien abgewiesen ({5 von 5|tokens} gültige Kontroll-Tokens akzeptiert).",
      "Latenz-Mehraufwand: {0,61 ms|overhead} im Median (p50) pro Anfrage.",
    ],
    limits: [
      "Ein Mandant pro Token. Nutzer in mehreren Keycloak-Organisationen bräuchten einen expliziten Schritt zur Mandantenwahl.",
      "Token-Widerruf wird nicht geprüft, daher sollten Access-Tokens kurzlebig bleiben.",
      "Die Argo-CD-Anwendung wird gegen das Schema geprüft, aber nie auf einen echten Cluster synchronisiert.",
    ],
    reproduceNote:
      "Die Integrationstests und Experimente benötigen PostgreSQL, Redis und Keycloak. Die CI startet alle drei als Container und führt bei jedem Push dieselben Befehle aus.",
  },

  "sql-under-compression": {
    question:
      "Wenn ein kleines offenes Code-Modell für llama.cpp quantisiert wird: Wie viele korrekte SQL-Antworten verliert es, und was spart es bei Dateigröße, Arbeitsspeicher und Geschwindigkeit?",
    answer:
      "4-Bit-Quantisierung kostet messbare SQL-Ausführungsgenauigkeit, während 8-Bit und 5-Bit auf dem vollständigen Spider-Entwicklungsset keinen nachweisbaren Verlust zeigen. Im Gegenzug schrumpft 4-Bit die Modelldatei auf ein Drittel von f16 und erzeugt Tokens mehr als doppelt so schnell. Allerdings braucht q4_k_m durch das Laufzeit-Repacking der Gewichte in llama.cpp mehr RAM als q5_k_m.",
    analysis: [
      {
        label: "Datensatz & Prompt",
        detail:
          "Alle {1.034|full} Fragen des Spider-Entwicklungssets auf echten SQLite-Schemata. Jeder Prompt enthält nur die CREATE-TABLE-Anweisungen und die Frage, mit Greedy-Decoding (Temperatur {0|f16Full}, höchstens {256|f16Full} neue Tokens).",
      },
      {
        label: "Verglichene Präzisionen",
        detail:
          "Vier llama.cpp-Formate von Qwen2.5-Coder-1.5B-Instruct: f16 als Referenz sowie q8_0, q5_k_m und q4_k_m.",
      },
      {
        label: "Bewertung & Paarung",
        detail:
          "Ausführungsgenauigkeit prüft, ob die erste erzeugte SQL-Anweisung auf SQLite exakt die Referenzzeilen liefert. Jede Präzision wird Frage für Frage mit f16 gepaart und über einen exakten zweiseitigen Vorzeichentest allein auf den Abweichungen verglichen.",
      },
      {
        label: "Hardware-Isolation",
        detail:
          "Dateigröße, Spitzen-Arbeitsspeicher (VmHWM) und Tokens pro Sekunde stammen aus vier direkt aufeinanderfolgenden Läufen auf demselben GitHub-Runner mit {2|speedFiles} vCPUs, damit Maschinenunterschiede sich nicht mit der Kompression vermischen.",
      },
    ],
    results: [
      "Genauigkeitsverlust bei 4-Bit: q4_k_m beantwortete {614|q4Full} von {1.034|full} Fragen richtig gegenüber {647|f16Full} bei f16, ein Rückgang um {3,2 Punkte|accuracyRun} ({59 verlorene und 26 gewonnene Fragen|q4Full}, exakter Vorzeichentest {p < 0,001|q4Full}).",
      "Höhere Präzisionen: q8_0 ({6|q8Full} verloren, {5|q8Full} gewonnen) und q5_k_m ({14|q5Full} verloren, {20|q5Full} gewonnen) zeigten keinen statistisch signifikanten Verlust gegenüber f16.",
      "Größe, Tempo und Speicher: q4_k_m belegt {ein Drittel der f16-Größe|speedFiles} und erreicht {2,6-mal so viele Tokens pro Sekunde|speedRun}, braucht aber mehr Spitzen-RAM als q5_k_m ({2,03 gegenüber 1,56 GB|speedFiles}), weil llama.cpp eine neu gepackte Gewichtskopie im Speicher hält ({596,53 MiB|q4Load}).",
    ],
    limits: [
      "Ein kleines Modell auf einem öffentlichen Datensatz, den es sehr wahrscheinlich im Training gesehen hat. Entscheidend ist der Vergleich zwischen den Präzisionen, nicht die absolute Trefferquote.",
      "Mein erster Lauf mit {200|speedFiles} Fragen konnte den 4-Bit-Verlust noch nicht sehen ({p = 0,42|q4First}). Erst das vollständige Set reichte dafür aus.",
      "Die Geschwindigkeit stammt aus einem Lauf auf einer geteilten Maschine. Andere Maschinen liefern andere Geschwindigkeiten.",
    ],
    reproduceNote:
      "Oder im Actions-Tab: den Benchmark-Workflow mit allen Fragen und allen vier Präzisionen starten. Der veröffentlichte Genauigkeitslauf dauerte {1 Stunde 41 Minuten|accuracyRun} auf vier GitHub-Maschinen parallel.",
  },

  "release-gate": {
    question:
      "Darf dieses Kandidatenmodell das aktuelle Release ersetzen, und falls nicht, warum? Und was soll das Urteil lauten, wenn der Benchmark keine Aussage zulässt?",
    answer:
      "Ein Release-Gate sollte einen nicht aussagekräftigen Benchmark nie als Freigabe werten. Auf den echten Daten aus sql-under-compression hält das Gate q4_k_m zurück, weil der Genauigkeitsverlust trotz hohem Tempo über der Vorgabe liegt, gibt q8_0 frei und meldet für q5_k_m „nicht entscheidbar“, weil zu viele Fragen voneinander abwichen, um eine regelwidrige Verschlechterung auszuschließen.",
    analysis: [
      {
        label: "Dreistufiges Urteil",
        detail:
          "Zurückhalten bedeutet, dass ein statistisch signifikanter Verlust über der zulässigen Grenze liegt; nicht entscheidbar bedeutet, dass zwar kein Verlust bewiesen wurde, dem Lauf aber die Teststärke fehlte, einen Verlust in zulässiger Höhe zu erkennen; freigeben deckt alles Übrige ab.",
      },
      {
        label: "Gepaarte Statistik",
        detail:
          "Paart Kandidat und Referenz Frage für Frage ausschließlich über die Abweichungen (verloren gegen gewonnen) in einem exakten zweiseitigen Vorzeichentest und berechnet dann den kleinsten erkennbaren Nettoverlust bei dieser Abweichungszahl, um Freigabe von nicht entscheidbar zu trennen.",
      },
      {
        label: "Standard-Regelwerk",
        detail:
          "Erlaubt höchstens {1 Punkt|policy} Genauigkeitsverlust ({10,3|q4Data} Nettofragen von {1.034|q4Data}) zum Signifikanzniveau {0,05|policy}, verlangt mindestens die {1,2-fache|policy} Token-Geschwindigkeit und setzt eine konfigurierte Speicher-Obergrenze von {4 GB|policy} (die gemessenen Spitzenwerte liegen deutlich darunter bei {1,56 bis 2,08 GB|speedData} für die quantisierten Kandidaten und {3,53 GB|speedData} für f16; Tempo und Speicher liefern nur freigeben oder zurückhalten).",
      },
      {
        label: "Prüfung",
        detail:
          "Getestet gegen die eingecheckten Ergebnisse von sql-under-compression sowie mit einem Live-CI-Check über Docker Compose, der den laufenden Dienst für das Halte-Urteil bei q4_k_m abfragt.",
      },
    ],
    results: [
      "Urteil für q4_k_m (zurückhalten): {59 verlorene und 26 gewonnene Fragen|q4Data} gegenüber f16 aus {1.034|q4Data} Spider-Dev-Fragen ({33|q4Data} netto verloren, {3,2 Punkte|q4Data}, {p = 0,00045|statsTests}), womit die Grenze von {1 Punkt|policy} ({10,3|q4Data} Fragen) gerissen wird, obwohl die Erzeugung {2,60-mal|speedData} schneller läuft ({20,45 gegenüber 7,86 Tokens/s|speedData}) und bei {2,03 GB|speedData} Spitzen-RAM unter der Grenze von {4 GB|policy} bleibt.",
      "Urteile für q8_0 und q5_k_m: q8_0 wird freigegeben; q5_k_m liefert nicht entscheidbar, weil {34|statsTests} abweichende Fragen noch immer einen Verlust von {1 Punkt|policy} verbergen könnten.",
      "Erkennbare Verlustschwellen: Der kleinste Nettoverlust, den der Vorzeichentest melden kann, liegt bei {9, 14 und 21 Fragen|statsTests} für q8_0, q5_k_m und q4_k_m.",
      "Testsuite: {134 Tests|ci} laufen in der CI grün ({118 Backend-Tests und 16 Frontend-Tests|ci}).",
    ],
    limits: [
      "Das Gate vergleicht den beobachteten Verlust mit der erlaubten Grenze. Es ist kein formaler Nicht-Unterlegenheitstest.",
      "Eine einzelne JSON-Datei dient als Release-Speicher für einen Prozess, ohne Authentifizierung.",
    ],
    reproduceNote:
      "Die Anwendung läuft danach auf localhost. Die Dateien unter data/ sind Kopien der Benchmark-Ergebnisse, abgesehen von den Zeilenenden inhaltsgleich.",
  },

  "how-many-questions": {
    question:
      "Wie viele Fragen braucht eine Evaluation, um zu erkennen, dass eine neue Modellversion, etwa eine 4-Bit-Kopie, schlechter antwortet als die alte?",
    answer:
      "Die nötige Stichprobengröße hängt von zwei Größen ab: dem Verlust, den man finden will, und dem Anteil der Fragen, bei denen sich beide Modellversionen unterscheiden. Der exakte gepaarte Vorzeichentest zeigt, warum ein kleiner Pilotlauf den 4-Bit-Verlust in sql-under-compression übersehen hat: Er hatte schlicht viel zu wenig Teststärke, kein Pech, und Normalapproximationen unterschätzen die nötige Fragenzahl bei kleinen Evaluationen.",
    analysis: [
      {
        label: "Statistisches Modell",
        detail:
          "Beide Modelle beantworten dieselben Fragen, sodass nur Abweichungen (verloren gegen gewonnen) Signal tragen. Die Zahl der Abweichungen ist binomialverteilt, und unter der Bedingung einer Abweichung geht eine Frage mit der Wahrscheinlichkeit (Abweichungsrate + Verlust) geteilt durch die doppelte Abweichungsrate verloren.",
      },
      {
        label: "Exakte Berechnung",
        detail:
          "Summiert exakte binomiale Abweichungswahrscheinlichkeiten gegen ganzzahlige Schwellen des exakten zweiseitigen Vorzeichentests (Standardniveau {0,05|readme}) und verwirft nur Randterme mit einer Gesamtsumme unter {1e-18|readme}.",
      },
      {
        label: "Rundungsempfindlichkeit",
        detail:
          "Bietet --from, um die ganzzahligen Rohwerte (verloren, gewonnen, gesamt) direkt aus einem abgeschlossenen Lauf einzulesen, damit das Runden von Raten auf eine Nachkommastelle den Stichprobenplan nicht verschiebt.",
      },
      {
        label: "Prüfung",
        detail:
          "Abgeglichen mit vollständiger Auszählung aller Ausgänge bis {47 Fragen|readme} (auf {1e-12|readme} genau), direkten Scans über den Vorzeichentest und jeder veröffentlichten Schwelle in sql-under-compression.",
      },
    ],
    results: [
      "Teststärke auf sql-under-compression ({85 von 1.034|readme} abweichend, {59 Fragen verloren, 26 gewonnen|readme}, {3,2 Punkte|readme} Verlust): Um den Verlust mit {80 %|readme} Teststärke zu finden, sind {668 Fragen|readme} nötig; ein Lauf mit {200 Fragen|readme} hat nur eine Chance von {26,9 %|readme}.",
      "Verlauf der Teststärke über die Laufgröße: Steigt von {11 %|powerTests} bei {100 Fragen|powerTests} auf {94 %|powerTests} bei allen {1.034|powerTests} Fragen.",
      "Exakt gegen Normalapproximation: Die Normalapproximation unterschätzt den Plan mit {626 Fragen|decisions} statt {668|decisions} ({7 %|decisions} zu klein). Gerundete Eingaben ({8,2 %|readme}, {3,2 Punkte|readme}) verschieben den Plan auf {663 Fragen|readme} und {27,1 %|readme} bei {200|readme}.",
      "Kleinster erkennbarer Verlust (bei {8,2 %|readme} Abweichungsrate und {80 %|readme} Teststärke): {5,8 Punkte|readme} bei {200 Fragen|readme} und {2,6 Punkte|readme} bei {1.034|readme}. {132 Tests|ci} bestehen in der CI.",
    ],
    limits: [
      "Die beiden Eingaben sind Annahmen. Den Verlust, den ein Lauf gerade erst gemessen hat, zur Erklärung genau seines eigenen p-Werts zu benutzen, ist zirkulär. Ein Plan sollte den kleinsten Verlust verwenden, der fachlich ins Gewicht fällt, etwa das Maximum, das ein Release verlieren darf.",
      "Die Abweichungsrate eines Pilotlaufs ist selbst unsicher. Eine höhere Abweichungsrate verlangt mehr Fragen für denselben Verlust, daher ist das obere Ende des Pilot-Intervalls die sichere Wahl.",
      "Fragen werden als unabhängig angenommen. Die Fragen in Spider teilen sich {20 Datenbanken|readme}, und Fragen zur selben Datenbank scheitern oft gemeinsam. Dann ist das echte Rauschen größer als vom Vorzeichentest unterstellt, und ein Plan aus diesem Werkzeug fällt zu klein aus.",
      "Nur ein Verlust zählt. Der Test ist wie in release-gate zweiseitig, aber die Teststärke zählt nur die Läufe mit mehr verlorenen als gewonnenen Fragen.",
      "Ab {80 %|readme} abweichender Fragen kann die Teststärke mit einer zusätzlichen Frage leicht sinken, sodass auch ein kleinerer Lauf das Ziel erreicht: Bei {95 %|readme} Abweichung und einem Verlust von {73 Punkten|readme} meldet das Werkzeug {15 Fragen|readme}, obwohl {13|readme} bereits {80 %|readme} erreichen. Unter {80 %|readme} trat kein solcher Fall auf.",
      "Läufe reichen bis {100.000 Fragen|readme}, und ein Plan mit höherem Bedarf weist darauf hin. Der langsamste gemessene Plan dauerte {14 s|readme}.",
    ],
    reproduceNote:
      "Läuft direkt aus dem Klon ohne Installation, weil das Werkzeug nur die Python-Standardbibliothek nutzt. Der erste Befehl gibt den obigen Plan aus, der dritte den kleinsten Verlust, den ein voller Lauf erkennt. Die Testwerkzeuge werden nur für die Prüfungen gebraucht. Die CI führt ruff, mypy im Strict-Modus, vulture und die Tests aus.",
  },

  "table-aware-chunking": {
    question:
      "Findet ein Chunker, der Tabellen zusammenhält, die Belege für eine Frage häufiger als einer, der nach Länge schneidet, bei gleichem Größenbudget und demselben Embedding-Modell?",
    answer:
      "Gegenüber festen Token-Fenstern ja, und zwar bei beiden getesteten Chunk-Budgets, weil reine Längenschnitte Tabellenzeilen von ihren Köpfen und dem umliegenden Kontext trennen. Gegenüber einem rekursiven Absatz-und-Zeilen-Splitter setzt sich tabellenbewusstes Chunking erst beim engeren Budget klar ab, wenn Tabellen tatsächlich geteilt werden müssen.",
    analysis: [
      {
        label: "Datensatz & Aufteilung",
        detail:
          "Der FinQA-Korpus aus Finanzberichten mit {2.789|manifest} Seiten und {8.281|manifest} Fragen insgesamt ({6.251|manifest} Training, {883|manifest} Dev, {1.147|manifest} Test über {380|manifest} Testseiten).",
      },
      {
        label: "Art der Belege",
        detail:
          "Bei den {1.147|manifest} ausgewerteten Testfragen brauchen {706|manifest} ausschließlich Tabellenbelege, {283|manifest} ausschließlich Textbelege und {158|manifest} gemischte Belege aus Tabelle und Text.",
      },
      {
        label: "Chunker & Budgets",
        detail:
          "Vergleicht feste Token-Fenster, einen rekursiven Absatz- und Zeilensplitter sowie einen strukturbewussten Chunker, der Tabellen ganz lässt oder Tabellenköpfe über ganze Zeilengruppen wiederholt, bei identischen Budgets von {128|cmp} und {256|cmp} Tokens.",
      },
      {
        label: "Retrieval & Statistik",
        detail:
          "Alle Varianten nutzen multilingual-e5-small über alle {2.789|manifest} Seiten, bewertet nach evidence recall@5 mit gepaarten Vergleichen und seitenweise geclusterten Bootstrap-Intervallen. Vorab festgelegte Vergleiche bleiben sauber von einer nachträglichen Kontextpräfix-Variante getrennt.",
      },
    ],
    results: [
      "Gegen feste Token-Fenster (alle {1.147|cmp} FinQA-Testfragen): {+9,3|cmp} Punkte recall@5 bei {256 Tokens|cmp} ({95-%-Intervall +5,7 bis +13,0|cmp}) und {+11,7|cmp} Punkte bei {128 Tokens|cmp} ({+8,1 bis +15,3|cmp}).",
      "Gegen den rekursiven Splitter: kein messbarer Unterschied bei {256 Tokens|cmp} ({+1,2, Intervall -0,6 bis +3,1|cmp}), aber ein klarer Gewinn von {+3,3|cmp} Punkten bei {128 Tokens|cmp}.",
    ],
    limits: [
      "Eine Domäne (Finanzberichte), ein kleines Embedding-Modell, nur Englisch.",
      "Nur Retrieval: Es wurden keine Antworten eines Sprachmodells bewertet.",
    ],
    reproduceNote:
      "Läuft auf der CPU. Der Befehl lädt und prüft FinQA, zerlegt die Dokumente, erzeugt Embeddings, sucht, vergleicht und gibt jede Tabelle aus. Die CI führt die Tests und einen kleinen Smoke-Lauf bei jedem Push aus.",
  },

  "gpu-fleet-scheduling": {
    question:
      "Wie viel schneller werden Jobs auf einer Flotte aus alten und neuen GPUs fertig, wenn der Scheduler weiß, welcher Job auf welchem GPU-Typ am besten läuft?",
    answer:
      "Unter Benchmark-Geschwindigkeiten halbiert typbewusste Zuweisung die mittlere Job-Durchlaufzeit ungefähr, weil Jobs auf freien schnelleren GPUs landen statt wegen kürzerer Warteschlangen. Die wiederholten Jobs des Traces selbst wurden auf einer neueren GPU kaum schneller. Der Wert von {6,7 %|sensitivity} ist genau dieser Vergleich, wenn jeder Benchmark-Abstand in die Potenz {0,1|sensitivity} gehoben wird, also noch leicht über dem angepassten Exponenten, kein Gewinn, den der Trace selbst gemessen hat.",
    analysis: [
      {
        label: "Cluster-Trace & Flotte",
        detail:
          "Alibaba-PAI-Produktivtrace mit {6.742 GPUs|fleet} über fünf GPU-Typen, abgespielt über zehn getrennte Zweitagesfenster mit gepaarten Seeds und Bootstrap-Intervallen.",
      },
      {
        label: "Simulator & Warteschlangenprüfung",
        detail:
          "Ereignisdiskreter Simulator mit anteiligem GPU-Sharing und Best-Fit-Packen. Vor den Policy-Läufen gegen exakte Warteschlangentheorie validiert: M/M/1, M/M/c (Erlang C), M/D/1 (Pollaczek-Chintschin) und das Gesetz von Little.",
      },
      {
        label: "Mechanismus-Prüfung",
        detail:
          "Bei der eigenen Last des Traces bleibt die mittlere Wartezeit für beide Scheduler unter einer Sekunde, was bestätigt, dass jede Verkürzung der Durchlaufzeit aus Geschwindigkeitsunterschieden der GPUs stammt und nicht aus kürzeren Schlangen.",
      },
      {
        label: "Empirische Kalibrierung",
        detail:
          "Glich die Benchmark-Geschwindigkeitstabelle mit wiederholten Jobs im Trace ab (zugeordnet über identisches PAI-Gruppen-Tag und identische GPU-Anforderung), die auf mehreren GPU-Typen liefen, und variierte anschließend einen Skalierungsexponenten von null bis zum Quadrat der Benchmark-Abstände.",
      },
    ],
    results: [
      "Unter Benchmark-Annahmen: Die mittlere Job-Durchlaufzeit sinkt um {53 %|main} ({95-%-KI 52 bis 54 %|main}), von {83,3 auf 39,3 Minuten|main}, und liegt in {10 von 10|main} gepaarten Seeds vorn; selbst halbierte Geschwindigkeitsabstände bringen noch {30,5 %|sensitivity}.",
      "Empirische Trace-Kalibrierung: Über {9.241 Jobs|calibration}, die sowohl auf GPUs der K80-Klasse als auch auf P100 liefen, dauerte der Medianlauf auf der älteren GPU {1,01-mal|calibration} so lange statt {3,10|calibration} laut Benchmarks.",
      "Skalierter Sensitivitätsfall: Werden die Geschwindigkeitsabstände auf den Exponenten {0,1|sensitivity} gestaucht (noch leicht über dem, was wiederholte Jobs zeigen), sinkt der Scheduling-Gewinn auf {6,7 %|sensitivity}.",
      "Warteschlangen-Validierung: Alle {5 Fälle|validation} gegen exakte M/M/1-, M/M/c- und M/D/1-Theorie landeten innerhalb eines Standardfehlers.",
    ],
    limits: [
      "Der Trace verrät nicht, wie schnell ein Job auf anderer Hardware gelaufen wäre, weshalb die Geschwindigkeitstabelle aus Benchmarks stammt. Gegen den Trace geprüft ergab die Anpassung an die Laufzeiten von {11.519 wiederholten Jobs|calibration} auf zwei oder mehr GPU-Typen die Potenz {-0,12|calibration} und für lange Läufe mit einer Aufgabe und einer Instanz {+0,05|calibration} ({95-%-KI +0,02 bis +0,09|calibration}). Warum diese Jobs auf schnelleren GPUs kaum zulegten, bleibt offen, und Läufe desselben Jobs auf verschiedenen Typen hatten nicht zwingend dieselben Eingaben.",
      "Keine Netzwerktopologie und keine gegenseitige Störung zwischen Jobs, die sich eine GPU teilen.",
    ],
    reproduceNote:
      "Der Trace-Download wird gegen die veröffentlichten Prüfsummen verifiziert. Die CI führt die Tests aus, prüft die Übereinstimmung zwischen README-Tabellen und Ergebnisdateien, lässt jedes Experiment auf einem eingecheckten Sechs-Stunden-Ausschnitt des Traces laufen und führt die Kalibrierung auf einer eingecheckten Stichprobe wiederholter Jobs aus.",
  },

  "spec-decode-under-load": {
    question:
      "Spekulatives Dekodieren beschleunigt eine einzelne Anfrage auf einer freien GPU, weil das Prüfen von Entwurfs-Tokens fast nichts kostet. Unter gleichzeitiger vLLM-Last nehmen verworfene Vorschläge anderen Anfragen Rechenzeit weg: Ab welcher Parallelität lohnt sich welcher Drafter nicht mehr, und verändert Spekulation Greedy-Antworten?",
    answer:
      "Leichtgewichtige einschichtige EAGLE-3-Entwürfe verdoppeln den Einzelstrom-Durchsatz und bleiben weit in die parallele Last hinein schneller als die Baseline; eine kürzere Entwurfslänge schiebt die Gewinnschwelle noch weiter hinaus. Prompt-n-Gramm-Lookup verliert seinen Vorteil schon bei geringer Parallelität, und ein eigenständiges Qwen3-0.6B-Draft-Modell bremst trotz hoher Akzeptanz auf jeder Laststufe, weil zusätzliche Draft-Durchläufe die Latenz aufblähen. Mit aktiviertem Batch-invariantem Scheduling reproduziert EAGLE-3 die Greedy-Baseline Token für Token.",
    analysis: [
      {
        label: "Modelle & Drafter",
        detail:
          "Qwen3-8B in BF16 und offizielles W8A16-FP8 auf einer NVIDIA A100-SXM4-40GB unter vLLM 0.33.0 ({82 Läufe|summary}, {0|tables} fehlgeschlagene Anfragen), im Vergleich zwischen Prompt-n-Gramm-Lookup, eigenständigem Qwen3-0.6B und dem einschichtigen EAGLE-3-Kopf von RedHatAI bei Entwurfslängen von {1, 3 und 5|tables}.",
      },
      {
        label: "Workloads & Laststufen",
        detail:
          "Zwei gegensätzliche Workloads (alle {1.034|tables} SQL-Prompts aus Spider-Dev und {80|tables} erste Züge aus MT-Bench), gemessen bei vier geschlossenen Parallelitätsstufen ({1, 8, 32 und 128|tables} parallele Anfragen), Greedy und ohne Prefix-Caching.",
      },
      {
        label: "Telemetrie & Verlustfreiheit",
        detail:
          "Positionsweise Entwurfs-Akzeptanz aus vLLM /metrics protokolliert und mit den gestreamten Client-Chunks abgeglichen. Token-für-Token-Verlustfreiheit im Greedy-Modus und SQL-Ausführungsgenauigkeit wurden sowohl mit als auch ohne VLLM_BATCH_INVARIANT=1 geprüft, dazu die Betriebskosten bei {0,816 USD|tables} pro A100-Stunde.",
      },
    ],
    results: [
      "BF16 EAGLE-3 auf MT-Bench: {154 Tokens/s|tables} ({2,03-mal|tables}) bei {1|tables} Anfrage und {3.007 Tokens/s|tables} ({1,59-mal|tables}) bei {32|tables}, fällt bei rund {112|tables} unter die Baseline ({0,94-mal|tables} bei {128|tables}). Mit {1|tables} Entwurfs-Token liegt es bei {128|tables} noch vorn ({5.011 gegenüber 4.722 Tokens/s|tables}, {1,06-mal|tables}, {0,045 USD|tables} pro Million Ausgabe-Tokens).",
      "FP8 + EAGLE-3: Erreicht {221 Tokens/s|tables} ({4 ms|tables} Median-TPOT, {1,88-mal|tables} gegenüber reinem FP8 und {221 gegenüber 76 Tokens/s|tables} gegenüber BF16) bei {1|tables} Anfrage und kippt bei rund {50|tables} parallelen Anfragen ({28|tables} auf Spider).",
      "Andere Drafter: Prompt-n-Gramm-Lookup fällt bei {6 bis 18|tables} parallelen Anfragen unter die Baseline ({0,46-mal|tables} bei {128|tables}); eigenständiges Qwen3-0.6B erreicht die höchste Akzeptanz ({3,22 Tokens/Schritt|tables} auf Spider), läuft aber überall nur bei {0,39- bis 0,94-mal|tables}, weil drei Draft-Durchläufe die Median-TTFT von {30 auf 130 ms|tables} heben.",
      "Verlustfreiheit & Telemetrie-Check: Mit VLLM_BATCH_INVARIANT=1 stimmt EAGLE-3 bei {1.034 von 1.034|tables} Spider-Fragen exakt mit der Baseline überein, sowohl bei {8 als auch bei 128|tables} parallelen Anfragen ({1,56-fache|tables} Beschleunigung bei {8|tables}). Über {45|tables} bewertete Spider-Läufe blieb die SQL-Genauigkeit zwischen {67,8 und 68,9 %|tables} (alle gepaarten Vorzeichentests {p >= 0,180|tables}); jede einzelne der {1.192|tables} Abweichungen ohne Batch-Invarianz hielt beide konkurrierenden Tokens unter den Top {20|tables} ({499|tables} mit einem Logprob-Abstand unter {0,01|tables}, Median {0,1250|tables}), und die Client-Chunk-Raten deckten sich mit den Engine-Metriken ({2,30 gegenüber 2,29|tables} bei EAGLE-3, {1,16 gegenüber 1,16|tables} bei n-Gramm unter Last {1|tables}).",
    ],
    limits: [
      "Eine GPU (NVIDIA A100-SXM4-40GB, sm_80), eine Modellfamilie (Qwen3-8B) und vLLM 0.33.0. Auf Hopper- oder Blackwell-GPUs mit nativen FP8-Tensor-Cores skaliert FP8-Prefill bei hoher Parallelität weiter als der reine Gewichtspfad W8A16 Marlin auf Ampere.",
      "Nur Greedy-Decoding und nur erste Züge auf MT-Bench; Sampling mit Temperatur ungleich null verändert die Akzeptanzraten, und mehrstufiger Chat mit Prefix-Caching verändert die Prefill-Kosten.",
    ],
    reproduceNote:
      "Testsuite und Trockenlauf mit Mock-Engine brauchen keine GPU und laufen bei jedem Push in der CI. Das Neuerzeugen der Tabellen und SVG-Diagramme aus den {82|summary} eingecheckten A100-Laufdateien dauert wenige Sekunden auf der CPU; die vollständigen GPU-Skripte liegen unter run/.",
  },

  "int4-gemv-cuda": {
    question:
      "Einzel-Token-Decode liest jedes Schichtgewicht genau einmal für eine einzige Multiply-Add-Operation und hängt damit direkt an der Speicherbandbreite: Wie nah kommt ein eigener CUDA-4-Bit-GEMV-Kernel für reine Gewichtsquantisierung auf Turing-, Ampere- und Blackwell-GPUs an die DRAM-Obergrenze?",
    answer:
      "Das Entpacken der 4-Bit-Gewichte direkt in den Registern im Skalarprodukt nähert sich der rohen DRAM-Leseobergrenze und schlägt fp16-cuBLAS bei Batch eins auf Blackwell- und Turing-GPUs um etwa das Dreifache, während vorheriges Dequantisieren nach fp16 vor cuBLAS durch den zusätzlichen Speicherverkehr stark abfällt. Akkumulation in float32 hält beim Durchsatz mit PyTorchs bfloat16-tinygemm Schritt, senkt den maximalen numerischen Fehler aber um eine Größenordnung und bleibt bei kleinen Batches vor fp16-cuBLAS, bis Tensor Cores die FP32-Kerne überholen.",
    analysis: [
      {
        label: "Format & Kernel",
        detail:
          "Symmetrische gruppenweise 4-Bit-Gewichte (Gruppengröße {128|blackwell} mit float16-Skalen, {4,125 Bit|blackwell} pro Gewicht): Ausgerichtete 128-bit-Ladevorgänge entpacken acht Nibbles über Bit-Operationen auf der float32-Mantisse direkt in Registern und reduzieren über Warps, ohne dequantisierte Gewichte ins DRAM zurückzuschreiben.",
      },
      {
        label: "Hardware & Schichtformen",
        detail:
          "Getestet auf 7B- und 70B-Schichtformen von Batch {1 bis 32|blackwell} über drei GPU-Architekturen mit 1 Hz Temperatur- und Leistungstelemetrie: Blackwell sm_120 (RTX PRO 6000 Server, {96 GB|blackwell} GDDR7), Turing sm_75 (Tesla T4) und Ampere sm_86 (RTX 3050 Laptop).",
      },
      {
        label: "Kalt-L2-Zeitmessung",
        detail:
          "CUDA-Graph-Replay ({50|blackwell} Durchläufe je Form und Batch) im Wechsel über {12 bis 47|blackwell} getrennte Gewichtskopien auf dem {128 MB|blackwell} großen L2-Cache von Blackwell, damit jeder Start wirklich aus dem DRAM streamt.",
      },
      {
        label: "Korrektheit & Compiler",
        detail:
          "Geprüft gegen exakte float64-Referenzprodukte über ausgerichtete Formen, Batch {3|blackwell} ohne Template-Spezialisierung und mehrteiligen Batch {40|blackwell}; die CI kompiliert mit nvcc 12.8 und nvcc 13.5 für sm_75, sm_80 und sm_90 inklusive Prüfung auf Register-Spills.",
      },
    ],
    results: [
      "Blackwell (RTX PRO 6000, {1.598 GB/s|blackwell} theoretisch, {1.530 GB/s|blackwell} reine Leseobergrenze): {1.030 bis 1.289 GB/s|blackwell} effektive DRAM-Bandbreite bei Batch {1|blackwell} ({2,91- bis 3,57-fache|blackwell} Verkürzung der Laufzeit gegenüber fp16-cuBLAS bei {1.301 bis 1.435 GB/s|blackwell}, von {63,3 auf 21,7 µs|blackwell} am unteren Ende und von {95,9 auf 26,9 µs|blackwell} auf {8192 × 8192|blackwell}, weil 4-Bit fast {4-mal|blackwell} weniger Bytes liest), bleibt bei Batch {8|blackwell} {1,28- bis 1,53-mal|blackwell} vorn ({20,1 gegenüber 25,7 µs|blackwell} bis {64,3 gegenüber 98,3 µs|blackwell}), mit einer p10-bis-p90-Streuung unter {5,9 %|blackwell} über {96|blackwell} gemessene Konfigurationen ({28 bis 48 °C|blackwell}).",
      "Numerische Genauigkeit gegen PyTorch tinygemm: Hält den Durchsatz von bfloat16-tinygemm ({1.018 bis 1.347 GB/s|blackwell}) bei {9,9-mal|blackwell} kleinerem maximalem relativem Fehler gegen float64 ({2,16e-04 gegenüber 2,14e-03|blackwell}).",
      "Turing (Tesla T4, {320 GB/s|t4} theoretisch, {269 GB/s|t4} reines Lesen, {48 bis 62 °C|t4}): {182 bis 199 GB/s|t4} im Median ({2,78- bis 2,99-mal|t4} schneller als fp16-cuBLAS bei {253 bis 259 GB/s|t4}, {125,6 gegenüber 348,6 µs|t4} bis {173,7 gegenüber 519,2 µs|t4}, bis zu {259 GB/s|t4} in den schnellsten Wiederholungen vor der {70 W|t4}-Leistungsgrenze), während naives Dequantisieren plus cuBLAS auf {19 bis 20 GB/s|t4} einbricht ({0,29- bis 0,30-mal|t4}: {1.790,2 gegenüber 519,2 µs|t4} und {438,2 gegenüber 132,7 µs|t4}).",
      "Ampere-Laptop (RTX 3050, {176 GB/s|laptop} theoretisch, reiner Lese-Kernel {167 GB/s|laptop} im Median und {168 GB/s|laptop} Bestwert): Der fusionierte Kernel erreichte bei Batch {1|laptop} im Median {63 bis 107 GB/s|laptop}, während seine jeweils schnellste ungedrosselte Einzelwiederholung {155 bis 169 GB/s|laptop} erreichte (Spitzenwert knapp über dem dauerhaften Lese-Median, weiter unter dem {176 GB/s|laptop}-DRAM-Maximum), da thermisches Drosseln bei {65 bis 88 °C|laptop} die Streuung bis auf {113 %|laptop} aufweitete.",
      "Verifikation: {144|blackwell} Korrektheitsprüfungen bestehen auf Blackwell und Ampere ({112|t4} auf T4), bei {0|ci} Register-Spills in der CI.",
    ],
    limits: [
      "Der Kernel nutzt FP32-CUDA-Kerne statt Tensor Cores: Sobald die Batch-Größe auf Blackwell über {8|blackwell} (oder auf T4 über {4|t4}) steigt, überholt Tensor-Core-fp16-cuBLAS ihn ({0,50- bis 0,69-mal|blackwell} bei Batch {16|blackwell}: {51,6 gegenüber 25,9 µs|blackwell} auf {4096 × 4096|blackwell} bis {142,1 gegenüber 98,3 µs|blackwell} auf {8192 × 8192|blackwell}); ab dort ist ein Tensor-Core-W4A16-Kernel wie Marlin nötig.",
      "Die Schichten werden isoliert auf synthetischen normalverteilten Gewichten gemessen: Die Kernel-Geschwindigkeit hängt nur von Tensorform und Speicherverkehr ab, während echte LLM-Ausreißerkanäle aktivierungsabhängige Skalierung brauchen, um die Modellqualität zu halten.",
    ],
    reproduceNote:
      "Unit-Tests, der CPU-Trockenlauf sowie die Register- und Spill-Prüfungen mit nvcc 12.8 und nvcc 13.5 laufen ohne GPU in GitHub Actions; eigenständige Colab-Notebooks wiederholen die T4- und Blackwell-Läufe vollständig.",
  },
};
