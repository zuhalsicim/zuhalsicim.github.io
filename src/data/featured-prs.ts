// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

export const FEATURED_PRS = [
  {
    name: "NumPyro",
    repo: "numpyro",
    number: 2511,
    summary: {
      en: "Normalizing a tiny vector in float32 gave it a length of about {8.5|pr} trillion instead of {1|pr}. I fixed this by rescaling the vector before computing its length.",
      de: "Ein sehr kleiner Vektor hatte nach der Normierung in float32 die Länge {8,5|pr} Billionen statt {1|pr}. Ich habe ihn vor der Längenberechnung neu skaliert.",
      tr: "Çok küçük bir vektörü float32 ile normalize ettiğimde uzunluğu {1|pr} yerine yaklaşık {8,5|pr} trilyon çıkıyordu. Uzunluğu hesaplamadan önce vektörü yeniden ölçekledim.",
    },
    detail: {
      en: "I tested vectors at very small and very large scales. I also checked that differentiating at the zero vector gave finite gradients in both forward and reverse mode.",
      de: "Ich testete sehr große und kleine Vektoren. Am Nullvektor prüfte ich, ob die Gradienten im Vorwärts- und Rückwärtsmodus endlich bleiben.",
      tr: "Çok büyük ve küçük vektörleri test ettim. Sıfır vektöründe ileri ve geri türevlerin sonlu kaldığını kontrol ettim.",
    },
  },
  {
    name: "Hugging Face Transformers",
    repo: "transformers",
    number: 51462,
    summary: {
      en: "Some four-bit models failed to load before Transformers read a single weight. I added support for MXFP4 weights in the GGUF reader.",
      de: "Manche Vier-Bit-Modelle ließen sich nicht laden. Ich habe im GGUF-Reader Unterstützung für MXFP4-Gewichte ergänzt.",
      tr: "Bazı dört bitlik modeller daha ilk ağırlık okunmadan yüklenemiyordu. GGUF okuyucuya MXFP4 ağırlık desteği ekledim.",
    },
    detail: {
      en: "I compared the decoded weights with the reference implementation across all {256|pr} scale values and {16|pr} four-bit levels. The tests require an exact match in both float16 and bfloat16.",
      de: "Ich verglich die dekodierten Werte für alle {256|pr} Skalen und {16|pr} Stufen mit der Referenz. In float16 und bfloat16 müssen die Ergebnisse exakt übereinstimmen.",
      tr: "Tüm {256|pr} ölçek ve {16|pr} seviyede sonuçları referansla karşılaştırdım. Testler hem float16 hem bfloat16 için birebir eşleşme arıyor.",
    },
  },
  {
    name: "hax",
    repo: "hax",
    number: 2425,
    summary: {
      en: "I extended a Lean proof for Rust for loops from two integer types, i32 and usize, to all twelve.",
      de: "Ich erweiterte einen Lean-Beweis für for-Schleifen in Rust von i32 und usize auf alle zwölf Ganzzahltypen.",
      tr: "Rust for döngüleri için Lean ispatını i32 ve usize türlerinden on iki tamsayı türünün tamamına genişlettim.",
    },
    detail: {
      en: "I turned the original u32 example into a regression test and added counting loops for each signed and unsigned type. I also checked that none of the proofs relied on a placeholder.",
      de: "Das ursprüngliche u32-Beispiel wurde zum Regressionstest. Ich ergänzte Zählschleifen für alle Typen und prüfte, dass die Beweise ohne Platzhalter auskommen.",
      tr: "İlk u32 örneğini regresyon testine dönüştürdüm. Her tür için sayma döngüsü ekledim ve ispatlarda yer tutucu kalmadığını kontrol ettim.",
    },
  },
  {
    name: "Qiskit",
    repo: "qiskit",
    number: 17753,
    summary: {
      en: "Two adjacent quantum gates can undo each other. I changed the Python and Rust compilers to cancel those pairs before breaking them into smaller gates.",
      de: "Benachbarte Quantengatter können einander aufheben. Ich habe die Compiler in Python und Rust so geändert, dass sie solche Paare vor der Zerlegung entfernen.",
      tr: "Ardışık iki kuantum kapısı birbirini götürebilir. Python ve Rust derleyicilerinde bu çiftlerin daha küçük kapılara ayrılmadan önce kaldırılmasını sağladım.",
    },
    detail: {
      en: "I built small circuits from pairs of gates that each undo themselves. The regression tests check that the compiler leaves no operations behind.",
      de: "Ich baute Schaltungen mit Paaren selbstinverser Gatter. Die Regressionstests prüfen, dass keine Operation übrig bleibt.",
      tr: "Kendi tersi olan kapı çiftlerinden devreler kurdum. Regresyon testleri derleme sonunda işlem kalmadığını kontrol ediyor.",
    },
  },
  {
    name: "Proxima Fusion · VMEC++",
    repo: "vmecpp",
    number: 1116,
    summary: {
      en: "I made SIMSOPT optional so people can run the stellarator equilibrium solver without installing a separate optimization library.",
      de: "Ich habe SIMSOPT optional gemacht. Der Gleichgewichtslöser für Stellaratoren läuft jetzt auch ohne die separate Optimierungsbibliothek.",
      tr: "SIMSOPT bağımlılığını isteğe bağlı yaptım. Böylece stellarator denge çözücüsü ayrı bir optimizasyon kütüphanesi kurmadan çalışıyor.",
    },
    detail: {
      en: "Anyone who needs the integration can install vmecpp[simsopt]. I updated the import message, installation instructions and test environments to cover that choice.",
      de: "Wer die Integration nutzt, kann vmecpp[simsopt] installieren. Ich passte Fehlermeldung, Anleitung und Testumgebungen an.",
      tr: "Entegrasyonu kullanmak isteyenler vmecpp[simsopt] kurabilir. İçe aktarma mesajını, kurulum kılavuzunu ve test ortamlarını güncelledim.",
    },
  },
];
