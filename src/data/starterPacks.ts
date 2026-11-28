import type { StarterPack } from '../types';

export const STARTER_PACKS: StarterPack[] = [
  {
    id: 'aerospace-physics',
    title: 'Aerospace & Physics',
    subtitle: 'Orbital mechanics, boundary layers & structural stress',
    domain: 'Physics / Aerospace',
    sampleText: `In hypersonic flight regimes, aerodynamic heating increases non-linearly with velocity, whereas convective cooling rates lag behind due to boundary-layer transition. Assuming negligible friction along the upper airfoil surface, inviscid potential flow theory yields a tractable approximation of lift distribution. However, when the angle of attack exceeds the critical threshold, flow separation ensues and induces a sharp drop in lift-to-drag ratio.

Furthermore, cyclic thermal loading subjects turbine blades to cumulative creep strain, albeit at stresses well below the static yield strength of the superalloy. Consequently, aerospace designers must account for coupled thermo-mechanical fatigue rather than relying solely on room-temperature tensile tests. Provided that the stagnation temperature remains within material limits, active regenerative cooling can sustain structural integrity across extended atmospheric reentry.`,
    precomputedCards: [
      {
        id: 'pack-aero-1',
        kind: 'chunk',
        sentence:
          'Assuming negligible friction along the upper airfoil surface, inviscid potential flow theory yields a tractable approximation of lift distribution.',
        targetChunk: 'tractable approximation',
        targetLemma: 'tractable',
        l2Rephrase:
          'a simplified mathematical estimate that is easy enough to calculate and solve practically.',
        l1Translation: 'קירוב נוח לחישוב / פתיר (קירוב מתמטי שאפשר לעבוד איתו)',
        sourceTag: 'Aerospace & Physics',
      },
      {
        id: 'pack-aero-2',
        kind: 'chunk',
        sentence:
          'However, when the angle of attack exceeds the critical threshold, flow separation ensues and induces a sharp drop in lift-to-drag ratio.',
        targetChunk: 'ensues and induces',
        targetLemma: 'ensue',
        l2Rephrase:
          'happens immediately afterward as a consequence and causes a sudden decrease.',
        l1Translation: 'מתרחש בעקבות זאת וגורם ל... (בהקשר אווירודינמי: גורר ירידה חדה)',
        sourceTag: 'Aerospace & Physics',
      },
      {
        id: 'pack-aero-3',
        kind: 'chunk',
        sentence:
          'Cyclic thermal loading subjects turbine blades to cumulative creep strain, albeit at stresses well below the static yield strength of the superalloy.',
        targetChunk: 'static yield strength',
        targetLemma: 'yield',
        l2Rephrase:
          'the maximum steady force a metal can withstand before it bends permanently instead of springing back.',
        l1Translation: 'מאמץ כניעה סטטי (הנקודה שבה החומר מתחיל לעבור דפורמציה פלסטית קבועה)',
        sourceTag: 'Aerospace & Physics',
      },
      {
        id: 'pack-aero-4',
        kind: 'cloze',
        sentence:
          'In hypersonic flight regimes, aerodynamic heating increases non-linearly with velocity, whereas convective cooling rates lag behind due to boundary-layer transition.',
        clozeSentence:
          'In hypersonic flight regimes, aerodynamic heating increases non-linearly with velocity, [___] convective cooling rates lag behind due to boundary-layer transition.',
        targetChunk: 'whereas',
        targetLemma: 'whereas',
        l2Rephrase:
          'in contrast to the fact that (comparing heating rising rapidly while cooling falls behind).',
        l1Translation: 'בעוד ש... (ניגוד בין שתי תופעות מקבילות)',
        clozeCategory: 'contrast',
        clozeOptions: [
          { phrase: 'whereas', category: 'contrast', isCorrect: true },
          { phrase: 'consequently', category: 'cause_effect', isCorrect: false },
          { phrase: 'moreover', category: 'addition', isCorrect: false },
        ],
        sourceTag: 'Aerospace & Physics',
      },
      {
        id: 'pack-aero-5',
        kind: 'cloze',
        sentence:
          'Provided that the stagnation temperature remains within material limits, active regenerative cooling can sustain structural integrity across extended atmospheric reentry.',
        clozeSentence:
          '[___] the stagnation temperature remains within material limits, active regenerative cooling can sustain structural integrity across extended atmospheric reentry.',
        targetChunk: 'Provided that',
        targetLemma: 'provided that',
        l2Rephrase:
          'on the strict condition that the temperature stays below what the material can survive.',
        l1Translation: 'ובלבד ש... / בתנאי ש...',
        clozeCategory: 'condition_assumption',
        clozeOptions: [
          { phrase: 'Provided that', category: 'condition_assumption', isCorrect: true },
          { phrase: 'Nevertheless', category: 'concession', isCorrect: false },
          { phrase: 'Specifically', category: 'clarification_emphasis', isCorrect: false },
        ],
        sourceTag: 'Aerospace & Physics',
      },
    ],
  },
  {
    id: 'biology-medicine',
    title: 'Biology & Medicine',
    subtitle: 'Cellular signaling, gene expression & pharmacology',
    domain: 'Biology / Medicine',
    sampleText: `Chronic inflammation alters macrophage polarization, thereby impairing tissue repair even though acute inflammatory cytokines initially promote pathogen clearance. Notably, mitochondrial dysfunction precedes overt neuronal loss in several neurodegenerative disorders, suggesting an upstream metabolic bottleneck.

Moreover, epigenetic methylation patterns regulate chromatin accessibility without altering the underlying nucleotide sequence. Given that therapeutic antibodies exhibit limited blood-brain barrier permeability, nanoparticle conjugation offers a viable delivery mechanism. Conversely, small-molecule inhibitors diffuse passively across lipid bilayers, albeit with lower target specificity and a higher propensity for off-target toxicity.`,
    precomputedCards: [
      {
        id: 'pack-bio-1',
        kind: 'chunk',
        sentence:
          'Notably, mitochondrial dysfunction precedes overt neuronal loss in several neurodegenerative disorders, suggesting an upstream metabolic bottleneck.',
        targetChunk: 'precedes overt',
        targetLemma: 'overt',
        l2Rephrase:
          'happens earlier in time than clearly visible, measurable damage to nerve cells.',
        l1Translation: 'קודם לפגיעה גלויה / ניכרת לעין (שלב שמופיע לפני הסימנים הקליניים הברורים)',
        sourceTag: 'Biology & Medicine',
      },
      {
        id: 'pack-bio-2',
        kind: 'chunk',
        sentence:
          'Small-molecule inhibitors diffuse passively across lipid bilayers, albeit with lower target specificity and a higher propensity for off-target toxicity.',
        targetChunk: 'higher propensity for',
        targetLemma: 'propensity',
        l2Rephrase:
          'a stronger natural tendency to cause unwanted side effects on healthy tissues.',
        l1Translation: 'נטייה גבוהה יותר ל... (סיכון מוגבר לתופעות לוואי לא רצויות)',
        sourceTag: 'Biology & Medicine',
      },
      {
        id: 'pack-bio-3',
        kind: 'chunk',
        sentence:
          'Given that therapeutic antibodies exhibit limited blood-brain barrier permeability, nanoparticle conjugation offers a viable delivery mechanism.',
        targetChunk: 'viable delivery mechanism',
        targetLemma: 'viable',
        l2Rephrase:
          'a practical, workable way to transport the drug where it needs to go.',
        l1Translation: 'מנגנון הובלה בר-קיימא / ישים (שיטת מסירה שעובדת בפועל)',
        sourceTag: 'Biology & Medicine',
      },
      {
        id: 'pack-bio-4',
        kind: 'cloze',
        sentence:
          'Chronic inflammation alters macrophage polarization, thereby impairing tissue repair.',
        clozeSentence:
          'Chronic inflammation alters macrophage polarization, [___] impairing tissue repair.',
        targetChunk: 'thereby',
        targetLemma: 'thereby',
        l2Rephrase:
          'and as a direct result of that mechanism, it weakens tissue healing.',
        l1Translation: 'ובכך / וכתוצאה מכך',
        clozeCategory: 'cause_effect',
        clozeOptions: [
          { phrase: 'thereby', category: 'cause_effect', isCorrect: true },
          { phrase: 'despite', category: 'concession', isCorrect: false },
          { phrase: 'likewise', category: 'addition', isCorrect: false },
        ],
        sourceTag: 'Biology & Medicine',
      },
      {
        id: 'pack-bio-5',
        kind: 'cloze',
        sentence:
          'Conversely, small-molecule inhibitors diffuse passively across lipid bilayers, albeit with lower target specificity.',
        clozeSentence:
          '[___], small-molecule inhibitors diffuse passively across lipid bilayers, albeit with lower target specificity.',
        targetChunk: 'Conversely',
        targetLemma: 'conversely',
        l2Rephrase:
          'in the opposite situation (compared to large antibodies that cannot cross easily).',
        l1Translation: 'להיפך / מנגד',
        clozeCategory: 'contrast',
        clozeOptions: [
          { phrase: 'Conversely', category: 'contrast', isCorrect: true },
          { phrase: 'Therefore', category: 'cause_effect', isCorrect: false },
          { phrase: 'Assuming that', category: 'condition_assumption', isCorrect: false },
        ],
        sourceTag: 'Biology & Medicine',
      },
    ],
  },
  {
    id: 'computer-science-ai',
    title: 'Computer Science & AI',
    subtitle: 'Distributed consensus, attention scaling & systems',
    domain: 'CS / AI',
    sampleText: `Self-attention layers capture long-range token dependencies in constant sequential steps; however, their quadratic memory complexity constrains context window scaling. Consequently, sparse attention kernels and key-value cache quantization have emerged to alleviate inference bottlenecks.

In distributed consensus protocols, network partitions inevitably force a trade-off between strict linearizability and write availability. Specifically, Raft guarantees safety provided that a strict majority quorum remains reachable across leader elections. Nonetheless, transient clock skew can still trigger spurious leader step-downs unless lease timeouts are conservatively bounded.`,
    precomputedCards: [
      {
        id: 'pack-cs-1',
        kind: 'chunk',
        sentence:
          'Consequently, sparse attention kernels and key-value cache quantization have emerged to alleviate inference bottlenecks.',
        targetChunk: 'alleviate inference bottlenecks',
        targetLemma: 'alleviate',
        l2Rephrase:
          'reduce the performance slowdowns that happen when the model generates predictions.',
        l1Translation: 'להקל על צווארי בקבוק בהסקה (להפחית עומס ועיכובים בזמן הרצת המודל)',
        sourceTag: 'Computer Science & AI',
      },
      {
        id: 'pack-cs-2',
        kind: 'chunk',
        sentence:
          'Nonetheless, transient clock skew can still trigger spurious leader step-downs unless lease timeouts are conservatively bounded.',
        targetChunk: 'transient clock skew',
        targetLemma: 'transient',
        l2Rephrase:
          'a temporary, short-lived mismatch in system time between different servers.',
        l1Translation: 'סטיית שעון חולפת / זמנית (הבדל רגעי בשעוני השרתים)',
        sourceTag: 'Computer Science & AI',
      },
      {
        id: 'pack-cs-3',
        kind: 'chunk',
        sentence:
          'Transient clock skew can still trigger spurious leader step-downs unless lease timeouts are conservatively bounded.',
        targetChunk: 'spurious leader step-downs',
        targetLemma: 'spurious',
        l2Rephrase:
          'false or unnecessary resignations of the primary node caused by misleading timing signals.',
        l1Translation: 'פרישות שווא של ה-Leader (מעבר שגוי ולא נחוץ לתפקיד עוקב)',
        sourceTag: 'Computer Science & AI',
      },
      {
        id: 'pack-cs-4',
        kind: 'cloze',
        sentence:
          'Specifically, Raft guarantees safety provided that a strict majority quorum remains reachable across leader elections.',
        clozeSentence:
          '[___], Raft guarantees safety provided that a strict majority quorum remains reachable across leader elections.',
        targetChunk: 'Specifically',
        targetLemma: 'specifically',
        l2Rephrase:
          'to give an exact, concrete example of the general consensus rule just mentioned.',
        l1Translation: 'באופן ספציפי / ליתר דיוק',
        clozeCategory: 'clarification_emphasis',
        clozeOptions: [
          { phrase: 'Specifically', category: 'clarification_emphasis', isCorrect: true },
          { phrase: 'Whereas', category: 'contrast', isCorrect: false },
          { phrase: 'Even though', category: 'concession', isCorrect: false },
        ],
        sourceTag: 'Computer Science & AI',
      },
      {
        id: 'pack-cs-5',
        kind: 'cloze',
        sentence:
          'Nonetheless, transient clock skew can still trigger spurious leader step-downs unless lease timeouts are conservatively bounded.',
        clozeSentence:
          '[___], transient clock skew can still trigger spurious leader step-downs unless lease timeouts are conservatively bounded.',
        targetChunk: 'Nonetheless',
        targetLemma: 'nonetheless',
        l2Rephrase:
          'in spite of the safety guarantee just stated, this timing issue can still occur.',
        l1Translation: 'אף על פי כן / עם זאת',
        clozeCategory: 'concession',
        clozeOptions: [
          { phrase: 'Nonetheless', category: 'concession', isCorrect: true },
          { phrase: 'Furthermore', category: 'addition', isCorrect: false },
          { phrase: 'Hence', category: 'cause_effect', isCorrect: false },
        ],
        sourceTag: 'Computer Science & AI',
      },
    ],
  },
];
