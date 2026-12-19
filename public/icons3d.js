window.ICONS_3D = {
  giftBox: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="gb1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FF7A2F"/><stop offset="100%" stop-color="#D92332"/></linearGradient>
      <linearGradient id="gb2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFE066"/><stop offset="100%" stop-color="#F59E0B"/></linearGradient>
      <filter id="sh" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-color="#000" flood-opacity="0.28"/></filter>
    </defs>
    <g filter="url(#sh)">
      <rect x="10" y="26" width="44" height="30" rx="6" fill="url(#gb1)"/>
      <rect x="7" y="18" width="50" height="11" rx="4" fill="#FF6B1A"/>
      <rect x="27" y="18" width="10" height="38" fill="url(#gb2)"/>
      <rect x="10" y="36" width="44" height="8" fill="url(#gb2)" opacity="0.95"/>
      <path d="M32 18 C22 4, 10 12, 22 18 Z" fill="url(#gb2)"/>
      <path d="M32 18 C42 4, 54 12, 42 18 Z" fill="#FBBF24"/>
      <circle cx="32" cy="18" r="4.5" fill="#FEF08A"/>
      <rect x="12" y="20" width="14" height="3" rx="1.5" fill="#FFF" opacity="0.35"/>
    </g>
  </svg>`,

  discountTag: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="dt1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FF7B29"/><stop offset="100%" stop-color="#E11D48"/></linearGradient>
      <filter id="sh2" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="3" stdDeviation="2" flood-color="#000" flood-opacity="0.25"/></filter>
    </defs>
    <g filter="url(#sh2)">
      <path d="M12 30 L32 10 L52 10 L52 30 L32 50 C29 53 24 53 21 50 L12 41 C9 38 9 33 12 30 Z" fill="url(#dt1)"/>
      <circle cx="43" cy="19" r="4" fill="#FFFFFF"/>
      <circle cx="26" cy="29" r="3.2" fill="#FFF7ED"/>
      <circle cx="36" cy="39" r="3.2" fill="#FFF7ED"/>
      <line x1="25" y1="40" x2="37" y2="28" stroke="#FFF" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M33 12 L49 12 L49 16" stroke="#FFF" stroke-width="2" opacity="0.35" fill="none" stroke-linecap="round"/>
    </g>
  </svg>`,

  goldTag: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="gt1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FEF08A"/><stop offset="50%" stop-color="#F59E0B"/><stop offset="100%" stop-color="#B45309"/></linearGradient>
    </defs>
    <polygon points="32,6 39,22 57,24 43,36 47,54 32,45 17,54 21,36 7,24 25,22" fill="url(#gt1)" stroke="#FFF" stroke-width="2"/>
    <text x="32" y="38" text-anchor="middle" font-size="14" font-weight="900" fill="#78350F" font-family="sans-serif">99%</text>
  </svg>`,

  keyboard: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="kb1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#334155"/><stop offset="100%" stop-color="#0F172A"/></linearGradient>
      <linearGradient id="rgb" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#F85606"/><stop offset="50%" stop-color="#FACC15"/><stop offset="100%" stop-color="#22C55E"/></linearGradient>
    </defs>
    <rect x="6" y="18" width="52" height="30" rx="6" fill="url(#kb1)" stroke="url(#rgb)" stroke-width="2.5"/>
    <rect x="11" y="23" width="6" height="5" rx="1.5" fill="#94A3B8"/><rect x="19" y="23" width="6" height="5" rx="1.5" fill="#94A3B8"/>
    <rect x="27" y="23" width="6" height="5" rx="1.5" fill="#94A3B8"/><rect x="35" y="23" width="6" height="5" rx="1.5" fill="#94A3B8"/>
    <rect x="43" y="23" width="10" height="5" rx="1.5" fill="#F85606"/>
    <rect x="11" y="30" width="8" height="5" rx="1.5" fill="#CBD5E1"/><rect x="21" y="30" width="6" height="5" rx="1.5" fill="#CBD5E1"/>
    <rect x="29" y="30" width="6" height="5" rx="1.5" fill="#CBD5E1"/><rect x="37" y="30" width="6" height="5" rx="1.5" fill="#CBD5E1"/>
    <rect x="45" y="30" width="8" height="5" rx="1.5" fill="#CBD5E1"/>
    <rect x="18" y="38" width="28" height="5" rx="2" fill="url(#rgb)"/>
  </svg>`,

  watch: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="wt1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FDE047"/><stop offset="100%" stop-color="#D97706"/></linearGradient>
      <radialGradient id="wtFace" cx="40%" cy="35%" r="65%"><stop offset="0%" stop-color="#334155"/><stop offset="100%" stop-color="#0F172A"/></radialGradient>
    </defs>
    <rect x="23" y="5" width="18" height="14" rx="4" fill="#1E293B"/>
    <rect x="23" y="45" width="18" height="14" rx="4" fill="#1E293B"/>
    <circle cx="32" cy="32" r="18" fill="url(#wt1)"/>
    <circle cx="32" cy="32" r="14" fill="url(#wtFace)"/>
    <line x1="32" y1="32" x2="32" y2="22" stroke="#F8FAFC" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="32" y1="32" x2="40" y2="35" stroke="#F85606" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="32" cy="32" r="2.2" fill="#FDE047"/>
  </svg>`,

  shoes: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="shG" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FF6B1A"/><stop offset="100%" stop-color="#DC2626"/></linearGradient>
    </defs>
    <path d="M10 38 C10 28 16 20 22 18 L28 26 C35 28 45 27 52 33 C56 36 56 42 52 44 L14 44 C11 44 10 41 10 38 Z" fill="url(#shG)"/>
    <rect x="9" y="42" width="47" height="7" rx="3.5" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.5"/>
    <path d="M23 25 L31 28 M26 29 L34 31" stroke="#FFF" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M16 38 Q32 34 46 39" stroke="#FDE047" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  </svg>`,

  bag: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#3B82F6"/><stop offset="100%" stop-color="#1D4ED8"/></linearGradient>
    </defs>
    <path d="M24 16 C24 10 40 10 40 16" stroke="#1E3A8A" stroke-width="4" fill="none" stroke-linecap="round"/>
    <rect x="14" y="16" width="36" height="40" rx="10" fill="url(#bg1)"/>
    <rect x="19" y="34" width="26" height="16" rx="5" fill="#1E40AF"/>
    <rect x="24" y="24" width="16" height="3.5" rx="1.7" fill="#93C5FD"/>
    <rect x="27" y="38" width="10" height="3" rx="1.5" fill="#FACC15"/>
  </svg>`,

  handbag: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="hb1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FB7185"/><stop offset="100%" stop-color="#BE123C"/></linearGradient>
    </defs>
    <path d="M22 24 C22 11 42 11 42 24" stroke="#F59E0B" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M12 24 L52 24 L48 53 C47 55 45 56 42 56 L22 56 C19 56 17 55 16 53 Z" fill="url(#hb1)"/>
    <path d="M13 28 L51 28 L49 36 L15 36 Z" fill="#9F1239" opacity="0.35"/>
    <rect x="28" y="32" width="8" height="7" rx="2" fill="#FDE047"/>
  </svg>`,

  perfume: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="pf1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FDE68A"/><stop offset="100%" stop-color="#F59E0B"/></linearGradient>
    </defs>
    <rect x="25" y="10" width="14" height="8" rx="2" fill="#D97706"/>
    <rect x="28" y="18" width="8" height="6" fill="#94A3B8"/>
    <rect x="16" y="24" width="32" height="32" rx="9" fill="url(#pf1)" stroke="#FFF" stroke-width="2"/>
    <rect x="22" y="33" width="20" height="13" rx="3" fill="#FFFFFF" opacity="0.9"/>
    <rect x="26" y="38" width="12" height="3" rx="1.5" fill="#F85606"/>
  </svg>`,

  respin: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="rs1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4ADE80"/><stop offset="100%" stop-color="#15803D"/></linearGradient>
    </defs>
    <circle cx="32" cy="32" r="24" fill="url(#rs1)" stroke="#FFFFFF" stroke-width="3"/>
    <path d="M44 32 A12 12 0 1 1 39 22" stroke="#FFFFFF" stroke-width="4" fill="none" stroke-linecap="round"/>
    <polygon points="41,15 44,25 34,23" fill="#FFFFFF"/>
  </svg>`,

  snowflake: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="sf1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#BAE6FD"/><stop offset="100%" stop-color="#64748B"/></linearGradient>
    </defs>
    <g stroke="url(#sf1)" stroke-width="4" stroke-linecap="round">
      <line x1="32" y1="10" x2="32" y2="54"/>
      <line x1="10" y1="32" x2="54" y2="32"/>
      <line x1="16" y1="16" x2="48" y2="48"/>
      <line x1="48" y1="16" x2="16" y2="48"/>
    </g>
    <circle cx="32" cy="32" r="6" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/>
  </svg>`,

  maleAvatar: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="ma" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#F85606"/><stop offset="100%" stop-color="#C2410C"/></linearGradient></defs>
    <circle cx="32" cy="32" r="30" fill="url(#ma)"/>
    <circle cx="32" cy="24" r="10" fill="#FFF7ED"/>
    <path d="M16 52 C17 40 24 36 32 36 C40 36 47 40 48 52 Z" fill="#FFF7ED"/>
  </svg>`,

  femaleAvatar: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="fa" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#E11D48"/><stop offset="100%" stop-color="#F85606"/></linearGradient></defs>
    <circle cx="32" cy="32" r="30" fill="url(#fa)"/>
    <path d="M21 25 C21 14 43 14 43 25 L45 36 L19 36 Z" fill="#FED7AA" opacity="0.5"/>
    <circle cx="32" cy="24" r="9.5" fill="#FFF7ED"/>
    <path d="M17 52 C19 40 25 36 32 36 C39 36 45 40 47 52 Z" fill="#FFF7ED"/>
  </svg>`,

  whatsapp3d: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="wa1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4ADE80"/><stop offset="100%" stop-color="#16A34A"/></linearGradient></defs>
    <rect x="6" y="6" width="52" height="52" rx="16" fill="url(#wa1)"/>
    <path d="M32 16 C23 16 16 23 16 32 C16 35 17 38 18.5 40.5 L16 48 L24 45.8 C26.4 47.2 29.1 48 32 48 C41 48 48 41 48 32 C48 23 41 16 32 16 Z" fill="#FFFFFF"/>
    <path d="M27.5 25.5 C27 24.5 26 24.5 25.3 25 C24.3 25.8 23.8 27.2 24.2 28.8 C25 32 28.5 36 32.5 37.5 C34.5 38.2 36.2 37.8 37.2 36.8 C37.8 36.2 38 35.3 37.4 34.8 L34.8 33.4 C34.2 33.1 33.6 33.3 33.2 33.8 L32.2 34.8 C30.4 34 28.8 32.4 28 30.6 L29 29.5 C29.4 29.1 29.5 28.5 29.2 28 Z" fill="#16A34A"/>
  </svg>`
};

// Canvas Drawing සඳහා 3D SVG ටික Image objects බවට convert කරන cache එක
window.ICON_3D_IMAGES = {};
window.preload3DIcons = function (onReady) {
  const keys = Object.keys(window.ICONS_3D);
  let loaded = 0;
  keys.forEach((key) => {
    const svgStr = window.ICONS_3D[key];
    const img = new Image();
    const encoded = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgStr);
    img.onload = () => {
      window.ICON_3D_IMAGES[key] = img;
      loaded++;
      if (loaded === keys.length && onReady) onReady();
    };
    img.onerror = () => {
      loaded++;
      if (loaded === keys.length && onReady) onReady();
    };
    img.src = encoded;
  });
};