export default function KathmanduTruckArt({ variant = "hero" }) {
  const isDark = variant === "login";

  return (
    <svg
      viewBox="0 0 560 300"
      className="h-auto w-full rounded-2xl"
      role="img"
      aria-label="CleanKathmandu waste collection truck on a Kathmandu street"
    >
      <defs>
        <linearGradient id={`sky-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isDark ? "#114E43" : "#DDF2EC"} />
          <stop offset="100%" stopColor={isDark ? "#196B5C" : "#F3FAF8"} />
        </linearGradient>
      </defs>

      <rect width="560" height="300" rx="18" fill={`url(#sky-${variant})`} />

      {/* Distant Kathmandu hills */}
      <path
        d="M0 195 Q110 135 230 175 T440 155 T560 185 L560 245 L0 245 Z"
        fill={isDark ? "#14574B" : "#C5E8DD"}
      />

      {/* Pagoda silhouette */}
      <g transform="translate(362, 74)">
        <rect x="22" y="88" width="44" height="58" fill="#B95D42" />
        <polygon points="10,90 44,68 78,90" fill="#25594E" />
        <rect x="28" y="54" width="32" height="18" fill="#C96A4D" />
        <polygon points="16,56 44,36 72,56" fill="#25594E" />
        <rect x="34" y="25" width="20" height="14" fill="#B95D42" />
        <polygon points="24,27 44,8 64,27" fill="#25594E" />
        <line x1="44" y1="0" x2="44" y2="10" stroke="#F6C453" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Traditional brick houses left & right */}
      <g>
        <rect x="18" y="102" width="110" height="122" rx="4" fill="#B85C41" />
        <polygon points="10,104 73,74 136,104" fill="#334155" />
        <rect x="34" y="122" width="24" height="28" rx="2" fill="#E2E8F0" />
        <rect x="74" y="122" width="24" height="28" rx="2" fill="#E2E8F0" />
        <rect x="52" y="172" width="32" height="52" rx="2" fill="#7C2D12" />

        <rect x="442" y="96" width="102" height="128" rx="4" fill="#C96A4D" />
        <polygon points="434,98 493,68 552,98" fill="#334155" />
        <rect x="458" y="118" width="24" height="28" rx="2" fill="#E2E8F0" />
        <rect x="498" y="118" width="24" height="28" rx="2" fill="#E2E8F0" />
        <rect x="478" y="172" width="30" height="52" rx="2" fill="#7C2D12" />
      </g>

      {/* Trees */}
      <g>
        <rect x="150" y="180" width="8" height="44" fill="#475569" />
        <circle cx="154" cy="166" r="24" fill="#2F9E83" />
        <rect x="424" y="182" width="8" height="42" fill="#475569" />
        <circle cx="428" cy="170" r="21" fill="#2F9E83" />
      </g>

      {/* Road & Sidewalk */}
      <rect x="0" y="220" width="560" height="18" fill={isDark ? "#476C65" : "#CBD5E1"} />
      <rect x="0" y="238" width="560" height="62" rx="0" fill={isDark ? "#1E3A36" : "#475569"} />
      <line x1="24" y1="268" x2="536" y2="268" stroke="#94A3B8" strokeWidth="3" strokeDasharray="24 18" />

      {/* Green Garbage Truck */}
      <g transform="translate(152, 134)">
        {/* Cab */}
        <path d="M8 38 C8 28 16 20 26 20 L62 20 L62 96 L8 96 Z" fill="#208E77" />
        <path d="M18 30 L52 30 L52 56 L16 56 Z" fill="#BAE6FD" />
        <rect x="8" y="76" width="54" height="14" rx="3" fill="#156153" />
        {/* Compactor body */}
        <rect x="66" y="10" width="138" height="86" rx="8" fill="#28967E" />
        <rect x="78" y="22" width="30" height="62" rx="4" fill="#208E77" />
        <rect x="116" y="22" width="30" height="62" rx="4" fill="#208E77" />
        <rect x="154" y="22" width="34" height="62" rx="4" fill="#208E77" />
        {/* Hopper */}
        <polygon points="204,18 228,36 228,96 204,96" fill="#156153" />
        {/* Wheels */}
        <circle cx="38" cy="98" r="18" fill="#0F172A" />
        <circle cx="38" cy="98" r="8" fill="#94A3B8" />
        <circle cx="176" cy="98" r="18" fill="#0F172A" />
        <circle cx="176" cy="98" r="8" fill="#94A3B8" />
      </g>

      {/* Sorted Waste Bins (Organic, Recyclable, Residual) */}
      <g transform="translate(88, 178)">
        <rect x="0" y="10" width="24" height="36" rx="4" fill="#208E77" />
        <rect x="-2" y="6" width="28" height="6" rx="2" fill="#156153" />
        <rect x="30" y="10" width="24" height="36" rx="4" fill="#FFA000" />
        <rect x="28" y="6" width="28" height="6" rx="2" fill="#D97706" />
      </g>

      {/* Collector waving */}
      <g transform="translate(392, 168)">
        <circle cx="14" cy="10" r="8" fill="#FDBA74" />
        <path d="M6 8 Q14 0 22 8" fill="#208E77" />
        <rect x="5" y="20" width="18" height="24" rx="4" fill="#FFA000" />
        <rect x="7" y="44" width="6" height="18" rx="2" fill="#1E293B" />
        <rect x="15" y="44" width="6" height="18" rx="2" fill="#1E293B" />
      </g>
    </svg>
  );
}
