export default function BrandLogo({ darkText = false }: { darkText?: boolean }) {
  return (
    <span className={`brand-logo ${darkText ? "is-dark" : ""}`}>
      <svg viewBox="0 0 36 36" width="28" height="28" aria-hidden="true">
        <defs>
          <pattern
            id="succeedo-stripes"
            width="4"
            height="4"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(42)"
          >
            <rect width="2.2" height="4" fill="#b8e04e" />
          </pattern>
        </defs>
        <circle cx="18" cy="18" r="17" fill="url(#succeedo-stripes)" />
      </svg>
      <span className="brand-wordmark">
        <strong>
          Succeedo<i aria-hidden="true" />
        </strong>
        <small>Digital Marketing</small>
      </span>
    </span>
  );
}
