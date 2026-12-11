/* Core definitions: layers + helper used by every data file.
   Item tuple: [id, name, iconSpec, description, level(1-3), popular(0/1), needs, provides, conflicts]
   - needs:     "a,b;c"  => (a OR b) AND c   (tokens are item ids or tags)
   - provides:  "tag1,tag2" extra tags this item satisfies (it always provides its own id)
   - conflicts: "id1,id2" items that can never be combined with this one
   - iconSpec:  "d:devicon-name|s:simpleicons-slug|g:emoji" candidates, tried in order */
window.SB = {
  layers: [
    { id: "client", name: "Client & Web UI", short: "Client", color: "#7048e8", emoji: "🖥️",
      intro: "Everything a person sees and touches in the browser. Think of it as the shop window and the counter of your product.",
      tip: "Most web projects pick one language, one framework and one styling approach here." },
    { id: "apps", name: "Mobile, Desktop & Games", short: "Apps", color: "#d6336c", emoji: "📱",
      intro: "Apps that live on phones, computers and consoles instead of inside a browser tab.",
      tip: "Skip this layer if you are only building a website." },
    { id: "server", name: "Server & APIs", short: "Server", color: "#1c7ed6", emoji: "⚙️",
      intro: "The brain of your product. It runs business rules, checks who is logged in, and answers requests from the client through an API.",
      tip: "Choose a language first, then a framework that is written in that language." },
    { id: "data", name: "Data & Storage", short: "Data", color: "#e8590c", emoji: "🗄️",
      intro: "Your product's memory: databases, caches, search indexes, files and event streams.",
      tip: "Start with one solid database (PostgreSQL is a safe default). Add caches and queues only when you need them." },
    { id: "ai", name: "AI & Machine Learning", short: "AI", color: "#2f9e44", emoji: "🧠",
      intro: "Add intelligence: large language models, machine-learning frameworks and semantic (meaning-based) search.",
      tip: "Calling a hosted model API is the easiest way to start. Training your own models is advanced." },
    { id: "infra", name: "Cloud & DevOps", short: "Cloud", color: "#0c8599", emoji: "☁️",
      intro: "Where your software runs and how it gets there: clouds, servers, containers, automation and teamwork.",
      tip: "Beginners can start with a simple hosting platform (like Vercel or Render) instead of a full cloud." },
    { id: "quality", name: "Quality, Tools & Security", short: "Quality", color: "#495057", emoji: "🛡️",
      intro: "Make sure it works, stays fast and stays safe, plus the editors you write code in.",
      tip: "Even small projects benefit from one test tool and one error tracker." },
    { id: "services", name: "Third-party Services", short: "Services", color: "#c2255c", emoji: "🧩",
      intro: "Ready-made services you plug in instead of building them yourself: payments, email, analytics and content.",
      tip: "Buying these as services saves months of work and security headaches." },
    { id: "special", name: "Specialized Domains", short: "Special", color: "#6741d9", emoji: "🚀",
      intro: "Niche worlds with their own toolchains: connected hardware (IoT) and blockchains (Web3).",
      tip: "Only needed if your product lives in one of these domains." }
  ],
  cats: [],
  cat(meta, items) { this.cats.push(Object.assign({}, meta, { items })); }
};
