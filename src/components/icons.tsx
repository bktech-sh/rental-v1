/**
 * RantauDrive icon set.
 * One consistent family: outline, 1.6 stroke width, 24×24, round caps/joins.
 * SVG only — no emoji. Inherits `currentColor`.
 */
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function base(props: IconProps) {
  return {
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    focusable: false,
    ...props,
  };
}

export const CarIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M5 11l1.5-4.2A2 2 0 0 1 8.4 5.5h7.2a2 2 0 0 1 1.9 1.3L19 11" />
    <path d="M3 16v-2.5A2.5 2.5 0 0 1 5.5 11h13A2.5 2.5 0 0 1 21 13.5V16a1 1 0 0 1-1 1h-1" />
    <path d="M5 17H4a1 1 0 0 1-1-1" />
    <circle cx="7" cy="17" r="1.6" />
    <circle cx="17" cy="17" r="1.6" />
    <path d="M9 17h6" />
  </svg>
);

export const ScooterIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="6" cy="17" r="2.6" />
    <circle cx="18" cy="17" r="2.6" />
    <path d="M8.5 17h6.9l1.6-6.5" />
    <path d="M14 6h2l1.5 4.5" />
    <path d="M6 17l3.2-6H13" />
    <path d="M4.5 9h3l1 2" />
  </svg>
);

export const SteeringIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="2.4" />
    <path d="M12 3.5V9.6M4.2 9.5l5.6 1.8M19.8 9.5l-5.6 1.8" />
  </svg>
);

export const ShieldIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 3l7 2.5v5.2c0 4.4-3 8-7 10.3-4-2.3-7-5.9-7-10.3V5.5L12 3Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export const SparkleIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
    <path d="M8 8l1.5 1.5M14.5 14.5 16 16M16 8l-1.5 1.5M9.5 14.5 8 16" />
  </svg>
);

export const HeadsetIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4 13v-1a8 8 0 0 1 16 0v1" />
    <rect x="3" y="13" width="3.5" height="6" rx="1.4" />
    <rect x="17.5" y="13" width="3.5" height="6" rx="1.4" />
    <path d="M20 19a3 3 0 0 1-3 3h-2.5" />
  </svg>
);

export const CalendarXIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
    <path d="M3.5 9.5h17M8 3.5v3M16 3.5v3" />
    <path d="m10 13 4 4M14 13l-4 4" />
  </svg>
);

export const SeatIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M6 4h1.5a2 2 0 0 1 2 1.7l.8 6.3" />
    <path d="M9.5 14h6.2a2 2 0 0 1 2 2.3l-.3 2.2" />
    <path d="M6 10h3.5" />
    <path d="M18 20H9.5a2.5 2.5 0 0 1-2.5-2.5V10" />
  </svg>
);

export const GearIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M8 5v14M16 5v14" />
    <path d="M8 9h8M8 15h8" />
    <circle cx="8" cy="5" r="1.4" />
    <circle cx="16" cy="5" r="1.4" />
    <circle cx="8" cy="19" r="1.4" />
  </svg>
);

export const FuelIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M5 20V6a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v14" />
    <path d="M4 20h11" />
    <path d="M14 9h2.5A1.5 1.5 0 0 1 18 10.5V16a1.6 1.6 0 0 0 3.2 0V9l-2-2.4" />
    <path d="M7 8h5" />
  </svg>
);

export const RoadIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M7 20 9 4M17 20 15 4" />
    <path d="M12 5v2.5M12 11v2.5M12 16.5V19" />
  </svg>
);

export const PinIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 21c4-3.6 6.5-6.8 6.5-10a6.5 6.5 0 1 0-13 0c0 3.2 2.5 6.4 6.5 10Z" />
    <circle cx="12" cy="11" r="2.3" />
  </svg>
);

export const PlaneIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M10.5 13.5 3.5 15l-.5-2 6-3.5-1-5.2L10 3l2.5 5.3L18 5.5a1.6 1.6 0 0 1 1.7 2.6L15 12l1 6-1.7.6-2.8-5.1Z" />
  </svg>
);

export const StarIcon = (p: IconProps) => (
  <svg {...base({ fill: "currentColor", stroke: "none", ...p })}>
    <path d="m12 3.5 2.4 5 5.5.7-4 3.8 1 5.4L12 21l-4.9 2.4 1-5.4-4-3.8 5.5-.7L12 3.5Z" />
  </svg>
);

export const ChevronDownIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const ArrowRightIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
);

export const CheckIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m5 12 4.5 4.5L19 7" />
  </svg>
);

export const WhatsAppIcon = (p: IconProps) => (
  <svg {...base({ strokeWidth: 1.4, ...p })}>
    <path d="M3.5 20.5 5 16a8 8 0 1 1 3 3l-4.5 1.5Z" />
    <path d="M9 8.8c.2 2 1.5 3.7 3.4 4.6.6.3 1 .2 1.4-.2l.6-.7c.2-.2.5-.3.8-.1l1.4.7c.3.2.4.5.2.9-.5 1-1.6 1.4-2.7 1.1-2.7-.7-4.8-2.8-5.5-5.5-.3-1.1.1-2.2 1.1-2.7.4-.2.7 0 .9.2l.7 1.4c.2.3.1.6-.1.8l-.7.6c-.4.4-.5.8-.2 1.4" />
  </svg>
);

export const InstagramIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="4" y="4" width="16" height="16" rx="4.5" />
    <circle cx="12" cy="12" r="3.4" />
    <circle cx="16.5" cy="7.5" r="0.6" fill="currentColor" />
  </svg>
);

export const ChildSeatIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M7 4h2.5a2 2 0 0 1 2 1.6L13 12" />
    <path d="M7 12h7l2 4H8a2 2 0 0 1-2-2V6" />
    <path d="M11 20h5" />
  </svg>
);

export const HelmetIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4 13a8 8 0 0 1 15.6-2.5A4 4 0 0 1 18 18H6a2 2 0 0 1-2-2Z" />
    <path d="M12 18v-4M9 14h9" />
  </svg>
);

export const InfinityIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M7 9a3 3 0 1 0 0 6c1.5 0 2.5-1 3.5-3M17 15a3 3 0 1 0 0-6c-1.5 0-2.5 1-3.5 3" />
    <path d="M10.5 12c1-2 2-3 3.5-3" />
  </svg>
);

export const ClockIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </svg>
);
