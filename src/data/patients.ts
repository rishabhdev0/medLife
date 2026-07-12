import type { PatientCase } from "../game/types";

export const PATIENT_CASES: PatientCase[] = [
  {
    id: "dengue-001",
    name: "Arjun Sharma",
    age: 28,
    gender: "M",
    severity: "urgent",
    arrivalBlurb: "Walk-in. Flushed, listless, holding a water bottle.",
    chiefComplaint:
      "High fever for 4 days, terrible body aches, and now these red spots on my arms.",
    vitals: { hr: 102, bp: "108/68", spo2: 97, temp: 39.4, rr: 20 },
    anamnesis: [
      {
        id: "onset",
        question: "When did the fever start?",
        answer: "4 days ago, came on suddenly. Very high, over 103°F at times.",
        relevant: true,
      },
      {
        id: "pain",
        question: "Any body aches?",
        answer: "Terrible. My joints and behind my eyes hurt so much.",
        relevant: true,
      },
      {
        id: "rash",
        question: "When did the rash appear?",
        answer: "Started yesterday, small red spots on my arms and chest.",
        relevant: true,
      },
      {
        id: "bleeding",
        question: "Any bleeding — gums, nose, blood in stool?",
        answer: "My gums bled a little when I brushed this morning.",
        relevant: true,
      },
      {
        id: "travel",
        question: "Any mosquito exposure or standing water near your home?",
        answer: "Yes, there was flooding near my building last week.",
        relevant: true,
      },
      {
        id: "appetite",
        question: "How is your appetite?",
        answer: "Very poor. I feel nauseous most of the day.",
        relevant: true,
      },
      {
        id: "urine",
        question: "Any change in urination?",
        answer: "Normal, no burning.",
        relevant: false,
      },
    ],
    testResults: [
      {
        testId: "cbc",
        result:
          "Platelet count 68,000/µL (low). WBC 3.1 (low). Hct 46% (mildly elevated).",
        abnormal: true,
      },
      {
        testId: "dengue-ns1",
        result: "NS1 antigen: Positive.",
        abnormal: true,
      },
      {
        testId: "lft",
        result: "AST 88, ALT 76 (mildly elevated transaminases).",
        abnormal: true,
      },
      {
        testId: "cxr",
        result: "No infiltrates. Clear lung fields.",
        abnormal: false,
      },
      {
        testId: "urine",
        result: "No leukocytes, no nitrites, no protein.",
        abnormal: false,
      },
    ],
    correctDiagnosisId: "dengue-fever",
    diagnosisOptions: [
      "dengue-fever",
      "malaria",
      "typhoid",
      "chikungunya",
      "viral-uri",
    ],
    acceptableTreatmentIds: [
      "iv-fluids",
      "antipyretics",
      "platelet-monitoring",
      "observe",
    ],
    criticalTreatmentIds: ["platelet-monitoring", "iv-fluids"],
  },
  {
    id: "typhoid-001",
    name: "Sunita Deshmukh",
    age: 24,
    gender: "F",
    severity: "urgent",
    arrivalBlurb: "Walk-in, brought by family. Weak, holding her stomach.",
    chiefComplaint:
      "I've had fever for over a week now, it gets worse every evening, and my stomach hurts.",
    vitals: { hr: 96, bp: "104/66", spo2: 98, temp: 38.9, rr: 18 },
    anamnesis: [
      {
        id: "onset",
        question: "How long have you had the fever?",
        answer: "8 days now. Started low, keeps rising every day.",
        relevant: true,
      },
      {
        id: "pattern",
        question: "Does the fever follow any pattern?",
        answer:
          "Yes, it's worse in the evenings — sometimes over 103°F at night.",
        relevant: true,
      },
      {
        id: "gi",
        question: "Any stomach pain or bowel changes?",
        answer:
          "Constipated for the last 3 days, and my belly feels bloated and tender.",
        relevant: true,
      },
      {
        id: "appetite",
        question: "How is your appetite?",
        answer: "Almost nothing. I feel too weak to eat.",
        relevant: true,
      },
      {
        id: "food",
        question: "Any recent street food or unfiltered water?",
        answer:
          "Yes, I had street food from a stall near my office about 2 weeks ago.",
        relevant: true,
      },
      {
        id: "rash",
        question: "Any rash?",
        answer: "A few faint pink spots on my belly, not itchy.",
        relevant: true,
      },
      {
        id: "cough",
        question: "Any cough or breathing trouble?",
        answer: "No.",
        relevant: false,
      },
    ],
    testResults: [
      {
        testId: "cbc",
        result: "WBC 3.8 (low-normal), relative lymphocytosis. Mild anemia.",
        abnormal: true,
      },
      {
        testId: "blood-cx",
        result: "Growth of Salmonella typhi.",
        abnormal: true,
      },
      {
        testId: "widal",
        result: "Widal test: O and H titers elevated (1:160).",
        abnormal: true,
      },
      {
        testId: "lft",
        result: "Mild transaminitis: AST 62, ALT 58.",
        abnormal: true,
      },
      { testId: "urine", result: "Unremarkable.", abnormal: false },
    ],
    correctDiagnosisId: "typhoid-fever",
    diagnosisOptions: [
      "typhoid-fever",
      "dengue-fever",
      "malaria",
      "gastroenteritis",
      "appendicitis",
    ],
    acceptableTreatmentIds: [
      "abx-broad",
      "iv-fluids",
      "antipyretics",
      "observe",
    ],
    criticalTreatmentIds: ["abx-broad"],
  },
  {
    id: "diabetic-foot-001",
    name: "Prakash Rao",
    age: 58,
    gender: "M",
    severity: "urgent",
    arrivalBlurb:
      "Walk-in, limping. Foul odor noticeable from his bandaged foot.",
    chiefComplaint:
      "There's a wound on my foot that isn't healing, and now it's starting to smell and look worse.",
    vitals: { hr: 92, bp: "138/86", spo2: 97, temp: 37.8, rr: 18 },
    anamnesis: [
      {
        id: "onset",
        question: "How long have you had this wound?",
        answer: "About 3 weeks. Started as a small blister from my sandal.",
        relevant: true,
      },
      {
        id: "diabetes",
        question: "Do you have diabetes?",
        answer:
          "Yes, for 12 years. My sugars have not been well controlled lately.",
        relevant: true,
      },
      {
        id: "sensation",
        question: "Can you feel your feet normally?",
        answer:
          "Not really. I have numbness in both feet for a couple of years now.",
        relevant: true,
      },
      {
        id: "discharge",
        question: "Any discharge or smell from the wound?",
        answer: "Yes, a foul-smelling yellowish discharge the last few days.",
        relevant: true,
      },
      {
        id: "fever",
        question: "Any fever or chills?",
        answer: "Felt warm yesterday, didn't check my temperature.",
        relevant: true,
      },
      {
        id: "sugar-control",
        question: "When did you last check your blood sugar?",
        answer: "A few days ago, it was quite high — around 280.",
        relevant: true,
      },
      {
        id: "appetite",
        question: "How is your appetite?",
        answer: "Normal.",
        relevant: false,
      },
    ],
    testResults: [
      {
        testId: "glucose",
        result: "Random blood glucose: 312 mg/dL. HbA1c: 10.2%.",
        abnormal: true,
      },
      {
        testId: "cbc",
        result: "WBC 15.4 with left shift. Elevated.",
        abnormal: true,
      },
      {
        testId: "wound-culture",
        result: "Polymicrobial growth — Staph aureus and E. coli.",
        abnormal: true,
      },
      {
        testId: "xr-extrem",
        result:
          "Soft tissue swelling. No definite osteomyelitis on plain film, but cannot exclude early changes.",
        abnormal: true,
      },
      {
        testId: "crp",
        result: "CRP significantly elevated at 145 mg/L.",
        abnormal: true,
      },
    ],
    correctDiagnosisId: "diabetic-foot-infection",
    diagnosisOptions: [
      "diabetic-foot-infection",
      "cellulitis",
      "osteomyelitis",
      "peripheral-vascular-disease",
      "gout",
    ],
    acceptableTreatmentIds: [
      "abx-broad",
      "wound-debridement",
      "glycemic-control",
      "observe",
    ],
    criticalTreatmentIds: ["abx-broad", "glycemic-control"],
  },

  {
    id: "mi-001",
    name: "Ramesh Iyer",
    age: 62,
    gender: "M",
    severity: "critical",
    arrivalBlurb: "Ambulance arrival. Diaphoretic, clutching chest.",
    chiefComplaint:
      "Crushing chest pain for 40 minutes, radiating to my left arm. I feel like I might die.",
    vitals: { hr: 104, bp: "152/94", spo2: 95, temp: 36.9, rr: 22 },
    anamnesis: [
      {
        id: "onset",
        question: "When did it start?",
        answer: "40 minutes ago, suddenly, while watching TV.",
        relevant: true,
      },
      {
        id: "radiation",
        question: "Does the pain go anywhere?",
        answer: "Yes — down my left arm and into my jaw.",
        relevant: true,
      },
      {
        id: "quality",
        question: "How would you describe the pain?",
        answer: "Crushing. Like an elephant sitting on my chest.",
        relevant: true,
      },
      {
        id: "sweating",
        question: "Any sweating or nausea?",
        answer: "Drenched in sweat. Feel sick to my stomach.",
        relevant: true,
      },
      {
        id: "history",
        question: "Any medical history?",
        answer:
          "High blood pressure, high cholesterol. Father had a heart attack at 58.",
        relevant: true,
      },
      {
        id: "travel",
        question: "Any recent travel?",
        answer: "No, I've been home all week.",
        relevant: false,
      },
      {
        id: "diet",
        question: "What have you eaten today?",
        answer: "Just coffee and toast this morning.",
        relevant: false,
      },
    ],
    testResults: [
      {
        testId: "ecg",
        result:
          "ST-elevation in leads II, III, aVF. Reciprocal depression in I and aVL.",
        abnormal: true,
      },
      {
        testId: "troponin",
        result: "Troponin I: 3.2 ng/mL (ref <0.04). Markedly elevated.",
        abnormal: true,
      },
      {
        testId: "cxr",
        result: "No acute cardiopulmonary findings. Heart size normal.",
        abnormal: false,
      },
      {
        testId: "cbc",
        result: "WBC 8.1, Hgb 14.2, Plt 240. Within normal limits.",
        abnormal: false,
      },
      {
        testId: "dimer",
        result: "D-Dimer 320 ng/mL (ref <500). Normal.",
        abnormal: false,
      },
    ],
    correctDiagnosisId: "stemi",
    diagnosisOptions: [
      "stemi",
      "unstable-angina",
      "pe",
      "aortic-dissection",
      "gerd",
    ],
    acceptableTreatmentIds: [
      "aspirin",
      "nitro",
      "heparin",
      "cath-lab",
      "o2",
      "admit-icu",
    ],
    criticalTreatmentIds: ["aspirin", "cath-lab"],
  },
  {
    id: "appy-002",
    name: "Divya Nair",
    age: 19,
    gender: "F",
    severity: "urgent",
    arrivalBlurb: "Walk-in. Guarding abdomen, bent over.",
    chiefComplaint:
      "My stomach has been hurting since last night. It started near my belly button and now it's on the right side.",
    vitals: { hr: 98, bp: "118/72", spo2: 99, temp: 38.2, rr: 18 },
    anamnesis: [
      {
        id: "location",
        question: "Where exactly is the pain now?",
        answer: "Lower right side of my belly. It's really tender.",
        relevant: true,
      },
      {
        id: "migration",
        question: "Has the pain moved?",
        answer: "Yes, started around my belly button, now it's on the right.",
        relevant: true,
      },
      {
        id: "fever",
        question: "Any fever or chills?",
        answer: "I felt hot this morning. Didn't check.",
        relevant: true,
      },
      {
        id: "nausea",
        question: "Nausea or vomiting?",
        answer: "Nauseous. I threw up once this morning.",
        relevant: true,
      },
      {
        id: "appetite",
        question: "How's your appetite?",
        answer: "None. The thought of food makes me sick.",
        relevant: true,
      },
      {
        id: "lmp",
        question: "When was your last period?",
        answer: "Two weeks ago. Normal.",
        relevant: true,
      },
      { id: "cough", question: "Any cough?", answer: "No.", relevant: false },
    ],
    testResults: [
      {
        testId: "cbc",
        result: "WBC 14.8 with left shift (neutrophils 82%). Elevated.",
        abnormal: true,
      },
      {
        testId: "ct-abdomen",
        result:
          "Dilated appendix (11mm) with periappendiceal fat stranding. Consistent with acute appendicitis.",
        abnormal: true,
      },
      {
        testId: "urine",
        result: "Trace leukocytes, negative nitrites, negative hCG.",
        abnormal: false,
      },
      {
        testId: "bmp",
        result: "Electrolytes, BUN, Cr all within normal limits.",
        abnormal: false,
      },
      {
        testId: "us-abdomen",
        result:
          "Non-compressible tubular structure in RLQ. Suggestive of appendicitis.",
        abnormal: true,
      },
    ],
    correctDiagnosisId: "appendicitis",
    diagnosisOptions: [
      "appendicitis",
      "gastroenteritis",
      "ovarian-cyst",
      "utis",
      "ectopic",
    ],
    acceptableTreatmentIds: [
      "iv-fluids",
      "abx-broad",
      "analgesia",
      "ondansetron",
      "surgery-consult",
    ],
    criticalTreatmentIds: ["surgery-consult", "abx-broad"],
  },
  {
    id: "asthma-003",
    name: "Tarun Verma",
    age: 28,
    gender: "M",
    severity: "urgent",
    arrivalBlurb: "Walked in short of breath. Tripod position.",
    chiefComplaint:
      "I can't breathe. My chest is tight and I'm wheezing. My inhaler isn't working.",
    vitals: { hr: 118, bp: "138/82", spo2: 91, temp: 37.0, rr: 28 },
    anamnesis: [
      {
        id: "history",
        question: "Any history of asthma?",
        answer: "Yes, since childhood. I use an albuterol inhaler.",
        relevant: true,
      },
      {
        id: "trigger",
        question: "What triggered this?",
        answer: "I was cleaning out a dusty basement.",
        relevant: true,
      },
      {
        id: "inhaler",
        question: "How many puffs of your inhaler?",
        answer: "About 10 in the last hour. Not helping.",
        relevant: true,
      },
      { id: "fever", question: "Any fever?", answer: "No.", relevant: true },
      {
        id: "chest-pain",
        question: "Any chest pain?",
        answer: "Just tightness. Not sharp.",
        relevant: true,
      },
      {
        id: "diet",
        question: "What did you eat today?",
        answer: "Sandwich for lunch.",
        relevant: false,
      },
    ],
    testResults: [
      {
        testId: "peak-flow",
        result: "Peak flow 180 L/min (personal best 480). 38% of baseline.",
        abnormal: true,
      },
      {
        testId: "cxr",
        result: "Hyperinflated lungs. No infiltrate or pneumothorax.",
        abnormal: true,
      },
      {
        testId: "abg",
        result: "pH 7.38, pCO2 38, pO2 72, HCO3 22. Mild hypoxia.",
        abnormal: true,
      },
      {
        testId: "ecg",
        result: "Sinus tachycardia. No acute changes.",
        abnormal: false,
      },
      {
        testId: "cbc",
        result: "Mild eosinophilia. Otherwise normal.",
        abnormal: false,
      },
    ],
    correctDiagnosisId: "asthma-exacerbation",
    diagnosisOptions: [
      "asthma-exacerbation",
      "pneumonia",
      "pe",
      "chf",
      "anaphylaxis",
    ],
    acceptableTreatmentIds: ["neb-albuterol", "steroids-iv", "o2", "observe"],
    criticalTreatmentIds: ["neb-albuterol", "steroids-iv"],
  },
  {
    id: "anaph-004",
    name: "Meera Krishnan",
    age: 34,
    gender: "F",
    severity: "critical",
    arrivalBlurb: "Rushed in by husband. Face swollen, hives on arms.",
    chiefComplaint:
      "My throat is closing up. I ate something at a restaurant and now I can't breathe right.",
    vitals: { hr: 128, bp: "88/54", spo2: 93, temp: 36.8, rr: 26 },
    anamnesis: [
      {
        id: "exposure",
        question: "What did you eat?",
        answer: "A Thai dish. I think it had peanuts. I'm allergic.",
        relevant: true,
      },
      {
        id: "onset",
        question: "When did symptoms start?",
        answer: "About 20 minutes after eating.",
        relevant: true,
      },
      {
        id: "rash",
        question: "Any rash?",
        answer: "Hives all over my arms and chest.",
        relevant: true,
      },
      {
        id: "swelling",
        question: "Any swelling?",
        answer: "My lips and tongue feel swollen.",
        relevant: true,
      },
      {
        id: "epipen",
        question: "Do you carry an EpiPen?",
        answer: "I forgot it at home today.",
        relevant: true,
      },
      {
        id: "past-reactions",
        question: "Have you had reactions before?",
        answer: "Yes, to peanuts. Never this bad.",
        relevant: true,
      },
    ],
    testResults: [
      {
        testId: "ecg",
        result: "Sinus tachycardia at 128. No ST changes.",
        abnormal: false,
      },
      {
        testId: "cbc",
        result: "WBC 11, Hgb normal. Mild leukocytosis.",
        abnormal: false,
      },
      { testId: "cxr", result: "Clear lung fields.", abnormal: false },
    ],
    correctDiagnosisId: "anaphylaxis",
    diagnosisOptions: [
      "anaphylaxis",
      "asthma-exacerbation",
      "angioedema-ace",
      "panic-attack",
      "vasovagal",
    ],
    acceptableTreatmentIds: [
      "epi-im",
      "antihistamine",
      "steroids-iv",
      "iv-fluids",
      "o2",
      "observe",
    ],
    criticalTreatmentIds: ["epi-im"],
  },
  {
    id: "stroke-005",
    name: "Jatin Malhotra",
    age: 71,
    gender: "M",
    severity: "critical",
    arrivalBlurb:
      "EMS arrival. Sudden onset 45 min ago. Right-sided weakness, slurred speech.",
    chiefComplaint: "Something... wrong. My arm. My face. Can't... talk right.",
    vitals: { hr: 88, bp: "178/102", spo2: 97, temp: 36.7, rr: 16 },
    anamnesis: [
      {
        id: "last-known-well",
        question: "When did this start?",
        answer:
          "After lunch... two, maybe. I was having... tea. Then my arm... stopped.",
        relevant: true,
      },
      {
        id: "weakness",
        question: "Which side is weak?",
        answer: "Right side. Arm... and leg. Doesn't listen.",
        relevant: true,
      },
      {
        id: "speech",
        question: "Are you having trouble speaking?",
        answer: "I hear you... but the words... get stuck.",
        relevant: true,
      },
      {
        id: "headache",
        question: "Any headache?",
        answer: "No... no headache. Just... the weakness. Scared.",
        relevant: true,
      },
      {
        id: "anticoag",
        question: "Are you on any blood thinners?",
        answer: "No blood thinners. Just... blood pressure pills.",
        relevant: true,
      },
      {
        id: "trauma",
        question: "Any recent head injury?",
        answer: "No fall. It just... happened.",
        relevant: true,
      },
    ],
    testResults: [
      {
        testId: "ct-head",
        result:
          "No intracranial hemorrhage. Subtle loss of gray-white differentiation in left MCA territory.",
        abnormal: true,
      },
      {
        testId: "glucose",
        result: "Glucose 112 mg/dL. Normal.",
        abnormal: false,
      },
      {
        testId: "ecg",
        result: "Atrial fibrillation with rate 88.",
        abnormal: true,
      },
      { testId: "cbc", result: "Within normal limits.", abnormal: false },
      {
        testId: "bmp",
        result: "Electrolytes normal. Cr 1.0.",
        abnormal: false,
      },
    ],
    correctDiagnosisId: "ischemic-stroke",
    diagnosisOptions: [
      "ischemic-stroke",
      "hemorrhagic-stroke",
      "hypoglycemia",
      "seizure-postictal",
      "migraine",
    ],
    acceptableTreatmentIds: ["tpa", "admit-icu", "o2"],
    criticalTreatmentIds: ["tpa"],
  },
  {
    id: "uti-006",
    name: "Kavita Reddy",
    age: 45,
    gender: "F",
    severity: "stable",
    arrivalBlurb: "Walked in. Uncomfortable but stable.",
    chiefComplaint:
      "It burns when I pee, and I've been going every 20 minutes for two days.",
    vitals: { hr: 84, bp: "122/76", spo2: 99, temp: 37.4, rr: 14 },
    anamnesis: [
      {
        id: "dysuria",
        question: "Does it burn when you urinate?",
        answer: "Yes, terribly.",
        relevant: true,
      },
      {
        id: "frequency",
        question: "How often are you going?",
        answer: "Every 20 minutes or so.",
        relevant: true,
      },
      {
        id: "flank",
        question: "Any back or flank pain?",
        answer: "No, just lower belly pressure.",
        relevant: true,
      },
      {
        id: "fever",
        question: "Any fever or chills?",
        answer: "I feel a little warm but no chills.",
        relevant: true,
      },
      {
        id: "blood",
        question: "Any blood in the urine?",
        answer: "It looked pinkish this morning.",
        relevant: true,
      },
      {
        id: "chest-pain",
        question: "Any chest pain?",
        answer: "No.",
        relevant: false,
      },
    ],
    testResults: [
      {
        testId: "urine",
        result:
          "Large leukocyte esterase, positive nitrites, many WBCs, few RBCs. Bacteria present.",
        abnormal: true,
      },
      { testId: "cbc", result: "WBC 10.2. Borderline.", abnormal: false },
      { testId: "bmp", result: "Cr 0.9. Normal.", abnormal: false },
    ],
    correctDiagnosisId: "uti",
    diagnosisOptions: [
      "uti",
      "pyelonephritis",
      "kidney-stone",
      "vaginitis",
      "stis",
    ],
    acceptableTreatmentIds: ["abx-broad", "analgesia", "discharge"],
    criticalTreatmentIds: ["abx-broad"],
  },
  {
    id: "malaria-001",
    name: "Vikram Singh",
    age: 35,
    gender: "M",
    severity: "urgent",
    arrivalBlurb: "Walk-in, shivering despite warm weather.",
    chiefComplaint:
      "I get these episodes of high fever with shaking chills, then I sweat it out and feel fine for a while.",
    vitals: { hr: 110, bp: "100/64", spo2: 96, temp: 40.1, rr: 22 },
    anamnesis: [
      {
        id: "pattern",
        question: "Describe the fever pattern.",
        answer:
          "Comes in cycles — chills, then high fever, then drenching sweat, roughly every 2 days.",
        relevant: true,
      },
      {
        id: "onset",
        question: "When did this start?",
        answer: "5 days ago.",
        relevant: true,
      },
      {
        id: "travel",
        question: "Any recent travel?",
        answer:
          "Visited my village in a rural area 10 days ago, lots of mosquitoes there.",
        relevant: true,
      },
      {
        id: "headache",
        question: "Any headache or body ache?",
        answer: "Severe headache and joint pains during the fever episodes.",
        relevant: true,
      },
      {
        id: "jaundice",
        question: "Any yellowing of eyes or dark urine?",
        answer: "My urine has looked darker the last day or two.",
        relevant: true,
      },
      {
        id: "gi",
        question: "Any vomiting or diarrhea?",
        answer: "Vomited twice yesterday.",
        relevant: true,
      },
      { id: "cough", question: "Any cough?", answer: "No.", relevant: false },
    ],
    testResults: [
      {
        testId: "malaria-rdt",
        result: "Rapid antigen test: Positive for Plasmodium falciparum.",
        abnormal: true,
      },
      {
        testId: "cbc",
        result: "Platelets 88,000/µL (low). Hgb 11.8. WBC 5.2.",
        abnormal: true,
      },
      {
        testId: "lft",
        result: "Total bilirubin 2.4 mg/dL (mildly elevated). AST 70, ALT 64.",
        abnormal: true,
      },
      {
        testId: "bmp",
        result:
          "Creatinine 1.3 mg/dL (mildly elevated). Electrolytes otherwise normal.",
        abnormal: true,
      },
      {
        testId: "urine",
        result: "No protein, no blood. Dark colored specimen.",
        abnormal: false,
      },
    ],
    correctDiagnosisId: "malaria-falciparum",
    diagnosisOptions: [
      "malaria-falciparum",
      "dengue-fever",
      "typhoid-fever",
      "leptospirosis",
      "viral-hepatitis",
    ],
    acceptableTreatmentIds: [
      "antimalarial",
      "iv-fluids",
      "antipyretics",
      "admit-icu",
    ],
    criticalTreatmentIds: ["antimalarial"],
  },
  {
    id: "tb-001",
    name: "Suman Chauhan",
    age: 41,
    gender: "F",
    severity: "stable",
    arrivalBlurb: "Walk-in, thin, coughing intermittently in the waiting room.",
    chiefComplaint:
      "I've had a cough for over 3 weeks, I'm losing weight, and I sweat through my clothes at night.",
    vitals: { hr: 88, bp: "110/70", spo2: 96, temp: 37.8, rr: 20 },
    anamnesis: [
      {
        id: "cough-duration",
        question: "How long has the cough lasted?",
        answer: "3 and a half weeks now, not improving.",
        relevant: true,
      },
      {
        id: "sputum",
        question: "Are you coughing anything up?",
        answer: "Yes, sometimes streaked with blood.",
        relevant: true,
      },
      {
        id: "weight",
        question: "Any weight loss?",
        answer: "About 5 kg over the last 2 months without trying.",
        relevant: true,
      },
      {
        id: "night-sweats",
        question: "Any night sweats?",
        answer: "Every night, I have to change my clothes.",
        relevant: true,
      },
      {
        id: "contact",
        question: "Any known TB contact?",
        answer: "My neighbor was treated for TB last year.",
        relevant: true,
      },
      {
        id: "appetite",
        question: "How is your appetite?",
        answer: "Very poor.",
        relevant: true,
      },
      {
        id: "travel",
        question: "Any recent travel?",
        answer: "No.",
        relevant: false,
      },
    ],
    testResults: [
      {
        testId: "sputum-afb",
        result: "AFB smear: 2+ positive (acid-fast bacilli seen).",
        abnormal: true,
      },
      {
        testId: "sputum-genexpert",
        result: "MTB detected, rifampicin resistance not detected.",
        abnormal: true,
      },
      {
        testId: "cxr",
        result:
          "Cavitary lesion in right upper lobe with surrounding infiltrate.",
        abnormal: true,
      },
      {
        testId: "cbc",
        result: "Mild anemia (Hgb 10.8). WBC 9.4.",
        abnormal: true,
      },
      { testId: "hiv", result: "Non-reactive.", abnormal: false },
    ],
    correctDiagnosisId: "pulmonary-tuberculosis",
    diagnosisOptions: [
      "pulmonary-tuberculosis",
      "community-acquired-pneumonia",
      "lung-abscess",
      "lung-malignancy",
      "fungal-pneumonia",
    ],
    acceptableTreatmentIds: ["att", "observe", "discharge"],
    criticalTreatmentIds: ["att"],
  },
  {
    id: "kidney-stone-001",
    name: "Rajesh Rao",
    age: 39,
    gender: "M",
    severity: "urgent",
    arrivalBlurb: "Walk-in, pacing restlessly, unable to sit still.",
    chiefComplaint:
      "Sudden severe pain in my left side that comes in waves, and I feel like I need to vomit.",
    vitals: { hr: 108, bp: "148/92", spo2: 98, temp: 37.1, rr: 20 },
    anamnesis: [
      {
        id: "onset",
        question: "When did the pain start?",
        answer: "About 2 hours ago, came on suddenly.",
        relevant: true,
      },
      {
        id: "location",
        question: "Where exactly is the pain?",
        answer: "Left flank, radiating down toward my groin.",
        relevant: true,
      },
      {
        id: "character",
        question: "How would you describe the pain?",
        answer:
          "Comes in waves, unbearable at the peak. Nothing makes it better.",
        relevant: true,
      },
      {
        id: "hematuria",
        question: "Any blood in your urine?",
        answer: "Yes, I noticed it was pink this morning.",
        relevant: true,
      },
      {
        id: "nausea",
        question: "Any nausea or vomiting?",
        answer: "Vomited once from the pain.",
        relevant: true,
      },
      {
        id: "prior",
        question: "Have you had kidney stones before?",
        answer: "Yes, one about 3 years ago.",
        relevant: true,
      },
      {
        id: "fever",
        question: "Any fever or chills?",
        answer: "No.",
        relevant: false,
      },
    ],
    testResults: [
      {
        testId: "urine",
        result: "Gross and microscopic hematuria. No leukocytes, no nitrites.",
        abnormal: true,
      },
      {
        testId: "kub",
        result: "Radiopaque density in the left ureter, likely calculus.",
        abnormal: true,
      },
      {
        testId: "ct-abdomen",
        result:
          "6mm calculus at the left ureterovesical junction with mild hydronephrosis.",
        abnormal: true,
      },
      {
        testId: "bmp",
        result: "Creatinine 1.0. Electrolytes normal.",
        abnormal: false,
      },
      {
        testId: "cbc",
        result: "WBC 8.2. No signs of infection.",
        abnormal: false,
      },
    ],
    correctDiagnosisId: "ureteric-calculus",
    diagnosisOptions: [
      "ureteric-calculus",
      "pyelonephritis",
      "renal-colic-other",
      "appendicitis",
      "ovarian-torsion",
    ],
    acceptableTreatmentIds: [
      "analgesia",
      "iv-fluids",
      "urology-consult",
      "discharge",
    ],
    criticalTreatmentIds: ["analgesia"],
  },
];

export const DIAGNOSIS_LABELS: Record<string, string> = {
  stemi: "ST-elevation Myocardial Infarction (STEMI)",
  "unstable-angina": "Unstable Angina",
  pe: "Pulmonary Embolism",
  "aortic-dissection": "Aortic Dissection",
  gerd: "GERD / Non-cardiac chest pain",
  appendicitis: "Acute Appendicitis",
  gastroenteritis: "Viral Gastroenteritis",
  "ovarian-cyst": "Ovarian Cyst / Torsion",
  utis: "Urinary Tract Infection",
  ectopic: "Ectopic Pregnancy",
  "asthma-exacerbation": "Acute Asthma Exacerbation",
  pneumonia: "Community-acquired Pneumonia",
  chf: "Acute Heart Failure",
  anaphylaxis: "Anaphylaxis",
  "angioedema-ace": "ACE-inhibitor Angioedema",
  "panic-attack": "Panic Attack",
  vasovagal: "Vasovagal Syncope",
  "ischemic-stroke": "Acute Ischemic Stroke",
  "hemorrhagic-stroke": "Intracranial Hemorrhage",
  hypoglycemia: "Hypoglycemia",
  "seizure-postictal": "Postictal State",
  migraine: "Complicated Migraine",
  uti: "Uncomplicated UTI",
  pyelonephritis: "Pyelonephritis",
  "kidney-stone": "Nephrolithiasis",
  vaginitis: "Vaginitis",
  stis: "Sexually Transmitted Infection",
};
