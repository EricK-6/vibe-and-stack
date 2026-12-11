SB.cat({ id: "ai-api", layer: "ai", name: "AI Models & APIs", pick: "many",
  what: "Hosted AI models you call over an API to chat, write, summarize, see images or speak. No machine-learning knowledge is needed to start.",
  analogy: "Hiring an expert on call instead of training one yourself." }, [
  ["openai", "OpenAI API (GPT)", "s:openai|d:openai", "GPT models for chat, text, images and speech through a simple API.", 1, 1],
  ["claude", "Anthropic Claude API", "s:anthropic|s:claude", "Claude models for chat, coding, analysis and agents, with long context and tool use.", 1, 1],
  ["gemini", "Google Gemini API", "s:googlegemini", "Google's multimodal models (text, images, video, audio) through an API.", 1, 1],
  ["mistral", "Mistral AI", "s:mistralai", "European AI lab offering fast open-weight and commercial models.", 2, 0],
  ["llama", "Meta Llama", "s:meta", "Open-weight models you can run yourself or through cloud providers.", 2, 0],
  ["deepseek", "DeepSeek", "s:deepseek|g:🐋", "Open-weight reasoning and coding models.", 2, 0],
  ["cohere", "Cohere", "s:cohere|g:🔷", "Enterprise models specialized in search, embeddings and reranking.", 2, 0],
  ["huggingface", "Hugging Face", "d:huggingface|s:huggingface", "The 'GitHub of AI': thousands of open models and datasets, plus hosted inference.", 2, 1],
  ["ollama", "Ollama", "d:ollama|s:ollama", "Run open models (Llama, Mistral, Gemma…) on your own computer with one command.", 1, 0],
  ["replicate", "Replicate", "s:replicate", "Run thousands of open-source AI models (images, audio, video) through an API.", 1, 0],
  ["bedrock", "Amazon Bedrock", "d:amazonwebservices", "Use many foundation models (Claude, Llama, Titan and more) inside AWS.", 2, 0, "aws"],
  ["vertex", "Google Vertex AI", "d:googlecloud", "Google Cloud's platform for using and training AI models.", 3, 0, "gcp"],
  ["azure-openai", "Azure AI Foundry (OpenAI)", "d:azure", "Use OpenAI and other models with Azure's enterprise security.", 2, 0, "azure"],
  ["elevenlabs", "ElevenLabs", "s:elevenlabs", "Realistic AI voices and text-to-speech.", 1, 0],
  ["stability", "Stability AI", "s:stabilityai|g:🎨", "Image generation models such as Stable Diffusion.", 2, 0]
]);

SB.cat({ id: "llm-tools", layer: "ai", name: "LLM App & Agent Tooling", pick: "many",
  what: "Frameworks that help you build on top of language models: chat UIs, retrieval over your documents (RAG), agents that use tools, and monitoring.",
  analogy: "The workbench where you connect the expert to your company's files and tools." }, [
  ["aisdk", "Vercel AI SDK", "d:vercel", "TypeScript toolkit for streaming chat UIs and calling any AI model.", 1, 1, "fe:js,be:js"],
  ["langchain", "LangChain", "s:langchain|d:langchain", "Framework for LLM apps with chains, agents, tools and retrieval (Python and JS).", 2, 1],
  ["langgraph", "LangGraph", "s:langgraph|s:langchain", "Build stateful, multi-step AI agents as graphs.", 3, 0],
  ["llamaindex", "LlamaIndex", "s:llamaindex|g:🦙", "Connect your documents and data to LLMs for retrieval-augmented generation (RAG).", 2, 0],
  ["mcp", "Model Context Protocol (MCP)", "s:modelcontextprotocol|g:🔌", "Open standard for connecting AI assistants to tools and data sources.", 2, 1],
  ["crewai", "CrewAI", "s:crewai|g:👥", "Orchestrate teams of role-playing AI agents.", 2, 0],
  ["semantickernel", "Semantic Kernel", "g:🧠", "Microsoft's SDK for adding LLMs to C#, Python and Java apps.", 3, 0],
  ["haystack", "Haystack", "s:haystack|g:🌾", "Open-source framework for search and RAG pipelines.", 2, 0],
  ["dspy", "DSPy", "g:🧪", "Program LLMs instead of prompting them, and optimize prompts automatically.", 3, 0],
  ["langfuse", "Langfuse", "s:langfuse|g:🪢", "Open-source LLM observability: traces, costs and evaluations.", 2, 0],
  ["langsmith", "LangSmith", "s:langchain", "Trace, test and evaluate LLM applications.", 2, 0]
]);

SB.cat({ id: "vectordb", layer: "ai", name: "Vector Database", pick: "many",
  what: "Stores 'embeddings' (lists of numbers that capture meaning) so you can search by meaning instead of exact words. This is the heart of RAG chatbots.",
  analogy: "A library sorted by topic and feeling instead of alphabetically." }, [
  ["pinecone", "Pinecone", "s:pinecone|g:🌲", "Fully managed vector database for semantic search and RAG.", 1, 1],
  ["pgvector", "pgvector", "d:postgresql", "Store and search vectors right inside PostgreSQL.", 2, 1, "postgresql,supabase,neon"],
  ["weaviate", "Weaviate", "s:weaviate|g:🔷", "Open-source vector database with built-in hybrid search.", 2, 0],
  ["qdrant", "Qdrant", "s:qdrant|g:🔺", "Fast open-source vector search engine written in Rust.", 2, 0],
  ["milvus", "Milvus", "s:milvus", "Open-source vector database built for billions of vectors.", 3, 0],
  ["chroma", "Chroma", "s:chroma|g:🎨", "Simple open-source embedding database, great for prototyping RAG.", 1, 0],
  ["faiss", "FAISS", "s:meta", "Meta's library for very fast similarity search over vectors.", 3, 0],
  ["lancedb", "LanceDB", "s:lancedb|g:🗡️", "Serverless, embedded vector database for multimodal AI.", 2, 0]
]);

SB.cat({ id: "ml", layer: "ai", name: "ML & Data Science Frameworks", pick: "many",
  what: "Libraries to analyze data and train your own machine-learning models. Most of them are Python-based.",
  analogy: "A science lab where you train your own expert from examples." }, [
  ["numpy", "NumPy", "d:numpy", "Fast arrays and math for Python. The foundation of the data stack.", 1, 1],
  ["pandas", "pandas", "d:pandas", "Load, clean and analyze tables of data in Python, like Excel in code.", 1, 1],
  ["polars", "Polars", "s:polars", "Very fast DataFrame library written in Rust.", 2, 0],
  ["jupyter", "Jupyter", "d:jupyter", "Interactive notebooks that mix code, charts and notes. Great for learning and experiments.", 1, 1],
  ["colab", "Google Colab", "d:googlecolab|s:googlecolab", "Free Jupyter notebooks in the cloud with GPUs.", 1, 0],
  ["matplotlib", "Matplotlib", "d:matplotlib", "Python's classic plotting library.", 1, 0],
  ["sklearn", "scikit-learn", "d:scikitlearn", "Classic machine learning in Python: classification, regression and clustering.", 2, 1],
  ["xgboost", "XGBoost", "g:🌳", "Gradient-boosting library that wins many competitions on tabular data.", 3, 0],
  ["pytorch", "PyTorch", "d:pytorch", "The most popular deep-learning framework for research and production.", 3, 1],
  ["tensorflow", "TensorFlow", "d:tensorflow", "Google's end-to-end platform for building and deploying ML models.", 3, 1],
  ["keras", "Keras", "d:keras", "High-level, beginner-friendly API for building neural networks.", 2, 0],
  ["jax", "JAX", "s:jax|g:🧮", "High-performance numerical computing and ML research library from Google.", 3, 0],
  ["transformers", "HF Transformers", "d:huggingface|s:huggingface", "Download and use state-of-the-art pretrained models in a few lines.", 2, 0],
  ["tfjs", "TensorFlow.js", "d:tensorflow", "Run machine-learning models in the browser or in Node.js.", 2, 0, "fe:js,be:js"],
  ["opencv", "OpenCV", "d:opencv", "Computer vision library for image and video processing.", 2, 0],
  ["spacy", "spaCy", "s:spacy", "Industrial-strength natural language processing in Python.", 2, 0],
  ["onnx", "ONNX", "s:onnx", "Open format to move models between frameworks and run them fast anywhere.", 3, 0],
  ["mlflow", "MLflow", "s:mlflow", "Track experiments, then package and deploy ML models.", 2, 0],
  ["wandb", "Weights & Biases", "s:weightsandbiases", "Experiment tracking and model monitoring for ML teams.", 2, 0],
  ["kubeflow", "Kubeflow", "s:kubeflow", "Machine-learning workflows on Kubernetes.", 3, 0, "k8s"],
  ["streamlit", "Streamlit", "d:streamlit|s:streamlit", "Turn Python scripts into shareable data apps and demos.", 1, 0],
  ["gradio", "Gradio", "s:gradio", "Build quick web UIs for ML models in Python.", 1, 0]
]);

SB.cat({ id: "cloud", layer: "infra", name: "Cloud Provider", pick: "one",
  what: "A cloud provider rents you computers, databases and hundreds of managed services by the hour. Many services only exist on one cloud, so this choice matters.",
  analogy: "The city where you rent land: each has its own utilities and rules." }, [
  ["aws", "Amazon Web Services (AWS)", "d:amazonwebservices|s:amazonwebservices", "The largest cloud provider, with 200+ services: servers, databases, storage, AI and more.", 2, 1],
  ["gcp", "Google Cloud (GCP)", "d:googlecloud", "Google's cloud, strong in data analytics, Kubernetes and AI.", 2, 1],
  ["azure", "Microsoft Azure", "d:azure", "Microsoft's cloud, popular with enterprises and .NET teams.", 2, 1],
  ["oci", "Oracle Cloud (OCI)", "d:oracle", "Oracle's cloud with a generous always-free tier and strong database offerings.", 3, 0],
  ["ibmcloud", "IBM Cloud", "s:ibmcloud|s:ibm", "IBM's cloud for enterprise, hybrid cloud and mainframe workloads.", 3, 0],
  ["alibaba", "Alibaba Cloud", "s:alibabacloud", "The leading cloud provider in China and much of Asia.", 2, 0],
  ["digitalocean", "DigitalOcean", "d:digitalocean", "Developer-friendly cloud with simple pricing: Droplets (VMs), managed databases and Kubernetes.", 1, 1],
  ["linode", "Akamai Cloud (Linode)", "d:linode|s:linode", "Simple, affordable virtual servers, now part of Akamai.", 1, 0],
  ["hetzner", "Hetzner", "s:hetzner", "Very affordable European servers and cloud.", 1, 0],
  ["vultr", "Vultr", "s:vultr", "Global cloud servers, bare metal and GPUs at low prices.", 1, 0],
  ["ovh", "OVHcloud", "s:ovh", "Large European cloud and dedicated server provider.", 1, 0]
]);

SB.cat({ id: "compute", layer: "infra", name: "Compute & Serverless", pick: "many",
  what: "Where your backend code actually runs: virtual machines you manage, containers, or serverless functions that run only when called.",
  analogy: "Owning a car, leasing one, or taking a taxi only when you need a ride." }, [
  ["ec2", "Amazon EC2", "s:amazonec2|d:amazonwebservices", "Rent virtual servers of any size on AWS.", 2, 1, "aws"],
  ["lambda", "AWS Lambda", "s:awslambda|d:amazonwebservices", "Run code without servers and pay only when a function runs.", 2, 1, "aws"],
  ["ecs", "Amazon ECS / Fargate", "s:amazonecs|d:amazonwebservices", "Run Docker containers on AWS without managing Kubernetes.", 3, 0, "aws;docker"],
  ["eks", "Amazon EKS", "s:amazoneks|d:amazonwebservices", "Managed Kubernetes on AWS.", 3, 0, "aws", "k8s"],
  ["beanstalk", "AWS Elastic Beanstalk", "d:amazonwebservices", "Upload your app and AWS handles servers, scaling and load balancing.", 2, 0, "aws"],
  ["gce", "Google Compute Engine", "d:googlecloud", "Virtual machines on Google Cloud.", 2, 0, "gcp"],
  ["cloudrun", "Google Cloud Run", "d:googlecloud", "Run any container serverlessly. It scales to zero when nobody is using it.", 1, 1, "gcp"],
  ["gcf", "Cloud Run functions", "d:googlecloud", "Google's event-driven serverless functions (formerly Cloud Functions).", 2, 0, "gcp"],
  ["appengine", "Google App Engine", "d:googlecloud", "Fully managed platform for web apps on Google Cloud.", 1, 0, "gcp"],
  ["gke", "Google Kubernetes Engine (GKE)", "d:googlecloud", "Managed Kubernetes on Google Cloud.", 3, 0, "gcp", "k8s"],
  ["azure-vm", "Azure Virtual Machines", "d:azure", "Windows and Linux virtual machines on Azure.", 2, 0, "azure"],
  ["appservice", "Azure App Service", "d:azure", "Managed hosting for web apps and APIs on Azure.", 1, 0, "azure"],
  ["azure-functions", "Azure Functions", "d:azure|s:azurefunctions", "Event-driven serverless functions on Azure.", 2, 0, "azure"],
  ["aks", "Azure Kubernetes Service (AKS)", "d:azure", "Managed Kubernetes on Azure.", 3, 0, "azure", "k8s"],
  ["droplets", "DigitalOcean Droplets", "d:digitalocean", "Simple Linux virtual machines that are ready in under a minute.", 1, 0, "digitalocean"],
  ["do-apps", "DigitalOcean App Platform", "d:digitalocean", "Deploy from Git without managing servers.", 1, 0, "digitalocean"],
  ["vps", "Plain VPS / Bare Metal", "g:🖥️", "Rent a Linux server and set everything up yourself. Cheapest and most control, but the most work.", 2, 0]
]);

SB.cat({ id: "hosting", layer: "infra", name: "Hosting & Deployment Platform", pick: "many",
  what: "Platforms that take your code from Git and put it online with HTTPS, previews and scaling handled for you. The easiest path for beginners.",
  analogy: "A serviced apartment: move in with your bags, everything else is handled." }, [
  ["vercel", "Vercel", "d:vercel", "Push to Git and your frontend (especially Next.js) is live worldwide in seconds.", 1, 1],
  ["netlify", "Netlify", "d:netlify", "Easy hosting for static sites and frontends, with forms, functions and deploy previews.", 1, 1],
  ["cf-pages", "Cloudflare Pages", "s:cloudflarepages|d:cloudflare", "Fast global hosting for static sites and full-stack apps.", 1, 0],
  ["cf-workers", "Cloudflare Workers", "d:cloudflareworkers|s:cloudflareworkers|d:cloudflare", "Run serverless code in 300+ locations near your users.", 2, 0],
  ["render", "Render", "s:render", "Modern platform to deploy web services, databases and cron jobs from Git.", 1, 0],
  ["railway", "Railway", "d:railway|s:railway", "Deploy apps and databases in a few clicks with usage-based pricing.", 1, 0],
  ["flyio", "Fly.io", "s:flydotio", "Run apps in containers close to users around the world.", 2, 0],
  ["heroku", "Heroku", "d:heroku", "Pioneer of 'git push to deploy'. Simple, but it no longer has a free tier.", 1, 0],
  ["ghpages", "GitHub Pages", "d:github", "Free hosting for static websites straight from a GitHub repository.", 1, 1, "github"],
  ["firebase-hosting", "Firebase Hosting", "d:firebase", "Fast, secure hosting for web apps, part of Firebase.", 1, 0, "firebase"],
  ["deno-deploy", "Deno Deploy", "d:denojs|s:deno", "Serverless hosting for Deno apps at the edge.", 2, 0, "deno"],
  ["coolify", "Coolify", "s:coolify|g:🧊", "Open-source, self-hosted alternative to Heroku and Vercel on your own server.", 2, 0]
]);

SB.cat({ id: "containers", layer: "infra", name: "Containers & Orchestration", pick: "many",
  what: "A container packages your app with everything it needs so it runs the same everywhere. Orchestrators run and heal many containers across many machines.",
  analogy: "Shipping containers, and the port crane system that moves thousands of them." }, [
  ["docker", "Docker", "d:docker", "Packages your app with everything it needs into a container that runs the same everywhere.", 2, 1],
  ["docker-compose", "Docker Compose", "d:docker", "Define and run multi-container setups (app + database + cache) with one YAML file.", 1, 1, "docker"],
  ["podman", "Podman", "d:podman", "Daemonless, Docker-compatible container engine.", 2, 0],
  ["kubernetes", "Kubernetes", "d:kubernetes", "Runs and scales containers across many machines automatically. Powerful but complex.", 3, 1, "", "k8s"],
  ["k3s", "K3s", "s:k3s|d:kubernetes", "Lightweight Kubernetes for small servers, edge and IoT.", 2, 0, "", "k8s"],
  ["minikube", "minikube / kind", "d:kubernetes", "Run a small Kubernetes cluster on your laptop for learning.", 2, 0, "", "k8s"],
  ["openshift", "Red Hat OpenShift", "d:openshift|s:redhatopenshift", "Enterprise Kubernetes platform with developer tooling.", 3, 0, "", "k8s"],
  ["helm", "Helm", "d:helm", "Package manager for Kubernetes: install apps with charts.", 3, 0, "k8s"],
  ["rancher", "Rancher", "d:rancher", "Manage many Kubernetes clusters from one place.", 3, 0, "k8s"],
  ["nomad", "HashiCorp Nomad", "d:nomad|s:nomad", "A simpler orchestrator for containers and other workloads.", 3, 0],
  ["swarm", "Docker Swarm", "d:docker", "Docker's built-in, simpler clustering mode.", 2, 0, "docker"],
  ["portainer", "Portainer", "s:portainer", "Web UI to manage Docker and Kubernetes environments.", 1, 0, "docker"]
]);

SB.cat({ id: "iac", layer: "infra", name: "Infrastructure as Code & Config", pick: "many",
  what: "Describe servers, networks and databases in code files, so you can create, copy or destroy whole environments with one command.",
  analogy: "Blueprints the builders follow exactly, every single time." }, [
  ["terraform", "Terraform", "d:terraform", "Describe your cloud infrastructure as code and create it with one command. Works with every cloud.", 2, 1, "", "", "opentofu"],
  ["opentofu", "OpenTofu", "d:opentofu|s:opentofu", "Open-source fork of Terraform under the Linux Foundation.", 2, 0],
  ["pulumi", "Pulumi", "d:pulumi", "Infrastructure as code using real languages like TypeScript, Python and Go.", 2, 0],
  ["cloudformation", "AWS CloudFormation", "s:awscloudformation|d:amazonwebservices", "AWS's native infrastructure-as-code service (YAML or JSON).", 3, 0, "aws"],
  ["cdk", "AWS CDK", "d:amazonwebservices", "Define AWS infrastructure in TypeScript, Python, Java or C#.", 2, 0, "aws"],
  ["bicep", "Azure Bicep", "d:azure", "Azure's concise infrastructure-as-code language.", 2, 0, "azure"],
  ["sst", "SST", "s:sst|g:🧱", "Build full-stack apps on AWS with infrastructure defined in TypeScript.", 2, 0, "aws"],
  ["serverless-fw", "Serverless Framework", "s:serverless", "Deploy serverless functions and their resources with simple config.", 2, 0],
  ["ansible", "Ansible", "d:ansible", "Automate server setup and configuration with simple YAML playbooks.", 2, 1],
  ["chef", "Chef", "d:chef", "Configuration management where server setup is written as Ruby code.", 3, 0],
  ["puppet", "Puppet", "d:puppet", "Configuration management that keeps thousands of servers in a declared state.", 3, 0],
  ["salt", "Salt", "s:saltproject|d:saltstack", "Event-driven automation and configuration management.", 3, 0],
  ["crossplane", "Crossplane", "d:crossplane|s:crossplane", "Manage cloud resources through Kubernetes.", 3, 0, "k8s"],
  ["packer", "Packer", "d:packer", "Build identical machine images for multiple platforms.", 3, 0],
  ["vagrant", "Vagrant", "d:vagrant", "Create reproducible development virtual machines.", 2, 0]
]);

SB.cat({ id: "cicd", layer: "infra", name: "CI/CD", pick: "many",
  what: "Continuous Integration runs your tests on every change. Continuous Delivery ships passing code to users automatically.",
  analogy: "An assembly line with quality inspectors before anything leaves the factory." }, [
  ["gha", "GitHub Actions", "d:githubactions", "Automate tests and deploys inside GitHub with YAML workflows.", 1, 1, "github"],
  ["gitlab-ci", "GitLab CI/CD", "d:gitlab", "Pipelines built into GitLab.", 2, 0, "gitlab"],
  ["bitbucket-pipelines", "Bitbucket Pipelines", "d:bitbucket", "CI/CD built into Bitbucket.", 2, 0, "bitbucket"],
  ["jenkins", "Jenkins", "d:jenkins", "The classic self-hosted automation server with thousands of plugins.", 3, 1],
  ["circleci", "CircleCI", "d:circleci", "Fast hosted CI/CD with strong caching.", 2, 0],
  ["travis", "Travis CI", "d:travis", "One of the original hosted CI services.", 2, 0],
  ["azure-pipelines", "Azure Pipelines", "d:azuredevops", "CI/CD from Azure DevOps for any language and platform.", 2, 0],
  ["teamcity", "TeamCity", "d:teamcity", "JetBrains' CI/CD server.", 2, 0],
  ["buildkite", "Buildkite", "s:buildkite", "Hybrid CI: hosted dashboard, pipelines run on your own machines.", 2, 0],
  ["codepipeline", "AWS CodePipeline", "d:amazonwebservices", "Managed delivery pipelines on AWS.", 2, 0, "aws"],
  ["cloudbuild", "Google Cloud Build", "d:googlecloud", "Serverless CI/CD on Google Cloud.", 2, 0, "gcp"],
  ["argocd", "Argo CD", "d:argocd|s:argo", "GitOps: keeps your Kubernetes cluster in sync with what is in Git.", 3, 0, "k8s"],
  ["flux", "Flux", "d:flux|s:flux", "GitOps continuous delivery for Kubernetes.", 3, 0, "k8s"],
  ["tekton", "Tekton", "s:tekton|d:kubernetes", "Kubernetes-native CI/CD building blocks.", 3, 0, "k8s"],
  ["spinnaker", "Spinnaker", "s:spinnaker", "Multi-cloud continuous delivery platform created at Netflix.", 3, 0]
]);

SB.cat({ id: "collab", layer: "infra", name: "Version Control & Teamwork", pick: "many",
  what: "Git tracks every change to your code. Hosting platforms and project tools help teams review code, plan work and talk.",
  analogy: "Save points in a game, plus the team's shared planning board." }, [
  ["git", "Git", "d:git", "Tracks every change to your code so you can undo, branch and collaborate. Essential.", 1, 1],
  ["github", "GitHub", "d:github", "Hosts Git repositories with pull requests, issues, code review and Actions.", 1, 1],
  ["gitlab", "GitLab", "d:gitlab", "All-in-one DevOps platform: repositories, CI/CD, registry and more. Can be self-hosted.", 1, 0],
  ["bitbucket", "Bitbucket", "d:bitbucket", "Atlassian's Git hosting that integrates with Jira.", 1, 0],
  ["gitea", "Gitea", "d:gitea", "Lightweight, self-hosted Git service.", 2, 0],
  ["jira", "Jira", "d:jira", "Plan and track tasks, bugs and sprints for software teams.", 1, 1],
  ["linear", "Linear", "s:linear", "Fast, streamlined issue tracker loved by startups.", 1, 0],
  ["trello", "Trello", "d:trello", "Simple Kanban boards for organizing tasks.", 1, 0],
  ["confluence", "Confluence", "d:confluence", "Team wiki for documentation and specs.", 1, 0],
  ["notion", "Notion", "d:notion", "Docs, wikis and project boards in one flexible workspace.", 1, 1],
  ["slack", "Slack", "d:slack", "Team chat with channels and integrations such as deploy alerts and bots.", 1, 1],
  ["discord", "Discord", "d:discordjs|s:discord", "Voice and text chat, popular for open-source and gaming communities.", 1, 0]
]);
