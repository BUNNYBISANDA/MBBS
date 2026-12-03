// Ported verbatim from the old app: schematic figures keyed by notes.figure. Dark X-ray style SVG strings.
const XR_BG = `<rect width="360" height="420" fill="#0a0c0f"/>`;
const XR_LBL = 'fill="#dfe7ec" font-family="Atkinson Hyperlegible, Segoe UI, sans-serif" font-size="12.5"';
const XR_LINE = 'stroke="#dfe7ec" stroke-width="1.2" fill="none"';
function chest(p: string): string {
  let s=`<defs><radialGradient id="${p}-body" cx=".5" cy=".42" r=".72"><stop offset="0" stop-color="#2c3239"/><stop offset="1" stop-color="#0a0c0f"/></radialGradient>
  <linearGradient id="${p}-ba" x1="0" x2="1"><stop offset="0" stop-color="#9aa3ab"/><stop offset=".45" stop-color="#f5f8fa"/><stop offset="1" stop-color="#aab3ba"/></linearGradient>
  <filter id="${p}-soft"><feGaussianBlur stdDeviation="1.3"/></filter></defs>
  <rect x="18" y="8" width="324" height="404" rx="46" fill="url(#${p}-body)"/>`;
  s+=`<g opacity=".55">`;
  for(let y=14;y<400;y+=33) s+=`<rect x="163" y="${y}" width="34" height="26" rx="6" fill="#3b4249"/>`;
  s+=`</g><g opacity=".45" stroke="#3f474e" stroke-width="7" fill="none" stroke-linecap="round">`;
  for(const y of [55,105,155,205,255]) s+=`<path d="M170 ${y} C120 ${y-6} 66 ${y+14} 40 ${y+58}"/><path d="M190 ${y} C240 ${y-6} 294 ${y+14} 320 ${y+58}"/>`;
  return s+`</g>`;
}
export const FIGS: Record<string, string> = {
"achalasia-barium": `<svg viewBox="0 0 360 420" role="img" aria-label="Schematic barium swallow in achalasia">${XR_BG}${chest("ac")}
  <defs><clipPath id="ac-clip"><path d="M160 15 L184 15 C186 50 192 72 214 100 C238 130 246 190 238 240 C230 285 202 306 188 322 L179 338 L175 338 C168 318 150 300 132 268 C114 236 112 170 126 128 C138 92 156 60 160 15 Z"/></clipPath></defs>
  <ellipse cx="218" cy="378" rx="62" ry="27" fill="#7d878f" opacity=".55" filter="url(#ac-soft)"/>
  <path d="M177 338 L178 356" stroke="#e9eef1" stroke-width="2.5" filter="url(#ac-soft)"/>
  <g clip-path="url(#ac-clip)" filter="url(#ac-soft)">
    <rect x="100" y="0" width="160" height="136" fill="#4d545b"/>
    <circle cx="150" cy="112" r="6" fill="#68717a"/><circle cx="196" cy="104" r="8" fill="#68717a"/><circle cx="172" cy="122" r="5" fill="#68717a"/>
    <rect x="100" y="136" width="160" height="210" fill="url(#ac-ba)"/>
    <line x1="100" y1="136" x2="260" y2="136" stroke="#ffffff" stroke-width="2"/>
  </g>
  <g ${XR_LINE}><path d="M28 132 H120"/><path d="M300 196 H244"/><path d="M226 330 H186"/><path d="M262 396 L246 386"/></g>
  <g ${XR_LBL}>
    <text x="28" y="124">Air–fluid level</text>
    <text x="250" y="178">Dilated</text><text x="250" y="192">oesophagus</text>
    <text x="230" y="320" font-weight="700">“Bird’s beak”</text><text x="230" y="334">at the LOS</text>
    <text x="266" y="408">Stomach</text>
  </g>
  <text x="18" y="24" fill="#8c9aa3" font-family="JetBrains Mono, monospace" font-size="10.5">AP · BARIUM SWALLOW</text>
</svg>`,
"crest-barium": `<svg viewBox="0 0 360 420" role="img" aria-label="Schematic barium swallow in scleroderma">${XR_BG}${chest("sc")}
  <defs><linearGradient id="sc-ba2" x1="0" x2="1"><stop offset="0" stop-color="#8f99a1"/><stop offset=".5" stop-color="#dfe5e9"/><stop offset="1" stop-color="#98a2aa"/></linearGradient></defs>
  <g filter="url(#sc-soft)">
    <path d="M157 15 L184 15 C192 60 206 100 208 160 C210 220 206 270 205 300 C204 320 214 334 236 346 L146 346 C150 330 149 318 147 300 C143 270 140 220 142 160 C144 100 150 60 157 15 Z" fill="url(#sc-ba2)"/>
    <ellipse cx="200" cy="372" rx="78" ry="34" fill="url(#sc-ba)"/>
  </g>
  <g stroke="#ffb547" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M176 352 V262"/><path d="M168 272 L176 260 L184 272"/>
    <path d="M196 352 V292"/><path d="M188 302 L196 290 L204 302"/>
  </g>
  <g ${XR_LINE}><path d="M300 150 H212"/><path d="M28 340 H150"/><path d="M300 404 L262 390"/></g>
  <g ${XR_LBL}>
    <text x="250" y="118">Dilated, atonic</text><text x="250" y="132">oesophagus</text><text x="250" y="146" fill="#9fb0ba">no peristalsis</text>
    <text x="28" y="318" font-weight="700">Wide-open LOS</text><text x="28" y="332">(no beak)</text>
    <text x="214" y="262" fill="#ffb547" font-weight="700">Free reflux</text>
    <text x="300" y="416" text-anchor="end">Stomach</text>
  </g>
  <text x="18" y="24" fill="#8c9aa3" font-family="JetBrains Mono, monospace" font-size="10.5">AP · BARIUM SWALLOW</text>
</svg>`,
"pv-web": `<svg viewBox="0 0 360 420" role="img" aria-label="Schematic lateral barium swallow showing a post-cricoid web">${XR_BG}
  <defs><linearGradient id="pv-ba" x1="0" x2="1"><stop offset="0" stop-color="#a7b0b7"/><stop offset=".5" stop-color="#f5f8fa"/><stop offset="1" stop-color="#a7b0b7"/></linearGradient>
  <linearGradient id="pv-neck" x1="0" x2="1"><stop offset="0" stop-color="#262c33"/><stop offset="1" stop-color="#1a1f24"/></linearGradient>
  <filter id="pv-soft"><feGaussianBlur stdDeviation="1.1"/></filter></defs>
  <path d="M40 0 H300 C298 120 300 300 310 420 H30 C44 300 46 140 40 0 Z" fill="url(#pv-neck)"/>
  <g opacity=".75">${[28,76,124,172,220,268,316,364].map(y=>`<rect x="226" y="${y}" width="56" height="38" rx="9" fill="#3d454c"/><rect x="282" y="${y+8}" width="14" height="22" rx="5" fill="#333a41"/>`).join("")}</g>
  <path d="M70 40 C92 70 96 120 92 160 L90 420 H120 L122 160 C126 120 118 70 104 40 Z" fill="#050607" opacity=".85"/>
  <g filter="url(#pv-soft)">
    <path d="M150 18 L190 18 L193 410 L148 410 L149 186 L178 180 L178 175 L150 170 Z" fill="url(#pv-ba)"/>
  </g>
  <g ${XR_LINE}><path d="M30 214 L162 179"/><path d="M314 92 L282 100"/><path d="M28 120 L96 140"/><path d="M300 300 L194 300"/></g>
  <g ${XR_LBL}>
    <text x="30" y="232" font-weight="700">Post-cricoid web</text><text x="30" y="246">thin shelf from the</text><text x="30" y="260">anterior wall</text>
    <text x="316" y="80" text-anchor="end">Cervical</text><text x="316" y="94" text-anchor="end" dy="0">vertebrae</text>
    <text x="28" y="114">Airway</text>
    <text x="304" y="296">Barium</text><text x="304" y="310">column</text>
  </g>
  <g fill="#8c9aa3" font-family="JetBrains Mono, monospace" font-size="10.5">
    <text x="18" y="24">LATERAL · BARIUM SWALLOW</text>
    <text x="18" y="410">ANT</text><text x="342" y="410" text-anchor="end">POST</text>
  </g>
</svg>`,
"lump-exam": `<svg viewBox="0 0 360 420" role="img" aria-label="Diagram of cross fluctuation and transillumination technique">
  <defs><linearGradient id="le-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#15323a"/><stop offset="1" stop-color="#0a1b20"/></linearGradient>
  <radialGradient id="le-skin" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#e7b98c"/><stop offset="1" stop-color="#c99968"/></radialGradient>
  <radialGradient id="le-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6c9" stop-opacity=".95"/><stop offset="1" stop-color="#fff6c9" stop-opacity="0"/></radialGradient></defs>
  <rect width="360" height="420" fill="url(#le-bg)"/>
  <text x="18" y="30" fill="#bcd4d6" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1">1 · CROSS FLUCTUATION</text>
  <ellipse cx="180" cy="128" rx="92" ry="58" fill="url(#le-skin)"/>
  <ellipse cx="180" cy="128" rx="92" ry="58" fill="none" stroke="#8a6a44" stroke-width="1.5" stroke-dasharray="3 4" opacity=".6"/>
  <g stroke="#f4ede1" stroke-width="7" stroke-linecap="round" fill="none">
    <path d="M100 118 C88 96 92 78 112 70"/><path d="M112 70 C120 66 128 68 130 78"/>
    <path d="M260 138 C274 118 272 98 252 92"/><path d="M252 92 C244 90 236 94 236 104"/>
  </g>
  <circle cx="117" cy="104" r="7" fill="#f4ede1"/><circle cx="243" cy="112" r="7" fill="#f4ede1"/>
  <g font-family="Atkinson Hyperlegible, Segoe UI, sans-serif" font-size="12.5" fill="#dfe7ec">
    <text x="60" y="66">Fixing fingers</text><text x="60" y="80">(feel for movement)</text>
    <text x="230" y="60" text-anchor="start">Pressing finger</text>
    <path d="M186 178 V206" stroke="#7ec8c2" stroke-width="1.6" fill="none"/><path d="M182 196 L186 208 L190 196" stroke="#7ec8c2" stroke-width="1.6" fill="none"/>
    <text x="150" y="226">Repeat at 90°</text><text x="150" y="240">= cross fluctuation</text>
  </g>
  <line x1="18" y1="264" x2="342" y2="264" stroke="#2a4a50" stroke-width="1"/>
  <text x="18" y="292" fill="#bcd4d6" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1">2 · TRANSILLUMINATION</text>
  <ellipse cx="150" cy="356" rx="70" ry="46" fill="url(#le-skin)"/>
  <circle cx="150" cy="356" r="52" fill="url(#le-glow)"/>
  <ellipse cx="150" cy="356" rx="70" ry="46" fill="none" stroke="#8a6a44" stroke-width="1.5" stroke-dasharray="3 4" opacity=".5"/>
  <g>
    <rect x="252" y="330" width="56" height="20" rx="6" fill="#dfe7ec"/>
    <path d="M252 340 L222 340" stroke="#fff6c9" stroke-width="10" stroke-linecap="round" opacity=".85"/>
    <path d="M248 330 L212 312 M248 350 L212 368" stroke="#fff6c9" stroke-width="2" opacity=".6"/>
  </g>
  <g font-family="Atkinson Hyperlegible, Segoe UI, sans-serif" font-size="12.5" fill="#dfe7ec">
    <text x="18" y="312">Dark room + torch behind the lump</text>
    <text x="150" y="412" text-anchor="middle">Glows red = clear fluid (cyst)</text>
  </g>
</svg>`,
"ulcer-cross-section": `<svg viewBox="0 0 360 420" role="img" aria-label="Schematic cross-section of an ulcer labelling margin, edge, floor and base">
  <defs><linearGradient id="uc-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#15323a"/><stop offset="1" stop-color="#0a1b20"/></linearGradient>
  <linearGradient id="uc-skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e7b98c"/><stop offset="1" stop-color="#c99968"/></linearGradient>
  <linearGradient id="uc-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c0453f"/><stop offset="1" stop-color="#7d2a26"/></linearGradient></defs>
  <rect width="360" height="420" fill="url(#uc-bg)"/>
  <text x="18" y="30" fill="#bcd4d6" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1">CROSS-SECTION OF AN ULCER</text>
  <path d="M30 150 C70 150 86 118 130 116 C150 115 156 150 180 182 C204 150 210 115 230 116 C274 118 290 150 330 150 L330 260 L30 260 Z" fill="url(#uc-skin)"/>
  <path d="M130 116 C150 115 156 150 180 182 C204 150 210 115 230 116 C224 142 206 176 180 198 C154 176 136 142 130 116 Z" fill="url(#uc-floor)"/>
  <path d="M180 182 L180 232" stroke="#4a1512" stroke-width="10" stroke-linecap="round" opacity=".55"/>
  <ellipse cx="180" cy="236" rx="22" ry="8" fill="#3a100e" opacity=".55"/>
  <g stroke="#dfe7ec" stroke-width="1.4" fill="none" opacity=".85">
    <path d="M130 116 L86 90"/>
    <path d="M230 116 L274 90"/>
    <path d="M155 150 L104 140"/>
    <path d="M205 150 L256 140"/>
    <path d="M180 200 L180 236"/>
    <path d="M330 150 L300 150"/>
  </g>
  <g font-family="Atkinson Hyperlegible, Segoe UI, sans-serif" font-size="13" fill="#fff">
    <text x="20" y="84" font-weight="700">Margin</text><text x="20" y="100" fill="#bcd4d6" font-size="11">normal → affected tissue</text>
    <text x="214" y="84" font-weight="700">Margin</text>
    <text x="20" y="134" font-weight="700">Edge</text><text x="20" y="150" fill="#bcd4d6" font-size="11">margin → floor</text>
    <text x="268" y="134" font-weight="700">Edge</text>
    <text x="184" y="192" font-weight="700">Floor</text><text x="184" y="208" fill="#bcd4d6" font-size="11">exposed bottom</text>
    <text x="184" y="256" font-weight="700">Base</text><text x="60" y="256" fill="#bcd4d6" font-size="11">tissue the ulcer rests on</text>
  </g>
  <line x1="18" y1="286" x2="342" y2="286" stroke="#2a4a50" stroke-width="1"/>
  <g font-family="Atkinson Hyperlegible, Segoe UI, sans-serif" font-size="12.5" fill="#dfe7ec">
    <text x="18" y="312" font-weight="700" fill="#bcd4d6">Edge shapes → likely cause</text>
    <text x="18" y="336">Sloping → Venous</text><text x="190" y="336" font-size="11">Punched → Ischaemic / Neuro</text>
    <text x="18" y="358">Undermined → Tuberculous</text><text x="190" y="358">Rolled-out → Basal cell CA</text>
    <text x="18" y="380">Everted → Squamous cell CA</text>
  </g>
</svg>`,
"linear-fixator-schematic": `<svg viewBox="0 0 360 420" role="img" aria-label="Schematic of a linear (monolateral) external fixator on a fractured long bone">
  <defs><linearGradient id="lf-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#15323a"/><stop offset="1" stop-color="#0a1b20"/></linearGradient>
  <linearGradient id="lf-bone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eee3cf"/><stop offset="1" stop-color="#cdbd9e"/></linearGradient>
  <linearGradient id="lf-rod" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9c2c8"/><stop offset="1" stop-color="#7c868c"/></linearGradient></defs>
  <rect width="360" height="420" fill="url(#lf-bg)"/>
  <text x="18" y="30" fill="#bcd4d6" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1">LINEAR (MONOLATERAL) FIXATOR</text>
  <rect x="150" y="60" width="30" height="130" rx="10" fill="url(#lf-bone)"/>
  <rect x="150" y="210" width="30" height="130" rx="10" fill="url(#lf-bone)"/>
  <path d="M150 190 L180 190 L172 200 L180 210 L150 210 L158 200 Z" fill="#7d2a26" opacity=".7"/>
  <rect x="250" y="70" width="14" height="300" rx="7" fill="url(#lf-rod)"/>
  <g stroke="#b9c2c8" stroke-width="8" stroke-linecap="round">
    <line x1="165" y1="95" x2="257" y2="95"/>
    <line x1="165" y1="135" x2="257" y2="135"/>
    <line x1="165" y1="265" x2="257" y2="265"/>
    <line x1="165" y1="305" x2="257" y2="305"/>
  </g>
  <g fill="#e7b98c" stroke="#8a6a44" stroke-width="1">
    <rect x="245" y="88" width="24" height="14" rx="3"/>
    <rect x="245" y="128" width="24" height="14" rx="3"/>
    <rect x="245" y="258" width="24" height="14" rx="3"/>
    <rect x="245" y="298" width="24" height="14" rx="3"/>
  </g>
  <g font-family="Atkinson Hyperlegible, Segoe UI, sans-serif" font-size="12.5" fill="#dfe7ec">
    <text x="18" y="100">Pins</text><text x="18" y="114" fill="#bcd4d6" font-size="11">through bone, one plane</text>
    <text x="18" y="200" font-weight="700" fill="#fff">Fracture site</text>
    <text x="275" y="220" transform="rotate(90 275 220)" text-anchor="middle">External rod</text>
    <text x="18" y="340">Clamps</text><text x="18" y="354" fill="#bcd4d6" font-size="11">connect pins to rod</text>
  </g>
</svg>`
};
