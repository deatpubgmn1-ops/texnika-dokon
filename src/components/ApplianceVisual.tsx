import { useState } from 'react';
import type { IllustrationKind } from '../data/products';

interface ApplianceVisualProps {
  name: string;
  image?: string;
  illustration?: IllustrationKind;
  className?: string;
}

function StudioIllustration({ kind }: { kind: IllustrationKind }) {
  switch (kind) {
    case 'ac':
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="acBody" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#E2E8F0" />
            </linearGradient>
          </defs>
          <ellipse cx="160" cy="198" rx="115" ry="12" fill="#CBD5E1" opacity="0.45" />
          <rect x="34" y="68" width="252" height="82" rx="14" fill="url(#acBody)" stroke="#CBD5E1" strokeWidth="1.5" />
          <path d="M36 126 H284" stroke="#94A3B8" strokeWidth="1.2" />
          <rect x="48" y="131" width="224" height="12" rx="4" fill="#0F172A" />
          <rect x="220" y="88" width="44" height="20" rx="5" fill="#0F172A" />
          <text x="242" y="102" textAnchor="middle" fill="#38BDF8" fontSize="11" fontFamily="monospace" fontWeight="600">
            21°C
          </text>
          <path d="M110 158 C110 175, 102 182, 98 188" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.65" />
          <path d="M160 158 C160 176, 160 183, 160 190" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.8" />
          <path d="M210 158 C210 175, 218 182, 222 188" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.65" />
        </svg>
      );

    case 'microwave':
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
          <ellipse cx="160" cy="196" rx="108" ry="10" fill="#CBD5E1" opacity="0.45" />
          <rect x="44" y="62" width="232" height="124" rx="10" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
          <rect x="58" y="76" width="154" height="96" rx="6" fill="#0F172A" stroke="#475569" strokeWidth="1.5" />
          <rect x="68" y="86" width="134" height="76" rx="3" fill="#1E293B" opacity="0.85" />
          <path d="M74 148 H196" stroke="#64748B" strokeWidth="2" />
          <rect x="224" y="76" width="38" height="30" rx="4" fill="#0F172A" stroke="#334155" />
          <text x="243" y="95" textAnchor="middle" fill="#60A5FA" fontSize="11" fontFamily="monospace" fontWeight="600">
            02:30
          </text>
          <circle cx="243" cy="134" r="14" fill="#94A3B8" stroke="#CBD5E1" strokeWidth="2" />
          <line x1="243" y1="122" x2="243" y2="132" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
          <rect x="229" y="158" width="28" height="12" rx="3" fill="#F97316" />
        </svg>
      );

    case 'dishwasher':
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
          <ellipse cx="160" cy="212" rx="76" ry="9" fill="#CBD5E1" opacity="0.5" />
          <rect x="86" y="28" width="148" height="178" rx="8" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1.5" />
          <rect x="90" y="32" width="140" height="28" rx="4" fill="#0F172A" />
          <rect x="135" y="42" width="50" height="8" rx="3" fill="#334155" />
          <circle cx="206" cy="46" r="4" fill="#2563EB" />
          <rect x="94" y="66" width="132" height="134" rx="4" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1" />
          <rect x="114" y="74" width="92" height="7" rx="3.5" fill="#475569" />
          <line x1="106" y1="114" x2="214" y2="114" stroke="#CBD5E1" strokeWidth="1.5" />
          <circle cx="160" cy="148" r="24" fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 4" />
        </svg>
      );

    case 'iron':
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
          <ellipse cx="160" cy="188" rx="102" ry="10" fill="#CBD5E1" opacity="0.5" />
          <path d="M62 162 L248 162 L258 174 L56 174 Z" fill="#94A3B8" stroke="#64748B" strokeWidth="1.5" />
          <path d="M64 162 C88 118, 146 98, 232 106 L248 162 Z" fill="#1E3A8A" />
          <path d="M116 106 C134 74, 198 68, 236 86 L232 106 Z" fill="#0F172A" />
          <path d="M132 106 C146 86, 192 82, 218 94" stroke="#2563EB" strokeWidth="4" strokeLinecap="round" fill="none" />
          <circle cx="152" cy="136" r="10" fill="#F8FAFC" />
          <path d="M84 182 L76 196 M108 182 L102 198 M134 182 L130 198" stroke="#60A5FA" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'blender':
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
          <ellipse cx="160" cy="212" rx="64" ry="8" fill="#CBD5E1" opacity="0.5" />
          <rect x="136" y="34" width="48" height="82" rx="14" fill="#0F172A" />
          <rect x="142" y="42" width="36" height="44" rx="8" fill="#334155" />
          <rect x="152" y="50" width="16" height="22" rx="4" fill="#94A3B8" />
          <rect x="148" y="116" width="24" height="62" rx="3" fill="#CBD5E1" stroke="#94A3B8" />
          <path d="M136 178 L184 178 L190 204 L130 204 Z" fill="#475569" />
          <path d="M144 192 H176" stroke="#F8FAFC" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'purifier':
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
          <ellipse cx="160" cy="210" rx="68" ry="9" fill="#CBD5E1" opacity="0.5" />
          <rect x="108" y="34" width="104" height="170" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="118" y="42" width="84" height="10" rx="5" fill="#E2E8F0" />
          <circle cx="160" cy="88" r="24" fill="#0F172A" />
          <circle cx="160" cy="88" r="19" fill="none" stroke="#2563EB" strokeWidth="2.5" />
          <text x="160" y="92" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontFamily="monospace" fontWeight="600">
            008
          </text>
          <g fill="#94A3B8" opacity="0.5">
            <rect x="122" y="130" width="76" height="4" rx="2" />
            <rect x="122" y="140" width="76" height="4" rx="2" />
            <rect x="122" y="150" width="76" height="4" rx="2" />
            <rect x="122" y="160" width="76" height="4" rx="2" />
            <rect x="122" y="170" width="76" height="4" rx="2" />
            <rect x="122" y="180" width="76" height="4" rx="2" />
          </g>
        </svg>
      );

    case 'stove':
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
          <ellipse cx="160" cy="212" rx="82" ry="9" fill="#CBD5E1" opacity="0.5" />
          <rect x="86" y="42" width="148" height="164" rx="6" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1.5" />
          <rect x="86" y="34" width="148" height="10" rx="2" fill="#334155" />
          <rect x="100" y="29" width="38" height="5" rx="1.5" fill="#0F172A" />
          <rect x="182" y="29" width="38" height="5" rx="1.5" fill="#0F172A" />
          <rect x="92" y="48" width="136" height="24" rx="3" fill="#0F172A" />
          <circle cx="110" cy="60" r="5" fill="#CBD5E1" />
          <circle cx="132" cy="60" r="5" fill="#CBD5E1" />
          <circle cx="160" cy="60" r="6" fill="#F97316" />
          <circle cx="188" cy="60" r="5" fill="#CBD5E1" />
          <circle cx="210" cy="60" r="5" fill="#CBD5E1" />
          <rect x="98" y="82" width="124" height="102" rx="6" fill="#0F172A" stroke="#64748B" strokeWidth="1.5" />
          <rect x="114" y="88" width="92" height="6" rx="3" fill="#E2E8F0" />
          <rect x="112" y="104" width="96" height="66" rx="4" fill="#1E293B" />
        </svg>
      );
  }
}

export function ApplianceVisual({ name, image, illustration, className = '' }: ApplianceVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (image && !imgFailed) {
    return (
      <img
        src={image}
        alt={name}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgFailed(true)}
        className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${className}`}
      />
    );
  }

  if (illustration) {
    return (
      <div className={`w-full h-full flex items-center justify-center p-4 transition-transform duration-300 group-hover:scale-[1.03] ${className}`}>
        <StudioIllustration kind={illustration} />
      </div>
    );
  }

  return (
    <div className={`w-full h-full flex flex-col items-center justify-center bg-[#F4F6F9] text-[#0F172A] p-6 text-center ${className}`}>
      <span className="text-sm font-semibold">{name}</span>
    </div>
  );
}
