export interface SocialLink {
  id: string;
  label: string;
  href: string;
  handle: string;
}

export const socials: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/907badhon?tab=repositories",
    handle: "@907badhon",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/badhonislam907/",
    handle: "in/badhonislam907",
  },
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/badhon907",
    handle: "fb/badhon907",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: "https://wa.me/8801758445614",
    handle: "+880 1758-445614",
  },
];
