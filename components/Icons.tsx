type P = { className?: string };

export const PhoneIcon = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
  </svg>
);

export const WhatsAppIcon = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.3-.5.1-1 .1-3.3-.8-2.8-1.1-4.6-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z" />
  </svg>
);

export const ArrowIcon = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const PinIcon = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

export const ClockIcon = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

export const InstagramIcon = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
  </svg>
);

export const CheckIcon = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

export const CrossIcon = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

/** Hizmet ikonları — ince çizgili, marka turuncusu */
export const ServiceIcon = ({ name }: { name: string }) => {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (name) {
    case "dyno":
      return (<svg viewBox="0 0 48 48" {...common}><path d="M8 34a16 16 0 1 1 32 0" /><path d="M24 34l9-11" /><circle cx="24" cy="34" r="2.5" /><path d="M12 34h-2M38 34h-2M24 18v-2" /></svg>);
    case "body":
      return (<svg viewBox="0 0 48 48" {...common}><path d="M5 31l5-9 7-5h14l7 5 5 9v6H5z" /><path d="M17 17v8h14v-8" /><circle cx="14" cy="37" r="3.5" /><circle cx="34" cy="37" r="3.5" /></svg>);
    case "lift":
      return (<svg viewBox="0 0 48 48" {...common}><path d="M10 22l4-7h20l4 7v5H10z" /><path d="M14 27v13M34 27v13M8 40h32" /><path d="M20 33h8" /></svg>);
    case "brake":
      return (<svg viewBox="0 0 48 48" {...common}><circle cx="24" cy="24" r="15" /><circle cx="24" cy="24" r="5" /><path d="M24 9v4M24 35v4M9 24h4M35 24h4" /><path d="M34 12a15 15 0 0 1 3 4" /></svg>);
    case "obd":
      return (<svg viewBox="0 0 48 48" {...common}><rect x="7" y="11" width="34" height="22" rx="4" /><path d="M17 39h14M24 33v6M13 25l5-5 4 4 8-8" /></svg>);
    default:
      return (<svg viewBox="0 0 48 48" {...common}><rect x="11" y="7" width="26" height="34" rx="3" /><path d="M17 16h14M17 23h14M17 30h7" /><path d="M28 32l3 3 5-6" /></svg>);
  }
};

/** Marka işareti: gösterge ibresi */
export const Mark = ({ className }: P) => (
  <svg className={className} viewBox="0 0 40 40" aria-hidden="true">
    <circle cx="20" cy="21" r="15" fill="none" stroke="currentColor" strokeWidth="3.2" strokeDasharray="70 25" strokeLinecap="round" transform="rotate(135 20 21)" />
    <path className="mark__needle" d="M20 21 L28 13" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
    <circle cx="20" cy="21" r="3.4" fill="currentColor" />
  </svg>
);
