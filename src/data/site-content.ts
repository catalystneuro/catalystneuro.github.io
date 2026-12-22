// Content that lived hardcoded in the old site's components, externalized here.

export const HERO = {
  // PRODUCT.md names this the leading claim, the one line for a hero.
  titleTop: "Research software engineers",
  titleAccent: "for neuroscience",
  body: "We convert lab data to NWB and publish it on the DANDI Archive, so your data meets funder sharing requirements and other researchers can reuse it.",
  primary: { label: "Book a free consultation", href: "/consultation/" },
  secondary: { label: "See conversion work", href: "/nwb-conversions/" },
  pipeline: [
    { step: "01", title: "Standardize", copy: "Convert complex lab formats to NWB" },
    { step: "02", title: "Validate", copy: "Build tested, documented data pipelines" },
    { step: "03", title: "Publish", copy: "Prepare datasets for DANDI and reuse" },
  ],
};

// STATS are derived from the content collections at build time (see
// src/pages/index.astro). Only the labels live here.
export const STAT_LABELS = {
  labs: "Research labs supported",
  onDandi: "Labs with public data on DANDI",
  institutions: "Partner institutions",
};

export const WHY = {
  eyebrow: "Approach",
  title: "Scientists who write production software",
  body: "Our engineers trained as neuroscientists. Every pipeline we write is public, tested, and documented, so the lab can run it without us.",
  proofTitle: "Recently published on DANDI",
  cards: [
    {
      title: "Domain experts",
      copy: "Our engineers have published research and understand the nuances of neurophysiology data.",
    },
    {
      title: "100% open source",
      copy: "No vendor lock-in. Every tool we build is open source and belongs to the community.",
    },
    {
      title: "Production quality",
      copy: "Professional testing, documentation, and long-term maintainability. Not just research prototypes.",
    },
  ],
};

// A feature is a plain line, or a line that opens with a link to the tool it names.
type Feature = string | { link: { label: string; href: string }; text: string };

export const SERVICES = {
  eyebrow: "Capabilities",
  title: "Our services",
  body: "CatalystNeuro has worked successfully with diverse scientific research groups in a variety of capacities. All work we do is open source, so our team can fit seamlessly with research groups without worry of expensive licensing fees or vendor lock-in.",
  items: [
    {
      title: "Open data management",
      copy: "Convert your data to Neurodata Without Borders (NWB) and publish on the DANDI Archive.",
      link: { label: "View our work", href: "/nwb-conversions/" },
      features: [
        "Open-source conversion pipeline",
        "Compliance with government and foundation funders",
        "Includes notebooks demonstrating data use",
        // {labs} is filled in from the conversions collection in index.astro, so
        // this line cannot drift from the stat band above it.
        "Conversion pipelines built for {labs} labs",
      ] as Feature[],
    },
    {
      title: "Software engineering",
      copy: "Integrate existing analysis, visualization, and data management tools with open data via NWB and DANDI.",
      link: { label: "View our work", href: "/analysis-software/" },
      features: [
        "Professionalize software through packaging, testing, and documentation",
        "Create reproducible workflows for data processing and analysis",
      ] as Feature[],
    },
    {
      title: "AI in neuroscience",
      copy: "Apply language models and machine learning to neurophysiology data, built on the same open standards.",
      link: { label: "Learn more", href: "/ai-in-neuroscience/" },
      features: [
        {
          link: { label: "nwb-convert", href: "/blog/nwb-convert-skill/" },
          text: ", a Claude Code skill that leads a lab through an NWB conversion",
        },
        {
          link: { label: "Encore Science", href: "https://encorescience.org/" },
          text: ", a public registry where agents try to reproduce published findings from open data",
        },
        "Data curation for building neural foundation models",
        "Training in agentic code generation",
      ] as Feature[],
    },
  ],
  capabilities: ["Cloud integration", "Team training", "Data analytics", "Open source"],
};

// Single-colour versions built by scripts/mono-logos.mjs. `height` is the
// display height in px, set per logo so that marks with very different aspect
// ratios carry roughly the same visual weight in the row.
export const PARTNERS = {
  title: "Backed and trusted by",
  logos: [
    { name: "National Institutes of Health", src: "/images/sponsors/mono/nih.png", height: 68 },
    { name: "Allen Institute", src: "/images/sponsors/mono/allen.png", height: 52 },
    { name: "The Kavli Foundation", src: "/images/sponsors/mono/kavli.png", height: 56 },
    { name: "The Michael J. Fox Foundation", src: "/images/sponsors/mono/mjff.png", height: 64 },
    { name: "Simons Foundation", src: "/images/sponsors/mono/simons.png", height: 44 },
  ],
};

// Some wordmarks are set small within their own artwork, so they read as
// undersized next to the others at a shared cap height. The value multiplies
// the grid's base 42px cap.
const LOGO_SCALE: Record<string, number> = {
  "Mount Sinai": 1.3,
  "Allen Institute": 1.3,
  "Karolinska Institutet": 1.3,
  "Salk Institute": 1.3,
  "Baylor College of Medicine": 1.3,
  "UC Davis": 1.5,
  "McGill": 1.5,
};

export const INSTITUTIONS = [
  ["Stanford", "stanford_logo.png"],
  ["Harvard", "harvard_logo.png"],
  ["MIT", "mit_logo.png"],
  ["Princeton", "princeton_logo.png"],
  ["Yale", "yale_logo.png"],
  ["Columbia", "columbia_logo.png"],
  ["NYU", "nyu_logo.png"],
  ["Berkeley", "berkeley_logo.png"],
  ["Northwestern", "northwestern_logo.png"],
  ["UCSF", "ucsf_logo.png"],
  ["Johns Hopkins", "jhu_logo.png"],
  ["Salk Institute", "salk_logo.png"],
  ["University of Washington", "washington_logo.png"],
  ["University of Pennsylvania", "upenn_logo.png"],
  ["UT Austin", "utaustin_logo.png"],
  ["Emory", "emory_logo.png"],
  ["Mount Sinai", "mountsinai_logo.png"],
  ["Cornell", "cornell_logo.png"],
  ["University of Pittsburgh", "pitt_logo.png"],
  ["Karolinska Institutet", "karolinska_logo.png"],
  ["Baylor College of Medicine", "bcm_logo.png"],
  ["UC Davis", "ucdavis_logo.png"],
  ["McGill", "mcgill_logo.jpeg"],
  ["University of Stirling", "stirling_logo.png"],
  ["Case Western Reserve", "cwru_logo.png"],
  ["Vanderbilt", "vanderbilt_logo.png"],
  ["University of Edinburgh", "edinburgh_logo.png"],
  ["Boston University", "bu_logo.png"],
  ["Janelia Research Campus", "janelia_logo.png"],
  ["Brandeis", "brandeis_logo.png"],
  ["UC Santa Barbara", "ucsb_logo.png"],
  ["UC San Diego", "ucsd_logo.png"],
  ["Allen Institute", "allen_logo.png"],
].map(([name, file]) => ({
  name,
  src: `/images/institutions/${file}`,
  scale: LOGO_SCALE[name],
}));

// Articles by the team in outside publications. Shown as a list under the
// latest posts on the home page.
export const FEATURED = {
  title: "Elsewhere",
  articles: [
    {
      title: "Neuroscience's open data revolution is just getting started",
      publication: "The Transmitter",
      author: "Benjamin Dichter",
      description: "How open data standards are transforming neuroscience research.",
      url: "https://www.thetransmitter.org/open-neuroscience-and-data-sharing/neurosciences-open-data-revolution-is-just-getting-started/",
    },
    {
      title: "Should neuroscientists vibe code?",
      publication: "The Transmitter",
      author: "Benjamin Dichter",
      description: "Exploring the role of AI in scientific programming.",
      url: "https://www.thetransmitter.org/craft-and-careers/should-neuroscientists-vibe-code/",
    },
  ],
};

export const TESTIMONIALS = [
  {
    quote:
      "Working with the team at CatalystNeuro was a terrific, highly productive experience. They revamped a bespoke volumetric imaging pipeline we had developed, integrated it with our behavioral data, and made it all compatible with NWB. My lab has already used their CatalystNeuro pipeline in publication, and will undoubtedly find their NWB toolkit of great use in the future.",
    name: "Dr. Thomas Clandinin",
    title: "Professor",
    institution: "Stanford University",
    // The work the quote is about, so a reader can check it.
    conversion: "/nwb-conversions/thomas-clandinin/",
    dandi: "https://dandiarchive.org/dandiset/000727",
  },
];

export interface Publication {
  title: string;
  authors: string;
  journal: string;
  year: number;
  doi?: string;
  url: string;
  abstract: string;
}

export const PUBLICATIONS: Publication[] = [
  {
    title: "NeuroConv: Streamlining Neurophysiology Data Conversion to the NWB Standard",
    authors: "Mayorquin H, Baker C, Adkisson-Floro P, Weigl S, Trappani A, Tauffer L, Rübel O, Dichter B",
    journal: "SciPy Proceedings",
    year: 2025,
    doi: "10.25080/cehj4257",
    url: "https://proceedings.scipy.org/articles/cehj4257",
    abstract:
      "Modern neurophysiology generates increasingly complex, multimodal datasets that require standardized formats for effective sharing and reuse. We present NeuroConv, an open-source Python library that automates the conversion of neurophysiology data from 47 distinct formats into NWB through a unified, modular architecture.",
  },
  {
    title: "Facilitating analysis of open neurophysiology data on the DANDI Archive using large language model tools",
    authors: "Magland JF, Ly R, Rübel O, Dichter B",
    journal: "Scientific Data",
    year: 2025,
    doi: "10.1038/s41597-025-06285-x",
    url: "https://www.nature.com/articles/s41597-025-06285-x",
    abstract:
      "We introduce an AI-powered, agentic chat assistant and a notebook generation pipeline for exploring DANDI datasets. The system leverages large language models (LLMs) to guide users through data access, visualization, and preliminary analysis of NWB neurophysiology data.",
  },
  {
    title: "Neurosift: DANDI exploration and NWB visualization in the browser",
    authors: "Magland J, Soules J, Li AE, Dichter B",
    journal: "Journal of Open Source Software",
    year: 2024,
    doi: "10.21105/joss.06590",
    url: "https://joss.theoj.org/papers/10.21105/joss.06590",
    abstract:
      "Neurosift is a browser-based tool for exploring the DANDI Archive and visualizing NWB (Neurodata Without Borders) neurophysiology files. It provides interactive visualizations for various data modalities including electrophysiology, calcium imaging, and behavioral data.",
  },
  {
    title: "The Neurodata Without Borders ecosystem for neurophysiological data science",
    authors: "Rübel O, Tritt A, Ly R, Dichter BK, Ghosh S, Niu L, Baker P, Soltesz I, Ng L, Svoboda K, Frank L, Bouchard KE",
    journal: "eLife",
    year: 2022,
    doi: "10.7554/eLife.78362",
    url: "https://elifesciences.org/articles/78362",
    abstract:
      "The neurophysiology of cells and tissues are monitored electrophysiologically and optically in diverse experiments and species. Understanding the brain requires integration of data across this diversity, requiring data to be findable, accessible, interoperable, and reusable (FAIR). We describe design and implementation principles for a language for neurophysiology data through open-source software (Neurodata Without Borders, NWB).",
  },
];

// Facet vocabularies for the NWB Conversions filters.
export const METHODS = [
  "electrophysiology",
  "patch clamp",
  "calcium imaging",
  "two-photon microscopy",
  "behavioral tracking",
  "brain-computer interface",
  "fiber photometry",
  "pose estimation",
  "video",
  "optogenetics",
];

export const RESEARCH_AREAS = [
  "visual processing",
  "motor control",
  "social behavior",
  "spatial navigation",
  "Parkinson's disease",
  "autism",
  "decision-making",
  "working memory",
  "sleep",
];

// Reconcile funded-project titles with conversion `funded_project` values,
// for the few projects whose conversions reference a different name.
export const FUNDED_PROJECT_ALIASES: Record<string, string> = {
  "NYU Librarians NWB Adoption": "NYU Librarians",
  "Ripple U19 NWB Adoption": "Ripple U19",
  "ASAP NWB Adoption": "Aligning Science Across Parkinson's",
};
