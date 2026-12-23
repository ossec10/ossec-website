// Paste a sign-up form link here (for example a Google Form) and every
// "Join" button will open it. While empty, they lead to the contact section.
export const joinUrl = "";

export const navLinks = [
  { label: "About", href: "/about" },
  { label: "Board", href: "/board" },
  { label: "Events", href: "/events" },
  { label: "Projects", href: "/projects" },
  { label: "Resources", href: "/resources" },
  { label: "Sponsors", href: "/sponsors" },
];

export const footerLinks = [
  ...navLinks,
  { label: "Ecosystem", href: "/ecosystem" },
  { label: "Club Drop", href: "/shirt" },
  { label: "Calendar", href: "/calendar" },
];

export const socialLinks = {
  facebook: {
    label: "Facebook",
    username: "OSSEC Tunisia",
    href: "https://www.facebook.com/ossec.tn",
  },
  instagram: {
    label: "Instagram",
    username: "@open.source.software.ensi.club",
    href: "https://www.instagram.com/open.source.software.ensi.club/",
  },
  linkedin: {
    label: "LinkedIn",
    username: "OSSEC",
    href: "https://www.linkedin.com/company/ossec-ensi/",
  },
};
