import { cn } from "@/lib/utils";

// TODO: replace with BHULLEA's own profile URLs.
const socials = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    path: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm0 2a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H7Zm5 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8Zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm4.500-3.500a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    path: "M3 9h4v12H3V9Zm2-6a2.200 2.200 0 1 1 0 4.400A2.200 2.200 0 0 1 5 3Zm4 6h3.800v1.700c.6-1.1 2-2 3.900-2 3.3 0 4.300 2.100 4.300 5.200V21h-4v-6.300c0-1.6-.3-2.800-1.900-2.800-1.700 0-2.100 1.300-2.100 2.900V21H9V9Z",
  },
  {
    label: "YouTube",
    href: "https://youtube.com",
    path: "M12 5c6 0 8 .2 9 1s1 3 1 6-.1 5.200-1 6-3 1-9 1-8-.2-9-1-1-3-1-6 .1-5.200 1-6 3-1 9-1Zm-2 4v6l5.5-3L10 9Z",
  },
  {
    label: "TikTok",
    href: "https://tiktok.com",
    path: "M13 3h3.200c.3 2.400 1.900 4 4.300 4.200v3.200c-1.6 0-3-.5-4.300-1.4v6.200a5.800 5.800 0 1 1-5.800-5.800l1 .1v3.300a2.600 2.600 0 1 0 1.6 2.400V3Z",
  },
];

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex gap-4", className)}>
      {socials.map(({ label, href, path }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="flex h-10 w-10 items-center justify-center transition hover:text-gold"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" fillRule="evenodd" aria-hidden>
              <path d={path} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
