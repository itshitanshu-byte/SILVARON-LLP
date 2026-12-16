// Bespoke architectural & engineering vector illustrations (zero external dependencies)

window.SilvaronIllustrations = {
  getSectorIcon(icon) {
    const icons = {
      building: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-4h6v4"/><path d="M9 10h1"/><path d="M14 10h1"/><path d="M9 14h1"/><path d="M14 14h1"/></svg>`,
      train: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="13" rx="3"/><path d="M4 11h16"/><path d="M12 3v8"/><path d="M8 19l-2 3"/><path d="M16 19l2 3"/><circle cx="8.5" cy="13.5" r="0.8" fill="currentColor"/><circle cx="15.5" cy="13.5" r="0.8" fill="currentColor"/><path d="M7 19h10"/></svg>`,
      bolt: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
      chip: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>`,
      flame: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c2 4 6 6.5 6 11a6 6 0 1 1-12 0c0-3 1.5-5.5 3.5-7.5C9.5 8 11 9 12 9c0-2.5 0-5 0-7z"/></svg>`,
      water: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`,
      layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 12 12 17 22 12"/><polyline points="2 17 12 22 22 17"/></svg>`,
      orbit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-30 12 12)"/></svg>`
    };
    return icons[icon] || icons.building;
  },

  getProjectArtwork(type, theme = '#0A2463', accent = '#00A8E8') {
    const templates = {
      civic: `
        <svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="bg-civic" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="${theme}"/>
              <stop offset="100%" stop-color="#143A8B"/>
            </linearGradient>
          </defs>
          <rect width="480" height="260" fill="url(#bg-civic)"/>
          <g stroke="rgba(255,255,255,0.08)" stroke-width="1">
            <path d="M0 40H480M0 80H480M0 120H480M0 160H480M0 200H480"/>
            <path d="M60 0V260M120 0V260M180 0V260M240 0V260M300 0V260M360 0V260M420 0V260"/>
          </g>
          <path d="M80 220 L240 60 L400 220 Z" fill="rgba(255,255,255,0.07)" stroke="${accent}" stroke-width="1.5"/>
          <rect x="115" y="135" width="250" height="85" rx="4" fill="#0F2D6B" stroke="rgba(255,255,255,0.35)"/>
          <path d="M180 135 C180 90, 300 90, 300 135" fill="#18439E" stroke="${accent}" stroke-width="2"/>
          <line x1="240" y1="62" x2="240" y2="96" stroke="${accent}" stroke-width="2"/>
          <circle cx="240" cy="60" r="4" fill="${accent}"/>
          <g fill="rgba(255,255,255,0.22)">
            <rect x="135" y="150" width="14" height="58" rx="2"/>
            <rect x="165" y="150" width="14" height="58" rx="2"/>
            <rect x="195" y="150" width="14" height="58" rx="2"/>
            <rect x="271" y="150" width="14" height="58" rx="2"/>
            <rect x="301" y="150" width="14" height="58" rx="2"/>
            <rect x="331" y="150" width="14" height="58" rx="2"/>
          </g>
          <rect x="222" y="152" width="36" height="68" fill="${accent}" opacity="0.85"/>
          <rect x="75" y="220" width="330" height="10" rx="2" fill="rgba(255,255,255,0.3)"/>
        </svg>`,
      airport: `
        <svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="bg-air" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="${theme}"/>
              <stop offset="100%" stop-color="#0B4F6C"/>
            </linearGradient>
          </defs>
          <rect width="480" height="260" fill="url(#bg-air)"/>
          <circle cx="390" cy="62" r="46" fill="${accent}" opacity="0.16"/>
          <path d="M40 185 Q240 110 440 185 L440 215 L40 215 Z" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.4)" stroke-width="1.5"/>
          <path d="M60 185 Q240 125 420 185" fill="none" stroke="${accent}" stroke-width="2.5"/>
          <g stroke="rgba(255,255,255,0.22)" stroke-width="1">
            <line x1="120" y1="158" x2="120" y2="215"/>
            <line x1="180" y1="145" x2="180" y2="215"/>
            <line x1="240" y1="140" x2="240" y2="215"/>
            <line x1="300" y1="145" x2="300" y2="215"/>
            <line x1="360" y1="158" x2="360" y2="215"/>
          </g>
          <rect x="330" y="75" width="16" height="110" fill="#164E87" stroke="rgba(255,255,255,0.4)"/>
          <polygon points="316,75 360,75 352,58 324,58" fill="${accent}"/>
          <line x1="20" y1="224" x2="460" y2="224" stroke="rgba(255,255,255,0.35)" stroke-width="2" stroke-dasharray="12 8"/>
          <path d="M120 78 L185 68 L170 76 L205 84 L165 84 L145 96 L152 84 Z" fill="#FFFFFF" opacity="0.9"/>
        </svg>`,
      bridge: `
        <svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="bg-br" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="${theme}"/>
              <stop offset="100%" stop-color="#093A6E"/>
            </linearGradient>
          </defs>
          <rect width="480" height="260" fill="url(#bg-br)"/>
          <path d="M0 198 Q80 188 160 198 T320 198 T480 198 L480 260 L0 260 Z" fill="rgba(0,168,232,0.22)"/>
          <path d="M0 218 Q90 208 180 218 T360 218 T480 218" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="1.5"/>
          <rect x="135" y="55" width="12" height="150" fill="#E2E8F0"/>
          <rect x="333" y="55" width="12" height="150" fill="#E2E8F0"/>
          <g stroke="${accent}" stroke-width="1.4" opacity="0.9">
            <line x1="141" y1="62" x2="40" y2="155"/><line x1="141" y1="62" x2="80" y2="155"/><line x1="141" y1="62" x2="115" y2="155"/>
            <line x1="141" y1="62" x2="175" y2="155"/><line x1="141" y1="62" x2="210" y2="155"/>
            <line x1="339" y1="62" x2="270" y2="155"/><line x1="339" y1="62" x2="305" y2="155"/>
            <line x1="339" y1="62" x2="365" y2="155"/><line x1="339" y1="62" x2="400" y2="155"/><line x1="339" y1="62" x2="440" y2="155"/>
          </g>
          <rect x="15" y="155" width="450" height="12" rx="2" fill="#FFFFFF"/>
          <rect x="15" y="167" width="450" height="4" fill="${accent}"/>
        </svg>`,
      metro: `
        <svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <rect width="480" height="260" fill="${theme}"/>
          <circle cx="240" cy="130" r="105" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="18"/>
          <circle cx="240" cy="130" r="78" fill="none" stroke="${accent}" stroke-width="2" stroke-dasharray="8 6"/>
          <rect x="75" y="166" width="330" height="14" rx="2" fill="#1E3A8A" stroke="rgba(255,255,255,0.3)"/>
          <rect x="115" y="112" width="250" height="50" rx="14" fill="#F8FAFC"/>
          <rect x="120" y="144" width="240" height="6" fill="${accent}"/>
          <g fill="${theme}">
            <rect x="140" y="122" width="38" height="18" rx="3"/>
            <rect x="188" y="122" width="38" height="18" rx="3"/>
            <rect x="236" y="122" width="38" height="18" rx="3"/>
            <rect x="284" y="122" width="38" height="18" rx="3"/>
          </g>
          <rect x="155" y="180" width="24" height="60" fill="rgba(255,255,255,0.2)"/>
          <rect x="301" y="180" width="24" height="60" fill="rgba(255,255,255,0.2)"/>
        </svg>`,
      power: `
        <svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <rect width="480" height="260" fill="${theme}"/>
          <circle cx="385" cy="70" r="38" fill="${accent}" opacity="0.22"/>
          <g stroke="rgba(255,255,255,0.75)" stroke-width="2" fill="none">
            <path d="M135 220 L160 60 L185 220 M142 110 H178 M132 145 H188 M148 80 L172 110 M172 80 L148 110"/>
            <path d="M300 220 L325 60 L350 220 M307 110 H343 M297 145 H353 M313 80 L337 110 M337 80 L313 110"/>
          </g>
          <path d="M40 96 Q160 125 325 96 Q400 112 455 100" fill="none" stroke="${accent}" stroke-width="2"/>
          <path d="M40 132 Q160 158 325 132 Q400 146 455 136" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="1.5"/>
          <polygon points="245,78 225,112 242,112 236,142 262,104 244,104" fill="${accent}"/>
          <rect x="0" y="220" width="480" height="40" fill="rgba(0,0,0,0.22)"/>
        </svg>`,
      semiconductor: `
        <svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <rect width="480" height="260" fill="${theme}"/>
          <g stroke="rgba(6,182,212,0.22)" stroke-width="1.5" fill="none">
            <path d="M20 60 H140 L165 85 H315 L340 60 H460"/>
            <path d="M20 200 H140 L165 175 H315 L340 200 H460"/>
            <path d="M60 130 H165 M315 130 H420"/>
          </g>
          <rect x="175" y="65" width="130" height="130" rx="12" fill="#0F2954" stroke="${accent}" stroke-width="2.5"/>
          <rect x="202" y="92" width="76" height="76" rx="6" fill="rgba(6,182,212,0.18)" stroke="rgba(255,255,255,0.5)"/>
          <g stroke="${accent}" stroke-width="2">
            <line x1="200" y1="45" x2="200" y2="65"/><line x1="226" y1="45" x2="226" y2="65"/>
            <line x1="254" y1="45" x2="254" y2="65"/><line x1="280" y1="45" x2="280" y2="65"/>
            <line x1="200" y1="195" x2="200" y2="215"/><line x1="226" y1="195" x2="226" y2="215"/>
            <line x1="254" y1="195" x2="254" y2="215"/><line x1="280" y1="195" x2="280" y2="215"/>
          </g>
          <circle cx="240" cy="130" r="16" fill="${accent}" opacity="0.85"/>
        </svg>`,
      refinery: `
        <svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <rect width="480" height="260" fill="${theme}"/>
          <rect x="105" y="65" width="38" height="150" rx="18" fill="#1D4E89" stroke="rgba(255,255,255,0.45)"/>
          <rect x="165" y="92" width="34" height="123" rx="15" fill="#1D4E89" stroke="rgba(255,255,255,0.45)"/>
          <circle cx="315" cy="155" r="52" fill="rgba(16,185,129,0.18)" stroke="${accent}" stroke-width="2"/>
          <rect x="70" y="180" width="340" height="10" fill="rgba(255,255,255,0.22)"/>
          <path d="M124 65 V42 M182 92 V68" stroke="${accent}" stroke-width="3"/>
          <circle cx="124" cy="36" r="6" fill="${accent}"/>
          <text x="315" y="161" text-anchor="middle" fill="#FFFFFF" font-family="sans-serif" font-weight="700" font-size="22">H₂</text>
        </svg>`,
      water: `
        <svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <rect width="480" height="260" fill="${theme}"/>
          <ellipse cx="165" cy="150" rx="85" ry="38" fill="rgba(34,211,238,0.22)" stroke="${accent}" stroke-width="2"/>
          <ellipse cx="320" cy="150" rx="85" ry="38" fill="rgba(34,211,238,0.22)" stroke="${accent}" stroke-width="2"/>
          <ellipse cx="165" cy="150" rx="52" ry="22" fill="none" stroke="rgba(255,255,255,0.35)" stroke-dasharray="6 4"/>
          <ellipse cx="320" cy="150" rx="52" ry="22" fill="none" stroke="rgba(255,255,255,0.35)" stroke-dasharray="6 4"/>
          <path d="M0 218 Q120 198 240 218 T480 218 L480 260 L0 260 Z" fill="rgba(34,211,238,0.28)"/>
          <path d="M240 52 C262 84 268 102 240 116 C212 102 218 84 240 52 Z" fill="${accent}"/>
        </svg>`
    };
    return templates[type] || templates.civic;
  }
};
