export const PROFILE = {
  name: 'Prakash Reddy',
  role: 'AI Engineer',
  email: 'prakashreddyd1816@gmail.com',
  linkedin: 'https://www.linkedin.com/in/prakash-d-812251301/',
  photo: null,
}

export const CHAPTERS = [
  {
    id: 'jnana',
    alignment: 'right',
    focalPoint: '44% 54%',
    number: '01',
    name: 'Jnana',
    label: 'Knowledge',
    title: 'Intelligence grounded in knowledge.',
    description:
      'I build generative AI systems that move beyond fluent answers toward useful, traceable outcomes—combining foundation models, retrieval, evaluation, and careful prompt design.',
    image: '/images/jnana-knowledge.webp',
    imageAlt: 'An illuminated manuscript connected by a constellation-like knowledge network',
    tools: ['OpenAI GPT-4', 'Llama 2/3', 'Mistral', 'Hugging Face', 'PyTorch'],
  },
  {
    id: 'setu',
    alignment: 'left',
    focalPoint: '58% 54%',
    number: '02',
    name: 'Setu',
    label: 'The Bridge',
    title: 'A bridge between questions and evidence.',
    description:
      'My RAG workflows connect enterprise information to the people who need it—from ingestion and chunking to embeddings, retrieval, grounding, validation, and generation.',
    image: '/images/setu-rag.webp',
    imageAlt: 'A monumental bridge carrying a glowing retrieval network across a dark ocean',
    tools: ['LangChain', 'LlamaIndex', 'FAISS', 'Chroma', 'RAG'],
  },
  {
    id: 'astra',
    alignment: 'left',
    focalPoint: '66% 52%',
    number: '03',
    name: 'Astra',
    label: 'Precision',
    title: 'Systems engineered with precision.',
    description:
      'AI products still need dependable software foundations. I design reusable Python services, REST APIs, responsive React interfaces, and data layers that are clear, testable, and ready to evolve.',
    image: '/images/astra-engineering.webp',
    imageAlt: 'A ceremonial bow and arrow aligned over a detailed systems blueprint',
    tools: ['Python', 'FastAPI', 'Flask', 'React', 'PostgreSQL'],
  },
  {
    id: 'sanjeevani',
    alignment: 'right',
    layout: 'feature',
    focalPoint: '50% 42%',
    number: '04',
    name: 'Sanjeevani',
    label: 'Reliability',
    title: 'Reliability is part of the intelligence.',
    description:
      'I improve model behavior through evaluation, guardrails, validation, structured output, logging, and production troubleshooting—balancing accuracy, latency, and cost.',
    image: '/images/sanjeevani-reliability.webp',
    imageAlt: 'A luminous medicinal mountain garden encircled by protective validation rings',
    tools: ['Evaluation', 'Guardrails', 'Testing', 'Logging', 'Responsible AI'],
  },
  {
    id: 'pushpaka',
    alignment: 'left',
    focalPoint: '63% 50%',
    number: '05',
    name: 'Pushpaka',
    label: 'Scale',
    title: 'From prototype to production.',
    description:
      'I package and deploy AI services with the operational discipline they require, using cloud infrastructure, containers, automated delivery, and collaborative engineering practices.',
    image: '/images/pushpaka-cloud.webp',
    imageAlt: 'An elevated observatory city linked by glowing deployment paths above the clouds',
    tools: ['AWS', 'Docker', 'Kubernetes', 'GitHub Actions', 'CI/CD'],
  },
]

export const CAPABILITIES = [
  {
    title: 'Generative AI',
    description: 'RAG, prompt engineering, agentic workflows, model evaluation, PEFT, and LoRA.',
  },
  {
    title: 'Models & ML',
    description: 'OpenAI GPT-4, Llama, Mistral, BERT, PyTorch, TensorFlow, and scikit-learn.',
  },
  {
    title: 'Backend Systems',
    description: 'Python, FastAPI, Flask, Django, REST APIs, microservices, validation, and logging.',
  },
  {
    title: 'Product Interfaces',
    description: 'React, JavaScript, HTML5, CSS3, responsive UI, and reusable components.',
  },
  {
    title: 'Data & Retrieval',
    description: 'PostgreSQL, SQL, FAISS, Chroma, embeddings, retrieval, and data processing.',
  },
  {
    title: 'Cloud & Delivery',
    description: 'AWS EC2, S3, SageMaker, IAM, Docker, Kubernetes, GitHub Actions, and CI/CD.',
  },
]

export const CASE_STUDIES = [
  {
    number: '01',
    category: 'Enterprise AI · Confidential',
    title: 'Engineering Knowledge Assistant',
    summary:
      'Engineers needed a faster way to find answers across scattered product documentation.',
    contribution:
      'Designed FastAPI orchestration around existing Azure AI Search indexes and returned citations so readers could verify answers.',
    evidence:
      'Prepared checks for grounded answers and scoped access. The related demo uses synthetic data to show how answers cite sources or abstain.',
    stack: ['FastAPI', 'Azure AI Search', 'Azure OpenAI', 'RAG'],
    repositories: [
      {
        name: 'PolicyAI Assistant',
        description: 'A separate public demo of citation-backed retrieval and refusal.',
        url: 'https://github.com/Hello-world-Prakash/PolicyAI-Assistant',
      },
    ],
  },
  {
    number: '02',
    category: 'Enterprise healthcare · Confidential',
    title: 'Healthcare Knowledge Retrieval',
    summary:
      'A grounded generative AI platform designed to make complex healthcare knowledge easier to retrieve and use.',
    contribution:
      'Built Python AI applications and end-to-end RAG pipelines spanning document ingestion, chunking, embeddings, vector retrieval, grounding, and answer generation.',
    evidence: 'The related public assistant demonstrates document Q&A with patient-scoped retrieval.',
    stack: ['FastAPI', 'LangChain', 'Hugging Face', 'FAISS / Chroma', 'Llama / Mistral / GPT-4'],
    repositories: [
      {
        name: 'Healthcare RAG Assistant',
        description: 'Patient-scoped document Q&A with FastAPI, LangChain, ChromaDB, and Ollama.',
        url: 'https://github.com/Hello-world-Prakash/healthcare-rag-assistant',
      },
      {
        name: 'PolicyAI Assistant',
        description: 'Evidence-first policy retrieval demo with citations, refusal behavior, and synthetic data.',
        url: 'https://github.com/Hello-world-Prakash/PolicyAI-Assistant',
      },
    ],
  },
  {
    number: '03',
    category: 'Enterprise AI · Confidential',
    title: 'Agentic Document Workflows',
    summary:
      'Multi-step AI workflows that coordinate retrieval, tool use, validation, and structured responses.',
    contribution:
      'Developed agent workflows with LangChain, AutoGen, and CrewAI, then strengthened behavior with guardrails, validation, evaluation, and responsible AI practices.',
    evidence: 'The public AgentOps walkthrough lets you compare a permitted recommendation, required human review, and a blocked request.',
    stack: ['LangChain', 'AutoGen', 'CrewAI', 'Model evaluation', 'Structured output'],
    repositories: [
      {
        name: 'AgentOps Governance Platform',
        description: 'Governed enterprise agent workflows with policy enforcement, approvals, PII masking, and audit trails.',
        url: 'https://github.com/Hello-world-Prakash/agentops-governance-platform',
      },
      {
        name: 'Local Agentic AI Platform',
        description: 'Local-first RAG platform with JWT access, document ingestion, validation, and audit memory.',
        url: 'https://github.com/Hello-world-Prakash/local-agentic-ai-platform',
      },
    ],
  },
  {
    number: '04',
    category: 'Financial services · Client engagement',
    title: 'Full-Stack Banking Services',
    summary:
      'Enterprise applications supporting banking transactions, reporting, and data processing workflows.',
    contribution:
      'Created reusable backend services and React interfaces, optimized SQL queries, and improved reliability through validation, logging, testing, and data reconciliation.',
    evidence: 'Supported API testing and data reconciliation. The linked retrieval experiment is separate from the banking application.',
    stack: ['Python', 'Flask', 'PostgreSQL', 'React', 'REST APIs'],
    repositories: [
      {
        name: 'Trustworthy Finance RAG',
        description: 'An experimental finance-focused retrieval project and its implementation.',
        url: 'https://github.com/Hello-world-Prakash/trustworthy-finance-rag',
      },
    ],
  },
]

export const EXPERIENCE = [
  {
    period: 'Sep 2026 — Present',
    role: 'AI-Native Forward Deployed Engineer',
    company: 'Artizent',
    detail:
      'Contributed to a documentation-grounded knowledge assistant using Azure OpenAI and Azure AI Search. Designed workflow configuration and data storage prototypes, and documented validation and deployment readiness.',
  },
  {
    period: 'Sep 2025 — Aug 2026',
    role: 'Generative AI Engineer',
    company: 'McKesson',
    location: 'Irving, Texas',
    detail:
      'Built Python and FastAPI services for healthcare knowledge retrieval, with RAG, agentic workflows, output validation, and evaluation.',
  },
  {
    period: 'Jan 2022 — Nov 2023',
    role: 'Junior Full-Stack Python Developer',
    company: 'Vensphere Technologies',
    location: 'Bengaluru, India',
    detail:
      'Delivered Python, Flask, PostgreSQL, and React applications for a Bank of Africa client engagement.',
  },
  {
    period: 'Aug 2020 — Dec 2020',
    role: 'AWS Cloud Computing Intern',
    company: 'ShaTech Consultancy',
    location: 'India',
    detail:
      'Worked with AWS EC2, S3, IAM, cloud security, application hosting, troubleshooting, and technical documentation.',
  },
  {
    period: 'Mar 2020 — Aug 2020',
    role: 'Application Development Intern / Junior Python Developer',
    company: 'Exposys Data Labs',
    location: 'India',
    detail:
      'Contributed to Python backend development, SQL data flows, debugging, source control, and production issue resolution.',
  },
]

export const CERTIFICATIONS = [
  { issuer: 'Google', title: 'AI Professional Certificate', date: 'July 2026' },
  { issuer: 'Google', title: 'AI Essentials Specialization', date: 'July 2026' },
  { issuer: 'Google', title: 'Prompting Essentials Specialization', date: 'July 2026' },
  { issuer: 'Microsoft', title: 'AI Agents: From Foundations to Applications', date: 'June 2026' },
]
