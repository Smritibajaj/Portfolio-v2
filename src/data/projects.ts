export type ProjectMetric = {
  value: string;
  label: string;
};

export type Project = {
  id: string;
  name: string;
  summary: string;
  details: string;
  impact: string;
  role?: string;
  metrics?: ProjectMetric[];
  stack: string[];
  flagship: boolean;
};

export const projects: Project[] = [
  {
    id: "dampsoft-athena",
    name: "Dampsoft",
    summary:
      "Dental software in Germany: Athena Cloud App, Athena App, and Anamnesis Forms, delivered via Quorum IO.",
    impact:
      "Current client work. Athena App and Anamnesis load and reliability, plus an AI X-ray review used at the Hamburg fair.",
    role: "Software Developer",
    details:
      "Dampsoft is dental software in Germany, delivered via Quorum IO from Nov 2024 to present. The work covers the Athena Cloud App, Athena App, and Anamnesis Forms. Bug count in Athena App and Anamnesis at Home fell 40% through edge-case handling and stronger security. A white-label architecture for Anamnesis at Home, with shared repositories, cut time-to-market for future launches by 2 months. Initial data load time went from 60 seconds to 6 seconds with caching and by removing Redux from the initial load. An AI-powered X-ray image review feature drove a 30% sales increase at the Hamburg fair. The work also included test cases, a documented release process, and code-scanning tools in the git flow.",
    metrics: [
      { value: "40%", label: "fewer bugs" },
      { value: "60s → 6s", label: "initial load" },
      { value: "+30%", label: "sales at Hamburg fair" },
      { value: "2 months", label: "faster launches" },
    ],
    stack: [
      "AI Integration",
      "React Native",
      "React",
      "Redux",
      "TypeScript",
      "Node.js",
      "AWS",
      "React Testing Library",
    ],
    flagship: true,
  },
  {
    id: "service-up",
    name: "Service Up",
    summary: "Marketplace for vehicle maintenance and repair services.",
    impact:
      "Vehicle maintenance marketplace across web and mobile, with +10% quarter-over-quarter revenue.",
    details:
      "Service Up is a marketplace for vehicle maintenance and repair services, delivered across web and mobile with React, React Native, NestJS, Postgres, Docker, AWS, and AI integration. The work is associated with +10% quarter-over-quarter revenue.",
    metrics: [{ value: "+10%", label: "quarter-over-quarter revenue" }],
    stack: [
      "AI Integration",
      "React",
      "React Native",
      "Redux",
      "TypeScript",
      "Node.js",
      "NestJS",
      "Postgres",
      "Docker",
      "AWS",
    ],
    flagship: true,
  },
  {
    id: "leena-ai",
    name: "Leena AI",
    summary:
      "Gen AI employee assistant reducing IT, HR, and Finance tickets with a 70% guaranteed self-service ratio.",
    impact:
      "Led the frontend team. The assistant handled 40% more tickets, with a 70% guaranteed self-service ratio.",
    role: "Led the frontend team",
    details:
      "A Gen AI employee assistant that reduces IT, HR, and Finance tickets. The product contractually guarantees a 70% self-service ratio across employee support workflows, and handled 40% more tickets. The frontend team was led on this work.",
    metrics: [
      { value: "40%", label: "more tickets handled" },
      { value: "70%", label: "self-service ratio" },
    ],
    stack: [
      "React",
      "React Native",
      "Redux",
      "TypeScript",
      "Node.js",
      "AWS",
      "React Testing Library",
    ],
    flagship: true,
  },
  {
    id: "invesco-fixed-income",
    name: "Invesco Fixed Income",
    summary: "Fixed income portfolio management tool for Invesco.",
    impact:
      "Fixed income portfolio tool. Mentored 6 engineers new to React and led the Waterfall-to-Agile transition.",
    role: "Mentor · Agile transition",
    details:
      "A fixed income portfolio management tool built for Invesco, combining a React/TypeScript frontend with FastAPI services and React Testing Library coverage. Six engineers new to React were mentored, and the Waterfall-to-Agile transition was led.",
    stack: ["React", "Redux", "TypeScript", "FastAPI", "React Testing Library"],
    flagship: true,
  },
  {
    id: "shl",
    name: "SHL",
    summary:
      "Enterprise candidate evaluation platform with personality tests, skills assessments, and job simulations.",
    impact:
      "Enterprise candidate evaluation: personality tests, skills assessments, and job simulations.",
    details:
      "Evaluate candidate fit, readiness, and potential with personality tests, skills assessments, and job simulations on an enterprise web platform.",
    stack: ["React", "Redux", "TypeScript", "React Testing Library"],
    flagship: true,
  },
  {
    id: "people-management-saas",
    name: "People Management SaaS",
    summary:
      "Modern people management SaaS platform for resilient, adaptable teams.",
    impact:
      "People management software for resilient, adaptable teams.",
    details:
      "People management software-as-a-service for a resilient, connected, and adaptable future, built with React, Redux, TypeScript, and React Testing Library.",
    stack: ["React", "Redux", "TypeScript", "React Testing Library"],
    flagship: false,
  },
  {
    id: "umang",
    name: "UMANG",
    summary:
      "Pan-India e-Gov platform giving Indian citizens unified access to Central and Local Government services.",
    impact:
      "Government of India platform used by 50M people, in 28 languages, with 30% more signups.",
    details:
      "UMANG provides a single platform for Indian citizens to access pan-India e-Gov services ranging from Central to Local Government bodies. The platform serves 50M users across 28 languages, with 30% more signups.",
    metrics: [
      { value: "50M", label: "users" },
      { value: "28", label: "languages" },
      { value: "+30%", label: "signups" },
    ],
    stack: ["AngularJS", "HTML", "CSS"],
    flagship: false,
  },
  {
    id: "grorapid",
    name: "Grorapid",
    summary:
      "Growth recipes and bulk email list validation & marketing platform for higher deliverability and conversions.",
    impact:
      "Email validation and campaign platform for deliverability and conversions.",
    details:
      "Execute ready-made growth recipes, clean and validate email lists in bulk, and run email marketing campaigns with higher deliverability and conversions.",
    stack: ["React", "Redux", "TypeScript", "React Testing Library"],
    flagship: false,
  },
  {
    id: "rehustle",
    name: "Rehustle",
    summary:
      "Mobile-first creator monetization platform with single profile link and easy payouts.",
    impact:
      "Mobile-first creator monetization with a single profile link and payouts.",
    details:
      "Rehustle helps creators monetize products or services from a mobile phone, with a single profile link and easy payouts.",
    stack: [
      "React",
      "Redux",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "React Testing Library",
    ],
    flagship: false,
  },
  {
    id: "buydesk",
    name: "BuyDesk",
    summary: "B2B SaaS platform streamlining sourcing and procurement.",
    impact: "B2B sourcing and procurement workflows.",
    details:
      "BuyDesk is a B2B SaaS platform that streamlines sourcing and procurement workflows.",
    stack: ["Redux", "React Testing Library"],
    flagship: false,
  },
];
