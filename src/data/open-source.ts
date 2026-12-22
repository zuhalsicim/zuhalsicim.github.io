// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import type { Localized } from "./types.ts";

export interface PullRequest {
  readonly repo: string;
  readonly number: number;
  readonly url: string;
  readonly state: "merged" | "open";
  /** True when a maintainer has approved an open pull request. */
  readonly approved?: true;
  /** ISO date, set for merged pull requests. */
  readonly merged?: string;
  readonly what: Localized<string>;
}

/** Checked with `gh pr view` on this date; scripts/check-pr-states.ts compares it with GitHub again. */
export const PR_STATES_CHECKED = "2026-12-22";

export const PULL_REQUESTS: readonly PullRequest[] = [
  {
    repo: "scipy",
    number: 26906,
    url: "https://github.com/scipy/scipy/pull/26906",
    state: "merged",
    merged: "2026-11-30",
    what: {
      en: 'Lets integrate.odeint return empty diagnostic arrays when t is empty and full_output=True; it used to stop with "negative dimensions are not allowed".',
      de: 'Lässt integrate.odeint leere Diagnose-Arrays zurückgeben, wenn t leer ist und full_output=True gesetzt ist; vorher brach es mit "negative dimensions are not allowed" ab.',
      tr: 't boş ve full_output=True olduğunda integrate.odeint fonksiyonunun boş tanılama dizileri döndürmesini sağlar; önceden "negative dimensions are not allowed" hatasıyla duruyordu.',
    },
  },
  {
    repo: "PhiFlow",
    number: 219,
    url: "https://github.com/tum-pbs/PhiFlow/pull/219",
    state: "merged",
    merged: "2026-12-04",
    what: {
      en: "Uses rhs3 instead of rhs2 in stage 4 of fluid.incompressible_rk4; with rhs2 the step was only third-order in time (measured order 3.05, now 4.06), and a new test checks the order.",
      de: "Nutzt in Stufe 4 von fluid.incompressible_rk4 rhs3 statt rhs2; mit rhs2 war der Schritt in der Zeit nur dritter Ordnung (gemessene Ordnung 3,05, jetzt 4,06), ein neuer Test prüft die Ordnung.",
      tr: "fluid.incompressible_rk4 fonksiyonunun 4. aşamasında rhs2 yerine rhs3 kullanır; rhs2 ile adım zamanda yalnızca üçüncü mertebedeydi (ölçülen mertebe 3,05, şimdi 4,06) ve yeni bir test bu mertebeyi doğruluyor.",
    },
  },
  {
    repo: "raytrax",
    number: 110,
    url: "https://github.com/proximafusion/raytrax/pull/110",
    state: "merged",
    merged: "2026-12-08",
    what: {
      en: "Avoids power-series blowup in jv_jax and jv_series_q at large arguments for plasma ray-tracing Bessel evaluations.",
      de: "Vermeidet das Aufschaukeln der Potenzreihe in jv_jax und jv_series_q bei großen Argumenten für Bessel-Auswertungen im Plasma-Raytracing.",
      tr: "Plazma ray-tracing Bessel hesaplamaları için büyük argümanlarda jv_jax ve jv_series_q içindeki kuvvet serisi patlamasını önler.",
    },
  },
  {
    repo: "pyopencl",
    number: 947,
    url: "https://github.com/inducer/pyopencl/pull/947",
    state: "merged",
    merged: "2026-12-08",
    what: {
      en: "Adds exact token-matched Platform.has_extension and Device.has_extension helpers so OpenCL extension checks do not false-match prefixes or substrings.",
      de: "Ergänzt exakte, tokenbasierte Helfer Platform.has_extension und Device.has_extension, damit Prüfungen auf OpenCL-Erweiterungen keine Präfix- oder Teilstring-Fehltreffer erzeugen.",
      tr: "OpenCL eklenti kontrollerinin ön ek veya alt dize çakışmasıyla yanlış eşleşmemesi için tam token eşleşmeli Platform.has_extension ve Device.has_extension yardımcılarını ekler.",
    },
  },
  {
    repo: "earthkit-data",
    number: 1247,
    url: "https://github.com/ecmwf/earthkit-data/pull/1247",
    state: "merged",
    merged: "2026-12-09",
    what: {
      en: "Maps Mercator true-scale latitude keyword arguments cleanly for Cartopy projections.",
      de: "Ordnet Mercator-Breitengrad-Argumente für wahre Skalierung sauber auf Cartopy-Projektionen zu.",
      tr: "Cartopy projeksiyonları için Mercator gerçek ölçek enlem argümanlarını doğru şekilde eşler.",
    },
  },
  {
    repo: "e3j",
    number: 14,
    url: "https://github.com/instadeepai/e3j/pull/14",
    state: "merged",
    merged: "2026-12-10",
    what: {
      en: "Supports arbitrary batch dimensions in spherical Harmonics and Polynomial JVP while fixing safe_norm and safe_abs edge cases.",
      de: "Unterstützt beliebige Batch-Dimensionen in sphärischen Harmonics und Polynomial-JVP und behebt Randfälle in safe_norm und safe_abs.",
      tr: "Küresel Harmonics ve Polynomial JVP içinde keyfi batch boyutlarını destekler; safe_norm ve safe_abs sınır durumlarını düzeltir.",
    },
  },
  {
    repo: "solver-benchmark",
    number: 691,
    url: "https://github.com/open-energy-transition/solver-benchmark/pull/691",
    state: "merged",
    merged: "2026-11-30",
    what: {
      en: "Keeps reference-benchmark rows of old-format CSVs out of the results; they broke the runtime variability check.",
      de: "Hält Referenz-Benchmark-Zeilen aus CSVs im alten Format aus den Ergebnissen heraus; sie brachen den Check der Laufzeitschwankung.",
      tr: "Eski biçimli CSV'lerdeki referans benchmark satırlarını sonuçların dışında tutar; çalışma süresi değişkenlik kontrolünü bozuyorlardı.",
    },
  },
  {
    repo: "mcp-clickhouse",
    number: 275,
    url: "https://github.com/ClickHouse/mcp-clickhouse/pull/275",
    state: "merged",
    merged: "2026-11-30",
    what: {
      en: "Maps the REALM_URL, BASE_URL, REQUIRED_SCOPES and AUDIENCE variables for FastMCP's KeycloakAuthProvider and names a missing one in the error; with Keycloak set in FASTMCP_SERVER_AUTH, the server used to stop at startup.",
      de: "Ordnet dem KeycloakAuthProvider von FastMCP die Variablen REALM_URL, BASE_URL, REQUIRED_SCOPES und AUDIENCE zu und nennt eine fehlende Variable in der Fehlermeldung; mit Keycloak in FASTMCP_SERVER_AUTH brach der Server vorher beim Start ab.",
      tr: "FastMCP'nin KeycloakAuthProvider bileşeni için REALM_URL, BASE_URL, REQUIRED_SCOPES ve AUDIENCE değişkenlerini eşler ve eksik olanı hata mesajında belirtir; FASTMCP_SERVER_AUTH için Keycloak seçildiğinde sunucu başlangıçta duruyordu.",
    },
  },
  {
    repo: "llama.cpp",
    number: 33312,
    url: "https://github.com/ggml-org/llama.cpp/pull/33312",
    state: "merged",
    merged: "2026-11-29",
    what: {
      en: "Warns when the GGUF converter dequantizes per-channel FP8 weights, which it used to do silently.",
      de: "Warnt, wenn der GGUF-Konverter FP8-Gewichte mit Skalierung pro Kanal dequantisiert; vorher geschah das stillschweigend.",
      tr: "GGUF dönüştürücüsü kanal bazlı FP8 ağırlıklarını dequantize ettiğinde uyarı verir; daha önce bunu sessizce yapıyordu.",
    },
  },
  {
    repo: "slint",
    number: 15457,
    url: "https://github.com/slint-ui/slint/pull/15457",
    state: "merged",
    merged: "2026-12-11",
    what: {
      en: "Removes unused embedded assets during Slint LLR optimization by pruning unreferenced entries on CompilationUnit and remapping surviving EmbeddedResourcesIdx references across generated Rust, C++, and interpreter resources.",
      de: "Entfernt ungenutzte eingebettete Assets in der Slint-LLR-Optimierung, indem nicht referenzierte Einträge auf CompilationUnit gestrichen und verbleibende EmbeddedResourcesIdx-Referenzen für Rust-, C++- und Interpreter-Ausgaben neu zugeordnet werden.",
      tr: "Slint LLR optimizasyonunda CompilationUnit üzerindeki referanssız gömülü varlıkları kaldırır ve kalan EmbeddedResourcesIdx referanslarını üretilen Rust, C++ ve yorumlayıcı kaynaklarında yeniden eşler.",
    },
  },
  {
    repo: "kraftkit",
    number: 2993,
    url: "https://github.com/unikraft/kraftkit/pull/2993",
    state: "merged",
    merged: "2026-12-14",
    what: {
      en: "Formats float32 and float64 values in Go kconfig as plain numbers so unquoted numbers in a v0.7 Kraftfile reach Kconfig intact instead of being rejected as malformed format strings and silently dropped.",
      de: "Formatiert float32- und float64-Werte in Go kconfig als einfache Zahlen, damit Zahlen ohne Anführungszeichen in einem Kraftfile v0.7 unversehrt in Kconfig ankommen, statt als fehlerhafte Format-Strings stillschweigend verworfen zu werden.",
      tr: "Go kconfig içinde float32 ve float64 değerlerini düz sayı olarak biçimlendirir; böylece v0.7 Kraftfile içindeki tırnaksız sayılar hatalı biçim dizisi olarak sessizce düşürülmek yerine Kconfig'e eksiksiz ulaşır.",
    },
  },
  {
    repo: "vmecpp",
    number: 1116,
    url: "https://github.com/proximafusion/vmecpp/pull/1116",
    state: "merged",
    merged: "2026-12-14",
    what: {
      en: "Makes simsopt an optional dependency in Proxima Fusion's C++/Python stellarator MHD equilibrium solver while keeping wheel, conda, and pyright checks green.",
      de: "Macht simsopt zu einer optionalen Abhängigkeit im C++/Python-Stellarator-MHD-Gleichgewichtslöser von Proxima Fusion, bei grünen Wheel-, Conda- und Pyright-Checks.",
      tr: "Proxima Fusion'ın C++/Python stellarator MHD denge çözücüsünde wheel, conda ve pyright kontrollerini koruyarak simsopt bağımlılığını isteğe bağlı hale getirir.",
    },
  },
  {
    repo: "qiskit",
    number: 17753,
    url: "https://github.com/Qiskit/qiskit/pull/17753",
    state: "merged",
    merged: "2026-12-14",
    what: {
      en: "Runs InverseCancellation before 3-qubit unrolling in both Python DefaultInitPassManager and Rust crates/transpiler/src/transpiler.rs so adjacent multi-qubit self-inverse gates cancel early, verified with ASV levels benchmarks.",
      de: "Führt InverseCancellation vor dem 3-Qubit-Unrolling sowohl im Python-DefaultInitPassManager als auch in Rust (crates/transpiler/src/transpiler.rs) aus, damit benachbarte selbstinverse Mehrqubit-Gatter frühzeitig gekürzt werden; per ASV-Benchmark geprüft.",
      tr: "Bitişik çok kübitli öz-ters kapıların 3-kübit açılımından önce sadeleşmesi için hem Python DefaultInitPassManager hem de Rust crates/transpiler/src/transpiler.rs içinde InverseCancellation çalıştırır; ASV levels benchmark'ıyla doğrulandı.",
    },
  },
  {
    repo: "llama.cpp",
    number: 33624,
    url: "https://github.com/ggml-org/llama.cpp/pull/33624",
    state: "merged",
    merged: "2026-12-14",
    what: {
      en: "Uses non-negative Euclidean modulo in circular GGML_OP_PAD coordinate wrapping across CUDA, CPU, Vulkan, Metal, and WebGPU shaders so padding larger than a tensor dimension wraps into [0, size) instead of reading out of bounds.",
      de: "Nutzt nicht-negatives euklidisches Modulo beim zirkulären GGML_OP_PAD-Wrapping in CUDA-, CPU-, Vulkan-, Metal- und WebGPU-Shadern, sodass Padding größer als die Tensor-Dimension nach [0, size) wrappt statt außerhalb des Speichers zu lesen.",
      tr: "CUDA, CPU, Vulkan, Metal ve WebGPU shader'larında dairesel GGML_OP_PAD koordinat sarmalamasında negatif olmayan Öklid modülü kullanır; böylece tensör boyutundan büyük padding bellek dışından okumak yerine [0, size) aralığına sarılır.",
    },
  },
  {
    repo: "parselmouth",
    number: 105,
    url: "https://github.com/prefix-dev/parselmouth/pull/105",
    state: "merged",
    merged: "2026-12-16",
    what: {
      en: "Maps packages built for free-threaded Python and for Python 3.15 on Windows to their PyPI names; they had none.",
      de: "Ordnet Pakete für free-threaded Python und für Python 3.15 unter Windows ihren PyPI-Namen zu; bisher hatten sie keine.",
      tr: "Free-threaded Python ve Windows'ta Python 3.15 için derlenen paketleri PyPI adlarına eşler; daha önce eşleşmeleri yoktu.",
    },
  },
  {
    repo: "tesseract-jax",
    number: 334,
    url: "https://github.com/pasteurlabs/tesseract-jax/pull/334",
    state: "merged",
    merged: "2026-12-21",
    what: {
      en: "Omits symbolic-zero tangents from JVP dispatch binds so useless zero arrays are not instantiated during automatic differentiation.",
      de: "Lässt symbolische Null-Tangenten aus JVP-Dispatch-Binds weg, damit bei automatischer Differentiation keine unnötigen Null-Arrays erzeugt werden.",
      tr: "Otomatik türev alma sırasında gereksiz sıfır dizilerinin oluşturulmaması için sembolik sıfır teğetlerini JVP dağıtım bağlarından çıkarır.",
    },
  },
  {
    repo: "tipbox",
    number: 26,
    url: "https://github.com/juannat7/tipbox/pull/26",
    state: "merged",
    merged: "2026-12-21",
    what: {
      en: "Adds the Ritchie 2023 3-bus power-grid rate-induced tipping model (r_power_grid).",
      de: "Fügt das 3-Bus-Stromnetz-Modell nach Ritchie 2023 für rateninduziertes Kippen (r_power_grid) hinzu.",
      tr: "Ritchie 2023 3 baralı elektrik şebekesi hız kaynaklı devrilme modelini (r_power_grid) ekler.",
    },
  },
  {
    repo: "ai-formalization-news",
    number: 45,
    url: "https://github.com/Beneficial-AI-Foundation/ai-formalization-news/pull/45",
    state: "merged",
    merged: "2026-12-22",
    what: {
      en: "Resumes fetching at the first skipped source when the fetch stage runs out of time.",
      de: "Setzt das Abrufen bei der ersten übersprungenen Quelle fort, wenn das Fetch-Zeitbudget abläuft.",
      tr: "Fetch aşamasının süresi dolduğunda sonraki çalıştırmayı ilk atlanan kaynaktan sürdürür.",
    },
  },
  {
    repo: "numpyro",
    number: 2511,
    url: "https://github.com/pyro-ppl/numpyro/pull/2511",
    state: "merged",
    merged: "2026-12-21",
    what: {
      en: "Keeps gradients finite when safe_normalize gets a zero vector, and stops float32 underflow for very small vectors.",
      de: "Hält Gradienten endlich, wenn safe_normalize einen Nullvektor bekommt, und verhindert float32-Unterlauf bei sehr kleinen Vektoren.",
      tr: "safe_normalize sıfır vektör aldığında gradyanların sonlu kalmasını sağlar ve çok küçük vektörlerde float32 taşmasını (underflow) önler.",
    },
  },
  {
    repo: "synthesis-challenge",
    number: 100,
    url: "https://github.com/unitaryfoundation/synthesis-challenge/pull/100",
    state: "merged",
    merged: "2026-12-21",
    what: {
      en: "Stops the pull request diagnosis from crashing above 30 comments and keeps an older, slower run from overwriting a newer comment.",
      de: "Die Pull-Request-Diagnose stürzt bei mehr als 30 Kommentaren nicht mehr ab, und ein älterer, langsamerer Lauf überschreibt keinen neueren Kommentar.",
      tr: "Pull request tanılamasının 30'dan fazla yorumda çökmesini ve eski, yavaş bir koşunun yeni yorumun üzerine yazmasını engeller.",
    },
  },
  {
    repo: "pruna",
    number: 807,
    url: "https://github.com/PrunaAI/pruna/pull/807",
    state: "merged",
    merged: "2026-12-22",
    what: {
      en: "Resets the diffusers generator before each evaluation pass so A/A passes draw from the same seed.",
      de: "Setzt den Diffusers-Generator vor jedem Evaluationsdurchlauf zurück, sodass A/A-Läufe denselben Seed nutzen.",
      tr: "Her değerlendirme turundan önce diffusers üretecini sıfırlar; böylece A/A turları aynı seed'den örnek çeker.",
    },
  },
  {
    repo: "o11y-bench",
    number: 84,
    url: "https://github.com/grafana/o11y-bench/pull/84",
    state: "open",
    what: {
      en: "Retries batched LLM-judge grading calls when an evaluation block omits or mismatches a requested criterion_id instead of recording missing criteria as false negatives.",
      de: "Wiederholt gebündelte LLM-Judge-Bewertungen, wenn ein Auswertungsblock eine angeforderte criterion_id auslässt oder verwechselt, statt fehlende Kriterien als Fehlversuche zu werten.",
      tr: "Bir değerlendirme bloğu istenen criterion_id değerini atladığında veya yanlış eşlediğinde eksik ölçütleri yanlış negatif saymak yerine toplu LLM-hakem çağrılarını yeniden dener.",
    },
  },
  {
    repo: "steno",
    number: 505,
    url: "https://github.com/oxidecomputer/steno/pull/505",
    state: "open",
    what: {
      en: "Adds SecClient::saga_inject_hook to pause or interleave specific saga action and undo nodes deterministically during async distributed saga tests.",
      de: "Ergänzt SecClient::saga_inject_hook, um einzelne Saga-Aktions- und Undo-Knoten in asynchronen verteilten Saga-Tests deterministisch anzuhalten oder zu verschränken.",
      tr: "Asenkron dağıtık saga testlerinde belirli aksiyon ve geri alma düğümlerini deterministik olarak duraklatmak veya araya sokmak için SecClient::saga_inject_hook ekler.",
    },
  },
  {
    repo: "hax",
    number: 2425,
    url: "https://github.com/pereq-dev/hax/pull/2425",
    state: "open",
    what: {
      en: "Generalizes forLoopWithInvariant_spec in Lean 4 across all twelve Rust integer scalar types with zero sorry axioms.",
      de: "Verallgemeinert forLoopWithInvariant_spec in Lean 4 ohne sorry-Axiome auf alle zwölf ganzzahligen Rust-Skalartypen.",
      tr: "Lean 4 içindeki forLoopWithInvariant_spec belirtimini sıfır sorry aksiyomuyla on iki Rust tamsayı skaler tipinin tamamına genelleştirir.",
    },
  },
  {
    repo: "libcrux",
    number: 1716,
    url: "https://github.com/celabshq/libcrux/pull/1716",
    state: "open",
    what: {
      en: "Adds a constant-time IsAllZero trait for integer and secret slices in libcrux-secrets without data-dependent branches.",
      de: "Ergänzt ein zeitkonstantes IsAllZero-Trait für Integer- und Secret-Slices in libcrux-secrets ohne datenabhängige Verzweigungen.",
      tr: "libcrux-secrets içinde veri bağımlı dallanma olmadan tamsayı ve gizli dilimler için sabit zamanlı IsAllZero trait'i ekler.",
    },
  },
  {
    repo: "boltz",
    number: 758,
    url: "https://github.com/jwohlwend/boltz/pull/758",
    state: "open",
    what: {
      en: "Validates constraint residue indices and atom names in token_spec_to_ids so out-of-range pocket specifications raise clear errors.",
      de: "Prüft Residuen-Indizes und Atomnamen in token_spec_to_ids, damit ungültige Taschen-Spezifikationen klare Fehlermeldungen liefern.",
      tr: "token_spec_to_ids içinde kısıt kalıntı indekslerini ve atom adlarını doğrulayarak aralık dışı cep tanımları için açık hatalar üretir.",
    },
  },
  {
    repo: "ExtremeWeatherBench",
    number: 448,
    url: "https://github.com/brightbandtech/ExtremeWeatherBench/pull/448",
    state: "open",
    what: {
      en: "Fixes dewpoint temperature derivation in CravenBrooksSignificantSevere using the inverted Bolton (1980) saturation vapor pressure formula in Kelvin and prioritizes specific_humidity over relative_humidity so combined moisture datasets do not silently collapse CBSS to zero.",
      de: "Korrigiert die Taupunktberechnung in CravenBrooksSignificantSevere mittels invertierter Bolton-(1980)-Sättigungsdampfdruckformel in Kelvin und priorisiert specific_humidity vor relative_humidity, damit kombinierte Feuchtedatensätze CBSS nicht stillschweigend auf null drücken.",
      tr: "CravenBrooksSignificantSevere içinde çiy noktası sıcaklığı hesabını Kelvin cinsinden ters Bolton (1980) doygunluk buhar basıncı formülüyle düzeltir ve specific_humidity alanını relative_humidity önüne alarak birleşik nem veri setlerinde CBSS değerinin sessizce sıfıra çökmesini önler.",
    },
  },
  {
    repo: "scipy",
    number: 27114,
    url: "https://github.com/scipy/scipy/pull/27114",
    state: "open",
    what: {
      en: "Preserves double-precision convergence in optimize.minimize(method='trust-constr') near minima with nonzero objective values by checking KKT optimality decrease under merit-function roundoff and removing the projected_cg squared-norm floor.",
      de: "Erhält die Double-Precision-Konvergenz in optimize.minimize(method='trust-constr') nahe Minima mit nicht verschwindendem Zielfunktionswert durch Prüfung der KKT-Optimalität bei Rundungsgrenzen und Entfernen der unteren Schranke in projected_cg.",
      tr: "Sıfırdan farklı amaç değerine sahip yerel minimumlar yakınında optimize.minimize(method='trust-constr') için çift duyarlıklı yakınsamayı korur: merit fonksiyonu yuvarlama tabanında KKT optimallik azalışını kontrol eder ve projected_cg kare-norm alt sınırını kaldırır.",
    },
  },
  {
    repo: "clawvm",
    number: 1,
    url: "https://github.com/mpi-dsg/clawvm/pull/1",
    state: "open",
    what: {
      en: "Invited pull request fixing four runtime boundary invariants in clawvm_runtime: commit-time version and policy re-validation, pin and dirty-bit handling, and Phase-2 frontier selection.",
      de: "Eingeladener Pull Request zur Behebung von vier Laufzeit-Invarianten in clawvm_runtime: Versions- und Policy-Nachprüfung beim Commit, Pin- und Dirty-Bit-Behandlung sowie Phase-2-Frontier-Auswahl.",
      tr: "clawvm_runtime içindeki dört çalışma zamanı sınır değişmezini düzelten davetli pull request: commit zamanı sürüm ve politika yeniden doğrulaması, pin ve dirty-bit yönetimi ile Faz-2 sınır seçimi.",
    },
  },
  {
    repo: "datafusion",
    number: 28195,
    url: "https://github.com/apache/datafusion/pull/28195",
    state: "open",
    what: {
      en: "Prevents the Rust TopK dynamic filter from dropping signed-zero float rows across batches in ORDER BY ... LIMIT queries.",
      de: "Verhindert, dass der Rust-TopK-Dynamikfilter bei ORDER-BY-LIMIT-Abfragen über mehrere Batches Zeilen mit negativem Null-Float (-0.0) verwirft.",
      tr: "ORDER BY ... LIMIT sorgularında Rust TopK dinamik filtresinin birden fazla batch arasında işaretli sıfır (-0.0) kayan nokta satırlarını düşürmesini önler.",
    },
  },
  {
    repo: "MONAI",
    number: 9369,
    url: "https://github.com/Project-MONAI/MONAI/pull/9369",
    state: "open",
    what: {
      en: "Guards low-variance windows in LocalNormalizedCrossCorrelationLoss against float32 catastrophic cancellation on offset CT backgrounds and validates smooth_dr.",
      de: "Schützt Fenster geringer Varianz in LocalNormalizedCrossCorrelationLoss gegen float32-Auslöschung auf versetzten CT-Hintergründen und prüft smooth_dr.",
      tr: "LocalNormalizedCrossCorrelationLoss içinde düşük varyanslı pencereleri offset'li CT arka planlarındaki float32 sadeleşme kaybına karşı korur ve smooth_dr değerini doğrular.",
    },
  },
  {
    repo: "raytrax",
    number: 118,
    url: "https://github.com/proximafusion/raytrax/pull/118",
    state: "open",
    what: {
      en: "Keeps Shkarofsky plasma dispersion functions and forward/reverse JAX gradients finite at the exact Doppler-shifted cyclotron resonance boundary alpha_s = 0.",
      de: "Hält Shkarofsky-Plasmadispersionsfunktionen sowie Vorwärts- und Rückwärts-Gradienten in JAX genau an der Zyklotronresonanz-Grenze alpha_s = 0 endlich.",
      tr: "Shkarofsky plazma dağılım fonksiyonlarını ve ileri/geri yönlü JAX gradyanlarını Doppler kaymalı siklotron rezonans sınırı alpha_s = 0 noktasında sonlu tutar.",
    },
  },
  {
    repo: "ismrmrd-python",
    number: 102,
    url: "https://github.com/ismrmrd/ismrmrd-python/pull/102",
    state: "open",
    what: {
      en: "Fixes ProtocolDeserializer short reads on chunked streams and 0D ndarray deserialization in MRI raw-data streaming.",
      de: "Behebt Kurzlesevorgänge von ProtocolDeserializer auf gestückelten Streams sowie die 0D-ndarray-Deserialisierung im MRT-Rohdaten-Streaming.",
      tr: "MR ham veri akışında ProtocolDeserializer için parçalı akışlardaki eksik okumaları ve 0D ndarray geri serileştirmesini düzeltir.",
    },
  },
  {
    repo: "cpython",
    number: 163371,
    url: "https://github.com/python/cpython/pull/163371",
    state: "open",
    what: {
      en: "Prevents OverflowError on far-from-data inputs in statistics.kde logistic and sigmoid kernels and eliminates left-tail catastrophic cancellation in the logistic CDF.",
      de: "Verhindert OverflowError bei weit entfernten Eingaben in den logistic- und sigmoid-Kernen von statistics.kde und beseitigt Auslöschung im linken Rand der logistic-Verteilungsfunktion.",
      tr: "statistics.kde içindeki logistic ve sigmoid çekirdeklerinde veriden uzak girdilerde oluşan OverflowError hatasını önler ve logistic CDF sol kuyruğundaki sadeleşme kaybını giderir.",
    },
  },
  {
    repo: "NVIDIA/warp",
    number: 2527,
    url: "https://github.com/NVIDIA/warp/pull/2527",
    state: "open",
    what: {
      en: "Records CUDA Mesh.refit(), Mesh.points and Mesh.velocities updates in the active APIC capture stream so wp.capture_save() rejects process-local mesh handles instead of silently dropping them.",
      de: "Zeichnet CUDA-Updates von Mesh.refit(), Mesh.points und Mesh.velocities im aktiven APIC-Capture-Stream auf, sodass wp.capture_save() prozesslokale Mesh-Handles ablehnt statt sie stillschweigend wegzulassen.",
      tr: "CUDA Mesh.refit(), Mesh.points ve Mesh.velocities güncellemelerini aktif APIC capture akışına kaydeder; böylece wp.capture_save() sürece özgü mesh handle'larını sessizce düşürmek yerine reddeder.",
    },
  },
  {
    repo: "diffrax",
    number: 811,
    url: "https://github.com/patrick-kidger/diffrax/pull/811",
    state: "open",
    what: {
      en: "Snaps ClipStepSizeController steps that end within a few ULP of step_ts or prevbefore(jump_ts) onto the target so adaptive solvers avoid sliver steps and step-size collapse.",
      de: "Rastet Schritte von ClipStepSizeController, die wenige ULP vor step_ts oder prevbefore(jump_ts) enden, auf das Ziel ein, damit adaptive Löser keine Kleinstschritte und Schrittweiten-Einbrüche erzeugen.",
      tr: "step_ts veya prevbefore(jump_ts) hedefine birkaç ULP kala biten ClipStepSizeController adımlarını hedefe oturtur; böylece uyarlamalı solverlar mikroskobik adımlardan ve adım boyutu çöküşünden kurtulur.",
    },
  },
  {
    repo: "diffrax",
    number: 815,
    url: "https://github.com/patrick-kidger/diffrax/pull/815",
    state: "open",
    what: {
      en: "Stops VeryChord when the iteration grows without bound, before the numbers overflow and gradients fail.",
      de: "Bricht VeryChord ab, wenn die Iteration unbegrenzt wächst, bevor die Zahlen überlaufen und Gradienten scheitern.",
      tr: "İterasyon sınırsız büyüdüğünde, sayılar taşmadan ve gradyanlar bozulmadan önce VeryChord'u durdurur.",
    },
  },
  {
    repo: "PhiFlow",
    number: 222,
    url: "https://github.com/tum-pbs/PhiFlow/pull/222",
    state: "open",
    what: {
      en: "Passes field.dx to math.fftfreq in diffuse.fourier so frequency-space diffusion uses physical wavenumbers on uniform and anisotropic grids.",
      de: "Übergibt field.dx in diffuse.fourier an math.fftfreq, sodass die Diffusion im Frequenzraum auf gleichmäßigen und anisotropen Gittern physikalische Wellenzahlen nutzt.",
      tr: "diffuse.fourier içinde field.dx değerini math.fftfreq'e aktarır; böylece frekans uzayında difüzyon hem düzgün hem anizotropik ızgaralarda fiziksel dalga sayılarını kullanır.",
    },
  },
  {
    repo: "PhiFlow",
    number: 223,
    url: "https://github.com/tum-pbs/PhiFlow/pull/223",
    state: "open",
    what: {
      en: "Replaces the stale type=CenteredGrid keyword argument with at='center' in implicit finite differences so order-6 implicit laplace and spatial_gradient solve cleanly.",
      de: "Ersetzt das veraltete Keyword-Argument type=CenteredGrid in impliziten finiten Differenzen durch at='center', sodass implizite Laplace- und Gradienten-Operatoren sechster Ordnung sauber lösen.",
      tr: "Örtük sonlu farklarda eskimiş type=CenteredGrid parametresini at='center' ile değiştirir; böylece 6. mertebe örtük laplace ve spatial_gradient operatörleri sorunsuz çözülür.",
    },
  },
  {
    repo: "AeroTransformer",
    number: 1,
    url: "https://github.com/tum-pbs/AeroTransformer/pull/1",
    state: "open",
    what: {
      en: "Fixes min_totalRes reading the drag column instead of totalRes in ADflow log parsing, corrects channel-axis slicing in cal_loss, and restores the missing folder prefix when surface_output=False.",
      de: "Behebt, dass min_totalRes beim Parsen von ADflow-Logs die Widerstandsspalte statt totalRes liest, korrigiert das Kanalachsen-Slicing in cal_loss und ergänzt den fehlenden Ordner-Präfix bei surface_output=False.",
      tr: "ADflow log ayrıştırmasında min_totalRes'in totalRes yerine sürüklenme sütununu okumasını düzeltir, cal_loss içindeki kanal ekseni dilimlemesini onarır ve surface_output=False durumunda eksik klasör önekini geri ekler.",
    },
  },
  {
    repo: "jax",
    number: 43265,
    url: "https://github.com/jax-ml/jax/pull/43265",
    state: "open",
    what: {
      en: "Fixes cancellation and pole-gradient instabilities in jax.scipy.special.sph_harm_y.",
      de: "Behebt Auslöschung und Pol-Gradienten-Instabilitäten in jax.scipy.special.sph_harm_y.",
      tr: "jax.scipy.special.sph_harm_y içindeki sadeleşme ve kutup gradyanı kararsızlıklarını düzeltir.",
    },
  },
  {
    repo: "qiskit",
    number: 17750,
    url: "https://github.com/Qiskit/qiskit/pull/17750",
    state: "open",
    what: {
      en: "Runs InverseCancellation inside level 2 and 3 optimization loops so newly adjacent multi-qubit inverse pairs cancel.",
      de: "Führt InverseCancellation in den Optimierungsschleifen der Stufen 2 und 3 aus, damit neu benachbarte Mehrqubit-Inverspaare sich aufheben.",
      tr: "Yeni komşu hale gelen çok kübitli ters kapı çiftlerinin sadeleşmesi için Seviye 2 ve 3 optimizasyon döngülerinde InverseCancellation çalıştırır.",
    },
  },
  {
    repo: "mathlib4",
    number: 47065,
    url: "https://github.com/leanprover-community/mathlib4/pull/47065",
    state: "open",
    what: {
      en: "Generalizes Differentiable*.div and div_const lemmas in Analysis/Calculus.",
      de: "Verallgemeinert die Lemmata Differentiable*.div und div_const in Analysis/Calculus.",
      tr: "Analysis/Calculus altındaki Differentiable*.div ve div_const lemmalarını genelleştirir.",
    },
  },
  {
    repo: "CausalDynamics",
    number: 7,
    url: "https://github.com/kausable/CausalDynamics/pull/7",
    state: "open",
    what: {
      en: "Fixes solve_random_systems so it integrates the selected models and returns matching system names.",
      de: "Behebt solve_random_systems, sodass die ausgewählten Modelle integriert und passende Systemnamen zurückgegeben werden.",
      tr: "solve_random_systems fonksiyonunu seçilen modelleri entegre edip eşleşen sistem adlarını döndürecek şekilde düzeltir.",
    },
  },
  {
    repo: "CausalDynamics",
    number: 10,
    url: "https://github.com/kausable/CausalDynamics/pull/10",
    state: "open",
    what: {
      en: "Fixes check_confounders and process_confounders to sum outgoing causal edges on coupled SCM datasets while keeping incoming Jacobian edges on single dynamical systems.",
      de: "Korrigiert check_confounders und process_confounders, sodass bei gekoppelten SCM-Datensätzen ausgehende Kanten summiert werden, während bei einzelnen dynamischen Systemen eingehende Jacobi-Kanten erhalten bleiben.",
      tr: "check_confounders ve process_confounders fonksiyonlarını bağlı SCM veri kümelerinde giden nedensel kenarları toplayacak, tekil dinamik sistemlerde ise gelen Jacobian kenarlarını koruyacak şekilde düzeltir.",
    },
  },
  {
    repo: "CausalDynamics",
    number: 11,
    url: "https://github.com/kausable/CausalDynamics/pull/11",
    state: "open",
    what: {
      en: "Guards zero-variance standardization in propagate_mlp and initialize_x so constant node outputs map cleanly to zero instead of NaN.",
      de: "Sichert die Standardisierung bei Varianz null in propagate_mlp und initialize_x ab, sodass konstante Knotenausgaben sauber auf null statt auf NaN abgebildet werden.",
      tr: "propagate_mlp ve initialize_x içindeki sıfır varyanslı standartlaştırmayı koruyarak sabit düğüm çıktılarının NaN yerine sıfıra eşlenmesini sağlar.",
    },
  },
  {
    repo: "trlc",
    number: 322,
    url: "https://github.com/bmw-software-engineering/trlc/pull/322",
    state: "open",
    what: {
      en: "Adds a non_optional_recursion linter check for recursive requirement types.",
      de: "Ergänzt eine Linter-Prüfung non_optional_recursion für rekursive Anforderungstypen.",
      tr: "Özyinelemeli gereksinim tipleri için non_optional_recursion linter kontrolünü ekler.",
    },
  },
  {
    repo: "winnow",
    number: 318,
    url: "https://github.com/instadeepai/winnow/pull/318",
    state: "open",
    what: {
      en: "Verifies precursor m/z agreement between mzTab PSMs and spectrum rows after joining so regenerated or reordered MGF files fail at load time instead of silently scoring every row against the wrong spectrum.",
      de: "Prüft nach dem Join die Precursor-m/z-Übereinstimmung zwischen mzTab-PSMs und Spektrenzeilen, sodass neu erzeugte oder umsortierte MGF-Dateien beim Laden fehlschlagen statt stillschweigend falsche Spektren zu bewerten.",
      tr: "Birleştirme sonrasında mzTab PSM'leri ile spektrum satırları arasındaki precursor m/z uyumunu doğrular; böylece yeniden üretilen veya sırası değişen MGF dosyaları yanlış spektrumları sessizce puanlamak yerine yükleme sırasında hata verir.",
    },
  },
  {
    repo: "mistral-common",
    number: 529,
    url: "https://github.com/mistralai/mistral-common/pull/529",
    state: "open",
    what: {
      en: "Preserves the source soundfile encoding subtype on Audio and forwards it through OpenAI transcription and speech converters so 24-bit PCM WAV files are not silently truncated to 16-bit PCM.",
      de: "Behält den soundfile-Kodierungs-Subtyp in Audio bei und reicht ihn durch die OpenAI-Transkriptions- und Sprach-Konverter durch, damit 24-Bit-PCM-WAV-Dateien nicht stillschweigend auf 16-Bit-PCM gekürzt werden.",
      tr: "Kaynak soundfile kodlama alt tipini Audio nesnesinde korur ve OpenAI transkripsiyon ile konuşma dönüştürücülerine iletir; böylece 24-bit PCM WAV dosyaları sessizce 16-bit PCM'ye kırpılmaz.",
    },
  },
  {
    repo: "oxmsg",
    number: 11,
    url: "https://github.com/tutao/oxmsg/pull/11",
    state: "open",
    what: {
      en: "Adds .createdOn() and .modifiedOn() timestamp setters on Email and omits PR_CLIENT_SUBMIT_TIME on unsent drafts to match MSGFLAG_UNSENT.",
      de: "Ergänzt .createdOn()- und .modifiedOn()-Setter für Zeitstempel auf Email und lässt PR_CLIENT_SUBMIT_TIME bei ungesendeten Entwürfen passend zu MSGFLAG_UNSENT weg.",
      tr: "Email sınıfına .createdOn() ve .modifiedOn() zaman damgası setter'larını ekler ve MSGFLAG_UNSENT ile uyumlu olacak şekilde gönderilmemiş taslaklarda PR_CLIENT_SUBMIT_TIME alanını dahil etmez.",
    },
  },
  {
    repo: "sonar-scanner-cargo",
    number: 83,
    url: "https://github.com/SonarSource/sonar-scanner-cargo/pull/83",
    state: "open",
    approved: true,
    what: {
      en: "Hardens archive extraction against leaf-symlink overwrites and entry-order symlink escape chains (approved).",
      de: "Härtet die Archiv-Entpackung gegen Überschreiben über Blatt-Symlinks und reihenfolgeunabhängige Symlink-Ausbruchsketten (approved).",
      tr: "Arşiv açma işlemini yaprak symlink üzerine yazmalarına ve girdi sırasına bağlı symlink kaçış zincirlerine karşı güçlendirir (onaylandı).",
    },
  },
  {
    repo: "docc",
    number: 1314,
    url: "https://github.com/daisytuner/docc/pull/1314",
    state: "open",
    what: {
      en: "Passes DOCC compiler plugin options with --pass-plugin-arg on LLVM 24+.",
      de: "Übergibt DOCC-Compiler-Plugin-Optionen ab LLVM 24 mit --pass-plugin-arg.",
      tr: "LLVM 24 ve sonrasında DOCC derleyici eklentisi seçeneklerini --pass-plugin-arg ile iletir.",
    },
  },
  {
    repo: "NVIDIA/warp",
    number: 2485,
    url: "https://github.com/NVIDIA/warp/pull/2485",
    state: "open",
    what: {
      en: "Adds fixed-step iterative refinement to KrylovSolve so float32 inner solves keep float64 accuracy on large background offsets and warm starts while staying CUDA-graph capturable.",
      de: "Ergänzt KrylovSolve um iterative Nachbesserung mit fester Schrittzahl, sodass innere float32-Solves bei großem Hintergrund-Offset und Warmstarts float64-Genauigkeit halten und als CUDA-Graph erfassbar bleiben.",
      tr: "KrylovSolve'a sabit adımlı iterative refinement ekler; böylece float32 iç çözümler büyük arka plan offset'lerinde ve sıcak başlangıçlarda float64 doğruluğunu korur ve CUDA-graph kaydına uyumlu kalır.",
    },
  },
  {
    repo: "NVIDIA/warp",
    number: 2504,
    url: "https://github.com/NVIDIA/warp/pull/2504",
    state: "open",
    what: {
      en: "Emits u-suffixed wp::uint32 literals directly in C++ codegen for constants in [0, 2**32) instead of narrowing via signed wp::int32, eliminating clang -Wconstant-conversion warnings.",
      de: "Gibt wp::uint32-Literale für Konstanten in [0, 2**32) im C++-Codegen direkt mit u-Suffix aus statt über vorzeichenbehaftetes wp::int32 zu verengen und beseitigt so clang-Warnungen (-Wconstant-conversion).",
      tr: "[0, 2**32) aralığındaki sabitler için C++ codegen içinde işaretli wp::int32 üzerinden daraltmak yerine doğrudan u ekli wp::uint32 sabitleri üretir ve clang -Wconstant-conversion uyarılarını ortadan kaldırır.",
    },
  },
  {
    repo: "transformers",
    number: 51462,
    url: "https://github.com/huggingface/transformers/pull/51462",
    state: "open",
    what: {
      en: "Reads MXFP4 blocks and dequantizes them bit-for-bit, so MXFP4_MOE GGUF model files load in transformers.",
      de: "Liest MXFP4-Blöcke und dequantisiert sie bitgenau, sodass MXFP4_MOE-GGUF-Modelldateien in transformers laden.",
      tr: "MXFP4 bloklarını okuyup bit bazında birebir dequantize eder; böylece MXFP4_MOE GGUF model dosyaları transformers içinde yüklenebilir.",
    },
  },
  {
    repo: "verifiers",
    number: 3331,
    url: "https://github.com/PrimeIntellect-ai/verifiers/pull/3331",
    state: "open",
    what: {
      en: "Validates routed_experts shape and router bounds atomically before mutating trace.nodes.",
      de: "Prüft Form und Router-Grenzen von routed_experts atomar vor einer Änderung von trace.nodes.",
      tr: "trace.nodes üzerinde değişiklik yapmadan önce routed_experts boyutunu ve router sınırlarını atomik olarak doğrular.",
    },
  },
  {
    repo: "pruna",
    number: 805,
    url: "https://github.com/PrunaAI/pruna/pull/805",
    state: "open",
    approved: true,
    what: {
      en: "Stops set_to_eval from calling Llama.eval() on llama.cpp models, which made every latency, energy and memory metric run log a warning. I reported the bug in #800 (approved).",
      de: "Verhindert, dass set_to_eval bei llama.cpp-Modellen Llama.eval() aufruft; dadurch schrieb jeder Lauf der Latenz-, Energie- und Speichermetriken eine Warnung ins Log. Den Bug habe ich in #800 gemeldet (approved).",
      tr: "set_to_eval fonksiyonunun llama.cpp modellerinde Llama.eval() çağırmasını durdurur; bu durum her gecikme, enerji ve bellek metriği koşusunda uyarı logu yazılmasına yol açıyordu. Hatayı #800 içinde bildirdim (onaylandı).",
    },
  },
  {
    repo: "langfuse-python",
    number: 2175,
    url: "https://github.com/langfuse/langfuse-python/pull/2175",
    state: "open",
    what: {
      en: "Stops a child's exception from being recorded on its parent span when the parent catches it.",
      de: "Verhindert, dass die Exception eines Kind-Spans am Eltern-Span landet, wenn der Eltern-Span sie abfängt.",
      tr: "Üst span yakaladığında alt span'daki istisnanın üst span üzerine kaydedilmesini engeller.",
    },
  },
  {
    repo: "langfuse-python",
    number: 2176,
    url: "https://github.com/langfuse/langfuse-python/pull/2176",
    state: "open",
    what: {
      en: "Keeps metric order deterministic and prints partial-item counts in ExperimentResult.format().",
      de: "Hält die Reihenfolge der Metriken deterministisch und gibt Teilmengen-Anzahlen in ExperimentResult.format() aus.",
      tr: "ExperimentResult.format() içinde metrik sırasını deterministik tutar ve kısmi öğe sayılarını yazdırır.",
    },
  },
  {
    repo: "sparsify",
    number: 158,
    url: "https://github.com/EleutherAI/sparsify/pull/158",
    state: "open",
    what: {
      en: "Passes other=0.0 to masked Triton loads in the xformers embedding bag kernel so out-of-bounds lanes do not read garbage values.",
      de: "Übergibt other=0.0 an maskierte Triton-Loads im xformers-Embedding-Bag-Kernel, damit Rand-Lanes keine uninitialisierten Werte lesen.",
      tr: "Sınır dışı hatların tanımsız değer okumaması için xformers embedding bag çekirdeğindeki maskeli Triton yüklemelerine other=0.0 geçirir.",
    },
  },
  {
    repo: "emulators",
    number: 298,
    url: "https://github.com/pasqal-io/emulators/pull/298",
    state: "open",
    what: {
      en: "Returns emu-sv Fidelity and Energy observable results on CPU instead of failing on missing device handling.",
      de: "Gibt emu-sv-Fidelity- und Energy-Observablen auf der CPU zurück, statt an fehlender Gerätebehandlung zu scheitern.",
      tr: "Eksik aygıt işleme nedeniyle hata vermek yerine emu-sv Fidelity ve Energy gözlemlenebilir sonuçlarını CPU üzerinde döndürür.",
    },
  },
  {
    repo: "rerun",
    number: 13091,
    url: "https://github.com/rerun-io/rerun/pull/13091",
    state: "open",
    what: {
      en: "Fixes non-MSAA quad cutouts for points, depth clouds, and lines in re_renderer (Vulkan readback and Naga MSL verified).",
      de: "Behebt Non-MSAA-Quad-Cutouts für Punkte, Tiefenwolken und Linien in re_renderer (Vulkan-Readback und Naga-MSL geprüft).",
      tr: "re_renderer içinde noktalar, derinlik bulutları ve çizgiler için MSAA olmayan dörtgen kesimlerini düzeltir (Vulkan ve Naga MSL doğrulandı).",
    },
  },
  {
    repo: "usbvfiod",
    number: 381,
    url: "https://github.com/cyberus-technology/usbvfiod/pull/381",
    state: "open",
    what: {
      en: "Handles out-of-bounds MMIO requests in RegisterSet without panicking across configuration-space and wrapping ranges.",
      de: "Behandelt Out-of-Bounds-MMIO-Zugriffe in RegisterSet ohne Panic über Konfigurationsraum- und Wraparound-Grenzen hinweg.",
      tr: "RegisterSet içindeki sınır dışı MMIO isteklerini yapılandırma alanı ve taşan aralıklarda panic üretmeden işler.",
    },
  },
  {
    repo: "arc-agi-3-benchmarking",
    number: 69,
    url: "https://github.com/arcprize/arc-agi-3-benchmarking/pull/69",
    state: "open",
    what: {
      en: "Canonicalizes retired three.arcprize.org scorecard URLs and forwards ROOT_URL to Arcade.",
      de: "Kanonisiert veraltete three.arcprize.org-Scorecard-URLs und leitet ROOT_URL an Arcade weiter.",
      tr: "Kullanımdan kaldırılan three.arcprize.org skor kartı URL'lerini standartlaştırır ve ROOT_URL değerini Arcade'e iletir.",
    },
  },
  {
    repo: "sdk-python",
    number: 327,
    url: "https://github.com/restatedev/sdk-python/pull/327",
    state: "open",
    what: {
      en: "Adds a dependency license check in CI, for Rust and Python.",
      de: "Fügt der CI eine Lizenzprüfung der Abhängigkeiten hinzu, für Rust und Python.",
      tr: "Rust ve Python bağımlılıkları için CI içine lisans kontrolü ekler.",
    },
  },
];
