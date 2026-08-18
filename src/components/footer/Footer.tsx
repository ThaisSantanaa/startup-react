import {
  FacebookLogo,
  InstagramLogo,
  XLogo,
  LinkedinLogo,
  YoutubeLogo,
} from "@phosphor-icons/react";

const SOCIAL_LINKS = [
  { label: "Facebook", href: "https://facebook.com", icon: FacebookLogo },
  { label: "Instagram", href: "https://instagram.com", icon: InstagramLogo },
  { label: "X", href: "https://x.com", icon: XLogo },
  { label: "LinkedIn", href: "https://linkedin.com", icon: LinkedinLogo },
  { label: "YouTube", href: "https://youtube.com", icon: YoutubeLogo },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-slate-900 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <div>
          <p className="text-sm text-slate-300">© {year} Tech Nexus.</p>
          <p className="text-xs text-slate-500">
            Esta empresa e todas as informações são fictícias e criadas exclusivamente para fins educacionais.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-700 text-white transition-colors hover:bg-blue-600"
            >
              <Icon size={18} weight="fill" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
