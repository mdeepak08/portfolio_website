import type { NavLink, SocialLink, ExperienceEntry, Project, SkillCategory } from "@/types";

export const siteConfig = {
  name: "Deepak Madabathula",
  role: "AI/ML Engineer & Full-Stack Developer",
  tagline: "I build intelligent systems and ship production software.",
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
    bullets: [
      "Built an LLM-backed agentic retrieval pipeline with citation-grounded, streamed responses — enabling users to query personal memory stores with verifiable source attribution.",
      "Executed a dual-path recording pipeline for real-time ASR with offline fallback, ensuring zero data loss across network-degraded environments.",
      "Integrated pgvector semantic search with contextual re-ranking to improve retrieval precision on user-generated content.",
    ],
    tech: ["Python", "React Native", "Supabase", "pgvector", "Deno", "SQLite"],
  },
];

export const projects: Project[] = [
  {
    id: "agentic-grocery",
    title: "Agentic Grocery Shopping Assistant",
    tagline: "Autonomous multi-step AI assistant with real-time streaming",
    description: [
      "Built a full-stack agentic AI assistant that autonomously executes multi-step tool-calling workflows — from product search and price comparison to cart management and checkout.",
      "Designed a FastAPI backend with LLM function-calling and structured tool schemas, enabling the agent to reason across multiple API calls and maintain state between turns.",
      "Built a React/TypeScript frontend with SSE streaming for real-time token output, giving users instant feedback as the agent reasons through tasks.",
      "Containerized with Docker and deployed via Kubernetes with GitHub Actions CI/CD for zero-downtime updates.",
    ],
    tech: ["Python", "FastAPI", "LangGraph", "React", "TypeScript", "OpenAI API", "Docker", "Kubernetes", "GitHub Actions"],
    featured: true,
  },
  {
    id: "ocr-crnn-ctc",
    title: "OCR Text Recognition with CRNN + CTC",
    tagline: "Sequence-modeling pipeline for real-world scene text",
    description: [
      "Designed a sequence-modeling pipeline for scene text recognition using CRNN architecture with CTC decoding.",
      "Improved SVT word accuracy from 0.51 to 0.80 by upgrading to a ResNet-style convolutional backbone, replacing the shallow feature extractor.",
      "Addressed synthetic-to-real domain shift through controlled fine-tuning on real-world data after pretraining on synthetic corpora.",
      "Implemented custom CTC beam search decoder with language model integration for improved word-level accuracy on noisy inputs.",
    ],
    tech: ["PyTorch", "Python", "CRNN", "CTC Decoding", "ResNet"],
    featured: true,
  },
  {
    id: "nanogpt-vision",
    title: "NanoGPT-Vision: Multimodal Transformer",
    tagline: "Compact GPT-style generative multimodal transformer",
    description: [
      "Built a compact GPT-style generative multimodal transformer from scratch, enabling joint modeling of image embeddings and text tokens in a unified autoregressive framework.",
      "Implemented custom attention fusion logic that merges visual patch embeddings with token embeddings prior to transformer layers.",
      "Designed custom data loaders for vision-text alignment on paired image-caption datasets.",
      "Validated generation coherence with BLEU score tracking across training runs.",
    ],
    tech: ["PyTorch", "Python", "Transformers", "Vision Encoders"],
    featured: true,
  },
  {
    id: "code-sharing-platform",
    title: "Collaborative Code Sharing Platform",
    tagline: "GitHub-style platform with branching and pull-request workflows",
    description: [
      "Built a GitHub-style platform with repository creation, branching logic, and pull-request workflows from scratch.",
      "Implemented a RESTful backend handling auth, repository persistence, commit history, and diff generation.",
      "Designed role-based access control with per-repo permissions and activity tracking for audit trails.",
      "Built full-text search across repositories and commit messages using PostgreSQL full-text search indexes.",
    ],
    tech: ["PostgreSQL", "REST APIs", "JavaScript", "Node.js", "JWT Auth"],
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
