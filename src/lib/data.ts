import type { NavLink, SocialLink, ExperienceEntry, Project, SkillCategory } from "@/types";

export const siteConfig = {
  name: "Deepak Madabathula",
  role: "AI Systems Engineer & Full-Stack Builder",
  tagline: "I design production AI systems that stay reliable under real-world use.",
  url: "https://deepakmadabathula.com",
  email: "deepakmadabathula@gmail.com",
  description:
    "AI/ML Engineer building intelligent systems and shipping production software. MS Computer Engineering at NYU. Specializing in agentic AI, LLMs, RAG pipelines, and full-stack development.",
  ogTitle: "Deepak Madabathula | AI/ML Engineer",
  ogDescription:
    "AI/ML Engineer building intelligent systems and shipping production software.",
};

export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/mdeepak08",
    icon: "github",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/deepakmadabathula",
    icon: "linkedin",
  },
  {
    label: "Email",
    href: "mailto:deepakmadabathula@gmail.com",
    icon: "email",
  },
];

export const experience: ExperienceEntry[] = [
  {
    dateRange: "Aug 2025 – Jan 2026",
    role: "Software Engineer",
    company: "MyMem",
    location: "Remote",
    highlight:
      "Built a local-first voice memory system with resilient capture, consent-gated cloud sync, and citation-backed retrieval over personal history.",
    bullets: [
      "Architected the core mobile-to-cloud memory pipeline in Expo / React Native with on-device SQLite, Supabase Postgres + pgvector, and a privacy model that kept raw audio and transcripts local by default.",
      "Built a dual-lane recording system with real-time Deepgram streaming plus local WAV fallback, allowing the app to preserve full sessions even when live transcription dropped.",
      "Shipped the AI processing workflow for diarization, Golden Record summarization, embeddings, indexing, and sync orchestration across background workers and Supabase Edge Functions.",
      "Designed hybrid search and RAG flows using LLM query planning, pgvector semantic retrieval, full-text search, RRF fusion, reranking, and streaming answers with citations.",
      "Implemented consent-gated sync, queued processing jobs, Expo push notifications, and telemetry hooks to support reliable processing without weakening the app’s local-first privacy guarantees.",
    ],
    tech: ["Python", "React Native", "Supabase", "pgvector", "Deno", "SQLite"],
  },
];

export const projects: Project[] = [
  {
    id: "agentic-grocery",
    title: "Agentic Grocery Shopping Assistant",
    tagline: "Autonomous multi-step AI assistant with real-time streaming",
    summary:
      "A production-style shopping copilot that reasons across search, comparison, cart actions, and checkout while keeping the user informed with live streamed progress.",
    architecture:
      "FastAPI + LangGraph + OpenAI tool calling + SSE streaming + React + TypeScript + Docker + Kubernetes",
    impact:
      "Demonstrates full-stack agent orchestration, real-time UX feedback, and deployable infrastructure in one coherent system.",
    description: [
      "Built a full-stack agentic AI assistant that autonomously executes multi-step tool-calling workflows - from product search and price comparison to cart management and checkout.",
      "Designed a FastAPI backend with LLM function-calling and structured tool schemas, enabling the agent to reason across multiple API calls and maintain state between turns.",
      "Built a React/TypeScript frontend with SSE streaming for real-time token output, giving users instant feedback as the agent reasons through tasks.",
      "Containerized with Docker and deployed via Kubernetes with GitHub Actions CI/CD for zero-downtime updates.",
    ],
    status: "Coming Soon",
    tech: ["Python", "FastAPI", "LangGraph", "React", "TypeScript", "OpenAI API", "Docker", "Kubernetes", "GitHub Actions"],
    featured: true,
  },
  {
    id: "ocr-crnn-ctc",
    title: "OCR Text Recognition with CRNN + CTC",
    tagline: "Sequence-modeling pipeline for real-world scene text",
    summary:
      "An end-to-end scene text recognition system for natural images, built in PyTorch and improved through measured architecture and training iterations rather than one-off model changes.",
    architecture:
      "PyTorch + CRNN + CTC decoding + ResNet-style backbone + beam search + language-model reranking",
    impact:
      "Reached 82.2% word accuracy on IIIT-5K and 80.1% on SVT, with the ResNet backbone and TPS rectifier delivering the biggest gains on real-world text.",
    description: [
      "Built the full recognition stack from raw word image to decoded text using optional TPS spatial rectification, a CNN encoder, bidirectional LSTM sequence modeling, and CTC-based decoding.",
      "Ran a structured experiment ladder across baseline CRNN, augmentations, mixed synthetic/real training, affine STN, TPS rectification, and a ResNet backbone, measuring each change on IIIT-5K and SVT.",
      "Improved performance from 49.8% to 82.2% on IIIT-5K and from 51.0% to 80.1% on SVT, with the ResNet backbone delivering the single largest jump and TPS improving robustness on curved and angled text.",
      "Built a reproducible training pipeline with YAML-based config inheritance, deterministic seeding, checkpoint management, TensorBoard logging, mixed precision, and CSV-based dataset handling for MJSynth, IIIT-5K, and SVT.",
    ],
    links: {
      github: "https://github.com/mdeepak08/crnn-ctc-ocr-pytorch",
    },
    tech: ["PyTorch", "Python", "CRNN", "CTC Decoding", "ResNet"],
    featured: true,
  },
  {
    id: "nanogpt-vision",
    title: "Vision Transformer on MNIST + FashionMNIST",
    tagline: "From-scratch ViT adapted from nanoGPT for mixed-domain image classification",
    summary:
      "A from-scratch Vision Transformer built in PyTorch by repurposing nanoGPT-style transformer infrastructure for a 20-class classification task spanning handwritten digits and fashion items.",
    architecture:
      "PyTorch + ViT patch embeddings + bidirectional self-attention + AdamW + cosine annealing + Google Colab A100",
    impact:
      "Reached 94.37% overall accuracy on a custom 20-class benchmark, improving the baseline by 2.17 points while hitting 98.79% on MNIST and 89.95% on FashionMNIST.",
    description: [
      "Built a Vision Transformer from scratch in PyTorch by replacing nanoGPT token embeddings with 4x4 image patch embeddings, adding a learnable [CLS] token, positional embeddings, and bidirectional multi-head self-attention for image classification.",
      "Designed a custom 20-class data pipeline that merges MNIST and FashionMNIST into one benchmark with 120K training images and 20K test images, forcing the model to generalize across two distinct visual domains.",
      "Ran a measured baseline-vs-tuned experiment ladder on a single A100 GPU, increasing model capacity from 1.87M to 2.69M parameters and lifting overall accuracy from 92.20% to 94.37%, with the biggest gains on the harder FashionMNIST subset.",
      "Structured the codebase into modular transformer components, reproducible training utilities, checkpointing, and evaluation tooling for confusion matrices, domain-wise metrics, and training-history analysis.",
    ],
    links: {
      github: "https://github.com/mdeepak08/nanogpt-vision",
    },
    tech: ["PyTorch", "Python", "Vision Transformer", "Self-Attention", "TorchVision", "AdamW"],
    featured: true,
  },
  {
    id: "code-sharing-platform",
    title: "CodeShare Platform",
    tagline: "GitHub-inspired collaboration platform with version control, PRs, CLI workflows, and Docker deployment",
    summary:
      "A full-stack developer platform built end to end in Java and Spring Boot to model repository history, branch isolation, pull-request workflows, secure collaboration, and deployable tooling around them.",
    architecture:
      "Java 17 + Spring Boot 3 + PostgreSQL + Spring Security JWT + JPA/Hibernate + JGit + Vanilla JavaScript + Docker Compose",
    impact:
      "Demonstrates backend systems thinking well beyond CRUD with 90+ source files, 12 REST controllers, 10 JPA entities, custom version-control logic, mergeability checks, and a standalone CLI client.",
    description: [
      "Built a layered Spring Boot platform with separate controller, service, repository, and persistence layers, exposing 40+ REST endpoints across auth, projects, branches, pull requests, files, CLI sync, and activity feeds.",
      "Implemented a custom commit-based version-control engine that stores file snapshots as JSON inside commit records and reconstructs branch state by replaying parent-commit history, enabling branch snapshots, diffs, and point-in-time views without relying on Git on disk.",
      "Shipped real collaboration workflows including JWT-based stateless auth, branch management, full pull-request lifecycle, reviewer comments, activity tracking, deep repository forks, and optimistic file locking backed by per-project read/write concurrency controls.",
      "Built a standalone CLI with login, clone, commit, push, pull, branch, and status commands, using SHA-256 file hashing for local change detection and atomic multi-file push operations, then containerized the full app with Docker multi-stage builds and PostgreSQL health-checked Compose deployment.",
    ],
    links: {
      github: "https://github.com/mdeepak08/Code_sharing_platform",
    },
    tech: ["Java", "Spring Boot", "PostgreSQL", "Spring Security", "JPA/Hibernate", "JGit", "Docker", "JWT"],
  },
];

export const skills: SkillCategory[] = [
  {
    category: "Languages",
    skills: ["Python", "C++", "Java", "TypeScript", "SQL"],
  },
  {
    category: "AI / ML",
    skills: [
      "LLMs",
      "Agentic Workflows",
      "Prompt Engineering",
      "RAG",
      "Multimodal Learning",
      "Sequence Modeling",
      "CTC Decoding",
    ],
  },
  {
    category: "Frameworks",
    skills: [
      "PyTorch",
      "LangGraph",
      "Hugging Face",
      "FastAPI",
      "React",
      "Supabase",
      "PostgreSQL",
      "SQLite",
    ],
  },
  {
    category: "Infrastructure",
    skills: [
      "AWS (S3, EC2)",
      "GCP",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "CI/CD",
      "REST APIs",
      "SSE",
    ],
  },
];
