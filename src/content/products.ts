import type { CartonId } from "./cuts";
import type { PhotoId } from "./photos";
import type { FormId } from "./site";

/** One carton: what is printed on it, for the pack list, the product table and the data sheet. */
export type Pack = {
  art: CartonId;
  name: string;
  form: FormId;
  /** Dosage form as printed on the carton. */
  label: string;
  contains: string[];
  /** Such as "In each 5 ml". */
  per?: string;
  size: string;
  note?: string;
};

export type DoseTable = {
  title: string;
  composition?: string;
  rows: { who: string; dose: string; when?: string }[];
  notes?: string[];
};

export type Product = {
  slug: ProductSlug;
  name: string;
  segment: SegmentId[];
  drugClass: string;
  need: string;
  tagline: string;
  /** One line on what is in it. */
  contains: string;
  packs: Pack[];
  action?: {
    title: "Mechanism of action" | "Mode of action";
    ordered?: boolean;
    items: { name?: string; latin?: string; text: string }[];
  };
  indications: {
    title: string;
    lead?: string;
    items: string[];
    more?: { lead: string; items: string[] };
  };
  dosage: DoseTable[];
  /** Pharlumi only: tablets per dose at each hour, by body weight. */
  regimen?: { hours: number[]; rows: { weight: string; total: number; perDose: number }[] };
  photos: { wide: PhotoId; wideAlt: string };
};

export const SEGMENTS = {
  antimalarial: { label: "Antimalarial", need: "Malaria", enquiry: "Anti-Malarial" },
  antibiotics: { label: "Antibiotics", need: "Infections", enquiry: "Antibiotics" },
  anthelmintic: { label: "Anthelmintic", need: "Worm infections", enquiry: "Anthelmintic" },
  "non-steroidal": { label: "Non-steroidal", need: "Pain and inflammation", enquiry: "Non-Steroidal" },
  "cold-cough-and-flu": { label: "Cold, cough and flu", need: "Colds, cough and flu", enquiry: "Cold, Cough and Flu" },
  expectorant: { label: "Expectorant", need: "Cough and sore throat", enquiry: "Expectorant" },
  "adrenergic-receptor": { label: "Adrenergic receptor", need: "Nasal congestion", enquiry: "Adrenergic Receptor" },
  "antacids-flatulent": { label: "Antacid and antiflatulent", need: "Acidity and flatulence", enquiry: "Antacids Flatulent" },
} as const;

export type SegmentId = keyof typeof SEGMENTS;

/** Product addresses, the same as on the current site. */
export type ProductSlug =
  | "toux-relief-syrup"
  | "alozol-400"
  | "coldex-tablets-syrup"
  | "pharlumi-tablets"
  | "xylomex-nasal-spray"
  | "vericlav-tablets-suspensions-injections"
  | "pharsunate-injection"
  | "paradik-forte-and-paradik"
  | "coolex-syrup";

export const PRODUCTS: Product[] = [
  {
    slug: "toux-relief-syrup",
    name: "Toux Relief",
    segment: ["cold-cough-and-flu", "expectorant"],
    drugClass: "Expectorant",
    need: "Cough and sore throat",
    tagline: "Lozenges for fast and effective relief of sore throats, and syrup for cough relief",
    contains: "Herbal lozenges and syrup",
    packs: [
      { art: "toux-lozenges", name: "Toux Relief Lozenges", form: "lozenges", label: "Lozenges", contains: ["Karpura, Pudina, Taila Parni and Yastimadhu"], size: "2 × 6 lozenges", note: "Plant-based pastilles, antibacterial and anesthetic" },
      { art: "toux-syrup", name: "Toux Relief Syrup", form: "liquid", label: "Syrup", contains: ["Herbal preparation"], size: "100 ml", note: "Remedy for dry cough, chesty cough and cold" },
    ],
    action: {
      title: "Mode of action",
      items: [
        { name: "Karpura", latin: "Cinnamomum camphora Nees & Eberm", text: "Acts as a decongestant that relieves cough. It is easily absorbed and produces a cooling effect." },
        { name: "Pudina", latin: "Mentha viridis", text: "A powerful expectorant and decongestant, as well as an anti-inflammatory agent. The oil of this plant has a soothing effect on irritation." },
        { name: "Taila Parni", latin: "Eucalyptus globulus Labill", text: "Acts as an expectorant and treats infections of the respiratory tract." },
        { name: "Yastimadhu", latin: "Glycyrrhiza glabra", text: "Known as licorice. In the respiratory system, its soothing and healing action decreases irritation and inflammation. Its anti-allergic property is useful in relieving the symptoms of allergic rhinitis and bronchial asthma." },
      ],
    },
    indications: {
      title: "Indications",
      items: [
        "Cough (Kasa) and sore throat (Swarabheda), pharyngitis and laryngitis",
        "All types of allergic cough, of infectious or asthmatic origin",
        "Cough caused by industrial dust and industrial professions",
        "Cough associated with gastroesophageal reflux disease",
        "Cough caused by irritants, such as smoker’s cough, and chronic cough",
      ],
      more: {
        lead: "Toux Relief syrup is a herbal preparation with anti-allergic and anti-inflammatory action:",
        items: [
          "Relieves symptomatic, non-productive cough",
          "Liquefies thick mucus and helps expectoration",
          "Controls throat irritation and soothes",
          "Offers bronchodilation and relieves asthma",
        ],
      },
    },
    dosage: [
      {
        title: "Lozenges",
        rows: [
          { who: "Adults and children over 12", dose: "1–2 to 4–5 lozenges", when: "per day" },
          { who: "Children 6 to 12 years", dose: "1 lozenge", when: "3 times a day" },
        ],
      },
      {
        title: "Syrup",
        rows: [
          { who: "Under 1 year", dose: "As directed by physician" },
          { who: "Infants 0 to 2 years", dose: "2.5 ml", when: "2–4 times a day" },
          { who: "Children 2 to 6 years", dose: "5 ml", when: "2–4 times a day" },
          { who: "Children 6 to 12 years", dose: "10 ml", when: "2–4 times a day" },
          { who: "Adults", dose: "15 ml", when: "2–4 times a day" },
        ],
      },
    ],
    photos: { wide: "toux2", wideAlt: "A nurse checks a young girl’s throat while her mother holds her" },
  },
  {
    slug: "alozol-400",
    name: "Alozol-400",
    segment: ["anthelmintic"],
    drugClass: "Anthelmintic",
    need: "Worm infections",
    tagline: "The best solution to eliminate worm infections",
    contains: "Albendazole Tablets USP 400 mg",
    packs: [{ art: "alozol", name: "Alozol-400", form: "tablets", label: "Tablets", contains: ["Albendazole Tablets USP 400 mg"], size: "1 tablet" }],
    action: {
      title: "Mechanism of action",
      ordered: true,
      items: [
        { text: "Albendazole binds to the colchicine-sensitive site of β-tubulin, inhibiting its polymerization into microtubules." },
        { text: "The decrease in microtubules in the intestinal cells of the parasites decreases their absorptive function, especially the uptake of glucose by the adult and larval forms, and also depletes glycogen storage." },
        { text: "Insufficient glucose results in insufficient energy for the production of adenosine triphosphate (ATP), and the parasite eventually dies." },
      ],
    },
    indications: {
      title: "Indicated for",
      items: [
        "Ascaridiosis, trichocephalosis, strongyloidosis and hookworm infestations",
        "Enterobiasis, capillariasis, cysticercosis and cutaneous larva migrans",
        "Hydatid disease",
        "Adjunct to surgery, either before or after the operation",
      ],
    },
    dosage: [
      {
        title: "Tablets",
        rows: [
          { who: "Ascaridiosis, hookworm, trichocephalosis and larva migrans: adults and children 2 years or older", dose: "400 mg", when: "single dose" },
          { who: "Strongyloidosis", dose: "400 mg daily", when: "3 consecutive days, repeated after 3 weeks if necessary" },
          { who: "Oxyuriasis (pinworm): children 2 years or older", dose: "100 mg", when: "single dose, repeated after 7 days" },
          { who: "Oxyuriasis (pinworm): adults", dose: "400 mg", when: "repeated after 7 days" },
          { who: "Hydatid disease: adults", dose: "400 mg twice a day", when: "28-day cycles, two weeks between cycles" },
        ],
        notes: ["For hydatid disease the number of cycles is between 1 and 12, although three cycles may be sufficient for most cysts."],
      },
    ],
    photos: { wide: "alozol", wideAlt: "A schoolboy about to take a tablet with a cup of water" },
  },
  {
    slug: "coldex-tablets-syrup",
    name: "Coldex",
    segment: ["cold-cough-and-flu"],
    drugClass: "Cough, cold and flu (antihistamine)",
    need: "Colds and flu",
    tagline: "The cure for colds and flu",
    contains: "Tablets and syrup with paracetamol, phenylephrine and chlorphenamine",
    packs: [
      { art: "coldex-tablets", name: "Coldex Tablets", form: "tablets", label: "Tablets", contains: ["Paracetamol 500 mg", "Caffeine 30 mg", "Phenylephrine Hydrochloride 5 mg", "Chlorphenamine Maleate 2 mg"], size: "25 × 4 tablets" },
      { art: "coldex-syrup", name: "Coldex Syrup", form: "liquid", label: "Syrup", contains: ["Paracetamol 125 mg", "Phenylephrine 2.5 mg", "Chlorphenamine 2 mg"], per: "In each 5 ml", size: "100 ml" },
    ],
    action: {
      title: "Mechanism of action",
      items: [
        { name: "Paracetamol", text: "A peripheral-acting painkiller with antipyretic properties." },
        { name: "Caffeine", text: "Acts on the central nervous system by producing a condition of awakening and increased mental activity." },
        { name: "Phenylephrine", text: "A sympathomimetic agent with predominant alpha-adrenergic activity. It has a low decongestant and bronchodilator activity." },
        { name: "Chlorphenamine maleate", text: "A potent antihistamine (H1-receptor antagonist). Antihistamines diminish or abolish the actions of histamine in the body by competitive reversible blockade of histamine 1 receptor sites on tissues. Chlorphenamine also has anticholinergic activity." },
      ],
    },
    indications: { title: "Indicated for", items: ["Fever", "Headache", "Rhinitis", "Cold", "Nasal congestion", "Body pain"] },
    dosage: [
      { title: "Tablets", rows: [{ who: "Adults", dose: "1–2 tablets", when: "2–3 times a day" }] },
      {
        title: "Syrup",
        rows: [
          { who: "Under 1 year", dose: "As directed by physician" },
          { who: "Children 1 to 2 years", dose: "1.25 ml", when: "twice a day" },
          { who: "Children 2 to 6 years", dose: "2.5 ml", when: "twice a day" },
          { who: "Children 6 to 12 years", dose: "5 ml", when: "twice a day" },
          { who: "Adults", dose: "10 ml", when: "twice a day, or as directed by doctor" },
        ],
      },
    ],
    photos: { wide: "dosage", wideAlt: "A father gives his son a spoonful of syrup" },
  },
  {
    slug: "pharlumi-tablets",
    name: "Pharlumi",
    segment: ["antimalarial"],
    drugClass: "Antimalarial",
    need: "Malaria",
    tagline: "For the treatment of acute uncomplicated Plasmodium falciparum malaria",
    contains: "Artemether and Lumefantrine Tablets",
    packs: [
      { art: "pharlumi-20", name: "Pharlumi 20/120", form: "tablets", label: "Dispersible tablets", contains: ["Artemether 20 mg", "Lumefantrine 120 mg"], size: "1 × 6 tablets" },
      { art: "pharlumi-40", name: "Pharlumi 40/240", form: "tablets", label: "Uncoated tablets", contains: ["Artemether 40 mg", "Lumefantrine 240 mg"], size: "1 × 6 tablets" },
      { art: "pharlumi-80", name: "Pharlumi 80/480", form: "tablets", label: "Uncoated tablets", contains: ["Artemether 80 mg", "Lumefantrine 480 mg"], size: "1 × 6 tablets" },
    ],
    action: {
      title: "Mechanism of action",
      items: [
        { text: "Pharlumi tablets, a fixed ratio of 1:6 parts of artemether and lumefantrine respectively, is an antimalarial agent. Artemether is rapidly metabolized to an active metabolite, DHA (dihydroartemisinin). The antimalarial activity of artemether and DHA has been attributed to the endoperoxide fraction." },
        { text: "The exact mechanism by which lumefantrine exerts its antimalarial effect is not well defined. The available data suggest that lumefantrine inhibits the formation of β-hematin by forming a complex with hemin. Artemether and lumefantrine have been shown to inhibit the synthesis of nucleic acids and proteins." },
      ],
    },
    indications: {
      title: "Therapeutic indications",
      lead: "Pharlumi 20/120, 40/240 and 80/480 is indicated for the treatment of acute uncomplicated Plasmodium falciparum malaria in",
      items: ["Adults", "Children", "Infants of 5 kg and above"],
    },
    dosage: [],
    regimen: {
      hours: [0, 8, 24, 36, 48, 60],
      rows: [
        { weight: "5–14 kg", total: 6, perDose: 1 },
        { weight: "15–24 kg", total: 12, perDose: 2 },
        { weight: "25–34 kg", total: 18, perDose: 3 },
        { weight: "35 kg and more (adults)", total: 24, perDose: 4 },
      ],
    },
    photos: { wide: "pharlumi1", wideAlt: "A doctor examines a small child held by his mother" },
  },
  {
    slug: "xylomex-nasal-spray",
    name: "Xylomex",
    segment: ["adrenergic-receptor"],
    drugClass: "α1 and α2 adrenergic receptor agonist",
    need: "Nasal congestion",
    tagline: "Fast relief which goes right to the core of your nasal congestion",
    contains: "Xylometazoline Hydrochloride Nasal Solution USP 0.05% and 0.1%",
    packs: [
      { art: "xylomex-005", name: "Xylomex 0.05%", form: "nasal", label: "Nasal spray", contains: ["Xylometazoline Hydrochloride Nasal Solution USP 0.05%"], size: "10 ml", note: "For children from 2 to 12 years" },
      { art: "xylomex-01", name: "Xylomex 0.1%", form: "nasal", label: "Nasal spray", contains: ["Xylometazoline Hydrochloride Nasal Solution USP 0.1%"], size: "10 ml", note: "For adults and children from 12 years" },
    ],
    action: {
      title: "Mechanism of action",
      items: [
        { text: "It contracts the nasal blood vessels, thereby decongesting the lining of the nose and the surrounding areas of the pharynx. It also reduces the associated symptoms of hypersecretion of mucus and facilitates the drainage of blocked secretions." },
        { text: "This allows patients with colds to breathe better through the nose." },
      ],
    },
    indications: {
      title: "Indications",
      lead: "Nasal decongestant for the relief of symptoms of",
      items: ["Acute rhinitis in allergic or upper respiratory infections, including the common cold or the flu", "Sinusitis"],
    },
    dosage: [
      {
        title: "Nasal spray",
        rows: [
          { who: "Adults (including the elderly) and adolescents over 12 years", dose: "2–4 drops in each nostril", when: "up to 3 times a day as needed" },
          { who: "Children 6 to 12 years", dose: "2–4 drops in each nostril", when: "2–3 times a day, 8 to 10 hours apart" },
          { who: "Children 2 to 6 years, under the supervision of parents", dose: "1–2 drops in each nostril", when: "1–3 times a day" },
        ],
        notes: [
          "Do not exceed 3 applications per day in each nostril. Make the last application shortly before going to bed.",
          "Do not use for more than seven consecutive days. The recommended dose should not be exceeded, especially in children and the elderly.",
          "Xylomex Nasal Spray 0.1% should not be used in children under 12 years old.",
        ],
      },
    ],
    photos: { wide: "xylomex1", wideAlt: "A man using a nasal spray" },
  },
  {
    slug: "vericlav-tablets-suspensions-injections",
    name: "Vericlav",
    segment: ["antibiotics"],
    drugClass: "Antibiotics",
    need: "Infections",
    tagline: "The combination that provides safety against infections",
    contains: "Amoxicillin and clavulanate: tablets, suspensions and injections",
    packs: [
      { art: "vericlav-tablets", name: "Vericlav Tablets", form: "tablets", label: "Tablets", contains: ["Amoxicillin and Clavulanate Potassium Tablets USP 1000 mg / 125 mg"], size: "2 × 7 tablets" },
      { art: "vericlav-susp-100", name: "Vericlav Suspension 100 mg", form: "drysyrup", label: "Oral suspension", contains: ["Amoxicillin and Clavulanate Potassium for Oral Suspension USP 100 mg / 12.5 mg"], size: "60 ml" },
      { art: "vericlav-susp-250", name: "Vericlav Suspension 250 mg", form: "drysyrup", label: "Oral suspension", contains: ["Amoxicillin and Clavulanate Potassium for Oral Suspension USP 250 mg / 31.25 mg"], size: "60 ml" },
      { art: "vericlav-injection", name: "Vericlav Injection", form: "injection", label: "Injection", contains: ["Co-amoxiclav Injection BP 1.2 gm"], size: "1.2 gm", note: "For IV use" },
    ],
    indications: {
      title: "Indicated for",
      items: [
        "Severe infections of the ear, nose and throat, such as mastoiditis, peritonsillar infections, epiglottitis, and sinusitis with severe systemic signs and symptoms",
        "Acute exacerbations of chronic bronchitis (correctly diagnosed)",
        "Community-acquired pneumonia",
        "Cystitis",
        "Pyelonephritis",
        "Skin and soft tissue infections, especially cellulitis, animal bites, severe tooth abscess with spreading cellulitis",
        "Bone and joint infections, including osteomyelitis",
        "Intra-abdominal infections",
        "Female genital infections",
      ],
      more: {
        lead: "Prophylaxis against infections associated with major surgical procedures in adults, such as those involving the",
        items: ["Digestive tract", "Pelvic cavity", "Head and neck", "Bile duct"],
      },
    },
    dosage: [
      {
        title: "Tablets",
        rows: [
          { who: "Adults and children, 40 kg and above", dose: "1 tablet", when: "twice a day" },
          { who: "Children under 40 kg", dose: "Not recommended" },
          { who: "Elderly", dose: "No dosage adjustment is considered necessary" },
        ],
      },
      {
        title: "Suspension",
        rows: [{ who: "Children under 40 kg", dose: "40 mg / 5 mg per kg per day to 80 mg / 10 mg per kg per day", when: "in three doses, depending on the severity of the infection" }],
        notes: [
          "Do not exceed 3000 mg / 375 mg per day. Vericlav for infants is for oral administration.",
          "Take the medicine at the start of a meal, to minimize the risk of gastrointestinal intolerance and improve the absorption of amoxicillin / clavulanic acid.",
        ],
      },
      {
        title: "Injection",
        rows: [
          { who: "Adults and children, 40 kg and above", dose: "1000 mg / 200 mg", when: "every 8 hours" },
          { who: "Children under 40 kg, aged 3 months and over", dose: "25 mg / 5 mg per kg", when: "every 8 hours" },
          { who: "Children under 3 months, or weighing less than 4 kg", dose: "25 mg / 5 mg per kg", when: "every 12 hours" },
          { who: "Elderly", dose: "No dose adjustment is considered necessary" },
        ],
      },
    ],
    photos: { wide: "vericlav", wideAlt: "A man coughing with his hand on his chest" },
  },
  {
    slug: "pharsunate-injection",
    name: "Pharsunate",
    segment: ["antimalarial"],
    drugClass: "Antimalarial",
    need: "Multi-resistant malaria",
    tagline: "Eradicate malaria quickly and effectively",
    contains: "Artesunate Injection 120 mg",
    packs: [{ art: "pharsunate", name: "Pharsunate", form: "injection", label: "Injection", contains: ["Artesunate Injection 120 mg"], size: "Kit for IV / IM injection", note: "With sodium bicarbonate and sodium chloride" }],
    action: {
      title: "Mechanism of action",
      items: [
        { text: "Artesunate is a hemisuccinate derivative of dihydroartemisinin, which is itself formed by the reduction of artemisinin. The mechanism of action of artemisinins probably involves the cleavage of the internal endoperoxide bridge by reaction with haem inside the infected erythrocyte, thus generating free radicals which alkylate the vital proteins of the parasite." },
        { text: "It has also been reported that artemisinins inhibit an essential parasite calcium adenosine triphosphatase." },
      ],
    },
    indications: {
      title: "Indicated for",
      lead: "Effective in malaria caused by Plasmodium vivax and Plasmodium falciparum",
      items: ["Plasmodium falciparum malaria", "Severe malaria", "Multidrug-resistant malaria", "Cerebral malaria"],
    },
    dosage: [{ title: "Injection", composition: "Artesunate Injection 120 mg, by IM / IV", rows: [{ who: "By body weight", dose: "2.4 mg / kg", when: "repeated at 12 h and 24 h, or as prescribed by the doctor" }] }],
    photos: { wide: "pharsunate1", wideAlt: "A health worker takes a drop of blood from a child’s finger for a malaria test" },
  },
  {
    slug: "paradik-forte-and-paradik",
    name: "Paradik",
    segment: ["non-steroidal"],
    drugClass: "Non-steroidal anti-inflammatory, analgesic and antipyretic",
    need: "Pain and inflammation",
    tagline: "Perfect combination for pain relief, inflammation and edema",
    contains: "Paradik and Paradik Forte Tablets",
    packs: [
      { art: "paradik-forte", name: "Paradik Forte", form: "tablets", label: "Tablets", contains: ["Diclofenac Sodium 50 mg", "Paracetamol 500 mg", "Serratiopeptidase 15 mg"], size: "1 × 10 tablets" },
      { art: "paradik", name: "Paradik", form: "tablets", label: "Tablets", contains: ["Diclofenac Sodium 50 mg", "Paracetamol 500 mg"], size: "1 × 10 tablets" },
    ],
    action: {
      title: "Mechanism of action",
      items: [
        { name: "Diclofenac sodium", text: "A non-steroidal agent with marked analgesic and anti-inflammatory properties. It is an inhibitor of prostaglandin synthetase (cyclo-oxygenase). Diclofenac sodium in vitro does not suppress proteoglycan biosynthesis in cartilage at concentrations equivalent to the concentrations reached in human beings." },
        { name: "Paracetamol", text: "An aniline derivative with analgesic and antipyretic actions similar to those of aspirin, but with no demonstrable anti-inflammatory activity. It is less irritant to the stomach than aspirin, does not affect thrombocyte aggregation or bleeding time, and is generally well tolerated by patients hypersensitive to acetylsalicylic acid. It produces analgesia by raising the pain threshold; its antipyretic effect is attributed to its ability to inhibit COX in the brain." },
        { name: "Serratiopeptidase", text: "Binds to alpha-2-macroglobulin in the blood in the ratio of 1:1, which helps to mask its antigenicity but retain its enzymatic activity. By hydrolyzing bradykinin, histamine and serotonin, it indirectly reduces dilatation of blood capillaries and controls permeability. It blocks plasmin inhibitors, helps clearance of exudates, reduces swelling and improves microcirculation." },
      ],
    },
    indications: {
      title: "Indicated for",
      items: [
        "Pain",
        "Fever",
        "Low back pain",
        "Osteoarthritis",
        "Rheumatoid arthritis",
        "Ankylosing spondylitis",
        "Gout",
        "Bursitis",
        "Tenosynovitis",
        "Periarthritis (frozen shoulder), tendonitis",
        "Sprains and dislocations",
        "Acute musculoskeletal disorders",
        "Painful post-operative conditions",
        "Pain following dental surgery",
        "Painful inflammatory conditions in gynecology, and fever",
      ],
    },
    dosage: [
      {
        title: "Paradik and Paradik Forte tablets",
        rows: [{ who: "Maximum recommended dose", dose: "2 tablets a day", when: "one in the morning and one in the evening, or as prescribed by the doctor" }],
      },
    ],
    photos: { wide: "paradik2", wideAlt: "A physiotherapist fits a knee support" },
  },
  {
    slug: "coolex-syrup",
    name: "Coolex",
    segment: ["antacids-flatulent"],
    drugClass: "Antacid and antiflatulent herbal syrup",
    need: "Acidity and flatulence",
    tagline: "Protect the stomach from excessive exposure to acid",
    contains: "Antacid and Antiflatulent Herbal Syrup",
    packs: [{ art: "coolex", name: "Coolex Syrup", form: "liquid", label: "Syrup", contains: ["Antacid and Antiflatulent Herbal Syrup"], size: "120 ml" }],
    action: {
      title: "Mode of action",
      items: [
        { text: "Coolex Syrup improves the structural and physiological health of the stomach, the duodenum and the food pipe (esophagus), and supports the proper digestion of food in the stomach and duodenum." },
        { text: "Coolex Syrup maintains the normal optimal level of acid in the stomach and prevents acid reflux, in which stomach acid is regurgitated into the food pipe, causing an unpleasant feeling of acid in the mouth and upper nose." },
      ],
    },
    indications: { title: "Indicated for", items: ["Indigestion", "Stomach pains", "Dyspepsia", "Flatulence"] },
    dosage: [{ title: "Syrup", rows: [{ who: "20 minutes to 1 hour after meals", dose: "5–10 ml", when: "and at bedtime, or as needed" }] }],
    photos: { wide: "coolex", wideAlt: "A woman holding her stomach" },
  },
];

export const productBySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const productsIn = (id: SegmentId) => PRODUCTS.filter((p) => p.segment.includes(id));

/** Dosage forms as a buyer would look for them, in the order of the range. */
export const FORM_LABELS: Partial<Record<FormId, string>> = { tablets: "Tablets", liquid: "Syrup", drysyrup: "Oral suspension", injection: "Injection", lozenges: "Lozenges", nasal: "Nasal spray" };
export const formsOf = (p: Product) => [...new Set(p.packs.map((x) => x.form))];
export const formNames = (p: Product) => formsOf(p).map((f) => FORM_LABELS[f]!);
export const PACK_COUNT = PRODUCTS.reduce((n, p) => n + p.packs.length, 0);
