export const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { 
    name: "IT Services", 
    path: "/it-services",
    submenu: [
      { name: "Cloud Computing & Modernization", path: "/it-services#cloud" },
      { name: "Cyber Security & Zero Trust", path: "/it-services#security" },
      { name: "Application Engineering", path: "/it-services#apps" },
      { name: "Data Engineering & Analytics", path: "/it-services#data" },
      { name: "Managed IT Infrastructure", path: "/it-services#managed" },
    ]
  },
  { 
    name: "AI Products", 
    path: "/ai-products",
    submenu: [
      { name: "Iqua AI Copilot", path: "/ai-products#iqua-ai" },
      { name: "Helix AI Cloud Orchestrator", path: "/ai-products#helix-ai" },
      { name: "SecEX AI Cyber Shield", path: "/ai-products#secex" },
      { name: "RegEX Regulatory AI", path: "/ai-products#regex" },
      { name: "Retail AI Suite", path: "/retail-ai" },
    ]
  },
  { name: "Retail AI", path: "/retail-ai" },
  { 
    name: "Industries", 
    path: "/industries",
    submenu: [
      { name: "Retail & E-Commerce", path: "/industries#retail" },
      { name: "Healthcare & Life Sciences", path: "/industries#healthcare" },
      { name: "Financial Services & Banking", path: "/industries#bfsi" },
      { name: "Supply Chain & Logistics", path: "/industries#supply-chain" },
      { name: "Telecommunications", path: "/industries#telecom" },
      { name: "Smart Manufacturing", path: "/industries#manufacturing" },
    ]
  },
  { name: "Careers", path: "/careers" },
  { name: "Contact", path: "/contact" },
];
