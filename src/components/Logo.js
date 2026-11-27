export default function Logo({ size = 36, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M24 3L6 10.5V24C6 33.75 14.1 42.84 24 45C33.9 42.84 42 33.75 42 24V10.5L24 3Z"
        fill="#10B981"
      />
      <path
        d="M24 7L10 13.5V24C10 31.9 16.9 39.3 24 41.4C31.1 39.3 38 31.9 38 24V13.5L24 7Z"
        fill="#059669"
      />
      <polygon
        points="24,13 35,18.5 24,24 13,18.5"
        fill="white"
        opacity="0.95"
      />
      <rect x="22.5" y="24" width="3" height="6" rx="1" fill="white" opacity="0.9" />
      <rect x="20" y="29.5" width="8" height="2.5" rx="1.25" fill="white" opacity="0.9" />
      <line x1="34.5" y1="18.5" x2="34.5" y2="25" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.85"/>
      <circle cx="34.5" cy="26.5" r="1.5" fill="white" opacity="0.85" />
    </svg>
  );
}
