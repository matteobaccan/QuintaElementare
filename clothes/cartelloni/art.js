// Drawings shared by the redrawn posters. Each function returns an SVG
// string on a 100x100 canvas (unless noted); <i class="art" data-art="name"
// data-opts='{"..."}' style="width:..px"></i> is replaced on load.

const OUT = "#2b2b2b";

const ART = {
  earth(o = {}) {
    const id = "c" + Math.random().toString(36).slice(2, 8);
    return `<svg viewBox="0 0 100 100"><defs><clipPath id="${id}"><circle cx="50" cy="50" r="46"/></clipPath></defs>
      <circle cx="50" cy="50" r="46" fill="#5d9fd8"/>
      <g clip-path="url(#${id})" fill="#3f9b4a" stroke="#2e7a37" stroke-width="1">
        <path d="M24 14 C36 8 46 16 40 26 C35 33 44 38 38 47 C33 54 40 62 34 72 C30 79 24 72 24 63 C23 55 14 50 17 41 C20 33 14 22 24 14Z"/>
        <path d="M58 16 C68 12 78 20 72 28 C67 33 75 40 72 49 C69 60 63 68 60 78 C55 83 52 72 55 63 C57 55 50 48 53 40 C55 33 50 23 58 16Z"/>
        <path d="M78 58 C85 55 91 62 86 69 C81 74 73 66 78 58Z"/>
        <path d="M40 86 C48 82 60 84 62 92 L36 96Z"/>
      </g>
      <circle cx="50" cy="50" r="46" fill="none" stroke="${OUT}" stroke-width="2.2"/></svg>`;
  },

  sun(o = {}) {
    const rays = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      rays.push(`<line x1="${50 + 34 * Math.cos(a)}" y1="${50 + 34 * Math.sin(a)}" x2="${50 + 46 * Math.cos(a)}" y2="${50 + 46 * Math.sin(a)}"/>`);
    }
    return `<svg viewBox="0 0 100 100"><g stroke="#f4a62a" stroke-width="3.2" stroke-linecap="round">${rays.join("")}</g>
      <circle cx="50" cy="50" r="29" fill="#ffd23f" stroke="#f29e1f" stroke-width="2.5"/>
      <circle cx="50" cy="50" r="21" fill="#ffe47a"/></svg>`;
  },

  moon(o = {}) {
    return `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#a3a3a3" stroke="${OUT}" stroke-width="2.2"/>
      <g fill="#7d7d7d" stroke="#5c5c5c" stroke-width="1.2">
        <circle cx="34" cy="34" r="9"/><circle cx="64" cy="28" r="6"/><circle cx="62" cy="60" r="11"/>
        <circle cx="32" cy="66" r="6"/><circle cx="48" cy="80" r="4"/><circle cx="80" cy="46" r="4"/></g></svg>`;
  },

  pluto(o = {}) {
    return `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#b5b5b5" stroke="${OUT}" stroke-width="2.2"/>
      <path d="M14 66 C30 58 40 74 56 66 C70 60 80 70 90 64 C86 82 70 95 50 96 C32 96 18 84 14 66Z" fill="#8f8f8f"/>
      <circle cx="36" cy="32" r="5" fill="#9a9a9a"/><circle cx="66" cy="38" r="7" fill="#9a9a9a"/></svg>`;
  },

  asteroid(o = {}) {
    return `<svg viewBox="0 0 100 100"><path d="M22 30 C30 12 52 18 58 12 C72 8 88 22 84 40 C82 52 92 62 82 76 C72 90 52 82 40 88 C24 92 10 78 14 62 C16 50 12 40 22 30Z"
      fill="#8d8d8d" stroke="${OUT}" stroke-width="2.4"/>
      <g fill="#5e5e5e"><circle cx="40" cy="38" r="5"/><circle cx="64" cy="54" r="7"/><circle cx="36" cy="66" r="3.5"/><circle cx="66" cy="28" r="3"/></g></svg>`;
  },

  comet(o = {}) {
    return `<svg viewBox="0 0 100 100"><defs><linearGradient id="ct" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0" stop-color="#3b7dd8"/><stop offset="1" stop-color="#3b7dd8" stop-opacity="0"/></linearGradient></defs>
      <path d="M18 70 C30 50 60 22 96 4 C70 30 50 60 34 86 Z" fill="url(#ct)"/>
      <path d="M22 72 C40 50 66 26 92 10" stroke="#9cc7f2" stroke-width="3" fill="none" stroke-linecap="round"/>
      <circle cx="24" cy="78" r="13" fill="#d5ebfb" stroke="#2f6fbf" stroke-width="2.5"/></svg>`;
  },

  star(o = {}) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 20 : 46, a = -Math.PI / 2 + (i * Math.PI) / 5;
      pts.push(`${50 + r * Math.cos(a)},${52 + r * Math.sin(a)}`);
    }
    return `<svg viewBox="0 0 100 100"><polygon points="${pts.join(" ")}" fill="${o.fill || "#ffd23f"}" stroke="${o.stroke || "#3a3a3a"}" stroke-width="${o.sw || 3}" stroke-linejoin="round"/></svg>`;
  },

  planet(o = {}) {
    const bands = o.bands
      ? `<g stroke="${o.band || "#d9772b"}" stroke-width="5" opacity=".8" fill="none">
          <path d="M8 35 Q50 42 92 35"/><path d="M5 52 Q50 58 95 52"/><path d="M9 68 Q50 74 91 68"/></g>` : "";
    return `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="${o.fill || "#f49c42"}"/>${bands}
      <circle cx="50" cy="50" r="46" fill="none" stroke="${OUT}" stroke-width="2.2"/></svg>`;
  },

  saturn(o = {}) {
    // 140 x 100 canvas
    return `<svg viewBox="0 0 140 100">
      <path d="M8 60 C0 46 50 30 92 32 C126 34 140 44 132 54" fill="none" stroke="${OUT}" stroke-width="9"/>
      <path d="M8 60 C0 46 50 30 92 32 C126 34 140 44 132 54" fill="none" stroke="${o.ring || "#f6c372"}" stroke-width="5.5"/>
      <circle cx="70" cy="50" r="36" fill="${o.fill || "#f7a85a"}" stroke="${OUT}" stroke-width="2.2"/>
      <g stroke="#e08a3a" stroke-width="4" opacity=".7" fill="none"><path d="M38 40 Q70 46 102 40"/><path d="M36 58 Q70 64 104 58"/></g>
      <path d="M132 54 C140 66 96 78 56 76 C22 74 2 70 8 60" fill="none" stroke="${OUT}" stroke-width="9"/>
      <path d="M132 54 C140 66 96 78 56 76 C22 74 2 70 8 60" fill="none" stroke="${o.ring || "#f6c372"}" stroke-width="5.5"/></svg>`;
  },

  galaxy(o = {}) {
    // 160 x 130 canvas
    // logarithmic spiral arm, squashed into an ellipse like a tilted disc
    const arm = (rot, col, w) => {
      const pts = [];
      for (let t = 0; t <= 3.4 * Math.PI; t += 0.12) {
        const r = 5 * Math.exp(0.2 * t), a = t + (rot * Math.PI) / 180;
        pts.push(`${(80 + r * Math.cos(a) * 1.25).toFixed(1)},${(65 + r * Math.sin(a) * 0.95).toFixed(1)}`);
      }
      return `<polyline points="${pts.join(" ")}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
    };
    return `<svg viewBox="0 0 160 130"><rect x="0" y="0" width="160" height="130" rx="6" fill="#1b2a7c"/>
      <rect x="0" y="0" width="160" height="130" rx="6" fill="#233aa8" opacity=".5"/>
      ${arm(0, "#7b55d6", 11)}${arm(180, "#7b55d6", 11)}${arm(0, "#58a8ff", 5)}${arm(180, "#58a8ff", 5)}
      ${arm(0, "#c9b8ff", 1.6)}${arm(180, "#c9b8ff", 1.6)}
      <ellipse cx="80" cy="65" rx="17" ry="12" fill="#fff3a6"/><ellipse cx="80" cy="65" rx="9" ry="6" fill="#ffffff"/>
      <g fill="#fff"><circle cx="18" cy="16" r="1.3"/><circle cx="140" cy="22" r="1.5"/><circle cx="146" cy="110" r="1.2"/>
      <circle cx="14" cy="112" r="1.5"/><circle cx="40" cy="120" r="1"/><circle cx="128" cy="62" r="1"/></g></svg>`;
  },

  arrow(o = {}) {
    // curved arrow, 100 x 60 canvas; o.color
    const c = o.color || "#e5475b";
    return `<svg viewBox="0 0 100 60"><path d="M6 54 C20 14 60 6 88 18" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>
      <path d="M74 6 L94 20 L72 30" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  },
};

document.querySelectorAll(".art[data-art]").forEach((el) => {
  const opts = el.dataset.opts ? JSON.parse(el.dataset.opts) : {};
  el.innerHTML = ART[el.dataset.art](opts);
});
