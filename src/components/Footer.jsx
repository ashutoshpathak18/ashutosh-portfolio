import { Github, Linkedin, Mail, Phone, ArrowUp } from 'lucide-react';
import { profile } from '../data/profile';
import { socialLinks } from '../data/socialLinks';

const ICON_MAP = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  phone: Phone,
};

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const visibleSocials = socialLinks.filter((s) => s.visible);

  return (
    <footer className="border-t border-white/8 bg-[#07090d]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6 lg:px-8">
        {/* Identity & Copyright */}
        <div className="text-center sm:text-left">
          <a
            href="#home"
            className="font-display text-base font-semibold text-zinc-100 transition-colors hover:text-violet-300"
          >
            {profile.name}
          </a>
          <p className="mt-1 text-xs text-zinc-500">
            &copy; {currentYear} {profile.name}. Built with React, Vite &amp; Tailwind CSS.
          </p>
        </div>

        {/* Socials + Back to top */}
        <div className="flex items-center gap-2.5">
          {visibleSocials.map((social) => {
            const Icon = ICON_MAP[social.icon] || Github;
            const isDirect =
              social.url.startsWith('mailto:') || social.url.startsWith('tel:');
            return (
              <a
                key={social.id}
                href={social.url}
                target={isDirect ? undefined : '_blank'}
                rel={isDirect ? undefined : 'noreferrer noopener'}
                aria-label={social.label}
                title={social.label}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 transition-colors hover:border-violet-400/40 hover:text-zinc-100"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </a>
            );
          })}
          <a
            href="#home"
            aria-label="Scroll back to top"
            className="ml-1 flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 transition-colors hover:border-sky-400/40 hover:text-sky-300"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
