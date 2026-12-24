type Props = { className?: string };

const stroke = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export const PinIcon = ({ className }: Props) => (
  <svg {...stroke} className={className}>
    <path d="M12 22s7-7.2 7-12.5a7 7 0 0 0-14 0C5 14.8 12 22 12 22Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

export const PhoneIcon = ({ className }: Props) => (
  <svg {...stroke} className={className}>
    <rect x="6" y="2" width="12" height="20" rx="2" />
    <path d="M11 18.5h2" />
  </svg>
);

export const MailIcon = ({ className }: Props) => (
  <svg {...stroke} className={className}>
    <rect x="2" y="5" width="20" height="14" rx="1.5" />
    <path d="m3 6 9 7 9-7" />
  </svg>
);

export const TelegramIcon = ({ className }: Props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
    <path d="M21.9 3.3 18.7 20c-.2 1-.9 1.3-1.7.8l-4.8-3.6-2.3 2.3c-.3.3-.5.5-1 .5l.4-5 9-8.1c.4-.3-.1-.5-.6-.2L6.6 13.7l-4.8-1.5c-1-.3-1.1-1 .2-1.5L20.6 3.5c.9-.3 1.6.2 1.3-.2Z" />
  </svg>
);

export const LinkedInIcon = ({ className }: Props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
    <path d="M3 8.8h4V22H3zM5 2a2.4 2.4 0 1 1 0 4.8A2.4 2.4 0 0 1 5 2Zm4.5 6.8h3.8v1.8c.5-1 1.9-2.1 3.9-2.1 4 0 4.8 2.6 4.8 6.1V22h-4v-6.6c0-1.6 0-3.5-2.2-3.5s-2.5 1.7-2.5 3.4V22H9.5Z" />
  </svg>
);

export const InstagramIcon = ({ className }: Props) => (
  <svg {...stroke} strokeWidth={2} className={className}>
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
    <circle cx="12" cy="12" r="4.3" />
    <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" />
  </svg>
);
