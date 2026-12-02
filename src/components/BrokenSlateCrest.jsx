/**
 * Bespoke 3D Broken Slate / Shattered Neon Crest & Minimalist Cyber Avatar Emblem.
 * Dark metallic geometric slate shield split by a glowing cyan/magenta fracture line
 * with floating shards and an etched futuristic cyber-visor silhouette.
 */
export default function BrokenSlateCrest({ size = 48 }) {
  return (
    <div className="crest-perspective" aria-hidden="true">
      <div className="broken-slate-crest" style={{ width: size, height: size }}>
        <svg
          viewBox="0 0 64 64"
          width={size}
          height={size}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="slateLeft" x1="8" y1="6" x2="36" y2="58" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1e2949" />
              <stop offset="55%" stopColor="#0e1429" />
              <stop offset="100%" stopColor="#070a17" />
            </linearGradient>
            <linearGradient id="slateRight" x1="32" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#263358" />
              <stop offset="60%" stopColor="#121933" />
              <stop offset="100%" stopColor="#080b19" />
            </linearGradient>
            <linearGradient id="fractureGlow" x1="18" y1="6" x2="46" y2="58" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00e5ff" />
              <stop offset="55%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#ff2e93" />
            </linearGradient>
            <linearGradient id="visorGrad" x1="20" y1="22" x2="44" y2="34" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00e5ff" />
              <stop offset="100%" stopColor="#ff2e93" />
            </linearGradient>
          </defs>

          {/* Left Broken Slate Shield Half */}
          <path
            d="M31 6L11 14L13 36L29 56L31 43L26 34L33 24L28 15L31 6Z"
            fill="url(#slateLeft)"
            stroke="rgba(0, 229, 255, 0.5)"
            strokeWidth="1.3"
          />

          {/* Right Broken Slate Shield Half (slightly offset for broken-slate 3D split) */}
          <path
            d="M35 7L53 15L51 37L34 57L35 44L30 35L37 25L32 16L35 7Z"
            fill="url(#slateRight)"
            stroke="rgba(255, 46, 147, 0.5)"
            strokeWidth="1.3"
          />

          {/* Glowing Cyan / Magenta Fracture Seam */}
          <path
            d="M33 6.5L30 15.5L35 24.5L28 34.5L33 43.5L31.5 56.5"
            stroke="url(#fractureGlow)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Minimalist Etched Cyber Avatar Helmet & Visor Silhouette */}
          <path
            d="M22 25L26 19H38L42 25L40 38L32 43L24 38L22 25Z"
            fill="rgba(5, 7, 17, 0.72)"
            stroke="rgba(255, 255, 255, 0.25)"
            strokeWidth="1"
          />
          <path
            d="M23.5 26.5L30 28.5H34L40.5 26.5L38.5 31L32 32.2L25.5 31L23.5 26.5Z"
            fill="url(#visorGrad)"
          />

          {/* Floating Shattered Slate Shards */}
          <g className="crest-shard-float">
            <polygon points="49,7 56,5 54,11" fill="#00e5ff" opacity="0.88" />
            <polygon points="8,41 12,38 11,45" fill="#ff2e93" opacity="0.88" />
            <polygon points="45,51 50,48 48,54" fill="#00e5ff" opacity="0.72" />
          </g>
        </svg>
        <span className="crest-specular" />
      </div>
    </div>
  );
}
