const projects = [
  {
    number: "01",
    title: "Network Intrusion Detection System",
    goal: "Build a web dashboard that analyzes approved sample PCAP files and reports suspicious network patterns.",
    objectives: "Read packet captures, summarize traffic, apply simple detection rules, show alert reasons and severity, and export a report.",
    utility: "Gives beginners a safe, hands-on way to explore how defensive teams identify unusual traffic.",
    learn: "Networking, packet analysis with Scapy, Python and Flask, JavaScript interfaces, detection logic, and testing.",
  },
  {
    number: "02",
    title: "Secure Chat App",
    goal: "Demonstrate how browser clients can encrypt chat messages before a server forwards them.",
    objectives: "Build rooms and message flow, encrypt and decrypt with the Web Crypto API, and verify that the server sees ciphertext.",
    utility: "Makes client-side encryption and the limits of server visibility concrete in a small local application.",
    learn: "Cryptography concepts, AES-GCM, client-server networking, Flask, JavaScript, privacy, and security testing.",
  },
  {
    number: "03",
    title: "Forensics File Triage Dashboard",
    goal: "Inspect approved files as data and present useful observations without executing them.",
    objectives: "Identify file signatures, calculate hashes, extract strings, inspect metadata and hex, measure entropy, and flag possible embedded data.",
    utility: "Supports first-pass file investigation and beginner CTF forensics by organizing evidence and clues.",
    learn: "Digital forensics, file formats, hashes, bytes and encodings, metadata, Python analysis, reporting, and careful interpretation.",
  },
  {
    number: "04",
    title: "Secure Login",
    goal: "Build a database-backed web application with secure login and role-based access.",
    objectives: "Hash passwords, manage sessions and tokens, protect routes, separate user and admin permissions, and use safe database queries. In an isolated lab, simulate XSS, CSRF, and session theft to test the protections.",
    utility: "Teaches how common attacks can put accounts at risk and how secure design and defensive controls reduce that risk.",
    learn: "Authentication and authorization, password storage, session security, least privilege, XSS and CSRF defenses, and safe local attack simulation.",
  },
  {
    number: "05",
    title: "Audito Lite — Repository Security Auditor",
    goal: "Create a read-only command-line auditor for common application and infrastructure configuration risks.",
    objectives: "Discover supported files, redact secrets, apply six deterministic checks, produce JSON and Markdown reports, and compare snapshots. An ML classifier is optional.",
    utility: "Helps teams find configuration weaknesses and track whether hardening changes resolved findings.",
    learn: "Python CLI design, parsing, secret handling, container and web security, rule-based analysis, reporting, testing, and optional ML evaluation.",
  },
  {
    number: "06",
    title: "Build Your Own CPU",
    goal: "Implement a small computer as a software emulator in C.",
    objectives: "Design an instruction set, registers, memory, and ALU; execute programs; and create a loader, assembler, and debugger.",
    utility: "Builds understanding of what happens beneath compiled programs and supports future systems and security study.",
    learn: "C systems programming, computer architecture, assembly concepts, binary encoding, memory, debugging, and low-level security reasoning.",
  },
];

const details = [
  ["Goal", "goal"],
  ["Objectives", "objectives"],
  ["Utility", "utility"],
  ["Learning outcomes", "learn"],
];

const ProjectsPage = () => (
  <main className="relative z-10 min-h-screen px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <header className="mb-10 max-w-3xl sm:mb-14">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#2A7999]">Learn by building</p>
        <h1 className="text-3xl font-semibold tracking-tight text-[#122150] sm:text-5xl dark:text-white">Project portfolio</h1>
        <p className="mt-4 text-base leading-7 text-[#122150]/65 sm:text-lg dark:text-white/65">
          Explore six hands-on projects across defensive security, web development, digital forensics, and computer systems.
        </p>
      </header>

      <section aria-label="Projects" className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.number}
            className="group rounded-2xl border border-[#122150]/10 border-t-[3px] border-t-[#2A7999] bg-white/80 p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6 dark:border-white/10 dark:border-t-[#43A2C1] dark:bg-[#10192B]/80"
          >
            <div className="mb-5 flex items-center justify-between">
              <span className="text-xs font-semibold tracking-[0.18em] text-[#2A7999]">PROJECT {project.number}</span>
              <span aria-hidden="true" className="size-2 rounded-full bg-[#2A7999]/35 transition group-hover:bg-[#2A7999]" />
            </div>
            <h2 className="mb-5 text-xl font-semibold leading-snug text-[#122150] dark:text-white">{project.title}</h2>
            <dl className="space-y-4">
              {details.map(([label, key]) => (
                <div key={key}>
                  <dt className="mb-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2A7999]">{label}</dt>
                  <dd className="text-sm leading-6 text-[#122150]/70 dark:text-white/65">{project[key]}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </section>

      <aside className="mt-8 rounded-2xl border border-[#2A7999]/15 bg-[#2A7999]/[0.05] p-5 sm:mt-10 sm:p-7 dark:border-[#43A2C1]/20 dark:bg-[#2A7999]/[0.08]">
        <h2 className="text-lg font-semibold text-[#122150] dark:text-white">Shared outcomes</h2>
        <p className="mt-2 max-w-4xl text-sm leading-6 text-[#122150]/70 dark:text-white/65">
          Across the portfolio, you practise turning a problem into a working tool, handling evidence responsibly, testing expected and edge cases, documenting limitations, collaborating with Git, and explaining results clearly. Use only approved samples, systems, and isolated labs.
        </p>
      </aside>
    </div>
  </main>
);

export default ProjectsPage;
