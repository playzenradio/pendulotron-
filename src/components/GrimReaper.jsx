export default function GrimReaper({ className = "" }) {
  return (
    <svg
      viewBox="0 0 100 120"
      className={className}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Scythe handle */}
      <rect x="48" y="30" width="4" height="75" rx="2" fill="#c9a84c" />
      {/* Scythe blade */}
      <path
        d="M52 32 Q80 10 85 35 Q75 25 52 42 Z"
        fill="#c9a84c"
        stroke="#a07830"
        strokeWidth="1"
      />
      {/* Robe body */}
      <path
        d="M30 60 Q25 90 20 115 L80 115 Q75 90 70 60 Q60 55 50 55 Q40 55 30 60 Z"
        fill="#1a1a2e"
        stroke="#3a3a5e"
        strokeWidth="1.5"
      />
      {/* Hood */}
      <path
        d="M32 62 Q28 45 50 38 Q72 45 68 62 Q60 58 50 58 Q40 58 32 62 Z"
        fill="#0f0f1e"
        stroke="#3a3a5e"
        strokeWidth="1.5"
      />
      {/* Hood shadow / face void */}
      <ellipse cx="50" cy="52" rx="10" ry="8" fill="#050508" />
      {/* Glowing eyes */}
      <ellipse cx="45" cy="51" rx="2.5" ry="2" fill="#c9a84c" opacity="0.9" />
      <ellipse cx="55" cy="51" rx="2.5" ry="2" fill="#c9a84c" opacity="0.9" />
      {/* Bony hand holding scythe */}
      <path
        d="M50 75 Q58 72 62 68 Q65 65 63 62 Q61 60 59 63 Q57 60 55 63 Q53 60 51 63 Q50 65 50 75 Z"
        fill="#d4c5a9"
      />
    </svg>
  );
}