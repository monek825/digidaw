/* digidaw mascots: original characters, flat rounded vector style (no outlines, few colours, big heads/eyes).
   mascot(name, expr, size) -> inline SVG string. expr: happy | think | cheer | oops | wink */
(() => {
  const INK = '#3b2a2a', TONGUE = '#ff8a8a';

  // Shared eyes. look = pupil offset; brow = 'worry' | 'raise' | 'firm' | null
  function eyes(xs, cy, r, expr, brow) {
    let out = '';
    xs.forEach((x, i) => {
      const happyArc = expr === 'cheer' || (expr === 'wink' && i === 1);
      if (happyArc) {
        out += `<path d="M${x - r} ${cy + r * .25} Q${x} ${cy - r * 1.15} ${x + r} ${cy + r * .25}" fill="none" stroke="${INK}" stroke-width="${r * .42}" stroke-linecap="round"/>`;
        return;
      }
      const lk = expr === 'think' ? [r * .3, -r * .38] : expr === 'oops' ? [0, r * .18] : [r * .12, r * .08];
      out += `<ellipse cx="${x}" cy="${cy}" rx="${r}" ry="${r * 1.12}" fill="#fff"/>`
        + `<circle cx="${x + lk[0]}" cy="${cy + lk[1]}" r="${r * .62}" fill="${INK}"/>`
        + `<circle cx="${x + lk[0] - r * .2}" cy="${cy + lk[1] - r * .24}" r="${r * .22}" fill="#fff"/>`;
    });
    const b = expr === 'oops' ? 'worry' : expr === 'think' ? 'raise' : brow;
    if (b) {
      const [l, rr] = xs, y = cy - r * 1.55;
      const d = b === 'worry' ? [[l - r * .8, y + 3, l + r * .7, y - 4], [rr - r * .7, y - 4, rr + r * .8, y + 3]]
        : b === 'raise' ? [[l - r * .8, y + 2, l + r * .7, y + 2], [rr - r * .7, y - 7, rr + r * .8, y - 3]]
        : [[l - r * .8, y - 3, l + r * .7, y + 4], [rr - r * .7, y + 4, rr + r * .8, y - 3]];
      d.forEach(([x1, y1, x2, y2]) => { out += `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${INK}" stroke-width="${r * .38}" stroke-linecap="round"/>`; });
    }
    return out;
  }

  function mouth(cx, cy, w, expr) {
    if (expr === 'think') return `<path d="M${cx - w * .35} ${cy + 3} Q${cx + w * .1} ${cy + 1} ${cx + w * .55} ${cy - 3}" fill="none" stroke="${INK}" stroke-width="${w * .28}" stroke-linecap="round"/>`;
    if (expr === 'oops') return `<path d="M${cx - w * .55} ${cy + 3} q${w * .28} -7 ${w * .55} 0 t${w * .55} 0" fill="none" stroke="${INK}" stroke-width="${w * .26}" stroke-linecap="round"/>`;
    if (expr === 'wink') return `<path d="M${cx - w * .7} ${cy - 2} Q${cx} ${cy + w * .9} ${cx + w * .7} ${cy - 2}" fill="none" stroke="${INK}" stroke-width="${w * .28}" stroke-linecap="round"/>`;
    const big = expr === 'cheer' ? 1.25 : 1;
    const ww = w * big, h = w * 1.15 * big;
    return `<path d="M${cx - ww} ${cy - 2} Q${cx - ww} ${cy + h} ${cx} ${cy + h} Q${cx + ww} ${cy + h} ${cx + ww} ${cy - 2} Z" fill="${INK}"/>`
      + `<path d="M${cx - ww * .55} ${cy + h * .78} Q${cx} ${cy + h * .35} ${cx + ww * .55} ${cy + h * .78} Q${cx} ${cy + h * 1.02} ${cx - ww * .55} ${cy + h * .78}Z" fill="${TONGUE}"/>`;
  }

  // Arms: down (relaxed), up (cheer), chin (think: right hand to chin)
  function arms(L, R, color, expr, len = 26) {
    const up = expr === 'cheer';
    const a = (p, side) => {
      const dx = side * (up ? 18 : 14), dy = up ? -len : len * .7;
      return `<path d="M${p[0]} ${p[1]} q${dx * .5} ${dy * .2} ${dx} ${dy}" fill="none" stroke="${color}" stroke-width="11" stroke-linecap="round"/>`
        + `<circle cx="${p[0] + dx}" cy="${p[1] + dy}" r="8" fill="${color}"/>`;
    };
    if (expr === 'think') return a(L, -1) + `<path d="M${R[0]} ${R[1]} q-6 10 -26 2" fill="none" stroke="${color}" stroke-width="11" stroke-linecap="round"/><circle cx="${R[0] - 26}" cy="${R[1] + 2}" r="8" fill="${color}"/>`;
    return a(L, -1) + a(R, 1);
  }

  const sparkle = (x, y, c) => `<path d="M${x} ${y - 9} L${x + 2.5} ${y - 2.5} L${x + 9} ${y} L${x + 2.5} ${y + 2.5} L${x} ${y + 9} L${x - 2.5} ${y + 2.5} L${x - 9} ${y} L${x - 2.5} ${y - 2.5}Z" fill="${c}"/>`;
  const fx = expr => expr === 'cheer' ? sparkle(26, 40, '#ffc83d') + sparkle(176, 30, '#4cc9f0') + sparkle(180, 92, '#ff6b9a')
    : expr === 'oops' ? `<path d="M168 58 q5 10 0 16 q-5 -6 0 -16Z" fill="#7fd3ff"/>` : '';

  const C = {
    // Dawi — piggy bank, the main guide. Warm, encouraging.
    dawi(e) {
      const body = '#ff7a45', shade = '#e65a24', light = '#ffb38c';
      return `${fx(e)}
      <path d="M168 120 q20 -4 14 -18 q-6 -10 -14 0" fill="none" stroke="${shade}" stroke-width="7" stroke-linecap="round"/>
      <rect x="58" y="160" width="22" height="26" rx="10" fill="${shade}"/><rect x="120" y="160" width="22" height="26" rx="10" fill="${shade}"/>
      ${arms([36, 126], [164, 126], shade, e, 30)}
      <path d="M50 70 Q46 38 74 52 Z" fill="${shade}"/><path d="M150 70 Q154 38 126 52 Z" fill="${shade}"/>
      <ellipse cx="100" cy="116" rx="68" ry="60" fill="${body}"/>
      <ellipse cx="100" cy="150" rx="46" ry="22" fill="${shade}" opacity=".35"/>
      <ellipse cx="78" cy="78" rx="22" ry="10" fill="${light}" opacity=".7"/>
      <rect x="84" y="56" width="32" height="8" rx="4" fill="${INK}" opacity=".75"/>
      <ellipse cx="56" cy="124" rx="10" ry="6" fill="#ff5f7e" opacity=".45"/><ellipse cx="144" cy="124" rx="10" ry="6" fill="#ff5f7e" opacity=".45"/>
      ${eyes([74, 126], 98, 17, e)}
      <ellipse cx="100" cy="132" rx="23" ry="15" fill="${light}"/>
      <ellipse cx="92" cy="132" rx="3.5" ry="5" fill="${shade}"/><ellipse cx="108" cy="132" rx="3.5" ry="5" fill="${shade}"/>
      ${mouth(100, 154, 12, e)}`;
    },
    // Koko — gold coin. Hyper, always excited.
    koko(e) {
      const rim = '#f0a000', face = '#ffc800', hi = '#fff3a8';
      return `${fx(e)}
      <path d="M86 160 l-6 22" stroke="${rim}" stroke-width="10" stroke-linecap="round"/><path d="M114 160 l6 22" stroke="${rim}" stroke-width="10" stroke-linecap="round"/>
      <ellipse cx="76" cy="186" rx="13" ry="7" fill="#e2612c"/><ellipse cx="124" cy="186" rx="13" ry="7" fill="#e2612c"/>
      ${arms([42, 112], [158, 112], rim, e, 28)}
      <circle cx="100" cy="102" r="64" fill="${rim}"/>
      <circle cx="100" cy="100" r="54" fill="${face}"/>
      <path d="M62 78 A44 44 0 0 1 104 52" fill="none" stroke="${hi}" stroke-width="9" stroke-linecap="round"/>
      <path d="M100 136 l-5 -9 h10 Z" fill="${rim}" opacity=".7"/>
      ${eyes([79, 121], 92, 16, e, e === 'happy' ? 'raise' : null)}
      ${mouth(100, 120, 13, e)}`;
    },
    // Dompi — wallet with glasses. Calm, careful, a bit nerdy.
    dompi(e) {
      const body = '#00c2a8', shade = '#009b86', flap = '#00ae97';
      return `${fx(e)}
      <rect x="66" y="166" width="20" height="20" rx="9" fill="${shade}"/><rect x="114" y="166" width="20" height="20" rx="9" fill="${shade}"/>
      ${arms([40, 122], [160, 122], shade, e)}
      <rect x="54" y="44" width="56" height="40" rx="8" fill="#ffd166" transform="rotate(-12 82 64)"/>
      <rect x="40" y="62" width="120" height="110" rx="26" fill="${body}"/>
      <path d="M40 92 Q40 62 66 62 H134 Q160 62 160 92 V100 Q100 118 40 100 Z" fill="${flap}"/>
      <circle cx="100" cy="108" r="7" fill="#ffd166"/>
      <rect x="52" y="150" width="96" height="10" rx="5" fill="${shade}" opacity=".35"/>
      ${eyes([78, 122], 132, 12, e)}
      <circle cx="78" cy="132" r="19" fill="none" stroke="${INK}" stroke-width="4.5"/><circle cx="122" cy="132" r="19" fill="none" stroke="${INK}" stroke-width="4.5"/>
      <path d="M97 132 h6" stroke="${INK}" stroke-width="4.5"/>
      ${mouth(100, 158, 10, e)}`;
    },
    // Gembok — padlock guard. Serious, protective, secretly soft.
    gembok(e) {
      const body = '#8c5cff', shade = '#6a3de0', shack = '#c9b5ff';
      return `${fx(e)}
      <path d="M66 92 V66 a34 34 0 0 1 68 0 V92" fill="none" stroke="${shack}" stroke-width="16" stroke-linecap="round"/>
      <rect x="66" y="168" width="22" height="18" rx="9" fill="${shade}"/><rect x="112" y="168" width="22" height="18" rx="9" fill="${shade}"/>
      ${arms([40, 128], [160, 128], shade, e)}
      <rect x="38" y="84" width="124" height="94" rx="28" fill="${body}"/>
      <rect x="50" y="92" width="44" height="10" rx="5" fill="#b8a3ff" opacity=".6"/>
      <path d="M134 146 l4 8 9 1 -6.5 6 1.5 9 -8 -4.5 -8 4.5 1.5 -9 -6.5 -6 9 -1z" fill="#ffc800"/>
      ${eyes([78, 122], 120, 16, e, e === 'happy' || e === 'wink' ? 'firm' : null)}
      ${mouth(96, 148, 11, e)}`;
    }
  };

  window.MASCOTS = {
    dawi: { name: 'Dawi', who: 'celengan yang suka nyemangatin' },
    koko: { name: 'Koko', who: 'koin yang nggak bisa diam' },
    dompi: { name: 'Dompi', who: 'dompet teliti berkacamata' },
    gembok: { name: 'Gembok', who: 'satpam keamanan digital' }
  };
  /* Images cropped from the user's character sheets (assets/mascots/<Name>.png) into <name>-<expr>.webp,
     expr = happy|think|cheer|oops|wink|body. Set USE_IMAGES = false to fall back to the SVG drafts. */
  const USE_IMAGES = true;
  window.mascot = (name, expr = 'happy', size = 120, cls = '') => USE_IMAGES
    ? `<img class="mascot ${cls}" src="assets/mascots/${name}-${expr}.webp" width="${size}" height="${size}" alt="${window.MASCOTS[name].name}" decoding="async">`
    : `<svg class="mascot ${cls}" viewBox="0 0 200 200" width="${size}" height="${size}" role="img" aria-label="${window.MASCOTS[name].name}"><g>${C[name](expr)}</g></svg>`;
})();
