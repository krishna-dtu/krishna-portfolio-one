export const profile = {
  name: 'Krishna Joshi',
  field: 'Software Engineering',
  focus: 'Backend systems and applied AI',
  place: 'New Delhi, India',
  email: 'joshikrishna2125@gmail.com',
  phone: '+91 9911849809',
  github: 'https://github.com/krishna-dtu/',
  linkedin: 'https://www.linkedin.com/in/krishna-joshi-dtu/',
  resume: '/Krishna_Joshi_Resume.pdf',
  college: 'Delhi Technological University',
  degree: 'B.Tech in Computer Science & Engineering',
  years: '2024 – 2028',
  cgpa: '7.91',
  school: 'Govt. Sarvodaya Co-Ed. Vidyalaya',
  schoolYears: '2021 – 2023',
  schoolResults: 'CBSE Class XII · 91.2%   /   Class X · 90%',
} as const;

export const chapters = [
  ['home', 'Home'],
  ['work', 'Work'],
  ['about', 'About'],
  ['experience', 'Experience'],
  ['skills', 'Skills'],
  ['recognition', 'Recognition'],
  ['contact', 'Contact'],
] as const;

export const internship = {
  role: 'Software Engineering Intern',
  company: 'Webdesino',
  period: 'Feb – May 2026',
  work: [
    {
      title: 'Legal services CMS',
      metric: '100+',
      unit: 'customer enquiries managed',
      body: 'I built a publishing tool for a legal services team. They also used it to keep track of more than 100 customer enquiries.',
    },
    {
      title: 'Global commerce backend',
      metric: '180+',
      unit: 'countries covered by multi-currency support',
      body: 'I worked on the steps between placing an order and getting an invoice, including stock checks and payments. The store supported multiple currencies across more than 180 countries.',
    },
    {
      title: 'Employee Management Portal',
      metric: '30%',
      unit: 'less time on manual tasks',
      body: 'I built an employee portal that cut the time spent on routine admin tasks by 30%.',
    },
  ],
} as const;

export const awards = [
  {
    year: '2026',
    name: 'McKinsey.org Forward Scholar',
    detail: 'Selected for the McKinsey.org Forward program.',
  },
  {
    year: '2025',
    name: 'Smart India Hackathon',
    detail: 'Won the internal round and advanced as a finalist in the national competition.',
  },
  {
    year: '2024',
    name: 'Dell Aspire Scholar',
    detail: 'Selected for the Dell Aspire Scholar cohort.',
  },
] as const;

export const skills = [
  {
    title: 'Programming languages',
    tools: 'C++, Python, JavaScript, TypeScript, Java, SQL, HTML, CSS',
    example: 0,
    detail: 'C++17 routing and a TypeScript interface',
  },
  {
    title: 'Backend engineering & systems',
    tools: 'Node.js, Express, Django, FastAPI, Crow, REST APIs, WebSockets, JWT, RBAC',
    example: 0,
    detail: 'Authenticated APIs and live vehicle updates',
  },
  {
    title: 'Generative AI',
    tools:
      'LLMs, prompt engineering, embeddings, RAG, multimodal AI, AI agents, tool calling, multi-agent systems, LLM evaluation, LangChain, LangGraph, LlamaIndex, CrewAI, AutoGen, Gemini API, Groq API, Whisper',
    example: 2,
    detail: 'Whisper transcription and structured extraction with Llama',
  },
  {
    title: 'Frontend engineering',
    tools: 'React, Next.js, Vite, Tailwind CSS',
    example: 1,
    detail: 'A Next.js dashboard for exceptions and settlement Q&A',
  },
  {
    title: 'Databases & data',
    tools: 'SQLite, MongoDB, Supabase, Firebase Firestore, Firebase Admin, Pandas',
    example: 2,
    detail: 'A timestamped registry served with Pandas and FastAPI',
  },
  {
    title: 'Developer tools & deployment',
    tools:
      'Git, GitHub, Docker, CMake, Linux, Postman, Vercel, Netlify, Render, Nginx, Claude Code, Cursor',
    example: 1,
    detail: 'A Vercel deployment with a Supabase-backed API',
  },
] as const;
