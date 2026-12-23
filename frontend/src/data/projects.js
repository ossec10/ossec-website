// Projects to build, shown in full on /projects.
export const projects = [
  {
    number: "01",
    title: "Network Intrusion Detection System",
    tags: ["Networking", "Scapy", "Python and Flask", "Detection logic"],
    goal: "Build a web dashboard that analyzes approved sample PCAP files and reports suspicious network patterns.",
    objectives: "Read packet captures, summarize traffic, apply simple detection rules, show alert reasons and severity, and export a report.",
    utility: "Gives beginners a safe, hands-on way to explore how defensive teams identify unusual traffic.",
    learn: "Networking, packet analysis with Scapy, Python and Flask, JavaScript interfaces, detection logic, and testing.",
  },
  {
    number: "02",
    title: "Secure Chat App",
    tags: ["Cryptography", "AES-GCM", "Flask", "JavaScript"],
    goal: "Demonstrate how browser clients can encrypt chat messages before a server forwards them.",
    objectives: "Build rooms and message flow, encrypt and decrypt with the Web Crypto API, and verify that the server sees ciphertext.",
    utility: "Makes client-side encryption and the limits of server visibility concrete in a small local application.",
    learn: "Cryptography concepts, AES-GCM, client-server networking, Flask, JavaScript, privacy, and security testing.",
  },
  {
    number: "03",
    title: "Forensics File Triage Dashboard",
    tags: ["Digital forensics", "File formats", "Hashes", "Python"],
    goal: "Inspect approved files as data and present useful observations without executing them.",
    objectives: "Identify file signatures, calculate hashes, extract strings, inspect metadata and hex, measure entropy, and flag possible embedded data.",
    utility: "Supports first-pass file investigation and beginner CTF forensics by organizing evidence and clues.",
    learn: "Digital forensics, file formats, hashes, bytes and encodings, metadata, Python analysis, reporting, and careful interpretation.",
  },
  {
    number: "04",
    title: "Secure Login",
    tags: ["Authentication", "Session security", "XSS and CSRF", "Least privilege"],
    goal: "Build a database-backed web application with secure login and role-based access.",
    objectives: "Hash passwords, manage sessions and tokens, protect routes, separate user and admin permissions, and use safe database queries. In an isolated lab, simulate XSS, CSRF, and session theft to test the protections.",
    utility: "Teaches how common attacks can put accounts at risk and how secure design and defensive controls reduce that risk.",
    learn: "Authentication and authorization, password storage, session security, least privilege, XSS and CSRF defenses, and safe local attack simulation.",
  },
  {
    number: "05",
    title: "Audito Lite — Repository Security Auditor",
    tags: ["Python CLI", "Secret handling", "Container security", "Rule-based analysis"],
    goal: "Create a read-only command-line auditor for common application and infrastructure configuration risks.",
    objectives: "Discover supported files, redact secrets, apply six deterministic checks, produce JSON and Markdown reports, and compare snapshots. An ML classifier is optional.",
    utility: "Helps teams find configuration weaknesses and track whether hardening changes resolved findings.",
    learn: "Python CLI design, parsing, secret handling, container and web security, rule-based analysis, reporting, testing, and optional ML evaluation.",
  },
  {
    number: "06",
    title: "Build Your Own CPU",
    tags: ["C", "Computer architecture", "Assembly", "Debugging"],
    goal: "Implement a small computer as a software emulator in C.",
    objectives: "Design an instruction set, registers, memory, and ALU; execute programs; and create a loader, assembler, and debugger.",
    utility: "Builds understanding of what happens beneath compiled programs and supports future systems and security study.",
    learn: "C systems programming, computer architecture, assembly concepts, binary encoding, memory, debugging, and low-level security reasoning.",
  },
];

// Club projects, shown on /projects and in the home page window.
export const archive = [
  {
    id: "ai-data",
    name: "AI & Data",
    projects: [
      {
        id: "network-traffic-anomaly-defender",
        name: "Network Traffic Anomaly Defender",
        type: "Last year",
      },
      {
        id: "phishing-analyser",
        name: "Phishing Analyser",
        type: "Last year",
      },
      {
        id: "threat-intelligence-dashboard",
        name: "Threat Intelligence Dashboard",
        type: "Concept",
      },
    ],
  },

  {
    id: "cybersecurity-projects",
    name: "Cybersecurity",
    projects: [
      {
        id: "malware-sandbox",
        name: "Malware Sandbox",
        type: "Last year",
      },
      {
        id: "ctf-platform",
        name: "CTF Platform",
        type: "Last year",
      },
      {
        id: "secure-file-scanner",
        name: "Secure File Scanner",
        type: "Concept",
      },
    ],
  },

  {
    id: "open-source-projects",
    name: "Open Source",
    projects: [
      {
        id: "honeybot",
        name: "HoneyBot",
        type: "Last year",
      },
    ],
  },
];
