import React, { useEffect, useState } from "react";

/* ------------------------------------------------------------------ */
/* Contenu - à mettre à jour ici                                        */
/* ------------------------------------------------------------------ */

const profile = {
  name: "Xavier ONDO ESSONO",
  role: "AI Engineer",
  focus: "LLM · RAG · Agents IA · Machine Learning",
  location: "Noisy-le-Grand (93)",
  email: "ondoessonoxavier@gmail.com",
  phone: "+33 7 45 01 11 70",
  phoneHref: "tel:+33745011170",
  linkedin: "https://www.linkedin.com/in/xavier-ondo",
  github: "https://github.com/ondoxavier",
  cv: "/data/CV_ONDO_ESSONO_Xavier_AI_Engineer.pdf",
  cvDataScientist: "/data/CV_ONDO_ESSONO_Xavier_Data_Scientist.pdf",
  photo: "/assets/profile-2026.webp",
};

const nav = [
  { id: "expertise", label: "Expertise" },
  { id: "experience", label: "Expérience" },
  { id: "projets", label: "Projets" },
  { id: "competences", label: "Compétences" },
  { id: "formation", label: "Formation" },
  { id: "recommandations", label: "Recommandations" },
];

const metrics = [
  { value: "÷10", label: "Temps de recherche avec le RAG déployé en entreprise (20 min → 2 min)" },
  { value: "1M+", label: "Produits couverts par l'automatisation Smart Pricing" },
  { value: "2 ans", label: "D'alternance AI Engineer - Data Scientist chez Alstom Transport" },
  { value: "Bac+5", label: "Master IA & Data - titre RNCP niveau 7" },
];

const expertise = [
  {
    icon: "spark",
    title: "IA générative & agents",
    text: "Systèmes RAG multimodaux, Graph RAG, agents IA (LangGraph), Text-to-SQL, Speech-to-Speech et orchestration de LLM intégrés aux outils métiers.",
  },
  {
    icon: "brain",
    title: "Machine & Deep Learning",
    text: "Modélisation supervisée, classification, séries temporelles, vision par ordinateur (UNet) et validation rigoureuse sans fuite de données.",
  },
  {
    icon: "flow",
    title: "Data Engineering & Document AI",
    text: "Pipelines ETL reproductibles, collecte via API, MarkLogic, PostgreSQL, parsing PDF et OCR pour structurer l'information.",
  },
  {
    icon: "rocket",
    title: "Déploiement & MLOps",
    text: "Mise en production dans Dataiku DSS, API FastAPI, Docker, Kubernetes, CI/CD GitHub Actions, MLflow et Azure, avec évaluation des modèles.",
  },
];

const experiences = [
  {
    role: "AI Engineer - Data Scientist (Alternance)",
    company: "Alstom Transport",
    location: "Saint-Ouen",
    period: "Sept. 2024 - Sept. 2026",
    summary:
      "Conception et mise en production de solutions IA et data pour les équipes métiers, dans un environnement industriel exigeant.",
    points: [
      {
        lead: "RAG multimodal & Text-to-SQL",
        text: "déployé dans Dataiku DSS (LLM, LangChain/LlamaIndex, base vectorielle, recherche sémantique) pour interroger PostgreSQL et SharePoint. Adopté par 8 utilisateurs, il ramène à 2 minutes une tâche qui prenait 20 minutes sur Excel.",
      },
      {
        lead: "Analyse intelligente de données métiers",
        text: "(ventes, achats, contrats, factures) en Python avec LLM : prompt engineering, orchestration des appels modèles et intégration aux workflows Dataiku pour appuyer les décisions.",
      },
      {
        lead: "Document AI",
        text: "parsing PDF (pdfplumber, OCR), modèles Hugging Face et expérimentation de fine-tuning pour transformer des documents non structurés en données exploitables.",
      },
      {
        lead: "E-catalogue",
        text: "outil Python transformant les catalogues PDF de pièces de rechange en e-catalogues cliquables reliés à StationOne, la plateforme e-commerce d'Alstom, livré sous forme d'application Streamlit bilingue.",
      },
      {
        lead: "Classification de pièces",
        text: "regroupement des références de pièces de train par familles (Doors, Brake…) à partir des descriptions, des prix et des codes UNSPSC, dans Dataiku DSS.",
      },
      {
        lead: "Smart Pricing & prévision",
        text: "automatisation des recommandations tarifaires sur plus d'1 million de produits et prévision des besoins en pièces détachées par séries temporelles (ARIMA, Prophet).",
      },
      {
        lead: "Pipelines ETL",
        text: "collecte via API, traitement et enrichissement de données MarkLogic, workflows reproductibles réduisant les traitements manuels et les erreurs.",
      },
    ],
    tags: ["Dataiku DSS", "LLM", "LangChain", "LlamaIndex", "PostgreSQL", "MarkLogic", "Streamlit", "Python"],
  },
  {
    role: "Data Scientist (Stage)",
    company: "Université Gustave Eiffel",
    location: "Champs-sur-Marne",
    period: "Juin 2023 - Sept. 2023",
    summary: "Application du Machine Learning à la prédiction des déformations de structures en béton.",
    points: [
      {
        lead: "Dataset de 52 000+ observations",
        text: "issues de sources SQL et CSV : nettoyage, transformation et feature engineering en Python et SQL.",
      },
      {
        lead: "−8 % d'erreur (RMSE)",
        text: "sur les modèles (régression, XGBoost) grâce à l'optimisation des hyperparamètres et à la sélection de variables.",
      },
      {
        lead: "Restitution",
        text: "tableaux de bord Power BI et Tableau pour visualiser les résultats et soutenir l'analyse.",
      },
    ],
    tags: ["Python", "SQL", "XGBoost", "Power BI", "Tableau"],
  },
];

const projects = [
  {
    name: "RAG multimodal & Text-to-SQL",
    context: "Projet industriel · Production",
    image: "/assets/projects/rag-multimodal.webp",
    summary:
      "Assistant qui interroge en langage naturel des bases PostgreSQL et des documents SharePoint, déployé dans Dataiku DSS.",
    result: "8 utilisateurs · 20 min → 2 min",
    repo: "https://github.com/ondoxavier/hybrid-rag-controlled-text-to-sql",
    tech: ["LLM", "LangChain", "LlamaIndex", "Vector DB", "Text-to-SQL"],
  },
  {
    name: "Moov Assist",
    context: "Projet personnel · 2026",
    cover: { label: "LangGraph · Speech-to-Speech", tone: "orange", art: "voice" },
    summary:
      "Assistant IA agentique, vocal et multilingue pour les services de Moov Africa Gabon : RAG hiérarchique avec contrôle des hallucinations, Speech-to-Speech temps réel sur web, application et téléphone, reconnaissance phonétique du fang et du punu.",
    result: "Validé auprès de 10 testeurs, dont des collaborateurs de Moov Money",
    demo: "https://moov-ass-ai.vercel.app/",
    tech: ["LangGraph", "RAG", "Gemini Live", "Whisper", "LiveKit SIP", "FastAPI", "Next.js"],
  },
  {
    name: "AgriPredict AI",
    context: "AI Clinic aivancity · 2026",
    cover: { label: "Sentinel · NDVI · Météo", tone: "green", art: "agri" },
    summary:
      "Prévision de la date de récolte du blé à la parcelle à partir de données publiques. Responsable du volet climat et télédétection (Sentinel-1/2, NASA POWER, SoilGrids).",
    result: "MAE ≈ 8 jours sur une année jamais vue",
    tech: ["Scikit-learn", "Random Forest", "Conformal prediction", "FastAPI", "React", "Docker"],
  },
  {
    name: "Radiologic Image Project",
    context: "Projet académique · 2025-2026",
    image: "/assets/projects/radiologic.webp",
    summary:
      "Diagnostic vétérinaire assisté par IA : segmentation anatomique UNet, calcul automatique du VHS et rapport généré par LLM.",
    result: "Pipeline complet + interface Streamlit avec export PDF",
    repo: "https://github.com/ondoxavier/Radiology_Image_Project",
    tech: ["PyTorch", "UNet", "Computer Vision", "Llama", "Streamlit"],
  },
  {
    name: "Smart Pricing",
    context: "Projet industriel · Production",
    image: "/assets/projects/smart-pricing.webp",
    summary:
      "Recommandations tarifaires automatisées à partir de données techniques et historiques, intégrées dans Dataiku.",
    result: "Plus d'1 million de produits couverts",
    tech: ["Python", "Dataiku", "Machine Learning", "MarkLogic"],
  },
  {
    name: "Family Graph RAG",
    context: "Projet personnel · 2025-2026",
    cover: { label: "Neo4j · Cypher · LLM", tone: "violet", art: "graph" },
    summary:
      "Assistant qui explore un arbre généalogique en langage naturel : relations modélisées en graphe (parents, conjoints, fratries, ascendants).",
    result: "Graph RAG sur Neo4j avec front Next.js",
    tech: ["Neo4j", "Cypher", "LangChain", "FastAPI", "Next.js", "Docker"],
  },
  {
    name: "Document AI",
    context: "Projet industriel · Production",
    image: "/assets/projects/document-ai.webp",
    summary:
      "Transformation de documents PDF non structurés en données exploitables : parsing, OCR et modèles Hugging Face.",
    result: "Données documentaires prêtes pour les équipes métiers",
    tech: ["pdfplumber", "OCR", "Hugging Face", "Fine-tuning"],
  },
  {
    name: "E-catalogue",
    context: "Projet industriel · Production",
    cover: { label: "PDF → e-catalogue cliquable", tone: "blue", art: "catalog" },
    summary:
      "Transformation des catalogues PDF de pièces de rechange en e-catalogues cliquables : chaque référence renvoie vers StationOne, la plateforme e-commerce d'Alstom.",
    result: "Application Streamlit bilingue utilisée par l'équipe métier pour les clients ferroviaires",
    tech: ["Python", "pdfplumber", "PyPDF2", "Excel COM", "Streamlit"],
  },
  {
    name: "Prévision des pièces détachées",
    context: "Projet industriel · Production",
    cover: { label: "ARIMA · Prophet", tone: "teal", art: "forecast" },
    summary:
      "Prévision des besoins en pièces détachées ferroviaires à partir de l'historique des consommations et des achats, pour dimensionner les commandes.",
    result: "Approvisionnement du site anticipé et maîtrisé",
    tech: ["Python", "Séries temporelles", "ARIMA", "Prophet", "Dataiku"],
  },
];

const openSource = [
  {
    name: "FinRL × LLM - agent de trading supervisé",
    text: "Agent d'apprentissage par renforcement (PPO) contrôlé par un LLM de raisonnement pour un trading plus sûr et explicable.",
    tags: ["Reinforcement Learning", "PPO", "LLM"],
    repo: "https://github.com/ondoxavier/finrl_llm_gated_trading_agent_AI_Finance_PROJECT",
  },
  {
    name: "Détection de défauts industriels",
    text: "Vision par ordinateur pour détecter des défauts sur composants : YOLOv5, SAM, OpenCV et interface Flask.",
    tags: ["YOLOv5", "SAM", "OpenCV", "Flask"],
    repo: "https://github.com/ondoxavier/industrial-defect-detection-yolov5",
  },
  {
    name: "Gouvernance de l'IA & AI Act",
    text: "Étude de conformité à l'AI Act européen et comparaison des réglementations IA entre juridictions.",
    tags: ["AI Act", "Gouvernance", "Conformité"],
    repo: "https://github.com/ondoxavier/AI_Governance_AI_agent_Project_PGE5",
  },
];

const skills = [
  {
    title: "IA générative & agents",
    items: ["LLM", "RAG", "Graph RAG", "Agents IA (LangGraph, Microsoft Foundry)", "Prompt engineering", "Fine-tuning", "Hugging Face", "LangChain", "LlamaIndex", "Bases vectorielles", "Recherche sémantique", "Text-to-SQL", "Speech-to-Speech (Whisper, Gemini Live)"],
  },
  {
    title: "Machine & Deep Learning",
    items: ["Scikit-learn", "XGBoost", "PyTorch", "TensorFlow", "UNet", "NLP", "Computer Vision", "OCR", "Séries temporelles"],
  },
  {
    title: "Développement",
    items: ["Python", "TypeScript", "SQL", "PySpark", "FastAPI", "API REST", "WebSocket", "Streamlit", "React", "Next.js"],
  },
  {
    title: "Données",
    items: ["PostgreSQL", "Neo4j", "Databricks", "Snowflake", "Dataiku DSS", "ETL/ELT"],
  },
  {
    title: "MLOps / LLMOps & cloud",
    items: ["Azure", "MLflow", "Docker", "Kubernetes", "CI/CD (GitHub Actions)", "Git", "GitLab", "Vercel", "Déploiement et évaluation de modèles"],
  },
];

const education = [
  {
    degree: "Master Intelligence Artificielle & Data (Bac+5)",
    detail: "Chef de projet en développement de solutions IA · Alternance · RNCP38584, niveau 7",
    school: "aivancity - Paris-Villejuif",
    period: "2024 - 2026",
  },
  {
    degree: "Licence Programme Grande École IA & Data",
    school: "aivancity - Paris-Cachan",
    period: "2022 - 2024",
  },
  {
    degree: "Licence professionnelle Génie informatique (développement web & applications)",
    school: "Institut de la Poste des TIC - Libreville, Gabon",
    period: "2019 - 2021",
  },
];

const certifications = [
  { name: "Dataiku - Core Designer, ML Practitioner, Advanced Designer, Developer, MLOps Practitioner, GenAI Practitioner", status: "Obtenues" },
  { name: "AI Product Engineering: From Concept to Market - UC Berkeley", status: "2025" },
  { name: "Microsoft Certified: Azure AI App and Agent Developer Associate (AI-103)", status: "En préparation" },
  { name: "Microsoft Certified: MLOps Engineer Associate (AI-300)", status: "En préparation" },
  { name: "Databricks Certified Machine Learning Associate", status: "En préparation" },
];

const references = [
  {
    institution: "Alstom Services",
    name: "M. CHI Si-An",
    role: "Customer Services & Digitalization Director",
    quote:
      "Xavier occupait alors le poste d'apprenti Data Scientist, et ses compétences ainsi que son professionnalisme ont toujours été exemplaires.",
    context: "Deux ans de collaboration chez StationOne (filiale d'Alstom) puis Alstom : pricing, parsing documentaire, intégration API et RAG.",
    file: "/data/Lettre_de_recommandation_ALSTOM.pdf",
  },
  {
    institution: "Université Gustave Eiffel",
    name: "Jean-Michel Torrenti",
    role: "Chercheur, département Matériaux et Structures · Professeur ENPC",
    quote:
      "Il a su se mettre à l'écoute de notre problématique, la comprendre, traiter les données et interpréter les résultats.",
    context: "Stage de 3 mois en 2023 sur l'application de l'IA à la déformation différée des bétons.",
    file: "/data/lettre_de_recommandation_UGE.pdf",
  },
];

const ogooue = {
  name: "Ogooué AI",
  baseline: "Cabinet IA & Data - Libreville · Paris",
  text: "Co-fondateur d'Ogooué AI, qui accompagne des organisations africaines dans des projets IA utiles et gouvernés : RAG, automatisation, analytics et formation.",
  email: "contact@ogooueia.com",
};

/* ------------------------------------------------------------------ */
/* Icônes                                                               */
/* ------------------------------------------------------------------ */

const paths = {
  download: <path d="M12 3v12m0 0-4.5-4.5M12 15l4.5-4.5M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </>
  ),
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  pin: (
    <>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  arrow: <path d="M7 17 17 7M8 7h9v9" />,
  file: (
    <>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5M9 13h6M9 17h4" />
    </>
  ),
  spark: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.8 2.8M14.9 14.9l2.8 2.8M6.3 17.7l2.8-2.8M14.9 9.1l2.8-2.8" />,
  brain: (
    <>
      <circle cx="12" cy="12" r="3" />
      <circle cx="5" cy="6" r="2" />
      <circle cx="19" cy="6" r="2" />
      <circle cx="5" cy="18" r="2" />
      <circle cx="19" cy="18" r="2" />
      <path d="m6.6 7.4 3.2 2.9M17.4 7.4l-3.2 2.9M6.6 16.6l3.2-2.9M17.4 16.6l-3.2-2.9" />
    </>
  ),
  flow: (
    <>
      <ellipse cx="12" cy="5" rx="7" ry="2.5" />
      <path d="M5 5v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V5M5 11v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6" />
    </>
  ),
  rocket: (
    <>
      <path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2M9 15l-3-3c1.5-4 5-8.5 13-9-.5 8-5 11.5-9 13z" />
      <circle cx="14.5" cy="9.5" r="1.5" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
};

function Icon({ name, size = 18 }) {
  if (name === "linkedin") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zM9.5 9.75h3.8v1.5h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4z" />
      </svg>
    );
  }
  if (name === "github") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
      </svg>
    );
  }
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Composants                                                           */
/* ------------------------------------------------------------------ */

function CoverArt({ art }) {
  if (art === "agri") {
    // Courbe NDVI sur une saison, parcelles et date de récolte prédite
    const pts = [
      [60, 143],
      [120, 95],
      [190, 50],
      [250, 64],
      [330, 128],
    ];
    return (
      <svg className="cover-art" viewBox="0 0 400 250" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={24 + i * 60} y={172} width="52" height="40" rx="6" fill="rgba(255,255,255,0.08)" />
        ))}
        <path d="M24 150 C 90 148, 120 60, 190 50 S 300 90, 376 150 L376 160 L24 160 Z" fill="rgba(217,249,157,0.16)" />
        <path d="M24 150 C 90 148, 120 60, 190 50 S 300 90, 376 150" fill="none" stroke="#d9f99d" strokeWidth="3" />
        <line x1="300" y1="44" x2="300" y2="160" stroke="#fff" strokeDasharray="4 5" strokeOpacity="0.7" />
        <rect x="258" y="18" width="84" height="24" rx="12" fill="rgba(255,255,255,0.92)" />
        <text x="300" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="#166534">
          Récolte ±8 j
        </text>
        {pts.map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="4" fill="#fff" />
        ))}
      </svg>
    );
  }
  if (art === "graph") {
    const nodes = [
      [200, 40],
      [110, 100],
      [290, 100],
      [60, 165],
      [160, 165],
      [240, 165],
      [340, 165],
      [200, 215],
    ];
    const edges = [
      [0, 1],
      [0, 2],
      [1, 2],
      [1, 3],
      [1, 4],
      [2, 5],
      [2, 6],
      [4, 7],
      [5, 7],
    ];
    return (
      <svg className="cover-art" viewBox="0 0 400 250" aria-hidden="true">
        {edges.map(([a, b]) => (
          <line
            key={`${a}-${b}`}
            x1={nodes[a][0]}
            y1={nodes[a][1]}
            x2={nodes[b][0]}
            y2={nodes[b][1]}
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="2"
          />
        ))}
        {nodes.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i === 0 ? 14 : 10} fill={i === 0 ? "#f0abfc" : "rgba(255,255,255,0.9)"} />
        ))}
      </svg>
    );
  }
  if (art === "voice") {
    // Onde vocale + canaux (web, app, téléphone)
    const bars = [18, 34, 56, 80, 52, 96, 70, 40, 88, 60, 30, 74, 46, 24, 14];
    return (
      <svg className="cover-art" viewBox="0 0 400 250" aria-hidden="true">
        {bars.map((h, i) => (
          <rect
            key={i}
            x={74 + i * 17}
            y={110 - h / 2}
            width="9"
            height={h}
            rx="4.5"
            fill={i === 5 || i === 8 ? "#fde68a" : "rgba(255,255,255,0.85)"}
          />
        ))}
        {["Web", "App", "Tél."].map((c, i) => (
          <g key={c}>
            <rect x={92 + i * 76} y="178" width="64" height="24" rx="12" fill="rgba(255,255,255,0.16)" />
            <text x={124 + i * 76} y="194" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">
              {c}
            </text>
          </g>
        ))}
      </svg>
    );
  }
  if (art === "catalog") {
    // Page de catalogue PDF dont les lignes deviennent des liens
    return (
      <svg className="cover-art" viewBox="0 0 400 250" aria-hidden="true">
        <rect x="70" y="20" width="130" height="170" rx="8" fill="rgba(255,255,255,0.9)" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i}>
            <rect x="86" y={44 + i * 22} width="40" height="8" rx="4" fill="#93c5fd" />
            <rect x="134" y={44 + i * 22} width="50" height="8" rx="4" fill="#cbd5e1" />
          </g>
        ))}
        {[0, 2, 4].map((i) => (
          <path
            key={i}
            d={`M196 ${48 + i * 22} C 240 ${48 + i * 22}, 250 ${70 + i * 12}, 284 ${78 + i * 12}`}
            fill="none"
            stroke="#fff"
            strokeWidth="2"
            strokeDasharray="4 5"
            strokeOpacity="0.8"
          />
        ))}
        <rect x="284" y="62" width="70" height="88" rx="10" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.6)" />
        <path d="M304 96h30l-4 20h-22zM308 96l4-10h10l4 10" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" />
        <text x="319" y="138" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">
          StationOne
        </text>
      </svg>
    );
  }
  if (art === "forecast") {
    // Historique en barres + prévision avec intervalle
    const hist = [70, 92, 64, 104, 84, 116, 96];
    return (
      <svg className="cover-art" viewBox="0 0 400 250" aria-hidden="true">
        {hist.map((h, i) => (
          <rect key={i} x={36 + i * 34} y={190 - h} width="22" height={h} rx="4" fill="rgba(255,255,255,0.28)" />
        ))}
        <path d="M47 120 L81 98 L115 126 L149 86 L183 106 L217 74 L251 94" fill="none" stroke="#fff" strokeWidth="3" />
        <path d="M251 94 L290 60 L330 70 L366 40 L366 112 L330 128 L290 116 L251 94 Z" fill="rgba(153,246,228,0.22)" />
        <path d="M251 94 L290 88 L330 99 L366 76" fill="none" stroke="#99f6e4" strokeWidth="3" strokeDasharray="6 5" />
        <line x1="251" y1="30" x2="251" y2="190" stroke="#fff" strokeOpacity="0.5" strokeDasharray="3 5" />
      </svg>
    );
  }
  return null;
}

function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {children && <p className="section-lead">{children}</p>}
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = nav.map((n) => document.getElementById(n.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`topbar${scrolled ? " is-scrolled" : ""}`}>
      <div className="container topbar-inner">
        <a className="brand" href="#accueil" onClick={() => setOpen(false)}>
          <img className="brand-mark" src="/assets/logo-mark.webp" alt="" width="40" height="40" />
          <span className="brand-name">Xavier ONDO ESSONO</span>
        </a>
        <nav id="main-nav" className={`nav${open ? " is-open" : ""}`} aria-label="Navigation principale">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={active === item.id ? "is-active" : undefined}
              aria-current={active === item.id ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a className="button primary small nav-cta" href="#contact" onClick={() => setOpen(false)}>
            Me contacter
          </a>
        </nav>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} size={22} />
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="accueil" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="availability">
            <span className="pulse" aria-hidden="true" />
            Disponible immédiatement · CDI
          </p>
          <h1>
            {profile.name}
            <span className="hero-role">{profile.role}</span>
          </h1>
          <p className="hero-focus">{profile.focus}</p>
          <p className="hero-intro">
            AI Engineer diplômé d'un Master Bac+5 en IA & Data, avec deux ans d'alternance chez Alstom. Je conçois et
            déploie en production des solutions d'IA générative - RAG, Graph RAG, agents IA, Text-to-SQL, Document AI -
            ainsi que des modèles de Machine Learning adoptés par les équipes métiers.
          </p>
          <div className="hero-actions">
            <a className="button primary" href={profile.cv} download>
              <Icon name="download" /> Télécharger le CV
            </a>
            <a className="button secondary" href="#contact">
              <Icon name="mail" /> Me contacter
            </a>
            <div className="social">
              <a className="icon-button" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Icon name="linkedin" />
              </a>
              <a className="icon-button" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <Icon name="github" />
              </a>
            </div>
          </div>
          <p className="hero-alt-cv">
            Vous recrutez plutôt un Data Scientist ?{" "}
            <a className="text-link" href={profile.cvDataScientist} download>
              CV version Data Scientist
            </a>
          </p>
          <ul className="hero-facts">
            <li>
              <Icon name="pin" size={16} /> {profile.location} · Permis B, véhiculé
            </li>
            <li>
              <Icon name="check" size={16} /> Master IA & Data · RNCP niveau 7
            </li>
          </ul>
        </div>

        <div className="hero-visual">
          <div className="portrait">
            <img src={profile.photo} alt="Portrait de Xavier ONDO ESSONO" width="800" height="1000" fetchpriority="high" />
          </div>
          <div className="float-card float-card--top">
            <strong>RAG en production</strong>
            <span>Contexte industriel · 8 utilisateurs</span>
          </div>
          <div className="float-card float-card--bottom">
            <strong>÷10</strong>
            <span>temps de recherche métier</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Metrics() {
  return (
    <section className="metrics" aria-label="Chiffres clés">
      <div className="container metrics-grid">
        {metrics.map((m) => (
          <div className="metric" key={m.value}>
            <strong>{m.value}</strong>
            <span>{m.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Expertise() {
  return (
    <section id="expertise" className="section">
      <div className="container">
        <SectionHeading eyebrow="Expertise" title="Du besoin métier à la solution IA en production">
          Je couvre toute la chaîne : données, modèles, intégration et adoption par les utilisateurs.
        </SectionHeading>
        <div className="expertise-grid">
          {expertise.map((e) => (
            <article className="expertise-card" key={e.title}>
              <span className="expertise-icon">
                <Icon name={e.icon} size={22} />
              </span>
              <h3>{e.title}</h3>
              <p>{e.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section section--alt">
      <div className="container">
        <SectionHeading eyebrow="Expérience" title="Parcours professionnel" />
        <div className="timeline">
          {experiences.map((job) => (
            <article className="job" key={job.company}>
              <div className="job-meta">
                <span className="job-period">{job.period}</span>
                <span>{job.location}</span>
              </div>
              <div className="job-body">
                <h3>{job.role}</h3>
                <p className="job-company">{job.company}</p>
                <p className="job-summary">{job.summary}</p>
                <ul className="job-points">
                  {job.points.map((p) => (
                    <li key={p.lead}>
                      <strong>{p.lead}</strong> - {p.text}
                    </li>
                  ))}
                </ul>
                <div className="tags">
                  {job.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projets" className="section">
      <div className="container">
        <SectionHeading eyebrow="Projets" title="Réalisations sélectionnées">
          Projets en production en contexte industriel, projets académiques et personnels autour de l'IA générative, de la vision
          et du Machine Learning.
        </SectionHeading>
        <div className="project-grid">
          {projects.map((p) => (
            <article className="project-card" key={p.name}>
              <div className="project-media">
                {p.image ? (
                  <img src={p.image} alt={`Illustration du projet ${p.name}`} loading="lazy" width="1200" height="750" />
                ) : (
                  <div className={`project-cover project-cover--${p.cover.tone}`} aria-hidden="true">
                    <CoverArt art={p.cover.art} />
                    <span>{p.cover.label}</span>
                  </div>
                )}
                <span className="project-context">{p.context}</span>
              </div>
              <div className="project-body">
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
                <p className="project-result">
                  <Icon name="check" size={16} /> {p.result}
                </p>
                <div className="tags">
                  {p.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                {p.repo && (
                  <a className="text-link project-link" href={p.repo} target="_blank" rel="noreferrer">
                    <Icon name="github" size={16} /> Voir le code
                  </a>
                )}
                {p.demo && (
                  <a className="text-link project-link" href={p.demo} target="_blank" rel="noreferrer">
                    <Icon name="arrow" size={16} /> Voir le MVP en ligne
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="oss">
          <div className="oss-head">
            <h3>Autres projets sur GitHub</h3>
            <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">
              Tous les dépôts <Icon name="arrow" size={14} />
            </a>
          </div>
          <div className="oss-grid">
            {openSource.map((o) => (
              <a className="oss-card" key={o.name} href={o.repo} target="_blank" rel="noreferrer">
                <span className="oss-title">
                  <Icon name="github" size={16} /> {o.name}
                </span>
                <p>{o.text}</p>
                <span className="oss-tags">{o.tags.join(" · ")}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="competences" className="section section--alt">
      <div className="container">
        <SectionHeading eyebrow="Compétences" title="Stack technique" />
        <div className="skills-grid">
          {skills.map((g) => (
            <article className="skill-card" key={g.title}>
              <h3>{g.title}</h3>
              <div className="tags">
                {g.items.map((i) => (
                  <span key={i}>{i}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
        <p className="languages">
          <strong>Langues :</strong> Français (langue maternelle) · Anglais (B2)
        </p>
        <p className="languages">
          <strong>Savoir-être :</strong> rigueur, esprit critique, adaptabilité, vulgarisation auprès des équipes métiers,
          écoute des besoins utilisateurs, travail en équipe
        </p>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="formation" className="section">
      <div className="container edu-grid">
        <div>
          <SectionHeading eyebrow="Formation" title="Parcours académique" />
          <ol className="edu-list">
            {education.map((e) => (
              <li key={e.degree}>
                <span className="edu-period">{e.period}</span>
                <h3>{e.degree}</h3>
                {e.detail && <p className="edu-detail">{e.detail}</p>}
                <p>{e.school}</p>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <SectionHeading eyebrow="Certifications" title="Certifications" />
          <ul className="cert-list">
            {certifications.map((c) => (
              <li key={c.name}>
                <span>{c.name}</span>
                <em className={c.status === "En préparation" ? "pending" : ""}>{c.status}</em>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function References() {
  return (
    <section id="recommandations" className="section section--alt">
      <div className="container">
        <SectionHeading eyebrow="Recommandations" title="Ils ont travaillé avec moi">
          Deux lettres de recommandation, consultables en PDF.
        </SectionHeading>
        <div className="ref-grid">
          {references.map((r) => (
            <figure className="ref-card" key={r.institution}>
              <span className="ref-institution">{r.institution}</span>
              <blockquote>« {r.quote} »</blockquote>
              <p className="ref-context">{r.context}</p>
              <figcaption>
                <div>
                  <strong>{r.name}</strong>
                  <span>{r.role}</span>
                </div>
                <a className="text-link" href={r.file} target="_blank" rel="noreferrer">
                  <Icon name="file" size={16} /> Lire la lettre
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Venture() {
  return (
    <section className="section venture" aria-labelledby="ogooue-title">
      <div className="container venture-inner">
        <div className="venture-logo">
          <img src="/assets/ogooue-logo.webp" alt="Logo Ogooué Intelligence" width="160" height="155" loading="lazy" />
        </div>
        <div className="venture-copy">
          <p className="eyebrow">Entrepreneuriat</p>
          <h2 id="ogooue-title">{ogooue.name}</h2>
          <p className="venture-baseline">{ogooue.baseline}</p>
          <p>{ogooue.text}</p>
        </div>
        <a className="button secondary" href={`mailto:${ogooue.email}`}>
          <Icon name="mail" /> {ogooue.email}
        </a>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container contact-inner">
        <div>
          <p className="eyebrow eyebrow--light">Contact</p>
          <h2>Vous recrutez un AI Engineer ?</h2>
          <p className="contact-lead">
            Je recherche un CDI en AI Engineering / IA générative et je suis disponible immédiatement. Parlons de votre
            projet.
          </p>
          <div className="hero-actions">
            <a className="button light" href={`mailto:${profile.email}?subject=Opportunité AI Engineer`}>
              <Icon name="mail" /> M'écrire
            </a>
            <a className="button outline-light" href={profile.cv} download>
              <Icon name="download" /> CV AI Engineer
            </a>
            <a className="button outline-light" href={profile.cvDataScientist} download>
              <Icon name="download" /> CV Data Scientist
            </a>
          </div>
        </div>
        <ul className="contact-list">
          <li>
            <Icon name="mail" />
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </li>
          <li>
            <Icon name="phone" />
            <a href={profile.phoneHref}>{profile.phone}</a>
          </li>
          <li>
            <Icon name="linkedin" />
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              linkedin.com/in/xavier-ondo
            </a>
          </li>
          <li>
            <Icon name="github" />
            <a href={profile.github} target="_blank" rel="noreferrer">
              github.com/ondoxavier
            </a>
          </li>
          <li>
            <Icon name="pin" />
            <span>{profile.location} · Île-de-France</span>
          </li>
        </ul>
      </div>
    </section>
  );
}

const CONSENT_KEY = "cookie-consent";

function ConsentBanner() {
  // Rendu uniquement côté client (après hydratation) pour ne pas casser le HTML pré-généré.
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let stored = null;
    try {
      stored = localStorage.getItem(CONSENT_KEY);
    } catch {}
    if (!stored) setVisible(true);
    const reopen = () => setVisible(true);
    window.addEventListener("open-cookie-settings", reopen);
    return () => window.removeEventListener("open-cookie-settings", reopen);
  }, []);

  const choose = (value) => {
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch {}
    if (value === "granted") {
      window.loadAnalytics?.();
    } else {
      // Retrait du consentement : on supprime les cookies GA existants.
      document.cookie.split(";").forEach((c) => {
        const name = c.split("=")[0].trim();
        if (name.startsWith("_ga")) {
          const host = window.location.hostname.replace(/^www\./, "");
          document.cookie = `${name}=; Max-Age=0; path=/; domain=.${host}`;
          document.cookie = `${name}=; Max-Age=0; path=/`;
        }
      });
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="consent" role="dialog" aria-live="polite" aria-label="Préférences de cookies">
      <p>
        J'utilise Google Analytics pour mesurer l'audience de ce site de façon anonyme. Acceptez-vous ces cookies de
        mesure ?
      </p>
      <div className="consent-actions">
        <button type="button" className="button secondary small" onClick={() => choose("denied")}>
          Refuser
        </button>
        <button type="button" className="button primary small" onClick={() => choose("granted")}>
          Accepter
        </button>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Aller au contenu
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Metrics />
        <Expertise />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <References />
        <Venture />
        <Contact />
      </main>
      <footer className="footer">
        <div className="container footer-inner">
          <span suppressHydrationWarning>© {new Date().getFullYear()} {profile.name}</span>
          <button
            type="button"
            className="footer-link"
            onClick={() => window.dispatchEvent(new Event("open-cookie-settings"))}
          >
            Gérer les cookies
          </button>
          <a href="#accueil">
            Retour en haut <Icon name="arrow" size={14} />
          </a>
        </div>
      </footer>
      <ConsentBanner />
    </>
  );
}

