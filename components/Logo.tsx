type MarkProps = { size?: number; className?: string };

/**
 * LuckBel mark: a rounded tile holding an "L" with a diagonal arrow rising
 * from its corner. Drawn on a 32px grid with heavy strokes so it holds up
 * at favicon size.
 */
export function LogoMark({ size = 32, className }: MarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="32" height="32" rx="9" fill="#2F8CFF" />
      <path
        d="M10 7.5V23h13"
        fill="none"
        stroke="#fff"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 18.5 23 10M17 10h6v6"
        fill="none"
        stroke="#FF8A3D"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type LogoProps = { inverted?: boolean; className?: string };

/** Mark + wordmark. The wordmark is live text so it inherits the site font. */
export function Logo({ inverted, className }: LogoProps) {
  return (
    <span className={`logo ${inverted ? "logo--inverted" : ""} ${className ?? ""}`}>
      <LogoMark size={30} />
      <span className="logo__word">
        Luck<span>Bel</span>
      </span>
    </span>
  );
}
