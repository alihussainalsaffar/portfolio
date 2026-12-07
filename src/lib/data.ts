import type { IconType } from "react-icons";
import {
  SiJavascript,
  SiTypescript,
  SiSwift,
  SiHtml5,
  SiGo,
  SiUnity,
  SiDotnet,
  SiVuedotjs,
  SiNodedotjs,
  SiPhp,
  SiFirebase,
  SiDocker,
  SiGit,
  SiGithub,
  SiLinux,
  SiXcode,
  SiFlutter,
  SiDart,
  SiRust,
  SiPython,
  SiPostgresql,
} from "react-icons/si";
import {
  TbBrandCSharp,
  TbBrandCss3,
  TbBrandVscode,
  TbBrandAzure,
  TbBrandVisualStudio,
} from "react-icons/tb";
import { FaJava, FaDatabase } from "react-icons/fa6";
import { RiClaudeLine, RiOpenaiLine, RiGeminiLine, RiGithubLine } from "react-icons/ri";

/* ============================================================
   SKILLS — interactive floating cloud
   Mirrors the CV: JavaScript, C#, Swift, Go, Java, SQL +
   web, mobile/game, data/cloud and tooling.
   ============================================================ */
export type SkillCategory = "languages" | "engines" | "tools" | "ai";

export interface Skill {
  name: string;
  icon: IconType;
  category: SkillCategory;
  /** 0–100, drives the XP bar in the hover tooltip */
  xp: number;
  tier: "Master" | "Advanced" | "Proficient" | "Learning";
  color: string;
  /** Position in the floating cloud (% of container) */
  x: number;
  y: number;
  /** Parallax depth 0.2 (far) – 1 (near) + visual size */
  depth: number;
  size: "sm" | "md" | "lg";
}

export const skills: Skill[] = [
  // Languages
  { name: "JavaScript", icon: SiJavascript, category: "languages", xp: 92, tier: "Master", color: "#f1e05a", x: 16, y: 16, depth: 1, size: "lg" },
  { name: "C#", icon: TbBrandCSharp, category: "languages", xp: 88, tier: "Advanced", color: "#a06bff", x: 46, y: 8, depth: 0.9, size: "lg" },
  { name: "Go", icon: SiGo, category: "languages", xp: 86, tier: "Advanced", color: "#00add8", x: 74, y: 14, depth: 0.9, size: "lg" },
  { name: "Swift", icon: SiSwift, category: "languages", xp: 82, tier: "Advanced", color: "#f05138", x: 90, y: 30, depth: 0.6, size: "md" },
  { name: "TypeScript", icon: SiTypescript, category: "languages", xp: 80, tier: "Advanced", color: "#4d9fff", x: 30, y: 30, depth: 0.5, size: "md" },
  { name: "HTML", icon: SiHtml5, category: "languages", xp: 94, tier: "Master", color: "#e34c26", x: 5, y: 38, depth: 0.7, size: "md" },
  { name: "CSS", icon: TbBrandCss3, category: "languages", xp: 90, tier: "Master", color: "#38bdf8", x: 60, y: 26, depth: 0.6, size: "md" },
  { name: "SQL", icon: FaDatabase, category: "languages", xp: 80, tier: "Advanced", color: "#22d3ee", x: 82, y: 52, depth: 0.5, size: "md" },
  { name: "Java", icon: FaJava, category: "languages", xp: 68, tier: "Proficient", color: "#b07219", x: 12, y: 60, depth: 0.4, size: "sm" },
  { name: "Dart", icon: SiDart, category: "languages", xp: 80, tier: "Advanced", color: "#0175c2", x: 70, y: 36, depth: 0.5, size: "md" },
  { name: "Rust", icon: SiRust, category: "languages", xp: 78, tier: "Proficient", color: "#dea584", x: 22, y: 50, depth: 0.6, size: "md" },
  { name: "Python", icon: SiPython, category: "languages", xp: 76, tier: "Proficient", color: "#3776ab", x: 86, y: 44, depth: 0.4, size: "sm" },
  { name: "PHP", icon: SiPhp, category: "languages", xp: 66, tier: "Proficient", color: "#777bb4", x: 8, y: 72, depth: 0.35, size: "sm" },
  // Engines & frameworks
  { name: "Unity", icon: SiUnity, category: "engines", xp: 88, tier: "Advanced", color: "#ffffff", x: 38, y: 52, depth: 1, size: "lg" },
  { name: "ASP.NET", icon: SiDotnet, category: "engines", xp: 80, tier: "Advanced", color: "#a06bff", x: 66, y: 46, depth: 0.8, size: "md" },
  { name: "Node.js", icon: SiNodedotjs, category: "engines", xp: 80, tier: "Advanced", color: "#3c873a", x: 46, y: 38, depth: 0.5, size: "md" },
  { name: "Vue.js", icon: SiVuedotjs, category: "engines", xp: 80, tier: "Advanced", color: "#41b883", x: 24, y: 76, depth: 0.7, size: "md" },
  { name: "Flutter", icon: SiFlutter, category: "engines", xp: 84, tier: "Advanced", color: "#02569b", x: 30, y: 64, depth: 0.9, size: "lg" },
  { name: "PostgreSQL", icon: SiPostgresql, category: "tools", xp: 78, tier: "Proficient", color: "#4169e1", x: 66, y: 60, depth: 0.5, size: "sm" },
  { name: "Firebase", icon: SiFirebase, category: "engines", xp: 82, tier: "Advanced", color: "#ffca28", x: 50, y: 70, depth: 0.9, size: "md" },
  // Tools
  { name: "Docker", icon: SiDocker, category: "tools", xp: 76, tier: "Proficient", color: "#2496ed", x: 72, y: 72, depth: 0.6, size: "md" },
  { name: "Git", icon: SiGit, category: "tools", xp: 90, tier: "Master", color: "#f05033", x: 90, y: 82, depth: 0.5, size: "sm" },
  { name: "GitHub", icon: SiGithub, category: "tools", xp: 90, tier: "Master", color: "#ffffff", x: 6, y: 86, depth: 0.5, size: "sm" },
  { name: "Linux", icon: SiLinux, category: "tools", xp: 76, tier: "Proficient", color: "#fbbf24", x: 36, y: 90, depth: 0.6, size: "sm" },
  { name: "Azure", icon: TbBrandAzure, category: "tools", xp: 66, tier: "Proficient", color: "#4d9fff", x: 58, y: 88, depth: 0.4, size: "sm" },
  { name: "VS Code", icon: TbBrandVscode, category: "tools", xp: 95, tier: "Master", color: "#22d3ee", x: 78, y: 92, depth: 0.4, size: "sm" },
  { name: "Xcode", icon: SiXcode, category: "tools", xp: 76, tier: "Proficient", color: "#60a5fa", x: 94, y: 62, depth: 0.3, size: "sm" },
  { name: "Visual Studio", icon: TbBrandVisualStudio, category: "tools", xp: 84, tier: "Advanced", color: "#a06bff", x: 4, y: 12, depth: 0.3, size: "sm" },
  // AI arsenal
  { name: "Claude", icon: RiClaudeLine, category: "ai", xp: 92, tier: "Master", color: "#d97757", x: 26, y: 4, depth: 0.5, size: "sm" },
  { name: "ChatGPT", icon: RiOpenaiLine, category: "ai", xp: 88, tier: "Advanced", color: "#ffffff", x: 62, y: 4, depth: 0.4, size: "sm" },
  { name: "Copilot", icon: RiGithubLine, category: "ai", xp: 86, tier: "Advanced", color: "#22d3ee", x: 88, y: 8, depth: 0.4, size: "sm" },
  { name: "Gemini", icon: RiGeminiLine, category: "ai", xp: 78, tier: "Proficient", color: "#4d9fff", x: 14, y: 44, depth: 0.3, size: "sm" },
];

export const skillCategories: { id: SkillCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "languages", label: "Languages" },
  { id: "engines", label: "Frameworks & Engines" },
  { id: "tools", label: "Tools & Cloud" },
  { id: "ai", label: "AI Arsenal" },
];

/* ============================================================
   FEATURED PROJECTS — inventory-style showcase
   Every entry maps to a real repository on GitHub.
   ============================================================ */
export type Rarity = "legendary" | "epic" | "rare";

export interface ProjectMedia {
  type: "image" | "video";
  src: string;
  alt: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  role: string;
  rarity: Rarity;
  /** Tailwind gradient stops for the cover art */
  gradient: string;
  accent: string;
  tech: string[];
  features: string[];
  challenges: string[];
  architecture: string[];
  lessons: string[];
  /** Drop real screenshots in public/projects/<id>/ and list them here */
  media: ProjectMedia[];
  links: { github?: string; live?: string; download?: string; docs?: string };
  /** Optional real screenshot / artwork shown on the card instead of the gradient sigil */
  cover?: string;
  /** Extra live demos (e.g. one per app in a collection) */
  demos?: { label: string; url: string }[];
  stats: { label: string; value: string }[];
}

const GH = "https://github.com/alihussainalsaffar";

const allProjects: Project[] = [
  {
    id: "tilecraft-studio",
    title: "Tilecraft Studio",
    tagline: "No-code 2D game platform in the browser — v1.0 at 973 Labs",
    description:
      "My Co-operative Learning Project at 973 Labs: a web platform where anyone builds a top-down or side-view 2D game with twelve visual editors and no code — worlds, characters, animation, logic, dialogue, quests, items and menus. A Vue 3 shell hosts a Canvas 2D engine; a Go API stores accounts, projects, uploads and published games in PostgreSQL. Games publish to a public Arcade and can be remixed. Released v1.0 on 9 October 2026 with eight demo games built entirely through the editors.",
    role: "Developer — CLP at 973 Labs",
    rarity: "legendary",
    gradient: "from-amber-500/25 via-orange-500/15 to-emerald-500/20",
    accent: "#f59e0b",
    cover: "/projects/tilecraft-studio/cover.webp",
    tech: ["Vue 3", "Go", "PostgreSQL", "Canvas 2D", "Docker", "MCP"],
    features: [
      "12 visual no-code editors",
      "Public Arcade & remixing",
      "Accounts, publishing & admin panel",
      "Audit log & moderation",
      "Asset Store & achievements",
      "AI agents via MCP tokens",
    ],
    challenges: [
      "One engine for editing and playing — every editor previews with the exact runtime that ships the game.",
      "A single shared project document that twelve editors read and write without stepping on each other.",
      "Making publishing, remix credit and moderation safe for a public audience.",
    ],
    architecture: [
      "Vue 3 shell (accounts, projects, Arcade, Publish) hosting a Canvas 2D engine and the editors.",
      "Go REST API with file-store or PostgreSQL backends, Dockerized for deployment.",
      "Personal access tokens let Claude, Codex or Cursor build games through an MCP server.",
    ],
    lessons: [
      "A clear schema is the contract that lets a dozen tools cooperate.",
      "Shipping eight real games through the editors was the best test suite.",
      "Industry mentoring turns a student project into a product.",
    ],
    media: [
      { type: "image", src: "/projects/tilecraft-studio/arcade.webp", alt: "Tilecraft Arcade" },
      { type: "image", src: "/projects/tilecraft-studio/game.webp", alt: "Game page with Play button" },
      { type: "image", src: "/projects/tilecraft-studio/publish.webp", alt: "Publish panel" },
      { type: "image", src: "/projects/tilecraft-studio/player.webp", alt: "In-game player" },
      { type: "image", src: "/projects/tilecraft-studio/coop-editor-pools.webp", alt: "Co-op level editor" },
      { type: "image", src: "/projects/tilecraft-studio/coop-game-complete.webp", alt: "Co-op game complete" },
      { type: "image", src: "/projects/tilecraft-studio/platformer-editor-arcs.webp", alt: "Platformer editor" },
      { type: "image", src: "/projects/tilecraft-studio/platformer-game-goal.webp", alt: "Platformer goal" },
    ],
    links: {},
    stats: [
      { label: "Release", value: "v1.0" },
      { label: "Editors", value: "12" },
      { label: "Demo games", value: "8" },
    ],
  },
  {
    id: "multiplayer-fps",
    title: "Maze Wars — Multiplayer FPS",
    tagline: "First-person shooter in Rust over a custom UDP protocol",
    description:
      "A multiplayer re-creation of the 1974 classic Maze Wars, taken far past the original: first-person combat in 3D mazes and arenas, bots, game modes (deathmatch, team deathmatch, last man standing), a level editor and LAN discovery — all in Rust with macroquad over a client-server UDP protocol. The screenshots on this page are real captures of the game running against bots.",
    role: "Developer",
    rarity: "legendary",
    gradient: "from-emerald-500/25 via-green-500/15 to-cyan-500/20",
    accent: "#22c55e",
    cover: "/projects/multiplayer-fps/cover.webp",
    tech: ["Rust", "macroquad", "UDP", "Netcode", "Bots AI"],
    features: [
      "Client-server UDP netcode",
      "Bots with skill levels",
      "Deathmatch / TDM / LMS",
      "Generated & hand-made mazes",
      "Level editor",
      "LAN game discovery",
    ],
    challenges: [
      "Keeping fast-paced movement fair over UDP with lag, jitter and packet loss (built-in network simulator).",
      "Bots that navigate mazes and fight convincingly.",
      "Holding a high frame rate with a minimap, HUD and effects on screen.",
    ],
    architecture: [
      "Authoritative server simulates the match; clients send inputs and render snapshots.",
      "Shared protocol crate for messages; separate client, server and editor binaries.",
      "Data-driven mazes loaded from map files or generated from a seed.",
    ],
    lessons: [
      "Netcode is a series of trade-offs you can measure — so measure them.",
      "Rust's type system catches protocol mistakes at compile time.",
      "Bots make a multiplayer game testable alone.",
    ],
    media: [
      { type: "image", src: "/projects/multiplayer-fps/fight.webp", alt: "Match start countdown" },
      { type: "image", src: "/projects/multiplayer-fps/railgun.webp", alt: "Railgun hit marker" },
      { type: "image", src: "/projects/multiplayer-fps/hit.webp", alt: "Taking damage" },
      { type: "image", src: "/projects/multiplayer-fps/warmup.webp", alt: "Warm-up countdown" },
    ],
    links: { github: `${GH}/multiplayer-fps` },
    stats: [
      { label: "Language", value: "Rust" },
      { label: "Network", value: "UDP" },
      { label: "Modes", value: "3" },
    ],
  },
  {
    id: "flutter-apps",
    title: "Flutter App Collection",
    tagline: "11 cross-platform apps — try them live in the browser",
    description:
      "The Reboot 01 Flutter piscine: eleven apps in Dart and Flutter covering state management (BLoC), maps and markers, REST APIs, local storage, device sensors, animations and games — each with a web build you can try right now and an Android APK. Highlights include a 2048 clone, a sensor-driven sky map, a quiz app, a movie browser and a digital business card.",
    role: "Developer",
    rarity: "epic",
    gradient: "from-sky-500/25 via-blue-500/15 to-indigo-500/25",
    accent: "#38bdf8",
    cover: "/projects/flutter-apps/cover.webp",
    tech: ["Flutter", "Dart", "BLoC", "REST APIs", "Maps", "Android"],
    features: [
      "Live web demos",
      "Android APK downloads",
      "BLoC state management",
      "Maps & markers",
      "Device sensors",
      "Local storage",
    ],
    challenges: [
      "One codebase that runs on Android, Windows and the web.",
      "Sensor input (compass, tilt) with sensible fallbacks in the browser.",
      "Clean state management as apps grow from counters to games.",
    ],
    architecture: [
      "Widget trees split into small reusable components.",
      "BLoC / Cubit for business logic, keeping widgets dumb.",
      "Repository layer over REST APIs and local storage.",
    ],
    lessons: [
      "Declarative UI makes complex screens predictable.",
      "Separate state from widgets early.",
      "Test on the smallest screen first.",
    ],
    media: [
      { type: "image", src: "/projects/flutter-apps/twentyfortyeight.webp", alt: "Tile Merge (2048)" },
      { type: "image", src: "/projects/flutter-apps/skymap.webp", alt: "Sky Lens sky map" },
      { type: "image", src: "/projects/flutter-apps/quizzapp.webp", alt: "Quiz app" },
      { type: "image", src: "/projects/flutter-apps/movielist.webp", alt: "Movie list" },
      { type: "image", src: "/projects/flutter-apps/mapmarkers.webp", alt: "Map markers" },
      { type: "image", src: "/projects/flutter-apps/bouncer.webp", alt: "Bouncer game" },
      { type: "image", src: "/projects/flutter-apps/bizzcard.webp", alt: "BizzCard" },
      { type: "image", src: "/projects/flutter-apps/bloccounter.webp", alt: "BLoC counter" },
    ],
    links: { live: "https://alihussainalsaffar.github.io/twentyfortyeight-download/app/", github: `${GH}/twenty-forty-eight` },
    demos: [
      { label: "Tile Merge (2048)", url: "https://alihussainalsaffar.github.io/twentyfortyeight-download/app/" },
      { label: "Sky Lens", url: "https://alihussainalsaffar.github.io/skymap-download/app/" },
      { label: "Quiz App", url: "https://alihussainalsaffar.github.io/quizzapp-download/app/" },
      { label: "Movie List", url: "https://alihussainalsaffar.github.io/movielist-download/app/" },
      { label: "Map Markers", url: "https://alihussainalsaffar.github.io/mapmarkers-download/app/" },
      { label: "Bouncer", url: "https://alihussainalsaffar.github.io/bouncer-download/app/" },
      { label: "BizzCard", url: "https://alihussainalsaffar.github.io/bizzcard-download/app/" },
      { label: "Favorite Images", url: "https://alihussainalsaffar.github.io/favoriteimages-download/app/" },
      { label: "BLoC Counter", url: "https://alihussainalsaffar.github.io/bloccounter-download/app/" },
      { label: "Secure Notes", url: "https://alihussainalsaffar.github.io/securenotes-download/app/" },
    ],
    stats: [
      { label: "Apps", value: "11" },
      { label: "Platforms", value: "Web · Android" },
      { label: "Language", value: "Dart" },
    ],
  },
  {
    id: "phishguard-arena",
    title: "PhishGuard Arena",
    tagline: "Gamified phishing awareness for a live cybersecurity event",
    description:
      "Built at 973 Labs for a live university cybersecurity event in Bahrain: students scan a QR code, judge realistic emails as phishing or legitimate against a 30-second timer, learn exactly what gave each one away, and compete on a leaderboard projected on the big screen. No sign-up — one field and one tap to play.",
    role: "Developer — 973 Labs",
    rarity: "epic",
    gradient: "from-rose-500/25 via-red-500/15 to-cyan-500/20",
    accent: "#fb7185",
    cover: "/projects/phishguard-arena/cover.webp",
    tech: ["TypeScript", "Node.js", "React", "Database", "Testing"],
    features: [
      "20 email scenarios, 3 difficulties",
      "Timer, streaks & speed scoring",
      "Explanations after every answer",
      "Projector-mode live leaderboard",
      "Server-side scoring",
      "183 automated tests",
    ],
    challenges: [
      "Making the score impossible to fake — all scoring happens on the server and answers are idempotent.",
      "Getting a student from QR code to question 1 in seconds, with no personal data collected.",
      "Teaching, not just testing: every legitimate email explains why it is safe.",
    ],
    architecture: [
      "Rounds assembled server-side with an easy-to-hard ramp and balanced mix.",
      "Persistent database for scores; token-protected reset between sessions.",
      "Unit, integration and end-to-end test layers.",
    ],
    lessons: [
      "Security awareness sticks when it feels like a game.",
      "Never trust the client with the score.",
      "Design for the room: big type, instant feedback.",
    ],
    media: [],
    links: {},
    stats: [
      { label: "Tests", value: "183" },
      { label: "Scenarios", value: "20" },
      { label: "Domain", value: "Security" },
    ],
  },
  {
    id: "guidely",
    title: "Guidely — AI Knowledge Assistant",
    tagline: "Ask company documents, get answers with citations",
    description:
      "A retrieval-augmented generation (RAG) assistant: upload policies, guides and FAQs, index them, and ask questions in plain language. Answers are short and always cite the exact source snippets. FastAPI backend with embeddings and a FAISS vector index, SQLite for metadata and caching, and a React front end with search, admin and metrics pages.",
    role: "Developer",
    rarity: "epic",
    gradient: "from-violet-500/25 via-indigo-500/15 to-cyan-500/20",
    accent: "#a78bfa",
    cover: "/projects/guidely/cover.webp",
    tech: ["Python", "FastAPI", "React", "FAISS", "Gemini / OpenAI", "SQLite"],
    features: [
      "Upload & index documents",
      "Semantic search",
      "Answers with numbered citations",
      "Admin & metrics pages",
      "Embedding cache",
      "35 automated tests",
    ],
    challenges: [
      "Stopping the model from inventing answers — strict prompts and a similarity threshold.",
      "Swapping the AI provider without rewriting the app.",
      "Chunking documents so citations stay precise.",
    ],
    architecture: [
      "Pipeline 1: parse → chunk → embed → FAISS index.",
      "Pipeline 2: question → embed → top-k search → prompt → cited answer.",
      "Typed errors returned as clean JSON for the React client.",
    ],
    lessons: [
      "RAG quality is mostly retrieval quality.",
      "An abstraction layer helps — but always test with the real provider.",
      "Citations build user trust.",
    ],
    media: [
      { type: "image", src: "/projects/guidely/rag.webp", alt: "RAG explained" },
      { type: "image", src: "/projects/guidely/architecture.webp", alt: "Architecture pipelines" },
      { type: "image", src: "/projects/guidely/indexing.webp", alt: "Indexing log" },
      { type: "image", src: "/projects/guidely/lessons.webp", alt: "Lessons learned" },
    ],
    links: {},
    stats: [
      { label: "Type", value: "RAG" },
      { label: "Tests", value: "35" },
      { label: "Backend", value: "FastAPI" },
    ],
  },
  {
    id: "smart-road",
    title: "Smart Road",
    tagline: "Traffic-light-free intersection for autonomous cars",
    description:
      "A simulation of a smart cross intersection where autonomous vehicles negotiate the crossing with no traffic lights and no collisions. Vehicles reserve their path through the junction, adjust speed and pass safely; the HUD tracks vehicles, passes and close calls. Written in Rust. The screenshots are real captures with automatic traffic switched on — note zero close calls.",
    role: "Developer",
    rarity: "rare",
    gradient: "from-lime-500/20 via-green-500/15 to-slate-500/20",
    accent: "#84cc16",
    cover: "/projects/smart-road/cover.webp",
    tech: ["Rust", "macroquad", "Algorithms", "Simulation"],
    features: [
      "Collision-free scheduling",
      "Vehicle physics",
      "Auto & manual traffic",
      "Live statistics",
    ],
    challenges: [
      "Guaranteeing no collisions while keeping throughput high.",
      "Smooth acceleration and braking instead of instant stops.",
    ],
    architecture: [
      "Intersection modelled as a grid of time-reserved cells.",
      "Each car requests a path; the manager grants or slows it.",
    ],
    lessons: ["Simple reservation rules scale surprisingly well.", "Visualising an algorithm is the fastest way to debug it."],
    media: [
      { type: "image", src: "/projects/smart-road/traffic.webp", alt: "Traffic flowing" },
      { type: "image", src: "/projects/smart-road/busy.webp", alt: "Busy junction" },
    ],
    links: { github: `${GH}/smart-road` },
    stats: [
      { label: "Language", value: "Rust" },
      { label: "Collisions", value: "0" },
    ],
  },
  {
    id: "rt",
    title: "RT — Ray Tracer",
    tagline: "3D ray tracing engine written from scratch in Rust",
    description:
      "A ray tracing engine that renders spheres, cubes, cylinders and planes with a configurable camera, lighting, brightness and shadows. Every pixel is computed from ray-object intersections and written out as an 800×600 image. The gallery shows real renders produced by the engine.",
    role: "Developer",
    rarity: "rare",
    gradient: "from-red-500/20 via-blue-500/15 to-green-500/20",
    accent: "#ef4444",
    cover: "/projects/rt/cover.webp",
    tech: ["Rust", "Linear Algebra", "Rendering", "Graphics"],
    features: ["4 primitive shapes", "Movable camera", "Shadows & lighting", "PPM output"],
    challenges: ["Numerically stable intersections for every shape.", "Soft-looking light with a simple shading model."],
    architecture: ["Scene → camera rays → nearest hit → shading → shadow ray → pixel."],
    lessons: ["Graphics is geometry plus patience.", "Small vector maths bugs show up as big visual bugs."],
    media: [
      { type: "image", src: "/projects/rt/other-view.webp", alt: "Another camera angle" },
      { type: "image", src: "/projects/rt/plane-cube.webp", alt: "Cube on a plane" },
      { type: "image", src: "/projects/rt/sphere.webp", alt: "Sphere with shadow" },
    ],
    links: { github: `${GH}/rt` },
    stats: [
      { label: "Language", value: "Rust" },
      { label: "Output", value: "800×600" },
    ],
  },
  {
    id: "localhost",
    title: "Localhost — HTTP Server",
    tagline: "HTTP/1.1 web server from scratch in Rust with epoll",
    description:
      "A high-performance HTTP/1.1 server built without frameworks: non-blocking I/O with epoll, multiple servers and ports, GET/POST/DELETE, file uploads, cookies and sessions, CGI, routing, chunked requests and custom error pages. Comes with a narrated, chapter-by-chapter explainer site.",
    role: "Developer",
    rarity: "rare",
    gradient: "from-sky-500/20 via-cyan-500/15 to-blue-500/20",
    accent: "#38bdf8",
    cover: "/projects/localhost/cover.webp",
    tech: ["Rust", "epoll", "HTTP/1.1", "CGI", "Sockets"],
    features: ["Non-blocking I/O", "Multiple servers & ports", "Uploads, cookies, sessions", "CGI execution"],
    challenges: ["Never blocking the event loop.", "Parsing chunked and partial requests correctly."],
    architecture: ["Single epoll loop driving per-connection state machines."],
    lessons: ["Protocols are simple until the bytes arrive in pieces."],
    media: [],
    links: { github: `${GH}/localhost`, docs: "https://alihussainalsaffar.github.io/localhost-explained/" },
    stats: [
      { label: "Language", value: "Rust" },
      { label: "Protocol", value: "HTTP/1.1" },
    ],
  },
  {
    id: "0-shell",
    title: "0-shell",
    tagline: "A Unix-like shell built from scratch in Rust",
    description:
      "A minimalist shell implementing ls, cd, echo, cat, cp, rm, mv, mkdir and pwd directly with system calls — no external binaries. Focuses on Unix system programming: the filesystem, processes, signals and robust error handling.",
    role: "Developer",
    rarity: "rare",
    gradient: "from-orange-500/20 via-amber-500/15 to-slate-500/20",
    accent: "#fb923c",
    cover: "/projects/0-shell/cover.webp",
    tech: ["Rust", "Unix", "System calls", "CLI"],
    features: ["Built-in commands", "No external binaries", "Signal handling", "Clear error messages"],
    challenges: ["Re-implementing ls flags and cp/rm recursion safely."],
    architecture: ["REPL → parser → built-in command dispatch → syscalls."],
    lessons: ["The shell is just a loop — the details are everything."],
    media: [],
    links: { github: `${GH}/0-shell` },
    stats: [
      { label: "Language", value: "Rust" },
      { label: "Binaries used", value: "0" },
    ],
  },
  {
    id: "flux",
    title: "Flux",
    tagline: "iOS services marketplace — graded A+",
    description:
      "A full iOS services marketplace: customers discover providers, browse their portfolios and book jobs end-to-end, while providers manage offerings and an admin oversees the platform. Built natively in Swift and UIKit on an MVVM architecture, with Firebase for authentication and realtime data and Cloudinary for media. I led a six-person team from design through delivery — the project was awarded an A+.",
    role: "Team Leader",
    rarity: "legendary",
    gradient: "from-orange-500/25 via-pink-500/15 to-purple-500/25",
    accent: "#f05138",
    cover: "/projects/flux/cover.webp",
    tech: ["Swift", "UIKit", "MVVM", "Firebase", "Cloudinary", "Xcode"],
    features: [
      "Authentication & user roles",
      "Provider portfolios",
      "Service booking system",
      "In-app chat",
      "Admin dashboard & tools",
      "Cloud media uploads",
    ],
    challenges: [
      "Modeling marketplace data in Firebase — customers, providers, services and bookings — for fast reads without duplicating state across screens.",
      "Keeping in-app chat and booking status live with realtime Firebase listeners scoped per screen.",
      "Coordinating a six-person team to a fixed academic deadline while holding one consistent design language.",
    ],
    architecture: [
      "MVVM throughout, with a dedicated service layer wrapping every Firebase call so view models stay backend-agnostic.",
      "Role-based flows for customer, provider and admin built on a shared component library.",
      "Cloudinary handles image upload, transformation and CDN delivery, keeping the Firebase layer lean.",
    ],
    lessons: [
      "In a marketplace, the data model is the product — get the relationships right first.",
      "A clean service layer meant backend changes never rippled into the UI.",
      "Leading six people is mostly unblocking them before writing my own code.",
    ],
    media: [],
    links: { github: `${GH}/flux` },
    stats: [
      { label: "Role", value: "Team Leader" },
      { label: "Grade", value: "A+" },
      { label: "Platform", value: "iOS" },
    ],
  },
  {
    id: "deserted-echoes",
    title: "Deserted Echoes",
    tagline: "2D action-RPG built in Unity 6",
    description:
      "A 2D action-RPG made in Unity 6 — multi-level gameplay with real-time combat and boss encounters, wrapped in hand-crafted pixel art. I led a six-person team, coordinating art, code and design against a shared Game Design Document and a Git/GitHub asset pipeline. A playable Windows build is published in the repository's Releases.",
    role: "Team Leader",
    rarity: "legendary",
    gradient: "from-purple-500/30 via-indigo-500/20 to-cyan-500/25",
    accent: "#a06bff",
    cover: "/projects/deserted-echoes/cover.webp",
    tech: ["Unity 6", "C#", "Game Design", "Pixel Art", "Git"],
    features: [
      "Multi-level campaign",
      "Real-time combat",
      "Boss encounters",
      "Enemy AI",
      "Player progression",
      "HUD & menus",
    ],
    challenges: [
      "Designing boss and enemy AI that feels fair but dangerous — built as tunable state machines with telegraphed attacks.",
      "Keeping combat and level transitions smooth across multiple stages.",
      "Coordinating a six-person team across art, code and design without the vision drifting as scope grew.",
    ],
    architecture: [
      "Component-based Unity architecture — combat, health and progression decoupled into reusable components.",
      "Data-driven enemy and level configuration so designers could tune content without touching code.",
      "A shared Game Design Document plus a Git/GitHub asset pipeline kept six contributors in sync.",
    ],
    lessons: [
      "Scope is the real final boss — cutting features early is what shipped the game.",
      "Telegraphed, tunable AI beats raw difficulty every time.",
      "A single source of truth — the GDD — keeps a six-person team pointed the same way.",
    ],
    media: [],
    links: { github: `${GH}/deserted-echoes-game`, download: `${GH}/deserted-echoes-game/releases` },
    stats: [
      { label: "Role", value: "Team Leader" },
      { label: "Engine", value: "Unity 6" },
      { label: "Genre", value: "Action-RPG" },
    ],
  },
  {
    id: "social-network",
    title: "Social Network",
    tagline: "Facebook-style platform — Go, Vue 3 & WebSockets",
    description:
      "A Facebook-inspired social platform: profiles, posts, groups, a follow system and real-time private chat and notifications. A Go backend serves a Vue 3 single-page front end over REST and WebSockets, persists to SQLite, and ships fully containerized with Docker. I led the team through architecture and delivery.",
    role: "Team Leader",
    rarity: "epic",
    gradient: "from-emerald-500/25 via-teal-500/15 to-cyan-500/25",
    accent: "#41b883",
    cover: "/projects/social-network/cover.webp",
    tech: ["Go", "Vue 3", "WebSockets", "SQLite", "Docker", "REST"],
    features: [
      "Profiles & posts",
      "Groups & events",
      "Follow system",
      "Real-time chat",
      "Live notifications",
      "Dockerized deployment",
    ],
    challenges: [
      "Getting authentication and sessions right across a separate Go backend and a Vue front end.",
      "Delivering real-time chat and notifications over WebSockets, routed only to the users who should receive them.",
      "Containerizing the full stack so it runs identically anywhere via Docker.",
    ],
    architecture: [
      "Go backend exposing a REST API plus a WebSocket hub for real-time events.",
      "Vue 3 single-page app with a component-per-feature structure and centralized state.",
      "SQLite persistence, with the whole stack orchestrated through Docker.",
    ],
    lessons: [
      "Auth is the first boss of every real product — sessions, hashing and route guards on both ends.",
      "WebSockets are 20% transport, 80% deciding who is online and who owns the truth.",
      "Docker turns 'works on my machine' into 'works everywhere'.",
    ],
    media: [],
    links: { github: `${GH}/social-network` },
    stats: [
      { label: "Role", value: "Team Leader" },
      { label: "Backend", value: "Go" },
      { label: "Realtime", value: "WebSockets" },
    ],
  },
  {
    id: "clinic-management-system",
    title: "Clinic Management System",
    tagline: "Multi-role healthcare platform on ASP.NET Core 9",
    description:
      "A multi-role clinic management platform for administrators, doctors and patients — covering appointments, records and live status updates. Built with ASP.NET Core 9 and Entity Framework Core over SQL Server, with SignalR for real-time updates and JWT-based authentication. Delivered as a university team project (IT8118).",
    role: "Full-Stack Developer",
    rarity: "epic",
    gradient: "from-blue-500/25 via-indigo-500/20 to-violet-500/25",
    accent: "#4d9fff",
    cover: "/projects/clinic-management-system/cover.webp",
    tech: ["ASP.NET Core 9", "C#", "EF Core", "SQL Server", "SignalR", "JWT"],
    features: [
      "Role-based access (admin / doctor / patient)",
      "Appointment scheduling",
      "Patient records",
      "Real-time updates (SignalR)",
      "JWT authentication",
      "Relational data layer",
    ],
    challenges: [
      "Enforcing correct permissions across three distinct roles without duplicating authorization logic.",
      "Pushing live appointment and status changes to exactly the right clients with SignalR.",
      "Designing a normalized SQL Server schema that stays fast as records grow.",
    ],
    architecture: [
      "ASP.NET Core 9 with EF Core as the data-access layer over SQL Server.",
      "JWT bearer authentication with role-based authorization policies.",
      "A SignalR hub broadcasts scoped real-time updates to connected clients.",
    ],
    lessons: [
      "Authorization is a first-class feature, designed up front — not bolted on later.",
      "Real-time and request/response can coexist cleanly when responsibilities are separated.",
      "EF Core migrations keep a whole team's database schema honest.",
    ],
    media: [],
    links: { github: `${GH}/clinic-management-system` },
    stats: [
      { label: "Stack", value: ".NET 9" },
      { label: "Data", value: "SQL Server" },
      { label: "Realtime", value: "SignalR" },
    ],
  },
  {
    id: "bomberman-dom",
    title: "Bomberman DOM",
    tagline: "Real-time multiplayer at 60fps — no canvas, no engine",
    description:
      "A real-time multiplayer Bomberman for two to four players, running at 60fps using nothing but DOM nodes — rendered through a JavaScript framework built from scratch. A hand-written WebSocket server (Node standard library only) syncs matches, with a lobby, power-ups, chat and full game UI.",
    role: "Core Developer",
    rarity: "epic",
    gradient: "from-blue-500/30 via-cyan-500/20 to-teal-500/25",
    accent: "#4d9fff",
    cover: "/projects/bomberman-dom/cover.webp",
    tech: ["JavaScript", "Custom Framework", "WebSockets", "Node.js", "CSS"],
    features: [
      "Custom JS framework",
      "2–4 player multiplayer",
      "Hand-written WebSocket server",
      "Lobby & matchmaking",
      "Power-ups & maps",
      "In-game chat",
    ],
    challenges: [
      "Holding a stable 60fps with pure DOM rendering — solved with a virtual-DOM diff that touches only mutated nodes and transform-only movement.",
      "Writing a WebSocket server on the Node standard library alone, no framework, to keep up to four players in sync.",
      "Building framework primitives — state, routing, events — solid enough for a whole game to stand on.",
    ],
    architecture: [
      "Custom mini-framework: virtual DOM, centralized reactive store and a declarative event system.",
      "Authoritative Node WebSocket server; clients render interpolated snapshots.",
      "Fixed-timestep game loop decoupled from render for deterministic play.",
    ],
    lessons: [
      "Frameworks stop being magic once you've built one.",
      "Netcode is mostly deciding who owns the truth, then defending it.",
      "A hard performance budget forces the most creative solutions.",
    ],
    media: [],
    links: { github: `${GH}/bomberman-dom`, live: "https://bomberman-dom-tqft.onrender.com" },
    stats: [
      { label: "Perf", value: "60 FPS in DOM" },
      { label: "Players", value: "2–4 online" },
      { label: "Server", value: "Node stdlib" },
    ],
  },
  {
    id: "network-threat-classification",
    title: "Network Threat Classification",
    tagline: "AI/ML pipeline for network-intrusion detection",
    description:
      "A machine-learning study that classifies malicious network traffic from network-flow data, comparing supervised and unsupervised approaches — Random Forest, SGD and Decision Tree against K-Means and Isolation Forest. Built as a Python/Jupyter pipeline for the IT7009 course, where I served as Team Leader.",
    role: "Team Leader",
    rarity: "rare",
    gradient: "from-rose-500/25 via-orange-500/15 to-amber-500/25",
    accent: "#fb7185",
    cover: "/projects/network-threat-classification/cover.webp",
    tech: ["Python", "scikit-learn", "Jupyter", "Pandas", "Machine Learning"],
    features: [
      "Supervised models (RF, SGD, Decision Tree)",
      "Unsupervised models (K-Means, Isolation Forest)",
      "Network-flow feature engineering",
      "Model comparison & metrics",
      "Reproducible notebooks",
    ],
    challenges: [
      "Preparing and normalizing high-dimensional network-flow features for both supervised and unsupervised models.",
      "Comparing models fairly on imbalanced traffic, where genuine threats are the rare class.",
      "Turning exploratory notebooks into a clear, reproducible pipeline the whole team could rerun.",
    ],
    architecture: [
      "Data pipeline: ingest network-flow data, clean, engineer features, split.",
      "A supervised track (Random Forest, SGD, Decision Tree) benchmarked against an unsupervised track (K-Means, Isolation Forest).",
      "Evaluation on precision / recall / F1 with the rare-threat class kept in focus.",
    ],
    lessons: [
      "On imbalanced data, accuracy lies — precision and recall tell the real story.",
      "Unsupervised methods catch what labels miss, and vice versa.",
      "A reproducible notebook is worth more than a one-off good result.",
    ],
    media: [],
    links: { github: `${GH}/network-threat-classification` },
    stats: [
      { label: "Role", value: "Team Leader" },
      { label: "Domain", value: "AI / ML" },
      { label: "Models", value: "5 compared" },
    ],
  },
  {
    id: "real-time-forum",
    title: "Real-Time Forum",
    tagline: "Single-page forum with live presence & private chat",
    description:
      "A single-page forum where posts, comments, reactions and private messages all update live. A Go backend (net/http) handles authentication and data over WebSockets, a vanilla-JS SPA renders the client with no framework, and SQLite stores everything. A Reboot 01 team project.",
    role: "Full-Stack Developer",
    rarity: "rare",
    gradient: "from-cyan-500/25 via-sky-500/15 to-blue-500/25",
    accent: "#22d3ee",
    cover: "/projects/real-time-forum/cover.webp",
    tech: ["Go", "WebSockets", "JavaScript", "SQLite", "HTML/CSS"],
    features: [
      "Single-page app (vanilla JS)",
      "Live posts & comments",
      "Private real-time chat",
      "Online presence",
      "Reactions",
      "Session auth",
    ],
    challenges: [
      "Building an SPA and client-side routing with no framework — just ES modules and the DOM.",
      "Tracking who's online and routing private messages to only the right sockets.",
      "Keeping the feed live without full reloads as posts and comments stream in.",
    ],
    architecture: [
      "Go net/http backend with a WebSocket hub for posts, comments and chat.",
      "A vanilla-JS single-page client with its own routing and state.",
      "SQLite persistence with session-based authentication.",
    ],
    lessons: [
      "You understand frameworks best right after living without one.",
      "Presence is a deceptively hard distributed-systems problem in miniature.",
      "Small, explicit state beats clever abstractions for a live UI.",
    ],
    media: [],
    links: { github: `${GH}/real-time-forum`, live: "https://real-time-forum-4ffa.onrender.com" },
    stats: [
      { label: "Backend", value: "Go" },
      { label: "Client", value: "Vanilla JS SPA" },
      { label: "Realtime", value: "WebSockets" },
    ],
  },
];

const PROJECT_ORDER = [
  "tilecraft-studio",
  "multiplayer-fps",
  "flux",
  "flutter-apps",
  "deserted-echoes",
  "phishguard-arena",
  "social-network",
  "clinic-management-system",
  "guidely",
  "bomberman-dom",
  "smart-road",
  "rt",
  "network-threat-classification",
  "real-time-forum",
  "localhost",
  "0-shell",
];

export const projects: Project[] = PROJECT_ORDER.map((id) => {
  const p = allProjects.find((x) => x.id === id);
  if (!p) throw new Error(`Unknown project ${id}`);
  return p;
});

export const rarityStyles: Record<
  Rarity,
  { label: string; chip: string; border: string; glow: string }
> = {
  legendary: {
    label: "Legendary",
    chip: "bg-purple-500/15 text-purple-300 border-purple-400/30",
    border: "hover:border-purple-400/50",
    glow: "hover:shadow-[0_0_60px_-12px_rgba(160,107,255,0.4)]",
  },
  epic: {
    label: "Epic",
    chip: "bg-blue-500/15 text-blue-300 border-blue-400/30",
    border: "hover:border-blue-400/50",
    glow: "hover:shadow-[0_0_60px_-12px_rgba(77,159,255,0.4)]",
  },
  rare: {
    label: "Rare",
    chip: "bg-cyan-500/15 text-cyan-300 border-cyan-400/30",
    border: "hover:border-cyan-400/50",
    glow: "hover:shadow-[0_0_60px_-12px_rgba(34,211,238,0.35)]",
  },
};

/* ============================================================
   EXPERIENCE TIMELINE — quest log
   ============================================================ */
export interface TimelineEntry {
  status: string;
  period: string;
  title: string;
  org: string;
  description: string;
  tags: string[];
}

export const timeline: TimelineEntry[] = [
  {
    status: "MAIN QUEST — ACTIVE",
    period: "2023 → JUN 2027",
    title: "B.ICT in Programming",
    org: "Bahrain Polytechnic",
    description:
      "Four-year bachelor focused on software engineering fundamentals — currently holding a 3.63 / 4.00 GPA while leading project teams on the side.",
    tags: ["Software Engineering", "GPA 3.63", "Team Leadership"],
  },
  {
    status: "PARALLEL QUEST — ACTIVE",
    period: "2025 → APR 2027",
    title: "Software Development Program",
    org: "Reboot 01 (01 Edu)",
    description:
      "Project-based, peer-driven and lecture-free: real software shipped under real deadlines. Where university theory turns into production instinct — in Go, JavaScript and full-stack web.",
    tags: ["Project-Based", "Peer Learning", "Full-Stack"],
  },
  {
    status: "INDUSTRY QUEST — CLEARED",
    period: "SEP → DEC 2026",
    title: "Software Developer — CLP Placement",
    org: "973 Labs · Manama, Bahrain",
    description:
      "12-week Co-operative Learning Project: released Tilecraft Studio v1.0 (Vue 3, Go, PostgreSQL, Docker), built the API and Claude MCP integration for the lab's internal LabMap tool, and shipped PhishGuard Arena for a live university cybersecurity event.",
    tags: ["Go", "ASP.NET Core", "Docker", "MCP"],
  },
  {
    status: "SIDE QUEST — CLEARED",
    period: "REBOOT 01",
    title: "Flutter Piscine — 11 Apps",
    org: "Cross-platform mobile · Dart",
    description:
      "Eleven Flutter apps — 2048, a sensor-driven sky map, quiz, movie browser, maps, BLoC counter and more — each with a live web build and an Android APK.",
    tags: ["Flutter", "Dart", "BLoC"],
  },
  {
    status: "RANKED MATCH — S TIER",
    period: "iOS PROJECT",
    title: "Team Leader — Flux",
    org: "iOS Services Marketplace · Swift",
    description:
      "Led a six-person team building a native iOS services marketplace: auth, provider portfolios, bookings, in-app chat and admin tools on Swift, UIKit, Firebase and Cloudinary. Final grade: A+.",
    tags: ["Swift", "Firebase", "Grade A+"],
  },
  {
    status: "BOSS FIGHT — CLEARED",
    period: "UNITY PROJECT",
    title: "Team Leader — Deserted Echoes",
    org: "2D Action-RPG · Unity 6",
    description:
      "Directed a six-person team building a 2D action-RPG: multi-level gameplay, real-time combat and boss encounters in hand-crafted pixel art, coordinated against a shared Game Design Document.",
    tags: ["Unity", "C#", "Leadership"],
  },
  {
    status: "CO-OP CAMPAIGN — CLEARED",
    period: "REBOOT 01",
    title: "Team Leader — Social Network",
    org: "Full-Stack Platform · Go + Vue",
    description:
      "Shipped a Facebook-style platform: profiles, groups, a follow system and real-time chat and notifications — Go backend, Vue 3 front end, WebSockets and SQLite, fully Dockerized.",
    tags: ["Go", "Vue 3", "WebSockets"],
  },
  {
    status: "SIDE QUEST — CLEARED",
    period: "REBOOT 01",
    title: "Core Developer — Bomberman DOM",
    org: "Real-Time Multiplayer Browser Game",
    description:
      "Co-built a custom JavaScript framework, then shipped a 60fps 2–4 player game on top of it — lobby, power-ups, chat and a hand-written Node WebSocket server for netcode.",
    tags: ["JavaScript", "WebSockets", "Architecture"],
  },
];

/* ============================================================
   ACHIEVEMENTS — unlockable trophies
   ============================================================ */
export interface Achievement {
  id: string;
  title: string;
  description: string;
  rarity: Rarity | "common";
  xp: number;
}

export const achievements: Achievement[] = [
  { id: "flawless", title: "Flawless Victory", description: "Earned an A+ leading the Flux iOS marketplace app", rarity: "legendary", xp: 500 },
  { id: "party-leader", title: "Party Leader", description: "Led three project teams — Flux, Deserted Echoes & Social Network", rarity: "legendary", xp: 400 },
  { id: "world-builder", title: "World Builder", description: "Shipped a 2D action-RPG in Unity 6 with a six-person team", rarity: "epic", xp: 350 },
  { id: "framework-forger", title: "Framework Forger", description: "Built a JavaScript framework from scratch, then a 60fps game on it", rarity: "epic", xp: 300 },
  { id: "netcode", title: "Netcode Initiate", description: "Real-time multiplayer, chat & notifications synced over WebSockets", rarity: "epic", xp: 250 },
  { id: "industry", title: "Industry Ready", description: "Completed a 12-week CLP placement at 973 Labs and shipped three products", rarity: "legendary", xp: 450 },
  { id: "polyglot", title: "Polyglot", description: "Shipped projects in Go, Rust, Dart, C#, Swift, JavaScript, Python, Java and SQL", rarity: "epic", xp: 300 },
  { id: "ctf", title: "Flag Captured", description: "Competes in Capture The Flag (CTF) cybersecurity events", rarity: "rare", xp: 200 },
  { id: "scholar", title: "Scholar", description: "Holding a 3.63 / 4.00 GPA at Bahrain Polytechnic", rarity: "rare", xp: 200 },
  { id: "valedictorian", title: "Top of the Class", description: "Finished high school (Scientific Track) with a 97.4% GPA", rarity: "rare", xp: 150 },
];

/* ============================================================
   GAME DEV JOURNEY — level progression
   ============================================================ */
export interface JourneyLevel {
  level: string;
  title: string;
  description: string;
  unlocked: boolean;
}

export const journey: JourneyLevel[] = [
  {
    level: "01",
    title: "Tutorial Island",
    description:
      "First lines of code. The moment a sprite moved because I told it to — and the realization that software is a world you can build, not just use.",
    unlocked: true,
  },
  {
    level: "02",
    title: "Choosing the Class",
    description:
      "Committed to the programmer build: enrolled in B.ICT Programming at Bahrain Polytechnic and started stacking fundamentals — algorithms, databases, systems.",
    unlocked: true,
  },
  {
    level: "03",
    title: "Joining the Guild",
    description:
      "Entered Reboot 01 — a peer-driven program where you learn by shipping. Real deadlines, real teammates, real code review, in Go and JavaScript.",
    unlocked: true,
  },
  {
    level: "04",
    title: "Leading the Party",
    description:
      "Took the team-leader seat: an A+ iOS marketplace (Flux), a Unity action-RPG (Deserted Echoes) and a full-stack social platform — three teams, all delivered.",
    unlocked: true,
  },
  {
    level: "05",
    title: "Multiplayer Unlocked",
    description:
      "Bomberman DOM: built the framework, then built the game. Real-time netcode at 60fps using nothing but DOM nodes — the hardest performance fight yet.",
    unlocked: true,
  },
  {
    level: "??",
    title: "The Next Zone",
    description:
      "2027: graduation. Target — a software engineering team where I can build products people rely on. This slot is reserved for your company's logo.",
    unlocked: false,
  },
];

/* ============================================================
   PHILOSOPHY
   ============================================================ */
export interface Principle {
  num: string;
  title: string;
  description: string;
}

export const philosophy: Principle[] = [
  {
    num: "01",
    title: "User First",
    description:
      "Every technical decision serves the person on the other side of the screen. Architecture, tooling, cleverness — all invisible; the experience is not.",
  },
  {
    num: "02",
    title: "Performance Is a Feature",
    description:
      "A fast product is a promise, not a stretch goal. I profile before I guess, and I treat a dropped frame or a slow query as a bug, not a detail.",
  },
  {
    num: "03",
    title: "Ship. Learn. Iterate.",
    description:
      "A finished small thing teaches more than an unfinished masterpiece. Momentum beats perfection — polish comes from iteration, not hesitation.",
  },
  {
    num: "04",
    title: "Code Is Craft",
    description:
      "Readable systems outlive clever hacks. I write for the teammate who inherits the code — because half the time, that teammate is future me.",
  },
];

/* ============================================================
   STATS
   ============================================================ */
export interface Stat {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
  sub: string;
}

export const stats: Stat[] = [
  { value: 3.63, decimals: 2, label: "GPA", sub: "of 4.00 — Bahrain Polytechnic" },
  { value: 3, label: "Teams Led", sub: "as team leader — all delivered" },
  { value: 65, suffix: "+", label: "Repositories", sub: "60+ projects shipped on GitHub" },
  { value: 9, label: "Languages", sub: "Go · Rust · Dart · C# · Swift · JS · Python · Java · SQL" },
];
