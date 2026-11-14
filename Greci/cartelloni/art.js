// Refined drawings for Ancient Greece posters. Each function returns an SVG string.
const OUT = "#2b2b2b";

const ART = {
  olive_branch(o = {}) {
    const flip = o.flip ? 'transform="scale(-1, 1) translate(-100, 0)"' : '';
    return `<svg viewBox="0 0 100 60"><g ${flip}>
      <path d="M10 52 Q 50 42 90 10" fill="none" stroke="#4a6b22" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="24" cy="42" rx="10" ry="5" transform="rotate(-25 24 42)" fill="#689f38" stroke="#33691e" stroke-width="1.2"/>
      <ellipse cx="40" cy="32" rx="11" ry="5.5" transform="rotate(35 40 32)" fill="#7cb342" stroke="#33691e" stroke-width="1.2"/>
      <ellipse cx="58" cy="24" rx="11" ry="5.5" transform="rotate(-20 58 24)" fill="#689f38" stroke="#33691e" stroke-width="1.2"/>
      <ellipse cx="74" cy="16" rx="10" ry="5" transform="rotate(30 74 16)" fill="#7cb342" stroke="#33691e" stroke-width="1.2"/>
      <ellipse cx="88" cy="9" rx="8" ry="4" transform="rotate(-15 88 9)" fill="#8bc34a" stroke="#33691e" stroke-width="1.2"/>
      <circle cx="46" cy="38" r="3.5" fill="#2e3818"/>
      <circle cx="66" cy="28" r="3.5" fill="#2e3818"/>
    </g></svg>`;
  },

  temple(o = {}) {
    const c = o.color || "#e09f3e";
    const bg = o.fill || "#fff7ed";
    return `<svg viewBox="0 0 140 105">
      <rect x="10" y="94" width="120" height="7" rx="1" fill="#d7ccc8" stroke="${OUT}" stroke-width="2"/>
      <rect x="16" y="87" width="108" height="7" rx="1" fill="#efebe9" stroke="${OUT}" stroke-width="1.8"/>
      <rect x="22" y="80" width="96" height="7" rx="1" fill="#d7ccc8" stroke="${OUT}" stroke-width="1.8"/>
      <rect x="26" y="36" width="10" height="44" fill="#fff" stroke="${OUT}" stroke-width="1.8"/>
      <rect x="46" y="36" width="10" height="44" fill="#fff" stroke="${OUT}" stroke-width="1.8"/>
      <rect x="65" y="36" width="10" height="44" fill="#fff" stroke="${OUT}" stroke-width="1.8"/>
      <rect x="84" y="36" width="10" height="44" fill="#fff" stroke="${OUT}" stroke-width="1.8"/>
      <rect x="104" y="36" width="10" height="44" fill="#fff" stroke="${OUT}" stroke-width="1.8"/>
      <rect x="24" y="33" width="14" height="4" fill="${c}" stroke="${OUT}" stroke-width="1.2"/>
      <rect x="44" y="33" width="14" height="4" fill="${c}" stroke="${OUT}" stroke-width="1.2"/>
      <rect x="63" y="33" width="14" height="4" fill="${c}" stroke="${OUT}" stroke-width="1.2"/>
      <rect x="82" y="33" width="14" height="4" fill="${c}" stroke="${OUT}" stroke-width="1.2"/>
      <rect x="102" y="33" width="14" height="4" fill="${c}" stroke="${OUT}" stroke-width="1.2"/>
      <rect x="20" y="25" width="100" height="8" fill="${c}" stroke="${OUT}" stroke-width="2"/>
      <polygon points="70,4 16,25 124,25" fill="${bg}" stroke="${OUT}" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="70" cy="16" r="4.5" fill="${c}"/>
    </svg>`;
  },

  ruins(o = {}) {
    return `<svg viewBox="0 0 160 110">
      <ellipse cx="80" cy="98" rx="75" ry="9" fill="#e0e0e0"/>
      <rect x="25" y="55" width="14" height="42" fill="#efebe9" stroke="${OUT}" stroke-width="2"/>
      <polygon points="25,55 32,48 39,55" fill="#d7ccc8" stroke="${OUT}" stroke-width="2"/>
      <rect x="50" y="70" width="14" height="27" fill="#efebe9" stroke="${OUT}" stroke-width="2"/>
      <polygon points="50,70 57,64 64,70" fill="#d7ccc8" stroke="${OUT}" stroke-width="2"/>
      <ellipse cx="85" cy="92" rx="16" ry="7" fill="#d7ccc8" stroke="${OUT}" stroke-width="1.8"/>
      <rect x="75" y="86" width="20" height="9" fill="#efebe9" stroke="${OUT}" stroke-width="1.8"/>
      <path d="M100 95 L 100 40 L 122 40 L 122 62 L 142 62 L 142 95 Z" fill="#d7ccc8" stroke="${OUT}" stroke-width="2.2"/>
      <rect x="108" y="52" width="7" height="12" rx="3" fill="#8d6e63"/>
      <path d="M30 40 Q 20 20 40 14 T 55 4" fill="none" stroke="#78909c" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="3,3"/>
      <path d="M115 32 Q 135 20 128 8" fill="none" stroke="#78909c" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="3,3"/>
    </svg>`;
  },

  dorians(o = {}) {
    return `<svg viewBox="0 0 180 140">
      <path d="M0 130 Q 60 90 120 105 T 180 120 L 180 140 L 0 140 Z" fill="#c8e6c9"/>
      <line x1="28" y1="125" x2="20" y2="10" stroke="#37474f" stroke-width="3" stroke-linecap="round"/>
      <polygon points="20,5 15,18 25,18" fill="#212121" stroke="${OUT}" stroke-width="1"/>
      <line x1="155" y1="125" x2="162" y2="10" stroke="#37474f" stroke-width="3" stroke-linecap="round"/>
      <polygon points="162,5 157,18 167,18" fill="#212121" stroke="${OUT}" stroke-width="1"/>

      <!-- Center Dorian Warrior -->
      <g transform="translate(62, 24)">
        <line x1="48" y1="105" x2="48" y2="-12" stroke="#37474f" stroke-width="2.8"/>
        <polygon points="48,-16 44,-2 52,-2" fill="#212121"/>
        <path d="M15 55 L 37 55 L 43 95 L 9 95 Z" fill="#c62828" stroke="${OUT}" stroke-width="2"/>
        <circle cx="26" cy="35" r="14" fill="#ffcc80" stroke="${OUT}" stroke-width="1.8"/>
        <path d="M18 42 C 18 52 34 52 34 42 Z" fill="#4e342e"/>
        <path d="M12 33 C 12 16 40 16 40 33 L 38 42 L 31 42 L 29 37 L 23 37 L 21 42 L 14 42 Z" fill="#fbc02d" stroke="${OUT}" stroke-width="2"/>
        <path d="M23 18 Q 26 2 34 4 Q 32 16 28 18" fill="#b71c1c" stroke="${OUT}" stroke-width="1.5"/>
        <circle cx="21" cy="33" r="1.8" fill="#000"/>
        <ellipse cx="12" cy="72" rx="14" ry="20" fill="#e65100" stroke="${OUT}" stroke-width="2.2"/>
        <ellipse cx="12" cy="72" rx="8" ry="13" fill="#ffa726"/>
      </g>

      <!-- Left Warrior -->
      <g transform="translate(18, 30)">
        <path d="M15 54 L 35 54 L 39 90 L 11 90 Z" fill="#e53935" stroke="${OUT}" stroke-width="1.8"/>
        <circle cx="25" cy="35" r="13" fill="#ffcc80" stroke="${OUT}" stroke-width="1.6"/>
        <path d="M14 33 C 14 18 36 18 36 33 L 34 40 L 16 40 Z" fill="#fbc02d" stroke="${OUT}" stroke-width="1.8"/>
        <path d="M23 20 Q 25 6 31 8 Q 29 18 27 20" fill="#b71c1c"/>
        <circle cx="21" cy="32" r="1.6" fill="#000"/>
        <ellipse cx="34" cy="70" rx="12" ry="17" fill="#ef6c00" stroke="${OUT}" stroke-width="2"/>
      </g>

      <!-- Right Warrior -->
      <g transform="translate(108, 30)">
        <path d="M15 54 L 35 54 L 39 90 L 11 90 Z" fill="#1565c0" stroke="${OUT}" stroke-width="1.8"/>
        <circle cx="25" cy="35" r="13" fill="#ffcc80" stroke="${OUT}" stroke-width="1.6"/>
        <path d="M14 33 C 14 18 36 18 36 33 L 34 40 L 16 40 Z" fill="#fbc02d" stroke="${OUT}" stroke-width="1.8"/>
        <circle cx="23" cy="32" r="1.6" fill="#000"/>
        <ellipse cx="12" cy="70" rx="12" ry="17" fill="#f57c00" stroke="${OUT}" stroke-width="2"/>
      </g>
    </svg>`;
  },

  polis(o = {}) {
    return `<svg viewBox="0 0 250 200">
      <path d="M10 185 Q 55 150 125 75 Q 195 150 240 185 Z" fill="#a5d6a7" stroke="#388e3c" stroke-width="2.2"/>
      <path d="M0 190 Q 80 178 160 182 T 250 190 L 250 200 L 0 200 Z" fill="#81c784"/>

      <!-- Acropolis -->
      <g transform="translate(97, 40) scale(0.48)">
        <polygon points="60,6 6,28 114,28" fill="#fff9c4" stroke="${OUT}" stroke-width="4"/>
        <rect x="10" y="28" width="100" height="8" fill="#fbc02d" stroke="${OUT}" stroke-width="3"/>
        <rect x="16" y="36" width="11" height="44" fill="#fff" stroke="${OUT}" stroke-width="3"/>
        <rect x="42" y="36" width="11" height="44" fill="#fff" stroke="${OUT}" stroke-width="3"/>
        <rect x="68" y="36" width="11" height="44" fill="#fff" stroke="${OUT}" stroke-width="3"/>
        <rect x="94" y="36" width="11" height="44" fill="#fff" stroke="${OUT}" stroke-width="3"/>
        <rect x="6" y="80" width="108" height="10" fill="#fbc02d" stroke="${OUT}" stroke-width="3"/>
      </g>

      <!-- Houses (Town Centre) -->
      <g transform="translate(72, 92)">
        <rect x="10" y="16" width="20" height="18" fill="#fff" stroke="${OUT}" stroke-width="1.6"/>
        <polygon points="8,16 20,7 32,16" fill="#e64a19" stroke="${OUT}" stroke-width="1.6"/>
        <rect x="17" y="24" width="6" height="10" fill="#795548"/>

        <rect x="36" y="10" width="25" height="24" fill="#fffde7" stroke="${OUT}" stroke-width="1.6"/>
        <polygon points="34,10 48.5,1 63,10" fill="#d84315" stroke="${OUT}" stroke-width="1.6"/>
        <rect x="45" y="22" width="7" height="12" fill="#795548"/>

        <rect x="68" y="20" width="22" height="18" fill="#fff" stroke="${OUT}" stroke-width="1.6"/>
        <polygon points="66,20 79,11 92,20" fill="#e64a19" stroke="${OUT}" stroke-width="1.6"/>

        <rect x="25" y="36" width="24" height="20" fill="#fff" stroke="${OUT}" stroke-width="1.6"/>
        <polygon points="23,36 37,27 51,36" fill="#ff7043" stroke="${OUT}" stroke-width="1.6"/>

        <rect x="56" y="35" width="24" height="21" fill="#fff" stroke="${OUT}" stroke-width="1.6"/>
        <polygon points="54,35 68,26 82,35" fill="#d84315" stroke="${OUT}" stroke-width="1.6"/>
      </g>

      <!-- Agora / Market -->
      <g transform="translate(105, 158)">
        <rect x="0" y="8" width="42" height="16" fill="#ffe082" stroke="${OUT}" stroke-width="1.6"/>
        <polygon points="-4,8 21,-2 46,8" fill="#e53935" stroke="${OUT}" stroke-width="1.6"/>
        <line x1="8" y1="3" x2="10" y2="8" stroke="#fff" stroke-width="2.5"/>
        <line x1="22" y1="0" x2="23" y2="8" stroke="#fff" stroke-width="2.5"/>
        <line x1="34" y1="3" x2="35" y2="8" stroke="#fff" stroke-width="2.5"/>
      </g>

      <circle cx="48" cy="155" r="9" fill="#4caf50" stroke="#2e7d32" stroke-width="1.6"/>
      <circle cx="205" cy="160" r="10" fill="#4caf50" stroke="#2e7d32" stroke-width="1.6"/>
      <circle cx="225" cy="172" r="8" fill="#66bb6a" stroke="#2e7d32" stroke-width="1.6"/>
      <line x1="28" y1="175" x2="42" y2="175" stroke="#33691e" stroke-width="2"/>
      <line x1="25" y1="180" x2="45" y2="180" stroke="#33691e" stroke-width="2"/>
    </svg>`;
  },

  trade_goods(o = {}) {
    return `<svg viewBox="0 0 140 50">
      <g transform="translate(10, 6)">
        <path d="M14 9 C 9 9 7 16 7 24 C 7 33 21 33 21 24 C 21 16 19 9 14 9 Z" fill="#8bc34a" stroke="${OUT}" stroke-width="1.8"/>
        <rect x="11" y="3" width="6" height="6" fill="#689f38" stroke="${OUT}" stroke-width="1.5"/>
        <path d="M8 12 Q 3 17 8 22" fill="none" stroke="${OUT}" stroke-width="1.5"/>
        <circle cx="14" cy="22" r="2.5" fill="#33691e"/>
      </g>
      <g transform="translate(55, 8)">
        <circle cx="12" cy="14" r="5" fill="#7b1fa2"/>
        <circle cx="22" cy="14" r="5" fill="#8e24aa"/>
        <circle cx="17" cy="22" r="5" fill="#6a1b9a"/>
        <circle cx="27" cy="22" r="5" fill="#7b1fa2"/>
        <circle cx="22" cy="30" r="4.5" fill="#4a148c"/>
        <path d="M17 10 Q 17 3 24 3" fill="none" stroke="#558b2f" stroke-width="2.5" stroke-linecap="round"/>
      </g>
      <g transform="translate(98, 4)">
        <path d="M14 10 C 4 14 4 28 12 36 L 16 36 C 24 28 24 14 14 10 Z" fill="#e65100" stroke="${OUT}" stroke-width="1.8"/>
        <rect x="11" y="4" width="6" height="6" fill="#bf360c" stroke="${OUT}" stroke-width="1.6"/>
        <ellipse cx="14" cy="37" rx="5" ry="2.5" fill="#bf360c" stroke="${OUT}" stroke-width="1.4"/>
        <path d="M7 13 Q 1 20 7 28" fill="none" stroke="${OUT}" stroke-width="1.6"/>
        <path d="M21 13 Q 27 20 21 28" fill="none" stroke="${OUT}" stroke-width="1.6"/>
        <line x1="8" y1="22" x2="20" y2="22" stroke="#212121" stroke-width="2.5"/>
      </g>
    </svg>`;
  },

  ship(o = {}) {
    return `<svg viewBox="0 0 200 130">
      <path d="M5 106 Q 30 98 55 106 T 105 106 T 155 106 T 195 106 L 195 128 L 5 128 Z" fill="#81d4fa" opacity="0.6"/>
      <path d="M0 114 Q 25 106 50 114 T 100 114 T 150 114 T 200 114 L 200 130 L 0 130 Z" fill="#0288d1"/>

      <path d="M20 90 Q 32 108 95 108 L 155 108 Q 185 108 190 78 Q 176 90 150 94 L 40 94 Q 24 92 14 96 Z"
            fill="#8d6e63" stroke="${OUT}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M12 96 L 4 102 L 18 103 Z" fill="#fbc02d" stroke="${OUT}" stroke-width="1.8"/>
      <path d="M180 84 Q 196 60 188 48 Q 180 60 174 80" fill="#a1887f" stroke="${OUT}" stroke-width="2.2"/>

      <line x1="102" y1="98" x2="102" y2="16" stroke="#4e342e" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="56" y1="24" x2="150" y2="24" stroke="#4e342e" stroke-width="3" stroke-linecap="round"/>

      <path d="M58 26 Q 102 32 148 26 Q 155 64 145 84 Q 102 90 60 84 Q 50 64 58 26 Z"
            fill="#fff" stroke="${OUT}" stroke-width="2.2"/>
      <path d="M72 27 Q 75 58 75 85 L 90 86 Q 90 58 87 28 Z" fill="#d32f2f"/>
      <path d="M104 29 Q 106 58 106 87 L 120 86 Q 120 58 118 28 Z" fill="#d32f2f"/>
      <path d="M133 27 Q 135 55 133 83 L 143 81 Q 148 55 145 26 Z" fill="#d32f2f"/>

      <g stroke="#3e2723" stroke-width="2.4" stroke-linecap="round">
        <line x1="50" y1="100" x2="36" y2="118"/>
        <line x1="75" y1="100" x2="61" y2="118"/>
        <line x1="100" y1="100" x2="86" y2="118"/>
        <line x1="125" y1="100" x2="111" y2="118"/>
        <line x1="150" y1="100" x2="136" y2="118"/>
      </g>

      <circle cx="34" cy="98" r="4" fill="#fff" stroke="${OUT}" stroke-width="1.2"/>
      <circle cx="34" cy="98" r="2" fill="#01579b"/>
    </svg>`;
  },

  map_magna_graecia(o = {}) {
    return `<svg viewBox="0 0 280 350">
      <rect width="280" height="350" fill="#e0f7fa" rx="12"/>
      <path d="M15 55 Q 25 50 35 55 T 55 55" fill="none" stroke="#80deea" stroke-width="2"/>
      <path d="M190 90 Q 200 85 210 90 T 230 90" fill="none" stroke="#80deea" stroke-width="2"/>
      <path d="M170 290 Q 180 285 190 290 T 210 290" fill="none" stroke="#80deea" stroke-width="2"/>

      <text x="32" y="175" font-family="Fredoka" font-size="12" fill="#00838f" font-weight="600">Tyrrhenian</text>
      <text x="50" y="190" font-family="Fredoka" font-size="12" fill="#00838f" font-weight="600">Sea</text>
      <text x="210" y="195" font-family="Fredoka" font-size="12" fill="#00838f" font-weight="600">Ionian</text>
      <text x="218" y="210" font-family="Fredoka" font-size="12" fill="#00838f" font-weight="600">Sea</text>
      <text x="110" y="335" font-family="Fredoka" font-size="12" fill="#00838f" font-weight="600">Mediterranean Sea</text>

      <path d="M55 10 L 115 8 Q 145 35 160 70 Q 180 100 225 120 L 255 130 L 235 150 L 210 140 Q 198 152 195 175 Q 192 205 205 220 L 195 235 Q 170 230 165 210 Q 160 190 155 205 Q 150 232 138 245 L 122 238 Q 138 210 132 185 Q 128 150 102 120 Q 82 100 75 70 Z"
            fill="#fff3e0" stroke="#8d6e63" stroke-width="2.5" stroke-linejoin="round"/>

      <path d="M65 248 Q 130 242 148 265 Q 138 298 105 304 Q 68 298 50 270 Z"
            fill="#fff3e0" stroke="#8d6e63" stroke-width="2.5" stroke-linejoin="round"/>

      <text x="125" y="95" font-family="Fredoka" font-size="16" fill="#6d4c41" font-weight="600">ITALY</text>
      <text x="88" y="275" font-family="Fredoka" font-size="14" fill="#6d4c41" font-weight="600">SICILY</text>

      <circle cx="82" cy="125" r="5" fill="#e53935" stroke="#fff" stroke-width="1.8"/>
      <text x="25" y="123" font-family="Fredoka" font-size="11.5" fill="#b71c1c" font-weight="600">CUMAE</text>

      <circle cx="98" cy="144" r="5" fill="#e53935" stroke="#fff" stroke-width="1.8"/>
      <text x="22" y="145" font-family="Fredoka" font-size="11.5" fill="#b71c1c" font-weight="600">PAESTUM</text>

      <circle cx="112" cy="165" r="5" fill="#1e88e5" stroke="#fff" stroke-width="1.8"/>
      <text x="64" y="167" font-family="Fredoka" font-size="11.5" fill="#0d47a1" font-weight="600">ELEA</text>

      <circle cx="192" cy="145" r="5" fill="#1e88e5" stroke="#fff" stroke-width="1.8"/>
      <text x="202" y="147" font-family="Fredoka" font-size="11.5" fill="#0d47a1" font-weight="600">TARENTUM</text>

      <circle cx="176" cy="180" r="5" fill="#fb8c00" stroke="#fff" stroke-width="1.8"/>
      <text x="186" y="181" font-family="Fredoka" font-size="11.5" fill="#e65100" font-weight="600">SYBARIS</text>

      <circle cx="190" cy="210" r="5" fill="#00897b" stroke="#fff" stroke-width="1.8"/>
      <text x="198" y="212" font-family="Fredoka" font-size="11.5" fill="#004d40" font-weight="600">CROTON</text>

      <circle cx="140" cy="280" r="5" fill="#1e88e5" stroke="#fff" stroke-width="1.8"/>
      <text x="148" y="283" font-family="Fredoka" font-size="11.5" fill="#0d47a1" font-weight="600">SYRACUSE</text>
    </svg>`;
  },

  persian_king(o = {}) {
    return `<svg viewBox="0 0 170 200">
      <path d="M25 200 L 42 145 L 128 145 L 145 200 Z" fill="#fbc02d" stroke="${OUT}" stroke-width="2.5"/>
      <path d="M58 145 L 85 175 L 112 145" fill="none" stroke="#b71c1c" stroke-width="3.5"/>
      <circle cx="85" cy="186" r="3.5" fill="#b71c1c"/>
      <rect x="68" y="115" width="34" height="35" fill="#ffcc80" stroke="${OUT}" stroke-width="2"/>
      <circle cx="85" cy="98" r="30" fill="#ffcc80" stroke="${OUT}" stroke-width="2"/>
      <path d="M64 94 Q 56 102 63 108" fill="none" stroke="${OUT}" stroke-width="2.5"/>
      <ellipse cx="72" cy="92" rx="4.5" ry="3" fill="#212121"/>
      <path d="M67 85 Q 74 83 80 86" fill="none" stroke="${OUT}" stroke-width="3"/>
      <path d="M55 108 C 50 128 68 152 92 152 C 110 152 120 128 114 108 C 102 116 92 116 80 113 C 70 113 60 110 55 108 Z"
            fill="#212121" stroke="${OUT}" stroke-width="2.5"/>
      <path d="M60 106 Q 74 108 86 104" fill="none" stroke="#ffcc80" stroke-width="2.2"/>
      <circle cx="70" cy="130" r="3" fill="#424242"/><circle cx="80" cy="134" r="3" fill="#424242"/><circle cx="92" cy="130" r="3" fill="#424242"/>
      <path d="M100 80 Q 128 92 122 125 Q 110 130 104 118 Z" fill="#212121" stroke="${OUT}" stroke-width="2.2"/>
      <path d="M58 78 L 54 25 L 116 25 L 112 78 Z" fill="#fbc02d" stroke="${OUT}" stroke-width="2.8"/>
      <line x1="64" y1="25" x2="66" y2="78" stroke="#e65100" stroke-width="2"/>
      <line x1="74" y1="25" x2="76" y2="78" stroke="#e65100" stroke-width="2"/>
      <line x1="85" y1="25" x2="85" y2="78" stroke="#e65100" stroke-width="2"/>
      <line x1="96" y1="25" x2="94" y2="78" stroke="#e65100" stroke-width="2"/>
      <line x1="106" y1="25" x2="104" y2="78" stroke="#e65100" stroke-width="2"/>
      <polygon points="54,25 61,15 68,25 75,15 85,25 95,15 102,25 109,15 116,25" fill="#ffd54f" stroke="${OUT}" stroke-width="2.2"/>
      <rect x="56" y="68" width="58" height="11" fill="#d32f2f" stroke="${OUT}" stroke-width="2"/>
      <circle cx="68" cy="73.5" r="3" fill="#fff"/>
      <circle cx="85" cy="73.5" r="3" fill="#fff"/>
      <circle cx="102" cy="73.5" r="3" fill="#fff"/>
    </svg>`;
  },

  map_persia(o = {}) {
    return `<svg viewBox="0 0 260 145">
      <rect width="260" height="145" fill="#e1f5fe" rx="10"/>
      <path d="M8 20 Q 32 10 52 26 T 64 52 L 52 68" fill="#e8f5e9" stroke="#81c784" stroke-width="1.8"/>
      <text x="16" y="24" font-family="Fredoka" font-size="12" fill="#2e7d32" font-weight="600">Europe</text>
      <path d="M18 95 Q 45 84 56 100 L 62 145 L 8 145 Z" fill="#fff8e1" stroke="#ffe082" stroke-width="1.8"/>
      <text x="18" y="122" font-family="Fredoka" font-size="12" fill="#ef6c00" font-weight="600">Africa</text>
      <text x="210" y="24" font-family="Fredoka" font-size="12" fill="#5d4037" font-weight="600">Asia</text>
      <path d="M64 54 Q 85 38 128 32 Q 182 32 232 54 Q 248 82 236 110 Q 200 126 160 115 Q 128 120 102 105 Q 80 115 65 92 Q 74 70 64 54 Z"
            fill="#e53935" stroke="#b71c1c" stroke-width="2.5" opacity="0.9"/>
      <text x="110" y="74" font-family="Fredoka" font-size="14.5" fill="#ffffff" font-weight="600" letter-spacing="0.6">PERSIAN EMPIRE</text>
    </svg>`;
  },

  runner(o = {}) {
    return `<svg viewBox="0 0 190 130">
      <path d="M5 110 Q 95 98 185 110" stroke="#81c784" stroke-width="4" fill="none"/>
      <path d="M110 14 L 180 14 Q 186 14 186 20 L 186 42 Q 186 48 180 48 L 140 48 L 128 58 L 133 48 L 110 48 Q 104 48 104 42 L 104 20 Q 104 14 110 14 Z"
            fill="#fff" stroke="${OUT}" stroke-width="2"/>
      <text x="112" y="34" font-family="Fredoka" font-size="12" fill="#d32f2f" font-weight="600">We have won!</text>
      <g transform="translate(60, 32)">
        <circle cx="50" cy="20" r="11" fill="#ffcc80" stroke="${OUT}" stroke-width="1.8"/>
        <line x1="40" y1="18" x2="60" y2="18" stroke="#d32f2f" stroke-width="2.5"/>
        <path d="M42 16 C 45 8 57 8 60 16" fill="#3e2723"/>
        <path d="M40 30 L 58 27 L 62 58 L 36 58 Z" fill="#fff" stroke="${OUT}" stroke-width="2"/>
        <path d="M42 34 L 22 24 L 14 30" fill="none" stroke="#ffcc80" stroke-width="5" stroke-linecap="round"/>
        <path d="M54 34 L 74 36 L 82 26" fill="none" stroke="#ffcc80" stroke-width="5" stroke-linecap="round"/>
        <path d="M44 58 L 30 76 L 12 80" fill="none" stroke="#ffcc80" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M54 58 L 72 74 L 76 92" fill="none" stroke="#ffcc80" stroke-width="5.5" stroke-linecap="round"/>
      </g>
    </svg>`;
  },

  spartan(o = {}) {
    return `<svg viewBox="0 0 190 150">
      <path d="M100 35 L 125 130 L 185 130 L 172 28 Z" fill="#cfd8dc" stroke="#90a4ae" stroke-width="2.2"/>
      <line x1="118" y1="58" x2="175" y2="58" stroke="#6d4c41" stroke-width="4"/>
      <line x1="124" y1="88" x2="172" y2="88" stroke="#6d4c41" stroke-width="4"/>
      <line x1="130" y1="118" x2="168" y2="118" stroke="#6d4c41" stroke-width="4"/>
      <line x1="105" y1="14" x2="25" y2="140" stroke="#263238" stroke-width="3.5" stroke-linecap="round"/>
      <polygon points="108,10 100,24 112,22" fill="#212121" stroke="${OUT}" stroke-width="1.2"/>
      <path d="M44 60 Q 22 75 16 112 Q 40 118 52 94 Z" fill="#b71c1c" stroke="${OUT}" stroke-width="2.2"/>
      <rect x="48" y="98" width="10" height="42" rx="3" fill="#fbc02d" stroke="${OUT}" stroke-width="2"/>
      <rect x="68" y="98" width="10" height="42" rx="3" fill="#fbc02d" stroke="${OUT}" stroke-width="2"/>
      <rect x="46" y="58" width="34" height="44" rx="5" fill="#fbc02d" stroke="${OUT}" stroke-width="2.2"/>
      <path d="M50 52 C 46 32 75 32 75 52 L 73 66 L 65 66 L 62 56 L 58 56 L 55 66 L 50 66 Z"
            fill="#fbc02d" stroke="${OUT}" stroke-width="2.2"/>
      <path d="M46 34 Q 63 12 80 32 Q 63 20 46 34" fill="#c62828" stroke="${OUT}" stroke-width="1.8"/>
      <circle cx="92" cy="88" r="28" fill="#f57f17" stroke="${OUT}" stroke-width="2.8"/>
      <circle cx="92" cy="88" r="24" fill="#fbc02d" stroke="#e65100" stroke-width="1.8"/>
      <path d="M80 104 L 92 72 L 104 104" fill="none" stroke="#b71c1c" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
  },

  phalanx(o = {}) {
    return `<svg viewBox="0 0 240 130">
      <g stroke="#263238" stroke-width="2.4" stroke-linecap="round">
        <line x1="26" y1="88" x2="26" y2="10"/>
        <line x1="42" y1="88" x2="38" y2="12"/>
        <line x1="58" y1="88" x2="52" y2="8"/>
        <line x1="75" y1="88" x2="68" y2="15"/>
        <line x1="92" y1="88" x2="86" y2="10"/>
        <line x1="110" y1="88" x2="104" y2="8"/>
        <line x1="128" y1="88" x2="122" y2="14"/>
        <line x1="146" y1="88" x2="140" y2="9"/>
        <line x1="164" y1="88" x2="158" y2="12"/>
        <line x1="182" y1="88" x2="176" y2="7"/>
        <line x1="200" y1="88" x2="194" y2="15"/>
      </g>
      <g fill="#212121">
        <polygon points="26,6 23,12 29,12"/>
        <polygon points="38,8 35,14 41,14"/>
        <polygon points="52,4 49,10 55,10"/>
        <polygon points="68,11 65,17 71,17"/>
        <polygon points="86,6 83,12 89,12"/>
        <polygon points="104,4 101,10 107,10"/>
        <polygon points="122,10 119,16 125,16"/>
        <polygon points="140,5 137,11 143,11"/>
        <polygon points="158,8 155,14 161,14"/>
        <polygon points="176,3 173,9 179,9"/>
        <polygon points="194,11 191,17 197,17"/>
      </g>
      <g fill="#fbc02d" stroke="${OUT}" stroke-width="1.5">
        <circle cx="30" cy="72" r="8"/><circle cx="55" cy="72" r="8"/>
        <circle cx="80" cy="72" r="8"/><circle cx="105" cy="72" r="8"/>
        <circle cx="130" cy="72" r="8"/><circle cx="155" cy="72" r="8"/>
        <circle cx="180" cy="72" r="8"/><circle cx="205" cy="72" r="8"/>
      </g>
      <g stroke="${OUT}" stroke-width="2.2">
        <circle cx="28" cy="94" r="18" fill="#f57f17"/><circle cx="28" cy="94" r="11" fill="#fbc02d"/>
        <circle cx="53" cy="94" r="18" fill="#f57f17"/><circle cx="53" cy="94" r="11" fill="#fbc02d"/>
        <circle cx="78" cy="94" r="18" fill="#f57f17"/><circle cx="78" cy="94" r="11" fill="#fbc02d"/>
        <circle cx="103" cy="94" r="18" fill="#f57f17"/><circle cx="103" cy="94" r="11" fill="#fbc02d"/>
        <circle cx="128" cy="94" r="18" fill="#f57f17"/><circle cx="128" cy="94" r="11" fill="#fbc02d"/>
        <circle cx="153" cy="94" r="18" fill="#f57f17"/><circle cx="153" cy="94" r="11" fill="#fbc02d"/>
        <circle cx="178" cy="94" r="18" fill="#f57f17"/><circle cx="178" cy="94" r="11" fill="#fbc02d"/>
        <circle cx="203" cy="94" r="18" fill="#f57f17"/><circle cx="203" cy="94" r="11" fill="#fbc02d"/>
      </g>
    </svg>`;
  },

  handshake(o = {}) {
    return `<svg viewBox="0 0 130 75">
      <path d="M8 26 L 38 26 L 46 45 L 8 45 Z" fill="#d32f2f" stroke="${OUT}" stroke-width="2.2"/>
      <path d="M122 26 L 92 26 L 84 45 L 122 45 Z" fill="#1565c0" stroke="${OUT}" stroke-width="2.2"/>
      <path d="M38 26 Q 58 22 70 36 L 62 48 Q 48 48 42 36 Z" fill="#ffcc80" stroke="${OUT}" stroke-width="2.2"/>
      <path d="M92 26 Q 72 22 60 36 L 68 48 Q 82 48 88 36 Z" fill="#ffb74d" stroke="${OUT}" stroke-width="2.2"/>
      <line x1="56" y1="36" x2="72" y2="47" stroke="${OUT}" stroke-width="2"/>
      <line x1="62" y1="32" x2="76" y2="43" stroke="${OUT}" stroke-width="2"/>
    </svg>`;
  },

  dagger(o = {}) {
    return `<svg viewBox="0 0 120 75">
      <path d="M28 62 L 80 24 L 105 10 L 92 34 L 38 72 Z" fill="#cfd8dc" stroke="${OUT}" stroke-width="2.2"/>
      <line x1="32" y1="65" x2="98" y2="18" stroke="#90a4ae" stroke-width="1.8"/>
      <rect x="24" y="56" width="9" height="24" rx="2" transform="rotate(-40 28 68)" fill="#fbc02d" stroke="${OUT}" stroke-width="2.2"/>
      <line x1="20" y1="76" x2="6" y2="88" stroke="#4e342e" stroke-width="6" stroke-linecap="round"/>
      <circle cx="5" cy="89" r="5" fill="#fbc02d" stroke="${OUT}" stroke-width="1.8"/>
    </svg>`;
  },

  aristotle(o = {}) {
    return `<svg viewBox="0 0 110 130">
      <!-- Pedestal / toga base -->
      <path d="M20 130 L 30 85 Q 55 96 80 85 L 90 130 Z" fill="#2e7d32" stroke="${OUT}" stroke-width="2.2"/>
      <path d="M35 102 Q 55 110 75 102" fill="none" stroke="#1b5e20" stroke-width="2.2"/>
      <rect x="46" y="65" width="18" height="22" fill="#ffcc80" stroke="${OUT}" stroke-width="2"/>
      <!-- Classical beard -->
      <path d="M34 50 C 30 84 80 84 76 50 Z" fill="#9e9e9e" stroke="${OUT}" stroke-width="2.2"/>
      <path d="M42 62 Q 55 66 68 62" fill="none" stroke="#757575" stroke-width="2"/>
      <path d="M46 72 Q 55 76 64 72" fill="none" stroke="#757575" stroke-width="2"/>
      <!-- Face -->
      <ellipse cx="55" cy="48" rx="18" ry="16" fill="#ffcc80" stroke="${OUT}" stroke-width="2"/>
      <!-- Curly Greek hair -->
      <path d="M34 46 C 30 18 80 18 76 46 C 72 32 38 32 34 46 Z" fill="#9e9e9e" stroke="${OUT}" stroke-width="2.2"/>
      <!-- Eyes & nose -->
      <path d="M43 42 Q 47 38 51 41" fill="none" stroke="#424242" stroke-width="2"/>
      <path d="M59 41 Q 63 38 67 42" fill="none" stroke="#424242" stroke-width="2"/>
      <circle cx="47" cy="44" r="1.5" fill="#212121"/>
      <circle cx="63" cy="44" r="1.5" fill="#212121"/>
      <path d="M55 42 L 55 52 L 58 52" fill="none" stroke="${OUT}" stroke-width="2"/>
    </svg>`;
  },

  crown(o = {}) {
    return `<svg viewBox="0 0 100 65">
      <polygon points="12,54 12,24 30,36 50,15 70,36 88,24 88,54" fill="#ffd54f" stroke="${OUT}" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="12" cy="22" r="3.5" fill="#e53935"/>
      <circle cx="50" cy="13" r="4" fill="#1e88e5"/>
      <circle cx="88" cy="22" r="3.5" fill="#e53935"/>
      <rect x="12" y="48" width="76" height="8" fill="#fbc02d" stroke="${OUT}" stroke-width="2"/>
      <circle cx="28" cy="52" r="2.5" fill="#d32f2f"/>
      <circle cx="50" cy="52" r="2.5" fill="#2e7d32"/>
      <circle cx="72" cy="52" r="2.5" fill="#1565c0"/>
    </svg>`;
  },

  pharos(o = {}) {
    return `<svg viewBox="0 0 130 180">
      <g transform="translate(15, 110)">
        <path d="M12 70 Q 18 35 15 5" fill="none" stroke="#795548" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M15 5 Q 35 0 45 15" fill="none" stroke="#2e7d32" stroke-width="3" stroke-linecap="round"/>
        <path d="M15 5 Q 0 -15 -10 0" fill="none" stroke="#388e3c" stroke-width="3" stroke-linecap="round"/>
        <path d="M15 5 Q 25 -18 32 -8" fill="none" stroke="#43a047" stroke-width="3" stroke-linecap="round"/>
      </g>
      <rect x="42" y="145" width="76" height="28" fill="#d7ccc8" stroke="${OUT}" stroke-width="2.5"/>
      <line x1="42" y1="158" x2="118" y2="158" stroke="#bcaaa4" stroke-width="1.8"/>
      <polygon points="50,145 58,82 102,82 110,145" fill="#efebe9" stroke="${OUT}" stroke-width="2.5"/>
      <rect x="75" y="112" width="10" height="18" rx="2" fill="#5d4037"/>
      <polygon points="63,82 68,44 92,44 97,82" fill="#d7ccc8" stroke="${OUT}" stroke-width="2.2"/>
      <rect x="73" y="26" width="14" height="18" fill="#fff" stroke="${OUT}" stroke-width="2"/>
      <circle cx="80" cy="35" r="5.5" fill="#ff9800"/>
      <polygon points="80,10 70,26 90,26" fill="#ffb74d" stroke="${OUT}" stroke-width="1.8"/>
      <line x1="60" y1="32" x2="40" y2="28" stroke="#fbc02d" stroke-width="3" stroke-linecap="round"/>
      <line x1="100" y1="32" x2="120" y2="28" stroke="#fbc02d" stroke-width="3" stroke-linecap="round"/>
    </svg>`;
  },

  map_alexander(o = {}) {
    return `<svg viewBox="0 0 260 135">
      <rect width="260" height="135" fill="#e0f2f1" rx="10"/>
      <path d="M28 44 Q 45 28 78 34 Q 120 28 165 44 Q 208 38 238 60 Q 250 82 228 100 Q 185 94 152 105 Q 120 90 92 100 Q 60 115 50 82 Q 40 66 28 44 Z"
            fill="#ab47bc" stroke="#6a1b9a" stroke-width="2.5" opacity="0.88"/>
      <text x="18" y="34" font-family="Fredoka" font-size="11" fill="#1b5e20" font-weight="600">MACEDONIA</text>
      <text x="36" y="108" font-family="Fredoka" font-size="11" fill="#bf360c" font-weight="600">EGYPT</text>
      <text x="115" y="66" font-family="Fredoka" font-size="13" fill="#ffffff" font-weight="600">PERSIA</text>
      <text x="210" y="75" font-family="Fredoka" font-size="11" fill="#ffe082" font-weight="600">INDIA</text>
    </svg>`;
  },

  ishtar_gate(o = {}) {
    return `<svg viewBox="0 0 140 120">
      <g transform="translate(10, 50)">
        <path d="M8 70 Q 14 35 12 5" fill="none" stroke="#795548" stroke-width="4" stroke-linecap="round"/>
        <path d="M12 5 Q 30 0 38 12" fill="none" stroke="#2e7d32" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M12 5 Q 0 -12 -8 0" fill="none" stroke="#388e3c" stroke-width="2.8" stroke-linecap="round"/>
      </g>
      <rect x="36" y="24" width="94" height="90" fill="#0277bd" stroke="${OUT}" stroke-width="2.5"/>
      <polygon points="34,24 41,15 48,24 55,15 62,24 69,15 76,24 83,15 90,24 97,15 104,24 111,15 118,24 125,15 132,24" fill="#fbc02d" stroke="${OUT}" stroke-width="1.8"/>
      <path d="M66 114 L 66 65 Q 83 48 100 65 L 100 114 Z" fill="#fff" stroke="${OUT}" stroke-width="2.2"/>
      <circle cx="50" cy="52" r="4.5" fill="#ffd54f"/>
      <circle cx="116" cy="52" r="4.5" fill="#ffd54f"/>
      <circle cx="50" cy="84" r="4.5" fill="#ffd54f"/>
      <circle cx="116" cy="84" r="4.5" fill="#ffd54f"/>
    </svg>`;
  },

  globe(o = {}) {
    return `<svg viewBox="0 0 120 130">
      <ellipse cx="60" cy="120" rx="28" ry="7" fill="#8d6e63" stroke="${OUT}" stroke-width="2.2"/>
      <rect x="57" y="96" width="6" height="24" fill="#bcaaa4" stroke="${OUT}" stroke-width="1.8"/>
      <path d="M26 34 A 42 42 0 0 0 60 96 A 42 42 0 0 0 94 34" fill="none" stroke="#fbc02d" stroke-width="5"/>
      <circle cx="60" cy="56" r="34" fill="#4fc3f7" stroke="${OUT}" stroke-width="2.5"/>
      <path d="M46 36 Q 58 34 65 44 Q 58 56 50 54 Z" fill="#81c784"/>
      <path d="M53 58 Q 66 60 62 74 Q 50 77 48 65 Z" fill="#81c784"/>
      <path d="M72 46 Q 86 44 84 60 Q 75 64 70 56 Z" fill="#81c784"/>
      <ellipse cx="60" cy="56" rx="34" ry="10" fill="none" stroke="#0288d1" stroke-width="1.4" stroke-dasharray="3,3"/>
    </svg>`;
  }
};

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("i.art").forEach(el => {
    const name = el.dataset.art;
    if (ART[name]) {
      const opts = el.dataset.opts ? JSON.parse(el.dataset.opts) : {};
      el.innerHTML = ART[name](opts);
    }
  });
});
