export type Project = {
  id: string;
  name: string;
  summary: string;
  details: string;
  stack: string[];
  flagship: boolean;
};

export const projects: Project[] = [
  {
    id: "dampsoft-athena",
    name: "Dampsoft Athena",
    summary:
      "iOS application for dentists to manage digital anamnesis, consultation, and patient education.",
    details:
      "Athena is an iOS application for dentists to manage digital anamnesis, consultation, and patient education, with AI-assisted workflows across React Native and a TypeScript/Node.js backend on AWS.",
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
    details:
      "Service Up is a marketplace for vehicle maintenance and repair services, delivered across web and mobile with React, React Native, NestJS, Postgres, Docker, AWS, and AI integration.",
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
    details:
      "A Gen AI employee assistant that reduces IT, HR, and Finance tickets. The product contractually guarantees a 70% self-service ratio across employee support workflows.",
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
    details:
      "A fixed income portfolio management tool built for Invesco, combining a React/TypeScript frontend with FastAPI services and React Testing Library coverage.",
    stack: ["React", "Redux", "TypeScript", "FastAPI", "React Testing Library"],
    flagship: true,
  },
  {
    id: "shl",
    name: "SHL",
    summary:
      "Enterprise candidate evaluation platform with personality tests, skills assessments, and job simulations.",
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
    details:
      "UMANG provides a single platform for Indian citizens to access pan-India e-Gov services ranging from Central to Local Government bodies.",
    stack: ["AngularJS", "HTML", "CSS"],
    flagship: false,
  },
  {
    id: "grorapid",
    name: "Grorapid",
    summary:
      "Growth recipes and bulk email list validation & marketing platform for higher deliverability and conversions.",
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
    details:
      "BuyDesk is a B2B SaaS platform that streamlines sourcing and procurement workflows.",
    stack: ["Redux", "React Testing Library"],
    flagship: false,
  },
];
