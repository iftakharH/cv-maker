/**
 * Drawn icon set — one consistent stroke and weight, no glyph fonts.
 */
const GLYPHS = {
  up: <path d="M6 14l6-6 6 6" />,
  down: <path d="M6 10l6 6 6-6" />,
  x: <path d="M6 6l12 12M18 6L6 18" />,
  plus: <path d="M12 5v14M5 12h14" />,
  dup: (
    <>
      <rect x="9" y="9" width="11" height="11" />
      <path d="M15 4H4v11" />
    </>
  ),
  doc: (
    <>
      <path d="M6 2h9l5 5v15H6z" />
      <path d="M9 12h7M9 16h7" />
    </>
  ),
  code: <path d="M9 6l-5 6 5 6M15 6l5 6-5 6" />,
  check: <path d="M5 12.5l4.5 4.5L19 6.5" />,
  pen: (
    <>
      <path d="M4 20l4.5-1L20 7.5 16.5 4 5 15.5z" />
      <path d="M13.5 7l3.5 3.5" />
    </>
  ),
  eyeOpen: (
    <>
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z" />
      <circle cx="12" cy="12" r="2.6" />
    </>
  ),
  eyeClosed: <path d="M3 13c3 3 6 4 9 4s6-1 9-4M5 16l-1.5 2M19 16l1.5 2M12 17.5V20" />,
  file: (
    <>
      <path d="M6 2h9l5 5v15H6z" />
      <path d="M15 2v5h5" />
    </>
  ),
  upload: <path d="M12 17V5m0 0L7 10m5-5l5 5M4 19h16" />,
  download: <path d="M12 5v12m0 0l5-5m-5 5l-5-5M4 21h16" />,
  home: <path d="M4 11l8-7 8 7v9h-5v-6h-6v6H4z" />,
};

export default function Icon({ name, size = 15, className = "" }) {
  const glyph = GLYPHS[name];
  if (!glyph) return null;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {glyph}
    </svg>
  );
}
