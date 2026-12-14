export const releaseStats = {
  downloads: 393646,
};

export const releaseGroups = [
  {
    title: "Biomedical encoders",
    kind: "models",
    downloads: 183316,
    description: "French biomedical encoder models",
    primary: [
      { id: "almanach/camembert-bio-base", downloads: 170925, tag: "French biomedical encoder" },
      { id: "almanach/ModernCamemBERT-bio-base", downloads: 2067, tag: "French CLM-detour encoder" },
      { id: "almanach/ModernBERT-bio-base", downloads: 1094, tag: "English CLM-detour encoder" },
      { id: "almanach/camembert-bio-gliner-v0.1", downloads: 5924, tag: "open biomedical NER" },
    ],
    variantsLabel: "large variants",
    variants: [
      { id: "almanach/ModernCamemBERT-bio-large", downloads: 1294, tag: "large" },
      { id: "almanach/ModernBERT-bio-large", downloads: 2012, tag: "large" },
    ],
  },
  {
    title: "CamemBERT 2.0 / ModernCamemBERT",
    kind: "model collection",
    downloads: 186954,
    description: "French encoder models",
    collection: { label: "collection", href: "https://huggingface.co/collections/almanach/moderncamembert-67f7e6d85ede5f7cfc1ce012" },
    primary: [
      { id: "almanach/camembertav2-base", downloads: 84909, tag: "DeBERTaV3 encoder" },
      { id: "almanach/moderncamembert-base", downloads: 19602, tag: "ModernBERT encoder" },
      { id: "almanach/camembertv2-base", downloads: 82443, tag: "RoBERTa encoder" },
    ],
  },
  {
    title: "Biomed-Enriched",
    kind: "dataset + classifier",
    downloads: 14696,
    description:
      "Biomedical dataset enriched with LLM annotations, plus the classifier used to scale annotations to PMC-OA.",
    primary: [
      { id: "almanach/Biomed-Enriched", downloads: 14230, tag: "dataset", type: "dataset" },
      { id: "almanach/Biomed-Enriched-classifier", downloads: 466, tag: "annotation classifier" },
    ],
    collection: {
      label: "biomedical collection",
      href: "https://huggingface.co/collections/almanach/biomedical-datasets-and-models-67e167733f25e38ad992a31e",
    },
  },
  {
    title: "Gaperon",
    kind: "model collection",
    downloads: 8680,
    description: "French-English generative model suite.",
    collection: { label: "collection", href: "https://huggingface.co/collections/almanach/gaperon-67ffbd9a32f94f9fa49e18fd" },
    primary: [
      { id: "almanach/Gaperon-1125-8B", downloads: 2185, tag: "main 8B model" },
      { id: "almanach/Gaperon-1125-1B", downloads: 2982, tag: "1B model" },
      { id: "almanach/Gaperon-1125-24B", downloads: 1768, tag: "24B model" },
      { id: "almanach/gaperon-quality-classifier", downloads: 305, tag: "quality classifier" },
    ],
    variantsLabel: "SFT variants",
    variants: [
      { id: "almanach/Gaperon-1125-1B-SFT", downloads: 1031, tag: "SFT" },
      { id: "almanach/Gaperon-1125-8B-SFT", downloads: 368, tag: "SFT" },
      { id: "almanach/Gaperon-1125-24B-SFT", downloads: 41, tag: "SFT" },
    ],
  },
];
