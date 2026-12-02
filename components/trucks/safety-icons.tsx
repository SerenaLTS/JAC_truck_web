import type { ReactNode } from 'react';

function Frame({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 100 80"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}
export function BrakingIcon() {
  return (
    <Frame>
      <path d="M5 18h44v35H5zM49 28h15l12 15v17H62M49 53v7H24M5 53v7h6M55 34h7l8 10H55z" />
      <circle cx="17" cy="60" r="8" />
      <circle cx="54" cy="60" r="8" />
      <path d="M83 38q10 12 0 24M91 30q16 20 0 40" />
    </Frame>
  );
}
export function LaneIcon() {
  return (
    <Frame>
      <path d="M14 72 38 8M86 72 62 8M50 10v12m0 12v14m0 12v12" />
    </Frame>
  );
}
export function CruiseIcon() {
  return (
    <Frame>
      <circle cx="52" cy="43" r="30" />
      <path d="M52 22a21 21 0 0 1 21 21M32 38a21 21 0 0 1 5-10M45 36 32 23M20 12l-6-6M52 13V6" />
      <circle cx="52" cy="43" r="7" />
    </Frame>
  );
}
export function VisionIcon() {
  return (
    <Frame>
      <text
        x="50"
        y="43"
        textAnchor="middle"
        fill="currentColor"
        stroke="none"
        fontFamily="Arial, sans-serif"
        fontSize="30"
        fontWeight="700"
      >
        360°
      </text>
      <path d="M17 34C-4 50 14 63 42 65M34 57l10 8-10 8M84 34c21 16 3 29-25 31M67 57l-10 8 10 8" />
    </Frame>
  );
}
export function AirbagIcon() {
  return (
    <Frame>
      <rect x="14" y="5" width="10" height="17" rx="4" />
      <path d="m16 26 5 34h31q7 0 7 7v5H20q-6 0-6-7V31q0-6 6-6M29 54l14-4 6 8" />
      <circle cx="43" cy="25" r="8" />
      <path d="m40 35-6 13 15-2M58 34l9 11" />
      <ellipse cx="71" cy="25" rx="13" ry="17" transform="rotate(25 71 25)" />
      <path d="m83 42 5 4m-8 2 4 4" />
    </Frame>
  );
}
export function HillIcon() {
  return (
    <Frame>
      <path d="m8 73 84-24" />
      <g transform="rotate(-16 48 40)">
        <path d="M12 15h43v31H12zM55 25h16l13 15v12H71M55 46v6H30M12 46v6h5M61 30h8l8 11H61z" />
        <circle cx="24" cy="54" r="7" />
        <circle cx="64" cy="54" r="7" />
      </g>
    </Frame>
  );
}
