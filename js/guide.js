/* Beginner guidance: tag names, project types (which stages matter) and starter templates. */
SB.tagLabels = {
  "fe:js": "JavaScript or TypeScript (frontend)",
  "fe:ts": "TypeScript (frontend)",
  "fe:cs": "C# for the web (Blazor)",
  "fe:rust": "Rust compiled to WebAssembly",
  "be:js": "a JavaScript/TypeScript backend",
  "be:ts": "TypeScript on the backend",
  "jvm": "a JVM language (Java, Kotlin, Scala…)",
  "dotnet": "a .NET language (C# or F#)",
  "beam": "Elixir, Erlang or Gleam",
  "sql": "a SQL database",
  "k8s": "Kubernetes",
  "rn": "React Native or Expo",
  "graphql": "GraphQL"
};

SB.projectTypes = [
  { id: "website", emoji: "📰", label: "Website or blog", phrase: "a website or blog",
    cats: ["design", "web-basics", "meta", "styling", "cms", "hosting", "analytics", "collab", "storage"] },
  { id: "saas", emoji: "💻", label: "Web app / SaaS", phrase: "a web app (SaaS)",
    cats: ["design", "fe-lang", "fe-framework", "meta", "styling", "state", "be-lang", "be-framework", "api", "auth", "sql-db", "orm", "cache", "hosting", "cicd", "collab", "observability", "testing", "payments", "comms", "analytics"] },
  { id: "shop", emoji: "🛒", label: "Online store", phrase: "an online store",
    cats: ["design", "fe-framework", "meta", "styling", "cms", "payments", "sql-db", "search", "storage", "comms", "analytics", "hosting", "auth", "security"] },
  { id: "mobile", emoji: "📱", label: "Mobile app", phrase: "a mobile app",
    cats: ["design", "mobile", "mobile-tools", "baas", "auth", "api", "nosql", "sql-db", "storage", "comms", "analytics", "payments", "observability", "testing"] },
  { id: "desktop", emoji: "🖥️", label: "Desktop app", phrase: "a desktop app",
    cats: ["design", "fe-lang", "fe-framework", "styling", "state", "desktop", "sql-db", "testing", "cicd", "collab"] },
  { id: "game", emoji: "🎮", label: "Game", phrase: "a game",
    cats: ["design", "game", "graphics", "be-lang", "api", "cache", "nosql", "analytics", "payments", "collab"] },
  { id: "ai", emoji: "🤖", label: "AI / chatbot app", phrase: "an AI or chatbot app",
    cats: ["fe-framework", "meta", "styling", "be-lang", "be-framework", "ai-api", "llm-tools", "vectordb", "ml", "sql-db", "api", "auth", "hosting", "observability"] },
  { id: "data", emoji: "📊", label: "Data & analytics", phrase: "a data and analytics project",
    cats: ["be-lang", "be-tools", "sql-db", "warehouse", "pipelines", "messaging", "ml", "cloud", "iac", "observability"] },
  { id: "micro", emoji: "🧱", label: "APIs & microservices", phrase: "a set of APIs and microservices",
    cats: ["be-lang", "runtime", "be-framework", "api", "gateway", "auth", "sql-db", "nosql", "cache", "messaging", "containers", "cloud", "compute", "iac", "cicd", "observability", "testing", "security"] },
  { id: "iot", emoji: "📡", label: "IoT / hardware", phrase: "an IoT or hardware project",
    cats: ["iot", "be-lang", "api", "specialdb", "messaging", "cloud", "observability", "graphics"] },
  { id: "web3", emoji: "⛓️", label: "Web3 / blockchain", phrase: "a Web3 or blockchain app",
    cats: ["web3", "fe-lang", "fe-framework", "meta", "styling", "api", "hosting", "security"] }
];

SB.templates = [
  { id: "blog", emoji: "📝", name: "Personal blog", level: "Beginner",
    blurb: "Fast static site with Markdown posts, free hosting and simple analytics.",
    items: ["fe-ts", "astro", "tailwind", "markdown", "git", "github", "netlify", "plausible", "vscode"] },
  { id: "saas", emoji: "🚀", name: "SaaS web app", level: "Intermediate",
    blurb: "Popular full-stack TypeScript setup with login, payments, email and monitoring.",
    items: ["fe-ts", "react", "nextjs", "tailwind", "shadcn", "tanstack-query", "be-ts", "node", "rest", "clerk", "postgresql", "prisma", "redis", "vercel", "aws", "s3", "stripe", "resend", "posthog", "sentry", "git", "github", "gha", "vitest", "playwright"] },
  { id: "shop", emoji: "🛍️", name: "Online store", level: "Intermediate",
    blurb: "Headless commerce with search, image CDN and card payments.",
    items: ["fe-ts", "react", "nextjs", "tailwind", "be-ts", "node", "medusa", "postgresql", "redis", "meilisearch", "cloudinary", "stripe", "sendgrid", "ga", "vercel", "cloudflare-cdn", "git", "github"] },
  { id: "mobile", emoji: "📲", name: "Mobile app", level: "Beginner",
    blurb: "Expo app on Supabase, with subscriptions, push notifications and crash reports.",
    items: ["figma", "expo", "eas", "supabase", "supabase-auth", "revenuecat", "onesignal", "sentry", "posthog", "appstore", "playconsole", "git", "github"] },
  { id: "chat", emoji: "💬", name: "Real-time chat", level: "Intermediate",
    blurb: "WebSocket chat with a TypeScript backend, MongoDB and Redis.",
    items: ["fe-ts", "react", "vite", "tailwind", "zustand", "be-ts", "node", "fastify", "socketio", "websocket", "jwt", "mongodb", "mongoose", "redis", "docker", "docker-compose", "flyio", "git", "github", "gha", "sentry"] },
  { id: "ai", emoji: "🤖", name: "AI chatbot (RAG)", level: "Intermediate",
    blurb: "Chat over your own documents: Next.js UI, Python API, Claude and pgvector.",
    items: ["fe-ts", "react", "nextjs", "tailwind", "shadcn", "aisdk", "claude", "be-py", "fastapi", "sse", "langchain", "postgresql", "pgvector", "sqlalchemy", "clerk", "vercel", "docker", "gcp", "cloudrun", "langfuse", "git", "github"] },
  { id: "enterprise", emoji: "🏢", name: "Enterprise microservices", level: "Advanced",
    blurb: "Java services on Kubernetes with events, a service gateway, SSO and full observability.",
    items: ["fe-ts", "angular", "ngmaterial", "ngrx", "be-java", "openjdk", "spring", "spring-security", "spring-data", "maven", "rest", "grpc", "kong", "keycloak", "postgresql", "redis", "kafka", "elasticsearch", "docker", "kubernetes", "helm", "aws", "eks", "terraform", "argocd", "jenkins", "prometheus", "grafana", "otel", "jaeger", "junit", "sonarqube", "vault", "git", "gitlab", "jira"] },
  { id: "data", emoji: "📊", name: "Data platform", level: "Advanced",
    blurb: "Load data from your apps into a warehouse, transform it with SQL and build dashboards.",
    items: ["be-py", "pandas", "jupyter", "airflow", "dbt", "fivetran", "snowflake", "spark", "kafka", "metabase", "aws", "s3", "terraform", "git", "github", "gha", "datadog"] },
  { id: "game", emoji: "🎮", name: "Indie multiplayer game", level: "Intermediate",
    blurb: "Godot game with a small Node.js server for multiplayer and leaderboards.",
    items: ["godot", "be-ts", "node", "socketio", "websocket", "redis", "postgresql", "flyio", "git", "github", "trello", "sentry"] },
  { id: "iot", emoji: "🏠", name: "Smart home / IoT", level: "Intermediate",
    blurb: "ESP32 sensors sending MQTT messages to a Raspberry Pi, with time-series charts.",
    items: ["esp32", "micropython", "mqtt", "mosquitto", "raspberrypi", "nodered", "influxdb", "grafana", "be-py", "fastapi", "docker", "docker-compose", "tailscale"] }
];

/* Where each category sits in the final architecture diagram. */
SB.diagram = {
  client: { title: "Client", sub: "what users touch", cats: ["fe-lang", "fe-framework", "meta", "styling", "state", "graphics", "mobile", "desktop", "game", "web-basics", "tooling"] },
  edge: { title: "Edge & API", sub: "how requests arrive", cats: ["api", "gateway", "auth", "storage"] },
  server: { title: "Server", sub: "business logic", cats: ["be-lang", "runtime", "be-framework", "baas", "be-tools", "messaging"] },
  data: { title: "Data", sub: "memory of the system", cats: ["sql-db", "nosql", "specialdb", "orm", "cache", "search", "warehouse", "pipelines"] },
  ai: { title: "AI", sub: "intelligence", cats: ["ai-api", "llm-tools", "vectordb", "ml"] },
  services: { title: "External services", sub: "plugged in", cats: ["payments", "comms", "analytics", "cms", "mobile-tools"] },
  infra: { title: "Runs on", sub: "cloud & delivery", cats: ["cloud", "compute", "hosting", "containers", "iac", "cicd"] },
  ops: { title: "Quality & team", sub: "keeps it healthy", cats: ["testing", "observability", "security", "collab", "ide", "design"] },
  special: { title: "Specialized", sub: "domain toolchains", cats: ["iot", "web3"] }
};

// Questions to think through before picking anything in a layer.
// The point of the app: decide with reasons, instead of accepting whatever an AI suggests.
SB.questions = {
  client: [
    "Does this need to be found on Google? Then server rendering matters.",
    "Is it mostly static pages, or an app people use all day?",
    "Which language do you already know? That's usually the right one.",
  ],
  apps: [
    "Do people really need to install it, or would a website do?",
    "One codebase for iOS and Android, or the best possible feel on each?",
    "Does it need the camera, offline mode or push notifications?",
  ],
  server: [
    "Could a backend-as-a-service cover this, so you write no server at all?",
    "Who should be allowed to see or change each piece of data?",
    "Will other apps or partners call your API, or only your own front end?",
  ],
  data: [
    "Is your data made of clear relationships (users, orders), or loose documents?",
    "What would hurt more: losing data, or showing it a second late?",
    "Will you need full-text search, or will simple filters do?",
  ],
  ai: [
    "Does this feature actually need AI, or would a simple rule work?",
    "What happens when the model is wrong? Who checks it?",
    "Can you afford the per-request cost at 10× your users?",
  ],
  infra: [
    "Who will fix it at 3 a.m. if it goes down?",
    "Do you need servers at all, or will a hosting platform handle it?",
    "How do changes get from your laptop to production safely?",
  ],
  quality: [
    "How will you know something broke before your users tell you?",
    "Which part of the app would be worst to break? Test that first.",
    "Where do secrets like API keys live, and who can see them?",
  ],
  services: [
    "Is building this yourself really better than paying for a service?",
    "What happens to your app if this provider raises prices or shuts down?",
    "Which personal data are you sending to third parties?",
  ],
  special: [
    "Is this a hard requirement of the product, or just interesting tech?",
    "Can you prototype the riskiest part in a weekend first?",
    "Does it bring legal or hardware costs you haven't planned for?",
  ],
};
