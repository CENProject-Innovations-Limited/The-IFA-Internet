/* ─────────────────────────────────────────────────────────────
   OrisaLang · The 17 Orisa Characters (Orisachar) · 0 + 16
   Orisa Meta-Characters: small forms of the 17 Ẹẹ́rìndínlógún casts.
   They are the meta-arguments (Orisa Arguments) of the Dual IfaBracket,
   as the 16 Ifa Meta-Characters (Ifachar) are the Ifa Arguments of the IfaBracket.
   Ifa-Orisa Bracket Notation: IfaBin and OrisaHex prefixes.
   Exposes window.OrisaCharactersLab for App.jsx.
───────────────────────────────────────────────────────────── */
(function () {
  const { useState, useEffect, useRef, useMemo } = React;

  // ── The 17 Odù Òrìṣà (OrisaBase 0–16)
  const ORISA = [
    ['Òpìrá', 'OPIRA'], ['Ọ̀kànràn', 'OKANRAN'], ['Èjìòkò', 'EJIOKO'], ['Ògúndá', 'OGUNDA'], ['Ìròsùn', 'IROSUN'],
    ['Ọ̀ṣẹ́', 'OSE'], ['Ọ̀bàrà', 'OBARA'], ['Òdí', 'ODI'], ['Ogbè', 'OGBE'], ['Ọ̀sá', 'OSA'], ['Òfún', 'OFUN'],
    ['Ọ̀wọ̀nrín', 'OWONRIN'], ['Èjìlá Ṣẹ̀bọ̀ra', 'EJILASEBORA'], ['Ẹ̀tàlá', 'ETALA'], ['Ẹ̀rìnlá', 'ERINLA'],
    ['Márùnlá', 'MARUNLA'], ['Mẹ́rìndínlógún', 'MERINDINLOGUN'],
  ];
  // ── The 16 principal Odù Ifá in order of seniority (IfaBase 0–15). 1 = single mark, 2 = double mark, top → bottom
  const IFA = [
    ['Ogbè', [1, 1, 1, 1]], ['Ọ̀yẹ̀kú', [2, 2, 2, 2]], ['Ìwòrì', [2, 1, 1, 2]], ['Òdí', [1, 2, 2, 1]],
    ['Ìrosùn', [1, 1, 2, 2]], ['Ọ̀wọ́nrín', [2, 2, 1, 1]], ['Ọ̀bàrà', [1, 2, 2, 2]], ['Ọ̀kànràn', [2, 2, 2, 1]],
    ['Ògúndá', [1, 1, 1, 2]], ['Ọ̀sá', [2, 1, 1, 1]], ['Ìká', [2, 1, 2, 2]], ['Òtúúrúpọ̀n', [2, 2, 1, 2]],
    ['Òtúrá', [1, 2, 1, 1]], ['Ìrẹtẹ̀', [1, 1, 2, 1]], ['Ọ̀ṣẹ́', [1, 2, 1, 2]], ['Òfún', [2, 1, 2, 1]],
  ];
  const HEX = '0123456789ABCDEF';

  // ── Text form: two Unicode Braille-pattern characters (16 dots = 16 cowries).
  // Open cowries fill from the top-right, right to left, row by row (as on the Orisa Computing page).
  function braille(n) {
    const bit = { '0,0': 1, '1,0': 2, '2,0': 4, '3,0': 0x40, '0,1': 8, '1,1': 0x10, '2,1': 0x20, '3,1': 0x80 };
    let L = 0, R = 0;
    for (let i = 0; i < n; i++) {
      const r = Math.floor(i / 4), c = 3 - (i % 4);
      if (c < 2) L |= bit[r + ',' + c]; else R |= bit[r + ',' + (c - 2)];
    }
    return String.fromCharCode(0x2800 + L) + String.fromCharCode(0x2800 + R);
  }

  // ── Orisachar glyph: 4 × 4, open = solid dot, closed = faint ring
  function Orisachar({ n, h = 48, title }) {
    const cells = [];
    for (let i = 0; i < 16; i++) {
      const r = Math.floor(i / 4), c = 3 - (i % 4), cx = 9 + c * 15.3, cy = 9 + r * 15.3;
      cells.push(i < n
        ? <circle key={i} cx={cx} cy={cy} r="6.2" />
        : <circle key={i} cx={cx} cy={cy} r="5" fill="none" stroke="currentColor" strokeWidth="1.6" opacity=".32" />);
    }
    return <svg className="oc-orisachar" viewBox="0 0 64 64" height={h} width={h} role="img" aria-label={title || ORISA[n][0] + ': ' + n + ' of 16 cowries open'}>{cells}</svg>;
  }
  // ── Ifachar glyph (as on the 16 Characters tab): single mark = one dot, double mark = two dots
  const ROWS = [16, 46, 76, 106];
  function Ifachar({ marks, h = 48, title }) {
    return (
      <svg className="oc-ifachar" viewBox="0 0 60 122" height={h} width={h * 60 / 122} role="img" aria-label={title || ''}>
        {marks.map((x, r) => x === 1
          ? <circle key={r} cx="30" cy={ROWS[r]} r="7.6" />
          : <g key={r}><circle cx="17" cy={ROWS[r]} r="7.6" /><circle cx="43" cy={ROWS[r]} r="7.6" /></g>)}
      </svg>
    );
  }
  // ── Cowrie (for the large view)
  function Cowrie({ open }) {
    return open
      ? <svg viewBox="0 0 40 54" aria-hidden="true"><ellipse cx="20" cy="27" rx="18" ry="25" fill="#f4e8cf" stroke="#bfa47a" strokeWidth="1.6" /><path d="M20 6 C14 17 14 37 20 48 C26 37 26 17 20 6Z" fill="#3b2a19" />{[12, 17, 22, 27, 32, 37, 42].map(y => <path key={y} d={`M15.5 ${y}h3M21.5 ${y}h3`} stroke="#f4e8cf" strokeWidth="1.6" strokeLinecap="round" />)}</svg>
      : <svg viewBox="0 0 40 54" aria-hidden="true"><ellipse cx="20" cy="27" rx="18" ry="25" fill="#ecdcbc" stroke="#bfa47a" strokeWidth="1.6" /><ellipse cx="20" cy="25" rx="11" ry="16" fill="#dcc79c" opacity=".75" /><ellipse cx="16" cy="18" rx="4" ry="6" fill="#fff" opacity=".35" /></svg>;
  }

  // ── IfaBrackets (Squaket) and the Dual IfaBracket, as drawn on the IfaDiagram page
  const SQUA = 'M 96,8 L 52,8 C 0,108 0,244 52,344 L 96,344';
  const KET = 'M 6,8 L 50,8 C 102,108 102,244 50,344 L 6,344';
  function Bracket({ path }) {
    const vb = path === SQUA ? '-14 0 124 352' : '-6 0 120 352';
    return <svg className="oc-br" viewBox={vb} aria-hidden="true"><path d={path} fill="none" stroke="currentColor" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  }
  // kind 'ifa' → ( … ) with flat ends inward [Squaket];  kind 'orisa' → the Dual: ) … (
  function Bracketed({ kind, children, size }) {
    const L = kind === 'ifa' ? SQUA : KET, R = kind === 'ifa' ? KET : SQUA;
    return <span className={'oc-bw oc-bw--' + kind + (size ? ' oc-bw--' + size : '')}><Bracket path={L} /><span className="oc-bw__in">{children}</span><Bracket path={R} /></span>;
  }
  // IfaBase b (0–255): b < 16 → one Ifachar; b ≥ 16 → two Ifachars, right leg = b mod 16, left leg = b ÷ 16
  function ifaBaseOdu(b) {
    if (b < 16) return { name: IFA[b][0], legs: [b] };
    const r = b % 16, l = Math.floor(b / 16);
    return { name: r === l ? IFA[r][0] + ' Méjì' : IFA[r][0] + ' ' + IFA[l][0], legs: [l, r] };
  }
  function IfaPrefix({ b, size }) {
    const o = ifaBaseOdu(b);
    return <Bracketed kind="ifa" size={size}><span className="oc-legs">{o.legs.map((k, i) => <Ifachar key={i} marks={IFA[k][1]} h={size === 'sm' ? 24 : 40} />)}</span></Bracketed>;
  }
  function OrisaPrefix({ b, size }) {
    return <Bracketed kind="orisa" size={size}><Orisachar n={b} h={size === 'sm' ? 20 : 34} /></Bracketed>;
  }

  const store = {
    get(k, d) { try { const v = localStorage.getItem('orisalang.chars.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('orisalang.chars.' + k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } },
  };
  function copy(t) { try { navigator.clipboard && navigator.clipboard.writeText(t); } catch (e) { /* ignore */ } }
  function go(id) { const el = document.getElementById('oc-' + id); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }

  // ── 01 · The 17 Orisa Characters
  function AllSeventeen({ dir, sel, onSel }) {
    const s = sel, b = braille(s);
    return (
      <section className="ilc-sec" id="oc-all">
        <div className="ilc-sec__head">
          <span className="ilc-kicker">01 · The Orisa Characters</span>
          <h2>The 17 Orisa Meta-Characters (0 + 16)</h2>
          <p>Each Orisachar is a small form of one Ẹẹ́rìndínlógún cast: an open cowrie becomes a dot, a closed cowrie an empty place. Open cowries fill from the top-right, right to left, row by row. Tap a character.</p>
        </div>
        <div className="oc-grid" dir={dir}>
          {ORISA.map((o, n) => (
            <button key={n} dir="ltr" className={'oc-tile' + (n === s ? ' is-on' : '') + (n === 0 ? ' oc-tile--head' : '')} onClick={() => onSel(n)} aria-pressed={n === s}>
              <span className="oc-tile__n">{n}</span>
              <Orisachar n={n} h={46} />
              <span className="oc-tile__name">{o[0]}</span>
            </button>
          ))}
        </div>
        <div className="oc-detail" dir="ltr">
          <div className="oc-detail__cowries" dir="rtl">{Array.from({ length: 16 }, (_, i) => <Cowrie key={i} open={i < s} />)}</div>
          <div className="oc-detail__main">
            <div className="oc-detail__top"><span className="oc-detail__num">{s}</span><h3>{ORISA[s][0]}</h3></div>
            <div className="oc-detail__chars">
              <figure><Orisachar n={s} h={84} /><figcaption>Orisachar</figcaption></figure>
              <figure><Bracketed kind="orisa" size="lg"><Orisachar n={s} h={52} /></Bracketed><figcaption>Orisa Argument · in the Dual IfaBracket</figcaption></figure>
            </div>
            <dl className="oc-kv">
              <dt>Open cowries</dt><dd>{s} of 16</dd>
              <dt>OrisaHex digit</dt><dd>{s < 16 ? HEX[s] : '10'}</dd>
              <dt>Text form</dt><dd><span className="oc-mono oc-big">{')]' + b + '[('}</span> <button className="oc-copy" onClick={() => copy(')]' + b + '[(')}>Copy</button></dd>
              <dt>Code points</dt><dd className="oc-mono">U+{b.charCodeAt(0).toString(16).toUpperCase()} U+{b.charCodeAt(1).toString(16).toUpperCase()}</dd>
              <dt>Identifiers</dt><dd className="oc-mono">ORISA_{ORISA[s][1]} · om{String(s).padStart(2, '0')}</dd>
            </dl>
          </div>
        </div>
      </section>
    );
  }

  // ── 02 · Ifachar and Orisachar: arguments of the IfaBracket and its Dual
  function Arguments({ dir }) {
    const [ifa, setIfa] = useState(0), [ori, setOri] = useState(8);
    return (
      <section className="ilc-sec ilc-sec--alt" id="oc-args">
        <div className="ilc-sec__head">
          <span className="ilc-kicker">02 · Meta-arguments</span>
          <h2>Ifachar and Orisachar</h2>
          <p>The 16 Ifa Meta-Characters (Ifachar) are the meta-arguments, or Ifa Arguments, of the IfaBracket (Squaket). The 17 Orisa Meta-Characters (Orisachar) are the meta-arguments, or Orisa Arguments, of its Dual, the Dual IfaBracket (OrisaBracket).</p>
        </div>
        <div className="oc-args" dir={dir}>
          <div className="oc-arg oc-arg--ifa" dir="ltr">
            <span className="oc-arg__label">IfaBracket · Ifa Argument</span>
            <Bracketed kind="ifa" size="xl"><Ifachar marks={IFA[ifa][1]} h={96} /></Bracketed>
            <b>{IFA[ifa][0]}</b>
            <div className="oc-pick oc-pick--16" dir={dir}>{IFA.map((o, i) => <button key={i} dir="ltr" className={i === ifa ? 'is-on' : ''} onClick={() => setIfa(i)} title={o[0]}><Ifachar marks={o[1]} h={30} /></button>)}</div>
            <p>Ifachar · the 16 Characters of IfaLang · IfaLang</p>
          </div>
          <div className="oc-arg oc-arg--orisa" dir="ltr">
            <span className="oc-arg__label">Dual IfaBracket · Orisa Argument</span>
            <Bracketed kind="orisa" size="xl"><Orisachar n={ori} h={80} /></Bracketed>
            <b>{ORISA[ori][0]} ({ori})</b>
            <div className="oc-pick oc-pick--17" dir={dir}>{ORISA.map((o, n) => <button key={n} dir="ltr" className={n === ori ? 'is-on' : ''} onClick={() => setOri(n)} title={o[0]}><Orisachar n={n} h={26} /></button>)}</div>
            <p>Orisachar · the 17 Orisa Characters · OrisaLang</p>
          </div>
        </div>
      </section>
    );
  }

  // ── 03 · IfaBin and OrisaHex
  function toBase(v, b) { // v: BigInt ≥ 0, b: 2..256 → array of digit values, most significant first
    if (v === BigInt(0)) return [0];
    const B = BigInt(b), out = [];
    while (v > BigInt(0)) { out.unshift(Number(v % B)); v = v / B; }
    return out;
  }
  const D36 = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const digitsText = (ds, b) => b <= 36 ? ds.map(d => D36[d]).join('') : ds.join('·');
  function parseN(s) { const t = String(s).replace(/[\s,_]/g, ''); return /^\d{1,60}$/.test(t) ? BigInt(t) : null; }

  function BinHex() {
    const [raw, setRaw] = useState(() => store.get('num', '2026'));
    useEffect(() => store.set('num', raw), [raw]);
    const v = parseN(raw);
    const bin = v == null ? null : toBase(v, 2), hex = v == null ? null : toBase(v, 16);
    return (
      <section className="ilc-sec" id="oc-binhex">
        <div className="ilc-sec__head">
          <span className="ilc-kicker">03 · IfaBin and OrisaHex</span>
          <h2>IfaBin and OrisaHex</h2>
          <p>In ordinary binary and hexadecimal, <code>0b</code> and <code>0x</code> mark the base. In IfaLang and OrisaLang they are replaced by a bracket put at the front of the code: the <b>IfaBracket enclosing the Ifachar for 2</b> (Ìwòrì, IfaBase 2) for IfaBinary (IfaBin), and the <b>Dual IfaBracket (OrisaBracket) enclosing the Orisachar for 16</b> (Mẹ́rìndínlógún, OrisaBase 16) for OrisaHexadecimal (OrisaHex). The code is then expressed in IfaLang or OrisaLang.</p>
        </div>
        <div className="oc-conv">
          <label className="oc-conv__label" htmlFor="oc-num">Whole number</label>
          <input id="oc-num" className="oc-input" inputMode="numeric" value={raw} onChange={e => setRaw(e.target.value)} />
          <div className="oc-conv__ex">{['2', '16', '255', '2026', '65535'].map(x => <button key={x} onClick={() => setRaw(x)}>{x}</button>)}</div>
          {v == null ? <p className="oc-err">Type a whole number, such as 2026.</p> : (
            <div className="oc-rows">
              <div className="oc-row"><span>Binary</span><code className="oc-mono">0b{digitsText(bin, 2)}</code></div>
              <div className="oc-row oc-row--ifa"><span>IfaBin · IfaLang</span><span className="oc-code"><IfaPrefix b={2} /><code className="oc-mono">{digitsText(bin, 2)}</code></span></div>
              <div className="oc-row"><span>IfaBin as O / I</span><code className="oc-mono">{bin.map(d => (d ? 'I' : 'O')).join('')}</code></div>
              <div className="oc-row"><span>Hexadecimal</span><code className="oc-mono">0x{digitsText(hex, 16)}</code></div>
              <div className="oc-row oc-row--orisa"><span>OrisaHex · OrisaLang</span><span className="oc-code"><OrisaPrefix b={16} /><code className="oc-mono">{digitsText(hex, 16)}</code></span></div>
              <div className="oc-row"><span>OrisaHex in Orisachars</span><span className="oc-code" dir="rtl"><OrisaPrefix b={16} size="sm" /><span className="oc-digits">{hex.map((d, i) => <Orisachar key={i} n={d} h={26} />)}</span></span></div>
              <div className="oc-row"><span>Plain text</span><code className="oc-mono">{')]' + braille(16) + '[(' + digitsText(hex, 16)}</code></div>
            </div>
          )}
        </div>
      </section>
    );
  }

  // ── 04 · The Ifa-Orisa Bracket Notation for any base
  function AnyBase() {
    const [raw, setRaw] = useState('2026');
    const [ib, setIb] = useState(8), [ob, setOb] = useState(10);
    const v = parseN(raw);
    const o = ifaBaseOdu(ib);
    return (
      <section className="ilc-sec ilc-sec--alt" id="oc-notation">
        <div className="ilc-sec__head">
          <span className="ilc-kicker">04 · Ifa-Orisa Bracket Notation</span>
          <h2>Any Ifa or Orisa Base</h2>
          <p>The same notation works for every base. A number in <b>IfaBase b</b> starts with the IfaBracket enclosing the Odù Ifá of IfaBase b. A number in <b>OrisaBase b</b> starts with the Dual IfaBracket enclosing the Orisachar for b. From IfaBase 16 upward, the IfaBracket holds two Ifachars: the right leg is b mod 16 and the left leg is b ÷ 16.</p>
        </div>
        <div className="oc-conv">
          <label className="oc-conv__label" htmlFor="oc-num2">Whole number</label>
          <input id="oc-num2" className="oc-input" inputMode="numeric" value={raw} onChange={e => setRaw(e.target.value)} />
          <div className="oc-anybase">
            <div className="oc-base oc-base--ifa">
              <label>IfaBase <input type="number" min="2" max="255" value={ib} onChange={e => setIb(Math.max(2, Math.min(255, +e.target.value || 2)))} /></label>
              <input type="range" min="2" max="255" value={ib} onChange={e => setIb(+e.target.value)} aria-label="IfaBase" />
              <div className="oc-base__name">{o.name}</div>
              {v != null && <div className="oc-code oc-code--big"><IfaPrefix b={ib} /><code className="oc-mono">{digitsText(toBase(v, ib), ib)}</code></div>}
            </div>
            <div className="oc-base oc-base--orisa">
              <label>OrisaBase <input type="number" min="2" max="16" value={ob} onChange={e => setOb(Math.max(2, Math.min(16, +e.target.value || 2)))} /></label>
              <input type="range" min="2" max="16" value={ob} onChange={e => setOb(+e.target.value)} aria-label="OrisaBase" />
              <div className="oc-base__name">{ORISA[ob][0]}</div>
              {v != null && <div className="oc-code oc-code--big"><OrisaPrefix b={ob} /><code className="oc-mono">{digitsText(toBase(v, ob), ob)}</code></div>}
            </div>
          </div>
          {v == null && <p className="oc-err">Type a whole number, such as 2026.</p>}
        </div>
      </section>
    );
  }

  // ── 05 · Text form for programming
  function TextForm() {
    const list = ORISA.map((o, n) => `  ${String(n).padStart(2)}: ")]${braille(n)}[(",  // ${o[0]}`).join('\n');
    const code = `// Orisa Meta-Characters: text form in Dual IfaBrackets, typed )] … [(\nconst ORISA_CHARS = {\n${list}\n};\n\n// decode a text form back to its count of open cowries (brackets are ignored)\nfunction orisaValue(s) {\n  let n = 0;\n  for (const ch of s) if (ch >= "\\u2800" && ch <= "\\u28FF")\n    n += (ch.codePointAt(0) - 0x2800).toString(2).split("1").length - 1;\n  return n;   // orisaValue(")]${braille(12)}[(") === 12\n}`;
    return (
      <section className="ilc-sec" id="oc-text">
        <div className="ilc-sec__head">
          <span className="ilc-kicker">05 · Text form</span>
          <h2>Orisachars in plain text and code</h2>
          <p>Each Orisachar also has a text form of two Unicode Braille-pattern characters: 2 × 4 + 2 × 4 = 16 dots, one per cowrie. IfaBrackets have no Unicode character, so in plain text the Dual IfaBracket is typed <code>)]</code> … <code>[(</code> and the IfaBracket <code>[(</code> … <code>)]</code>.</p>
        </div>
        <div className="oc-textrow" dir="rtl">{ORISA.map((o, n) => <button key={n} dir="ltr" title={'Copy ' + o[0]} onClick={() => copy(')]' + braille(n) + '[(')}><span className="oc-mono">{')]' + braille(n) + '[('}</span><small>{n}</small></button>)}</div>
        <div className="oc-codebox"><button className="oc-copy" onClick={() => copy(code)}>Copy code</button><pre>{code.split('\n').map((ln, i) => {
          const k = ln.indexOf(',  // ');
          return <span key={i}>{k < 0 ? ln : <>{ln.slice(0, k + 6)}<span className="oc-yo">{ln.slice(k + 6)}</span></>}{'\n'}</span>;
        })}</pre></div>
      </section>
    );
  }

  // ── 06 · Downloads
  const OC_SHEETS = [
    ['orisalang-characters-rtl.jpg', 'The 17 Characters · right to left'],
    ['orisalang-characters-ltr.jpg', 'The 17 Characters · left to right'],
    ['orisalang-symbols-cowries.jpg', 'OrisaLang symbols · cowries'],
    ['orisalang-symbols-dots.jpg', 'OrisaLang symbols · dots'],
  ];
  function Downloads() {
    return (
      <section className="ilc-sec ilc-sec--alt" id="oc-downloads">
        <div className="ilc-sec__head">
          <span className="ilc-kicker">06 · Downloads</span>
          <h2>The design sheets</h2>
        </div>
        <div className="ilc-sheets">
          {OC_SHEETS.map(([f, t]) => (
            <a key={f} className="ilc-sheet" href={'./images/characters/' + f} download>
              <img src={'./images/characters/thumb-' + f} alt={t} loading="lazy" />
              <span>{t}</span><small>JPG · download</small>
            </a>
          ))}
        </div>
        <p className="ilc-keywords"><span>Keywords</span> Ifa-Orisa Metacharacter · Orisachar · OrisaLang · OrisaHex · Ẹẹ́rìndínlógún</p>
      </section>
    );
  }

  // ── The lab
  function OrisaCharactersLab() {
    const [dir, setDir] = useState(() => store.get('dir', 'rtl'));
    const [sel, setSel] = useState(8);
    useEffect(() => store.set('dir', dir), [dir]);
    const rootRef = useRef(null);
    useEffect(() => {
      const fit = () => {
        const h = document.querySelector('.header');
        const top = h && getComputedStyle(h).position === 'sticky' ? h.getBoundingClientRect().height : 0;
        if (rootRef.current) rootRef.current.style.setProperty('--ilc-top', Math.round(top) + 'px');
      };
      fit(); window.addEventListener('resize', fit);
      return () => window.removeEventListener('resize', fit);
    }, []);
    return (
      <div className="ilc oc" ref={rootRef}>
        <header className="ilc-hero oc-hero">
          <div className="ilc-hero__logos">
            <img src="./images/characters/cen-key.png" alt="CENProject" />
            <div className="ilc-hero__itoe"><img src="./images/characters/itoe-key.png" alt="IFA Internet" /><span>IFA Internet</span></div>
          </div>
          <h1>The 17 Characters of the <span>Orisa Language (OrisaLang)</span></h1>
          <p className="ilc-hero__sub">Orisa Meta-Characters · 0 + 16 · Ifa-Orisa Communications</p>
          <div className="oc-hero__orn" dir="rtl">
            <Bracketed kind="orisa" size="lg"><Orisachar n={16} h={40} /></Bracketed>
            <Bracketed kind="orisa" size="lg"><Orisachar n={0} h={40} /></Bracketed>
          </div>
          <div className="ilc-rules">
            <div className="ilc-rule"><b>An open cowrie becomes a dot</b><span>Each of the sixteen cowries of Ẹẹ́rìndínlógún is one place in a 4 × 4 character. An open cowrie is a dot; a closed cowrie is an empty place.</span></div>
            <div className="ilc-rule"><b>0 + 16 = 17 characters</b><span>From Òpìrá (0, all closed, Nothing) to Mẹ́rìndínlógún (16, all open): one Orisachar for each Odù Òrìṣà.</span></div>
            <div className="ilc-rule"><b>Arguments of the Dual IfaBracket</b><span>Orisachars are written inside the Dual IfaBracket, as Ifachars are written inside the IfaBracket. Read right to left.</span></div>
          </div>
        </header>
        <div className="ilc-bar">
          <nav className="ilc-bar__nav">
            {[['all', 'All 17'], ['args', 'Ifachar · Orisachar'], ['binhex', 'IfaBin · OrisaHex'], ['notation', 'Any base'], ['text', 'Text form'], ['downloads', 'Downloads']].map(([id, t]) => (
              <a key={id} href={'#oc-' + id} onClick={e => { e.preventDefault(); go(id); }}>{t}</a>
            ))}
          </nav>
          <div className="ilc-bar__ctl">
            <div className="ilc-seg" role="group" aria-label="Direction">
              {[['rtl', 'R → L'], ['ltr', 'L → R']].map(([k, t]) => <button key={k} className={'ilc-seg__btn' + (dir === k ? ' is-on' : '')} onClick={() => setDir(k)} aria-pressed={dir === k}>{t}</button>)}
            </div>
          </div>
        </div>
        <AllSeventeen dir={dir} sel={sel} onSel={setSel} />
        <Arguments dir={dir} />
        <BinHex />
        <AnyBase />
        <TextForm />
        <Downloads />
        <section className="ilc-sec">
          <div className="ilc-disclaimer">
            <span className="ilc-disclaimer__label">Disclaimer</span>
            <p>The Orisa Characters are built strictly for educational, research, and technology development purposes. They are not designed or intended as a tool to train as an Ọlọ́rìṣà/Bàbá Òrìṣà. The study and practice of Òrìṣà divination as an Ọlọ́rìṣà requires direct initiation, mentorship, and transmission within the living Ifá/Òrìṣà tradition — something no digital platform can provide or replace.</p>
            <p>See the 17 Odù Òrìṣà, OrisaHex and the Ifa-Orisa Bases on <a href="https://ifainternet.org/orisa-computing/">Orisa Computing</a>.</p>
          </div>
        </section>
      </div>
    );
  }

  window.OrisaCharactersLab = OrisaCharactersLab;
})();
