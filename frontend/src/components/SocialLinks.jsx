import { ArrowUpRight } from "lucide-react";

import { socialLinks } from "../data/site";

const SocialLinks = ({ className = "" }) => (
  <ul
    className={`divide-y divide-[#122150]/10 border-y border-[#122150]/10 dark:divide-white/10 dark:border-white/10 ${className}`}
  >
    {Object.values(socialLinks).map((link) => (
      <li key={link.label}>
        <a
          href={link.href}
          target="_blank"
          rel="noreferrer"
          className="flex min-h-16 items-center justify-between gap-4 py-3"
        >
          <span className="min-w-0">
            <span className="block font-semibold">{link.label}</span>
            <span className="block truncate text-sm text-[#122150]/70 dark:text-white/65">
              {link.username}
            </span>
          </span>
          <ArrowUpRight
            size={18}
            aria-hidden="true"
            className="shrink-0 text-brand"
          />
        </a>
      </li>
    ))}
  </ul>
);

export default SocialLinks;
