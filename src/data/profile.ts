export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  objective: string;
  description: string;
  metrics?: string[];
  techStack: string[];
  githubUrl: string;
  liveDemoUrl?: string;
}

export interface OpenSourceItem {
  id: string;
  repo: string;
  repoUrl: string;
  title: string;
  status: 'Merged' | 'Open / Under Review';
  links: {
    issues: { label: string; url: string }[];
    prs: { label: string; url: string }[];
  };
  bullets: string[];
  metrics: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  summary?: string;
  bullets: string[];
  technologies?: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  location: string;
  grade: string;
  highlights: string[];
}

export interface InterestItem {
  title: string;
  subtitle: string;
  description: string;
}

export const PROFILE_DATA = {
  name: "Vivek Kanugula",
  role: "Software Engineer",
  specialization: "Java Full Stack, Distributed Systems & Applied AI",
  location: "Hyderabad, India",
  availability: "Immediate Joiner · Software Engineering & Full Stack Roles",
  email: "connectwithvivekk@gmail.com",
  phone: "+91 8639216315",
  avatar: "/profile.jpg",
  socials: {
    github: "https://github.com/vivek-kanugula",
    linkedin: "https://linkedin.com/in/vivek-kanugula",
    leetcode: "https://leetcode.com/u/21241A0595/",
  },
  bio: "I'm a software engineer who loves understanding how things actually work under the hood — whether that's tracing database internals, untangling distributed message queues, or experimenting with AI. Outside of engineering, I'm drawn to philosophy, enjoy watching great cinema, and am always curious about how humans and machines think.",

  projects: [
    {
      id: "notify",
      title: "Notify",
      tagline: "Multi-tenant event-driven notification platform (Email, Signed Webhooks & Real-Time SSE)",
      objective: "Isolate notification delivery from core services using an ACID Transactional Outbox (SKIP LOCKED), Apache Kafka partitioning, and Redis Lua token buckets.",
      description: "Full-stack system built with Java 25, Spring Boot 4, React 19, TypeScript, Kafka, PostgreSQL, and Redis. Features Resilience4j per-host circuit breakers, Quartz scheduling, dead-letter replay, and full Grafana/Prometheus/Loki/Tempo telemetry.",
      metrics: [
        "242.30 req/s peak ingress & 16,416/16,416 HTTP 202 accepted (0.00% err) at 200 VUs in k6.",
        "100% end-to-end delivery drain (PostgreSQL Outbox -> Kafka -> DELIVERED, PENDING=0).",
        "0 duplicates in 25-thread idempotency race; 1,304 backend & 145 frontend tests passing.",
      ],
      techStack: ["Java 25", "Spring Boot", "React 19", "TypeScript", "Apache Kafka", "PostgreSQL", "Redis", "Prometheus & Grafana", "Docker"],
      githubUrl: "https://github.com/vivek-kanugula/Notify",
    },
    {
      id: "queryfusion",
      title: "QueryFusion",
      tagline: "Hybrid RAG platform fusing pgvector semantics, BM25s lexical search & adaptive cross-encoder reranking",
      objective: "Fix retrieval blindspots on exact API IDs and multi-concept queries using parallel alpha-RRF fusion, NLI claim verification, and corrective fallbacks (CRAG).",
      description: "Full-stack search and grounding platform built with Python, FastAPI, React 19, TypeScript, PostgreSQL (pgvector HNSW), and ONNX Runtime. Streams live stage milestones and 4-column candidate diffs over Server-Sent Events.",
      metrics: [
        "+22.2% MRR lift over Dense-only across 30 ground-truth queries (1.000 multi-concept MRR with rerank).",
        "162.6x median latency speedup (20,076ms -> 123.5ms) via RRF consensus cross-encoder bypass.",
        "179.77 req/s peak FastAPI k6 throughput (0.00% errors @ 200 VUs) · 1,100 pytest cases passing.",
      ],
      techStack: ["Python", "FastAPI", "React 19", "TypeScript", "PostgreSQL (pgvector)", "BM25s", "ONNX Runtime", "Docker"],
      githubUrl: "https://github.com/vivek-kanugula/QueryFusion",
    },
    {
      id: "morning-tech-pulse",
      title: "Morning Tech Pulse",
      tagline: "Autonomous daily AI & system design agent delivering 3-page briefings at $0 compute",
      objective: "Aggregate freshly shipped open-source repos, Hugging Face models, and engineering blogs into deduplicated morning digests without manual browsing.",
      description: "12-node n8n workflow & Python pipeline orchestrating GitHub Actions cloud triggers, fuzzy history deduplication, multi-model Groq LPU failover, and ReportLab 3-page editorial PDFs delivered via Gmail SMTP SSL.",
      metrics: [
        "$0 compute automation combining a 12-node visual n8n pipeline and GitHub Actions cron.",
        "Multi-model Groq LPU failover (gpt-oss-120b / qwen3.8-27b) compiling strict 3-page PDFs.",
      ],
      techStack: ["n8n", "Python", "GitHub Actions", "Groq API", "ReportLab", "Gmail SMTP"],
      githubUrl: "https://github.com/vivek-kanugula/morning-tech-pulse",
    },
  ] as ProjectItem[],

  openSource: [
    {
      id: "traccar",
      repo: "traccar/traccar",
      repoUrl: "https://github.com/traccar/traccar",
      title: "Database-Backed Limit-Offset Pagination for Telemetry APIs",
      status: "Merged",
      links: {
        issues: [
          { label: "Issue #6102", url: "https://github.com/traccar/traccar/issues/6102" },
          { label: "Issue #5871", url: "https://github.com/traccar/traccar/issues/5871" },
        ],
        prs: [
          { label: "PR #6125 (Merged)", url: "https://github.com/traccar/traccar/pull/6125" },
          { label: "PR #6126 (Merged)", url: "https://github.com/traccar/traccar/pull/6126" },
        ],
      },
      bullets: [
        "Implemented database-backed limit-offset pagination and defensive server-side caps across Traccar REST APIs, bounding 17,000-record queries (~3 MB) to prevent downstream buffer and LLM context overflow.",
        "Overloaded positions telemetry query utilities to pass limit and offset parameters while preserving backward compatibility across existing callers.",
      ],
      metrics: [
        "17,000-record queries (~3 MB payload / ~800k tokens) safely bounded across telemetry REST endpoints.",
        "2 Pull Requests merged into core upstream repository (PR #6125 and PR #6126).",
      ],
    },
  ] as OpenSourceItem[],

  skills: {
    languages: ["Java", "Python", "SQL", "TypeScript", "JavaScript"],
    backend: ["Spring Boot", "Spring Security", "Spring Data JPA", "Hibernate", "FastAPI", "React 19", "Tailwind CSS", "RESTful APIs"],
    dataAndDistributed: ["Apache Kafka", "PostgreSQL", "pgvector", "Redis (Lua)", "Quartz Scheduler"],
    aiAndTools: ["Model Context Protocol (MCP)", "Hybrid RAG", "Cross-Encoder Reranking", "n8n Automation", "LLM APIs (Gemini, Groq)"],
    cloudAndDevOps: ["AWS", "Microsoft Azure", "Docker", "GitHub Actions", "OpenTelemetry", "Prometheus & Grafana", "Grafana k6", "JUnit 5", "Mockito"],
    fundamentals: ["Data Structures & Algorithms", "Object-Oriented Design", "Operating Systems", "Computer Networks", "Database Management Systems"],
  },

  experience: [
    {
      company: "Accenture",
      role: "Associate Software Engineer (SAP BASIS Trainee Oct–Jan · ASE Feb–Jul)",
      period: "Oct 2025 – July 2026",
      location: "Hyderabad, India",
      bullets: [
        "Completed intensive SAP BASIS enterprise training covering system architecture, work process administration, and transport workflows, clearing Accenture's MyCompetency assessment before transitioning to Associate Software Engineer.",
        "Monitored SAP application server work-process utilization, CPU/memory telemetry, and Power BI / ICM operational dashboards, accelerating incident escalation and helping prevent production downtime.",
        "Automated operational analysis using Python scripts to parse exported SAP ST22 short dumps, cutting daily diagnostic turnaround from ~50–60 minutes to ~20 minutes (~60% faster).",
      ],
    },
  ] as ExperienceItem[],

  education: [
    {
      institution: "Gokaraju Rangaraju Institute of Engineering & Technology",
      degree: "Bachelor of Technology in Computer Science & Engineering",
      period: "Nov 2021 – May 2025",
      location: "Hyderabad, India",
      grade: "CGPA: 9.21",
      highlights: [
        "Graduated with distinction (9.21 CGPA).",
        "Strong focus on Operating Systems, Distributed Systems, Data Structures, and Database Internals.",
      ],
    },
  ] as EducationItem[],

  interests: [
    {
      title: "Under-the-Hood Curiosity",
      subtitle: "How things actually work",
      description: "I'm genuinely fascinated by what happens beneath high-level abstractions — whether it's understanding how database engines handle row locks, how the OS schedules threads, or how network packets route through distributed systems.",
    },
    {
      title: "Philosophy & Human Thought",
      subtitle: "Perspectives on reason & knowledge",
      description: "I enjoy reflecting on philosophical ideas — questions of ethics, reason, and how humans construct meaning. Thinking about these foundational questions keeps my thinking grounded, curious, and thoughtful beyond code.",
    },
    {
      title: "Cinema & Storytelling",
      subtitle: "Appreciating craft & narrative",
      description: "A passionate movie watcher. I appreciate great storytelling, nuanced character arcs, and creative direction in cinema. Good films offer a different kind of architectural beauty — structure, pacing, and human emotion.",
    },
    {
      title: "Continuous Learning in Tech",
      subtitle: "Always a student",
      description: "Technology evolves rapidly, but the fundamentals remain timeless. I love exploring emerging tools, reading open-source codebases, and building small experiments to test ideas from first principles.",
    },
  ] as InterestItem[],

  achievements: [
    {
      title: "GATE Computer Science 2025",
      badge: "AIR 7912",
      description: "Achieved All India Rank 7912 in the Graduate Aptitude Test in Engineering for Computer Science, demonstrating solid fundamentals across core CS subjects.",
    },
    {
      title: "LeetCode & Problem Solving",
      badge: "500+ Active Days",
      description: "Earned the 500-Day Badge on LeetCode with 850+ problems solved on LeetCode and 1,000+ solved across competitive programming platforms.",
      url: "https://leetcode.com/u/21241A0595/",
    },
  ],
};
