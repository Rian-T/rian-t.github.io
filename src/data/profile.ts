// Public name is "Rian Touchent-Saad"; papers are signed "Rian Touchent".
export const profile = {
  name: "Rian Touchent-Saad",
  alternateName: "Rian Touchent",
  role: "AI Researcher",
  affiliation: "Inria Paris",
  taglines: [
    "Multilingual pretraining data & LLM evaluation",
    "Data quality for LLM training up to 24B",
    "AI safety",
  ],
  bio:
    "PhD in AI (Inria Paris, ALMAnaCH). I worked on pretraining data quality for Gaperon, an English-French LLM suite up to 24B, built LLM-curated pretraining data (Biomed-Enriched) and the CamemBERT-bio models, and study how LLM safety behavior changes across languages. Papers are signed Rian Touchent.",
  stats: {
    citations: 111,
    hIndex: 5,
    downloads: "190k+",
  },
  links: [
    { label: "GitHub", href: "https://github.com/Rian-T" },
    { label: "Hugging Face", href: "https://huggingface.co/rntc" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/rian-t/" },
    { label: "Email", href: "#", isEmail: true },
    { label: "CV", href: "/resume.pdf" },
  ],
};

export const profileFr = {
  ...profile,
  role: "Chercheur en IA",
  taglines: [
    "Données de pré-entraînement multilingues & évaluation des LLM",
    "Qualité des données pour l'entraînement de LLM jusqu'à 24B",
    "Sécurité de l'IA",
  ],
  bio:
    "Docteur en IA (Inria Paris, ALMAnaCH). J'ai travaillé sur la qualité des données de pré-entraînement de Gaperon, une suite de LLM anglais-français jusqu'à 24B, construit des données de pré-entraînement annotées par LLM (Biomed-Enriched) et les modèles CamemBERT-bio, et j'étudie comment le comportement de sécurité des LLM change selon la langue. Mes articles sont signés Rian Touchent.",
};

// Profiles that describe the same person, for search engines (schema.org sameAs).
export const sameAs = [
  "https://scholar.google.com/citations?user=f5hnXrcAAAAJ",
  "https://orcid.org/0009-0007-4327-2275",
  "https://github.com/Rian-T",
  "https://huggingface.co/rntc",
  "https://www.linkedin.com/in/rian-t/",
  "https://dblp.org/pid/350/3932.html",
  "https://aclanthology.org/people/rian-touchent/",
];
