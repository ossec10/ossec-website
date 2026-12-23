import {
  ArrowUpRight,
  BookOpen,
  FolderGit2,
  Search,
  Target,
  Video,
  Wrench,
} from "lucide-react";
import { useState } from "react";

import { secondaryButton } from "./buttonStyles";
import PageHeader from "./PageHeader";

/* ======================================================== */
/* RESOURCE DATA                                            */
/* ======================================================== */

const resourceCategories = [
  {
    title: "Courses",
    icon: BookOpen,
    description:
      "Structured learning paths to build your cybersecurity foundations.",
    resources: [
      {
        name: "HackTheBox Academy",
        url: "https://academy.hackthebox.com/app/dashboard",
        description:
          "Comprehensive cybersecurity courses with hands-on labs covering penetration testing, defensive security, and more.",
      },
      {
        name: "CryptoHack",
        url: "https://cryptohack.org/",
        description:
          "A free platform for learning modern cryptography through fun and interactive challenges.",
      },
      {
        name: "pwn.college",
        url: "https://pwn.college/dojos",
        description:
          "An education platform for learning binary exploitation and systems security from Arizona State University.",
      },
      {
        name: "PortSwigger Academy",
        url: "https://portswigger.net/web-security",
        description:
          "Free online web security training from the creators of Burp Suite, covering all major web vulnerabilities.",
      },
      {
        name: "HackTricks",
        url: "https://hacktricks.wiki/en/index.html",
        description:
          "A massive wiki-style reference for penetration testing tricks, techniques, and methodology.",
      },
      {
        name: "ir0nstone's Notes",
        url: "https://ir0nstone.gitbook.io/notes",
        description:
          "Well-organized notes on binary exploitation, from stack overflows to advanced heap techniques.",
      },
    ],
  },

  {
    title: "Hands-on Practice",
    icon: Target,
    description:
      "Vulnerable environments and CTF platforms to sharpen your skills.",
    resources: [
      {
        name: "HackTheBox Labs",
        url: "https://app.hackthebox.com/home",
        description:
          "A leading platform with vulnerable machines and challenges to practice real-world penetration testing.",
      },
      {
        name: "PortSwigger Labs",
        url: "https://portswigger.net/web-security/all-labs",
        description:
          "Free interactive labs covering every class of web vulnerability, from SQLi to SSRF.",
      },
      {
        name: "OWASP Juice Shop",
        url: "https://owasp.org/www-project-juice-shop/",
        description:
          "An intentionally insecure web application for security training, covering the OWASP Top 10 and beyond.",
      },
      {
        name: "OverTheWire",
        url: "https://overthewire.org/wargames/",
        description:
          "Wargames that teach Linux commands, networking, and security concepts through progressive challenges.",
      },
      {
        name: "UnderTheWire",
        url: "https://underthewire.tech/",
        description:
          "PowerShell-based wargames designed to teach Windows system administration and security fundamentals.",
      },
      {
        name: "Crackmes",
        url: "https://crackmes.one/",
        description:
          "A community-driven collection of reverse engineering challenges to practice cracking and analyzing binaries.",
      },
      {
        name: "VulnHub",
        url: "https://www.vulnhub.com/",
        description:
          "Downloadable vulnerable virtual machines for offline penetration testing practice.",
      },
      {
        name: "Root Me",
        url: "https://www.root-me.org/en/breve/Publishing-solutions-on-Internet?lang=en",
        description:
          "A platform with hundreds of hacking challenges across web, network, forensics, and cryptography.",
      },
      {
        name: "Metasploitable 2",
        url: "https://docs.rapid7.com/metasploit/metasploitable-2-exploitability-guide/",
        description:
          "A deliberately vulnerable Linux VM designed for practicing Metasploit and common exploit techniques.",
      },
      {
        name: "Metasploitable 3",
        url: "https://github.com/rapid7/metasploitable3",
        description:
          "A template for building a vulnerable Windows VM configured with a wide range of vulnerabilities.",
      },
      {
        name: "DVWA",
        url: "https://github.com/digininja/DVWA",
        description:
          "Damn Vulnerable Web Application — a PHP/MySQL app for practicing common web attack techniques at various difficulty levels.",
      },
    ],
  },

  {
    title: "YouTube",
    icon: Video,
    description:
      "Channels and playlists for visual learners and walkthrough enthusiasts.",
    resources: [
      {
        name: "IppSec",
        url: "https://www.youtube.com/channel/UCa6eh7gCkpPo5XXUDfygQQA",
        description:
          "Extremely in-depth walkthroughs of every retired HTB box packed with insight and practical techniques.",
      },
      {
        name: "VbScrub",
        url: "https://www.youtube.com/channel/UCpoyhjwNIWZmsiKNKpsMAQQ",
        description:
          "HTB walkthroughs and technique deep-dives with a primary focus on Active Directory exploitation.",
      },
      {
        name: "STÖK",
        url: "https://www.youtube.com/channel/UCQN2DsjnYH60SFBIA6IkNwg",
        description:
          "Infosec content focused on bug bounties, web application penetration testing, and the hacker lifestyle.",
      },
      {
        name: "LiveOverflow",
        url: "https://www.youtube.com/channel/UClcE-kVhqyiHCcjYwcpfj9w",
        description:
          "Wide variety of technical infosec topics explained clearly, from browser exploits to hardware hacking.",
      },
      {
        name: "CryptoCat",
        url: "https://www.youtube.com/@_CryptoCat",
        description:
          "CTF walkthroughs, binary exploitation tutorials, and malware analysis for aspiring red teamers.",
      },
      {
        name: "hexdump",
        url: "https://www.youtube.com/@hexdump1337",
        description:
          "Concise, no-nonsense cybersecurity tutorials and exploit development content.",
      },
      {
        name: "yousuckatprogramming",
        url: "https://www.youtube.com/@yousuckatprogramming",
        description:
          "Entertaining and educational programming and hacking content for beginners and intermediates.",
      },
      {
        name: "Vagabond Linux",
        url: "https://www.youtube.com/@musashi0814",
        description:
          "Linux-focused content covering system administration, security tools, and open-source workflows.",
      },
      {
        name: "Core Dumped",
        url: "https://www.youtube.com/@CoreDumpped",
        description:
          "Low-level systems programming and computer science concepts explained through engaging visuals.",
      },
      {
        name: "OST2",
        url: "https://p.ost2.fyi/courses",
        description:
          "Free OpenSecurityTraining2 courses covering architecture, reverse engineering, and vulnerability research.",
      },
      {
        name: "Computerphile",
        url: "https://www.youtube.com/@Computerphile",
        description:
          "University-level computer science and security topics explained in an accessible, interview-style format.",
      },
      {
        name: "PowerCert",
        url: "https://www.youtube.com/@PowerCertAnimatedVideos",
        description:
          "Animated videos explaining networking, IT, and cybersecurity fundamentals in a beginner-friendly way.",
      },
      {
        name: "CCNA Prep",
        url: "https://www.youtube.com/watch?v=H8W9oMNSuwo&list=PLxbwE86jKRgMpuZuLBivzlM8s2Dk5lXBQ",
        description:
          "Complete CCNA certification preparation playlist covering networking fundamentals and Cisco concepts.",
      },
      {
        name: "Rana Khalil",
        url: "https://www.youtube.com/c/RanaKhalil101",
        description:
          "Detailed PortSwigger lab walkthroughs and web security tutorials for aspiring pentesters.",
      },
    ],
  },

  {
    title: "Repos",
    icon: FolderGit2,
    description:
      "GitHub repositories packed with curated tools, resources, and challenges.",
    resources: [
      {
        name: "MBE (Modern Binary Exploitation)",
        url: "https://github.com/RPISEC/MBE",
        description:
          "RPISEC's course materials for modern binary exploitation, from shellcoding to ROP chains.",
      },
      {
        name: "Awesome Hacking",
        url: "https://github.com/Hack-with-Github/Awesome-Hacking",
        description:
          "A massive curated list of hacking tools, resources, and references organized by category.",
      },
      {
        name: "CTF Resources",
        url: "https://github.com/ctfs/resources",
        description:
          "A community-curated collection of frameworks, tools, and guides for CTF competitions.",
      },
    ],
  },

  {
    title: "Misc",
    icon: Wrench,
    description:
      "Handy tools and references that don't fit neatly into other categories.",
    resources: [
      {
        name: "ExplainShell",
        url: "https://explainshell.com/explain?cmd=script+%2Fdev%2Fnull+-qc+%2Fbin%2Fbash",
        description:
          "Paste any shell command and get a visual breakdown of what each argument and flag does.",
      },
    ],
  },
];

/* ======================================================== */
/* RESOURCE CARD                                            */
/* ======================================================== */

const muted = "text-[#122150]/70 dark:text-white/65";

const ResourceCard = ({ resource }) => (
  <a
    href={resource.url}
    target="_blank"
    rel="noreferrer"
    className="group flex flex-col rounded-2xl border border-[#122150]/10 bg-white/60 p-5 transition-colors duration-200 hover:border-[#2A7999]/50 hover:bg-white dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-[#2A7999] dark:hover:bg-white/[0.06]"
  >
    <span className="flex items-start justify-between gap-3">
      <span className="text-base font-semibold tracking-[-0.015em]">
        {resource.name}
      </span>
      <ArrowUpRight
        size={18}
        aria-hidden="true"
        className="mt-0.5 shrink-0 text-brand transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </span>
    <span className={`mt-2 text-sm leading-6 ${muted}`}>
      {resource.description}
    </span>
  </a>
);

/* ======================================================== */
/* CATEGORY SECTION                                         */
/* ======================================================== */

const CategorySection = ({ category }) => (
  <section className="rounded-[1.5rem] border border-[#122150]/10 bg-white/50 p-4 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.025] sm:rounded-[2rem] sm:p-7">
    <div className="mb-5 flex items-center gap-3.5 px-1 sm:mb-6 sm:gap-4 sm:px-0">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#2A7999]/12 text-brand sm:size-12">
        <category.icon size={21} strokeWidth={1.8} aria-hidden="true" />
      </span>
      <div>
        <h2 className="text-xl font-semibold tracking-[-0.025em] sm:text-2xl">
          {category.title}
        </h2>
        <p className={`mt-0.5 text-sm leading-6 ${muted}`}>
          {category.description}
        </p>
      </div>
    </div>

    <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
      {category.resources.map((resource) => (
        <ResourceCard key={resource.name} resource={resource} />
      ))}
    </div>
  </section>
);

/* ======================================================== */
/* RESOURCES PAGE                                           */
/* ======================================================== */

const ALL = "All";
const filters = [ALL, ...resourceCategories.map(({ title }) => title)];

const findResources = (filter, query) => {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);

  return resourceCategories
    .filter(({ title }) => filter === ALL || filter === title)
    .map((category) => ({
      ...category,
      resources: category.resources.filter(({ name, description }) => {
        const text = `${name} ${description} ${category.title}`.toLowerCase();
        return words.every((word) => text.includes(word));
      }),
    }))
    .filter(({ resources }) => resources.length > 0);
};

const ResourcesPage = () => {
  const [filter, setFilter] = useState(ALL);
  const [query, setQuery] = useState("");

  const categories = findResources(filter, query);
  const count = categories.reduce(
    (total, { resources }) => total + resources.length,
    0,
  );

  return (
    <main className="relative z-10 min-h-screen px-4 pb-20 pt-28 text-[#122150] dark:text-white sm:px-6 sm:pt-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <PageHeader title="Cybersecurity resources">
          A personally curated list of the best courses, practice labs,
          channels, and tools to level up your cybersecurity skills.
        </PageHeader>

        {/* Stays in reach while scrolling, except on phones where it would
            take too much of the screen. */}
        <div className="z-20 mb-5 flex flex-col gap-3 rounded-[1.5rem] border border-[#122150]/10 bg-white/90 p-3 shadow-[0_14px_40px_rgba(18,33,80,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-[#0C1424]/90 sm:sticky sm:top-20 sm:mb-7 lg:flex-row lg:items-center">
          <label className="relative block lg:w-80 lg:shrink-0">
            <span className="sr-only">Search resources</span>
            <Search
              size={18}
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by name or topic"
              className="h-11 w-full rounded-full border border-[#122150]/15 bg-transparent pl-11 pr-4 text-base placeholder:text-[#122150]/60 dark:border-white/15 dark:placeholder:text-white/60 sm:text-sm"
            />
          </label>

          <div
            role="group"
            aria-label="Category"
            className="flex gap-1.5 overflow-x-auto [scrollbar-width:none] max-sm:-mx-3 max-sm:px-3"
          >
            {filters.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={filter === name}
                onClick={() => setFilter(name)}
                className={`min-h-11 shrink-0 rounded-full px-4 text-sm font-semibold transition-colors duration-200 ${
                  filter === name
                    ? "bg-[#122150] text-white dark:bg-[#2A7999]"
                    : "text-[#122150]/75 hover:bg-[#2A7999]/12 hover:text-brand dark:text-white/75"
                }`}
              >
                {name}
              </button>
            ))}
          </div>

          <p
            aria-live="polite"
            className={`px-1 text-sm tabular-nums max-lg:sr-only lg:ml-auto lg:pr-3 ${muted}`}
          >
            {count} {count === 1 ? "resource" : "resources"}
          </p>
        </div>

        <div className="space-y-5 sm:space-y-7">
          {categories.map((category) => (
            <CategorySection key={category.title} category={category} />
          ))}
        </div>

        {count === 0 && (
          <div className="py-14 text-center">
            <p className="text-lg font-semibold">
              Nothing matches “{query.trim()}”
              {filter !== ALL && ` in ${filter}`}.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setFilter(ALL);
              }}
              className={`${secondaryButton} mt-5`}
            >
              Show all resources
            </button>
          </div>
        )}
      </div>
    </main>
  );
};

export default ResourcesPage;
