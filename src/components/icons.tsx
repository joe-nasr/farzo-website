import type { ReactNode, SVGProps } from 'react';

type IconProps = {
  className?: string;
};

function Svg({ children, className, ...props }: IconProps & { children: ReactNode } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className ?? 'h-5 w-5'}
      {...props}
    >
      {children}
    </svg>
  );
}

export function ArrowRight(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </Svg>
  );
}

export function ArrowUpRight(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </Svg>
  );
}

export function ArrowLeft(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M20 12H5" />
      <path d="m11 6-6 6 6 6" />
    </Svg>
  );
}

export function Check(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m4.5 12.5 5 5L19.5 7" />
    </Svg>
  );
}

export function ShieldCheck(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 3 5 6v5.2c0 4.3 2.9 7.8 7 9.8 4.1-2 7-5.5 7-9.8V6l-7-3Z" />
      <path d="m8.8 12 2.2 2.2 4.2-4.4" />
    </Svg>
  );
}

export function Heart(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 20.2S4.5 15.6 4.5 9.6A4.4 4.4 0 0 1 12 6.8a4.4 4.4 0 0 1 7.5 2.8c0 6-7.5 10.6-7.5 10.6Z" />
    </Svg>
  );
}

export function BookOpen(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M3.5 5.5c2.8-.6 5.6-.2 8.5 1.4 2.9-1.6 5.7-2 8.5-1.4v12.2c-2.8-.6-5.6-.2-8.5 1.4-2.9-1.6-5.7-2-8.5-1.4V5.5Z" />
      <path d="M12 6.9v12.2" />
    </Svg>
  );
}

export function Compass(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
    </Svg>
  );
}

export function Sprout(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 21v-9" />
      <path d="M12 14c-3.7 0-6.5-2.4-6.5-6.2 3.7 0 6.5 2.4 6.5 6.2Z" />
      <path d="M12 12c0-3.8 2.8-6.2 6.5-6.2 0 3.8-2.8 6.2-6.5 6.2Z" />
    </Svg>
  );
}

export function Plane(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M10.5 13.5 4 11.4l1.7-1.7 7.5.7 4.3-4.3c.8-.8 2.1-.9 2.8-.2.7.7.6 2-.2 2.8l-4.3 4.3.7 7.5-1.7 1.7-2.1-6.5-3.2 3.2.2 2.6-1.3 1.3-1-3.7-3.7-1 1.3-1.3 2.6.2 3.2-3.2Z" />
    </Svg>
  );
}

export function Users(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 19.5c.5-3.2 2.6-5 5.5-5s5 1.8 5.5 5" />
      <path d="M16 5.4a3 3 0 0 1 0 5.2" />
      <path d="M17.7 14.7c1.6.6 2.6 2.2 2.8 4.8" />
    </Svg>
  );
}

export function TrendingUp(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m4 16.5 5.2-5.2 3.6 3.2L20 7" />
      <path d="M15 7h5v5" />
    </Svg>
  );
}

export function MapPin(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 21s6.5-5.4 6.5-11a6.5 6.5 0 1 0-13 0c0 5.6 6.5 11 6.5 11Z" />
      <circle cx="12" cy="10" r="2.3" />
    </Svg>
  );
}

export function Building(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4.5 20.5V6.2L12 3.5l7.5 2.7v14.3" />
      <path d="M3 20.5h18" />
      <path d="M8.5 9.5h1.2M14.3 9.5h1.2M8.5 13h1.2M14.3 13h1.2" />
      <path d="M10 20.5v-4h4v4" />
    </Svg>
  );
}

export function Briefcase(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3.5" y="7.5" width="17" height="12" rx="2.5" />
      <path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5" />
      <path d="M3.5 12.5c2.9 1.4 5.7 2 8.5 2s5.6-.6 8.5-2" />
      <path d="M10.8 14.5h2.4" />
    </Svg>
  );
}

export function Instagram(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.8" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export function Mail(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3" y="5.5" width="18" height="13" rx="3" />
      <path d="m4.5 7.5 7.5 5.5 7.5-5.5" />
    </Svg>
  );
}

export function Phone(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M7.2 3.8 9.5 8 7.8 9.7c1.1 2.4 3 4.3 5.4 5.4l1.7-1.7 4.2 2.3-.4 2.5c-.2 1.1-1.1 1.9-2.2 1.8C9.1 19.3 4.7 14.9 4 7.5c-.1-1.1.7-2 1.8-2.2l1.4-.2" />
    </Svg>
  );
}

export function WhatsApp(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M20.5 11.6a8.4 8.4 0 0 1-12.4 7.4L3.5 20.5l1.5-4.5a8.4 8.4 0 1 1 15.5-4.4Z" />
      <path d="M9 8.6c.2-.4.5-.4.8-.4h.4c.2 0 .4 0 .6.4l.7 1.7c.1.2 0 .5-.1.7l-.5.6c.5 1.1 1.4 2 2.5 2.5l.6-.5c.2-.2.4-.2.7-.1l1.7.7c.3.1.4.3.4.6v.4c0 .3-.1.6-.4.8-.5.4-1.2.5-2 .4-3-.5-5.4-2.9-5.9-5.9-.1-.7 0-1.4.4-1.9Z" />
    </Svg>
  );
}

export function Menu(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 7h16M4 12h16M4 17h10" />
    </Svg>
  );
}

export function X(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m6 6 12 12M18 6 6 18" />
    </Svg>
  );
}

export function Plus(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 5v14M5 12h14" />
    </Svg>
  );
}

export function ImageIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3.5" y="4.5" width="17" height="15" rx="3" />
      <circle cx="9" cy="10" r="1.5" />
      <path d="m4.5 17 4.6-4.2 3.4 3 2.4-2.1 4.6 4" />
    </Svg>
  );
}

export function Chat(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M20.5 11.5a8 8 0 0 1-11.8 7.1L3.5 20l1.3-4.8a8 8 0 1 1 15.7-3.7Z" />
      <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" strokeWidth={2.4} />
    </Svg>
  );
}

export function ClipboardCheck(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="5" y="4.5" width="14" height="16" rx="2.5" />
      <path d="M9 4.5v-1h6v1" />
      <path d="m8.8 13 2.1 2.1 4.3-4.4" />
    </Svg>
  );
}

export function Sliders(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M5 6h14M5 12h14M5 18h14" />
      <circle cx="9" cy="6" r="2" fill="white" />
      <circle cx="15" cy="12" r="2" fill="white" />
      <circle cx="8" cy="18" r="2" fill="white" />
    </Svg>
  );
}

export function BadgeCheck(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m12 3 2.2 1.7 2.7-.2.9 2.6 2.3 1.5-.9 2.6.9 2.6-2.3 1.5-.9 2.6-2.7-.2L12 21l-2.2-1.7-2.7.2-.9-2.6-2.3-1.5.9-2.6-.9-2.6 2.3-1.5.9-2.6 2.7.2L12 3Z" />
      <path d="m8.8 12.2 2.1 2.1 4.3-4.4" />
    </Svg>
  );
}

export function Sparkle(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 3.5c.7 4.3 2.7 6.3 7 7-4.3.7-6.3 2.7-7 7-.7-4.3-2.7-6.3-7-7 4.3-.7 6.3-2.7 7-7Z" />
      <path d="M19 16.5c.3 1.8 1.2 2.7 3 3-1.8.3-2.7 1.2-3 3-.3-1.8-1.2-2.7-3-3 1.8-.3 2.7-1.2 3-3Z" />
    </Svg>
  );
}

export function Quote(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M9.5 6.5C6.5 8 5 10.4 5 13.8V18h5v-5H7.4c.2-1.8 1.1-3.2 2.9-4.2l-.8-2.3ZM19 6.5c-3 1.5-4.5 3.9-4.5 7.3V18h5v-5h-2.6c.2-1.8 1.1-3.2 2.9-4.2L19 6.5Z" />
    </Svg>
  );
}
