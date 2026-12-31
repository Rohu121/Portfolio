import { useId, useState } from 'react';
import type { ArtworkId, ProjectItem } from '../data/projects';

interface ProjectScreenArtProps {
  project: ProjectItem;
  className?: string;
}

function SvgArtwork({ art, uid }: { art: ArtworkId; uid: string }) {
  const id = (name: string) => `${uid}-${name}`;

  switch (art) {
    case 'mobile':
      return (
        <svg viewBox="0 0 240 310" preserveAspectRatio="xMidYMid slice" fill="none" className="w-full h-full block">
          <defs>
            <radialGradient id={id('glow')} cx=".5" cy=".38" r=".62">
              <stop stopColor="#2674ff" stopOpacity=".46" />
              <stop offset="1" stopColor="#070a12" stopOpacity="0" />
            </radialGradient>
            <pattern id={id('grid')} width="16" height="16" patternUnits="userSpaceOnUse">
              <path d="M16 0H0V16" stroke="#2f4a84" strokeOpacity=".26" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="240" height="310" fill="#080b12" />
          <rect width="240" height="310" fill={`url(#${id('grid')})`} />
          <rect width="240" height="310" fill={`url(#${id('glow')})`} />
          <g transform="translate(40 28) rotate(-4 80 112)">
            <rect x="0" y="0" width="160" height="236" rx="26" fill="#0a0e17" stroke="#313c54" strokeWidth="3" />
            <rect x="14" y="16" width="22" height="5" rx="2.5" fill="#fff" opacity=".68" />
            <rect x="122" y="16" width="24" height="5" rx="2.5" fill="#fff" opacity=".45" />
            <rect x="14" y="34" width="62" height="68" rx="13" fill="#2674ff" />
            <rect x="22" y="42" width="22" height="22" rx="7" fill="rgba(255,255,255,.22)" />
            <rect x="27" y="47" width="12" height="10" rx="2.5" stroke="#fff" strokeWidth="1.5" />
            <line x1="27" y1="53" x2="39" y2="53" stroke="#fff" strokeWidth="1.3" />
            <rect x="22" y="75" width="32" height="6" rx="3" fill="#fff" />
            <rect x="22" y="85" width="44" height="4" rx="2" fill="rgba(255,255,255,.72)" />
            <rect x="84" y="34" width="62" height="68" rx="13" fill="#181d27" stroke="#283042" />
            <rect x="92" y="42" width="22" height="22" rx="7" fill="#242c3c" />
            <path d="M97 56h12a6 6 0 0 0-12 0Z" stroke="#d5dce9" strokeWidth="1.4" />
            <rect x="92" y="75" width="28" height="6" rx="3" fill="#e5e8f0" />
            <rect x="92" y="85" width="40" height="4" rx="2" fill="#8d96a8" />
            <rect x="14" y="110" width="62" height="68" rx="13" fill="#181d27" stroke="#283042" />
            <rect x="22" y="118" width="22" height="22" rx="7" fill="#242c3c" />
            <rect x="27" y="124" width="12" height="9" rx="2.5" stroke="#d5dce9" strokeWidth="1.4" />
            <rect x="22" y="151" width="40" height="6" rx="3" fill="#e5e8f0" />
            <rect x="22" y="161" width="34" height="4" rx="2" fill="#8d96a8" />
            <rect x="84" y="110" width="62" height="68" rx="13" fill="#181d27" stroke="#283042" />
            <rect x="92" y="118" width="22" height="22" rx="7" fill="#242c3c" />
            <path d="M97 132v-6a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6M97 129h12" stroke="#d5dce9" strokeWidth="1.4" />
            <rect x="92" y="151" width="32" height="6" rx="3" fill="#e5e8f0" />
            <rect x="92" y="161" width="42" height="4" rx="2" fill="#8d96a8" />
            <rect x="0" y="194" width="160" height="42" rx="18" fill="#171c26" />
            <rect x="14" y="204" width="54" height="22" rx="11" fill="#2674ff" />
            <circle cx="92" cy="215" r="5" fill="#6f788c" />
            <circle cx="115" cy="215" r="5" fill="#6f788c" />
            <circle cx="138" cy="215" r="5" fill="#6f788c" />
          </g>
        </svg>
      );

    case 'flow':
      return (
        <svg viewBox="0 0 240 310" preserveAspectRatio="xMidYMid slice" fill="none" className="w-full h-full block">
          <defs>
            <radialGradient id={id('glow')} cx=".5" cy=".42" r=".6">
              <stop stopColor="#2674ff" stopOpacity=".38" />
              <stop offset="1" stopColor="#080b12" stopOpacity="0" />
            </radialGradient>
            <pattern id={id('grid')} width="16" height="16" patternUnits="userSpaceOnUse">
              <path d="M16 0H0V16" stroke="#2f4a84" strokeOpacity=".24" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="240" height="310" fill="#080b12" />
          <rect width="240" height="310" fill={`url(#${id('grid')})`} />
          <rect width="240" height="310" fill={`url(#${id('glow')})`} />
          <rect x="24" y="34" width="192" height="216" rx="20" fill="#181d27" stroke="#2b344a" strokeWidth="1.5" />
          <rect x="24" y="34" width="192" height="12" rx="6" fill="#df9555" />
          <rect x="40" y="60" width="160" height="36" rx="10" fill="#232936" />
          <text x="54" y="83" fill="#fff" fontFamily="Instrument Sans, sans-serif" fontSize="14" fontWeight="700">YPR</text>
          <path d="M92 78h56" stroke="#47536d" strokeWidth="1.8" strokeDasharray="4 3" />
          <text x="157" y="83" fill="#fff" fontFamily="Instrument Sans, sans-serif" fontSize="14" fontWeight="700">SUR</text>
          <path d="M24 114h192" stroke="#31394d" strokeWidth="1.5" strokeDasharray="5 4" />
          <circle cx="24" cy="114" r="10" fill="#080b12" />
          <circle cx="216" cy="114" r="10" fill="#080b12" />
          <circle cx="120" cy="114" r="14" fill="#2674ff" />
          <path d="M116 109v10M124 109v10" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
          <rect x="40" y="138" width="76" height="46" rx="10" fill="#232936" />
          <rect x="47" y="146" width="46" height="13" rx="4" fill="#dc383b" />
          <text x="52" y="155" fill="#fff" fontFamily="Instrument Sans, sans-serif" fontSize="7.5" fontWeight="700">SL · WL</text>
          <rect x="47" y="166" width="52" height="5" rx="2.5" fill="#9ca6ba" />
          <rect x="124" y="138" width="76" height="46" rx="10" fill="rgba(38,116,255,.16)" stroke="#2674ff" strokeWidth="1.5" />
          <rect x="131" y="146" width="52" height="13" rx="4" fill="#23a55a" />
          <text x="136" y="155" fill="#fff" fontFamily="Instrument Sans, sans-serif" fontSize="7.5" fontWeight="700">3A · OPEN</text>
          <rect x="131" y="166" width="44" height="5" rx="2.5" fill="#fff" />
          <rect x="40" y="198" width="160" height="36" rx="10" fill="#2674ff" />
          <rect x="82" y="213" width="76" height="6" rx="3" fill="#fff" />
        </svg>
      );

    case 'emblem':
      return (
        <svg viewBox="0 0 240 310" preserveAspectRatio="xMidYMid slice" fill="none" className="w-full h-full block">
          <defs>
            <radialGradient id={id('bg')} cx=".5" cy=".42" r=".65">
              <stop stopColor="#f5a524" stopOpacity=".46" />
              <stop offset=".58" stopColor="#5e3606" stopOpacity=".28" />
              <stop offset="1" stopColor="#0f0a04" />
            </radialGradient>
            <linearGradient id={id('gold')} x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#ffe8ad" />
              <stop offset="1" stopColor="#f59e0b" />
            </linearGradient>
          </defs>
          <rect width="240" height="310" fill="#100b05" />
          <rect width="240" height="310" fill={`url(#${id('bg')})`} />
          <circle cx="120" cy="136" r="90" stroke="#f5a524" strokeOpacity=".18" strokeDasharray="4 6" />
          <circle cx="120" cy="136" r="70" stroke="#f5a524" strokeOpacity=".28" />
          <path
            d="M120 76c26 24 38 48 38 66 0 19-17 34-38 34s-38-15-38-34c0-18 12-42 38-66Z"
            fill={`url(#${id('gold')})`}
            fillOpacity=".18"
            stroke={`url(#${id('gold')})`}
            strokeWidth="2.4"
          />
          <path
            d="M68 150c15-15 32-17 52-2 20-15 37-13 52 2-13 20-30 30-52 30s-39-10-52-30Z"
            fill={`url(#${id('gold')})`}
            fillOpacity=".24"
            stroke={`url(#${id('gold')})`}
            strokeWidth="2"
          />
          <circle cx="120" cy="126" r="24" stroke={`url(#${id('gold')})`} strokeWidth="2" />
          <ellipse cx="120" cy="126" rx="11" ry="24" stroke={`url(#${id('gold')})`} strokeWidth="1.5" />
          <path d="M96 126h48M100 114c12 4 28 4 40 0M100 138c12-4 28-4 40 0" stroke={`url(#${id('gold')})`} strokeWidth="1.4" />
          <text
            x="120"
            y="214"
            textAnchor="middle"
            fill="#ffe29a"
            fontFamily="Bricolage Grotesque, sans-serif"
            fontSize="13"
            fontWeight="700"
            letterSpacing="2.4"
          >
            G20 · 2023
          </text>
        </svg>
      );

    case 'web':
      return (
        <svg viewBox="0 0 240 310" preserveAspectRatio="xMidYMid slice" fill="none" className="w-full h-full block">
          <defs>
            <radialGradient id={id('glow')} cx=".5" cy=".34" r=".65">
              <stop stopColor="#22c55e" stopOpacity=".38" />
              <stop offset="1" stopColor="#06140e" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#1b5e41" />
              <stop offset="1" stopColor="#0b291d" />
            </linearGradient>
          </defs>
          <rect width="240" height="310" fill="#06140e" />
          <rect width="240" height="310" fill={`url(#${id('glow')})`} />
          <rect x="18" y="38" width="204" height="206" rx="15" fill="#0d2219" stroke="#285943" strokeWidth="1.5" />
          <path d="M18 64h204" stroke="#234d3a" strokeWidth="1.5" />
          <circle cx="33" cy="51" r="3.2" fill="#4ade80" opacity=".68" />
          <circle cx="44" cy="51" r="3.2" fill="#4ade80" opacity=".42" />
          <circle cx="55" cy="51" r="3.2" fill="#4ade80" opacity=".25" />
          <rect x="74" y="47" width="132" height="8" rx="4" fill="#163b2b" />
          <rect x="30" y="76" width="180" height="82" rx="10" fill={`url(#${id('sky')})`} />
          <path d="M30 144l38-30 28 20 36-32 34 26 44-24v54H30v-14Z" fill="#22c55e" opacity=".26" />
          <path d="M30 152l48-26 36 16 40-22 56 26v12H30v-6Z" fill="#0d2b1f" opacity=".82" />
          <text x="42" y="102" fill="#ecfdf5" fontFamily="Bricolage Grotesque, sans-serif" fontSize="11.5" fontWeight="700">
            Delhi Forest
          </text>
          <rect x="42" y="110" width="54" height="4.5" rx="2.2" fill="#a7f3d0" opacity=".8" />
          <rect x="30" y="168" width="55" height="62" rx="9" fill="#143628" stroke="#265942" />
          <rect x="92.5" y="168" width="55" height="62" rx="9" fill="#143628" stroke="#265942" />
          <rect x="155" y="168" width="55" height="62" rx="9" fill="#143628" stroke="#265942" />
          <circle cx="46" cy="184" r="6" fill="#34d399" opacity=".85" />
          <circle cx="108" cy="184" r="6" fill="#34d399" opacity=".85" />
          <circle cx="171" cy="184" r="6" fill="#34d399" opacity=".85" />
          <rect x="40" y="200" width="32" height="4.5" rx="2.2" fill="#d1fae5" opacity=".75" />
          <rect x="102" y="200" width="32" height="4.5" rx="2.2" fill="#d1fae5" opacity=".75" />
          <rect x="165" y="200" width="32" height="4.5" rx="2.2" fill="#d1fae5" opacity=".75" />
        </svg>
      );

    case 'map':
      return (
        <svg viewBox="0 0 240 310" preserveAspectRatio="xMidYMid slice" fill="none" className="w-full h-full block">
          <defs>
            <radialGradient id={id('glow')} cx=".5" cy=".44" r=".62">
              <stop stopColor="#06b6d4" stopOpacity=".36" />
              <stop offset="1" stopColor="#06141a" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="240" height="310" fill="#06141a" />
          <rect width="240" height="310" fill={`url(#${id('glow')})`} />
          <path
            d="M-10 82c60-32 140 44 260-22M-10 140c80-40 150 54 260-12M-10 198c70-22 140 32 260-30M-10 246c65-18 145 24 260-22"
            stroke="#164e63"
            strokeWidth="1.4"
          />
          <path d="M46 186C78 106 130 162 186 76" stroke="#22d3ee" strokeWidth="3.8" strokeDasharray="7 5" strokeLinecap="round" />
          <circle cx="46" cy="186" r="10" fill="#083344" stroke="#22d3ee" strokeWidth="3" />
          <circle cx="186" cy="76" r="15" fill="#22d3ee" fillOpacity=".22" stroke="#22d3ee" strokeWidth="2.8" />
          <circle cx="186" cy="76" r="5" fill="#fff" />
          <rect x="30" y="206" width="180" height="38" rx="11" fill="#0c2a36" stroke="#1f5d73" />
          <rect x="44" y="218" width="84" height="6" rx="3" fill="#e0f2fe" />
          <rect x="44" y="229" width="52" height="4" rx="2" fill="#7dd3fc" opacity=".6" />
          <rect x="156" y="217" width="40" height="16" rx="8" fill="#22d3ee" />
        </svg>
      );

    case 'ecom':
      return (
        <svg viewBox="0 0 240 310" preserveAspectRatio="xMidYMid slice" fill="none" className="w-full h-full block">
          <defs>
            <radialGradient id={id('glow')} cx=".5" cy=".42" r=".62">
              <stop stopColor="#6366f1" stopOpacity=".44" />
              <stop offset="1" stopColor="#0d0d21" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="240" height="310" fill="#0d0d21" />
          <rect width="240" height="310" fill={`url(#${id('glow')})`} />
          <rect x="26" y="42" width="188" height="118" rx="15" fill="#1b1b3a" stroke="#43438c" />
          <rect x="44" y="60" width="38" height="38" rx="10" fill="#818cf8" />
          <circle cx="114" cy="79" r="19" fill="#c084fc" />
          <polygon points="168,60 188,98 148,98" fill="#38bdf8" />
          <rect x="44" y="116" width="152" height="24" rx="7" fill="#272752" />
          <rect x="56" y="125" width="76" height="6" rx="3" fill="#e0e7ff" opacity=".8" />
          <rect x="26" y="172" width="88" height="68" rx="13" fill="#1b1b3a" stroke="#43438c" />
          <rect x="40" y="190" width="52" height="6" rx="3" fill="#a5b4fc" />
          <rect x="40" y="204" width="34" height="5" rx="2.5" fill="#6366f1" opacity=".8" />
          <rect x="126" y="172" width="88" height="68" rx="13" fill="#4f46e5" />
          <rect x="140" y="190" width="58" height="8" rx="4" fill="#fff" />
          <rect x="140" y="206" width="38" height="6" rx="3" fill="rgba(255,255,255,.68)" />
        </svg>
      );

    case 'system':
      return (
        <svg viewBox="0 0 240 310" preserveAspectRatio="xMidYMid slice" fill="none" className="w-full h-full block">
          <defs>
            <pattern id={id('dots')} width="14" height="14" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="#38bdf8" fillOpacity=".24" />
            </pattern>
          </defs>
          <rect width="240" height="310" fill="#091322" />
          <rect width="240" height="310" fill={`url(#${id('dots')})`} />
          <rect x="24" y="42" width="192" height="202" rx="16" fill="#102138" stroke="#224a78" strokeDasharray="5 4" />
          <rect x="40" y="62" width="96" height="32" rx="8" fill="#2563eb" />
          <rect x="58" y="75" width="60" height="6" rx="3" fill="#fff" />
          <rect x="146" y="62" width="54" height="32" rx="16" fill="#173254" stroke="#38bdf8" />
          <circle cx="184" cy="78" r="9.5" fill="#38bdf8" />
          <rect x="40" y="110" width="160" height="46" rx="10" fill="#173254" />
          <rect x="54" y="125" width="84" height="6" rx="3" fill="#e0f2fe" />
          <rect x="54" y="137" width="54" height="4" rx="2" fill="#7dd3fc" opacity=".62" />
          <rect x="40" y="172" width="74" height="52" rx="10" fill="#173254" stroke="#254c7a" />
          <rect x="126" y="172" width="74" height="52" rx="10" fill="#173254" stroke="#254c7a" />
          <path d="M114 198h12" stroke="#38bdf8" strokeWidth="2" />
        </svg>
      );

    case 'swot':
      return (
        <svg viewBox="0 0 240 310" preserveAspectRatio="xMidYMid slice" fill="none" className="w-full h-full block">
          <defs>
            <radialGradient id={id('glow')} cx=".5" cy=".42" r=".62">
              <stop stopColor="#f97316" stopOpacity=".36" />
              <stop offset="1" stopColor="#170d06" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="240" height="310" fill="#170d06" />
          <rect width="240" height="310" fill={`url(#${id('glow')})`} />
          <rect x="24" y="42" width="90" height="74" rx="12" fill="#ea580c" />
          <text x="36" y="64" fill="rgba(255,255,255,.85)" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="600">S</text>
          <path d="M38 98l20-20 14 12 24-26" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="126" y="42" width="90" height="74" rx="12" fill="#2b1a0e" stroke="#663a19" />
          <text x="138" y="64" fill="#fdba74" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="600">W</text>
          <rect x="138" y="80" width="54" height="6" rx="3" fill="#fed7aa" opacity=".6" />
          <rect x="138" y="92" width="40" height="5" rx="2.5" fill="#fb923c" opacity=".4" />
          <rect x="24" y="128" width="90" height="74" rx="12" fill="#2b1a0e" stroke="#663a19" />
          <text x="36" y="150" fill="#fdba74" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="600">O</text>
          <rect x="36" y="166" width="58" height="6" rx="3" fill="#fed7aa" opacity=".6" />
          <rect x="36" y="178" width="42" height="5" rx="2.5" fill="#fb923c" opacity=".4" />
          <rect x="126" y="128" width="90" height="74" rx="12" fill="#472610" stroke="#f97316" strokeOpacity=".55" />
          <text x="138" y="150" fill="#fff" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="600">T</text>
          <rect x="138" y="166" width="52" height="6" rx="3" fill="#fff" opacity=".78" />
          <rect x="138" y="178" width="36" height="5" rx="2.5" fill="#fdba74" opacity=".55" />
          <rect x="24" y="214" width="192" height="30" rx="9" fill="#2b1a0e" stroke="#663a19" />
          <rect x="38" y="226" width="118" height="6" rx="3" fill="#fed7aa" />
        </svg>
      );

    case 'type':
      return (
        <svg viewBox="0 0 240 310" preserveAspectRatio="xMidYMid slice" fill="none" className="w-full h-full block">
          <defs>
            <radialGradient id={id('glow')} cx=".5" cy=".4" r=".62">
              <stop stopColor="#10b981" stopOpacity=".35" />
              <stop offset="1" stopColor="#071710" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="240" height="310" fill="#071710" />
          <rect width="240" height="310" fill={`url(#${id('glow')})`} />
          <path d="M22 68h196M22 146h196M22 224h196" stroke="#1b4d38" strokeWidth="1.5" strokeDasharray="4 4" />
          <text x="32" y="142" fill="#ecfdf5" fontFamily="Bricolage Grotesque, sans-serif" fontSize="88" fontWeight="700">Ag</text>
          <rect x="32" y="170" width="174" height="10" rx="5" fill="#10b981" opacity=".88" />
          <rect x="32" y="190" width="134" height="8" rx="4" fill="#6ee7b7" opacity=".56" />
          <rect x="32" y="208" width="94" height="6" rx="3" fill="#6ee7b7" opacity=".36" />
        </svg>
      );

    case 'brand':
    case 'editorial':
    case 'motion':
    default:
      return (
        <svg viewBox="0 0 240 310" preserveAspectRatio="xMidYMid slice" fill="none" className="w-full h-full block">
          <rect width="240" height="310" fill="#12121a" />
          <circle cx="120" cy="140" r="70" fill="#a990ff" fillOpacity=".18" />
        </svg>
      );
  }
}

export function ProjectScreenArt({ project, className = '' }: ProjectScreenArtProps) {
  const uid = useId().replace(/:/g, '');
  const [imgFailed, setImgFailed] = useState(false);

  if (project.image && !imgFailed) {
    return (
      <img
        src={project.image}
        alt={project.imageAlt ?? `${project.title} preview`}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`w-full h-full object-cover block ${className}`}
      />
    );
  }

  return (
    <div className={`w-full h-full ${className}`}>
      <SvgArtwork art={project.art} uid={uid} />
    </div>
  );
}
