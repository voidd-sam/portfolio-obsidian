export interface SocialLink {
  name: string;
  icon: string;
  darkIcon?: string;
  href: string;
}

export const socials: SocialLink[] = [
  {
    name: "Linkedin",
    icon: "/social/linkedin-light.svg",
    darkIcon: "/social/linkedin-dark.svg",
    href: "https://linkedin.com/in/void-sam",
  },
  {
    name: "Medium",
    icon: "/social/medium-light.svg",
    darkIcon: "/social/medium-dark.svg",
    href: "https://www.medium.com/@void_sam",
  },
  {
    name: "Github",
    icon: "/social/github-light.svg",
    darkIcon: "/social/github-dark.svg",
    href: "https://github.com/voidd-sam",
  },
  {
    name: "Codeberg",
    icon: "/social/codeberg-dark.svg",
    href: "https://codeberg.org/void-sam/",
  },
  {
    name: "Gmail",
    icon: "/social/gmail-light.svg",
    href: "mailto:sameerkhan.2h04@gmail.com",
  },
];
