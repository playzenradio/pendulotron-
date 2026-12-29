export default function Coffin({ className = "" }) {
  return (
    <svg
      viewBox="0 0 100 130"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Coffin shape */}
      <path
        d="M35 5 L65 5 L80 30 L80 115 Q80 120 75 120 L25 120 Q20 120 20 115 L20 30 Z"
        fill="#2a1a0e"
        stroke="#c9a84c"
        strokeWidth="2"
      />
      {/* Wood grain lines */}
      <line x1="30" y1="20" x2="30" y2="112" stroke="#3a2a1a" strokeWidth="1" />
      <line x1="50" y1="10" x2="50" y2="112" stroke="#3a2a1a" strokeWidth="1" />
      <line x1="70" y1="20" x2="70" y2="112" stroke="#3a2a1a" strokeWidth="1" />
      {/* Cross */}
      <rect x="46" y="35" width="8" height="40" rx="1.5" fill="#c9a84c" />
      <rect x="33" y="48" width="34" height="8" rx="1.5" fill="#c9a84c" />
      {/* Hinges */}
      <rect x="19" y="40" width="6" height="10" rx="1" fill="#c9a84c" opacity="0.8" />
      <rect x="19" y="80" width="6" height="10" rx="1" fill="#c9a84c" opacity="0.8" />
      <rect x="75" y="40" width="6" height="10" rx="1" fill="#c9a84c" opacity="0.8" />
      <rect x="75" y="80" width="6" height="10" rx="1" fill="#c9a84c" opacity="0.8" />
      {/* Handle */}
      <ellipse cx="50" cy="100" rx="12" ry="4" fill="none" stroke="#c9a84c" strokeWidth="2" />
    </svg>
  );
}