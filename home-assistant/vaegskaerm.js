/* Vægskærm til Home Assistant, udgave 1.0
   Et kort, der fylder hele skærmen: ur, vejr, lys, porte, kameraer, elbil, elpris og hvidevarer. Se README.md for opsætning. */
(() => {
"use strict";
const UDGAVE = '1.0';
const uri = (s) => 'data:image/svg+xml,' + encodeURIComponent(s);
/* En tegnet bil, der bruges, når opsætningen ikke har et billede */
const BILTEGNING = (() => { const hjul = (x) => '<g transform="translate(' + x + ' 400)"><circle r="114" fill="#12161d"></circle><circle r="100" fill="#1c222c"></circle><circle r="84" fill="url(#fa)"></circle>' + [0, 72, 144, 216, 288].map((a) => '<g transform="rotate(' + a + ')"><path d="M-7 -14L-30 -78A84 84 0 0 0 -52 -62L-15 -6zM7 -14L30 -78A84 84 0 0 1 52 -62L15 -6z" fill="#161b24"></path><path d="M0 -20L-14 -80H14z" fill="#161b24" opacity=".82"></path></g>').join('') + '<circle r="19" fill="#2a323f" stroke="#aebacb" stroke-width="3"></circle></g>';
  return uri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1400 522" width="1400" height="522"><defs><linearGradient id="k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c3cfdf"></stop><stop offset=".34" stop-color="#8d9cb3"></stop><stop offset=".52" stop-color="#a9b7ca"></stop><stop offset=".78" stop-color="#66758c"></stop><stop offset="1" stop-color="#465266"></stop></linearGradient><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#33435b"></stop><stop offset="1" stop-color="#121924"></stop></linearGradient><linearGradient id="fa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9e1ec"></stop><stop offset="1" stop-color="#79879b"></stop></linearGradient></defs><ellipse cx="700" cy="512" rx="640" ry="10" fill="#000" opacity=".45"></ellipse>'
    + '<path d="M58 322C44 290 50 246 74 220L104 188C206 118 338 66 474 46C606 28 730 32 812 56C908 84 990 136 1056 180C1176 192 1286 216 1334 262C1362 294 1366 356 1356 402L1330 436L1234 442A130 130 0 0 0 976 442H416A130 130 0 0 0 156 442L92 430C68 408 60 362 58 322z" fill="url(#k)"></path><path d="M66 352C64 392 74 418 92 430L156 442A130 130 0 0 1 158 420L92 404zM414 420A130 130 0 0 1 416 442H976A130 130 0 0 1 978 420L900 414H500zM1232 420A130 130 0 0 1 1234 442L1330 436L1356 402L1352 384L1300 412z" fill="#1d2430"></path>'
    + '<path d="M236 186C330 122 432 88 540 76C652 65 744 72 806 92C884 118 958 160 1004 192L252 202z" fill="url(#g)" stroke="#0d131c" stroke-width="7" stroke-linejoin="round"></path><path d="M498 78L486 198M762 78L784 196" stroke="#0d131c" stroke-width="13"></path><path d="M486 204L494 414M786 202C800 270 800 350 772 414" fill="none" stroke="#3b475a" stroke-width="3" opacity=".8"></path><path d="M150 330C420 344 900 344 1240 322" fill="none" stroke="#2f3a4c" stroke-width="3" opacity=".55"></path>'
    + '<rect x="406" y="238" width="62" height="11" rx="5.500" fill="#dfe7f2" stroke="#3b475a" stroke-width="2"></rect><rect x="690" y="238" width="62" height="11" rx="5.500" fill="#dfe7f2" stroke="#3b475a" stroke-width="2"></rect><path d="M962 176C980 160 1012 160 1022 178L1012 196H966z" fill="#5d6c83" stroke="#2f3a4c" stroke-width="3"></path><path d="M1240 250C1290 250 1330 262 1344 284L1284 282z" fill="#f4faff"></path><path d="M62 262C70 236 92 224 134 220L126 244C98 246 82 254 72 272z" fill="#ff5a4d"></path><rect x="200" y="170" width="52" height="44" rx="12" fill="none" stroke="#3b475a" stroke-width="2.500" opacity=".8"></rect>' + hjul(286) + hjul(1105) + '</svg>'); })();
const TOPBILLEDE = uri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 504 96" width="504" height="96" preserveAspectRatio="xMaxYMid slice"><defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2f55"></stop><stop offset=".62" stop-color="#7a5a72"></stop><stop offset="1" stop-color="#33426b"></stop></linearGradient><linearGradient id="b" x1="0" y1="0" x2="1" y2="0"><stop offset=".02" stop-color="#000"></stop><stop offset=".45" stop-color="#bbb"></stop><stop offset="1" stop-color="#eee"></stop></linearGradient><radialGradient id="m"><stop offset="0" stop-color="#fff0c8" stop-opacity=".85"></stop><stop offset="1" stop-color="#ffe2a0" stop-opacity="0"></stop></radialGradient><mask id="ma"><rect width="504" height="96" fill="url(#b)"></rect></mask></defs><g mask="url(#ma)"><rect width="504" height="96" fill="url(#a)"></rect><circle cx="286" cy="27" r="36" fill="url(#m)"></circle><circle cx="286" cy="27" r="9" fill="#fff3d2"></circle><path d="M0 60L70 40L140 58L214 34L290 56L372 36L440 54L504 40V96H0z" fill="#252c52"></path><path d="M0 66Q160 58 300 65T504 62V96H0z" fill="#34466f"></path><path d="M262 70H312M270 76H304M276 82H298" stroke="#ffe7b0" stroke-width="2" stroke-linecap="round" opacity=".7"></path><path d="M340 70L352 58L364 70V82H340zM364 72H392V82H364z" fill="#141a30"></path><path d="M346 72h5v5h-5zM355 72h5v5h-5zM370 75h5v4h-5zM380 75h5v4h-5z" fill="#ffc978"></path><path d="M408 84l8 -30 8 30zM430 86l10 -38 10 38zM456 86l8 -28 8 28zM478 88l11 -42 11 42zM318 84l6 -20 6 20z" fill="#0f1629"></path><path d="M250 97Q330 82 400 82T506 81V97z" fill="#0f1629"></path></g></svg>');
const KORT_STIL = `
:host { display: block; }
.flade { position: relative; overflow: hidden; background: #101a2b; }
.forside { position: absolute; inset: 0; }
.lag { position: fixed; inset: 0; z-index: 6; background: rgba(6, 11, 20, .62); opacity: 0; visibility: hidden; transition: opacity .3s, visibility 0s .3s; }
.lag.aa { opacity: 1; visibility: visible; transition: opacity .3s; }
.pu { position: fixed; z-index: 7; left: 50%; top: calc(24px / var(--z, 1)); zoom: var(--z, 1); box-sizing: border-box; width: min(1560px, calc((100vw - 48px) / var(--z, 1))); max-height: calc((100vh - 48px) / var(--z, 1)); overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; padding: 18px; border-radius: 28px; background: linear-gradient(155deg, #14243b, #101a2b 59%); box-shadow: inset 0 0 0 1px #a5c5fc24, 0 30px 80px rgba(0, 0, 0, .5); color: #f6f9ff; color-scheme: dark; font-family: Roboto, "Segoe UI", sans-serif; line-height: normal; transform: translate(-50%, 46px); opacity: 0; visibility: hidden; transition: transform .38s cubic-bezier(.2, .8, .3, 1), opacity .25s, visibility 0s .38s; }
.pu.br { width: min(1600px, calc((100vw - 48px) / var(--z, 1))); }
.pu.aa { transform: translate(-50%, 0); opacity: 1; visibility: visible; transition: transform .38s cubic-bezier(.2, .8, .3, 1), opacity .25s; }
.puh { display: flex; align-items: center; gap: 16px; box-sizing: border-box; height: 62px; padding: 0 9px; border-radius: 24px; background: #1b2d49 right center / auto 100% no-repeat; margin-bottom: 14px; }
.puh .ik { flex: none; width: 44px; height: 44px; border-radius: 50%; background: #214546; color: #98e6d3; display: grid; place-items: center; }
.puh .ik svg { width: 25px; height: 25px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.puh .bubble-name { flex: none; font-size: 26px; font-weight: 600; letter-spacing: -.01em; }
.puh .luk { flex: none; margin-left: auto; width: 44px; height: 44px; border: 0; border-radius: 50%; background: #172b46ec; color: #f6f9ff; display: grid; place-items: center; cursor: pointer; padding: 0; }
.puh .bh ~ .luk { margin-left: 0; }
.puh .luk svg { width: 22px; height: 22px; stroke: currentColor; stroke-width: 2; fill: none; stroke-linecap: round; }
.puh .luk:focus-visible { outline: 3px solid #98e6d3; }
@media (prefers-reduced-motion: reduce) { .pu, .lag { transition: none !important; } }
`;
/* Priser fra Strømligning (prices), Energi Data Service og Nord Pool (raw_today og raw_tomorrow) */
const prisliste = (a, b) => [a?.attributes?.prices, b?.attributes?.prices, a?.attributes?.raw_today, a?.attributes?.raw_tomorrow].filter(Array.isArray);

/* ---------- Forsiden ---------- */
const FORSIDE_STIL = `
:host { position: relative; display: block; z-index: 0; }
ha-card, .bubble-container, .bubble-button-card-container { height: var(--vsh, 100vh) !important; min-height: 0 !important; max-height: none !important; margin: 0 !important; padding: 0 !important; border: 0 !important; border-radius: 0 !important; box-shadow: none !important; background: transparent !important; overflow: visible !important; transform: none !important; }
.bubble-button-card-container { position: relative !important; width: 100% !important; cursor: default !important; pointer-events: none; }
.bubble-content-container, .bubble-background, .bubble-sub-button-container, .bubble-button-background { display: none !important; }
.fs { --u: var(--vsu, 1px); --g: #86e0b4; --b: #a9cdfb; --y: #f7c77d; --r: #f3b0a5; --v: #cbb8f5; --sub: #c4d1e6; --kort: #1c2940; --kant: rgba(169, 205, 251, 0.12);
  position: absolute; inset: 0; box-sizing: border-box; color: #f6f9ff; font-family: Roboto, "Segoe UI", sans-serif; font-size: calc(20 * var(--u)); line-height: 1.2; letter-spacing: 0; padding: 0 calc(28 * var(--u)) calc(28 * var(--u)); display: flex; flex-direction: column; gap: calc(16 * var(--u)); overflow: hidden; pointer-events: none; -webkit-user-select: none; user-select: none; color-scheme: dark; }
.fs * { box-sizing: border-box; }
.fs button { font: inherit; color: inherit; margin: 0; padding: 0; border: 0; background: none; text-align: left; cursor: pointer; pointer-events: auto; -webkit-tap-highlight-color: transparent; touch-action: manipulation; transition: transform 0.16s ease; }
.fs button:active { transform: scale(0.97); }
.fs button:focus-visible { outline: 3px solid #accff5; outline-offset: 2px; }
.fs svg.i { fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; flex: none; display: block; }
.fs .el { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
.fs .sp { flex-grow: 1; }
.top { position: relative; z-index: 5; height: calc(268 * var(--u)); margin: 0 calc(-28 * var(--u)); flex: none; }
.scene { position: absolute; inset: 0; z-index: 0; isolation: isolate; overflow: hidden; background: #101a2b; }
.sc { position: absolute; inset: 0; overflow: hidden; opacity: 1; transition: opacity 2.5s ease; }
.sc.ny { opacity: 0; }
.sc svg, .sc i { position: absolute; display: block; }
.sc .full { left: 0; top: 0; width: 100%; height: 100%; }
.sc .mv { will-change: transform; }
.skrim { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(8, 14, 30, 0.6), rgba(8, 14, 30, 0) 46%); }
.bund { position: absolute; left: 0; right: 0; bottom: 0; height: calc(40 * var(--u)); background: linear-gradient(rgba(16, 26, 43, 0), #101a2b); }
.ur { position: absolute; z-index: 1; left: calc(60 * var(--u)); top: calc(30 * var(--u)); }
.ur .t { font-size: calc(142 * var(--u)); line-height: 1; font-weight: 400; letter-spacing: -0.05em; font-variant-numeric: tabular-nums; white-space: nowrap; }
.ur .t i { display: inline-block; position: relative; width: 0.2em; height: 0.711em; margin-left: 0.05em; vertical-align: baseline; animation: fs-blink 2s ease-in-out infinite; }
.ur .t i::before, .ur .t i::after { content: ""; position: absolute; left: 50%; width: 0.106em; height: 0.106em; margin: -0.053em 0 0 -0.053em; border-radius: 50%; background: currentColor; } .ur .t i::before { top: 28%; } .ur .t i::after { top: 72%; }
.ur .d { font-size: calc(27 * var(--u)); color: #eaf0fb; margin-top: calc(14 * var(--u)); white-space: nowrap; }
.vj { position: absolute; z-index: 2; left: calc(440 * var(--u)); top: calc(40 * var(--u)); width: calc(530 * var(--u)); border-radius: calc(28 * var(--u)); overflow: hidden; background: rgba(12, 21, 38, 0.72); border: 1px solid rgba(169, 205, 251, 0.2); transition: width 0.45s cubic-bezier(0.2, 0.8, 0.2, 1), background-color 0.3s; }
.fs .vj button { display: block; width: 100%; border-radius: calc(28 * var(--u)); }
.fs .vj button:active { transform: none; }
.vj .h { position: relative; display: flex; align-items: center; gap: calc(18 * var(--u)); height: calc(116 * var(--u)); padding: 0 calc(24 * var(--u)); }
.vj .wi { width: calc(72 * var(--u)); height: calc(63 * var(--u)); flex: none; } .vj .wi svg, .dg .di svg { display: block; width: 100%; height: 100%; overflow: visible; }
.vj .tp { font-size: calc(58 * var(--u)); font-weight: 300; line-height: 1; white-space: nowrap; }
.vj .tx { display: flex; flex-direction: column; gap: calc(3 * var(--u)); flex-grow: 1; min-width: 0; }
.vj .tx b { font-size: calc(23 * var(--u)); font-weight: 600; }
.vj .tx span { font-size: calc(19 * var(--u)); color: var(--sub); }
.vj .pil { width: calc(26 * var(--u)); height: calc(26 * var(--u)); color: var(--sub); stroke-width: 2.2; transition: transform 0.4s; }
.vj .vc { position: absolute; right: calc(70 * var(--u)); top: 0; bottom: 0; display: flex; align-items: center; gap: calc(17 * var(--u)); opacity: 0; transition: opacity 0.2s; pointer-events: none; }
.vj .vc span { display: flex; align-items: center; gap: calc(7 * var(--u)); font-size: calc(18 * var(--u)); color: var(--sub); white-space: nowrap; } .vj .vc b { font-weight: 600; color: #f6f9ff; } .vj .vc svg { width: calc(24 * var(--u)); height: calc(24 * var(--u)); color: var(--b); stroke-width: 1.8; }
.vj .f { display: block; height: 0; opacity: 0; overflow: hidden; transition: height 0.45s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.35s ease; padding: 0 calc(24 * var(--u)); }
.vj.aa .vm { display: none; }
.vj.aa { width: calc(920 * var(--u)); background: #0c1526; }
.vj.aa .vc { opacity: 1; transition: opacity 0.35s ease 0.25s; }
.vj.aa .f { height: calc(311 * var(--u)); opacity: 1; }
.vj.aa .pil { transform: rotate(180deg); }
.dgs { display: flex; gap: calc(10 * var(--u)); width: calc(870 * var(--u)); padding-top: calc(18 * var(--u)); border-top: 1px solid rgba(214, 226, 245, 0.16); }
.dg { flex: 1 1 0; min-width: 0; height: calc(272 * var(--u)); box-sizing: border-box; padding: calc(15 * var(--u)) 0 calc(13 * var(--u)); border-radius: calc(20 * var(--u)); background: #17243b; display: flex; flex-direction: column; align-items: center; justify-content: space-between; }
.dg.idag { background: #263c5f; } .vj.aa .dg { animation: fs-rise 0.45s cubic-bezier(0.2, 0.8, 0.2, 1) backwards; }
.dg .n { font-size: calc(21 * var(--u)); font-weight: 600; } .dg .di { width: calc(82 * var(--u)); height: calc(72 * var(--u)); } .dg .x { font-size: calc(34 * var(--u)); line-height: 1.1; } .dg .l { font-size: calc(19 * var(--u)); color: var(--sub); }
.dg .m, .dg .v { display: flex; align-items: center; gap: calc(5 * var(--u)); height: calc(24 * var(--u)); font-size: calc(18 * var(--u)); white-space: nowrap; color: var(--b); } .dg .m.toer { color: #a3b4cf; } .dg .v { color: var(--sub); } .dg .v.haard { color: var(--y); font-weight: 600; }
.dg .m svg, .dg .v svg { width: calc(20 * var(--u)); height: calc(20 * var(--u)); stroke-width: 1.9; }
.vs { animation: vj-sol 40s linear infinite; } .vd { animation: vj-fald 1.2s ease-in infinite; } .vl { animation: vj-lyn 2.6s ease-in-out infinite; } .vt { animation: vj-driv 3.5s ease-in-out infinite alternate; }
.vj:not(.aa) .dg * { animation-play-state: paused; }
.fam { position: absolute; z-index: 1; right: calc(60 * var(--u)); top: calc(38 * var(--u)); display: flex; flex-direction: column; align-items: flex-end; gap: calc(14 * var(--u)); }
.fam .r { display: flex; gap: calc(14 * var(--u)); }
.fs .pe { height: calc(78 * var(--u)); display: flex; align-items: center; gap: calc(16 * var(--u)); padding: 0 calc(28 * var(--u)) 0 calc(12 * var(--u)); border-radius: calc(39 * var(--u)); background: rgba(12, 21, 38, 0.72); border: 1px solid rgba(169, 205, 251, 0.16); }
.an { display: flex; }
.an span { position: relative; width: calc(54 * var(--u)); height: calc(54 * var(--u)); border-radius: 50%; background: #54647f; border: 2px solid #7a889f; display: grid; place-items: center; font-size: calc(22 * var(--u)); font-weight: 500; overflow: hidden; transition: border-color 0.5s, filter 0.5s; }
.an span + span { margin-left: calc(-14 * var(--u)); background: #35618c; }
.an span.hj { border-color: var(--g); } .an span:not(.hj) { filter: grayscale(0.8) brightness(0.75); }
.an img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.pe .nn { display: flex; flex-direction: column; gap: calc(2 * var(--u)); } .pe b { font-size: calc(22 * var(--u)); font-weight: 600; white-space: nowrap; } .pe small { font-size: calc(19 * var(--u)); color: var(--sub); }
.fs .kl { position: relative; width: calc(78 * var(--u)); height: calc(78 * var(--u)); border-radius: 50%; background: rgba(12, 21, 38, 0.72); border: 1px solid rgba(169, 205, 251, 0.16); display: grid; place-items: center; }
.kl svg { width: calc(34 * var(--u)); height: calc(34 * var(--u)); stroke-width: 1.7; transform-origin: 50% 10%; }
.kl.ny svg { animation: fs-bell 4s ease-in-out infinite; }
.kl em { display: none; position: absolute; top: calc(-2 * var(--u)); right: calc(-2 * var(--u)); min-width: calc(30 * var(--u)); height: calc(30 * var(--u)); padding: 0 calc(6 * var(--u)); border-radius: calc(15 * var(--u)); background: var(--y); color: #2b1d08; font-style: normal; font-size: calc(18 * var(--u)); font-weight: 600; place-items: center; }
.kl.ny em { display: grid; } .kl.roed em { background: #ff9a8b; color: #3a0f0a; }
.fs .af { height: calc(62 * var(--u)); max-width: calc(560 * var(--u)); display: flex; align-items: center; gap: calc(14 * var(--u)); padding: 0 calc(24 * var(--u)) 0 calc(18 * var(--u)); border-radius: calc(31 * var(--u)); background: rgba(12, 21, 38, 0.84); border: 1px solid rgba(203, 184, 245, 0.24); }
.fs .af[hidden] { display: none; }
.af svg { width: calc(28 * var(--u)); height: calc(28 * var(--u)); color: var(--v); } .af b { font-size: calc(21 * var(--u)); font-weight: 500; } .af span { font-size: calc(20 * var(--u)); color: #d9cff2; white-space: nowrap; }
.fs .af.roed { background: rgba(74, 34, 40, 0.94); border-color: rgba(243, 176, 165, 0.55); } .af.roed svg { color: #ffb1a2; animation: fs-puls 1.1s ease-in-out infinite alternate; } .af.roed span { color: #ffd2c9; }
.rum { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: calc(18 * var(--u)); height: calc(116 * var(--u)); flex: none; }
.fs .k { display: flex; align-items: center; gap: calc(20 * var(--u)); padding: 0 calc(22 * var(--u)); border-radius: calc(28 * var(--u)); background: var(--kort); border: 1px solid var(--kant); min-width: 0; --c: var(--b); --ib: #2c4060; transition: transform 0.16s ease, background-color 0.6s, border-color 0.6s; animation: fs-rise 0.6s ease-out backwards; }
.k:nth-child(2) { animation-delay: 0.07s; } .k:nth-child(3) { animation-delay: 0.14s; } .k:nth-child(4) { animation-delay: 0.21s; } .k:nth-child(5) { animation-delay: 0.28s; }
.k .o { position: relative; width: calc(70 * var(--u)); height: calc(70 * var(--u)); flex: none; border-radius: 50%; background: var(--ib); display: grid; place-items: center; color: var(--c); transition: background-color 0.6s; }
.k .o > svg.i { width: calc(36 * var(--u)); height: calc(36 * var(--u)); position: relative; }
.k .o::before { content: ""; position: absolute; inset: calc(-10 * var(--u)); border-radius: 50%; background: radial-gradient(circle, rgba(247, 199, 125, 0.6), rgba(247, 199, 125, 0) 70%); opacity: 0; will-change: opacity; }
.k .o::after { content: ""; position: absolute; inset: 0; border-radius: 50%; border: 2px solid var(--c); opacity: 0; }
.k .w { display: flex; flex-direction: column; gap: calc(4 * var(--u)); flex-grow: 1; min-width: 0; }
.k .w b { font-size: calc(25 * var(--u)); font-weight: 600; } .k .w span { font-size: calc(20 * var(--u)); color: var(--c); }
.k .ch { width: calc(24 * var(--u)); height: calc(24 * var(--u)); color: #b6c4da; stroke-width: 2; }
.fs .k.on { background: #352e30; border-color: rgba(247, 199, 125, 0.24); --c: var(--y); --ib: #574536; }
.k.on .o::before { animation: fs-glow 2.8s ease-in-out infinite alternate; }
.fs .k.ok { --c: var(--g); --ib: #24463f; }
.fs .k.aaben { background: #40292f; border-color: rgba(243, 176, 165, 0.4); --c: var(--r); --ib: #64383d; }
.k.aaben .o::after { animation: fs-ring 1.6s ease-out infinite; }
.k.korer .o svg.i { animation: fs-puls 0.7s ease-in-out infinite alternate; }
.midt { display: grid; grid-template-columns: minmax(0, 1246fr) minmax(0, 600fr); gap: calc(18 * var(--u)); height: calc(232 * var(--u)); flex: none; }
.kams { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: calc(18 * var(--u)); }
.fs .kam { position: relative; border-radius: calc(28 * var(--u)); overflow: hidden; border: 2px solid rgba(169, 205, 251, 0.12); transition: border-color 0.4s; }
.kam .nb { position: absolute; left: 0; right: 0; bottom: 0; height: calc(92 * var(--u)); padding: calc(24 * var(--u)) calc(22 * var(--u)) 0; background: linear-gradient(rgba(9, 15, 26, 0), rgba(9, 15, 26, 0.86) 70%); display: flex; align-items: center; gap: calc(12 * var(--u)); font-size: calc(24 * var(--u)); font-weight: 600; }
.kam .nb svg { width: calc(28 * var(--u)); height: calc(28 * var(--u)); margin-left: auto; }
.kam .pr { width: calc(12 * var(--u)); height: calc(12 * var(--u)); border-radius: 50%; background: #ff6f61; animation: fs-puls 1.1s ease-in-out infinite alternate; flex: none; }
.kam.vaek .pr { background: #7a889f; animation: none; }
.kam .ps { position: absolute; left: calc(18 * var(--u)); top: calc(16 * var(--u)); height: calc(38 * var(--u)); padding: 0 calc(16 * var(--u)); border-radius: calc(19 * var(--u)); background: var(--y); color: #2b1d08; font-size: calc(19 * var(--u)); font-weight: 600; display: flex; align-items: center; opacity: 0; transform: translateY(calc(-14 * var(--u))); transition: opacity 0.35s, transform 0.35s; }
.fs .kam.per { border-color: var(--y); } .kam.per .ps { opacity: 1; transform: none; } .kam.per .pr { background: var(--y); }
.fs .kam.kbil { border-color: rgba(169, 205, 251, 0.7); } .kam.kbil .ps { opacity: 1; transform: none; background: var(--b); color: #10233d; }
.kam.per::after { content: ""; position: absolute; inset: 0; border-radius: calc(26 * var(--u)); box-shadow: inset 0 0 0 calc(4 * var(--u)) rgba(247, 199, 125, 0.75); animation: fs-glow 0.9s ease-in-out infinite alternate; }
.fs .bil { position: relative; border-radius: calc(28 * var(--u)); overflow: hidden; background: var(--kort); border: 1px solid var(--kant); --c: var(--b); transition: transform 0.16s ease, background-color 0.8s, border-color 0.8s; }
.bil img { position: absolute; right: calc(18 * var(--u)); top: calc(22 * var(--u)); width: calc(352 * var(--u)); height: calc(150 * var(--u)); object-fit: contain; object-position: right center; }
.bil > span, .bil > b { position: absolute; }
.bil .n { left: calc(28 * var(--u)); top: calc(20 * var(--u)); font-size: calc(25 * var(--u)); font-weight: 600; } .bil .p { left: calc(28 * var(--u)); top: calc(58 * var(--u)); font-size: calc(62 * var(--u)); font-weight: 300; line-height: 1; } .bil .p i { font-style: normal; font-size: calc(32 * var(--u)); } .bil .m { left: calc(28 * var(--u)); top: calc(128 * var(--u)); font-size: calc(21 * var(--u)); color: var(--sub); }
.bil .ly { right: calc(22 * var(--u)); top: calc(18 * var(--u)); width: calc(44 * var(--u)); height: calc(44 * var(--u)); border-radius: 50%; background: var(--g); display: none; place-items: center; color: #12352b; }
.bil .ly svg { width: calc(24 * var(--u)); height: calc(24 * var(--u)); } .bil .ly::after { content: ""; position: absolute; inset: 0; border-radius: 50%; border: 2px solid var(--g); animation: fs-ring 1.8s ease-out infinite; }
.bil .bb { left: calc(28 * var(--u)); right: calc(28 * var(--u)); bottom: calc(58 * var(--u)); height: calc(9 * var(--u)); border-radius: calc(5 * var(--u)); background: #3a4963; }
.bil .bb i { position: absolute; left: 0; top: 0; bottom: 0; border-radius: calc(5 * var(--u)); background: var(--c); overflow: hidden; transition: width 1.2s ease, background-color 0.8s; }
.bil .bb i::after { content: ""; position: absolute; top: 0; bottom: 0; left: 0; width: 40%; background: rgba(255, 255, 255, 0.55); transform: translateX(-110%); }
.bil .bb u { position: absolute; top: calc(-5 * var(--u)); width: 3px; height: calc(19 * var(--u)); border-radius: calc(2 * var(--u)); background: #f6f9ff; margin-left: -1px; }
.bil .nd { left: calc(28 * var(--u)); right: calc(28 * var(--u)); bottom: calc(20 * var(--u)); display: flex; justify-content: space-between; gap: calc(20 * var(--u)); font-size: calc(20 * var(--u)); } .bil .nd b { color: var(--c); font-weight: 500; white-space: nowrap; } .bil .nd span { color: var(--sub); }
.fs .bil.lad { background: #1f3a38; border-color: rgba(134, 224, 180, 0.34); --c: var(--g); } .bil.lad .ly { display: grid; } .bil.lad .bb i::after { animation: fs-flow 2.6s ease-in-out infinite; }
.fs .bil.gul { background: #352e30; border-color: rgba(247, 199, 125, 0.3); --c: var(--y); } .fs .bil.roed { background: #40292f; border-color: rgba(243, 176, 165, 0.4); --c: var(--r); }
.ned { display: grid; grid-template-columns: minmax(0, 1246fr) minmax(0, 600fr); gap: calc(18 * var(--u)); flex: 1 1 0; min-height: 0; }
.fs .en { border-radius: calc(28 * var(--u)); background: var(--kort); border: 1px solid var(--kant); display: flex; flex-direction: column; overflow: hidden; min-width: 0; --c: var(--b); }
.en .o1 { display: flex; align-items: stretch; gap: calc(40 * var(--u)); flex: 1 1 0; min-height: 0; padding: calc(16 * var(--u)) calc(28 * var(--u)) calc(7 * var(--u)); width: 100%; }
.en .pris { display: flex; flex-direction: column; gap: calc(8 * var(--u)); width: calc(262 * var(--u)); flex: none; }
.en .pris > span:first-child { display: flex; align-items: center; gap: calc(12 * var(--u)); font-size: calc(24 * var(--u)); font-weight: 600; } .en .pris svg { width: calc(26 * var(--u)); height: calc(26 * var(--u)); color: var(--c); stroke-width: 2; animation: fs-lyn 4s ease-in-out infinite; }
.en .kr { font-size: calc(68 * var(--u)); font-weight: 300; line-height: 1; color: var(--c); white-space: nowrap; transition: color 0.8s; } .en .kr i { font-style: normal; font-size: calc(23 * var(--u)); color: var(--sub); font-weight: 400; }
.en .nv { font-size: calc(20 * var(--u)); color: var(--c); white-space: nowrap; }
.en .gr { display: flex; flex-direction: column; gap: calc(6 * var(--u)); flex-grow: 1; min-width: 0; }
.en .gt { display: flex; justify-content: space-between; gap: calc(20 * var(--u)); font-size: calc(20 * var(--u)); color: var(--sub); white-space: nowrap; } .en .gt b { color: var(--g); font-weight: 500; font-variant-numeric: tabular-nums; }
.en .gg { position: relative; flex: 1 1 0; min-height: 0; display: block; margin-left: calc(46 * var(--u)); touch-action: none; }
.fs .en:has(.gg:active) { transform: none; }
.en .gi { position: absolute; inset: 0; display: block; }
.en .gi span { position: absolute; white-space: nowrap; } .en .gy { left: calc(-12 * var(--u)); transform: translate(-100%, -50%); font-size: calc(16 * var(--u)); color: #a9bcd8; font-variant-numeric: tabular-nums; }
.en .gm { transform: translate(-50%, calc(-100% - calc(7 * var(--u)))); font-size: calc(18 * var(--u)); font-weight: 600; text-shadow: 0 0 calc(4 * var(--u)) var(--kort), 0 0 calc(4 * var(--u)) var(--kort); } .en .gm { color: #f6f9ff; }
.en .gi .gl { left: 0; right: 0; height: 1px; background: rgba(207, 224, 247, 0.11); } .en .gi .gl.nul { background: rgba(207, 224, 247, 0.3); }
.en .gi .gd { top: 0; bottom: 0; width: 1px; background: rgba(207, 224, 247, 0.35); } .en .gi .gb { top: 0; bottom: 0; border-radius: calc(6 * var(--u)) calc(6 * var(--u)) 0 0; background: rgba(134, 224, 180, 0.13); }
.en .sg { position: absolute; inset: 0; font-style: normal; pointer-events: none; transform-origin: 0 var(--nul, 100%); animation: fs-vok 0.75s cubic-bezier(0.2, 0.8, 0.2, 1) backwards; }
.en .sg s { position: absolute; text-decoration: none; background: var(--b); border-radius: 2px 2px 0 0; } .en .sg s.l { background: var(--g); } .en .sg s.h { background: var(--r); } .en .sg s.nu { background: #f6f9ff; } .en .sg s.ned { border-radius: 0 0 2px 2px; }
.en .skl, .en .skd { position: absolute; opacity: 0; transition: opacity 0.25s; pointer-events: none; } .en .skl { top: 0; bottom: 0; width: 2px; margin-left: -1px; background: rgba(246, 249, 255, 0.75); } .en .skd { width: calc(18 * var(--u)); height: calc(18 * var(--u)); margin: calc(-9 * var(--u)) 0 0 calc(-9 * var(--u)); border-radius: 50%; background: #f6f9ff; } .en .gg.sk .skl, .en .gg.sk .skd { opacity: 1; } .en .gg.sk .gm { opacity: 0.25; }
.en .ga { position: relative; height: calc(22 * var(--u)); margin-left: calc(46 * var(--u)); font-size: calc(17 * var(--u)); color: #b6c4da; } .en .ga span { position: absolute; transform: translateX(-50%); white-space: nowrap; } .en .ga .dag { color: #f6f9ff; font-weight: 600; }
.en .o2 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); height: calc(66 * var(--u)); flex: none; width: 100%; background: #22314b; }
.en .e { display: flex; align-items: center; gap: calc(14 * var(--u)); padding-left: calc(28 * var(--u)); min-width: 0; --c: var(--b); } .en .e > svg.i { width: calc(30 * var(--u)); height: calc(30 * var(--u)); color: var(--c); } .en .e > span { font-size: calc(19 * var(--u)); color: var(--sub); } .en .e > b { font-size: calc(24 * var(--u)); font-weight: 600; white-space: nowrap; }
.en .e.stille > b { color: var(--sub); } .en .e.gn { --c: var(--g); } .en .e.gn > b { color: var(--g); } .en .e.sol { --c: var(--y); }
.en .pk { position: relative; overflow: hidden; width: calc(74 * var(--u)); height: calc(12 * var(--u)); margin: 0 calc(8 * var(--u)) 0 auto; opacity: 0; transition: opacity 0.6s; flex: none; --d: 1.2s; } .en .pk.paa { opacity: 1; }
.en .pk i { position: absolute; left: calc(-24 * var(--u)); top: calc(2 * var(--u)); width: calc(122 * var(--u)); height: calc(8 * var(--u)); background: radial-gradient(circle at calc(4 * var(--u)) calc(4 * var(--u)), var(--f, var(--b)) calc(3.5 * var(--u)), transparent calc(4 * var(--u))) 0 0 / calc(24 * var(--u)) calc(8 * var(--u)) repeat-x; animation: fs-run var(--d) linear infinite; animation-play-state: paused; } .en .pk.paa i { animation-play-state: running; }
.st { display: flex; flex-direction: column; gap: calc(16 * var(--u)); min-width: 0; }
.fs .st .k { flex: 1 1 0; padding: 0 calc(26 * var(--u)); min-height: 0; }
.st .k .w span { color: var(--sub); } .st .k .w span:empty { display: none; }
.fs .st .k.fri { --c: var(--v); --ib: #37355a; } .fs .st .k.fri.ny { background: #2b2a48; border-color: rgba(203, 184, 245, 0.36); --ib: #453f6e; } .st .k.fri.ny .w span { color: #d9cff2; } .st .k.fri.ny .o::after { animation: fs-ring 2.2s ease-out infinite; }
.st .k.mas.faerdig { --c: var(--g); --ib: #24463f; } .st .k.mas.faerdig .w span { color: var(--g); } .st .k.mas.faerdig .o::after { animation: fs-ring 2.2s ease-out infinite; }
.fs .st .k.mas.fejl { background: #40292f; border-color: rgba(243, 176, 165, 0.4); --c: var(--r); --ib: #64383d; } .st .k.mas.fejl .w span { color: var(--r); } .st .k.mas.fejl .o::after { animation: fs-ring 1.6s ease-out infinite; }
.fs .st .k.mas.varm { --c: var(--y); --ib: #574536; }
.st .ri { position: absolute; inset: calc(-4 * var(--u)); width: calc(78 * var(--u)); height: calc(78 * var(--u)); transform: rotate(-90deg); fill: none; stroke: var(--c); stroke-width: 4; stroke-linecap: round; } .st .ri circle { transition: stroke-dasharray 1.2s ease; }
.fs .st .k.mas.bl { --c: #9cc8ff; --ib: #26406a; } .st .k.mas.bl .w span { color: #b9d8ff; } .fs .st .k.mas.vr { --c: #ffb45c; --ib: #574536; } .st .k.mas.vr .w span { color: #ffd29a; } .fs .st .k.mas.dp { --c: #7fd6e8; --ib: #22505e; } .st .k.mas.dp .w span { color: #a6e6f2; }
.k .o .mt { position: absolute; inset: 0; border-radius: 50%; overflow: hidden; display: none; } .k .o .mt.vis { display: block; } .k .o:has(.mt.vis) > svg.i { visibility: hidden; }
.mt svg { position: absolute; left: 0; top: 0; width: calc(70 * var(--u)); height: calc(70 * var(--u)); } .mt .va { width: calc(140 * var(--u)); }
.mt .tj { will-change: transform; animation: mt-tj 2.3s ease-in-out infinite alternate; } .mt .tj.fx { animation: mt-fx 1.3s cubic-bezier(0.5, 0, 0.5, 1) infinite alternate; } .mt .va { will-change: transform; animation: mt-va 2.4s linear infinite; } .mt .gl { will-change: opacity; animation: mt-gl 1.6s ease-in-out infinite alternate; }
.mt .sp { will-change: transform, opacity; animation: mt-sp 1.1s linear infinite; } .mt .sp.to { animation-delay: -0.55s; } .mt .sk { will-change: transform, opacity; animation: mt-sk 3.4s ease-in-out infinite; } .mt.pau svg { animation-play-state: paused; }
@keyframes mt-tj { from { transform: rotate(-30deg); } to { transform: rotate(34deg); } } @keyframes mt-fx { from { transform: rotate(-62deg); } to { transform: rotate(68deg); } } @keyframes mt-va { from { transform: translateX(0); } to { transform: translateX(calc(-35 * var(--u))); } } @keyframes mt-gl { from { opacity: 0.45; } to { opacity: 1; } } @keyframes mt-sp { 0% { transform: translateY(calc(8 * var(--u))); opacity: 0; } 25% { opacity: 0.95; } 100% { transform: translateY(calc(-30 * var(--u))); opacity: 0; } } @keyframes mt-sk { 0% { transform: translateY(calc(16 * var(--u))); opacity: 0; } 40% { opacity: 0.85; } 100% { transform: translateY(calc(-22 * var(--u))); opacity: 0; } }
.st .k.mas.korer .o > svg.i { animation: fs-ryst 2.4s ease-in-out infinite; }
.st .k .w b small { font-size: calc(18 * var(--u)); font-weight: 400; color: var(--sub); margin-left: calc(12 * var(--u)); }
.st .k .skift { animation: fs-skift 0.5s ease-out; }
.bar { display: grid; grid-template-columns: calc(300 * var(--u)) calc(430 * var(--u)) repeat(5, minmax(0, 1fr)); gap: calc(12 * var(--u)); height: calc(92 * var(--u)); flex: none; }
.fs .mn { display: flex; align-items: center; justify-content: center; gap: calc(13 * var(--u)); border-radius: calc(28 * var(--u)); background: #18243a; border: 1px solid rgba(169, 205, 251, 0.1); font-size: calc(22 * var(--u)); font-weight: 500; min-width: 0; white-space: nowrap; transition: transform 0.16s ease, background-color 0.8s; }
.mn > svg.i { width: calc(32 * var(--u)); height: calc(32 * var(--u)); color: #b9d3f7; }
.fs .mn.sluk { background: #3b302b; border-color: rgba(247, 199, 125, 0.28); color: var(--y); font-size: calc(23 * var(--u)); font-weight: 600; gap: calc(14 * var(--u)); } .mn.sluk > svg.i { color: var(--y); }
.mn.sluk em { font-style: normal; min-width: calc(38 * var(--u)); height: calc(38 * var(--u)); padding: 0 calc(8 * var(--u)); border-radius: calc(19 * var(--u)); background: var(--y); color: #2b1d08; font-size: calc(20 * var(--u)); display: grid; place-items: center; }
.fs .mn.sluk.nul { background: #18243a; border-color: rgba(169, 205, 251, 0.1); color: #dbe6f7; } .mn.sluk.nul > svg.i { color: #b9d3f7; } .mn.sluk.nul em { background: #33425c; color: #dbe6f7; }
.fs .mn.mu { justify-content: flex-start; gap: calc(18 * var(--u)); padding: 0 calc(24 * var(--u)); } .mn.mu > svg.i { width: calc(34 * var(--u)); height: calc(34 * var(--u)); } .mn.mu .w { display: flex; flex-direction: column; gap: calc(3 * var(--u)); min-width: 0; } .mn.mu b { font-size: calc(23 * var(--u)); font-weight: 600; } .mn.mu .w span { font-size: calc(19 * var(--u)); color: var(--sub); }
.eq { display: none; align-items: flex-end; gap: calc(5 * var(--u)); height: calc(34 * var(--u)); width: calc(34 * var(--u)); flex: none; } .eq i { width: calc(6 * var(--u)); border-radius: calc(3 * var(--u)); background: var(--g); transform-origin: bottom; animation: fs-eq 0.7s ease-in-out infinite alternate; } .eq i:nth-child(1) { height: calc(30 * var(--u)); } .eq i:nth-child(2) { height: calc(18 * var(--u)); animation-duration: 0.9s; } .eq i:nth-child(3) { height: calc(26 * var(--u)); animation-duration: 0.6s; } .eq i:nth-child(4) { height: calc(22 * var(--u)); animation-duration: 0.8s; }
.fs .mn.mu.spil { background: #1f3a38; border-color: rgba(134, 224, 180, 0.3); } .mn.mu.spil .eq { display: flex; } .mn.mu.spil > svg.i { display: none; }
.mn .dr { will-change: transform; animation: fs-spin var(--d, 6s) linear infinite; animation-play-state: paused; } .mn .dr.paa { animation-play-state: running; } .mn.gn { color: var(--g); } .mn.gn > svg.i { color: var(--g); }
@keyframes fs-blink { 0%, 45% { opacity: 1; } 55%, 100% { opacity: 0.35; } }
@keyframes fs-ring { from { transform: scale(1); opacity: 0.75; } 75%, 100% { transform: scale(1.5); opacity: 0; } }
@keyframes fs-glow { from { opacity: 0.15; } to { opacity: 0.75; } }
@keyframes fs-spin { to { transform: rotate(360deg); } }
@keyframes fs-run { to { transform: translateX(calc(24 * var(--u))); } }
@keyframes fs-bell { 0%, 70%, 100% { transform: rotate(0); } 75%, 85% { transform: rotate(16deg); } 80%, 90% { transform: rotate(-16deg); } }
@keyframes fs-rise { from { transform: translateY(calc(26 * var(--u))); opacity: 0; } to { transform: none; opacity: 1; } }
@keyframes fs-puls { from { transform: scale(0.8); opacity: 0.6; } to { transform: scale(1.12); opacity: 1; } }
@keyframes fs-flow { from { transform: translateX(-110%); } to { transform: translateX(260%); } }
@keyframes fs-eq { from { transform: scaleY(0.35); } to { transform: scaleY(1); } }
@keyframes vj-sol { to { transform: rotate(360deg); } }
@keyframes vj-fald { 0% { transform: translateY(-5px); opacity: 0; } 35% { opacity: 1; } 100% { transform: translateY(6px); opacity: 0; } }
@keyframes vj-lyn { 0%, 70%, 82%, 100% { opacity: 1; } 76%, 88% { opacity: 0.25; } }
@keyframes vj-driv { from { transform: translateX(-3px); } to { transform: translateX(4px); } }
@keyframes fs-vok { from { transform: scaleY(0); } }
@keyframes fs-lyn { 0%, 86%, 92%, 100% { opacity: 1; } 89%, 95% { opacity: 0.25; } }
@keyframes fs-ryst { 0%, 100% { transform: rotate(-5deg); } 50% { transform: rotate(5deg); } }
@keyframes fs-skift { from { transform: translateY(calc(10 * var(--u))); opacity: 0; } }
@keyframes sc-drift { from { transform: translateX(calc(-46 * var(--u))); } to { transform: translateX(calc(46 * var(--u))); } }
@keyframes sc-fald { from { transform: translateY(calc(-268 * var(--u))); } to { transform: translateY(0); } }
@keyframes sc-sne { 0% { transform: translate(calc(-10 * var(--u)), calc(-268 * var(--u))); } 50% { transform: translate(calc(12 * var(--u)), calc(-134 * var(--u))); } 100% { transform: translate(calc(-10 * var(--u)), 0); } }
@keyframes sc-tw { from { opacity: 0.3; } to { opacity: 1; } }
@keyframes sc-glow { from { opacity: 0.5; } to { opacity: 1; } }
@keyframes sc-shim { from { transform: translateX(calc(-14 * var(--u))); opacity: 0.45; } to { transform: translateX(calc(14 * var(--u))); opacity: 1; } }
@keyframes sc-sway { from { transform: skewX(-1.1deg); } to { transform: skewX(1.1deg); } }
@keyframes sc-storm { from { transform: skewX(1deg); } to { transform: skewX(5deg); } }
@keyframes sc-roeg { from { transform: translate(0, 0) scale(0.5); opacity: 0.5; } to { transform: translate(calc(26 * var(--u)), calc(-46 * var(--u))) scale(1.9); opacity: 0; } }
@keyframes sc-lyn { 0%, 91%, 94%, 97%, 100% { opacity: 0; } 92%, 95.5% { opacity: 0.75; } }
@keyframes sc-skud { 0%, 88% { transform: translate(0, 0); opacity: 0; } 89% { opacity: 1; } 94%, 100% { transform: translate(calc(-260 * var(--u)), calc(86 * var(--u))); opacity: 0; } }
@keyframes fe-gaa { 0% { transform: translateX(0); opacity: 1; } 78% { opacity: 1; } 82%, 100% { transform: translateX(var(--gx)); opacity: 0; } }
@keyframes fe-hop { 0%, 100% { transform: translateY(0) rotate(5deg); } 45% { transform: translateY(-34%) rotate(-7deg); } 80% { transform: translateY(0) rotate(5deg); } }
@keyframes fe-vralt { from { transform: rotate(-6deg); } to { transform: translateY(-4%) rotate(6deg); } }
@keyframes fe-gyng { from { transform: translateY(0); } to { transform: translateY(-3.5%); } }
@keyframes fe-raket { 0% { transform: translateY(var(--ry)); opacity: 0; } 4% { opacity: 1; } 26% { opacity: 1; } 29%, 100% { transform: none; opacity: 0; } }
@keyframes fe-brag { 0%, 28% { transform: scale(0.04); opacity: 0; } 30% { opacity: 1; } 48% { transform: scale(1); opacity: 1; } 76%, 100% { transform: translateY(10%) scale(1.08); opacity: 0; } }
@keyframes fe-genskin { 0%, 28% { opacity: 0; } 36% { opacity: 0.85; } 74%, 100% { opacity: 0; } }
@keyframes fe-hjerte { 0% { transform: translate(0, 0) scale(0.35); opacity: 0; } 12% { opacity: 1; } 35% { transform: translate(75%, -170%) scale(0.85); } 65% { transform: translate(45%, -330%) scale(1.15); opacity: 1; } 100% { transform: translate(150%, -520%) scale(1.45); opacity: 0; } }
@keyframes fe-sving { from { transform: rotate(-11deg); } to { transform: rotate(11deg); } }
@keyframes fe-dans { 0%, 100% { transform: none; } 20% { transform: translate(calc(-13 * var(--u)), calc(5 * var(--u))) rotate(-9deg) scale(1.05); } 45% { transform: translate(calc(4 * var(--u)), calc(-9 * var(--u))) rotate(5deg) scale(0.96); } 70% { transform: translate(calc(15 * var(--u)), calc(4 * var(--u))) rotate(11deg) scale(1.05); } }
@keyframes fe-flamme { from { transform: scale(1.04, 0.84) skewX(-5deg); } to { transform: scale(0.93, 1.1) skewX(6deg); } }
@keyframes fe-flak { 0%, 100% { opacity: 1; } 22% { opacity: 0.62; } 41% { opacity: 0.95; } 58% { opacity: 0.55; } 79% { opacity: 0.88; } }
@keyframes fe-gnist { 0% { transform: translate(0, 0); opacity: 0; } 10% { opacity: 1; } 100% { transform: translate(var(--sx), var(--sy)); opacity: 0; } }
@keyframes fe-bask { from { transform: scaleY(1); } to { transform: scaleY(0.35); } }
@keyframes fe-bane { 0%, 100% { transform: translate(0, 0); } 20% { transform: translate(260%, -90%); } 40% { transform: translate(560%, 40%); } 60% { transform: translate(380%, 170%); } 80% { transform: translate(120%, 110%); } }
@keyframes fe-stig { from { transform: translateY(0); } to { transform: translateY(var(--gy)); } }
@keyframes fe-film { to { transform: translateX(-100%); } }
@keyframes sc-fugl { from { transform: translate(calc(-60 * var(--u)), calc(8 * var(--u))); } to { transform: translate(calc(90 * var(--u)), calc(-10 * var(--u))); } }
.fs.pause * { animation-play-state: paused !important; }
@media (prefers-reduced-motion: reduce) { .fs * { animation: none !important; transition: none !important; } }
.fs .rum, .fs .kams, .fs .en .o2 { grid-template-columns: none; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); }
.fs .midt.ukam, .fs .midt.ubil, .fs .ned.ust, .fs .ned.uen { grid-template-columns: minmax(0, 1fr); }
.fs .en[hidden] { display: none; } .fs .en.upris .o1 { visibility: hidden; }
.fs .ned.uen .st { flex-direction: row; } .fs .ned.uen .st .k { max-height: calc(200 * var(--u)); }
.fs .bar { display: flex; } .fs .bar .mn { flex: 1 1 0; } .fs .bar .mn.sluk { flex: 0 0 calc(300 * var(--u)); } .fs .bar .mn.mu { flex: 0 1 calc(430 * var(--u)); }
.fs .kam { background: #1b2532; isolation: isolate; } .kam .kb { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: -1; }
.fs .nl { position: absolute; z-index: 6; right: calc(60 * var(--u)); top: calc(130 * var(--u)); width: calc(520 * var(--u)); padding: calc(12 * var(--u)); border-radius: calc(28 * var(--u)); background: #14233d; border: 1px solid rgba(169, 205, 251, 0.24); box-shadow: 0 calc(20 * var(--u)) calc(60 * var(--u)) rgba(0, 0, 0, 0.55); display: grid; gap: calc(8 * var(--u)); pointer-events: auto; }
.fs .nl[hidden] { display: none; }
.fs .nl button { display: flex; align-items: center; gap: calc(16 * var(--u)); min-height: calc(68 * var(--u)); padding: 0 calc(20 * var(--u)); border-radius: calc(20 * var(--u)); background: #1c2f4e; font-size: calc(22 * var(--u)); } .nl svg { width: calc(28 * var(--u)); height: calc(28 * var(--u)); color: var(--y); } .nl b { font-weight: 500; } .nl span { margin-left: auto; color: var(--sub); white-space: nowrap; } .nl .roed { background: #4a2228; } .nl .roed svg { color: #ffb1a2; }
.fs .st .k:only-child { padding-left: calc(40 * var(--u)); gap: calc(34 * var(--u)); } .fs .st .k:only-child .o { zoom: 1.7; } .fs .st .k:only-child .w { font-size: 1.15em; }
`;
const tegnForside = (hass, card) => {
/* Forsiden. Siden tegnes én gang; derefter skiftes kun det, der har ændret sig, så animationerne ikke starter forfra. */
const host = card.querySelector('.bubble-button-card-container');
if (!host) return '';
let F = host._fs;
if (!F) F = host._fs = (() => {
  const F = { hass: hass, t: 0, tm: 0 }, C = hass.vs.C;
  const S = (id) => F.hass.states[id];
  const st = (id) => S(id)?.state;
  const ok = (v) => v != null && !['', 'unknown', 'unavailable', 'none'].includes(String(v).trim().toLowerCase());
  const number = (v) => ok(v) && Number.isFinite(Number(v)) ? Number(v) : null;
  const val = (id) => number(st(id));
  const on = (id) => st(id) === 'on';
  const dec = (n, k = 0) => n === null || n === undefined ? '—' : n.toLocaleString('da-DK', { minimumFractionDigits: k, maximumFractionDigits: k });
  const esc = (x) => String(x ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const p2 = (n) => String(n).padStart(2, '0');
  const kl = (d) => p2(d.getHours()) + '.' + p2(d.getMinutes());
  const stor = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const cut = (v, n) => { v = String(v || '').replace(/\s+/g, ' ').trim(); return v.length > n ? v.slice(0, n - 1).trimEnd() + '…' : v; };
  const I = {
    hus: 'M3.5 11.5L12 4l8.5 7.5M6 10v10h12V10M10 20v-6h4v6', lag: 'M12 3l9 5-9 5-9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5', trae: 'M12 2l5 7h-3l4 6h-5v6h-2v-6H6l4-6H7z',
    garage: 'M3 21V9l9-6 9 6v12M7 21v-9h10v9M7 15h10M7 18h10', port: 'M4 7l1.5-2L7 7v13H4zM10.5 7L12 5l1.5 2v13h-3zM17 7l1.5-2L20 7v13h-3zM2 10.5h20M2 16.5h20',
    pil: 'M9 5l7 7-7 7', op: 'M12 19V6M6 12l6-6 6 6', nedpil: 'M12 5v13M6 12l6 6 6-6', stop: 'M7 7h10v10H7z', ned: 'M5 9l7 7 7-7', klokke: 'M18 16V11a6 6 0 0 0-12 0v5l-2 2h16zM10 21h4', kal: 'M4 6h16v14H4zM4 10.5h16M8 3v5M16 3v5', adv: 'M12 4l9.5 16h-19zM12 10v4.500M12 17.300v.01',
    stor: 'M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7', lyn: 'M13 2L5 14h6l-1 8 9-13h-6z', sol: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2',
    mast: 'M8 21l4-18 4 18M5 8h14M6.5 13h11M9 17h6', lader: 'M5 21V4h9v17M3 21h13M10 8l-2.5 4H11l-2 4M14 11h3v6a2 2 0 0 0 4 0V9l-3-3', skole: 'M3 9l9-5 9 5-9 5zM7 11.5V17q5 3 10 0v-5.5M21 9v6', brev: 'M3 6h18v13H3zM3 7l9 7 9-7',
    opv: 'M5 3h14v18H5zM5 8h14M8 5.5h.01M11 5.5h.01M12 11c2 2.4 2.6 3.4 2.6 4.4a2.6 2.6 0 0 1-5.2 0c0-1 .6-2 2.6-4.4z', vask: 'M5 3h14v18H5zM5 8h14M8 5.5h.01M11 5.5h.01M12 10.500a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM8.300 15q1.900-1.300 3.700 0t3.700 0',
    toer: 'M5 3h14v18H5zM5 8h14M8 5.5h.01M11 5.5h.01M12 10.500a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM10.500 16.500q-1-1.500 0-2.500t0-2M13.500 16.500q-1-1.500 0-2.500t0-2', ovn: 'M4 4h16v16H4zM4 9h16M7 6.5h.01M10 6.5h.01M17 6.5h.01M7 12h10v5H7z',
    fryer: 'M6 3h12l1.500 9v7a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-7zM4.500 12h15M10 15.500h4M9 6.500h6', paere: 'M9 18h6M10 21h4M8 15a6 6 0 1 1 8 0v2H8zM4 3l16 17', node: 'M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
    kamera: 'M3 7h12v10H3zM15 11l6-3.5v9L15 13', robot: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM8 4.5h8',
    vent: 'M12 10.5C8 6 9 3 12 3s3.5 4 0 7.5M13.5 12C18 8 21 9 21 12s-4 3.5-7.5 0M12 13.5C16 18 15 21 12 21s-3.5-4 0-7.5M10.5 12C6 16 3 15 3 12s4-3.5 7.5 0', mere: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z'
  };
  const svg = (d, cls) => '<svg class="i ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"></path></svg>';

  /* Fast opbygning */
  const kort = (id, nav, hold, ic, navn, ikon) => '<button type="button" class="k" data-id="' + id + '" data-nav="' + nav + '"' + (hold ? ' data-hold="' + hold + '"' : '') + '><span class="o">' + svg(ic) + '</span><span class="w"><b class="el">' + navn + '</b><span class="el tk"></span></span>' + svg(ikon || I.pil, 'ch') + '</button>';
  const kam = (id, nav, navn) => '<button type="button" class="kam" data-id="' + id + '" data-nav="' + nav + '" aria-label="Åbn kamera ' + navn + '"><span class="ps">Person</span><span class="nb"><span class="pr"></span>' + navn + svg(I.stor) + '</span></button>';
  const en = (id, ic, navn, cls) => '<span class="e ' + (cls || '') + '" data-id="' + id + '">' + svg(ic) + '<span class="nn">' + navn + '</span><b>—</b><span class="pk"><i></i></span></span>';
  const menu = (id, nav, hold, ic, navn, drej) => '<button type="button" class="mn" data-id="' + id + '" data-nav="' + nav + '"' + (hold ? ' data-hold="' + hold + '"' : '') + '>' + svg(ic, drej ? 'dr' : '') + '<span class="el">' + navn + '</span></button>';
  const root = document.createElement('div'); root.className = 'fs';
  /* Kun det, der står i opsætningen, bliver tegnet */
  const G = C.genveje, mas = Object.keys(C.maskiner).length || liste(C.airfryer).length, strm = ['koeb', 'sol', 'ladeboks'].some((k) => C.stroem[k]), taend = 'M12 3v8M7 6.500a8 8 0 1 0 10 0';
  const HAR = { pers: !!C.familie, rum: C.rum.length + C.porte.length > 0, kam: C.kameraer.length > 0, bil: !!C.bil, en: strm || !!C.stroem.pris, st: !!(C.flise || mas) };
  root.innerHTML = '<div class="top"><div class="scene" aria-hidden="true"><div class="skrim" style="z-index:2"></div><div class="bund" style="z-index:2"></div></div>'
    + '<div class="ur"><div class="t"><span class="uh"></span><i></i><span class="um"></span></div><div class="d"></div></div>'
    + '<div class="vj"><button type="button" data-act="vejr" data-hold="more:weather.vejr" aria-expanded="false"><span class="h"><span class="wi"></span><span class="tp">—</span><span class="tx"><b class="el vt"></b><span class="el vm"></span></span><span class="vc"></span>' + svg(I.ned, 'pil') + '</span><span class="f"><span class="dgs"></span></span></button></div>'
    + '<div class="fam"><div class="r">' + (HAR.pers ? '<button type="button" class="pe" data-nav="gv:familie"><span class="an"></span><span class="nn"><b>' + esc(C.familie.navn || 'Hjemme') + '</b><small></small></span></button>' : '') + '<button type="button" class="kl" data-id="klokke" data-act="noter" aria-label="Beskeder">' + svg(I.klokke) + '<em></em></button></div><button type="button" class="af" data-nav="gv:kalender" hidden><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path></path></svg><b class="el"></b><span></span></button></div></div>'
    + (HAR.rum ? '<div class="rum">' + C.rum.map((r, i) => kort('rum' + i, r.aabn || 'lys:' + i, r.lys[0] ? 'more:' + r.lys[0] : '', [I.hus, I.lag, I.trae][i], esc(r.navn), r.aabn ? '' : taend)).join('') + C.porte.map((p, i) => kort('port' + i, 'cover:cover.port_' + (i + 1), 'more:cover.port_' + (i + 1), i || /^port$/i.test(p.navn || '') ? I.port : I.garage, esc(p.navn))).join('') + '</div>' : '')
    + (HAR.kam || HAR.bil ? '<div class="midt' + (HAR.kam ? '' : ' ukam') + (HAR.bil ? '' : ' ubil') + '">' + (HAR.kam ? '<div class="kams">' + C.kameraer.map((k, i) => kam('kam' + i, k.aabn || 'more:camera.kam_' + (i + 1), esc(k.navn))).join('') + '</div>' : '')
    + (HAR.bil ? '<button type="button" class="bil" data-nav="#bil"><img alt=""><b class="n">' + esc(C.bil.navn || 'Bilen') + '</b><span class="p"><span class="pc">—</span><i> %</i></span><span class="m"></span><span class="ly">' + '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="' + I.lyn + '"></path></svg></span><span class="bb"><i></i><u></u></span><span class="nd"><b></b><span class="el"></span></span></button>' : '') + '</div>' : '')
    + '<div class="ned' + (HAR.st ? '' : ' ust') + (HAR.en ? '' : ' uen') + '">' + '<button type="button" class="en' + (C.stroem.pris ? '' : ' upris') + '" data-nav="gv:energi" data-hold="more:sensor.elpris"' + (HAR.en ? '' : ' hidden') + '><span class="o1"><span class="pris"><span>' + svg(I.lyn) + 'Elpris nu</span><span class="kr"><span class="pv">—</span><i> kr/kWh</i></span><span class="nv"></span></span><span class="gr"><span class="gt"><b class="g1"></b><span class="g2"></span></span><span class="gg"><span class="gi"></span><span class="skl"></span><span class="skd"></span></span><span class="ga"></span></span></span>' + (strm ? '<span class="o2">' + (C.stroem.sol ? en('sol', I.sol, 'Solceller', 'sol') : '') + en('net', I.mast, 'Køb') + en('hus', I.hus, 'Huset') + (C.stroem.ladeboks ? en('lad', I.lader, 'Ladeboks') : '') + '</span>' : '') + '</button>'
    + (HAR.st ? '<div class="st">' + (C.flise ? '<button type="button" class="k fri" data-id="flise" data-nav="' + esc(C.flise.aabn || '') + '"><span class="o">' + svg(I.brev) + '</span><span class="w"><b class="el">' + esc(C.flise.titel || '') + '</b><span class="el tk"></span><span class="el tk2"></span></span>' + svg(I.pil, 'ch') + '</button>' : '')
    + (mas ? '<button type="button" class="k mas" data-id="mas" data-nav=""><span class="o"><svg class="ri" viewBox="0 0 78 78" aria-hidden="true"><circle cx="39" cy="39" r="36" pathLength="100" stroke-dasharray="0 200"></circle></svg>' + svg(I.vask) + '<span class="mt" aria-hidden="true"></span></span><span class="w"><b class="el"></b><span class="el tk"></span></span>' + svg(I.pil, 'ch') + '</button>' : '') + '</div>' : '') + '</div>'
    + '<div class="bar">' + (C.lys.length ? '<button type="button" class="mn sluk" data-nav="sluk">' + svg(I.paere) + 'Sluk alt lys<em>–</em></button>' : '') + (C.musik.length ? '<button type="button" class="mn mu" data-nav="musik"><span class="eq"><i></i><i></i><i></i><i></i></span>' + svg(I.node) + '<span class="w"><b class="el">Musik</b><span class="el"></span></span></button>' : '')
    + (C.kalendere.length || G.kalender ? menu('kal', 'gv:kalender', '', I.kal, 'Kalender') : '') + (G.kameraer ? menu('kameraer', 'gv:kameraer', '', I.kamera, 'Kameraer') : '') + (C.stoevsuger.length || G.rengoering ? menu('robot', 'gv:rengoering', '', I.robot, 'Rengøring', 1) : '') + (C.ventilation ? menu('vent', '#ventilation', '', I.vent, 'Ventilation', 1) : '') + menu('mere', 'gv:mere', '', I.mere, 'Mere') + '</div><div class="nl" hidden></div>';
  host.appendChild(root);
  const q = (s) => root.querySelector(s);
  const E = {}; root.querySelectorAll('[data-id]').forEach((n) => { E[n.dataset.id] = n; });
  const txt = (n, v) => { if (n && n._v !== v) { n._v = v; n.textContent = v; } };
  const html = (n, v) => { if (n && n._v !== v) { n._v = v; n.innerHTML = v; } };
  const cls = (n, v) => { if (n && n._c !== v) { n._c = v; n.className = v; } };
  const att = (n, k, v) => { if (n && n.getAttribute(k) !== v) n.setAttribute(k, v); };
  const sty = (n, k, v) => { if (n && n['_s' + k] !== v) { n['_s' + k] = v; n.style.setProperty(k, v); } };

  /* Garageport og port: et tryk åbner eller lukker, et tryk mens den kører stopper den. Et langt tryk viser detaljerne. */
  const PT = {};
  let holdt = false, spis = false; /* om næste klik skal ignoreres */
  const portTryk = (id) => {
    const c = S(id), nu = Date.now(), p = PT[id] || (PT[id] = { t: 0, vis: '', til: 0, igen: 0 });
    /* Et dobbelttryk tæller som ét */
    if (nu - p.t < 1500) return;
    p.t = nu; p.igen = 0;
    if (!ok(c?.state)) { go('more:' + id); return; }
    /* Portene melder kun åben og lukket, så en port regnes også for at køre, indtil den melder den nye tilstand */
    const koerer = ['opening', 'closing'].includes(c.state) || (nu < p.til && !p.fejl && p.vis !== 'Stopper' && c.state === p.fra), sv = koerer ? 'stop_cover' : c.state === 'closed' ? 'open_cover' : 'close_cover';
    if (koerer && !((c.attributes.supported_features || 0) & 8)) return;
    p.vis = koerer ? 'Stopper' : c.state === 'closed' ? 'Åbner' : 'Lukker'; p.fra = c.state; p.til = nu + (koerer ? 4000 : c.state === 'closed' ? 25000 : 45000); p.fejl = false; F.snart();
    Promise.resolve(F.hass.callService('cover', sv, { entity_id: id })).catch(() => { p.vis = 'Kunne ikke styres'; p.fejl = true; p.til = Date.now() + 6000; F.snart(); });
  };
  /* Tryk og langt tryk */
  const go = (nav) => {
    if (nav.startsWith('more:')) { const ev = new Event('hass-more-info', { bubbles: true, composed: true }); ev.detail = { entityId: nav.slice(5) }; host.dispatchEvent(ev); return; }
    if (nav.startsWith('cover:')) { portTryk(nav.slice(6)); return; }
    if (nav.startsWith('lys:')) { const l = C.rum[Number(nav.slice(4))].lys; if (l.length) F.hass.callService('homeassistant', l.some(on) ? 'turn_off' : 'turn_on', { entity_id: l }); return; }
    if (nav === 'sluk') { const l = C.lys.filter(on); if (l.length) F.hass.callService('homeassistant', 'turn_off', { entity_id: l }); return; }
    if (nav === 'musik') { const m = C.genveje.musik || (C.musik.find((x) => st(x.enhed) === 'playing') || C.musik[0]).enhed; if (m) go(m); return; }
    if (nav.startsWith('gv:')) { const k = nav.slice(3), m = C.genveje[k] ?? { kalender: '/calendar', energi: '/energy', mere: '/', rengoering: C.stoevsuger[0], familie: C.familie?.personer?.[0]?.enhed }[k]; if (m) go(m); return; }
    if (/^https?:/.test(nav)) { window.open(nav, '_blank', 'noopener'); return; }
    if (/^[a-z_]+\.[a-z0-9_]+$/.test(nav)) { go('more:' + nav); return; }
    if (!/^[#/]/.test(nav)) return;
    history.pushState(null, '', nav[0] === '#' ? location.pathname + location.search + nav : nav);
    window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } }));
  };
  const vjEl = q('.vj'), vjB = q('.vj button');
  let vjT = 0;
  const vejrVis = (v) => { if (v) notVis(false); vjEl.classList.toggle('aa', v); vjB.setAttribute('aria-expanded', String(v)); clearTimeout(vjT); if (v) vjT = setTimeout(() => vejrVis(false), 60000); };
  const find = (ev) => ev.composedPath().find((n) => n.dataset && (n.dataset.nav || n.dataset.act));
  let holdT = 0, hx = 0, hy = 0;
  window.addEventListener('pointerdown', (ev) => { holdt = false; spis = false; if (host.isConnected && vjEl.classList.contains('aa') && !ev.composedPath().includes(vjEl)) { spis = true; vejrVis(false); } else if (host.isConnected && !nlEl.hidden && !ev.composedPath().some((n) => n === nlEl || n === E.klokke)) { spis = true; notVis(false); } }, true);
  root.addEventListener('pointerdown', (ev) => { const b = find(ev); clearTimeout(holdT); hx = ev.clientX; hy = ev.clientY; if (!b || !b.dataset.hold || spis) return; holdT = setTimeout(() => { holdt = true; vejrVis(false); go(b.dataset.hold); }, 600); });
  root.addEventListener('pointermove', (ev) => { if (Math.abs(ev.clientX - hx) > 14 || Math.abs(ev.clientY - hy) > 14) clearTimeout(holdT); });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach((t) => root.addEventListener(t, () => clearTimeout(holdT)));
  root.addEventListener('contextmenu', (ev) => ev.preventDefault());
  /* Klikket efter et langt tryk, et træk i prisgrafen eller et tryk, der lukkede vejret, må ikke også åbne noget */
  root.addEventListener('click', (ev) => { ev.stopPropagation(); if (holdt || spis) { holdt = false; spis = false; return; } const b = find(ev); const aa = vjEl.classList.contains('aa');
    if (b && b.dataset.act === 'vejr') { vejrVis(!aa); return; }
    if (aa) { vejrVis(false); return; }
    if (b && b.dataset.act === 'noter') { notVis(nlEl.hidden); return; }
    if (b && b.dataset.nav) go(b.dataset.nav); });
  /* Når en pop-up er åben, står animationerne bagved stille, så skærmen har kræfterne til pop-uppen */
  const pause = () => { const p = !!location.hash || document.hidden; root.classList.toggle('pause', p); if (p && location.hash) vejrVis(false); };
  ['location-changed', 'popstate', 'hashchange'].forEach((t) => window.addEventListener(t, () => setTimeout(pause, 0)));
  document.addEventListener('visibilitychange', pause);

  /* Ur */
  const ur = () => { const d = new Date(); txt(q('.uh'), p2(d.getHours())); txt(q('.um'), p2(d.getMinutes())); txt(q('.ur .d'), stor(d.toLocaleDateString('da-DK', { weekday: 'long' })) + ' ' + d.getDate() + '. ' + d.toLocaleDateString('da-DK', { month: 'long' })); };

  /* Kalendere (samme mellemlager som resten af skærmen) */
  const cache = (window.__wpCal = window.__wpCal || {});
  const norm = (e) => { const g = (x) => typeof x === 'string' ? x : (x?.dateTime || x?.date || ''); return { summary: e?.summary || '', start: g(e?.start), end: g(e?.end) }; };
  const dag0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const cal = (id, days) => {
    const day0 = dag0(), key = id + '|' + days + '|' + day0.toDateString(), c = cache[key], ttl = c && c.ev && c.ev.length ? 600000 : 120000;
    if (S(id) && (!c || Date.now() - c.t > ttl)) {
      cache[key] = { t: Date.now(), ev: c ? c.ev : null };
      const end = new Date(day0); end.setDate(end.getDate() + days);
      F.hass.callWS({ type: 'call_service', domain: 'calendar', service: 'get_events', target: { entity_id: id }, service_data: { start_date_time: day0.toISOString(), end_date_time: end.toISOString() }, return_response: true })
        .then((r) => { cache[key] = { t: Date.now(), ev: (r?.response?.[id]?.events || []).map(norm) }; F.snart(); }).catch(() => {});
    }
    return Array.isArray(cache[key]?.ev) ? cache[key].ev : [];
  };
  const isoDag = (d) => d.toLocaleDateString('sv-SE');
  const dOff = (iso) => Math.round((new Date(iso.slice(0, 10) + 'T12:00:00') - (dag0().getTime() + 43200000)) / 86400000);
  const dagNavn = (n) => { if (n === 0) return 'i dag'; if (n === 1) return 'i morgen'; const d = dag0(); d.setDate(d.getDate() + n); return n < 7 ? d.toLocaleDateString('da-DK', { weekday: 'long' }) : d.getDate() + '. ' + d.toLocaleDateString('da-DK', { month: 'short' }).replace('.', ''); };

  /* Beskeder bag klokken: porte, der har stået åbne i 10 minutter, færdige maskiner og dem fra opsætningen */
  const noter = () => {
    const red = [], notes = [];
    C.porte.forEach((p, i) => { const id = 'cover.port_' + (i + 1), s = S(id); if (s?.state === 'open' && Date.now() - Date.parse(s.last_changed) > 600000) red.push({ t: p.navn + ' er åben', s: varer(id).trim(), nav: 'more:' + id }); });
    C.beskeder.forEach((b) => { if (String(st(b.enhed)) === String(b.tilstand === true || b.tilstand === undefined ? 'on' : b.tilstand === false ? 'off' : b.tilstand)) (b.vigtig ? red : notes).push({ t: b.tekst || b.enhed, s: '', nav: b.aabn || b.enhed }); });
    for (const m of MAS) if (on('binary_sensor.' + m[3] + '_program_finished')) notes.push({ t: m[0] + ' er færdig', s: '', nav: m[4] });
    return { notes: red.concat(notes), red };
  };
  const nlEl = q('.nl'), notVis = (v) => { nlEl.hidden = !v || !nlEl._v; };
  const aftale = () => {
    const nu = Date.now(), i0 = isoDag(new Date()), ud = [];
    for (const id of C.kalendere.concat(C.foedselsdage ? 'calendar.foedselsdage' : [], C.helligdage ? 'calendar.helligdage' : []))
      for (const e of cal(id, 14)) {
        if (!e.summary || !e.start) continue;
        const hel = e.start.length <= 10, dag = hel ? e.start : isoDag(new Date(e.start));
        if (dag < i0 || (!hel && Date.parse(e.start) < nu - 600000)) continue;
        ud.push({ n: e.summary, hel, o: dOff(dag), tid: hel ? '' : kl(new Date(e.start)), s: dag + (hel ? 'T00:00' : 'T' + kl(new Date(e.start))), hd: id === 'calendar.helligdage' });
      }
    /* Dagens aftaler med klokkeslæt først, så hele dage, så de næste dage */
    ud.sort((a, b) => a.o - b.o || (a.o === 0 ? a.hel - b.hel : 0) || a.s.localeCompare(b.s) || a.hd - b.hd);
    return ud[0] || null;
  };
  const familie = () => {
    const { notes, red } = noter(F.hass);
    if (C.familie) { const pers = C.familie.personer, pe = pers.map((p, i) => S('person.person_' + (i + 1))), hj = pe.map((p) => p?.state === 'home'), inde = pers.filter((p, i) => hj[i]).map((p) => p.navn), n = pers.length;
      html(q('.an'), pe.map((p, i) => { const s = p?.attributes?.entity_picture || ''; return '<span class="' + (hj[i] ? 'hj' : '') + '">' + esc(String(pers[i].navn || '?')[0]) + (s.startsWith('/') && !s.startsWith('//') ? '<img alt="" src="' + esc(s) + '">' : '') + '</span>'; }).join(''));
      txt(q('.pe small'), !n ? '' : pe.some((p) => !ok(p?.state)) ? 'Status mangler' : inde.length === n ? ['Hjemme', 'Begge hjemme'][n - 1] || 'Alle hjemme' : !inde.length ? ['Ude', 'Begge ude'][n - 1] || 'Alle er ude' : inde.length > 2 ? inde.length + ' er hjemme' : inde.join(' og ') + ' hjemme'); }
    html(nlEl, notes.map((x) => '<button type="button" data-nav="' + esc(x.nav) + '"' + (red.includes(x) ? ' class="roed"' : '') + '>' + svg(red.includes(x) ? I.adv : I.klokke) + '<b>' + esc(x.t) + '</b><span>' + esc(x.s) + '</span></button>').join('')); if (!notes.length) nlEl.hidden = true;
    const k = q('.kl'); cls(k, 'kl' + (notes.length ? ' ny' : '') + (red.length ? ' roed' : '')); txt(k.querySelector('em'), notes.length ? String(notes.length) : '');
    const a = q('.af'), b = a.querySelector('b'), s = a.querySelector('span'), p = a.querySelector('path');
    if (red.length) { a.hidden = false; cls(a, 'af roed'); att(p, 'd', I.adv); txt(b, cut(red[0].t, 34)); txt(s, red.length > 1 ? '+' + (red.length - 1) : cut(String(red[0].s || '').replace(/^Åben i /, 'i '), 22)); a.dataset.nav = red[0].nav || ''; return; }
    const n = aftale(); cls(a, 'af'); a.hidden = !n; if (!n) return;
    att(p, 'd', I.kal); a.dataset.nav = 'gv:kalender'; txt(b, cut(n.n, 32)); txt(s, dagNavn(n.o) + (n.tid ? ' kl. ' + n.tid : ''));
  };

  /* Vejr */
  const W = { t: 0, d: null };
  const NAVN = { sunny: 'Sol', cloudy: 'Overskyet', 'clear-night': 'Klart', exceptional: 'Varsel', fog: 'Tåge', hail: 'Hagl', lightning: 'Torden', 'lightning-rainy': 'Tordenregn', partlycloudy: 'Let skyet', pouring: 'Kraftig regn', rainy: 'Regn', snowy: 'Sne', 'snowy-rainy': 'Slud', windy: 'Blæst', 'windy-variant': 'Blæst' };
  const ART = { sunny: 'klart', 'clear-night': 'klart', partlycloudy: 'skyet', windy: 'skyet', 'windy-variant': 'skyet', cloudy: 'graa', exceptional: 'graa', fog: 'tåge', hail: 'regn', rainy: 'regn', pouring: 'regn', snowy: 'sne', 'snowy-rainy': 'sne', lightning: 'torden', 'lightning-rainy': 'torden' };
  /* Farvede vejrikoner. by = der kommer regn, selv om dagen er let skyet. */
  const SKYF = 'M14 44a11 11 0 0 1 1-22 17 17 0 0 1 32-4 13 13 0 0 1 21 7 10 10 0 0 1-1 19z';
  const vejrikon = (c, nat, by) => {
    const sol = (x, y, r) => '<g class="vs" style="transform-origin:' + x + 'px ' + y + 'px"><path d="' + Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4, p = (z) => (x + Math.cos(a) * z).toFixed(1) + ' ' + (y + Math.sin(a) * z).toFixed(1); return 'M' + p(r + 4) + 'L' + p(r + 9); }).join('') + '" stroke="#ffcf5c" stroke-width="3.4" stroke-linecap="round"></path></g><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#ffd166"></circle>';
    const maane = (x, y, r) => '<path d="M' + (x + r) + ' ' + (y + r * 0.35).toFixed(1) + 'A' + r + ' ' + r + ' 0 1 1 ' + (x - r * 0.35).toFixed(1) + ' ' + (y - r) + 'A' + (r * 0.8).toFixed(1) + ' ' + (r * 0.8).toFixed(1) + ' 0 0 0 ' + (x + r) + ' ' + (y + r * 0.35).toFixed(1) + 'z" fill="#e3e9ff"></path>';
    const art = ART[c] || 'graa', delt = c === 'partlycloudy', vaad = art === 'regn' || c === 'lightning-rainy' || c === 'snowy-rainy' || (delt && by);
    let g = '';
    if (art === 'klart') g = nat ? maane(40, 34, 22) : sol(40, 35, 17);
    else {
      if (delt) g += nat ? maane(54, 20, 14) : sol(54, 20, 10);
      const vind = art === 'skyet' && !delt, f = art === 'torden' || c === 'pouring' ? '#93a4c0' : vaad && !delt ? '#aebdd6' : delt ? '#eef3fb' : '#c6d2e5';
      g += '<path d="' + SKYF + '" fill="' + f + '" transform="translate(' + (delt ? '-4 6' : vind || art === 'tåge' ? '0 -8' : '0 0') + ')"></path>';
      const y = delt ? 56 : 50, xs = art === 'torden' ? [22, 58] : delt ? [22, 38] : c === 'pouring' ? [18, 31, 44, 57] : [24, 38, 52];
      if (vaad) g += xs.map((x, i) => c === 'hail' ? '<circle class="vd" cx="' + (x - 1) + '" cy="' + (y + 6) + '" r="3.6" fill="#dcebff" style="animation-delay:-' + i * 0.4 + 's"></circle>' : c === 'snowy-rainy' && i === 1 ? '' : '<path class="vd" d="M' + x + ' ' + y + 'l-3 ' + (c === 'pouring' ? 12 : 9) + '" stroke="#7fb8ff" stroke-width="4" stroke-linecap="round" style="animation-delay:-' + (i * 0.4).toFixed(1) + 's"></path>').join('');
      if (art === 'sne') g += (c === 'snowy' ? xs : [38]).map((x, i) => '<path class="vd" d="M' + x + ' ' + (y + 1) + 'v9M' + (x - 4) + ' ' + (y + 3.2) + 'l8 4.600M' + (x + 4) + ' ' + (y + 3.2) + 'l-8 4.600" stroke="#ffffff" stroke-width="2.200" stroke-linecap="round" style="animation-delay:-' + (i * 0.4).toFixed(1) + 's"></path>').join('');
      if (art === 'torden') g += '<path class="vl" d="M42 40l-9 14h7l-4 13 13-17h-7l5-10z" fill="#ffd166"></path>';
      if (art === 'tåge') g += '<path class="vt" d="M16 47h44M24 56h40" stroke="#c6d2e5" stroke-width="4" stroke-linecap="round"></path>';
      if (vind) g += '<path class="vt" d="M14 48h36a6 6 0 1 0-6-6M22 58h38" fill="none" stroke="#a9cdfb" stroke-width="4" stroke-linecap="round"></path>';
    }
    return '<svg viewBox="0 0 80 70" aria-hidden="true">' + g + '</svg>'; };
  const IV = { vind: 'M3 9h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 17h7a2.5 2.5 0 1 1-2.5 2.5', draabe: 'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z', op: 'M4 18h16M7 18a5 5 0 0 1 10 0M12 4v5M9 6.5L12 4l3 2.5', ned: 'M4 18h16M7 18a5 5 0 0 1 10 0M12 4v5M9 6.5L12 9l3-2.5' };
  const solen = () => { const a = S('sun.sun')?.attributes || {}; const e = Number(a.elevation); const h = new Date().getHours(); const el = Number.isFinite(e) ? e : (h > 8 && h < 16 ? 20 : -20);
    return { el, op: a.next_rising ? new Date(a.next_rising) : null, ned: a.next_setting ? new Date(a.next_setting) : null, tid: el > 4 ? 'dag' : el > -7 ? (h < 12 ? 'morgen' : 'aften') : h >= 12 && h < 22 ? 'aften' : 'nat' }; };
  /* Vind regnes om til m/s, uanset hvad vejrtjenesten melder */
  const ms = (v, u) => v === null ? null : /km/.test(u) ? v / 3.6 : /mph/.test(u) ? v * 0.447 : /kn/.test(u) ? v * 0.514 : /ft/.test(u) ? v * 0.305 : v;
  const vejr = () => {
    const w = S('weather.vejr'), c = w?.state, art = ART[c] || 'graa', s = solen(), moerk = s.el < -1, a = w?.attributes || {}, vu = String(a.wind_speed_unit || 'm/s');
    if (w && F.hass.callWS && Date.now() - W.t > 1200000) { W.t = Date.now(); F.hass.callWS({ type: 'call_service', domain: 'weather', service: 'get_forecasts', target: { entity_id: 'weather.vejr' }, service_data: { type: 'daily' }, return_response: true })
      .then((r) => { W.d = r?.response?.['weather.vejr']?.forecast || null; F.snart(); }).catch(() => { W.t = Date.now() - 1140000; }); }
    html(q('.wi'), vejrikon(c, moerk));
    txt(q('.tp'), ok(c) ? dec(number(a.temperature), 1) + '°' : '—'); txt(q('.vt'), NAVN[c] || 'Ingen data');
    const d = (W.d || []).filter((x) => isoDag(new Date(x.datetime)) >= isoDag(new Date())).slice(0, 6);
    txt(q('.vm'), d.length ? 'Maks. ' + Math.round(d[0].temperature) + '°' + (number(d[0].templow) === null ? '' : ' · min. ' + Math.round(d[0].templow) + '°') : 'Vind ' + dec(ms(number(a.wind_speed), vu)) + ' m/s');
    /* Et kort for hver dag. Vinden bliver gul ved hård vind (fra 10,8 m/s). */
    if (d.length) html(q('.dgs'), d.map((x, i) => { const o = dOff(isoDag(new Date(x.datetime))), nv = o === 0 ? 'I dag' : stor(new Date(x.datetime).toLocaleDateString('da-DK', { weekday: 'short' }).slice(0, 3)), mm = number(x.precipitation) || 0, v = ms(number(x.wind_speed), vu), haard = v !== null && v >= 10.8;
      return '<span class="dg' + (o === 0 ? ' idag' : '') + '" style="animation-delay:' + (0.08 + i * 0.05).toFixed(2) + 's"><b class="n">' + nv + '</b><span class="di">' + vejrikon(x.condition, false, mm >= 1) + '</span><span class="x">' + Math.round(x.temperature) + '°</span><span class="l">' + (number(x.templow) === null ? '' : Math.round(x.templow) + '°') + '</span><span class="m' + (mm < 0.05 ? ' toer' : '') + '">' + (mm < 0.05 ? 'Tørt' : svg(IV.draabe) + dec(mm, mm % 1 ? 1 : 0) + ' mm') + '</span><span class="v' + (haard ? ' haard' : '') + '">' + (v === null ? '' : svg(IV.vind) + dec(v) + ' m/s') + '</span></span>'; }).join(''));
    const vi = ms(number(a.wind_speed), vu), gu = ms(number(a.wind_gust_speed), vu), fu = number(a.humidity), maerke = (ic, t, efter) => '<span>' + svg(ic) + '<b>' + t + '</b>' + (efter || '') + '</span>';
    html(q('.vc'), (vi === null ? '' : maerke(IV.vind, dec(vi) + ' m/s', gu === null ? '' : 'stød ' + dec(gu))) + (fu === null ? '' : maerke(IV.draabe, dec(fu) + ' %')) + (s.op ? maerke(IV.op, kl(s.op)) : '') + (s.ned ? maerke(IV.ned, kl(s.ned)) : ''));
    scene(art, s.tid, moerk, c, ms(number(a.wind_speed), vu) || 0);
  };

  /* Højtider i topbilledet. De bevægelige dage regnes ud fra påskedag, så intet skal rettes til år for år. */
  const paaskedag = (y) => { const f = Math.floor, a = y % 19, b = f(y / 100), c = y % 100, h = (19 * a + b - f(b / 4) - f((8 * b + 13) / 25) + 15) % 30, l = (32 + 2 * (b % 4) + 2 * f(c / 4) - h - c % 4) % 7, m = f((a + 11 * h + 19 * l) / 433), n = f((h + l - 7 * m + 90) / 25); return new Date(y, n - 1, (h + l - 7 * m + 33 * n + 19) % 32, 12); };
  /* Fødselsdage: heldagsaftaler i familiens kalender, der hedder noget med fødselsdag. "Til fødselsdag hos ..." tæller ikke, og en hel klasses fødselsdage i samme kalender regnes ikke med. */
  const foedselsdag = () => { const i0 = isoDag(new Date()); return (C.foedselsdage ? cal('calendar.foedselsdage', 14) : []).concat(C.kalendere.flatMap((id) => cal(id, 14)).filter((e) => /fødselsdag/i.test(e.summary) && !/fødselsdagsfest|(^|\s)(til|hos|ved|holder|fest)(\s|$)/i.test(e.summary))).some((e) => e.start.length === 10 && e.start <= i0 && (e.end ? e.end > i0 : e.start === i0)); };
  const hoejtid = () => {
    const d = new Date(), y = d.getFullYear(), t = d.getHours(), mi = d.getMinutes(), md = (d.getMonth() + 1) * 100 + d.getDate(), midt = new Date(y, d.getMonth(), d.getDate(), 12), o = Math.round((midt - paaskedag(y)) / 86400000), f = {};
    if ((md === 1231 && t >= 18) || (md === 101 && t < 2)) f.nytaar = (md === 1231 && t === 23 && mi >= 55) || (md === 101 && t === 0 && mi < 30) ? 2 : 1;
    if (md === 214) f.valentin = 1;
    if (o === -49) f.fastelavn = 1;
    if (o >= -7 && o <= 1) f.paaske = 1;
    if (o === 49 || o === 50) f.pinse = t < 12 ? 2 : 1;
    if (md === 605) f.flag = 1;
    if (md === 623 && t >= 18) f.sankthans = 1;
    if (md >= 1024 && md <= 1031) f.halloween = 1;
    if (md === 1110) f.morten = 1;
    if (md >= 1127 && md <= 1224 && d.getDay() === 0) f.advent = 4 - Math.floor((new Date(y, 11, 24, 12) - midt) / 604800000 + 0.01);
    if (md === 1213) f.lucia = 1;
    if (foedselsdag()) { f.flag = 1; f.balloner = 1; }
    return f;
  };

  /* Topbilledet: lag, der kun flyttes og tones, så grafikkortet klarer det meste */
  let sKey = '';
  const scene = (v, t, moerk, c, vind) => {
    const nu = new Date(), jul = nu.getMonth() === 11 && nu.getDate() < 27, FE = hoejtid(), oppe = FE.flag && !moerk && nu.getHours() >= 8, fv = FE.flag ? (vind < 4 ? 0 : vind < 9 ? 1 : 2) : 0, storm = v === 'torden' || vind > 11, kraft = c === 'pouring' || v === 'torden';
    const key = [v, t, moerk, jul, storm, kraft, JSON.stringify(FE), oppe, fv].join('|'); if (key === sKey) return; sKey = key;
    let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    const graa = ['graa', 'regn', 'sne', 'torden'].includes(v), sne = v === 'sne', mork = t === 'nat' || t === 'aften';
    const SK = { dag: [['#2a66ad', '#5f9fd8', '#b9dcf2'], ['#46586f', '#6f8297', '#a3b0bd']], aften: [['#14224a', '#5a4a75', '#d99a86'], ['#16203a', '#3a4160', '#85707f']], nat: [['#070e22', '#13224a', '#2f3e6c'], ['#0b1222', '#1b2640', '#35415d']], morgen: [['#3f5480', '#9a869c', '#ecc7ab'], ['#46536c', '#77798b', '#b3a5a3']] }[t][graa ? 1 : 0];
    const L = { dag: ['#7698b9', '#456f70', '#6ea6cf', '#2c5040', '#1c3a31', '#e8f4ff', '#38615a'], aften: ['#5d557a', '#343b5e', '#6c6688', '#131c34', '#0d1529', '#f3c9a6', '#232c4a'], nat: ['#26335a', '#182342', '#2b3a64', '#0b1328', '#070d1d', '#a9bfe8', '#111a33'], morgen: ['#8a87a0', '#56637c', '#a79fae', '#2a3a48', '#1d2b38', '#fbe3cd', '#45536a'] }[t];
    const C = (k, o) => sne ? o[t] : L[k];
    const fjern = C(0, { dag: '#c3d2e2', aften: '#7f86a8', nat: '#56658f', morgen: '#c9c6d2' }), midt = C(1, { dag: '#a7bccf', aften: '#636f98', nat: '#3d4c78', morgen: '#aab4c6' }), bred = C(3, { dag: '#e6eef6', aften: '#8f9dc0', nat: '#6478a4', morgen: '#d9dde6' });
    const X = (inner, st, cl) => '<svg class="full ' + (cl || '') + '" viewBox="0 0 1920 268" preserveAspectRatio="xMidYMax slice" style="' + (st || '') + '">' + inner + '</svg>';
    const tree = (x, y, h) => { const n = 9; let v = '', o = ''; for (let i = 1; i <= n; i++) { const a = y - h + h * 0.93 * i / n, w = h * (0.016 + 0.0135 * i) * (i % 2 ? 1 : 0.86), k = w * 0.46; v += 'L' + (x + w).toFixed(1) + ' ' + a.toFixed(1) + 'L' + (x + k).toFixed(1) + ' ' + (a - h * 0.012).toFixed(1); o = 'L' + (x - k).toFixed(1) + ' ' + (a - h * 0.012).toFixed(1) + 'L' + (x - w).toFixed(1) + ' ' + a.toFixed(1) + o; } return 'M' + x + ' ' + (y - h).toFixed(1) + v + 'L' + (x + 2) + ' ' + y + 'H' + (x - 2) + o + 'z'; };
    const T = [[14, 226, 104], [44, 226, 70], [400, 224, 74], [436, 228, 100], [474, 230, 72], [520, 238, 86], [560, 240, 116], [606, 242, 84], [650, 244, 62], [1168, 214, 64], [1186, 212, 82], [1216, 208, 120], [1234, 207, 104], [1419, 207, 62], [1540, 212, 92], [1580, 214, 118], [1626, 212, 80], [1690, 210, 100], [1738, 208, 72], [1786, 206, 112], [1836, 204, 86], [1884, 202, 104]];
    const B = Array.from({ length: 34 }, (_, i) => [i * 58 + Math.round(rnd() * 26), 194, 20 + Math.round(rnd() * 20)]).filter((b) => (b[0] > 400 && b[0] < 640) || b[0] > 1180);
    const ly = moerk ? 66 : t === 'aften' ? 82 : t === 'morgen' ? 120 : 66, lf = moerk ? (FE.halloween ? '#ffab57' : '#eef3ff') : t === 'dag' ? '#ffe08a' : '#ffe3b0';
    const an = (n, s, e) => 'animation:' + n + ' ' + s + 's ' + (e || 'ease-in-out infinite alternate') + ';';
    let h = '';
    /* Højtidernes figurer: hver er sit eget lille lag. pos regner i samme koordinater som resten af billedet. */
    const dm = { dag: 1, morgen: 0.78, aften: 0.62, nat: 0.52 }[t], tn = (c) => '#' + [1, 3, 5].map((i, k) => Math.round(parseInt(c.slice(i, i + 2), 16) * dm + [10, 18, 44][k] * (1 - dm)).toString(16).padStart(2, '0')).join('');
    const pos = (x, y, w, b) => 'left:' + (x / 19.2).toFixed(3) + '%;top:' + (y / 2.68).toFixed(3) + '%;width:' + (w / 19.2).toFixed(3) + '%;height:' + (b / 2.68).toFixed(3) + '%;';
    const A = (x, y, w, b, inner, s) => '<svg class="mv" viewBox="0 0 ' + w + ' ' + b + '" style="' + pos(x, y, w, b) + 'overflow:visible;' + (s || '') + '">' + inner + '</svg>';
    const ALT = 'left:0;top:0;width:100%;height:100%;overflow:visible;';
    const G = (x, y, w, b, inner, s) => '<i class="mv" style="' + pos(x, y, w, b) + (s || '') + '">' + inner + '</i>';
    const I2 = (w, b, inner, s) => '<svg class="mv" viewBox="0 0 ' + w + ' ' + b + '" style="' + ALT + (s || '') + '">' + inner + '</svg>';
    /* Går fra højre kant hen foran huset og ud ved søen */
    const gaar = (w, b, fod, sek, inner, s, forsk) => G(1930, fod - b, w, b, I2(w, b, inner, s), '--gx:' + (-Math.round((940 + (forsk || 0)) / w * 100)) + '%;' + an('fe-gaa', sek, 'linear infinite'));
    const skin = (id, c, o) => '<radialGradient id="' + id + '"><stop offset="0" stop-color="' + c + '" stop-opacity="' + o + '"></stop><stop offset="1" stop-color="' + c + '" stop-opacity="0"></stop></radialGradient>';
    /* Stof i vinden: 40 billeder tegnes én gang på en strimmel, som grafikkortet skubber forbi et vindue. Det koster ingen regnekraft bagefter. */
    const stof = (x0, y0, W, H, sek, a, fald, farver, kors) => { const N = 40, C2 = W + 4, kx = 7.2 / W, xs = [0, 1, 2, 3, 4, 5].map((i) => W * i / 5), n1 = (n) => n.toFixed(1); let ud = ['', '', ''];
      for (let p = 0; p < N; p++) { const ph = p * 2 * Math.PI / N, f = (x) => (0.6 + a * x / W) * Math.sin(kx * x - ph) + fald * (x / W) * (x / W), P3 = (x) => n1(x + p * C2);
        const kant = (yt, ryk, start) => { const F3 = (x) => f(x) + yt(x), g = (x) => F3(x + 0.5) - F3(x - 0.5), X5 = ryk ? xs.slice().reverse() : xs; let s = (start ? 'M' : 'L') + P3(X5[0]) + ' ' + n1(F3(X5[0])); for (let i = 1; i < 6; i++) { const u = X5[i - 1], w = X5[i], q3 = (w - u) / 3; s += 'C' + P3(u + q3) + ' ' + n1(F3(u) + q3 * g(u)) + ' ' + P3(w - q3) + ' ' + n1(F3(w) - q3 * g(w)) + ' ' + P3(w) + ' ' + n1(F3(w)); } return s; };
        ud[0] += kant(H[0], 0, 1) + kant(H[3], 1, 0) + 'z'; ud[1] += kant(H[1], 0, 1) + kant(H[2], 1, 0) + 'z';
        if (kors) { const l = W * 12 / 37, r2 = W * 16 / 37; ud[2] += 'M' + P3(l) + ' ' + n1(f(l) + H[0](l)) + 'L' + P3(r2) + ' ' + n1(f(r2) + H[0](r2)) + 'L' + P3(r2) + ' ' + n1(f(r2) + H[3](r2)) + 'L' + P3(l) + ' ' + n1(f(l) + H[3](l)) + 'z'; } }
      return G(x0, y0 - 12, C2, 104, '<svg class="mv" viewBox="0 -12 ' + N * C2 + ' 104" preserveAspectRatio="none" style="left:0;top:0;width:' + N * 100 + '%;height:100%;' + an('fe-film', sek, 'steps(' + N + ') infinite') + '"><path d="' + ud[0] + '" fill="' + farver[0] + '"></path><path d="' + ud[1] + ud[2] + '" fill="' + farver[1] + '"></path></svg>', 'overflow:hidden;'); };
    let bag = '', foran = '';
    if ((mork || moerk) && moerk && !graa && v !== 'tåge') { for (const k of [0, 1, 2]) h += X(Array.from({ length: 13 }, () => '<circle cx="' + Math.round(rnd() * 1900) + '" cy="' + Math.round(rnd() * 104) + '" r="' + (0.9 + rnd() * 1.5).toFixed(1) + '" fill="#f2f6ff"></circle>').join(''), an('sc-tw', 2.2 + k * 1.1) + 'animation-delay:-' + k + 's', 'mv');
      h += X('<path d="M1010 24l74-24" stroke="#f2f6ff" stroke-width="2.4" stroke-linecap="round"></path>', 'opacity:0;' + an('sc-skud', 13, 'linear infinite'), 'mv'); }
    if (!graa) { const danser = FE.pinse === 2 && !moerk, h0 = h; h = ''; h += X('<defs><radialGradient id="fsg"><stop offset="0" stop-color="' + lf + '" stop-opacity=".75"></stop><stop offset="1" stop-color="' + lf + '" stop-opacity="0"></stop></radialGradient></defs><circle cx="1140" cy="' + ly + '" r="118" fill="url(#fsg)"></circle>', an('sc-glow', 5), 'mv');
      if (!moerk && t === 'dag') { let s = ''; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, x = Math.cos(a), y = Math.sin(a); s += 'M' + (1140 + x * 44).toFixed(1) + ' ' + (ly + y * 44).toFixed(1) + 'L' + (1140 + x * 56).toFixed(1) + ' ' + (ly + y * 56).toFixed(1); } h += X('<path d="' + s + '" stroke="#ffe6a6" stroke-width="5" stroke-linecap="round" opacity=".75"></path>', 'transform-origin:59.375% ' + (ly / 2.68).toFixed(2) + '%;' + an('fs-spin', 60, 'linear infinite'), 'mv'); }
      h += X('<circle cx="1140" cy="' + ly + '" r="31" fill="' + lf + '"></circle>' + (moerk ? '<circle cx="1131" cy="' + (ly - 7) + '" r="6" fill="#d3dcf0"></circle><circle cx="1150" cy="' + (ly + 9) + '" r="8" fill="#d9e1f3"></circle><circle cx="1147" cy="' + (ly - 13) + '" r="4" fill="#d9e1f3"></circle>' : ''));
      if (FE.halloween) h = h.replace(/#d3dcf0|#d9e1f3/g, '#e98a35');
      h = h0 + (danser ? '<i class="mv" style="' + ALT + 'transform-origin:59.375% ' + (ly / 2.68).toFixed(1) + '%;' + an('fe-dans', 3.6, 'ease-in-out infinite') + '">' + h + '</i>' : h); }
    const sky = graa ? [[420, 6, 2.1, 0.9], [640, -14, 1.7, 0.8], [820, 14, 2.3, 0.95], [1080, -10, 2, 0.85], [1330, 8, 2.3, 0.95], [1600, -12, 2.1, 0.9], [120, -8, 2.2, 0.8]] : v === 'skyet' ? [[700, 22, 1.5, 0.85], [980, 34, 2, 0.9], [1240, 14, 1.4, 0.75], [1540, 26, 1.7, 0.8], [240, 16, 1.6, 0.6]] : [[820, 34, 0.9, 0.4], [1330, 22, 1.1, 0.45]];
    const sf = graa ? { dag: '#5d6e82', aften: '#2a3350', nat: '#1a2540', morgen: '#69718a' }[t] : { dag: '#f3f8fd', aften: moerk ? '#57507c' : '#c78f94', nat: '#3a4a78', morgen: '#f1d8cd' }[t];
    const grp = [[], [], []]; sky.forEach((c, i) => grp[i % 3].push('<g transform="translate(' + c[0] + ' ' + c[1] + ') scale(' + c[2] + ')"><path d="M22 60a24 24 0 0 1 4-47 36 36 0 0 1 66-9 28 28 0 0 1 48 13 22 22 0 0 1 2 43z" fill="' + sf + '" opacity="' + c[3] + '"></path></g>'));
    grp.forEach((g, i) => { if (g.length) h += X(g.join(''), an('sc-drift', storm ? 10 + i * 2 : 26 + i * 7) + 'animation-delay:-' + i * 6 + 's;' + (i === 1 ? 'animation-direction:alternate-reverse' : ''), 'mv'); });
    if (v === 'klart' && !moerk) h += X('<path d="M930 74q8-8 14 0q7-8 14 0M966 62q7-7 12 0q6-7 12 0M1000 78q6-6 10 0q5-6 10 0" fill="none" stroke="#1d2b40" stroke-width="2.6" stroke-linecap="round"></path>', an('sc-fugl', 26), 'mv');
    /* Nytår: fyrværkeri bag bakkerne med genskin i søen */
    if (FE.nytaar) { const FA = [['#ffd76a', '#fff3c4'], ['#ff7d8c', '#ffd1d6'], ['#7fd0ff', '#e2f5ff'], ['#9df0b0', '#eafff0'], ['#d9a2ff', '#f5e6ff'], ['#ffb066', '#fff0d9']], st2 = FE.nytaar === 2;
      const SP = [[1010, 58, 52], [1250, 44, 46], [1395, 62, 40], [945, 84, 34], [1125, 36, 58], [1330, 26, 36], [640, 30, 40], [330, 40, 44], [1070, 96, 30], [1200, 76, 34], [1430, 28, 44], [975, 28, 40], [1160, 104, 26], [1560, 26, 40], [820, 30, 36], [1290, 88, 30]];
      SP.slice(0, st2 ? 16 : 8).forEach((p, i) => { const [x, y, ra] = p, c = FA[i % 6], sek = st2 ? 3 + (i % 5) * 0.45 : 5 + (i % 4) * 1.1, fo = 'animation-delay:-' + (sek * ((i * 0.37) % 1)).toFixed(2) + 's', n = ra > 38 ? 18 : 14; let s1 = '', s2 = '';
        for (let k = 0; k < n; k++) { const a2 = k * 2 * Math.PI / n + i, cs = Math.cos(a2), sn = Math.sin(a2), L1 = ra * (k % 2 ? 0.96 : 0.76); s1 += 'M' + (ra + cs * L1 * 0.42).toFixed(1) + ' ' + (ra + sn * L1 * 0.42).toFixed(1) + 'L' + (ra + cs * L1 * 0.9).toFixed(1) + ' ' + (ra + sn * L1 * 0.9).toFixed(1); s2 += '<circle cx="' + (ra + cs * L1).toFixed(1) + '" cy="' + (ra + sn * L1).toFixed(1) + '" r="' + (k % 2 ? 2.4 : 1.8) + '"></circle>'; }
        bag += A(x - 1.5, y - 8, 3, 18, '<path d="M1.500 0V18" stroke="#ffe9b8" stroke-width="2.4" stroke-linecap="round"></path>', '--ry:' + Math.round((196 - y) / 18 * 100) + '%;opacity:0;' + an('fe-raket', sek, 'ease-out infinite') + fo);
        bag += A(x - ra, y - ra, ra * 2, ra * 2, '<defs>' + skin('fn' + i, c[0], 0.42) + '</defs><circle cx="' + ra + '" cy="' + ra + '" r="' + ra + '" fill="url(#fn' + i + ')"></circle><path d="' + s1 + '" stroke="' + c[0] + '" stroke-width="2" stroke-linecap="round"></path><g fill="' + c[1] + '">' + s2 + '</g>', 'opacity:0;' + an('fe-brag', sek, 'cubic-bezier(0.15, 0.7, 0.3, 1) infinite') + fo);
        if (x > 700 && x < 1190) foran += A(x - 60, 197, 120, 34, '<defs>' + skin('fr' + i, c[0], 0.75) + '</defs><ellipse cx="60" cy="14" rx="' + (ra + 6) + '" ry="12" fill="url(#fr' + i + ')"></ellipse><path d="M34 10h30M50 17h38M40 24h26" stroke="' + c[1] + '" stroke-width="1.8" stroke-linecap="round" opacity=".7"></path>', 'opacity:0;' + an('fe-genskin', sek, 'linear infinite') + fo); }); }
    h += bag;
    h += X('<path d="M0 160L160 128 300 150 470 108 620 140 760 116 900 150 1040 104Q1120 84 1190 108L1330 148 1480 112 1640 142 1780 110 1920 138V210H0z" fill="' + fjern + '"></path><path d="M0 176Q240 140 520 172T1000 176T1440 160T1920 168V216H0z" fill="' + midt + '"></path><rect y="196" width="1920" height="60" fill="' + L[2] + '"></rect>');
    h += X('<path d="M760 206h70M900 212h120M1080 206h84M680 218h96M1010 222h70" stroke="' + L[5] + '" stroke-width="2.4" stroke-linecap="round"></path>', an('sc-shim', 4), 'mv') + X('<path d="M840 216h52M1040 214h60M720 210h34M960 228h84" stroke="' + L[5] + '" stroke-width="2.4" stroke-linecap="round"></path>', an('sc-shim', 5.4) + 'animation-direction:alternate-reverse', 'mv');
    const sway = 'transform-origin:50% 84%;' + (storm ? an('sc-storm', 1.4) : an('sc-sway', 5));
    const lyst = mork || moerk || t === 'morgen';
    const HX = (x) => +(1240 + (x - 362) * 0.54).toFixed(1), HY = (y) => +(200 + (y - 364) * 0.54).toFixed(1), pt = (l) => l.map((p) => HX(p[0]) + ' ' + HY(p[1])).join('L'), po = (l, f) => '<path d="M' + pt(l) + 'z" fill="' + f + '"></path>', bx = (x1, y1, x2, y2, f) => po([[x1, y1], [x2, y1], [x2, y2], [x1, y2]], f);
    const P = { dag: ['#d8cfbd', '#bfb39d', '#343a4a', '#2a2f3d', '#9cc0d8', '#f3efe6', '#4a3b33'], morgen: ['#8d8488', '#7a6f73', '#2b3040', '#232836', '#ffdf9e', '#6d5c4a', '#2c2529'], aften: ['#57524f', '#4a3f35', '#10172a', '#0c1222', '#ffd98c', '#7a5c33', '#151a2a'], nat: ['#474549', '#3d352f', '#0b1122', '#080d1b', '#ffd98c', '#75572f', '#0f1322'] }[t];
    const tag = sne ? { dag: '#f1f6fc', morgen: '#dfe3ee', aften: '#c9d3ea', nat: '#aebbdc' }[t] : P[2], gavl = sne ? { dag: '#dbe5f0', morgen: '#c6ccdc', aften: '#a9b5d3', nat: '#8d9cc4' }[t] : P[3];
    const rude = (x1, y1, x2, y2, k, m) => { let g = bx(x1, y1, x2, y2, P[4]), d = ''; for (let i = 1; i < k; i++) { const x = x1 + (x2 - x1) * i / k; d += 'M' + pt([[x, y1], [x, y2]]); } for (let i = 1; i < m; i++) { const y = y1 + (y2 - y1) * i / m; d += 'M' + pt([[x1, y], [x2, y]]); } return g + '<path d="' + d + '" stroke="' + P[5] + '" stroke-width="1.3"></path>'; };
    const huset = bx(484, 192, 509, 214, P[3]) + bx(654, 268, 670, 282, P[3])
      + bx(598, 316, 731, 369, P[1]) + bx(372, 274, 486, 364, P[0]) + bx(485, 274, 606, 364, P[1])
      + rude(385, 302, 412, 341, 2, 3) + rude(446, 302, 473, 341, 2, 3) + rude(507, 302, 534, 341, 2, 3) + rude(550, 302, 578, 341, 2, 3) + rude(599, 335, 613, 360, 2, 2) + rude(632, 335, 651, 360, 2, 2) + rude(669, 335, 684, 360, 2, 2) + rude(704, 335, 720, 360, 2, 2)
      + bx(417, 305, 437, 364, P[6]) + bx(617, 336, 628, 368, P[6])
      + po([[594, 321], [609, 275], [701, 275], [736, 321]], tag) + po([[362, 281], [405, 204], [540, 204], [545, 195], [612, 281]], tag) + po([[485, 281], [545, 195], [612, 281]], gavl) + bx(533, 257, 553, 278, P[4]);
    /* Varmt skær omkring vinduerne og små lamper langs stien, når det er mørkt */
    const skaer = lyst ? '<defs><radialGradient id="fsv"><stop offset="0" stop-color="#ffb84d" stop-opacity=".55"></stop><stop offset="1" stop-color="#ffb84d" stop-opacity="0"></stop></radialGradient></defs>' + [[398, 322, 26], [460, 322, 26], [521, 322, 28], [564, 322, 28], [543, 268, 16], [642, 348, 20], [606, 348, 15], [677, 348, 16], [712, 348, 15]].map((g) => '<circle cx="' + HX(g[0]) + '" cy="' + HY(g[1]) + '" r="' + g[2] + '" fill="url(#fsv)"></circle>').join('') : '';
    const jord = (x) => { const [a, b, c, d, e, f] = x < 1200 ? [960, 240, 1080, 224, 1200, 202] : x < 1430 ? [1200, 202, 1300, 188, 1430, 196] : [1430, 196, 1660, 210, 1920, 194]; let k = 0; for (let i = 0; i <= 40; i++) { const u = i / 40, X1 = a * (1 - u) * (1 - u) + 2 * c * u * (1 - u) + e * u * u; if (X1 <= x) k = u; } return b * (1 - k) * (1 - k) + 2 * d * k * (1 - k) + f * k * k; };
    const lampe = (l) => l.map((x) => { const y = jord(x) - 3; return '<circle cx="' + x + '" cy="' + y.toFixed(1) + '" r="9" fill="url(#fsl)"></circle><circle cx="' + x + '" cy="' + y.toFixed(1) + '" r="2.7" fill="#ffe3a8"></circle>'; }).join('');
    const LG = '<defs><radialGradient id="fsl"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".7"></stop><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"></stop></radialGradient></defs>';
    h += X('<path d="' + B.map((b) => tree(...b)).join('') + '" fill="' + L[6] + '"></path><path d="M0 212Q200 194 420 220Q700 246 960 240Q1080 224 1200 202Q1300 188 1430 196Q1660 210 1920 194V268H0z" fill="' + bred + '"></path>' + huset + '<g fill="' + (mork ? '#05091a' : '#2b3442') + '"><path d="M1457 203q1-9 14-11l10-8q14-5 27 0l11 8q11 1 13 11z"></path><circle cx="1473" cy="204" r="5"></circle><circle cx="1517" cy="204" r="5"></circle></g>');
    if (skaer) h += X(skaer, an('sc-glow', 4.5), 'mv') + X(LG + lampe([1101, 1178, 1448, 1590, 1642]), an('sc-tw', 3.4), 'mv') + X(LG + lampe([1073, 1112, 1383, 1557, 1633, 1674]), an('sc-tw', 4.6) + 'animation-delay:-2s', 'mv');
    if (!FE.valentin) for (const k of [0, 2, 4]) h += X('<circle cx="1313" cy="104" r="7" fill="#cfd6e2"></circle>', 'opacity:0;transform-origin:68.385% 38.806%;' + an('sc-roeg', 6, 'ease-out infinite') + 'animation-delay:-' + k + 's', 'mv');
    if (jul) { const jf = ['#ff7a6b', '#ffd36b', '#7fe0a8', '#7fb8ff'], pk = []; const kant2 = (a, b, n) => { for (let i = 0; i < n; i++) pk.push([a[0] + (b[0] - a[0]) * (i + 0.5) / n, a[1] + (b[1] - a[1]) * (i + 0.5) / n]); };
      kant2([364, 283], [485, 283], 7); kant2([485, 281], [545, 196], 6); kant2([545, 196], [612, 281], 6); kant2([596, 323], [736, 323], 8);
      for (let k = 0; k < 4; k++) h += X(pk.filter((_, i) => i % 4 === k).map((p) => '<circle cx="' + HX(p[0]) + '" cy="' + HY(p[1]) + '" r="2.500" fill="' + jf[k] + '"></circle>').join(''), an('sc-tw', 1.1) + 'animation-delay:-' + k * 0.55 + 's', 'mv'); }
    h += X('<path d="' + T.map((b) => tree(...b)).join('') + '" fill="' + L[4] + '"></path>', sway, 'mv');
    /* Valentinsdag: røgen bliver til hjerter */
    if (FE.valentin) [['#ff6f8d', 0], ['#ff9db0', 1.7], ['#e8476c', 3.4], ['#ffc2cd', 5.1]].forEach((x) => { foran += A(1303, 86, 20, 19, '<path d="M10 18C2 11.500 0 8 0 5.200A5 5 0 0 1 10 3.400A5 5 0 0 1 20 5.200C20 8 18 11.500 10 18z" fill="' + x[0] + '"></path>', 'opacity:0;' + an('fe-hjerte', 6.8, 'linear infinite') + 'animation-delay:-' + x[1] + 's'); });
    const VF = ['#e8505b', '#f6c445', '#3fa7d6', '#59b872', '#f08a3c'];
    /* Træer: hver gren er en flade, der bliver smallere udad og deler sig i mindre grene */
    const sr = (n) => () => (n = (n * 16807) % 2147483647) / 2147483647, r1 = (n) => n.toFixed(1);
    const flade = (P, w, w2) => { const [a, b, c] = P, nv = (p, q3) => { const dx = q3[0] - p[0], dy = q3[1] - p[1], l = Math.hypot(dx, dy) || 1; return [-dy / l, dx / l]; }, n0 = nv(a, b), n1 = nv(a, c), n2 = nv(b, c), wm = (w + w2) / 2, pk = (p, n, k) => r1(p[0] + n[0] * k / 2) + ' ' + r1(p[1] + n[1] * k / 2);
      return 'M' + pk(a, n0, w) + 'Q' + pk(b, n1, wm) + ' ' + pk(c, n2, w2) + 'A' + r1(w2 / 2) + ' ' + r1(w2 / 2) + ' 0 0 0 ' + pk(c, n2, -w2) + 'Q' + pk(b, n1, -wm) + ' ' + pk(a, n0, -w) + 'z'; };
    const gren = (x, y, v, l, w, d, R, ud, op) => { const v2 = v + (R() - 0.5) * 0.55, m = [x + Math.cos(v) * l * 0.5, y + Math.sin(v) * l * 0.5], e = [m[0] + Math.cos(v2) * l * 0.5, m[1] + Math.sin(v2) * l * 0.5], w2 = Math.max(0.7, w * 0.68); ud.push([flade([[x, y], m, e], w, w2), w, [x, y], m, e, w2]);
      if (!d) return; const n = R() > 0.62 ? 3 : 2, sp = 0.42 + R() * 0.28; for (let i = 0; i < n; i++) { const q3 = n === 2 ? (i ? 1 : -1) : i - 1, vn = v2 + q3 * sp + (R() - 0.5) * 0.25; gren(e[0], e[1], vn + (-Math.PI / 2 - vn) * op, l * (0.68 + R() * 0.2), w2 * (n === 3 && i === 1 ? 0.95 : 0.82), d - 1, R, ud, op); }
      if (d > 1 && R() > 0.35) gren(m[0], m[1], v + (R() > 0.5 ? 0.9 : -0.9), l * 0.5, w * 0.35, Math.min(1, d - 2), R, ud, op); };
    /* Fastelavn: tønde i et bart træ og vimpler hen til huset */
    if (FE.fastelavn) { const R = sr(41), g = [], bark = tn('#5d4231'), lys = tn('#8f6a4c'), mk = tn('#3f2b20');
      const st1 = [[1060, 240], [1056, 212], [1061, 182]], st2 = [[1061, 182], [1064, 164], [1060, 148]], ar = [[1059, 184], [1040, 160], [1006, 153]], ar2 = [[1006, 153], [990, 150], [972, 156]];
      gren(1060, 149, -1.95, 25, 7.6, 4, R, g, 0.06); gren(1061, 150, -1.2, 27, 8, 4, R, g, 0.06); gren(1062, 170, -0.55, 27, 7, 3, R, g, 0.14); gren(973, 156, 2.75, 12, 2.6, 2, R, g, 0.05); gren(1028, 157, -1.85, 17, 3.2, 2, R, g, 0.05); gren(990, 152, -2.1, 13, 2.4, 2, R, g, 0.05);
      const tyk = [flade(st1, 17, 12.5), flade(st2, 12.5, 10), flade(ar, 9.5, 6), flade(ar2, 6, 2.6)].join('') + 'M1049 232Q1046 239 1034 243Q1048 244 1058 241Q1066 246 1088 244Q1073 239 1070 230Q1060 226 1049 232z';
      const hl = g.filter((x) => x[1] > 2.4).concat([[0, 17, ...st1, 12.5], [0, 12.5, ...st2, 10]]).map((x) => { const o = x[1] * 0.26, p = (q3) => [q3[0] + o, q3[1] - o * 0.35]; return flade([p(x[2]), p(x[3]), p(x[4])], x[1] * 0.26, x[5] * 0.24); }).join('') + flade([[1056, 178], [1038, 157.500], [1006, 151.500]], 2.2, 1.4);
      foran += X('<ellipse cx="1062" cy="243" rx="44" ry="5" fill="#000000" opacity=".22"></ellipse><path d="' + tyk + g.map((x) => x[0]).join('') + '" fill="' + bark + '"></path><path d="' + hl + '" fill="' + lys + '" opacity=".75"></path><path d="M1053 236Q1050 216 1055 196M1058 230Q1055 208 1058 188M1056 172Q1059 162 1056 154" fill="none" stroke="' + mk + '" stroke-width="1.300" stroke-linecap="round" opacity=".75"></path><ellipse cx="1060.500" cy="203" rx="2.600" ry="4.200" fill="' + mk + '"></ellipse><path d="M1001 149q5 -3 8 1l-1 8q-4 2 -7 -1z" fill="' + tn('#d9c9a4') + '"></path>');
      foran += A(980, 154, 50, 78, '<path d="M25 0V24" stroke="' + tn('#d9c9a4') + '" stroke-width="2.4"></path><path d="M8 24Q-2 49 8 74H42Q52 49 42 24z" fill="' + tn('#a86f3e') + '"></path><path d="M4.500 36H45.500Q47.500 42 47.900 47H2.100Q2.500 42 4.500 36z" fill="' + tn('#e8505b') + '"></path><path d="M2.100 47H47.900Q47.800 53 46.600 59H3.400Q2.200 53 2.100 47z" fill="' + tn('#f6c445') + '"></path><path d="M17 24Q12 49 17 74M33 24Q38 49 33 74" stroke="' + tn('#7a4d28') + '" stroke-width="1.6" fill="none" opacity=".6"></path><path d="M6.600 28H43.400M6.600 70H43.400" stroke="' + tn('#59616e') + '" stroke-width="3.4"></path><path d="M16 58V42l5 5h8l5-5v16q-9 7-18 0z" fill="#15161c"></path><circle cx="21.500" cy="52" r="1.700" fill="#ffe08a"></circle><circle cx="28.500" cy="52" r="1.700" fill="#ffe08a"></circle>', 'transform-origin:50% 0;' + an('fe-sving', 1.9));
      const vimpel = (a, b, c, n) => { let d = '<path d="M' + a.join(' ') + 'Q' + b.join(' ') + ' ' + c.join(' ') + '" fill="none" stroke="' + tn('#f0ece2') + '" stroke-width="1.6"></path>'; for (let i = 0; i < n; i++) { const P1 = (u) => [0, 1].map((k) => a[k] * (1 - u) * (1 - u) + 2 * b[k] * u * (1 - u) + c[k] * u * u), p = P1((i + 0.12) / n), r1 = P1((i + 0.88) / n); d += '<path d="M' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + 'L' + r1[0].toFixed(1) + ' ' + r1[1].toFixed(1) + 'L' + ((p[0] + r1[0]) / 2).toFixed(1) + ' ' + ((p[1] + r1[1]) / 2 + 13).toFixed(1) + 'z" fill="' + tn(VF[i % 5]) + '"></path>'; } return d; };
      foran += X(vimpel([1098, 130], [1178, 178], [1262, 113], 11) + vimpel([1241, 157], [1274, 164], [1307, 157], 5) + vimpel([1366, 178], [1404, 185], [1442, 178], 6), 'transform-origin:61% 44%;' + an('sc-sway', 2.6), 'mv'); }
    /* Påske: påskeliljer, malede æg og en hare */
    if (FE.paaske) { const lilje = (x, y, k) => { let b = ''; for (let i = 0; i < 6; i++) b += '<ellipse cx="0" cy="-5.600" rx="2.900" ry="5" transform="rotate(' + i * 60 + ')" fill="' + tn(i % 2 ? '#ffe066' : '#ffd43b') + '"></ellipse>'; return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><path d="M0 0Q-1 -12 1 -24M-1 0Q-8 -8 -9 -17M1 0Q7 -7 10 -15" fill="none" stroke="' + tn('#4f9d4a') + '" stroke-width="2.400" stroke-linecap="round"></path><g transform="translate(1 -26)">' + b + '<circle r="3.600" fill="' + tn('#ff9f1c') + '"></circle><circle r="1.700" fill="' + tn('#e07b00') + '"></circle></g></g>'; };
      const LI = [[968, 247, 1.1], [990, 243, 1.35], [1012, 246, 1.15], [1033, 239, 1.3], [1100, 236, 1.2], [1121, 241, 1.4], [1143, 235, 1.1], [1562, 238, 1.2], [1585, 243, 1.4], [1608, 237, 1.15], [1700, 240, 1.3], [1722, 236, 1.1], [1846, 238, 1.3], [700, 247, 0.9], [560, 250, 1], [580, 246, 0.85]];
      for (const k of [0, 1]) foran += X(LI.filter((_, i) => i % 2 === k).map((l) => lilje(...l)).join(''), 'transform-origin:50% 92%;' + an('sc-sway', 3.4 + k * 0.9), 'mv');
      const aeg = (x, y, r1, c, d, m) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + r1 + ')"><path d="M0 -10C6 -10 8.500 -1 8.500 3A8.500 8.500 0 0 1 -8.500 3C-8.500 -1 -6 -10 0 -10z" fill="' + tn(c) + '"></path>' + (m ? '<path d="M-7.800 0L-4 -3.500L0 0L4 -3.500L7.800 0M-7.600 6H7.600" fill="none" stroke="' + tn(d) + '" stroke-width="2"></path>' : '<g fill="' + tn(d) + '"><circle cx="-3" cy="-2" r="1.700"></circle><circle cx="3.500" cy="0" r="1.700"></circle><circle cx="-1" cy="4.500" r="1.700"></circle><circle cx="1.500" cy="-6" r="1.300"></circle></g>') + '</g>';
      foran += X(aeg(1062, 240, -14, '#5bb8e8', '#ffffff', 1) + aeg(1080, 243, 12, '#f28cb1', '#fff3b0', 0) + aeg(1172, 238, -8, '#8fd16a', '#ffffff', 0) + aeg(1636, 240, 16, '#b58be0', '#ffe27a', 1) + aeg(1655, 243, -10, '#ffc145', '#e8505b', 0) + aeg(1780, 240, 8, '#5bb8e8', '#ffe27a', 0));
      const pels = tn('#b48a62'), lys = tn('#ecd9c2');
      foran += gaar(68, 56, 240, 21, '<ellipse cx="40" cy="36" rx="19" ry="12" fill="' + pels + '"></ellipse><circle cx="60" cy="31" r="5" fill="' + lys + '"></circle><path d="M24 44L17 54M29 46L25 55" stroke="' + pels + '" stroke-width="4.200" stroke-linecap="round"></path><ellipse cx="50" cy="43" rx="9" ry="8" fill="' + pels + '"></ellipse><path d="M42 53h13" stroke="' + pels + '" stroke-width="5" stroke-linecap="round"></path><ellipse cx="22" cy="10" rx="3.600" ry="11" transform="rotate(14 22 10)" fill="' + pels + '"></ellipse><ellipse cx="28" cy="11" rx="3.600" ry="11" transform="rotate(30 28 11)" fill="' + pels + '"></ellipse><ellipse cx="22" cy="10" rx="1.600" ry="8" transform="rotate(14 22 10)" fill="' + tn('#e8a9a0') + '"></ellipse><ellipse cx="17" cy="26" rx="9.500" ry="8.500" fill="' + pels + '"></ellipse><ellipse cx="11" cy="29" rx="4.500" ry="3.600" fill="' + lys + '"></ellipse><circle cx="8" cy="27.500" r="1.500" fill="#3a2a22"></circle><circle cx="14.500" cy="23.500" r="1.700" fill="#1c1512"></circle>', 'transform-origin:50% 100%;' + an('fe-hop', 0.68, 'ease-in-out infinite')); }
    /* Pinse: bøgen er sprunget ud, og anemonerne blomstrer. Solen danser om formiddagen. */
    if (FE.pinse) { const boeg = (x, y, k, fr) => { const R = sr(fr), g = []; gren(0, -30, -1.95, 21, 4.6, 2, R, g, 0.1); gren(0, -30, -1.15, 22, 4.8, 2, R, g, 0.1); gren(0, -34, -1.57, 24, 4.4, 2, R, g, 0.1);
        const tot = (n, cx, cy, rx, ry, a, b) => Array.from({ length: n }, (_, i) => { const u = i * 2.39996, q3 = Math.sqrt((i + 0.6) / n), px = cx + Math.cos(u) * q3 * rx, py = cy + Math.sin(u) * q3 * ry, rr = a + R() * b; let d = ''; for (let j = 0; j <= 7; j++) { const v2 = j * 2 * Math.PI / 7 + i, bx2 = px + Math.cos(v2) * rr, by = py + Math.sin(v2) * rr * 0.86; d += j ? 'A' + r1(rr * 0.52) + ' ' + r1(rr * 0.5) + ' 0 0 1 ' + r1(bx2) + ' ' + r1(by) : 'M' + r1(bx2) + ' ' + r1(by); } return d + 'z'; }).join('');
        const blade = Array.from({ length: 34 }, () => { const u = R() * 6.283, q3 = Math.sqrt(R()), px = Math.cos(u) * q3 * 40, py = -66 + Math.sin(u) * q3 * 32; return 'M' + r1(px) + ' ' + r1(py) + 'l0.900 -0.500'; }).join('');
        return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><ellipse cx="3" cy="1" rx="36" ry="4.500" fill="#000000" opacity=".2"></ellipse><path d="M-8 1Q-3.500 -3 -3.600 -14Q-3.200 -26 -2.600 -38H2.800Q3 -26 3.800 -14Q4 -3 9 1Q0 -1.500 -8 1z' + g.map((c) => c[0]).join('') + '" fill="' + tn('#857c70') + '"></path><path d="M1.600 -4Q0.800 -22 1.200 -38" stroke="' + tn('#b3aa9b') + '" stroke-width="1.500" fill="none"></path><path d="' + tot(17, 0, -62, 33, 27, 11, 5) + '" fill="' + tn('#5f9c34') + '"></path><path d="' + tot(16, 2, -67, 31, 25, 8.500, 4) + '" fill="' + tn('#7fbd45') + '"></path><path d="' + tot(13, 6, -74, 25, 19, 6.500, 3.500) + '" fill="' + tn('#a2d75c') + '"></path><path d="' + tot(8, 11, -82, 16, 11, 4.500, 2.500) + '" fill="' + tn('#c4ec84') + '"></path><path d="' + blade + '" stroke="' + tn('#d8f5a2') + '" stroke-width="1.900" stroke-linecap="round" opacity=".45"></path></g>'; };
      foran += X(boeg(1004, 242, 1.1, 17) + boeg(1896, 218, 0.84, 29), 'transform-origin:50% 88%;' + an('sc-sway', 4.6), 'mv') + X(boeg(1092, 236, 0.88, 53) + boeg(690, 246, 0.6, 71), 'transform-origin:50% 88%;' + an('sc-sway', 5.6) + 'animation-delay:-2s', 'mv');
      let am = ''; for (let i = 0; i < 46; i++) { const x = 950 + (i * 83) % 960, y = Math.max(jord(x) + 9, 214) + (i * 7) % 24; if (y < 250) am += '<circle cx="' + x + '" cy="' + y.toFixed(0) + '" r="' + (1.7 + (i % 3) * 0.5) + '"></circle>'; } foran += X('<g fill="' + tn('#ffffff') + '">' + am + '</g>'); }
    /* Flagstang: Dannebrog fra kl. 8 til solen går ned, vimpel resten af døgnet */
    if (FE.flag) { const fx = FE.fastelavn || FE.advent || FE.pinse || FE.paaske || FE.sankthans || FE.halloween || FE.lucia ? 1146 : 1060, fy = fx > 1100 ? -10 : 0, W1 = oppe ? 78 : 92, a1 = [2.2, 4.2, 5][fv], fa = [17, 5, 0][fv], sek = [3.2, 2, 1.25][fv], lin = (y) => () => y;
      const H1 = oppe ? [lin(0), lin(25.3), lin(33.7), lin(59)] : [lin(0), (x) => 5 * (1 - x / W1) + 0.2, (x) => 9 * (1 - x / W1) + 0.4, (x) => 14 * (1 - x / W1) + 0.8];
      foran += X('<g transform="translate(' + (fx - 1060) + ' ' + fy + ')"><path d="M1056 238h8" stroke="' + tn('#8b929e') + '" stroke-width="7" stroke-linecap="round"></path><path d="M1060 236V88" stroke="' + tn('#f4f6fa') + '" stroke-width="4" stroke-linecap="round"></path><circle cx="1060" cy="85" r="4.200" fill="' + tn('#f2c14e') + '"></circle></g>')
        + stof(fx + 2, 93 + fy, W1, H1, sek, a1, oppe ? fa : fa + 8, [tn('#d3122e'), tn('#ffffff')], oppe); }
    /* Fødselsdag: balloner */
    if (FE.balloner) [[948, '#ff6b6b', 15, 0.9], [1010, '#4dabf7', 18, 1.1], [1118, '#ffd43b', 14, 1], [1190, '#69db7c', 17, 0.85], [1262, '#da77f2', 16, 1.1], [1352, '#ff922b', 19, 0.95], [1424, '#ff6b6b', 15.5, 1.05], [1172, '#4dabf7', 20, 0.75]].forEach((b, i) => { const w = Math.round(30 * b[3]), hh = w * 2.5, c = b[1];
      foran += G(b[0], 262, w, hh, I2(30, 75, '<path d="M15 38Q20 50 14 58T16 75" fill="none" stroke="#e9edf4" stroke-width="1.200" opacity=".7"></path><path d="M15 0C25 0 30 8 30 17C30 27 21 36 15 36C9 36 0 27 0 17C0 8 5 0 15 0zM11.500 39.500L15 35L18.500 39.500z" fill="' + c + '"></path><ellipse cx="9.500" cy="10.500" rx="3.200" ry="5.200" transform="rotate(24 9.500 10.500)" fill="#ffffff" opacity=".5"></ellipse>', 'transform-origin:50% 100%;' + an('fe-sving', 2.2 + (i % 3) * 0.5) + 'animation-delay:-' + i * 0.7 + 's'), '--gy:' + (-Math.round((262 + hh + 8) / hh * 100)) + '%;' + an('fe-stig', b[2], 'linear infinite') + 'animation-delay:-' + (b[2] * ((i * 0.31) % 1)).toFixed(1) + 's'); });
    /* Sankt Hans: bål ved søen og en heks på kost */
    if (FE.sankthans) { foran += X('<defs>' + skin('fsb', '#ff9a3c', 0.6) + '</defs><ellipse cx="1008" cy="200" rx="150" ry="86" fill="url(#fsb)"></ellipse>', an('fe-flak', 2.3, 'linear infinite'), 'mv');
      foran += X('<path d="M806 214h58M836 222h72M880 230h52M770 206h46" stroke="#ffb35c" stroke-width="2.600" stroke-linecap="round" opacity=".8"></path>', an('sc-shim', 1.3), 'mv');
      foran += X('<g stroke-linecap="round" fill="none" stroke-width="7"><path d="M972 243L1012 196M1046 243L1004 194" stroke="#4a3022"></path><path d="M986 244L1010 190M1032 244L1008 188" stroke="#6a4630"></path><path d="M1000 244L1009 192M1018 244L1007 194" stroke="#543725"></path><path d="M966 244H1052" stroke="#3b271c"></path></g>');
      foran += A(968, 128, 80, 112, '<path d="M40 0C46 22 70 40 74 70C78 96 60 112 40 112C20 112 2 96 6 70C9 48 22 48 26 28C34 36 36 18 40 0z" fill="#ff6a1f" opacity=".92"></path>', 'transform-origin:50% 100%;' + an('fe-flamme', 0.62)) + A(980, 156, 56, 84, '<path d="M30 0C34 18 52 32 53 54C54 74 42 84 28 84C14 84 2 74 4 54C6 38 14 38 18 22C26 26 28 14 30 0z" fill="#ffae2b"></path>', 'transform-origin:50% 100%;' + an('fe-flamme', 0.47) + 'animation-direction:alternate-reverse') + A(991, 186, 34, 54, '<path d="M17 0C20 12 32 22 32 36C32 48 26 54 17 54C8 54 2 48 2 36C2 24 13 18 17 0z" fill="#fff0a8"></path>', 'transform-origin:50% 100%;' + an('fe-flamme', 0.38));
      for (let i = 0; i < 9; i++) foran += A(988 + (i * 17) % 42, 168 + (i * 11) % 26, 4, 4, '<circle cx="2" cy="2" r="2" fill="' + ['#ffd58a', '#ff9d45', '#fff1c2'][i % 3] + '"></circle>', 'opacity:0;--sx:' + ((i * 53) % 160 * 8 - 480) + '%;--sy:-' + (2400 + (i * 37) % 9 * 160) + '%;' + an('fe-gnist', 2.4 + (i % 4) * 0.5, 'ease-out infinite') + 'animation-delay:-' + i * 0.41 + 's');
      foran += G(1930, 36, 124, 70, I2(124, 70, '<path d="M8 46L96 40" stroke="#5b3a22" stroke-width="4" stroke-linecap="round"></path><path d="M92 36L122 28Q118 40 123 52L92 45z" fill="#b98646"></path><path d="M92 36v9" stroke="#7a4d28" stroke-width="4"></path><path d="M46 42Q50 20 66 18Q82 22 88 44Q100 50 104 60Q84 58 74 48L52 50z" fill="#171226"></path><path d="M50 26Q40 30 32 41" stroke="#171226" stroke-width="5" stroke-linecap="round" fill="none"></path><path d="M66 46Q58 56 46 58l-7-3" stroke="#171226" stroke-width="5" stroke-linecap="round" fill="none"></path><circle cx="53" cy="17" r="7.500" fill="#d9b08c"></circle><path d="M47 18l-7 2 7 2z" fill="#d9b08c"></path><path d="M36 14L70 10L60 7Q64 -4 74 -8Q58 -8 48 9z" fill="#171226"></path><path d="M60 12Q72 18 74 28Q64 26 58 22z" fill="#c4572b"></path>', an('fe-gyng', 1.3)), '--gx:-1660%;' + an('fe-gaa', 23, 'linear infinite')); }
    /* Halloween: græskar og flagermus (månen er orange) */
    if (FE.halloween) { const GR = [[1000, 246, 1.35], [1052, 243, 0.95], [1108, 243, 1.15], [1594, 243, 1.2], [1642, 245, 0.85]];
      foran += X('<defs>' + skin('fhg', '#ff9a2e', 0.55) + '</defs>' + GR.map((g) => '<g transform="translate(' + g[0] + ' ' + g[1] + ') scale(' + g[2] + ')"><path d="M-2 -33q0 -7 6 -9l2 3q-4 2 -3 7z" fill="' + tn('#5f7d3a') + '"></path><ellipse cx="-12" cy="-16" rx="11" ry="15.500" fill="' + tn('#d96c12') + '"></ellipse><ellipse cx="12" cy="-16" rx="11" ry="15.500" fill="' + tn('#d96c12') + '"></ellipse><ellipse cx="0" cy="-16" rx="12" ry="17" fill="' + tn('#f0821e') + '"></ellipse></g>').join(''));
      GR.forEach((g, i) => { foran += X('<g transform="translate(' + g[0] + ' ' + g[1] + ') scale(' + g[2] + ')">' + (lyst ? '<circle cy="-15" r="40" fill="url(#fhg)"></circle>' : '') + '<path d="M-13 -18l5 -8 5 8zM3 -18l5 -8 5 8zM-15 -12q15 6 30 0q-3 10 -15 10t-15 -10z" fill="#ffd95a"></path></g>', an('fe-flak', 1.7 + i * 0.43, 'linear infinite') + 'animation-delay:-' + i * 0.6 + 's', 'mv'); });
      const fl = lyst ? '#8b76bd' : '#231a33'; [[960, 60, 1, 11], [1050, 100, 0.75, 9], [1180, 30, 1.15, 13], [1240, 76, 0.8, 10], [1010, 24, 0.65, 14], [1130, 118, 0.6, 8.5]].forEach((b, i) => { const w = 44 * b[2], hh = 22 * b[2]; foran += G(b[0], b[1], w, hh, I2(44, 22, '<path d="M22 6l2.500 -4 1 5Q33 0 44 4Q38 8 37 15Q31 11 27 15Q24 16 22 21Q20 16 17 15Q13 11 7 15Q6 8 0 4Q11 0 18.500 7l1 -5z" fill="' + fl + '"></path>', 'transform-origin:50% 45%;' + an('fe-bask', 0.17 + (i % 3) * 0.03)), an('fe-bane', b[3], 'ease-in-out infinite' + (i % 2 ? ' reverse' : '')) + 'animation-delay:-' + i * 1.9 + 's'); }); }
    /* Mortensaften: en and på vej forbi huset */
    if (FE.morten) { const fj = tn('#f7f4ec'), sk = tn('#d6d0c2'), nb = tn('#f59a23'); foran += gaar(66, 60, 242, 30, '<path d="M30 52v7h-8M42 52v7h-8" stroke="' + nb + '" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round" fill="none"></path><path d="M20 30Q22 24 21 16L31 14Q32 26 40 27Q54 28 65 20Q64 44 48 52Q32 57 22 48Q16 40 20 30z" fill="' + fj + '"></path><path d="M34 34Q46 30 56 34Q52 46 40 46Q32 44 34 34z" fill="' + sk + '"></path><circle cx="24" cy="12" r="9" fill="' + fj + '"></circle><path d="M17 11Q8 11 3 15Q9 19 18 17z" fill="' + nb + '"></path><circle cx="21" cy="9.500" r="1.700" fill="#1b1b22"></circle><path d="M20 24Q26 27 32 23" stroke="' + tn('#c8344a') + '" stroke-width="3.600" stroke-linecap="round" fill="none"></path>', 'transform-origin:50% 100%;' + an('fe-vralt', 0.42)); }
    /* Advent: et lys mere for hver søndag, både i husets fire vinduer og i kransen */
    const flamme = (x, y, k) => '<path d="M' + x + ' ' + (y - 9 * k).toFixed(1) + 'q' + 4 * k + ' ' + 5 * k + ' 0 ' + 9 * k + 'q' + -4 * k + ' ' + -4 * k + ' 0 ' + -9 * k + 'z" fill="#ffd873"></path>';
    if (FE.advent) { const n = Math.min(4, Math.max(1, FE.advent)), LY = [[22, 14], [48, 8], [74, 8], [100, 14]];
      foran += A(962, 176, 122, 68, '<ellipse cx="61" cy="52" rx="58" ry="14" fill="' + tn('#2f6b43') + '"></ellipse><ellipse cx="61" cy="48" rx="58" ry="12" fill="' + tn('#3f8556') + '"></ellipse><path d="' + Array.from({ length: 30 }, (_, i) => { const a2 = i * Math.PI / 15, x = 61 + Math.cos(a2) * 55, y = 50 + Math.sin(a2) * 12; return 'M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'l' + (Math.cos(a2) * 9 - 3).toFixed(1) + ' ' + (Math.sin(a2) * 6 - 4).toFixed(1) + 'm0 0l3 7'; }).join('') + '" stroke="' + tn('#4d9a66') + '" stroke-width="2.400" stroke-linecap="round"></path>' + LY.map((l) => '<rect x="' + (l[0] - 5.500) + '" y="' + l[1] + '" width="11" height="' + (48 - l[1]) + '" rx="2" fill="' + tn('#c9303f') + '"></rect><path d="M' + l[0] + ' ' + l[1] + 'v-4" stroke="#2a2222" stroke-width="1.500"></path>').join('') + [[12, 50], [35, 58], [61, 60], [88, 58], [111, 50]].map((b) => '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="3.200" fill="' + tn('#e5404f') + '"></circle>').join(''));
      LY.slice(0, n).forEach((l, i) => { foran += A(962 + l[0] - 26, 176 + l[1] - 34, 52, 52, '<defs>' + skin('fka' + i, '#ffcf70', 0.8) + '</defs><circle cx="26" cy="24" r="25" fill="url(#fka' + i + ')"></circle>' + flamme(26, 31, 1.55), an('fe-flak', 1.9 + i * 0.37, 'linear infinite')); });
      [398.5, 459.5, 520.5, 564].slice(0, n).forEach((x, i) => { const a2 = HX(x), b2 = HY(341); foran += A(a2 - 13, b2 - 28, 26, 28, '<defs>' + skin('fva' + i, '#fff0b8', 0.95) + '</defs><circle cx="13" cy="14" r="12" fill="url(#fva' + i + ')"></circle><rect x="11" y="17" width="4" height="10" fill="#fffaf0"></rect>' + flamme(13, 17, 0.75), an('fe-flak', 1.6 + i * 0.31, 'linear infinite')); }); }
    /* Lucia: optog i hvidt med lys, Lucia forrest med krans */
    if (FE.lucia) { const hv = t === 'dag' ? '#ffffff' : '#e9e6f0'; let g = '<defs>' + skin('flu', '#ffd27a', 0.75) + '</defs>'; for (let i = 0; i < 6; i++) { const x = 24 + i * 40, k = i ? 0.9 : 1.06, y = 66; g += '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><path d="M-5 -34Q0 -38 5 -34L12 0H-12z" fill="' + hv + '"></path><path d="M-7 -22H7" stroke="' + (i ? '#dcd6e6' : '#d8324a') + '" stroke-width="2.600"></path><path d="M-6 -42Q-7 -30 -4 -28H6Q8 -38 5 -46z" fill="' + ['#c99a4e', '#7a5232', '#e0b868', '#4c3426', '#c99a4e', '#96683c'][i] + '"></path><circle cx="-1" cy="-41" r="6" fill="#f0cdb0"></circle><path d="M2 -29L-10 -26" stroke="' + hv + '" stroke-width="4" stroke-linecap="round"></path><path d="M-11 -25v-9" stroke="#fffdf2" stroke-width="2.600"></path><circle cx="-11" cy="-38" r="17" fill="url(#flu)"></circle>' + flamme(-11, -33, 0.75) + (i ? '' : '<ellipse cx="-1" cy="-46.500" rx="7" ry="2.400" fill="#3f8556"></ellipse>' + [-7, -3, 1, 5].map((c) => '<path d="M' + c + ' -47v-5" stroke="#fffdf2" stroke-width="1.700"></path>' + flamme(c, -51.500, 0.6)).join('') + '<circle cx="-1" cy="-54" r="20" fill="url(#flu)"></circle>') + '</g>'; }
      foran += gaar(250, 68, 246, 46, g, an('fe-gyng', 0.55), 60); }
    h += foran;
    if (v === 'tåge') [[-8, 58, 22], [32, 52, 30], [6, 70, 26]].forEach((f, i) => { h += '<i class="mv" style="left:' + f[0] + '%;top:' + f[1] + '%;width:74%;height:40%;background:radial-gradient(closest-side,rgba(223,230,238,.62),rgba(223,230,238,0));' + an('sc-drift', f[2]) + (i === 1 ? 'animation-direction:alternate-reverse' : '') + '"></i>'; });
    const F2 = (inner, st) => '<svg class="mv" viewBox="0 0 1920 536" preserveAspectRatio="none" style="left:0;top:0;width:100%;height:200%;' + st + '">' + inner + '</svg>';
    const drops = (n, len) => { let d = ''; for (let i = 0; i < n; i++) { const x = Math.round(rnd() * 1960), y = Math.round(rnd() * 268); d += 'M' + x + ' ' + y + 'l-5 ' + len + 'M' + x + ' ' + (y + 268) + 'l-5 ' + len; } return d; };
    const flakes = (n, r) => { let d = ''; for (let i = 0; i < n; i++) { const x = Math.round(rnd() * 1920), y = Math.round(rnd() * 268); for (const yy of [y, y + 268]) d += 'M' + (x - r) + ' ' + yy + 'a' + r + ' ' + r + ' 0 1 0 ' + 2 * r + ' 0a' + r + ' ' + r + ' 0 1 0 -' + 2 * r + ' 0'; } return d; };
    if (v === 'regn' || v === 'torden') h += F2('<path d="' + drops(kraft ? 90 : 60, 17) + '" stroke="#cfe0f6" stroke-width="1.8" stroke-linecap="round" opacity=".55"></path>', an('sc-fald', kraft ? 0.55 : 0.85, 'linear infinite')) + F2('<path d="' + drops(54, 11) + '" stroke="#cfe0f6" stroke-width="1.2" stroke-linecap="round" opacity=".36"></path>', an('sc-fald', 1.25, 'linear infinite'));
    if (sne) h += F2('<path d="' + flakes(46, 2.6) + '" fill="#fff" opacity=".95"></path>', an('sc-sne', 9, 'linear infinite')) + F2('<path d="' + flakes(60, 1.6) + '" fill="#fff" opacity=".6"></path>', an('sc-sne', 15, 'linear infinite'));
    if (v === 'torden') h += X('<rect width="1920" height="268" fill="#dbe6ff" opacity=".35"></rect><path d="M1016 0l-26 58h24l-30 62h22l-34 70" fill="none" stroke="#f6f9ff" stroke-width="4" stroke-linejoin="round"></path>', 'opacity:0;' + an('sc-lyn', 7, 'linear infinite'), 'mv');
    const box = q('.scene'), gl = box.querySelectorAll('.sc'), ny = document.createElement('div');
    ny.className = 'sc' + (gl.length ? ' ny' : ''); ny.style.background = 'linear-gradient(' + SK[0] + ', ' + SK[1] + ' 48%, ' + SK[2] + ' 74%)'; ny.innerHTML = h;
    box.insertBefore(ny, box.querySelector('.skrim'));
    if (gl.length) { requestAnimationFrame(() => requestAnimationFrame(() => ny.classList.remove('ny'))); setTimeout(() => gl.forEach((x) => x.remove()), 3000); }
  };

  /* Rum og porte */
  const varer = (id) => { const m = Math.floor((Date.now() - Date.parse(S(id)?.last_changed)) / 60000); return !Number.isFinite(m) || m < 1 ? '' : m < 60 ? ' i ' + m + ' min' : ' i ' + Math.floor(m / 60) + ' t ' + p2(m % 60) + ' min'; };
  const rum = () => {
    let sum = 0;
    C.rum.forEach((r, i) => { const e = E['rum' + i], n = r.lys.filter(on).length, l = r.lys.filter((id) => !ok(st(id))).length; cls(e, 'k' + (n ? ' on' : '')); txt(e.querySelector('.tk'), n ? n + ' lys tændt' : !r.lys.length ? '' : l === r.lys.length ? 'Status mangler' : l ? l + ' lys svarer ikke' : 'Alt slukket'); });
    const m = q('.mn.sluk'); if (m) { sum = C.lys.filter(on).length; cls(m, 'mn sluk' + (sum ? '' : ' nul')); txt(m.querySelector('em'), String(sum)); }
    C.porte.forEach((o, i) => { const e = E['port' + i], id = 'cover.port_' + (i + 1), s = st(id), p = PT[id], v = p && Date.now() < p.til && (p.fejl || s === p.fra) ? p : null, kr = s === 'opening' || s === 'closing', t = v ? v.vis : { closed: 'Lukket', open: 'Åben' + varer(id), opening: 'Åbner', closing: 'Lukker' }[s];
      cls(e, 'k' + (v && v.fejl ? ' aaben' : s === 'closed' && !v ? ' ok' : t ? ' aaben' : '') + (kr || (v && !v.fejl) ? ' korer' : '')); txt(e.querySelector('.tk'), t || 'Ingen data');
      att(e.querySelector('.ch path'), 'd', kr || (v && !v.fejl && v.vis !== 'Stopper') ? I.stop : s === 'closed' ? I.op : s === 'open' ? I.nedpil : I.pil); att(e, 'aria-label', (o.navn || 'Port') + ', ' + (t || 'ingen data') + (s === 'closed' ? '. Tryk for at åbne' : s === 'open' ? '. Tryk for at lukke' : '')); });
  };
  /* Kameraer: gult mærke ved person, blåt ved bil. Mærket bliver stående 20 sekunder, så man kan nå at se det, når skærmen lige er tændt. */
  const sidst = {}, set = (id) => { if (on('binary_sensor.' + id)) { sidst[id] = Date.now(); return true; } return Date.now() - (sidst[id] || 0) < 20000; };
  /* Et nyt billede hvert 10. sekund. Et tryk åbner kameraet i Home Assistant, hvor det er levende. */
  let kamT = 0;
  const kameraer = () => { const nyt = Date.now() - kamT > 9500 && !root.classList.contains('pause'); if (nyt) kamT = Date.now();
    C.kameraer.forEach((k, i) => { const n = E['kam' + i], cam = 'camera.kam_' + (i + 1), per = !!k.person && set('kam_' + (i + 1) + '_person'), b = !!k.bil && set('kam_' + (i + 1) + '_bil'), sted = k.sted ? ' ' + k.sted : '';
      cls(n, 'kam' + (ok(st(cam)) ? '' : ' vaek') + (per ? ' per' : b ? ' kbil' : '')); if (per || b) txt(n.querySelector('.ps'), (per && b ? 'Person og bil' : per ? 'Person' : 'Bil') + sted);
      const src = S(cam)?.attributes?.entity_picture; if (nyt && src) { const im = new Image(); im.onload = () => { const g = n.querySelector('.kb'); im.className = 'kb'; im.alt = ''; if (g) g.replaceWith(im); else n.prepend(im); }; im.src = src + (src.includes('?') ? '&' : '?') + 't=' + kamT; } }); };

  /* Bilen */
  let imgT = 0;
  const bil = () => {
    const b = q('.bil'); if (!b) return; const G = 'bil_';
    const pct = val('sensor.' + G + 'batteriniveau') ?? val('sensor.cc_evchargepercentage'), lv = pct === null ? 0 : Math.min(100, Math.max(0, pct));
    const kmK = [['sensor.' + G + 'elektrisk_raekkevidde', 'data_captured_at'], ['sensor.cc_range', 'Updated']].map(([id, k]) => ({ v: val(id), t: Date.parse(S(id)?.attributes?.[k] || S(id)?.last_changed) || 0 })).filter((x) => x.v !== null).sort((x, y) => y.t - x.t);
    const km = kmK[0]?.v ?? val('sensor.' + G + 'raekkevidde'), mal = val('sensor.' + G + 'lademal') ?? val('sensor.' + G + 'batteripleje_lademal'), cap = val('sensor.' + G + 'batterikapacitet_energi') ?? 77;
    const lad = on('binary_sensor.' + G + 'oplader_i_ojeblikket') || on('binary_sensor.cc_charging'), cs = String(st('sensor.' + G + 'ladestatus') || '').toUpperCase();
    const stik = lad || on('binary_sensor.' + G + 'ladekabel_tilsluttet') || (/READY_FOR_CHARGING/.test(cs) && !/NOT_READY/.test(cs)) || /PURPOSE_REACHED|CONSERVATION/.test(cs);
    const kw = val('sensor.' + G + 'ladeeffekt') || (val('sensor.stroem_ladeboks') || 0) / 1000, rem = val('sensor.' + G + 'resterende_ladetid'), need = mal !== null && mal > lv ? cap * (mal - lv) / 100 : 0;
    const eta = lad ? (rem > 0 ? new Date(Date.now() + rem * 60000) : kw > 0.5 && need > 0 ? new Date(Date.now() + need / kw * 3600000) : null) : null;
    const lk = S('binary_sensor.' + G + 'dore_last'), ulaast = lk?.state === 'on', z = S('device_tracker.cc_geolocation'), hj = z?.state === 'home';
    const hvor = !ok(z?.state) ? '' : hj ? 'hjemme' : z.state === 'not_home' ? 'ude' : (S('zone.' + z.state)?.attributes?.friendly_name || z.state);
    const lang = ulaast && hj && Date.now() - Date.parse(lk.last_changed) > 600000;
    const fejl = [['lampbrake_fluid', 'Tjek bremsevæske'], ['lampbrake_pad', 'Tjek bremseklodser'], ['lampcoolant', 'Tjek kølervæske'], ['lampwipers', 'Tjek sprinklervæske'], ['health', 'Bilen melder en fejl']].find((w) => on('binary_sensor.cc_' + w[0]));
    cls(b, 'bil' + (fejl ? ' roed' : lad ? ' lad' : lang ? ' gul' : ''));
    txt(b.querySelector('.pc'), pct === null ? '—' : String(Math.round(pct))); txt(b.querySelector('.m'), km === null || km === undefined ? '' : Math.round(km) + ' km');
    sty(b.querySelector('.bb i'), 'width', lv + '%'); const u = b.querySelector('.bb u'); sty(u, 'left', (mal ?? 0) + '%'); sty(u, 'display', mal > 0 && mal < 100 ? 'block' : 'none');
    txt(b.querySelector('.nd b'), fejl ? fejl[1] : lad ? 'Lader' + (kw > 0.05 ? ' ' + dec(kw, 1) + ' kW' : '') : lang ? 'Bilen er ikke låst' : stik ? 'Tilsluttet' : 'Ikke tilsluttet');
    txt(b.querySelector('.nd span'), eta && mal ? Math.round(mal) + ' % kl. ' + kl(eta) : [mal ? 'Mål ' + Math.round(mal) + ' %' : '', !ok(lk?.state) ? '' : ulaast ? 'ikke låst' : 'låst', hvor].filter(Boolean).join(' · '));
    const im = b.querySelector('img'), src = C.bil.billede ? '' : S('image.bil_side_right')?.attributes?.entity_picture, fb = C.bil.billede || BILTEGNING;
    if (!im._h) { im._h = 1; im.addEventListener('error', () => { if (im.getAttribute('src') !== fb) im.src = fb; else im.style.visibility = 'hidden'; }); }
    if (Date.now() - imgT > 21600000) { imgT = Date.now(); im.style.visibility = ''; im.src = src && src.startsWith('/api/image_proxy/') ? src : fb; }
  };

  /* Elpris og strøm */
  let pKey = '', pD = null, skub = false, g1T = '';
  const H = 3600000, SP = 4, DT = H / SP; /* SP: søjler pr. time i prisgrafen */
  const pris = () => {
    const a = S('sensor.elpris'), tom = S('binary_sensor.elpris_i_morgen'), now = Math.floor(Date.now() / H), kv = Math.floor(Date.now() / DT), b = q('.en');
    txt(q('.g2'), (() => { const c = val('sensor.stroem_co2'); return c === null ? '' : 'CO₂ i strømmen ' + dec(c) + ' g/kWh'; })());
    const W = q('.gi').clientWidth || 840, key = [a?.last_updated, tom?.last_updated, kv, a?.state, W].join('|'); if (key === pKey) return; pKey = key;
    const by = new Map(); for (const arr of prisliste(a, tom)) for (const p of arr) { const t = Date.parse(p?.start ?? p?.hour), v = number(p?.price ?? p?.value); if (!Number.isFinite(t) || v === null) continue; const h = Math.floor(t / H); if (!by.has(h)) by.set(h, new Map()); by.get(h).set(t, v); }
    const avg = (h) => { const m = by.get(h); if (!m) return null; const vv = [...m.values()]; return vv.reduce((x, y) => x + y, 0) / vv.length; };
    const v = number(a?.state) ?? avg(now), i0 = new Date().toDateString(), dg = [...by.keys()].filter((h) => new Date(h * H).toDateString() === i0).map(avg), snit = dg.length ? dg.reduce((x, y) => x + y, 0) / dg.length : null;
    txt(q('.pv'), dec(v, 2));
    let far = 'var(--b)', nv = '';
    if (v !== null && snit > 0) { const p = Math.round((v / snit - 1) * 100); if (p >= 15) { far = '#f8c4bb'; nv = p + ' % over dagens snit'; } else if (p <= -15) { far = 'var(--g)'; nv = -p + ' % under dagens snit'; } else nv = 'Tæt på dagens snit'; }
    sty(b, '--c', far); txt(q('.nv'), nv);
    const maxh = Math.min(now + 35, Math.max(now, ...by.keys()));
    let best = null; for (let h = now; h <= maxh - 2; h++) { const tr = [avg(h), avg(h + 1), avg(h + 2)]; if (tr.includes(null)) continue; const c = (tr[0] + tr[1] + tr[2]) / 3; if (!best || c < best.c) best = { c, h }; }
    const tt = (h) => p2(new Date(h * H).getHours());
    if (best) { const bh = new Date(best.h * H).getHours(), im = new Date(best.h * H).toDateString() !== i0; g1T = ('Billigst ' + (best.h === now ? 'lige nu til kl. ' + tt(best.h + 3) : (bh < 6 ? (best.h - now < 18 ? 'i nat ' : 'næste nat ') : im ? 'i morgen ' : '') + 'kl. ' + tt(best.h) + '–' + tt(best.h + 3)) + ' · ' + dec(best.c, 2) + ' kr'); } else g1T = '';
    if (!skub) txt(q('.g1'), g1T);
    /* Grafen: en søjle for hvert kvarter, fra dette kvarter til de sidste kendte priser. Hvid er nu. Farven følger dagens snit: grøn er mindst 15 % under, rød er mindst 15 % over. */
    const gg = q('.gi'), ga = q('.ga'), n = (maxh + 1) * SP - kv, d = Array.from({ length: n }, (_, k) => { const t = (kv + k) * DT, m = by.get(Math.floor(t / H)), l = m ? [...m].filter((z) => z[0] >= t && z[0] < t + DT).map((z) => z[1]) : []; return l.length ? l.reduce((g, z) => g + z, 0) / l.length : avg(Math.floor(t / H)); }), kendt = d.filter((p) => p !== null);
    if (kendt.length < 2) { pD = null; html(gg, '<span style="color:var(--sub)">Afventer priser</span>'); html(ga, ''); return; }
    const lo = Math.min(...kendt), hi = Math.max(...kendt), bund2 = Math.min(0, lo), st2 = [0.05, 0.1, 0.2, 0.25, 0.5, 1, 2, 5].find((z) => (hi - bund2) / z <= 4.2) || 10, y0 = lo < 0 ? Math.floor(lo / st2) * st2 : 0, y1 = Math.max(hi + (hi - y0) * 0.3, y0 + 0.1);
    /* Søjlerne lægges på hele pixels, så de er lige brede */
    const e1 = W / 840, sl = Math.min(W / n, 40 * e1), pl = W / sl, bw = sl >= 10 ? Math.min(Math.round(24 * e1), Math.round(sl * 0.76)) : Math.max(2, Math.round(sl - 2)), y = (p) => (y1 - p) / (y1 - y0) * 100, yp = (p) => y(p).toFixed(1) + '%', px = (v2) => v2.toFixed(1) + 'px', xk = (k) => Math.round(k * sl + (sl - bw) / 2);
    pD = { n, pl, d, t0: kv, x: (k) => (k * 100 / pl).toFixed(2) + '%', y: yp, dag: (z) => { const dd = new Date(z * DT).toDateString(), l = [...by.keys()].filter((h) => new Date(h * H).toDateString() === dd).map(avg); return l.length ? l.reduce((g, h) => g + h, 0) / l.length : 0; } };
    let G = '';
    for (let v2 = y0; v2 <= y1 && y(v2) >= 8; v2 += st2) { const nul = Math.abs(v2) < 1e-6; G += '<span class="gl' + (nul ? ' nul' : '') + '" style="top:' + yp(v2) + '"></span><span class="gy" style="top:' + yp(v2) + '">' + dec(nul ? 0 : Math.round(v2 * 100) / 100, st2 < 0.1 || st2 === 0.25 ? 2 : 1) + '</span>'; }
    const bk = best ? best.h * SP - kv : 0;
    if (best) G += '<span class="gb" style="left:' + px(Math.max(0, bk) * sl) + ';width:' + px((3 * SP + Math.min(0, bk)) * sl) + '"></span>';
    /* Søjlerne samles time for time, så de vokser op i en bølge fra venstre */
    const graense = snit > 0 ? [snit * 0.85, snit * 1.15] : [-Infinity, Infinity]; let gr2 = '', forrige = null, nr = 0;
    d.forEach((p, k) => { const h = Math.floor((kv + k) / SP); if (h !== forrige) { if (forrige !== null) gr2 += '</em>'; gr2 += '<em class="sg" style="animation-delay:' + (nr++ * 0.018).toFixed(2) + 's">'; forrige = h; }
      if (p !== null) gr2 += '<s class="' + (k === 0 ? 'nu' : p <= graense[0] ? 'l' : p >= graense[1] ? 'h' : '') + (p < 0 ? ' ned' : '') + '" style="left:' + xk(k) + 'px;width:' + bw + 'px;top:' + y(Math.max(p, 0)).toFixed(1) + '%;height:' + Math.max(0.8, Math.abs(p) / (y1 - y0) * 100).toFixed(1) + '%"></s>'; });
    gr2 += '</em>';
    /* Tal på det højeste og det laveste. De holdes over nabosøjlerne og fri af hinanden. */
    const sat = [], tal = (a1, a2, p) => { const c = Math.max(24 * e1, Math.min(W - 24 * e1, (a1 + a2 + 1) / 2 * sl)), nb = Math.ceil(24 * e1 / sl), m2 = Math.floor(c / sl), tp = Math.max(p, 0, ...d.slice(Math.max(0, m2 - nb), m2 + nb + 1).filter((z) => z !== null)), yy = y(tp); if (sat.some((z) => Math.abs(z[0] - c) < 56 * e1 && Math.abs(z[1] - yy) < 24)) return ''; sat.push([c, yy]); return '<span class="gm" style="left:' + px(c) + ';top:' + yy.toFixed(1) + '%">' + dec(p, 2) + '</span>'; };
    const ens = (k) => { let e = k; while (e + 1 < n && d[e + 1] !== null && Math.abs(d[e + 1] - d[k]) < 0.005) e++; return e; };
    const kmx = d.indexOf(hi), kmn = d.indexOf(lo); let M = tal(kmx, ens(kmx), hi);
    const vin = d.slice(Math.max(0, bk), bk + 3 * SP), jaevn = best && vin.includes(lo) && Math.max(...vin) - lo < (hi - y0) * 0.06; M += jaevn ? tal(Math.max(0, bk), bk + 3 * SP - 1, lo) : tal(kmn, ens(kmn), lo);
    /* Højeste pris i den næste top, så aftentoppen i morgen også får tal på */
    const fjern = d.map((p, k) => [p, k]).filter((z) => z[0] !== null && Math.abs(z[1] - kmx) > 12 * SP).sort((g, h2) => h2[0] - g[0])[0]; if (fjern && snit > 0 && fjern[0] > snit * 1.15) M += tal(fjern[1], ens(fjern[1]), fjern[0]);
    /* Klokkeslæt under grafen: hver time, når der er plads, ellers hver anden */
    let t = '<span style="left:' + px(Math.max(sl / 2, 11 * e1)) + '">Nu</span>', slut = 24 * e1;
    for (let h = now + 1; h <= maxh; h++) { const dt = new Date(h * H), hh = dt.getHours(), x = (h * SP - kv) * sl;
      if (hh === 0) { const x2 = Math.max(x, slut + 8 * e1); G += '<span class="gd" style="left:' + px(x) + '"></span>'; if (x2 + 58 * e1 > W) continue; t += '<span class="dag" style="left:' + px(x2) + ';transform:none">' + dt.toLocaleDateString('da-DK', { weekday: 'short' }).slice(0, 3) + ' ' + dt.getDate() + '.</span>'; slut = x2 + 60 * e1; continue; }
      if ((hh % 2 && sl * SP < 44 * e1) || x - 11 * e1 < slut + 7 * e1 || x + 11 * e1 > W + 6) continue; t += '<span style="left:' + px(x) + '">' + p2(hh) + '</span>'; slut = x + 11 * e1; }
    sty(gg, '--nul', yp(0)); att(gg, 'role', 'img'); att(gg, 'aria-label', 'Elprisen for hvert kvarter');
    html(gg, G + gr2 + M); html(ga, t);
  };
  /* Træk fingeren hen over grafen for at se prisen for hvert kvarter */
  const skubTil = (ev) => { if (!pD) return; const g = q('.gg'), bx = g.getBoundingClientRect(), k = Math.max(0, Math.min(pD.n - 1, Math.floor((ev.clientX - bx.left) / bx.width * pD.pl))), p = pD.d[k]; if (p === null) return;
    const t = (z) => kl(new Date((pD.t0 + z) * DT)), im = new Date((pD.t0 + k) * DT).toDateString() !== new Date().toDateString(), sn = pD.dag(pD.t0 + k), pc = sn > 0 ? Math.round((p / sn - 1) * 100) : null;
    skub = true; g.classList.add('sk'); q('.skl').style.left = pD.x(k + 0.5); q('.skd').style.left = pD.x(k + 0.5); q('.skd').style.top = pD.y(p); txt(q('.g1'), (im ? 'I morgen' : 'I dag') + ' kl. ' + t(k) + '–' + t(k + 1) + ' · ' + dec(p, 2) + ' kr' + (pc === null ? '' : ' · ' + Math.abs(pc) + ' % ' + (pc >= 0 ? 'over' : 'under') + ' dagens snit')); };
  let gT = 0, gx = null; const ggE = q('.gg');
  ggE.addEventListener('pointerdown', (ev) => { gx = ev.clientX; });
  ggE.addEventListener('pointermove', (ev) => { if (gx === null || (!skub && Math.abs(ev.clientX - gx) < 8)) return; if (!skub) { clearTimeout(holdT); try { ggE.setPointerCapture(ev.pointerId); } catch (e) { /* uden betydning */ } } clearTimeout(gT); skubTil(ev); });
  const slip = () => { gx = null; if (!skub) return; spis = true; clearTimeout(gT); gT = setTimeout(() => { skub = false; ggE.classList.remove('sk'); txt(q('.g1'), g1T); }, 3500); };
  ['pointerup', 'pointercancel'].forEach((z) => ggE.addEventListener(z, slip));
  const watt = (id) => { const v = val(id), u = S(id)?.attributes?.unit_of_measurement; return v === null ? null : u === 'kW' ? v * 1000 : u === 'W' ? v : null; };
  const wt = (w) => w === null ? '—' : Math.abs(w) >= 1000 ? dec(w / 1000, w >= 9950 ? 1 : 2) + ' kW' : dec(Math.round(w)) + ' W';
  const fart = (w) => Math.max(0.35, Math.min(2.4, 2.6 - Math.log10(Math.max(60, w)) * 0.55)).toFixed(1) + 's';
  const energi = () => {
    let kb = watt('sensor.stroem_koeb'), sg = watt('sensor.stroem_salg'), pv = watt('sensor.stroem_sol'), ev = watt('sensor.stroem_ladeboks'); pv = pv === null ? null : Math.abs(pv) < 15 ? 0 : Math.abs(pv); ev = ev === null ? null : ev < 15 ? 0 : ev;
    /* Har måleren kun ét tal, er salget de negative værdier */
    if (kb !== null && kb < 0) { sg = Math.max(sg || 0, -kb); kb = 0; }
    const huse = kb === null ? null : Math.max(0, kb + (pv || 0) - (sg || 0) - (ev || 0)), sael = (sg || 0) > 30 && sg > (kb || 0);
    const set = (k, navn, w, c, fl, f, wf) => { const n = E[k]; if (!n) return; cls(n, 'e' + c); txt(n.querySelector('.nn'), navn); txt(n.querySelector('b'), wt(w)); const p = n.querySelector('.pk'); cls(p, 'pk' + (fl ? ' paa' : '')); if (fl) { sty(p, '--f', f); sty(p, '--d', fart(wf)); } };
    set('sol', 'Solceller', pv, ' sol' + (pv ? '' : ' stille'), pv > 0, 'var(--y)', pv);
    set('net', sael ? 'Salg' : 'Køb', sael ? sg : kb, sael ? ' gn' : '', !sael && kb > 30, 'var(--b)', kb);
    set('hus', 'Huset', huse, '', ev > 0, 'var(--g)', ev);
    set('lad', 'Ladeboks', ev, ev > 0 ? ' gn' : ' stille', false, '', 0);
  };

  /* Den frie flise: to linjer, som hver er en enhed eller en fast tekst */
  const flise = () => { const n = E.flise; if (!n) return; const f = C.flise, l = [f.linje1, f.linje2].map((x) => { const s = typeof x === 'string' ? S(x) : null; return s ? (ok(s.state) ? cut(s.state, 60) : '') : /^[a-z_]+\.[a-z0-9_]+$/.test(x || '') ? '' : x || ''; }), ny = !!f.ny && (on(f.ny) || val(f.ny) > 0); cls(n, 'k fri' + (ny ? ' ny' : '')); txt(n.querySelector('.tk'), l[0]); txt(n.querySelector('.tk2'), l[1]); };

  /* Hvidevarer: viser den eller dem, der kører, og skifter mellem dem hvert 7. sekund */
  let maalNu = ''; const OV = {};
  const MAS = [['opvasker', I.opv, 'opv'], ['vaskemaskine', I.vask, 'vask'], ['toerretumbler', I.toer, 'toer'], ['ovn', I.ovn, 'ovn'], ['dampovn', I.ovn, 'damp']].filter((m) => C.maskiner[m[0]]).map((m) => [MASKINER[m[0]], m[1], m[0], m[0], '#' + m[0], m[2]]);
  /* De små levende billeder i flisen. Hvert lag er sit eget, så kun flytning og gennemsigtighed animeres */
  const mini = (t, k) => { const L = (c, x) => '<svg class="' + c + '" viewBox="0 0 70 70">' + x + '</svg>', B = (a, b) => L('l0', '<defs><radialGradient id="mt' + t + k + '"><stop offset="0" stop-color="' + a + '"></stop><stop offset="1" stop-color="' + b + '"></stop></radialGradient></defs><rect width="70" height="70" fill="url(#mt' + t + k + ')"></rect>'), G = L('l0', '<path d="M12 24A26 26 0 0 1 27 11" stroke="#fff" stroke-width="3.500" stroke-linecap="round" fill="none" opacity=".45"></path>');
    const hul = '<g fill="#1e2636">' + [[27, 13], [17, 9], [7, 5]].map((q) => Array.from({ length: q[1] }, (_, i) => '<circle cx="' + (35 + Math.cos(i * 6.283 / q[1]) * q[0]).toFixed(1) + '" cy="' + (35 + Math.sin(i * 6.283 / q[1]) * q[0]).toFixed(1) + '" r="1.700"></circle>').join('')).join('') + '</g>';
    const toej = '<path d="M14 45l8 -9 7 3 2 10 -8 9 -10 -5z" fill="#e8737d"></path><path d="M27 41q7 -6 13 0t10 1l-2 12q-9 -4 -13 0t-11 0z" fill="#7fb8ff"></path><path d="M45 34l9 3 2 13 -7 4 -7 -9z" fill="#4f6fae"></path><path d="M24 53q8 -5 13 0t12 -1l-3 11q-9 3 -20 0z" fill="#86e0b4"></path><path d="M33 31l9 -2 4 10 -9 5 -6 -5z" fill="#cbb8f5"></path><path d="M20 33l6 -3 3 9 -6 4z" fill="#ffd166"></path>';
    const tall = '<g>' + [19, 27, 35, 43].map((x) => '<g transform="translate(' + x + ' 32) rotate(9)"><ellipse rx="6" ry="17" fill="#c3cfe0"></ellipse><ellipse cx="1.500" rx="4.600" ry="15" fill="#ffffff"></ellipse></g>').join('') + '</g><path d="M6 46H64M12 35V46M23 35V46M34 35V46M45 35V46M56 35V46" stroke="#aebbd0" stroke-width="2" fill="none"></path>';
    const bolle = '<path d="M13 47Q11 33 23 31Q35 33 33 47z" fill="#e0a24c"></path><path d="M37 47Q35 33 47 31Q59 33 57 47z" fill="#d6953f"></path><path d="M19 37l6 5M43 37l6 5" stroke="#8a4f1d" stroke-width="2" stroke-linecap="round"></path><path d="M8 50H62" stroke="#9aa8bf" stroke-width="2.500"></path>', groent = '<path d="M22 40h6l-1 9h-4zM43 41h5l-1 8h-3z" fill="#a7cf7a"></path><g fill="#57a857"><circle cx="19" cy="35" r="7"></circle><circle cx="30" cy="35" r="7"></circle><circle cx="25" cy="29" r="8"></circle><circle cx="41" cy="38" r="5"></circle><circle cx="50" cy="38" r="5"></circle><circle cx="46" cy="33" r="6"></circle></g><path d="M8 50H62" stroke="#9aa8bf" stroke-width="2.500"></path>';
    const sky = L('sk', [[18, 58, 14], [36, 54, 16], [54, 59, 14]].map((c) => '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="#fff" opacity=".5"></circle>').join('')), slut = k === 'done';
    if (t === 'vask' || t === 'toer') return B('#7d8aa2', '#2f3a50') + L('l0', hul) + L(slut ? 'l0' : 'tj' + (t === 'toer' ? ' fx' : ''), toej) + (slut ? '' : t === 'vask' ? '<svg class="va" viewBox="0 0 140 70"><path d="M0 42q8.750 -7 17.500 0t17.500 0t17.500 0t17.500 0t17.500 0t17.500 0t17.500 0t17.500 0V70H0z" fill="#4f9cf0" opacity=".55"></path></svg>' : L('gl', '<circle cx="35" cy="35" r="35" fill="' + (k === 'cool' ? '#8cc4ff' : '#ffb45c') + '" opacity=".34"></circle>')) + G;
    if (t === 'opv') return (slut ? B('#33584c', '#182e29') : k === 'dry' ? B('#6b4a34', '#2e211c') : B('#2f5486', '#142744')) + L('l0', tall) + (slut ? L('l0', '<path transform="translate(52 20)" d="M0 -9Q1.500 -1.500 9 0Q1.500 1.500 0 9Q-1.500 1.500 -9 0Q-1.500 -1.500 0 -9z" fill="#fff"></path>') : k === 'dry' ? sky : L('sp', '<path d="M12 66L8 54M24 66L21 53M35 66V52M46 66L49 53M58 66L62 54" stroke="#bfe0ff" stroke-width="3" stroke-linecap="round"></path>') + L('sp to', '<path d="M18 66L15 54M30 66L28 53M41 66L43 53M52 66L55 54" stroke="#bfe0ff" stroke-width="3" stroke-linecap="round"></path>'));
    if (k === 'steam') return B('#5f8f9e', '#1b3640') + L('l0', groent) + sky;
    if (k === 'warm') return B('#6a3024', '#24110f') + L('gl', '<path d="M35 19L52 49H18z" fill="none" stroke="#f7c77d" stroke-width="4" stroke-linejoin="round"></path><path d="M35 30V39M35 44V44.300" stroke="#f7c77d" stroke-width="4" stroke-linecap="round"></path>');
    return (slut ? B('#a86a32', '#3a2011') : B('#d4722a', '#4a1c0c')) + L('l0', t === 'damp' && slut ? groent : bolle) + (slut ? '' : L('gl', '<path d="M14 18q3.500 -5 7 0t7 0t7 0t7 0t7 0t7 0" stroke="#ff8a3d" stroke-width="3.500" fill="none" stroke-linecap="round"></path><path d="M14 58q3.500 -5 7 0t7 0t7 0t7 0t7 0t7 0" stroke="#ff8a3d" stroke-width="3.500" fill="none" stroke-linecap="round"></path>')); };
  const gemt = (k, v) => { try { if (v !== undefined) localStorage.setItem(k, v); return localStorage.getItem(k); } catch (e) { return null; } };
  const maskiner = () => {
    if (!E.mas) return;
    const l = [];
    for (const [navn, ic, a, b, nav, t] of MAS) {
      const oid = 'sensor.' + a + '_operation_state', op = String(st(oid) || '').toLowerCase().split('.').pop().replace(/[_\s-]/g, ''), fin = on('binary_sensor.' + b + '_program_finished'), pr = val('sensor.' + a + '_program_progress') || 0;
      const mi = (id) => { const v = val(id); return v === null ? null : Math.max(0, Math.ceil(v * ({ h: 60, min: 1, s: 1 / 60 }[String(S(id)?.attributes?.unit_of_measurement || 'h').toLowerCase()] ?? 60) - 1e-7)); }, m = mi('sensor.' + a + '_remaining_program_time');
      const tid = m === null ? '' : m === 0 ? 'færdig om lidt' : (m >= 60 ? Math.floor(m / 60) + ' t ' + (m % 60 ? p2(m % 60) + ' min ' : '') : m + ' min ') + 'tilbage', ovn = t === 'ovn' || t === 'damp', koer = ['run', 'running'].includes(op), pau = ['pause', 'paused'].includes(op), nu = Date.now(), fra = Date.parse(S(oid)?.last_changed) || nu;
      const set = ovn ? val('number.' + a + '_setpoint_temperature') : null, fa = String(st('sensor.' + a + (t === 'opv' ? '_program_phase' : '_process_phase')) || '').toLowerCase().split('.').pop().replace(/[^a-z]/g, ''), damp = t === 'damp' && /steam|damp|proving|defrost|reheat/i.test(String(st('sensor.' + a + '_active_program')));
      /* Tørretumbleren og opvaskeren melder ofte 0 %, så fremdriften regnes også ud fra tiden. Pop-uppen bruger de samme tal */
      const G = window.__hvProg || (window.__hvProg = {}); if (koer || pau) { const br = (nu - fra) / 6e4; G[oid] = Math.max(G[oid] || 0, pr, koer && m !== null && br > 0 ? br / (br + m) * 100 : 0); } else delete G[oid];
      const p = m === null && !pr ? 0 : Math.round(Math.min(100, G[oid] || 0));
      let hvad = 'Kører', k = 'run';
      if (t === 'opv') { hvad = { prerinse: 'Forskyller', mainwash: 'Vasker', finalrinse: 'Skyller', drying: 'Tørrer' }[fa] || 'Kører'; if (fa === 'drying') k = 'dry'; }
      if (t === 'toer') { const H = window.__hvTrin || (window.__hvTrin = {}), kol = /cool|cold/.test(fa); if (koer || pau) { if (H.s && Math.abs(H.s - fra) > 1000 && p < 5) H.n = 0; H.s = fra; H.n = Math.max(H.n || 0, { irondryreached: 1, gentlydryreached: 1, cupboarddryreached: 2, cupboarddryplusreached: 2, extradryreached: 3 }[fa] || 0); } else { H.n = 0; H.s = 0; }
        hvad = kol ? 'Køler af' : { cleaningheatexchanger: 'Renser sig selv', guardingwrinkle: 'Holder krølfrit' }[fa] || ['Tørrer', 'Strygetør', 'Skabstør', 'Ekstra tør'][H.n]; if (kol) k = 'cool'; const mt = { irondry: 'Strygetør', gentledry: 'Skånsom tør', cupboarddry: 'Skabstør', cupboarddryplus: 'Skabstør+', extradry: 'Ekstra tør' }[String(st('select.' + a + '_drying_target') || '').toLowerCase().split('.').pop().replace(/[^a-z]/g, '')]; if (mt && maalNu !== mt) { maalNu = mt; gemt('hv:select.' + a + '_drying_target', mt); } }
      if (ovn) { hvad = [damp ? 'Damper' : '', set ? Math.round(set) + '°' : ''].filter(Boolean).join(' ') || 'Kører'; if (damp) k = 'steam'; if ((koer || pau) && nu - (OV[a] || 0) > 20000) { OV[a] = nu; gemt('hv:ovn:' + a, JSON.stringify({ t: nu, set: set || 0 })); } }
      const add = (c, tx, p, k) => l.push({ navn, ic, nav, c, t: tx, p, m: k ? t + ' ' + k : '' });
      if (['error', 'failed', 'failure', 'actionrequired', 'aborting'].includes(op)) add('fejl', op === 'aborting' ? 'Afbryder programmet' : 'Kræver handling', 100);
      else if (koer) add('korer ' + (k === 'steam' ? 'dp' : ovn || k === 'dry' || t === 'toer' && k !== 'cool' ? 'vr' : 'bl'), [hvad, tid].filter(Boolean).join(' · '), p, k);
      else if (pau) add('varm', ['På pause', tid].filter(Boolean).join(' · '), p, k + ' pau');
      else if (op === 'delayedstart') add('', 'Udskudt start', 0);
      else if (op === 'finished' || (['inactive', 'ready'].includes(op) && fin)) add('faerdig', ovn ? 'Færdig · tag maden ud' : 'Færdig · klar til at tømme', 100, 'done');
      else if (ovn) { let o = null; try { o = JSON.parse(gemt('hv:ovn:' + a)); } catch (e) {} if (o && o.set >= 100 && nu - o.t < 27e5) add('varm', 'Slukket · kan stadig være varm', 0, 'warm'); }
    }
    /* Maskinen sletter sluttiden, når skuffen er ude, så resttiden huskes fra sidste aflæsning (bruges også af pop-uppen) */
    const afHusk = (n, k, rem, tot, nu) => { const A = window.__afM || (window.__afM = { 1: {}, 2: {} }), m = A[n];
      if (['unavailable', 'unknown'].includes(k)) return m;
    if (k === 'cooking' && rem !== null) A[n] = { r: rem, t: tot, m: 1, f: tot ? Math.min(1, Math.max(0, 1 - rem / tot)) : 0 };
      else if (k === 'cookingend') { if (!m.d) A[n] = { r: 0, t: tot, m: 1, f: 1, d: nu }; }
      else if (k === 'pullout') m.o = 1;
      else if (['standby', ''].includes(k)) { if (!(m.d && !m.o && nu - m.d < 900000)) A[n] = {}; }
      else if (!['cooking', 'cookingstop', 'preheatstop', 'hold'].includes(k)) A[n] = {};
      return A[n]; };
    /* Airfryeren: tid og tilstand for de to kurve, som deler én skuffe */
    { const FP = 'sensor.airfryer_basket_', kv = [1, 2].map((i) => ({ i, s: String(ok(st(FP + i + '_cooking_status')) ? st(FP + i + '_cooking_status') : 'standby').toLowerCase().replace(/[^a-z]/g, ''), e: Date.parse(st(FP + i + '_cooking_end')), t: (val(FP + i + '_cooking_set_time') || 0) * 1000 })).filter((x) => !['standby', 'off', 'idle'].includes(x.s));
      const nu = Date.now(), M = [1, 2].map((i) => { const x = kv.find((y) => y.i === i); return afHusk(i, x ? x.s : ok(st(FP + i + '_cooking_status')) ? '' : 'unavailable', x && x.s === 'cooking' && Number.isFinite(x.e) ? Math.max(0, x.e - nu) : null, x ? x.t : 0, nu); }), hv = M.filter((m) => m.r > 0).sort((a, b) => a.r - b.r)[0], hp = hv ? Math.max(1, Math.round(hv.f * 100)) : 0, hm = hv ? ' · ' + Math.max(1, Math.ceil(hv.r / 60000)) + ' min tilbage' : '';
      const er = (z) => kv.filter((x) => x.s === z), kog = er('cooking').sort((x, y) => (x.e || 9e15) - (y.e || 9e15)), fin = er('cookingend'), add = (c, t, p) => l.push({ navn: 'Airfryer', ic: I.fryer, nav: '#airfryer', c, t, p });
      if (er('pullout').length) add('varm', 'Skuffen er ude' + hm, hp);
      else if (fin.length) add('faerdig', (kog.length ? 'Kurv ' + fin[0].i + ' er færdig' : 'Færdig') + ' · tag maden ud', 100);
      else if (kog.length) { const x = kog[0], m = Number.isFinite(x.e) ? Math.ceil((x.e - Date.now()) / 60000) : null; add('korer', (kog.length > 1 ? 'Begge kurve' : 'Kurv ' + x.i) + (m === null ? ' er i gang' : m < 1 ? ' · færdig om lidt' : ' · ' + m + ' min tilbage'), x.t && m !== null ? Math.max(1, Math.min(100, 100 - (x.e - Date.now()) / x.t * 100)) : 0); }
      else if (kv.length) add(kv[0].s === 'heating' ? 'korer' : 'varm', { heating: 'Varmer op', preheatend: 'Varm og klar', ready: 'Klar', hold: 'Holder varm', appointing: 'Udskudt start' }[kv[0].s] || 'På pause' + hm, ['cookingstop', 'preheatstop'].includes(kv[0].s) ? hp : 0); }
    l.sort((x, y) => (y.c === 'fejl') - (x.c === 'fejl'));
    const n = E.mas, i = l.length > 1 ? Math.floor(Date.now() / 7000) % l.length : 0, x = l[i] || { navn: 'Hvidevarer', ic: I.vask, nav: '', c: '', t: 'Alt er slukket', p: 0 };
    cls(n, 'k mas' + (x.c ? ' ' + x.c : '')); n.dataset.nav = x.nav; { const mt = n.querySelector('.mt'), mk = x.m || ''; if (mt._k !== mk) { mt._k = mk; const [a, b, c] = mk.split(' '); mt.className = 'mt' + (mk ? ' vis' : '') + (c ? ' pau' : ''); mt.innerHTML = mk ? mini(a, b) : ''; } } att(n.querySelector('.o > svg.i path'), 'd', x.ic); att(n.querySelector('.ri circle'), 'stroke-dasharray', x.p > 0 ? Math.min(100, x.p) + ' 200' : '0 200'); sty(n.querySelector('.ri circle'), 'opacity', x.p > 0 ? '1' : '0');
    const b = n.querySelector('.w b'), nv = x.navn + (l.length > 1 ? '<small>' + (i + 1) + ' af ' + l.length + '</small>' : ''); if (b._v !== nv && b._v) { const w = n.querySelector('.w'); w.classList.remove('skift'); if (!root.classList.contains('pause')) { void w.offsetWidth; w.classList.add('skift'); } } html(b, nv); txt(n.querySelector('.tk'), x.t);
  };

  /* Bundlinjen */
  const bund = () => {
    const m = q('.mn.mu'); if (m) { const sp = C.musik.filter((x) => st(x.enhed) === 'playing' && !['tvshow', 'video', 'movie', 'tv'].includes(S(x.enhed)?.attributes?.media_content_type)); cls(m, 'mn mu' + (sp.length ? ' spil' : '')); const a = sp.length ? S(sp[0].enhed).attributes : {};
      txt(m.querySelector('b'), sp.length ? [a.media_title || a.media_channel || a.source || 'Musik', a.media_artist].filter(Boolean).join(' · ') : 'Musik'); const rn = sp.map((x) => x.navn || a.friendly_name || ''); txt(m.querySelector('.w span'), rn.length ? (rn.length > 1 ? rn.slice(0, -1).join(', ') + ' og ' + rn[rn.length - 1] : rn[0]) : 'Intet spiller'); }
    if (E.robot) { const rb = C.stoevsuger.some((id) => ['cleaning', 'returning'].includes(st(id))); cls(E.robot, 'mn' + (rb ? ' gn' : '')); E.robot.querySelector('.dr').classList.toggle('paa', rb); sty(E.robot, '--d', '2.4s'); txt(E.robot.querySelector('.el'), rb ? 'Støvsuger' : 'Rengøring'); }
    if (E.vent) { const vk = st('climate.vent_klima'), vn = C.ventilation.klima ? ok(vk) && vk !== 'off' : true, tr = val('number.vent_trin') ?? 1; E.vent.querySelector('.dr').classList.toggle('paa', vn && tr > 0); sty(E.vent, '--d', ['8s', '7s', '4s', '2.2s', '1.2s'][Math.max(0, Math.min(4, Math.round(tr)))]); }
  };

  const DEL = [ur, familie, vejr, rum, kameraer, bil, pris, energi, flise, maskiner, bund], sagt = {};
  F.run = () => { for (const f of DEL) { try { f(); } catch (e) { if (!sagt[f.name]) { sagt[f.name] = 1; console.warn('Forside: ' + f.name, e); } } } };
  F.snart = () => { if (!F.tm) F.tm = setTimeout(() => { F.tm = 0; F.t = Date.now(); F.run(); }, 400); };
  setInterval(() => { if (!host.isConnected) return; ur(); if (Date.now() - F.t > 3000) { F.t = Date.now(); F.run(); } }, 1000);
  pause();
  return F;
})();
F.hass = hass;
if (Date.now() - F.t > 400) { F.t = Date.now(); F.run(); } else F.snart();
return '';
};

/* ---------- Bilen ---------- */
const BIL_STIL = `
.bubble-content-container, .bubble-background { display: none !important; }
ha-card, .bubble-container, .bubble-button-card-container { height: auto !important; min-height: 0 !important; background: transparent !important; border: none !important; box-shadow: none !important; overflow: visible !important; }
.bubble-button-card-container > *:not(.bil) { pointer-events: none !important; }
.bil { position: relative; z-index: 2; pointer-events: auto !important; container-type: inline-size; color: #f6f9ff; font-variant-numeric: tabular-nums; -webkit-tap-highlight-color: transparent; }
:where(.bil) button { font: inherit; color: inherit; border: none; margin: 0; padding: 0; background: transparent; box-sizing: border-box; cursor: pointer; -webkit-tap-highlight-color: transparent; }
:where(.bil) button:focus-visible { outline: 2px solid #a7d0ff; outline-offset: 2px; }
:where(.bil) button:disabled { cursor: default; }
:where(.bil) h2 { margin: 0; font-size: 19px; font-weight: 500; }
.bil-g { display: grid; grid-template-columns: minmax(0, 1.75fr) minmax(0, 1fr); gap: 14px; }
.bil-g > section { box-sizing: border-box; min-width: 0; }
.b-card { background: #1e304a; border-radius: 28px; }
.b-sub { font-size: 14px; color: #bdcee4; }
.b-mut { font-size: 13px; color: #b1c4dd; }
.b-hero { background: var(--hbg); border: 1px solid var(--hbd); border-radius: 28px; padding: 18px 26px 16px; display: flex; flex-direction: column; justify-content: space-between; gap: 4px; }
.b-top { display: flex; align-items: flex-start; gap: 16px; }
.b-soc { display: flex; align-items: baseline; gap: 18px; flex-wrap: wrap; }
.b-soc b { font-size: 78px; font-weight: 300; line-height: 0.95; letter-spacing: -2px; }
.b-soc b small { font-size: 36px; font-weight: 300; margin-left: 6px; letter-spacing: 0; color: #bdcee4; }
.b-soc > span { font-size: 22px; color: #bdcee4; }
.b-chip { margin-left: auto; margin-top: 4px; display: inline-flex; align-items: center; gap: 8px; height: 36px; padding: 0 16px; border-radius: 999px; background: var(--cb); color: var(--cf); font-size: 15px; font-weight: 500; white-space: nowrap; flex: none; }
.b-chip::before { content: ''; width: 8px; height: 8px; border-radius: 50%; background: currentColor; }
.b-pic { position: relative; width: 86%; margin: 0 auto; aspect-ratio: 1730 / 540; }
.b-pic img { position: absolute; left: 19.08%; top: 1.85%; width: 80.92%; height: auto; display: block; }
.b-pic svg { position: absolute; left: 0; top: 0; width: 100%; height: 100%; overflow: visible; }
.b-flow { stroke-dasharray: 0 30; animation: bil-flow 0.9s linear infinite; }
@keyframes bil-flow { to { stroke-dashoffset: -30; } }
.b-bw { position: relative; padding-bottom: 20px; }
.b-bar { position: relative; height: 14px; border-radius: 999px; background: #263c59; }
.b-bar > i { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 999px; background: var(--ac); overflow: hidden; }
.b-bar.chg > i { box-shadow: 0 0 14px rgba(164, 221, 179, 0.35); }
.b-bar > i > b { position: absolute; top: 0; bottom: 0; left: -80px; width: 80px; background: linear-gradient(90deg, rgba(255, 255, 255, 0), rgba(255, 255, 255, 0.65), rgba(255, 255, 255, 0)); animation: bil-shine 2.2s ease-in infinite; }
@keyframes bil-shine { to { left: 100%; } }
.b-bar > u { position: absolute; top: 0; bottom: 0; border-radius: 0 999px 999px 0; background: var(--ac); opacity: 0.1; animation: bil-ghost 2.2s ease-in-out infinite; }
@keyframes bil-ghost { 50% { opacity: 0.3; } }
.b-bar > s { position: absolute; top: 0; bottom: 0; width: 2px; margin-left: -1px; background: var(--hbg); text-decoration: none; }
.b-bar > em { position: absolute; top: -6px; width: 3px; height: 26px; border-radius: 2px; background: #f6f9ff; transform: translateX(-1.5px); }
.b-sc { position: absolute; left: 0; right: 0; top: 22px; height: 16px; font-size: 12px; color: #8a95a8; }
.b-sc span { position: absolute; top: 0; transform: translateX(-50%); white-space: nowrap; }
.b-sc span.l { transform: none; }
.b-sc span.r { transform: translateX(-100%); }
.b-sc span.mal { color: #f6f9ff; font-weight: 500; }
.b-note { margin: 12px 0 0; font-size: 16px; line-height: 1.4; color: #d4e2f5; }
.b-ld { padding: 18px 22px; display: flex; flex-direction: column; gap: 12px; }
.b-hd { display: flex; align-items: center; gap: 12px; }
.b-hd > svg { flex: none; }
.b-hd > .b-mut { margin-left: auto; font-size: 14px; text-align: right; }
.b-hd > .b-mut.bad { color: #ffafa9; }
.b-kw { display: flex; align-items: baseline; gap: 8px; margin-top: 2px; }
.b-kw b { font-size: 52px; font-weight: 300; line-height: 1; }
.b-kw span { font-size: 22px; color: #bdcee4; }
.b-two { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.b-two > div { background: #263c59; border-radius: 18px; padding: 12px 14px; min-width: 0; }
.b-two .b-v { font-size: 20px; font-weight: 500; margin-top: 3px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.b-two .b-sub { font-size: 13px; }
.b-act { height: 50px; border-radius: 999px; background: var(--ab) !important; color: var(--af) !important; font-size: 17px !important; font-weight: 500; display: flex; align-items: center; justify-content: center; gap: 10px; width: 100%; }
.b-act svg { flex: none; }
.b-act.busy { opacity: 0.55; pointer-events: none; }
.b-amp-h { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
.b-amp { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 8px; margin-top: 8px; }
.b-amp button { height: 46px; border-radius: 14px; background: #263c59; color: #bdcee4; font-size: 17px; font-weight: 500; }
.b-amp button.on { background: #233a57; color: #f6f9ff; box-shadow: inset 0 0 0 1.5px rgba(172, 207, 245, 0.55); }
.b-amp button.busy { opacity: 0.6; }
.b-pl { padding: 16px 26px 14px; display: flex; flex-direction: column; gap: 8px; }
.pl-h { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; }
.pl-t { display: flex; flex-direction: column; gap: 2px; min-width: 0; flex: 1 1 260px; }
.pl-c { margin-left: auto; display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
.pl-tg { display: inline-flex; align-items: center; gap: 10px; height: 44px; padding: 0 18px 0 10px; border-radius: 999px; background: #263c59; font-size: 15px; font-weight: 500; }
.pl-tg i { position: relative; width: 40px; height: 24px; border-radius: 999px; background: #354b66; display: block; flex: none; }
.pl-tg i::after { content: ''; position: absolute; top: 3px; left: 3px; width: 18px; height: 18px; border-radius: 50%; background: #bdcee4; transition: left 0.2s, background 0.2s; }
.pl-tg.on { background: #233a57; }
.pl-tg.on i { background: #5e8fc4; }
.pl-tg.on i::after { left: 19px; background: #ffffff; }
.pl-kl { display: inline-flex; align-items: center; gap: 6px; height: 52px; padding: 4px; box-sizing: border-box; border-radius: 999px; background: #263c59; }
.pl-kl button { width: 44px; height: 44px; border-radius: 50%; background: #3a4555; display: flex; align-items: center; justify-content: center; flex: none; }
.pl-kl button:disabled { opacity: 0.35; }
.pl-kv { display: flex; flex-direction: column; align-items: center; min-width: 76px; line-height: 1.15; }
.pl-kv span { font-size: 11px; color: #bdcee4; }
.pl-kv b { font-size: 20px; font-weight: 500; }
.pl-ch { position: relative; height: 112px; margin-top: 22px; }
.pl-bars { position: absolute; left: 0; right: 0; top: 0; bottom: 0; display: flex; align-items: flex-end; gap: 3px; }
.pl-bars.n2 { gap: 2px; }
.pl-bars i { flex: 1 1 0; min-width: 0; border-radius: 3px 3px 0 0; display: block; }
.pl-ch svg { position: absolute; left: 0; top: 0; width: 100%; height: 100%; overflow: visible; }
.pl-end { position: absolute; right: 4px; transform: translateY(-160%); font-size: 13px; font-weight: 500; background: #1e304a; padding: 1px 6px; border-radius: 6px; white-space: nowrap; }
.pl-nu, .pl-klm { position: absolute; top: -22px; bottom: 0; }
.pl-nu { width: 2px; background: #f6f9ff; transform: translateX(-1px); }
.pl-klm { width: 0; border-left: 2px dashed #ffd493; transform: translateX(-1px); }
.pl-nu span, .pl-klm span { position: absolute; top: -1px; font-size: 12px; font-weight: 500; white-space: nowrap; }
.pl-nu span { left: 7px; color: #f6f9ff; }
.pl-klm span { right: 7px; color: #ffd493; }
.pl-klm.r span { right: auto; left: 7px; }
.pl-ax { position: relative; height: 16px; font-size: 13px; color: #b1c4dd; }
.pl-ax span { position: absolute; top: 0; transform: translateX(-50%); white-space: nowrap; }
.pl-ax span.l { transform: none; }
.pl-ax span.r { transform: translateX(-100%); }
.pl-lg { display: flex; gap: 8px 22px; font-size: 13px; color: #bdcee4; flex-wrap: wrap; }
.pl-lg span { display: inline-flex; align-items: center; gap: 8px; }
.pl-lg i { display: block; width: 12px; height: 12px; border-radius: 3px; }
.pl-lg i.ln { width: 18px; height: 3px; border-radius: 2px; background: repeating-linear-gradient(to right, #f6f9ff 0 4px, transparent 4px 7px); }
.pl-lg i.dl { width: 0; height: 14px; border-radius: 0; border-left: 2px dashed #ffd493; }
.pl-no { height: 112px; display: flex; align-items: center; justify-content: center; border-radius: 18px; background: #263c59; color: #bdcee4; font-size: 15px; }
.b-inf { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-rows: minmax(0, 1fr); gap: 12px; }
.b-tile { background: #1e304a; border-radius: 22px; padding: 12px 18px; display: flex; flex-direction: column; justify-content: center; gap: 6px; min-width: 0; text-align: left; }
.b-tile .b-tl { display: flex; align-items: center; gap: 8px; color: #bdcee4; font-size: 14px; }
.b-tile .b-tl svg { flex: none; }
.b-tile .b-v { font-size: 22px; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.b-tile .b-v.warn { color: #ffd493; }
.b-tile .b-mut { min-height: 16px; }
button.b-tile { color: #f6f9ff; }
.b-use { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.b-use > div { background: #1e304a; border-radius: 22px; padding: 10px 20px; display: flex; align-items: center; gap: 16px; min-width: 0; }
.b-use .u-l { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.b-use .u-l b { font-size: 22px; font-weight: 500; white-space: nowrap; }
.b-use .u-k { margin-left: auto; display: flex; flex-direction: column; align-items: flex-end; gap: 2px; text-align: right; }
.b-use .u-k b { font-size: 18px; font-weight: 400; color: #a7d0ff; white-space: nowrap; }
.b-use .ast, .b-use .u-ls, .b-fn { display: none; }
.b-fn { grid-column: 1 / -1; margin: -6px 4px 0; font-size: 12px; color: #b1c4dd; }
.b-mapw { display: none; box-sizing: border-box; background: #101a2b; }
.b-mapw.open { display: flex; flex-direction: column; gap: 12px; position: absolute; left: 0; top: 0; right: 0; bottom: 0; z-index: 5; }
.b-mapw .m-h { display: flex; align-items: center; gap: 12px; min-height: 46px; }
.b-mapw .m-h > svg { flex: none; }
.b-mapw .m-w { font-size: 15px; }
.b-mapw .m-x { margin-left: auto; height: 46px; padding: 0 20px 0 16px; border-radius: 999px; background: #314c6d; color: #f6f9ff; font-size: 15px; font-weight: 500; display: inline-flex; align-items: center; gap: 8px; flex: none; }
.b-mapc { flex: 1 1 auto; min-height: 0; border-radius: 24px; overflow: hidden; background: #1e304a; }
.b-mapc > * { display: block; }
@media (prefers-reduced-motion: reduce) { .b-flow, .b-bar > u { animation: none; } .b-bar > i > b { display: none; } }
@container (max-width: 860px) {
  .bil-g { grid-template-columns: minmax(0, 1fr); gap: 14px; }
  .b-mapw.open { position: static; margin-top: 14px; }
  .b-mapc { flex: none; }
}
@container (max-width: 600px) {
  :where(.bil) h2 { font-size: 18px; }
  .b-hero { border-radius: 24px; padding: 18px 18px 16px; gap: 8px; }
  .b-pic { width: 100%; }
  .b-top { flex-direction: column; gap: 8px; }
  .b-soc { gap: 12px; }
  .b-soc b { font-size: 72px; letter-spacing: -1.5px; }
  .b-soc b small { font-size: 34px; margin-left: 4px; }
  .b-soc > span { font-size: 18px; }
  .b-chip { margin: 0; align-self: flex-start; height: 32px; padding: 0 14px; font-size: 14px; }
  .b-bar { height: 12px; }
  .b-bar > em { top: -5px; height: 22px; }
  .b-sc { top: 19px; font-size: 11.5px; }
  .b-sc span.o, .b-sc span.nm { display: none; }
  .b-note { margin-top: 12px; font-size: 15px; }
  .b-card { border-radius: 24px; }
  .b-ld { padding: 18px; gap: 14px; }
  .b-hd > .b-mut { font-size: 13px; }
  .b-kw b { font-size: 48px; }
  .b-kw span { font-size: 18px; }
  .b-two { gap: 8px; }
  .b-two > div { border-radius: 16px; padding: 11px 13px; }
  .b-two .b-v { font-size: 18px; }
  .b-two .b-sub { font-size: 12px; }
  .b-act { height: 52px; font-size: 16px !important; }
  .b-amp { gap: 6px; }
  .b-amp button { height: 48px; border-radius: 12px; font-size: 15px; }
  .b-pl { padding: 18px; gap: 12px; }
  .pl-ch { margin-top: 22px; }
  .pl-h { flex-direction: column; align-items: stretch; gap: 12px; }
  .pl-t { flex: none; gap: 3px; }
  .pl-t .b-sub { font-size: 13px; line-height: 1.4; }
  .pl-c { margin-left: 0; flex-direction: column; align-items: stretch; gap: 12px; }
  .pl-tg { align-self: flex-start; }
  .pl-kl { height: 56px; padding: 6px; justify-content: space-between; }
  .pl-kv { flex-direction: row; align-items: baseline; gap: 8px; }
  .pl-kv span { font-size: 13px; }
  .pl-kv b { font-size: 21px; }
  .pl-ch { height: 120px; }
  .pl-bars, .pl-bars.n2 { gap: 1px; }
  .pl-bars i { border-radius: 2px 2px 0 0; }
  .pl-nu span, .pl-klm span { font-size: 11px; }
  .pl-nu span { left: 6px; }
  .pl-klm span { right: 6px; }
  .pl-klm.r span { left: 6px; }
  .pl-end { font-size: 12px; right: 2px; }
  .pl-ax { font-size: 12px; }
  .pl-ax span.o { display: none; }
  .pl-lg { gap: 8px 16px; font-size: 12px; }
  .pl-lg span { gap: 6px; }
  .pl-lg i { width: 10px; height: 10px; }
  .pl-lg i.ln { width: 16px; }
  .pl-lg i.dl { height: 12px; }
  .pl-no { height: 120px; font-size: 14px; }
  .b-inf { gap: 10px; }
  .b-tile { border-radius: 20px; padding: 14px 16px; gap: 5px; }
  .b-ld { gap: 14px; }
  .b-tile .b-tl { font-size: 13px; gap: 7px; }
  .b-tile .b-tl svg { width: 16px; height: 16px; }
  .b-tile .b-v { font-size: 19px; }
  .b-tile .b-mut { font-size: 12px; }
  .b-use { gap: 8px; }
  .b-use > div { border-radius: 18px; padding: 12px; flex-direction: column; align-items: flex-start; gap: 3px; }
  .b-use .u-l { gap: 3px; }
  .b-use .u-l .b-sub { font-size: 12px; }
  .b-use .u-l b { font-size: 17px; }
  .b-use .u-k { margin: 0; align-items: flex-start; text-align: left; }
  .b-use .u-k b { font-size: 13px; }
  .b-use .u-k .b-mut, .b-use .u-lw { display: none; }
  .b-use .ast, .b-use .u-ls { display: inline; }
  .b-fn { display: block; }
}
/* Fanen Bilen */
.bil > .bil-car { display: none; position: relative; }
.bil.t-car > .bil-car { display: block; }
.bil.t-car > .bil-c, .bil.t-car > .b-mapw { display: none !important; }
.c-g { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr) minmax(0, 1fr); gap: 14px; align-items: stretch; }
.c-col { display: flex; flex-direction: column; gap: 14px; min-width: 0; }
.c-card { background: #1e304a; border-radius: 28px; padding: 18px 22px 20px; box-sizing: border-box; display: flex; flex-direction: column; gap: 12px; min-width: 0; }
.c-col > .c-card:first-child { flex: 1 1 auto; }
.c-hd { display: flex; align-items: baseline; gap: 10px; min-width: 0; }
.c-hd h2 { flex: none; }
.c-hs { font-size: 14px; color: #bdcee4; min-width: 0; }
.c-r { margin-left: auto; font-size: 14px; color: #bdcee4; text-align: right; white-space: nowrap; }
.c-r b { color: #f6f9ff; font-weight: 500; }
.c-r.gd, .gd { color: #94e3c9; }
.c-r.wn, .wn { color: #ffd493; }
.c-r.bd { color: #ffafa9; }
.c-on { color: #94e3c9; }
.c-t { background: #263c59; border-radius: 16px; padding: 10px 14px; display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.c-l { font-size: 13px; color: #bdcee4; }
.c-v { font-size: 21px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.c-v small { font-size: 12px; color: #bdcee4; }
.c-s { font-size: 12.5px; color: #b1c4dd; line-height: 1.35; }
.c-g2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.c-g4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
.c-g4 .c-t { padding: 9px 11px; }
.c-g4 .c-v { font-size: 18px; }
.c-g4.flat .c-t { background: transparent; padding: 0; }
.c-g4.flat .c-v { font-size: 21px; }
.c-huge { font-size: 56px; font-weight: 300; line-height: 1; white-space: nowrap; }
.c-huge small { font-size: 24px; color: #bdcee4; }
.c-huge.sm { font-size: 40px; }
.c-huge.sm small { font-size: 18px; }
.c-wait { font-size: 14px; color: #b1c4dd; padding: 18px 0; }
.c-foot { font-size: 13px; color: #b1c4dd; }
/* Bilen */
.c-hero { gap: 6px; }
.c-hr { display: flex; align-items: flex-start; gap: 12px; }
.c-id { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.c-id h2 { font-size: 24px; }
.c-chips { margin-left: auto; display: flex; flex-direction: column; align-items: flex-end; gap: 6px; flex: none; }
.c-cr { display: flex; gap: 6px; }
.c-chip { height: 30px; padding: 0 12px; border-radius: 999px; background: #263c59; color: #f6f9ff; font-size: 14px; display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; }
.c-chip.g { background: #214a47; color: #94e3c9; font-weight: 500; }
.c-chip.b { background: #314c6d; color: #a7d0ff; font-weight: 500; }
.c-chip.r { background: #703c4b; color: #ffe6df; }
.c-dot { width: 8px; height: 8px; border-radius: 50%; background: #94e3c9; }
.c-dot.off { background: #b1c4dd; }
.c-car { display: block; width: 100%; max-width: 470px; height: 232px; object-fit: contain; align-self: center; margin: 2px 0; }
.c-car.side { max-width: 440px; }
.c-hf { display: flex; align-items: flex-end; gap: 22px; margin-top: auto; }
.c-kv { display: flex; flex-direction: column; gap: 2px; }
.c-big { font-size: 38px; font-weight: 300; line-height: 1.05; white-space: nowrap; }
.c-big small { font-size: 17px; color: #bdcee4; }
.c-src { margin-left: auto; font-size: 12px; color: #b1c4dd; text-align: right; line-height: 1.5; }
/* Kørsel */
.c-bars { position: relative; height: 118px; border-bottom: 1px solid #3c4757; }
.c-bw { position: absolute; inset: 0; display: flex; align-items: flex-end; gap: 4px; }
.c-bw i { flex: 1 1 0; border-radius: 3px 3px 0 0; background: #5b7898; min-height: 2px; }
.c-bw i.now { background: #a7d0ff; }
.c-avg { position: absolute; left: 0; right: 0; border-top: 1px dashed rgba(173, 184, 202, 0.6); }
.c-avg span { position: absolute; right: 0; bottom: 3px; font-size: 11px; color: #bdcee4; background: #1e304a; padding-left: 4px; }
.c-mx { position: absolute; font-size: 12px; color: #f6f9ff; white-space: nowrap; }
.c-tk { position: relative; height: 16px; margin-top: -6px; font-size: 12px; color: #b1c4dd; }
.c-tk span { position: absolute; top: 0; white-space: nowrap; }
.c-tk span.r { right: 0; }
/* Højvoltsbatteri */
.c-soh { display: flex; align-items: flex-end; gap: 14px; }
.c-soh > div { display: flex; flex-direction: column; gap: 3px; padding-bottom: 5px; min-width: 0; }
.c-soh b { font-size: 17px; font-weight: 500; }
.c-soh span:not(.c-huge) { font-size: 13.5px; }
.c-sb { display: flex; flex-direction: column; gap: 6px; }
.c-sbar { position: relative; height: 12px; border-radius: 999px; background: #263c59; overflow: hidden; }
.c-sbar i { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 999px; background: #8fc3a0; }
.c-sbar b { position: absolute; top: 0; bottom: 0; width: 2px; background: #f6f9ff; }
.c-sbt { display: flex; justify-content: space-between; gap: 10px; font-size: 13px; color: #b1c4dd; }
/* Sidste tur og kort */
.c-map { position: relative; width: 100%; border-radius: 18px; overflow: hidden; background: #1f2631; isolation: isolate; }
.c-tiles { position: absolute; inset: 0; filter: invert(1) hue-rotate(180deg) saturate(0.7) brightness(0.82) contrast(0.95); }
.c-tiles img { position: absolute; max-width: none; user-select: none; pointer-events: none; }
.c-tint { position: absolute; inset: 0; background: rgba(36, 44, 56, 0.22); pointer-events: none; }
.c-map > svg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.c-osm { position: absolute; right: 8px; bottom: 6px; font-size: 10.5px; color: #c9d1dd; background: rgba(25, 31, 40, 0.75); padding: 1px 6px; border-radius: 6px; }
.c-mk { position: absolute; left: 10px; top: 10px; height: 28px; padding: 0 11px; border-radius: 999px; background: rgba(25, 31, 40, 0.88); font-size: 13px; display: inline-flex; align-items: center; }
.c-lg { position: absolute; left: 10px; top: 44px; height: 26px; padding: 0 10px 0 6px; border-radius: 999px; background: rgba(25, 31, 40, 0.88); font-size: 12px; display: inline-flex; align-items: center; gap: 5px; }
.c-lg u { width: 18px; height: 0; border-top: 3px dotted #f6f9ff; margin: 0 2px 0 8px; }
.c-lg i { width: 17px; height: 17px; border-radius: 50%; background: #fab219; color: #1d2a3c; font-size: 10px; font-weight: 700; font-style: normal; display: inline-flex; align-items: center; justify-content: center; margin-left: 4px; }
:where(.bil) .c-big-b { position: absolute; right: 8px; top: 8px; width: 44px; height: 44px; border-radius: 999px; background: rgba(25, 31, 40, 0.88); display: inline-flex; align-items: center; justify-content: center; }
.c-sw { position: absolute; left: 8px; bottom: 8px; display: flex; gap: 2px; padding: 3px; border-radius: 999px; background: rgba(25, 31, 40, 0.9); }
:where(.bil) .c-sw button { height: 38px; padding: 0 14px; border-radius: 999px; font-size: 14px; font-weight: 500; color: #bdcee4; }
:where(.bil) .c-sw button.on { background: #314c6d; color: #f6f9ff; }
.c-mwait { display: flex; align-items: center; justify-content: center; }
.c-mwait > span:last-child { font-size: 14px; color: #b1c4dd; }
.c-adr { display: grid; grid-template-columns: 16px 1fr; column-gap: 10px; row-gap: 6px; align-items: center; font-size: 15px; }
.c-adr span { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.c-adr i { width: 11px; height: 11px; border-radius: 50%; justify-self: center; box-sizing: border-box; }
.c-adr i.s { border: 2px solid #a7d0ff; }
.c-adr i.e { background: #94e3c9; }
.c-ds { display: flex; flex-direction: column; gap: 2px; }
.c-ds > div { display: flex; align-items: baseline; gap: 10px; }
.c-ds b { font-size: 20px; font-weight: 400; }
.c-ds > div > span:last-child { font-size: 13px; }
/* Service og fejl */
.c-svd { display: flex; align-items: flex-end; gap: 12px; }
.c-svd .c-hs { padding-bottom: 4px; }
.c-lamp { display: flex; align-items: center; gap: 8px; font-size: 14px; }
.c-lamp.bd { color: #ffafa9; }
.c-alert { background: #3a3426; border-radius: 16px; padding: 12px 14px; display: flex; gap: 12px; align-items: flex-start; }
.c-alert svg { flex: none; margin-top: 2px; }
.c-alert > div { display: flex; flex-direction: column; gap: 3px; }
.c-alert b { font-size: 16px; font-weight: 500; color: #ffd493; }
.c-alert span { font-size: 13.5px; line-height: 1.4; }
:where(.bil) .c-more { margin-top: auto; min-height: 44px; padding: 8px 14px; border-radius: 14px; background: #263c59; color: #bdcee4; font-size: 14px; display: flex; align-items: center; gap: 10px; text-align: left; }
.c-more svg { margin-left: auto; flex: none; }
.c-leads { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
.c-leads li { display: flex; flex-direction: column; gap: 2px; padding: 0 4px; }
.c-leads b { font-size: 14px; font-weight: 500; }
.c-leads span { font-size: 12.5px; color: #b1c4dd; }
/* Stort kort */
.c-bigw { position: absolute; inset: 0; z-index: 5; background: #101a2b; border-radius: 28px; display: flex; flex-direction: column; gap: 12px; }
.c-bh { display: flex; align-items: center; gap: 14px; padding: 2px 4px 0; }
.c-bh h2 { font-size: 22px; }
:where(.bil) .c-bx { margin-left: auto; height: 44px; padding: 0 18px; border-radius: 999px; background: #263c59; display: inline-flex; align-items: center; gap: 8px; font-size: 15px; }
.c-bigw .c-map { flex: none; }
.c-bl { position: absolute; left: 12px; top: 12px; max-height: calc(100% - 24px); overflow-y: auto; background: rgba(25, 31, 40, 0.9); border-radius: 16px; padding: 10px 14px; display: flex; flex-direction: column; gap: 6px; font-size: 13.5px; }
.c-bl div { display: grid; grid-template-columns: 12px auto auto; column-gap: 8px; align-items: center; }
.c-bl i { width: 12px; height: 4px; border-radius: 2px; }
.c-bl b { font-weight: 500; }
.c-bl span { color: #bdcee4; }
.c-gapn { margin: 4px 0 0; font-size: 12px; color: #bdcee4; display: flex; align-items: center; gap: 8px; max-width: 260px; }
.c-gapn u { flex: none; width: 18px; height: 0; border-top: 3px dotted #f6f9ff; }
.c-bl em { grid-column: 2 / 4; font-style: normal; font-size: 12.5px; color: #b1c4dd; }
@container (max-width: 1100px) {
  .c-g { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
  .c-g > .c-col:first-child { grid-column: 1 / 3; }
}
@container (max-width: 700px) {
  .c-g { grid-template-columns: minmax(0, 1fr); }
  .c-g > .c-col:first-child { grid-column: auto; }
}
.b-card,.c-card,.b-tile,.b-use>div{border-radius:22px;background-color:#1b2b43;box-shadow:inset 0 0 0 1px #c7deff19}
.b-hero{background:radial-gradient(ellipse at 68% 32%,#8ebaff22,transparent 58%),linear-gradient(125deg,#20375199,transparent 67%),var(--hbg);border-radius:23px}
.b-chip,.c-chip{box-shadow:inset 0 0 0 1px #ebf2ff19}
.b-soc b,.c-big,.b-kw b{letter-spacing:-.045em;font-variant-numeric:tabular-nums}
.b-soc>span,.b-soc b small{color:#c6dbf3}
.b-tile,.b-ld,.c-hero,.b-pl{background-image:linear-gradient(125deg,#34578337,transparent 85%)}
.b-act{border-radius:16px;box-shadow:inset 0 0 0 1px #d2e8ff18}
.b-two>div,.c-t{background:#233854;border-radius:15px;box-shadow:inset 0 0 0 1px #c7e1ff12}
.b-amp button{background:#253a57;color:#cadbf0}
.b-amp button.on{background:#a9d8ff;color:#12243c;font-weight:650;box-shadow:none}
.b-hd,.pl-t,.c-hd,.c-id{font-weight:550;letter-spacing:-.015em}
.pl-tg{border-radius:15px}.pl-tg.on{background:#214948;color:#c5f8ee}
.pl-tg.on i{background:#85dcc3}.pl-tg.on i::after{background:#163235}
.b-note,.b-tl,.c-l,.c-s,.b-sub{font-variant-numeric:tabular-nums}
.b-bar,.c-sbar{background-color:#0f1f34}
.bil :focus-visible{outline:2px solid #aff1df;outline-offset:2px}
.bil-g.ul .b-hero { grid-column: 1 / -1; }
`;
const BIL_HOVED_STIL = `
.bh { display: flex; align-items: center; gap: 16px; flex: 1 1 auto; min-width: 0; }
.bh-t { font-size: 15px; color: #b1c4dd; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
.bh-t.st { color: #ffd493; }
.bh-r { margin-left: auto; margin-right: 8px; flex: none; height: 46px; padding: 0 20px 0 16px; border-radius: 999px; border: none; background: #314c6d; color: #f6f9ff; font: inherit; font-size: 15px; display: inline-flex; align-items: center; gap: 10px; cursor: pointer; pointer-events: auto !important; -webkit-tap-highlight-color: transparent; }
.bh-r svg { flex: none; }
.bh-r.busy { opacity: 0.5; pointer-events: none !important; }
.bh-r:focus-visible { outline: 2px solid #a7d0ff; outline-offset: 2px; }
.bh-tabs { flex: none; display: flex; gap: 3px; padding: 4px; border-radius: 999px; background: #1e304a; pointer-events: auto !important; }
.bh-tb { height: 42px; padding: 0 18px 0 14px; border-radius: 999px; border: none; background: transparent; color: #bdcee4; font: inherit; font-size: 15px; font-weight: 500; display: inline-flex; align-items: center; gap: 8px; cursor: pointer; pointer-events: auto !important; -webkit-tap-highlight-color: transparent; }
.bh-tb.on { background: #314c6d; color: #f6f9ff; }
.bh-tb:focus-visible { outline: 2px solid #a7d0ff; outline-offset: 2px; }
`;
const tegnBil = (hass, card) => {
const S = (id) => hass.states[id];
const num = (id) => { const s = S(id); if (!s || s.state === '' || s.state === null) return null; const v = Number(s.state); return Number.isFinite(v) ? v : null; };
const esc = (v) => String(v ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const fx = (v, d) => Number(v).toLocaleString('da-DK', { minimumFractionDigits: d, maximumFractionDigits: d });
const f1 = (v) => Number(v).toLocaleString('da-DK', { maximumFractionDigits: 1 });
const f0 = (v) => Math.round(v).toLocaleString('da-DK');
const p2 = (n) => String(n).padStart(2, '0');
const hm = (ms) => { const d = new Date(ms); return p2(d.getHours()) + '.' + p2(d.getMinutes()); };
const dur = (m) => { m = Math.round(m); const h = Math.floor(m / 60), r = m % 60; return h ? h + ' t' + (r ? ' ' + r + ' min' : '') : r + ' min'; };
const RT = Date.now(), NOW = Math.floor(RT / 60000) * 60000, QM = 900000;
const PD = window.__bilPend || (window.__bilPend = {});
const fresh = (k, ms) => PD[k] && RT - PD[k].ts < ms;
const SW = 'switch.ladeboks_charge_control', AMP = 'number.ladeboks_maximum_current', SM = 'input_boolean.elbil_smart_opladning', KL = 'input_datetime.elbil_klar_kl', VALG = 'input_select.elbil_styring';

/* Bilen */
const pctR = num('sensor.bil_batteriniveau') ?? num('sensor.cc_evchargepercentage'), pct = Math.max(0, Math.min(100, pctR ?? 0));
const BC = hass.vs.C.bil || {}, harLad = liste(BC.ladeboks).length > 0, FAS = Number(BC.faser) || 3;
/* Rækkevidde: den nyeste af VAG Connect (elektrisk rækkevidde) og Connected Cars; "raekkevidde" er ofte et døgn gammel */
const frisk = (id, attr) => { const s = S(id); const v = Number(s?.state); if (!s || !Number.isFinite(v)) return null; return { v, t: Date.parse(s.attributes?.[attr] || s.last_changed) || 0 }; };
const kmKilder = [frisk('sensor.bil_elektrisk_raekkevidde', 'data_captured_at'), frisk('sensor.cc_range', 'Updated')].filter(Boolean).sort((a, b) => b.t - a.t);
const km = kmKilder.length ? kmKilder[0].v : num('sensor.bil_raekkevidde');
const mal = num('sensor.bil_lademal') ?? num('sensor.bil_batteripleje_lademal') ?? 80;
const cap = num('sensor.bil_batterikapacitet_energi') ?? 77;
const zone = S('device_tracker.cc_geolocation');
const home = zone?.state === 'home';
const lock = S('binary_sensor.bil_dore_last');
const unlocked = lock?.state === 'on';
const WARN = [['binary_sensor.cc_lampbrake_fluid', 'Tjek bremsevæske'], ['binary_sensor.cc_lampbrake_pad', 'Tjek bremseklodser'],
  ['binary_sensor.cc_lampcoolant', 'Tjek kølervæske'], ['binary_sensor.cc_lampwipers', 'Tjek sprinklervæske'], ['binary_sensor.cc_health', 'Bilen melder en fejl']];
const warn = WARN.find(([id]) => S(id)?.state === 'on');

/* Ladeboksen */
const cpS = S(SW);
const cpSt = S('sensor.ladeboks_status_connector')?.state || '';
const offline = !cpS || cpS.state === 'unavailable' || cpSt === 'Unavailable';
const faulted = cpSt === 'Faulted';
const vwLad = S('binary_sensor.bil_oplader_i_ojeblikket')?.state === 'on' || S('binary_sensor.cc_charging')?.state === 'on';
const cs = String(S('sensor.bil_ladestatus')?.state || '').toUpperCase();
const vwPlug = S('binary_sensor.bil_ladekabel_tilsluttet')?.state === 'on' || (cs.indexOf('READY_FOR_CHARGING') >= 0 && cs.indexOf('NOT_READY') < 0) || cs.indexOf('PURPOSE_REACHED') >= 0 || cs.indexOf('CONSERVATION') >= 0;
const cpPlug = ['Preparing', 'Charging', 'SuspendedEV', 'SuspendedEVSE', 'Finishing'].indexOf(cpSt) >= 0;
const lad = cpSt === 'Charging' || (vwLad && (offline || !home));
const plug = lad || cpPlug || ((offline || !home) && vwPlug);
const cpKw = num('sensor.ladeboks_power_active_import');
const kwNow = cpKw || num('sensor.bil_ladeeffekt') || (num('sensor.stroem_ladeboks') || 0) / 1000;
const aImp = num('sensor.ladeboks_current_import'), sess = num('sensor.ladeboks_energy_session'), tSess = num('sensor.ladeboks_time_session');
const ampNow = num(AMP);
const busyAmp = fresh('amp', 15000) && PD.amp.v !== Math.round(ampNow ?? -1) ? PD.amp.v : null;
const selAmp = busyAmp ?? (ampNow === null ? null : Math.round(ampNow));
const kw = Math.max(6, Math.min(16, selAmp ?? 16)) * FAS * 230 / 1000;

/* Styring */
const VS = S(VALG), valg = VS ? (fresh('valg', 10000) ? PD.valg.v : VS.state) : null;
const smS = S(SM);
let smOn = smS ? smS.state === 'on' : false;
if (smS && fresh('sm', 8000) && PD.sm.v !== smOn) smOn = PD.sm.v;
const override = valg === 'Lad nu';
const paused = plug && (VS ? valg === 'Stop' : (!lad && cpS?.state === 'off' && !smOn));
const PL = S('sensor.elbil_ladeplan')?.attributes?.plan || null;
const needG = PL && Number.isFinite(Number(PL.need_kwh)) ? Number(PL.need_kwh) : Math.max(0, (mal - pct) / 100 * cap / 0.9);
const needB = Math.max(0, (mal - pct) / 100 * cap);
/* Finishing betyder kun, at opladningen er stoppet (fx af smart opladning) - ikke at bilen er fuld */
const full = plug && (needG <= 0.2 || (['SuspendedEV', 'Finishing'].indexOf(cpSt) >= 0 && pct >= mal - 1));

/* Klar kl. */
const klP = String(S(KL)?.state || '07:00:00').split(':');
let klM = Number(klP[0]) * 60 + Number(klP[1]);
if (!Number.isFinite(klM)) klM = 420;
if (fresh('kl', 10000) && PD.kl.v !== klM) klM = PD.kl.v;
const klTxt = p2(Math.floor(klM / 60)) + '.' + p2(klM % 60);
const dlD = new Date(NOW); dlD.setHours(Math.floor(klM / 60), klM % 60, 0, 0); if (dlD.getTime() <= NOW) dlD.setDate(dlD.getDate() + 1);
const DL = dlD.getTime();

/* Elpriser pr. kvarter */
const allP = prisliste(S('sensor.elpris'), S('binary_sensor.elpris_i_morgen')).flat().map((p) => ({ ...p, start: p?.start ?? p?.hour, price: p?.price ?? p?.value }));
const pts = allP.map((p) => [Date.parse(p && p.start), Number(p && p.price), Date.parse(p && p.end)]).filter((x) => Number.isFinite(x[0]) && Number.isFinite(x[1])).sort((a, b) => a[0] - b[0]);
const PR = new Map(); let lastT = 0;
pts.forEach((p, i) => { let e = Number.isFinite(p[2]) && p[2] > p[0] ? p[2] : (pts[i + 1] && pts[i + 1][0] > p[0] ? pts[i + 1][0] : p[0] + QM); if (e - p[0] > 3600000) e = p[0] + 3600000;
  for (let t = Math.floor(p[0] / QM) * QM; t < e; t += QM) PR.set(t, p[1]); if (e > lastT) lastT = e; });
const q0 = Math.floor(NOW / QM) * QM;
const W0 = q0 - 4 * QM;
/* Mangler morgendagens priser, vises i dag på samme tidspunkt som et skøn */
const priceAt = (t) => { const p = PR.get(t); if (p !== undefined) return [p, false]; const e = PR.get(t - 86400000); return e !== undefined ? [e, true] : null; };
let W1 = Math.min(DL + 2 * 3600000, q0 + 26 * 3600000);
W1 = Math.ceil(W1 / QM) * QM;
const NQ = Math.round((W1 - W0) / QM);
const hasChart = PR.size > 0 && NQ >= 8;

/* Hvilke kvarterer der lades i */
const immediate = override || !smOn;
const nNeed = needG > 0.2 ? Math.ceil(needG / kw * 4 - 1e-9) : 0;
const selQ = new Set();
/* Lad nu / uden smart opladning: lader fra nu, til målet er nået. Det igangværende kvarter er kun delvist tilbage, så slutningen regnes fra nu */
if (immediate) { if ((plug || override) && nNeed) { const slut = NOW + needG / kw * 3600000; for (let q = q0; q < slut; q += QM) selQ.add(q); } }
else if (PL && Array.isArray(PL.slots)) { const sm = Number(PL.slot_min) || 15;
  PL.slots.forEach((s) => { const t0 = Date.parse(s); if (!Number.isFinite(t0)) return; for (let t = t0; t < t0 + sm * 60000; t += QM) { const q = Math.floor(t / QM) * QM; if (q + QM > NOW) selQ.add(q); } }); }
const selA = Array.from(selQ).sort((a, b) => a - b);
const nextStart = selA.length ? selA[0] : null;
const selCost = selA.length ? selA.reduce((a, t) => a + (priceAt(t)?.[0] ?? 0), 0) / selA.length : 0;
const estSel = selA.filter((t) => t >= lastT).length;
const estStart = nextStart !== null && nextStart >= lastT;

/* Batteriet hen over natten */
const gainQ = kw * 0.25 * 0.9 / cap * 100;
const lo = Math.max(0, Math.min(60, Math.floor((pct - 12) / 10) * 10));
const Yp = (v) => 100 - (v - lo) / (100 - lo) * 100;
const Xp = (t) => (t - W0) / QM * 10;
let soc = pct, reach = null, socDL = pct;
const line = [Xp(NOW).toFixed(1) + ',' + Yp(soc).toFixed(1)];
for (let t = q0; t < W1; t += QM) {
  const st = Math.max(t, NOW), fr = (t + QM - st) / QM;
  if (selQ.has(t) && !paused && soc < mal) { const add = gainQ * fr; if (reach === null && soc + add >= mal - 0.001) reach = st + (mal - soc) / gainQ * QM; soc = Math.min(mal, soc + add); }
  if (t + QM <= DL) socDL = soc;
  line.push(Xp(t + QM).toFixed(1) + ',' + Yp(soc).toFixed(1));
}

/* Status */
const C = { g: ['#214a47', '#94e3c9'], y: ['#4d4530', '#ffd493'], b: ['#314c6d', '#a7d0ff'], n: ['#263c59', '#bdcee4'], r: ['#703c4b', '#ffafa9'] };
const where = !zone || ['unavailable', 'unknown'].indexOf(zone.state) >= 0 ? '—' : home ? 'Hjemme' : zone.state === 'not_home' ? 'Ude' : (S('zone.' + zone.state)?.attributes?.friendly_name || zone.state);
const waiting = plug && !lad && !paused && !full && !immediate && nextStart !== null && nextStart > NOW;
let chip, hero, note, mode;
if (lad) { chip = [C.g, 'Lader · ' + f1(kwNow || kw) + ' kW']; hero = ['#1f2a28', 'rgba(164, 221, 179, 0.18)', '#94e3c9'];
  const rem = num('sensor.bil_resterende_ladetid');
  const eta = reach ?? (rem > 0 ? RT + rem * 60000 : kwNow > 0.5 && needB > 0 ? RT + needB / 0.9 / kwNow * 3600000 : null);
  note = eta ? 'Når ' + Math.round(mal) + ' % ca. kl. ' + hm(eta) + (needB > 0.1 ? ' · ' + f1(needB) + ' kWh mangler' : '') : 'Lader nu.'; }
else if (paused) { chip = [C.y, 'Stoppet']; hero = ['#26262a', 'rgba(244, 213, 141, 0.18)', '#ffd493']; note = 'Opladningen er sat på pause. Tryk Start opladning for at fortsætte.'; }
else if (full) { chip = [C.b, 'Ladet til ' + Math.round(mal) + ' %']; hero = ['#212a36', 'rgba(172, 207, 245, 0.16)', '#a7d0ff']; note = 'Batteriet er ladet til målet på ' + Math.round(mal) + ' %.'; }
else if (waiting && estStart) { chip = [C.b, 'Venter på nattens priser']; hero = ['#212a36', 'rgba(172, 207, 245, 0.16)', '#a7d0ff'];
  note = 'Planen lægges, når morgendagens elpriser kommer i løbet af eftermiddagen.' + (reach && reach <= DL ? ' Bilen er klar til ' + Math.round(mal) + ' % før kl. ' + klTxt + '.' : ''); }
else if (waiting) { chip = [C.b, 'Venter · starter ' + hm(nextStart)]; hero = ['#212a36', 'rgba(172, 207, 245, 0.16)', '#a7d0ff'];
  note = 'Starter kl. ' + hm(nextStart) + (reach ? ' og er klar til ' + Math.round(mal) + ' % ca. kl. ' + hm(reach) + '.' : '. Når ca. ' + Math.round(socDL) + ' % før kl. ' + klTxt + '.'); }
else if (plug) { chip = [C.b, cpSt === 'SuspendedEV' ? 'Bilen holder pause' : 'Tilsluttet']; hero = ['#212a36', 'rgba(172, 207, 245, 0.16)', '#a7d0ff'];
  note = needB > 0.1 ? 'Mangler ' + f1(needB) + ' kWh til ' + Math.round(mal) + ' %.' : 'Batteriet er ladet til målet på ' + Math.round(mal) + ' %.'; }
else { chip = [C.n, home ? 'Hjemme' : where]; hero = ['#1e304a', 'transparent', '#a7d0ff'];
  note = needB > 0.1 ? 'Mangler ' + f1(needB) + ' kWh til ' + Math.round(mal) + ' %. ' + (smOn ? 'Sæt bilen til, så lader den i de billigste perioder før kl. ' + klTxt + '.' : 'Sæt bilen til for at lade.') : 'Batteriet er ladet til målet på ' + Math.round(mal) + ' %.'; }
if (pctR === null) { chip = [C.n, 'Ingen data']; hero = ['#1e304a', 'transparent', '#a7d0ff']; note = 'Bilen melder ikke noget batteriniveau lige nu.'; }
if (warn) chip = [C.r, warn[1]];
const ac = hero[2];

if (offline || faulted) mode = 'x';
else if (!plug) mode = 'no';
else if (paused) mode = 'start';
else if (lad) mode = 'stop';
else if (full) mode = 'done';
else if (waiting) mode = 'now';
else mode = cpS?.state === 'on' || override ? 'stop' : 'now';
const ACT = { stop: ['#703c4b', '#ffe6df', 'M7 7h10v10H7z', 'Stop opladning'], start: ['#214a47', '#f6f9ff', 'M8 5v14l11-7z', 'Start opladning'], now: ['#233a57', '#f6f9ff', 'M13 2 4 14h7l-1 8 9-12h-7z', 'Lad nu'],
  done: ['#263c59', '#bdcee4', 'M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z', 'Opladet'], no: ['#263c59', '#b1c4dd', 'M13 2 4 14h7l-1 8 9-12h-7z', 'Ingen bil tilsluttet'], x: ['#263c59', '#b1c4dd', 'M13 2 4 14h7l-1 8 9-12h-7z', 'Laderen svarer ikke'] }[mode];
const busyAct = fresh('act', 15000) && PD.act.m === mode;

/* Billedet: bilens eget billede fra VAG Connect (højre side), beskåret til bilen. Ellers det faste billede */
const VWP = window.__vwPic || (window.__vwPic = { k: '', st: '', url: '', h: 521 });
const vwImg = S('image.bil_side_right');
const vwSrc = vwImg && (vwImg.attributes.entity_picture || (vwImg.attributes.access_token ? '/api/image_proxy/' + hass.vs.id('image.bil_side_right') + '?token=' + vwImg.attributes.access_token : ''));
if (vwSrc && vwImg.state && VWP.k !== vwImg.state && VWP.st !== 'busy') {
  VWP.st = 'busy'; VWP.k = vwImg.state;
  const im = new Image();
  im.onload = () => {
    try {
      const W = im.naturalWidth, Hh = im.naturalHeight, c = document.createElement('canvas'); c.width = W; c.height = Hh;
      const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0);
      const px = g.getImageData(0, 0, W, Hh).data; let x0 = W, y0 = Hh, x1 = -1, y1 = -1;
      for (let y = 0; y < Hh; y += 2) for (let x = 0; x < W; x += 2) if (px[(y * W + x) * 4 + 3] > 200) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      const opaque = px[3] > 200 && px[(W - 1) * 4 + 3] > 200 && px[((Hh - 1) * W) * 4 + 3] > 200;
      if (x1 < 0 || opaque || x1 - x0 < W * 0.3) { VWP.st = 'fail'; return; }
      const cw = x1 - x0 + 2, ch = y1 - y0 + 2, out = document.createElement('canvas'); out.width = 1400; out.height = Math.round(1400 * ch / cw);
      out.getContext('2d').drawImage(c, x0, y0, cw, ch, 0, 0, out.width, out.height);
      out.toBlob((b) => { if (!b) { VWP.st = 'fail'; return; } if (VWP.url) URL.revokeObjectURL(VWP.url); VWP.url = URL.createObjectURL(b); VWP.h = out.height; VWP.st = 'ok'; }, 'image/webp', 0.92);
    } catch (e) { VWP.st = 'fail'; }
  };
  im.onerror = () => { VWP.st = 'fail'; };
  im.src = vwSrc;
}
const picOk = VWP.st === 'ok' && !!VWP.url;
const picImg = picOk ? '<img src="' + VWP.url + '" style="top: ' + ((522 - VWP.h) / 540 * 100).toFixed(2) + '%" alt="" loading="lazy">' : '<img src="' + (hass.vs.C.bil?.billede || BILTEGNING) + '" alt="" loading="lazy">';
const ph = (ms) => '-' + ((RT % ms) / 1000).toFixed(2) + 's';
let pic = '<div class="b-pic">' + picImg + '<svg viewBox="-330 -10 1730 540" preserveAspectRatio="none" aria-hidden="true">'
  + '<line x1="-320" y1="516" x2="1400" y2="516" stroke="#263c59" stroke-width="3"></line>';
if (home || plug) {
  pic += '<rect x="-262" y="116" width="114" height="176" rx="24" fill="#263c59" stroke="#4a5568" stroke-width="3"></rect>'
    + '<rect x="-226" y="144" width="42" height="8" rx="4" fill="' + (plug ? ac : '#4a5568') + '"></rect>'
    + '<path d="M-198 178-222 220h18l-6 32 26-42h-18l6-32z" fill="#bdcee4"></path>';
  if (plug) pic += '<path d="M-205 292C-205 470-40 520 60 470C150 425 190 300 226 190" fill="none" stroke="#354b66" stroke-width="10" stroke-linecap="round"></path>'
    + (lad ? '<path class="b-flow" style="animation-delay: ' + ph(900) + '" d="M-205 292C-205 470-40 520 60 470C150 425 190 300 226 190" fill="none" stroke="#94e3c9" stroke-width="7" stroke-linecap="round"></path>' : '')
    + '<rect x="182" y="150" width="94" height="52" rx="18" fill="none" stroke="' + ac + '" stroke-width="3" opacity="0.85"></rect>'
    + '<circle cx="226" cy="190" r="13" fill="#354b66" stroke="' + ac + '" stroke-width="4"></circle>';
}
pic += '</svg></div>';

/* Stor batteribjælke: celler for hver 10 %, tal under og lade-animation */
const hasMal = mal > 0 && mal < 100;
let bar = '<div class="b-bw"><div class="b-bar' + (lad ? ' chg' : '') + '" role="img" aria-label="Batteri ' + Math.round(pct) + ' %' + (hasMal ? ', mål ' + Math.round(mal) + ' %' : '') + '">'
  + '<i style="width: ' + pct.toFixed(1) + '%">' + (lad ? '<b style="animation-delay: ' + ph(2200) + '"></b>' : '') + '</i>'
  + (lad && hasMal && mal > pct ? '<u style="left: ' + pct.toFixed(1) + '%; width: ' + (mal - pct).toFixed(1) + '%; animation-delay: ' + ph(2200) + '"></u>' : '');
for (let k = 10; k < 100; k += 10) bar += '<s style="left: ' + k + '%"></s>';
if (hasMal) bar += '<em style="left: ' + mal + '%"></em>';
bar += '</div><div class="b-sc" aria-hidden="true">';
for (let k = 0; k <= 100; k += 10) { if (hasMal && Math.abs(k - mal) < 7) continue;
  bar += '<span class="' + (k % 20 ? 'o' : '') + (hasMal && Math.abs(k - mal) < 16 ? ' nm' : '') + (k === 0 ? ' l' : k === 100 ? ' r' : '') + '" style="left: ' + k + '%">' + k + (k === 100 ? ' %' : '') + '</span>'; }
if (hasMal) bar += '<span class="mal' + (mal > 92 ? ' r' : mal < 8 ? ' l' : '') + '" style="left: ' + mal + '%">Mål ' + Math.round(mal) + ' %</span>';
bar += '</div></div>';

let html = '<div class="bil-g' + (harLad ? '' : ' ul') + '">';
html += '<section class="b-hero" aria-label="Batteri" style="--hbg: ' + hero[0] + '; --hbd: ' + hero[1] + '; --ac: ' + ac + '">'
  + '<div class="b-top"><div class="b-soc"><b>' + (pctR === null ? '—' : Math.round(pct)) + '<small>%</small></b>' + (km !== null ? '<span>' + Math.round(km) + ' km</span>' : '') + '</div>'
  + '<span class="b-chip" style="--cb: ' + chip[0][0] + '; --cf: ' + chip[0][1] + '">' + esc(chip[1]) + '</span></div>'
  + pic
  + '<div>' + bar + '<p class="b-note">' + esc(note) + '</p></div></section>';

/* Ladeboks */
const ldSub = offline ? 'Laderen svarer ikke' : faulted ? 'Fejl på laderen' : lad ? (aImp ? f1(aImp) + (FAS > 1 ? ' A pr. fase · ' + FAS + ' faser' : ' A') : 'Lader') : !plug ? 'Ingen bil tilsluttet'
  : paused ? 'Opladningen er stoppet' : full ? 'Bilen er færdig' : waiting ? 'Venter på billig strøm' : cpSt === 'SuspendedEV' ? 'Bilen holder pause' : 'Tilsluttet';
if (harLad) html += '<section class="b-card b-ld" aria-label="Ladeboks">'
  + '<div class="b-hd"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#bdcee4" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="10" height="18" rx="2"></rect><path d="M14 8h2a2 2 0 0 1 2 2v6a1.5 1.5 0 0 0 3 0V9l-3-3"></path><path d="M9.5 7 7 12h4l-2.5 5"></path></svg>'
  + '<h2>Ladeboks</h2><span class="b-mut' + (offline || faulted ? ' bad' : '') + '">' + (offline ? 'Svarer ikke' : faulted ? 'Fejl på laderen' : esc(hass.vs.C.bil?.ladeboks_navn || '')) + '</span></div>'
  + '<div><div class="b-sub">Effekt nu</div><div class="b-kw"><b>' + (offline || cpKw === null ? '—' : f1(cpKw)) + '</b><span>kW</span></div><div class="b-mut" style="font-size: 15px; margin-top: 6px">' + esc(ldSub) + '</div></div>'
  + '<div class="b-two"><div><div class="b-sub">Denne opladning</div><div class="b-v">' + (sess === null ? '—' : f1(sess) + ' kWh') + '</div></div>'
  + '<div><div class="b-sub">Ladetid</div><div class="b-v">' + (tSess ? dur(tSess) : '—') + '</div></div></div>'
  + '<button type="button" class="b-act' + (busyAct ? ' busy' : '') + '" data-a="act" data-m="' + mode + '" style="--ab: ' + ACT[0] + '; --af: ' + ACT[1] + '"' + (['done', 'no', 'x'].indexOf(mode) >= 0 ? ' disabled' : '') + '>'
  + '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="' + ACT[2] + '" fill="currentColor"></path></svg><span>' + (busyAct ? 'Vent …' : ACT[3]) + '</span></button>'
  + '<div><div class="b-amp-h"><span class="b-sub">Ladestrøm</span><span class="b-mut">' + (selAmp === null ? '' : selAmp + ' A ≈ ' + f1(selAmp * FAS * 230 / 1000) + ' kW') + '</span></div>'
  + '<div class="b-amp" role="group" aria-label="Ladestrøm">' + [6, 8, 10, 13, 16].map((a) => '<button type="button" class="' + (selAmp === a ? 'on' : '') + (busyAmp === a ? ' busy' : '') + '" data-a="amp" data-v="' + a + '" aria-pressed="' + (selAmp === a) + '"' + (offline ? ' disabled' : '') + '>' + a + ' A</button>').join('') + '</div></div>'
  + '</section>';

/* Ladeplan */
const night = new Date(DL).getDate() !== new Date(NOW).getDate() || new Date(NOW).getHours() < 10;
let planSum;
if (pctR === null) planSum = 'Venter på bilens batteriniveau.';
else if (needG <= 0.2) planSum = 'Bilen er ladet til målet på ' + Math.round(mal) + ' %.';
else if (!PR.size) planSum = 'Venter på elpriser.';
else if (override) planSum = 'Lad nu er valgt · lader med det samme til ' + Math.round(mal) + ' % · ca. ' + Math.round(needG * selCost) + ' kr';
else if (!smOn) planSum = plug ? 'Lader med det samme · ' + dur(nNeed * 15) + ' · ca. ' + Math.round(needG * selCost) + ' kr' : (smS ? 'Smart opladning er slået fra. ' : '') + 'Bilen lader med det samme, når den sættes til.';
else if (!PL || !selA.length) planSum = 'Venter på ladeplanen.';
else if (estSel) planSum = 'Venter på morgendagens elpriser · lader ' + dur(PL.minutes || selA.length * 15) + ' i de billigste timer før kl. ' + klTxt + (PL.enough === false ? ' · når ikke ' + Math.round(mal) + ' %' : '');
else planSum = 'kl. ' + hm(selA[0]) + '–' + hm(selA[selA.length - 1] + QM) + ' · ' + dur((PL.minutes || selA.length * 15)) + ' · ' + fx(PL.avg ?? selCost, 2) + ' kr/kWh · ca. ' + Math.round(PL.cost ?? needG * selCost) + ' kr'
  + (PL.enough === false || (reach && reach > DL) ? ' · når ikke ' + Math.round(mal) + ' % før kl. ' + klTxt : '');
const klMin = 240, klMax = 600;
html += '<section class="b-card b-pl" aria-label="Ladeplan"><div class="pl-h"><div class="pl-t"><h2>' + (night && smS ? 'Nattens ladeplan' : 'Ladeplan') + '</h2><span class="b-sub">' + esc(planSum) + '</span></div>'
  + '<div class="pl-c">' + (smS ? '<button type="button" class="pl-tg' + (smOn ? ' on' : '') + '" data-a="smart" role="switch" aria-checked="' + smOn + '"><i></i>Smart opladning</button>' : '')
  + (!S(KL) ? '' : '<div class="pl-kl" role="group" aria-label="Bilen skal være klar">'
  + '<button type="button" data-a="kl" data-v="-15" aria-label="Et kvarter tidligere"' + (klM <= klMin ? ' disabled' : '') + '><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 12h12"></path></svg></button>'
  + '<div class="pl-kv"><span>Klar kl.</span><b aria-live="polite">' + klTxt + '</b></div>'
  + '<button type="button" data-a="kl" data-v="15" aria-label="Et kvarter senere"' + (klM >= klMax ? ' disabled' : '') + '><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 6v12M6 12h12"></path></svg></button>'
  + '</div>') + '</div></div>';
if (hasChart) {
  let mn = Infinity, mx = -Infinity;
  for (let t = W0; t < W1; t += QM) { const pa = priceAt(t); if (pa) { if (pa[0] < mn) mn = pa[0]; if (pa[0] > mx) mx = pa[0]; } }
  const selC = paused ? '#6b6142' : '#94e3c9';
  let bars = '', anyEst = false;
  for (let t = W0; t < W1; t += QM) { const pa = priceAt(t); let h = 3, c = '#262d38', op = '';
    if (pa) { h = 12 + (pa[0] - mn) / ((mx - mn) || 1) * 88; c = selQ.has(t) ? selC : t + QM <= NOW ? '#253856' : t >= DL ? '#2b323d' : '#3c4757'; if (pa[1]) { op = '; opacity: 0.45'; anyEst = true; } }
    bars += '<i style="height: ' + h.toFixed(1) + '%; background: ' + c + op + '"></i>'; }
  const pos = (t) => (t - W0) / (W1 - W0) * 100;
  const nuP = pos(NOW), klPos = DL <= W1 ? pos(DL) : null, close = klPos !== null && klPos - nuP < 24;
  html += '<div class="pl-ch"><div class="pl-bars' + (NQ > 56 ? ' n2' : '') + '">' + bars + '</div>'
    + '<svg viewBox="0 0 ' + (NQ * 10) + ' 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="' + line.join(' ') + '" fill="none" stroke="#f6f9ff" stroke-width="2.5" stroke-dasharray="6 6" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"></polyline>'
    + '</svg>'
    + '<span class="pl-end" style="top: ' + Yp(soc).toFixed(1) + '%">' + Math.round(soc) + ' %</span>'
    + '<div class="pl-nu" style="left: ' + nuP.toFixed(2) + '%"><span' + (close && klPos - nuP < 12 ? ' style="display: none"' : '') + '>Nu ' + hm(NOW) + '</span></div>'
    + (klPos !== null && S(KL) ? '<div class="pl-klm' + (close ? ' r' : '') + '" style="left: ' + klPos.toFixed(2) + '%"><span>Klar ' + klTxt + '</span></div>' : '')
    + '</div>';
  const span = (W1 - W0) / 3600000, step = span <= 16 ? 2 : span <= 24 ? 3 : 4;
  let ax = '', k = 0;
  for (let t = Math.ceil(W0 / 3600000) * 3600000; t < W1; t += 3600000) { const hr = new Date(t).getHours(); if (hr % step) continue; const x = pos(t); if (x < 1.5 || x > 98.5) continue;
    ax += '<span class="' + (k % 2 ? 'o' : '') + (x < 4 ? ' l' : x > 96 ? ' r' : '') + '" style="left: ' + x.toFixed(2) + '%">' + p2(hr) + '</span>'; k++; }
  html += '<div class="pl-ax">' + ax + '</div>'
    + '<div class="pl-lg"><span><i style="background: ' + selC + '"></i>Valgt ladetid</span><span><i style="background: #3c4757"></i>Elpris pr. kvarter</span>' + (anyEst ? '<span><i style="background: #3c4757; opacity: 0.45"></i>Anslået pris</span>' : '') + '<span><i class="ln"></i>Batteri</span>' + (klPos !== null && S(KL) ? '<span><i class="dl"></i>Skal være klar</span>' : '') + '</div>';
} else html += '<div class="pl-no">' + (PR.size ? 'Ingen elpriser for de næste timer' : 'Ingen elpriser endnu') + '</div>';
html += '</section>';

/* Fire små felter */
const ico = (d) => '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
const since = (iso) => { const t = Date.parse(iso); if (!Number.isFinite(t)) return ''; const d = new Date(t), n = new Date(NOW); return d.toDateString() === n.toDateString() ? 'Siden kl. ' + hm(t) : 'Siden ' + d.toLocaleDateString('da-DK', { day: 'numeric', month: 'short' }); };
const bt = [num('sensor.bil_hv_batteritemperatur_min'), num('sensor.bil_hv_batteritemperatur_maks')].filter((v) => v !== null);
const btv = bt.length ? bt.reduce((a, b) => a + b, 0) / bt.length : num('sensor.cc_evhvbatttemp');
const odo = num('sensor.bil_kilometerstand') ?? num('sensor.cc_odometer');
const hp = num('sensor.cc_evbatteryhealth');
const lockTxt = !lock || ['unavailable', 'unknown'].indexOf(lock.state) >= 0 ? '—' : unlocked ? 'Ikke låst' : 'Låst';
const tile = (tag, extra, icon, label, val, sub, cls) => '<' + tag + ' class="b-tile"' + extra + '><div class="b-tl">' + ico(icon) + label + '</div><div class="b-v' + (cls || '') + '">' + esc(val) + '</div><div class="b-mut">' + esc(sub) + '</div></' + tag + '>';
html += '<section class="b-inf" aria-label="Bilen">'
  + tile('div', '', '<rect x="5" y="11" width="14" height="9" rx="2"></rect><path d="M8 11V8a4 4 0 0 1 8 0v3"></path>', 'Lås', lockTxt, lock && lockTxt !== '—' ? since(lock.last_changed) : '', unlocked ? ' warn' : '')
  + tile('button', ' type="button" data-a="loc"', '<path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z"></path><circle cx="12" cy="10" r="2"></circle>', 'Placering', where, 'Tryk for kort')
  + tile('div', '', '<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"></path>', 'Batteritemperatur', btv === null ? '—' : f1(btv) + ' °C', btv !== null && btv < 15 ? 'Lader lidt langsommere' : '')
  + tile('div', '', '<path d="M4 17a8 8 0 1 1 16 0"></path><path d="M12 17l4-5"></path>', 'Kilometertal', odo === null ? '—' : f0(odo) + ' km', hp ? 'Batteri ' + f1(hp) + ' % sundt' : '')
  + '</section>';

/* Opladet i dag, måned og år */
const nowD = new Date(NOW);
const use = [['Ladet i dag', 'I dag', 'sensor.ev_lader_kwh_24_timer', 'sensor.elbil_opladning_i_dag', null], ['Denne måned', 'Måned', 'sensor.ev_lader_kwh_1_manede', 'sensor.elbil_opladning_maned', new Date(nowD.getFullYear(), nowD.getMonth(), 1).getTime()],
  ['I år', 'År', 'sensor.ev_lader_kwh_1_ar', 'sensor.elbil_opladning_ar', new Date(nowD.getFullYear(), 0, 1).getTime()]];
let fn = '';
const brug = use.filter((u) => num(u[2]) !== null || num(u[3]) !== null);
if (brug.length) html += '<section class="b-use" style="grid-template-columns: repeat(' + brug.length + ', minmax(0, 1fr))" aria-label="Opladning over tid">' + brug.map(([lw, ls, kid, rid, p0]) => { const v = num(kid), r = num(rid);
  const lr = p0 !== null ? Date.parse(S(rid)?.attributes?.last_reset) : NaN;
  const sn = Number.isFinite(lr) && lr > p0 + 36 * 3600000 ? new Date(lr).toLocaleDateString('da-DK', { day: 'numeric', month: 'short' }) : '';
  if (sn && r !== null) fn = '* Kroner talt siden ' + sn;
  return '<div><div class="u-l"><span class="b-sub"><span class="u-lw">' + lw + '</span><span class="u-ls">' + ls + '</span></span><b>' + (v === null ? '—' : (v < 100 ? f1(v) : f0(v)) + ' kWh') + '</b></div>'
    + (r !== null ? '<div class="u-k"><b>' + (r < 100 ? fx(r, 2) : f0(r)) + ' kr' + (sn ? '<span class="ast">*</span>' : '') + '</b>' + (sn ? '<span class="b-mut">siden ' + esc(sn) + '</span>' : '') + '</div>' : '') + '</div>'; }).join('') + '</section>';
if (fn) html += '<p class="b-fn">' + esc(fn) + '</p>';
html += '</div>';

/* ===== Fanen Bilen ===== */
const CAR = window.__bilCar || (window.__bilCar = { tab: 'lad', kort: 'gps', leads: false, big: false });
const paint = () => { if (window.__bilPaint) window.__bilPaint(); };
const carRender = (H) => {
  const S = (id) => H.states[id];
  const N = (id) => { const s = S(id); if (!s || s.state === '' || s.state === null) return null; const v = Number(s.state); return Number.isFinite(v) ? v : null; };
  const A = (id, k) => { const s = S(id); return s && s.attributes ? s.attributes[k] : undefined; };
  const AN = (id, k) => { const v = Number(A(id, k)); return Number.isFinite(v) ? v : null; };
  const ON = (id) => S(id)?.state === 'on';
  const G = 'sensor.bil_', X = 'sensor.bil_', BG = 'binary_sensor.bil_';
  const T0 = Date.now();
  const tm = (iso) => { const t = Date.parse(iso); return Number.isFinite(t) ? hm(t) : ''; };
  const dag = (t) => { const d = new Date(t), n = new Date(T0), y = new Date(T0 - 86400000); return d.toDateString() === n.toDateString() ? 'i dag' : d.toDateString() === y.toDateString() ? 'i går' : d.toLocaleDateString('da-DK', { day: 'numeric', month: 'short' }); };
  const dato = (s) => { const t = Date.parse(s); return Number.isFinite(t) ? new Date(t).toLocaleDateString('da-DK', { day: 'numeric', month: 'short', year: 'numeric' }) : ''; };
  const hd = (title, sub, right, rc) => '<div class="c-hd"><h2>' + title + '</h2>' + (sub ? '<span class="c-hs">' + sub + '</span>' : '') + (right ? '<span class="c-r' + (rc ? ' ' + rc : '') + '">' + right + '</span>' : '') + '</div>';
  const tile = (l, v, s) => '<div class="c-t"><span class="c-l">' + l + '</span><span class="c-v">' + v + '</span>' + (s ? '<span class="c-s">' + s + '</span>' : '') + '</div>';
  const ok = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94e3c9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"></path></svg>';
  const merc = (la, lo, z) => { const s = Math.sin(la * Math.PI / 180), n = 256 * Math.pow(2, z); return [(lo + 180) / 360 * n, (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * n]; };

  /* Kort: OpenStreetMap-fliser gjort mørke, med spor og markører i SVG ovenpå */
  const mapBox = (lines, marks, W, Hh, extra) => {
    const pts = [];
    lines.forEach((l) => l.path.forEach((p) => pts.push(p)));
    marks.forEach((m) => pts.push([m.lat, m.lon]));
    if (!pts.length) return '';
    let la0 = 90, la1 = -90, lo0 = 180, lo1 = -180;
    pts.forEach((p) => { la0 = Math.min(la0, p[0]); la1 = Math.max(la1, p[0]); lo0 = Math.min(lo0, p[1]); lo1 = Math.max(lo1, p[1]); });
    const pad = 34; let z = 16, a0, a1;
    for (; z > 5; z--) { a0 = merc(la1, lo0, z); a1 = merc(la0, lo1, z); if (a1[0] - a0[0] <= W - 2 * pad && a1[1] - a0[1] <= Hh - 2 * pad) break; }
    a0 = merc(la1, lo0, z); a1 = merc(la0, lo1, z);
    /* trinløs zoom: fliserne skaleres op (højst 1,9 gange), så turen fylder kortet */
    const k = Math.max(1, Math.min(1.9, (W - 2 * pad) / Math.max(1, a1[0] - a0[0]), (Hh - 2 * pad) / Math.max(1, a1[1] - a0[1])));
    const T = 256 * k, ox = (a0[0] + a1[0]) / 2 * k - W / 2, oy = (a0[1] + a1[1]) / 2 * k - Hh / 2, n = Math.pow(2, z);
    let tiles = '';
    for (let ty = Math.floor(oy / T); ty * T < oy + Hh; ty++) for (let tx = Math.floor(ox / T); tx * T < ox + W; tx++) { if (ty < 0 || ty >= n) continue;
      tiles += '<img src="https://tile.openstreetmap.org/' + z + '/' + (((tx % n) + n) % n) + '/' + ty + '.png" referrerpolicy="strict-origin-when-cross-origin" alt="" draggable="false" style="left: ' + ((tx * T - ox) / W * 100).toFixed(3) + '%; top: ' + ((ty * T - oy) / Hh * 100).toFixed(3) + '%; width: ' + ((T + 0.6) / W * 100).toFixed(3) + '%; height: ' + ((T + 0.6) / Hh * 100).toFixed(3) + '%">'; }
    const P = (la, lo) => { const p = merc(la, lo, z); return [p[0] * k - ox, p[1] * k - oy]; };
    let svg = '<svg viewBox="0 0 ' + W + ' ' + Hh + '" preserveAspectRatio="none" aria-hidden="true">';
    lines.forEach((l) => { const d = l.path.map((p) => P(p[0], p[1]).map((v) => v.toFixed(1)).join(',')).join(' '), da = l.dash ? ' stroke-dasharray="2 9"' : '';
      svg += '<polyline points="' + d + '" fill="none" stroke="#0f1620" stroke-opacity="' + (l.dash ? '0.4' : '0.55') + '" stroke-width="' + (l.w + 4) + '"' + da + ' stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"></polyline>'
        + '<polyline points="' + d + '" fill="none" stroke="' + l.c + '" stroke-width="' + l.w + '"' + da + ' stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"></polyline>'; });
    const used = [];
    marks.forEach((m) => { let [x, y] = P(m.lat, m.lon);
      if (m.k === 'start') svg += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="6.5" fill="#1d2a3c" stroke="' + m.c + '" stroke-width="3"></circle>';
      else if (m.k === 'end') svg += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="7" fill="' + m.c + '" stroke="#1d2a3c" stroke-width="2.5"></circle>';
      else { used.forEach((u) => { if (Math.hypot(x - u[0], y - u[1]) < 17) x += 18; }); used.push([x, y]);
        svg += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="9" fill="' + m.c + '" stroke="#1d2a3c" stroke-width="2"></circle><text x="' + x.toFixed(1) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#1d2a3c">' + esc(m.l) + '</text>'; } });
    svg += '</svg>';
    return '<div class="c-map" style="aspect-ratio: ' + W + ' / ' + Hh + '"><div class="c-tiles">' + tiles + '</div><div class="c-tint"></div>' + svg + (extra || '') + '<span class="c-osm">© OpenStreetMap</span></div>';
  };

  /* --- Data der hentes i baggrunden --- */
  /* Billedet forfra (VAG Connect), beskåret */
  const FP = window.__vwFront || (window.__vwFront = { k: '', st: '', url: '' });
  const fI = S('image.bil_front_right');
  const fSrc = fI && (fI.attributes.entity_picture || (fI.attributes.access_token ? '/api/image_proxy/' + hass.vs.id('image.bil_front_right') + '?token=' + fI.attributes.access_token : ''));
  if (fSrc && fI.state && FP.k !== fI.state && FP.st !== 'busy') {
    FP.st = 'busy'; FP.k = fI.state;
    const im = new Image();
    im.onload = () => { try {
      const W = im.naturalWidth, Hh = im.naturalHeight, c = document.createElement('canvas'); c.width = W; c.height = Hh;
      const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0);
      const px = g.getImageData(0, 0, W, Hh).data; let x0 = W, y0 = Hh, x1 = -1, y1 = -1;
      for (let y = 0; y < Hh; y += 2) for (let x = 0; x < W; x += 2) if (px[(y * W + x) * 4 + 3] > 12) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      if (x1 < 0 || x1 - x0 < W * 0.3) { FP.st = 'fail'; return; }
      const cw = x1 - x0 + 2, ch = y1 - y0 + 2, out = document.createElement('canvas'); out.width = 900; out.height = Math.round(900 * ch / cw);
      out.getContext('2d').drawImage(c, x0, y0, cw, ch, 0, 0, out.width, out.height);
      out.toBlob((b) => { if (!b) { FP.st = 'fail'; return; } if (FP.url) URL.revokeObjectURL(FP.url); FP.url = URL.createObjectURL(b); FP.st = 'ok'; paint(); }, 'image/webp', 0.92);
    } catch (e) { FP.st = 'fail'; } };
    im.onerror = () => { FP.st = 'fail'; };
    im.src = fSrc;
  }
  /* Km pr. dag fra Home Assistants statistik (kilometertællerens stand ved døgnets slutning) */
  const ODO = 'sensor.cc_odometer';
  const STT = window.__bilStat || (window.__bilStat = { t: 0, busy: false, rows: null });
  if (!STT.busy && T0 - STT.t > 3600000 && H.callWS) {
    STT.busy = true; const d0 = new Date(T0); d0.setHours(0, 0, 0, 0); d0.setDate(d0.getDate() - 31);
    H.callWS({ type: 'recorder/statistics_during_period', start_time: d0.toISOString(), statistic_ids: [ODO], period: 'day', types: ['state', 'max'] })
      .then((r) => { STT.rows = ((r && r[ODO]) || []).map((x) => [typeof x.start === 'number' ? x.start : Date.parse(x.start), Number(x.max ?? x.state)]).filter((x) => Number.isFinite(x[0]) && Number.isFinite(x[1])).sort((a, b) => a[0] - b[0]);
        STT.t = Date.now(); STT.busy = false; paint(); })
      .catch(() => { STT.t = Date.now(); STT.busy = false; });
  }
  /* Turene fra Connected Cars (samme data som deres turkort) */
  const LT = 'sensor.cc_lasttrip';
  const mapUrl = A(LT, 'Map URL'), tStart = A(LT, 'Start time') || '';
  const TD = window.__bilTrip || (window.__bilTrip = { key: '', t: 0, busy: false, data: null });
  const tKey = tStart + '|' + (mapUrl || '');
  if (mapUrl && !TD.busy && (TD.key !== tKey || T0 - TD.t > 1800000)) {
    TD.busy = true;
    fetch(mapUrl, { credentials: 'same-origin' }).then((r) => (r.ok ? r.text() : Promise.reject(new Error('http ' + r.status)))).then((t) => {
      const i = t.indexOf('{"vehicle"'); if (i < 0) throw new Error('ingen data');
      let d = 0, j = i, q = false, e = false;
      for (; j < t.length; j++) { const ch = t[j]; if (q) { if (e) e = false; else if (ch === '\\') e = true; else if (ch === '"') q = false; continue; } if (ch === '"') q = true; else if (ch === '{') d++; else if (ch === '}') { d--; if (d === 0) break; } }
      TD.data = JSON.parse(t.slice(i, j + 1)); TD.key = tKey; TD.t = Date.now(); TD.busy = false; paint();
    }).catch(() => { TD.key = tKey; TD.t = Date.now(); TD.busy = false; });
  }
  const trips = TD.data && Array.isArray(TD.data.trips) ? TD.data.trips.filter((t) => Array.isArray(t.path) && t.path.length > 1) : [];
  const tS = Date.parse(tStart);
  const trip = trips.find((t) => Math.abs(Date.parse(t.startTime) - tS) < 120000) || trips[0] || null;
  /* Vejruter fra OSRM (OpenStreetMap), højst to forespørgsler ad gangen */
  const OQ = window.__bilOQ || (window.__bilOQ = { n: 0, q: [] });
  const pump = () => { while (OQ.n < 2 && OQ.q.length) { const job = OQ.q.shift(), a = job[0], b = job[1]; OQ.n++;
    const q = a[1].toFixed(5) + ',' + a[0].toFixed(5) + ';' + b[1].toFixed(5) + ',' + b[0].toFixed(5) + '?overview=full&geometries=geojson';
    const go = (base) => fetch(base + q).then((r) => r.json()).then((j) => { const r0 = j && j.routes && j.routes[0]; if (!r0 || !r0.geometry) throw new Error('ingen rute');
      return { p: r0.geometry.coordinates.map((c) => [c[1], c[0]]), m: Number(r0.distance) || 0 }; });
    go('https://routing.openstreetmap.de/routed-car/route/v1/driving/').catch(() => go('https://router.project-osrm.org/route/v1/driving/'))
      .then(job[2], job[3]).finally(() => { OQ.n--; pump(); }); } };
  const osrm = (a, b) => new Promise((res, rej) => { if (!hass.vs.C.bil?.vejruter) { rej(new Error('fra')); return; } OQ.q.push([a, b, res, rej]); pump(); });
  const hav = (a, b) => { const r = Math.PI / 180, dla = (b[0] - a[0]) * r, dlo = (b[1] - a[1]) * r;
    const x = Math.sin(dla / 2) * Math.sin(dla / 2) + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dlo / 2) * Math.sin(dlo / 2); return 12742000 * Math.asin(Math.min(1, Math.sqrt(x))); };
  /* GPS-sporet delt i stykker. Hvor der er langt mellem to positioner, fyldes hullet med vejen imellem;
     følger vejen ikke den lige linje, tegnes stykket stiplet (bilen sendte ingen position der) */
  const GAP = window.__bilGap || (window.__bilGap = {});
  let gapN = 0;
  const segs = (path) => {
    const pts = []; path.forEach((p) => { const l = pts[pts.length - 1]; if (Array.isArray(p) && Number.isFinite(p[0]) && Number.isFinite(p[1]) && (!l || l[0] !== p[0] || l[1] !== p[1])) pts.push(p); });
    const out = []; let cur = pts.length ? [pts[0]] : [];
    for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], d = hav(a, b);
      if (d <= 250) { cur.push(b); continue; }
      const k = a[0].toFixed(5) + ',' + a[1].toFixed(5) + ';' + b[0].toFixed(5) + ',' + b[1].toFixed(5);
      let g = GAP[k];
      if (!g && gapN < 40) { gapN++; GAP[k] = g = { st: 'busy' };
        osrm(a, b).then((r) => { GAP[k] = r.m > d * 3 && r.m - d > 1500 ? { st: 'fail' } : { st: 'ok', p: r.p, est: r.m > d * 1.3 }; paint(); }).catch(() => { GAP[k] = { st: 'fail' }; paint(); }); }
      if (g && g.st === 'ok' && !g.est) { g.p.forEach((p) => cur.push(p)); cur.push(b); continue; }
      if (cur.length > 1) out.push({ p: cur, gap: false });
      out.push({ p: g && g.st === 'ok' ? [a].concat(g.p, [b]) : [a, b], gap: true });
      cur = [b];
    }
    if (cur.length > 1) out.push({ p: cur, gap: false });
    return out;
  };
  const tripLines = (t, c) => segs(t.path).map((g) => ({ path: g.p, c: c, w: 4, dash: g.gap }));
  /* Vejrute langs vejene mellem start og mål, kun når den er valgt */
  const RTE = window.__bilRoute || (window.__bilRoute = {});
  const rk = trip ? trip.startTime : '';
  if (CAR.kort === 'rute' && trip && !RTE[rk]) {
    RTE[rk] = { st: 'busy' };
    osrm(trip.path[0], trip.path[trip.path.length - 1]).then((r) => { RTE[rk] = { st: 'ok', path: r.p, km: r.m / 1000 }; paint(); }).catch(() => { RTE[rk] = { st: 'fail' }; paint(); });
  }

  /* --- 1: Bilen --- */
  const model = A('device_tracker.bil_placering', 'model') || H.vs.C.bil?.navn || 'Bilen';
  const year = A('device_tracker.bil_placering', 'model_year');
  const farve = S(X + 'udvendig_farve')?.state;
  const effM = String(S(X + 'motoreffekt')?.state || '').match(/(\d+)\s*kW\s*\((\d+)\s*PS\)/i);
  const meta = [farve && ['unknown', 'unavailable'].indexOf(farve) < 0 ? farve : '', effM ? effM[1] + ' kW / ' + effM[2] + ' hk' : '', year ? 'årgang ' + year : ''].filter(Boolean).join(' · ');
  const geo = S('device_tracker.cc_geolocation');
  const spd = N('sensor.cc_speed') || 0;
  const parked = String(S(G + 'koretojsstatus')?.state || '').toUpperCase() === 'PARKED' || spd < 1;
  const atHome = geo?.state === 'home';
  const whereTxt = !parked ? 'Kører' : atHome ? 'Parkeret hjemme' : geo && geo.state && ['not_home', 'unknown', 'unavailable'].indexOf(geo.state) < 0 ? 'Parkeret · ' + (S('zone.' + geo.state)?.attributes?.friendly_name || geo.state) : 'Parkeret ude';
  const lk = S(BG + 'dore_last');
  const lkTxt = !lk || ['unknown', 'unavailable'].indexOf(lk.state) >= 0 ? '' : lk.state === 'on' ? 'Ikke låst' : 'Låst';
  const online = S(G + 'forbindelsesstatus')?.state === 'online';
  const odo = Math.max(N(ODO) || 0, N(G + 'kilometerstand') || 0) || null;
  const yr = N('sensor.cc_mileage_latest_year');
  const vwT = tm(S(G + 'seneste_opdatering')?.state), mvT = tm(A(ODO, 'Updated'));
  const carImg = FP.st === 'ok' && FP.url ? '<img class="c-car" src="' + FP.url + '" alt="Bilen set skråt forfra">' : '<img class="c-car side" src="' + (hass.vs.C.bil?.billede || BILTEGNING) + '" alt="Bilen set fra siden">';
  const hero = '<section class="c-card c-hero" aria-label="Bilen"><div class="c-hr"><div class="c-id"><h2>' + esc(model) + '</h2><span class="c-hs">' + esc(meta) + '</span></div>'
    + '<div class="c-chips"><span class="c-chip ' + (parked ? 'g' : 'b') + '">' + (atHome ? '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5"></path><path d="M5.5 10v10h13V10"></path></svg>' : '') + esc(whereTxt) + '</span>'
    + '<div class="c-cr">' + (lkTxt ? '<span class="c-chip' + (lkTxt === 'Låst' ? '' : ' r') + '"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"></rect><path d="M8 11V8a4 4 0 0 1 ' + (lkTxt === 'Låst' ? '8 0v3' : '7.5-1.5') + '"></path></svg>' + lkTxt + '</span>' : '')
    + '<span class="c-chip"><i class="c-dot' + (online ? '' : ' off') + '"></i>' + (online ? 'Online' : 'Offline') + '</span></div></div></div>'
    + carImg
    + '<div class="c-hf"><div class="c-kv"><span class="c-l">Kilometertal</span><span class="c-big">' + (odo ? f0(odo) : '—') + '<small> km</small></span></div>'
    + (yr ? '<div class="c-kv"><span class="c-l">Seneste 12 mdr.</span><span class="c-v">' + f0(yr) + ' km</span></div>' : '')
    + '<span class="c-src">' + (vwT ? 'Bilen kl. ' + vwT : '') + (mvT ? '<br>Appen kl. ' + mvT : '') + '</span></div></section>';

  /* --- 2: Kørsel --- */
  let drive = '';
  const rows = STT.rows || [];
  const days = [];
  if (rows.length > 1) {
    const live = N(ODO);
    for (let i = 1; i < rows.length; i++) { let mx = rows[i][1]; if (i === rows.length - 1 && live && live > mx) mx = live; days.push([rows[i][0], Math.max(0, mx - rows[i - 1][1])]); }
  }
  const last = days.slice(-30);
  const mo = 'sensor.cc_mileage_latest_month';
  const eff = N('sensor.cc_evefficiency');
  if (last.length) {
    const sum = last.reduce((a, d) => a + d[1], 0), avg = sum / last.length, mx = Math.max(10, ...last.map((d) => d[1])), top = mx * 1.12;
    const imax = last.findIndex((d) => d[1] === mx);
    let bars = '';
    last.forEach((d, i) => { const today = new Date(d[0]).toDateString() === new Date(T0).toDateString();
      bars += '<i class="' + (today ? 'now' : '') + '" style="height: ' + Math.max(2, d[1] / top * 100).toFixed(1) + '%" title="' + esc(new Date(d[0]).toLocaleDateString('da-DK', { day: 'numeric', month: 'short' }) + ': ' + Math.round(d[1]) + ' km') + '"></i>'; });
    const lp = (imax + 0.5) / last.length * 100;
    const maxLbl = '<span class="c-mx" style="' + (lp > 55 ? 'right: ' + (100 - lp + 1.8).toFixed(1) + '%' : 'left: ' + (lp + 1.8).toFixed(1) + '%') + '; bottom: ' + (mx / top * 100 - 9).toFixed(1) + '%">' + Math.round(mx) + ' km · ' + new Date(last[imax][0]).toLocaleDateString('da-DK', { day: 'numeric', month: 'short' }) + '</span>';
    let ticks = '';
    [0, 7, 14, 21].forEach((i) => { if (i < last.length - 3) ticks += '<span style="left: ' + (i / last.length * 100).toFixed(1) + '%">' + new Date(last[i][0]).toLocaleDateString('da-DK', { day: 'numeric', month: 'short' }) + '</span>'; });
    ticks += '<span class="r">i dag</span>';
    drive = '<div class="c-bars"><div class="c-bw">' + bars + '</div><div class="c-avg" style="bottom: ' + (avg / top * 100).toFixed(1) + '%"><span>snit</span></div>' + maxLbl + '</div><div class="c-tk">' + ticks + '</div>';
    drive = hd('Kørsel', 'km pr. dag · seneste ' + last.length + ' dage', 'snit <b>' + Math.round(avg) + ' km</b> om dagen') + drive;
  } else drive = hd('Kørsel', 'km pr. dag', '') + '<div class="c-wait">' + (STT.busy || !STT.t ? 'Henter kørsel …' : 'Ingen statistik for kilometertælleren endnu') + '</div>';
  drive += '<div class="c-g4">' + tile('30 dage', N(mo) === null ? '—' : f0(N(mo)) + ' km') + tile('Ture', AN(mo, 'Trips') === null ? '—' : f0(AN(mo, 'Trips')))
    + tile('Længste tur', AN(mo, 'Longest trip in km') === null ? '—' : f1(AN(mo, 'Longest trip in km')) + ' km') + tile('Pr. 100 km', eff === null ? '—' : fx(eff, 1) + ' kWh') + '</div>';
  const kors = '<section class="c-card c-drive" aria-label="Kørsel">' + drive + '</section>';

  /* --- 3: Højvoltsbatteri --- */
  const BH = 'sensor.cc_evbatteryhealth', BC = 'sensor.cc_evbatterycapacity';
  const soh = N(BH), pred = AN(BH, 'Predicted (%)'), cyc = AN(BH, 'Charge cycles'), vwSoh = N(X + 'batterisundhed_state_of_health');
  const capN = N(BC), use = AN(BC, 'Factory usable (kWh)'), tot = AN(BC, 'Factory total (kWh)');
  const sohTxt = soh === null || pred === null ? '' : soh >= pred + 0.3 ? 'Bedre end forventet (' + f1(pred) + ' %)' : soh <= pred - 0.3 ? 'Lidt under det forventede (' + f1(pred) + ' %)' : 'Som forventet for alderen';
  const tmin = N(G + 'hv_batteritemperatur_min'), tmax = N(G + 'hv_batteritemperatur_maks');
  const cmax = N(X + 'cellespaending_maks'), cmin = N(X + 'cellespaending_min');
  const cd = cmax !== null && cmin !== null ? Math.round(cmax - cmin) : null;
  const kol = N(X + 'hv_kolevaesketemperatur'), flow = N(X + 'hv_kolevaeskepumpens_flow');
  const vent = [S(X + 'hv_batteriets_kolevaeskeventil_1')?.state, S(X + 'hv_batteriets_kolevaeskeventil_2')?.state].filter(Boolean);
  const ventTxt = vent.length ? (vent.every((v) => /nicht_angesteuert|inactive|off/i.test(v)) ? 'ventiler i hvile' : 'ventiler aktive') : '';
  const volt = N(X + 'batterispaending'), amp = N(X + 'hv_batteriets_strom');
  const socN = num('sensor.bil_batteriniveau') ?? num('sensor.cc_evchargepercentage');
  const r100 = km && socN ? km / socN * 100 : null;
  const hv = '<section class="c-card c-hv" aria-label="Højvoltsbatteri">' + hd('Højvoltsbatteri', '', tot && use ? f0(tot) + ' kWh brutto · ' + f0(use) + ' kWh brugbar' : '')
    + (soh !== null ? '<div class="c-soh"><span class="c-huge">' + f1(soh) + '<small> %</small></span><div><b>Batterisundhed</b>' + (sohTxt ? '<span class="' + (soh >= (pred ?? 0) - 0.3 ? 'gd' : 'wn') + '">' + esc(sohTxt) + '</span>' : '') + '</div></div>'
      + '<div class="c-sb"><div class="c-sbar"><i style="width: ' + Math.min(100, soh).toFixed(1) + '%"></i>' + (pred !== null ? '<b style="left: ' + pred.toFixed(1) + '%"></b>' : '') + '</div>'
      + '<div class="c-sbt"><span>' + (capN !== null && use ? fx(capN, 1) + ' kWh tilbage af ' + f0(use) + ' kWh' : '') + '</span><span>' + (vwSoh !== null ? 'Bilen selv siger ' + f0(vwSoh) + ' %' : '') + '</span></div></div>' : '')
    + '<div class="c-g2">'
    + tile('Celletemperatur', tmin !== null && tmax !== null ? (tmin === tmax ? f1(tmin) : f1(tmin) + '–' + f1(tmax)) + ' °C' : '—', 'koldeste–varmeste celle')
    + tile('Cellebalance', cd === null ? '—' : cd + ' mV', cd === null ? '' : fx(cmin / 1000, 3) + '–' + fx(cmax / 1000, 3) + ' V · ' + (cd <= 15 ? 'fint' : cd <= 40 ? 'ok' : 'ujævnt'))
    + tile('Ladecyklusser', cyc === null ? '—' : '≈ ' + f0(cyc), 'fulde opladninger i alt')
    + tile('Kølevæske', kol === null ? '—' : f1(kol) + ' °C', flow !== null ? 'pumpe ' + f1(flow) + ' L/min' : ventTxt)
    + tile('Spænding', volt === null ? '—' : f0(volt) + ' V', amp === null ? '' : fx(amp, 1) + ' A · ' + (spd >= 1 ? 'kører' : 'står stille'))
    + tile('Rækkevidde ved 100 %', r100 === null ? '—' : 'ca. ' + f0(Math.round(r100 / 5) * 5) + ' km', km && socN ? f0(km) + ' km nu ved ' + Math.round(socN) + ' %' : '')
    + '</div></section>';

  /* --- 4: 12 V-batteri --- */
  const v12 = N(X + '12v_batteri'), l12 = N(X + '12v_batteriets_ladning'), h12 = N(X + '12v_batteriets_tilstand'), t12 = N(X + '12v_batteriets_temperatur');
  const st12 = l12 === null && h12 === null ? '' : (l12 !== null && l12 < 50) || (h12 !== null && h12 < 70) ? ['Hold øje', 'wn'] : ['Godt', 'gd'];
  const b12 = '<section class="c-card c-12" aria-label="12 V-batteri">' + hd('12 V-batteri', '', st12 ? st12[0] : '', st12 ? st12[1] : '')
    + '<div class="c-g4 flat">' + tile('Ladning', l12 === null ? '—' : f0(l12) + ' %') + tile('Tilstand', h12 === null ? '—' : f0(h12) + ' %') + tile('Spænding', v12 === null ? '—' : f1(v12) + ' V') + tile('Temperatur', t12 === null ? '—' : f0(t12) + ' °C') + '</div></section>';

  /* --- 5: Klima --- */
  const ude = N(G + 'udetemperatur'), fugt = N(X + 'udendors_luftfugtighed'), malT = N(G + 'maltemperatur'), forv = N(G + 'klima_forventet_tid');
  const eq = A(X + 'antal_udstyr', 'equipment');
  const hp = Array.isArray(eq) && eq.some((e) => /Wärmepumpe/i.test(e && e.name));
  const kf = [hp ? 'Varmepumpe' : '', ON(BG + 'klimaanlaeg_uden_ekstern_strom') ? 'kan køre uden ladekabel' : '', ON(BG + 'spejlvarme') ? 'spejlvarme med' : ''].filter(Boolean).join(' · ');
  const klAkt = ON(BG + 'klimaanlaeg_aktivt');
  const klima = '<section class="c-card c-kl" aria-label="Klima">' + hd('Klima', klAkt ? '<span class="c-on">Kører nu</span>' : '', ude === null ? '' : 'Udenfor ' + f1(ude) + ' °C' + (fugt !== null ? ' · ' + f0(fugt) + ' % fugt' : ''))
    + '<div class="c-g2">' + tile('Måltemperatur', malT === null ? '—' : f1(malT) + ' °C') + tile('Forvarmning tager', forv === null ? '—' : 'ca. ' + dur(forv)) + '</div>'
    + (kf ? '<span class="c-foot">' + esc(kf.charAt(0).toUpperCase() + kf.slice(1)) + '</span>' : '') + '</section>';

  /* --- 6: Sidste tur --- */
  let tur = '';
  const tKm = N(LT);
  if (S(LT) && tKm !== null) {
    const t0 = Date.parse(tStart), t1 = Date.parse(A(LT, 'End time')), mins = AN(LT, 'Duration (min)'), kwh = AN(LT, 'Electricity used (kWh)');
    const from = A(LT, 'Start address') || (trip && trip.fromAddress) || '', to = A(LT, 'End address') || (trip && trip.toAddress) || '';
    const hjem = String(H.vs.C.bil?.hjem || '').trim().toLowerCase(), homeAdr = (s) => hjem && String(s || '').toLowerCase().includes(hjem) ? 'Hjem · ' + H.vs.C.bil.hjem : String(s || '');
    const when = Number.isFinite(t0) ? dag(t0) + ' ' + hm(t0) + (Number.isFinite(t1) ? '–' + hm(t1) : '') : '';
    const ev = (n) => AN(LT, n) || 0;
    const acc = ev('Accelerations low') + ev('Accelerations medium') + ev('Accelerations high'), accH = ev('Accelerations medium') + ev('Accelerations high');
    const brk = ev('Brakes medium') + ev('Brakes high'), trn = ev('Turns low') + ev('Turns medium') + ev('Turns high'), fast = ev('Speeding events');
    const evTxt = [acc ? acc + (accH ? ' accelerationer, ' + accH + ' kraftige' : (acc === 1 ? ' rolig acceleration' : ' rolige accelerationer')) : '', trn ? trn + ' sving' : '', brk ? brk + ' hårde bremsninger' : 'ingen hårde bremsninger', fast ? fast + ' gange for hurtigt' : ''].filter(Boolean).join(' · ');
    const ds = N('sensor.cc_driverscore'), dp = AN('sensor.cc_driverscore', 'Previous score');
    /* kortet */
    let mapH = '';
    const gps = !hass.vs.C.bil?.vejruter || (CAR.kort !== 'rute');
    const sw = !hass.vs.C.bil?.vejruter ? '' : '<div class="c-sw" role="group" aria-label="Vis turen som"><button type="button" data-a="kort" data-v="rute" aria-pressed="' + !gps + '" class="' + (gps ? '' : 'on') + '">Vejrute</button><button type="button" data-a="kort" data-v="gps" aria-pressed="' + gps + '" class="' + (gps ? 'on' : '') + '">GPS-spor</button></div>';
    const ovl = '<span class="c-mk">' + f1(tKm) + ' km' + (mins ? ' · ' + dur(mins) : '') + '</span>'
      + '<button type="button" class="c-big-b" data-a="big" aria-label="Åbn stort kort over dagens ture"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"></path></svg></button>' + sw;
    if (trip) {
      const a = trip.path[0], b = trip.path[trip.path.length - 1];
      const ends = [{ k: 'start', lat: a[0], lon: a[1], c: '#a7d0ff' }, { k: 'end', lat: b[0], lon: b[1], c: '#94e3c9' }];
      if (gps) {
        const evm = (trip.events || []).filter((e) => Number.isFinite(e.lat) && Number.isFinite(e.lon)).map((e) => ({ k: 'ev', lat: e.lat, lon: e.lon, l: e.letter || '?', c: e.color || '#fab219' }));
        const tl = tripLines(trip, trip.colorDark || '#3987e5'), hasGap = tl.some((l) => l.dash);
        const lgI = [['A', 'acceleration'], ['B', 'opbremsning'], ['S', 'sving'], ['F', 'fart']].filter((p) => evm.some((m) => m.l === p[0])).map((p) => '<i>' + p[0] + '</i>' + p[1]).join('');
        const lg = lgI || hasGap ? '<span class="c-lg">' + lgI + (hasGap ? '<u></u>udfyldt' : '') + '</span>' : '';
        mapH = mapBox(tl, ends.concat(evm), 380, 200, ovl + lg);
      } else {
        const r = RTE[rk];
        mapH = r && r.st === 'ok' ? mapBox([{ path: r.path, c: '#a7d0ff', w: 4 }], ends, 380, 200, ovl)
          : '<div class="c-map c-mwait" style="aspect-ratio: 380 / 200">' + ovl + '<span>' + (r && r.st === 'fail' ? 'Vejruten kunne ikke beregnes' : 'Beregner vejruten …') + '</span></div>';
      }
    } else mapH = '<div class="c-map c-mwait" style="aspect-ratio: 380 / 200"><span>' + (TD.busy || (mapUrl && !TD.t) ? 'Henter turen …' : !mapUrl ? 'Intet kort over turen' : 'Kortet over turen kunne ikke hentes') + '</span></div>';
    tur = '<section class="c-card c-tur" aria-label="Sidste tur">' + hd('Sidste tur', '', esc(when)) + mapH
      + '<div class="c-adr"><i class="s"></i><span>' + esc(homeAdr(from)) + '</span><i class="e"></i><span>' + esc(homeAdr(to)) + '</span></div>'
      + '<div class="c-g4">' + tile('Distance', f1(tKm) + ' km') + tile('Tid', mins ? dur(mins) : '—') + tile('Brugt', kwh ? fx(kwh, 2) + '<small> kWh</small>' : '—') + tile('Pr. 100 km', kwh && tKm ? f0(kwh / tKm * 100) + '<small> kWh</small>' : '—') + '</div>'
      + (ds !== null ? '<div class="c-ds"><div><span class="c-l">Køreadfærd</span><b>' + f1(ds) + '</b>' + (dp !== null && Math.abs(dp - ds) >= 0.1 ? '<span class="' + (ds < dp ? 'wn' : 'gd') + '">' + (ds < dp ? 'ned' : 'op') + ' fra ' + f1(dp) + '</span>' : '') + '</div><span class="c-s">' + esc(evTxt) + '</span></div>' : '')
      + '</section>';
  }

  /* --- 7: Service og fejl --- */
  const svc = N(X + 'service_om'), svD = S(X + 'servicedato')?.state;
  const lamps = [['binary_sensor.cc_lampbrake_fluid', 'bremsevæske'], ['binary_sensor.cc_lampbrake_pad', 'bremseklodser'], ['binary_sensor.cc_lampcoolant', 'kølevæske'], ['binary_sensor.cc_lampwipers', 'viskere']].filter((l) => S(l[0]));
  const bad = lamps.filter((l) => ON(l[0])).map((l) => l[1]);
  const lampTxt = (a) => a.length > 1 ? a.slice(0, -1).join(', ') + ' og ' + a[a.length - 1] : a[0] || '';
  const adv = N(X + 'aktive_advarselslamper');
  const leads = (A('binary_sensor.cc_health', 'Leads') || []).filter((l) => l && l.context);
  const keyL = leads.filter((l) => /nøgle|key/i.test(l.context.description || '') && /spænding|voltage|batter/i.test(l.context.description || ''));
  const other = leads.filter((l) => keyL.indexOf(l) < 0);
  const sent = (t) => (/\.$/.test(t) ? t : t + '.');
  const ago = (iso) => { const t = Date.parse(iso); return Number.isFinite(t) ? new Date(t).toLocaleDateString('da-DK', { day: 'numeric', month: 'short' }) : ''; };
  let svcH = '<section class="c-card c-svc" aria-label="Service og fejl">' + hd('Service og fejl', '', adv === null ? '' : adv > 0 ? adv + (adv === 1 ? ' advarselslampe' : ' advarselslamper') : 'Ingen advarselslamper', adv > 0 ? 'bd' : 'gd');
  if (svc !== null) svcH += '<div class="c-svd"><span class="c-huge sm">' + f0(svc) + '<small> dage</small></span><span class="c-hs">til service' + (svD ? ' · ' + dato(svD) : '') + '</span></div>';
  if (lamps.length) svcH += bad.length ? '<div class="c-lamp bd">Tjek ' + esc(lampTxt(bad)) + '</div>' : '<div class="c-lamp">' + ok + esc(lampTxt(lamps.map((l) => l[1])).replace(/^./, (c) => c.toUpperCase())) + ' er i orden</div>';
  keyL.forEach((l) => { const c = l.context, m = String(c.description || '').match(/nøgle\s*(\d+)/i);
    svcH += '<div class="c-alert"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffd493" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="15" r="4"></circle><path d="m11 12 9-9M17 6l2 2M15 8l2 2"></path></svg>'
      + '<div><b>Bilnøgle' + (m ? ' ' + m[1] : '') + ' har lavt batteri</b><span>Meldt ' + (c.errorCodeCount || 1) + (Number(c.errorCodeCount) === 1 ? ' gang' : ' gange') + ' siden ' + sent(ago(c.firstErrorCodeTime || l.createdTime)) + ' Skift batteriet i nøglen, før den holder op med at låse op.</span></div></div>'; });
  if (other.length) {
    svcH += '<button type="button" class="c-more" data-a="leads" aria-expanded="' + !!CAR.leads + '">' + other.length + (other.length === 1 ? ' anden fejlkode' : ' andre fejlkoder') + ' · ' + (other.every((l) => /^U/.test(l.context.errorCode || '')) ? 'kommunikation mellem styreenheder' : 'fra bilens styreenheder')
      + '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + (CAR.leads ? 'm6 15 6-6 6 6' : 'm6 9 6 6 6-6') + '"></path></svg></button>';
    if (CAR.leads) svcH += '<ul class="c-leads">' + other.map((l) => { const c = l.context; return '<li><b>' + esc(c.description || c.errorCode) + '</b><span>' + esc(c.errorCode || '') + ' · ' + f0(c.errorCodeCount || 0) + ' gange · senest ' + ago(c.lastErrorCodeTime || l.updatedTime) + '</span></li>'; }).join('') + '</ul>';
  } else if (!keyL.length) svcH += '<div class="c-lamp">' + ok + 'Ingen fejlkoder fra bilen</div>';
  svcH += '</section>';

  /* --- Stort kort over dagens ture --- */
  let big = '';
  if (CAR.big) {
    const dk = (t) => new Date(Date.parse(t.startTime)).toDateString();
    const dayKey = trips.length ? (trips.some((t) => dk(t) === new Date(T0).toDateString()) ? new Date(T0).toDateString() : dk(trips[0])) : '';
    const dt = trips.filter((t) => dk(t) === dayKey).slice().sort((a, b) => Date.parse(a.startTime) - Date.parse(b.startTime));
    const totKm = dt.reduce((a, t) => a + (Number(t.distanceKm) || 0), 0);
    const marks = [];
    dt.forEach((t) => { const a = t.path[0], b = t.path[t.path.length - 1]; marks.push({ k: 'start', lat: a[0], lon: a[1], c: t.colorDark || '#3987e5' }, { k: 'end', lat: b[0], lon: b[1], c: t.colorDark || '#3987e5' }); });
    const bigLines = []; dt.forEach((t) => tripLines(t, t.colorDark || '#3987e5').forEach((l) => bigLines.push(l)));
    const leg = '<div class="c-bl">' + dt.map((t) => '<div><i style="background: ' + esc(t.colorDark || '#3987e5') + '"></i><b>' + hm(Date.parse(t.startTime)) + '</b><span>' + f1(t.distanceKm) + ' km · ' + dur(t.durationMin || 0) + '</span><em>' + esc(homeShort(t.fromAddress)) + ' → ' + esc(homeShort(t.toAddress)) + '</em></div>').join('')
      + (bigLines.some((l) => l.dash) ? '<p class="c-gapn"><u></u>Stiplet: udfyldt langs vejen, hvor bilen ikke sendte sin position</p>' : '') + '</div>';
    big = '<div class="c-bigw" role="dialog" aria-label="Dagens ture"><div class="c-bh"><h2>' + (dayKey === new Date(T0).toDateString() ? 'Dagens ture' : 'Ture ' + (dt[0] ? dag(Date.parse(dt[0].startTime)) : '')) + '</h2><span class="c-hs">' + dt.length + (dt.length === 1 ? ' tur' : ' ture') + ' · ' + f1(totKm) + ' km</span>'
      + '<button type="button" class="c-bx" data-a="bigx"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg>Luk kort</button></div>'
      + (dt.length ? mapBox(bigLines, marks, 1300, 640, leg) : '<div class="c-wait">Ingen ture at vise</div>') + '</div>';
  }

  return '<div class="c-g"><div class="c-col">' + hero + kors + '</div><div class="c-col">' + hv + b12 + klima + '</div><div class="c-col">' + tur + svcH + '</div></div>' + big;
};
const homeShort = (s) => hass.vs.C.bil?.hjem && String(s || '').toLowerCase().includes(String(hass.vs.C.bil.hjem).trim().toLowerCase()) ? 'Hjem' : String(s || '').replace(/,\s*\d{4}\s*/, ', ').replace(/,\s*$/, '');

const root = card.querySelector('.bubble-button-card-container');
if (root) { let el = root.querySelector('.bil');
  if (!el) { el = document.createElement('div'); el.className = 'bil'; root.appendChild(el);
    el.innerHTML = '<div class="bil-c"></div><div class="bil-car"></div><div class="b-mapw" role="region" aria-label="Kort over bilen"><div class="m-h">'
      + '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#bdcee4" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z"></path><circle cx="12" cy="10" r="2"></circle></svg>'
      + '<h2>Placering</h2><span class="b-sub m-w"></span><button type="button" class="m-x" data-a="mapx"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg>Luk kort</button></div><div class="b-mapc"></div></div>';
    el.addEventListener('click', (ev) => { const b = ev.composedPath().find((n) => n.dataset && n.dataset.a); if (!b || b.disabled) return; ev.stopPropagation();
      { const a0 = b.dataset.a, C0 = window.__bilCar || {}, rp = () => { if (window.__bilPaint) window.__bilPaint(); };
        if (a0 === 'kort') { C0.kort = b.dataset.v === 'rute' ? 'rute' : 'gps'; rp(); return; }
        if (a0 === 'big' || a0 === 'bigx') { C0.big = a0 === 'big'; rp(); return; }
        if (a0 === 'leads') { C0.leads = !C0.leads; rp(); return; } }
      const H = el._hass; if (!H) return; const P = window.__bilPend || (window.__bilPend = {}); const call = (d, s, data) => { try { H.callService(d, s, data); } catch (e) {} };
      const a = b.dataset.a;
      if (a === 'act') { const m = b.dataset.m, hasV = !!H.states[VALG]; P.act = { m: m, ts: Date.now() }; b.classList.add('busy'); const tx = b.querySelector('span'); if (tx) tx.textContent = 'Vent …';
        const sel = (o) => { P.valg = { v: o, ts: Date.now() }; call('input_select', 'select_option', { entity_id: VALG, option: o }); };
        if (m === 'stop') { if (hasV) sel('Stop'); call('switch', 'turn_off', { entity_id: SW }); }
        else if (m === 'start') { if (hasV) sel('Automatisk'); const sm = H.states[SM], ln = H.states['binary_sensor.elbil_lad_nu'];
          if (!hasV || !sm || sm.state === 'off' || (ln && ln.state === 'on')) call('switch', 'turn_on', { entity_id: SW }); }
        else if (m === 'now') { if (hasV) sel('Lad nu'); else call('input_boolean', 'turn_off', { entity_id: SM }); call('switch', 'turn_on', { entity_id: SW }); }
        return; }
      if (a === 'amp') { const v = Number(b.dataset.v); if (!Number.isFinite(v)) return; P.amp = { v: v, ts: Date.now() };
        el.querySelectorAll('.b-amp button').forEach((n) => { n.classList.toggle('on', n === b); n.setAttribute('aria-pressed', String(n === b)); }); b.classList.add('busy');
        call('number', 'set_value', { entity_id: AMP, value: v }); return; }
      if (a === 'smart') { const on = !b.classList.contains('on'); P.sm = { v: on, ts: Date.now() }; b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on));
        call('input_boolean', on ? 'turn_on' : 'turn_off', { entity_id: SM }); return; }
      if (a === 'kl') { const cur = String(H.states[KL]?.state || '07:00:00').split(':'); let base = Number(cur[0]) * 60 + Number(cur[1]); if (!Number.isFinite(base)) base = 420;
        if (P.kl && Date.now() - P.kl.ts < 10000) base = P.kl.v;
        const v = Math.max(240, Math.min(600, base + Number(b.dataset.v))); P.kl = { v: v, ts: Date.now() };
        const t = String(Math.floor(v / 60)).padStart(2, '0') + ':' + String(v % 60).padStart(2, '0');
        const out = el.querySelector('.pl-kv b'); if (out) out.textContent = t.replace(':', '.');
        el.querySelectorAll('.pl-kl button').forEach((n) => { n.disabled = Number(n.dataset.v) < 0 ? v <= 240 : v >= 600; });
        call('input_datetime', 'set_datetime', { entity_id: KL, time: t + ':00' }); return; }
      if (a === 'mapx') { el.querySelector('.b-mapw').classList.remove('open'); return; }
      if (a === 'loc') { const TRK = 'device_tracker.cc_geolocation', mw = el.querySelector('.b-mapw'), mc = el.querySelector('.b-mapc');
        const info = () => { const e2 = new Event('hass-more-info', { bubbles: true, composed: true }); e2.detail = { entityId: TRK }; el.dispatchEvent(e2); };
        const wide = el.clientWidth > 860;
        mw.classList.add('open');
        if (!el._map) {
          if (!window.loadCardHelpers) { mw.classList.remove('open'); info(); return; }
          const ar = wide ? Math.round(el.clientWidth - 4) + ':' + Math.max(300, Math.round(el.clientHeight - 74)) : '1:1';
          window.loadCardHelpers().then((hp) => { const mcard = hp.createCardElement({ type: 'map', entities: [{ entity: el._hass.vs.id(TRK), name: el._hass.vs.C.bil?.navn || 'Bilen' }], theme_mode: 'dark', default_zoom: 16, auto_fit: true, fit_zones: false, hours_to_show: 0, aspect_ratio: ar });
            mcard.hass = el._hass.vs.hass; mc.appendChild(mcard); el._map = mcard; }).catch(() => { mw.classList.remove('open'); info(); });
        }
        if (!wide) setTimeout(() => { try { mw.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {} }, 150);
        return; }
    }); }
  el._hass = hass; const bc = el.querySelector(':scope > .bil-c'); if (bc && el._html !== html) { bc.innerHTML = html; el._html = html; }
  if (!el.querySelector(':scope > .bil-car')) { const cp = document.createElement('div'); cp.className = 'bil-car'; const c0 = el.querySelector(':scope > .bil-c'); if (c0) c0.after(cp); else el.prepend(cp); }
  window.__bilEl = el; window.__carFn = carRender;
  window.__bilPaint = () => { const e = window.__bilEl, C1 = window.__bilCar; if (!e || !e._hass || !C1 || C1.tab !== 'bil' || !window.__carFn) return;
    const pane = e.querySelector(':scope > .bil-car'); if (!pane) return; let h;
    try { h = window.__carFn(e._hass); } catch (x) { h = '<p class="c-wait">Bilens data kunne ikke vises (' + esc(x && x.message) + ')</p>'; }
    if (pane._h !== h) { pane.innerHTML = h; pane._h = h; } };
  window.__bilTabApply = () => { const e = window.__bilEl, C1 = window.__bilCar; if (!e || !C1) return; e.classList.toggle('t-car', C1.tab === 'bil'); if (C1.tab === 'bil' && window.__bilPaint) window.__bilPaint(); };
  if (!window.__bilHashL) { window.__bilHashL = true;
    const rs = () => { const C1 = window.__bilCar; if (location.hash !== '#bil' && C1 && (C1.tab !== 'lad' || C1.big)) { C1.tab = 'lad'; C1.big = false; C1.leads = false; if (window.__bilTabApply) window.__bilTabApply(); if (window.__bilHeadApply) window.__bilHeadApply(); } };
    window.addEventListener('location-changed', rs); window.addEventListener('hashchange', rs); window.addEventListener('popstate', rs); }
  if (location.hash !== '#bil' && CAR.tab !== 'lad') { CAR.tab = 'lad'; CAR.big = false; }
  window.__bilTabApply();
  const mw = el.querySelector(':scope > .b-mapw');
  if (mw) { const mwT = mw.querySelector('.m-w'); if (mwT && mwT.textContent !== where) mwT.textContent = where;
    if (location.hash !== '#bil' && mw.classList.contains('open')) mw.classList.remove('open'); }
  if (el._map) el._map.hass = hass; }
return '';
};
const tegnBilHoved = (hass, card) => {
const MOB = false;
const S = (id) => hass.states[id];
const esc = (v) => String(v ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const p2 = (n) => String(n).padStart(2, '0');
const RB = 'button.bil_opdater_data';
const up = Date.parse(S('sensor.bil_seneste_opdatering')?.state || S('sensor.bil_koretoj_sidst_rapporteret')?.state);
let txt = '';
if (Number.isFinite(up)) { const d = new Date(up), n = new Date();
  txt = 'Opdateret ' + (MOB ? '' : 'fra bilen ') + (d.toDateString() === n.toDateString() ? '' : d.toLocaleDateString('da-DK', { day: 'numeric', month: 'short' }) + ' ') + 'kl. ' + p2(d.getHours()) + '.' + p2(d.getMinutes()); }
const stale = S('binary_sensor.bil_data_foraeldet')?.state === 'on';
const rb = S(RB);
const CT = window.__bilCar || (window.__bilCar = { tab: 'lad', kort: 'gps', leads: false, big: false });
const TABS = [['lad', 'Opladning', '<path d="M13 3 5 14h6l-1 7 8-11h-6z"></path>'], ['bil', 'Bilen', '<circle cx="12" cy="12" r="9"></circle><path d="M12 11v6M12 7.5v.5"></path>']];
const tabs = MOB ? '' : '<div class="bh-tabs" role="tablist" aria-label="Visning">' + TABS.map((x) => '<button type="button" role="tab" class="bh-tb' + (CT.tab === x[0] ? ' on' : '') + '" data-t="' + x[0] + '" aria-selected="' + (CT.tab === x[0]) + '"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + x[2] + '</svg>' + x[1] + '</button>').join('') + '</div>';
const html = '<span class="bh-t' + (stale ? ' st' : '') + '">' + esc(txt) + '</span>' + tabs
  + (rb && rb.state !== 'unavailable' ? '<button type="button" class="bh-r" aria-label="Opdater fra bilen"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a7d0ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.34-5.66"></path><path d="M20 4v5h-5"></path></svg><span>Opdater fra bilen</span></button>' : '');
const nm = card.querySelector('.bubble-name');
if (nm && nm.parentNode) { let el = nm.parentNode.querySelector(':scope > .bh');
  if (!el) { el = document.createElement('div'); el.className = 'bh'; nm.after(el);
    el.addEventListener('click', (ev) => { const pth = ev.composedPath(), tb = pth.find((x) => x.classList && x.classList.contains('bh-tb'));
      if (tb) { ev.stopPropagation(); const C2 = window.__bilCar; C2.tab = tb.dataset.t === 'bil' ? 'bil' : 'lad'; if (C2.tab !== 'bil') C2.big = false;
        if (window.__bilHeadApply) window.__bilHeadApply(); if (window.__bilTabApply) window.__bilTabApply(); return; }
      const b = pth.find((x) => x.classList && x.classList.contains('bh-r')); if (!b) return; ev.stopPropagation();
      try { el._hass.callService('button', 'press', { entity_id: RB }); } catch (e) {} b.classList.add('busy'); setTimeout(() => b.classList.remove('busy'), 5000); }); }
  el._hass = hass; if (el._html !== html) { el.innerHTML = html; el._html = html; }
  window.__bilHeadApply = () => { const t = (window.__bilCar || {}).tab || 'lad'; el.querySelectorAll('.bh-tb').forEach((n) => { const on = n.dataset.t === t; n.classList.toggle('on', on); n.setAttribute('aria-selected', String(on)); }); el._html = ''; }; }
return '';
};

/* ---------- Airfryeren ---------- */
const AIRFRYER_STIL = `
.bubble-content-container, .bubble-background { display: none !important; }
ha-card, .bubble-container, .bubble-button-card-container { height: auto !important; min-height: 0 !important; background: transparent !important; border: none !important; box-shadow: none !important; overflow: visible !important; }
.bubble-button-card-container > *:not(.af) { pointer-events: none !important; }
.af { position: relative; z-index: 2; pointer-events: auto !important; container-type: inline-size; color: #f6f9ff; font-variant-numeric: tabular-nums; -webkit-tap-highlight-color: transparent; --g: #86e0b4; --y: #f7c77d; --o: #ff9d5c; --b: #a9cdfb; --sub: #c4d1e6; }
.af * { box-sizing: border-box; }
.af-g { display: grid; grid-template-columns: minmax(0, 390fr) minmax(0, 700fr) minmax(0, 390fr); gap: 18px; align-items: stretch; }
.ak { --c: var(--sub); display: flex; flex-direction: column; gap: 16px; min-width: 0; padding: 24px 26px; border-radius: 26px; background: #1c2940; border: 1px solid rgba(169, 205, 251, 0.12); transition: background-color 0.8s, border-color 0.8s; }
.ak-h { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 36px; }
.ak-h b { font-size: 25px; font-weight: 600; }
.ak-c { display: inline-flex; align-items: center; gap: 9px; height: 36px; padding: 0 16px; border-radius: 18px; background: rgba(255, 255, 255, 0.07); color: var(--c); font-size: 17px; font-weight: 500; white-space: nowrap; }
.ak-c::before { content: ""; width: 9px; height: 9px; border-radius: 50%; background: currentColor; }
.ak-t { margin-top: auto; font-size: 96px; font-weight: 300; line-height: 1; letter-spacing: -0.03em; white-space: nowrap; }
.ak-u { font-size: 20px; color: var(--sub); margin-top: -8px; min-height: 24px; }
.ak-b { position: relative; height: 12px; border-radius: 6px; background: #33425c; overflow: hidden; }
.ak-b i { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 6px; background: linear-gradient(90deg, var(--y), var(--o)); transition: width 1s linear; overflow: hidden; }
.ak-b i::after { content: ""; position: absolute; inset: 0; width: 45%; background: linear-gradient(90deg, rgba(255, 255, 255, 0), rgba(255, 255, 255, 0.55), rgba(255, 255, 255, 0)); transform: translateX(-120%); }
.ak-m { font-size: 24px; font-weight: 600; color: var(--c); min-height: 29px; }
.ak-f { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; margin-top: auto; }
.ak-f div { background: #26344e; border-radius: 16px; padding: 12px 16px; display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.ak-f span { font-size: 17px; color: var(--sub); } .ak-f b { font-size: 24px; font-weight: 600; white-space: nowrap; }
.af button { font: inherit; border: 0; margin: 0; cursor: pointer; }
.af .ak-s { height: 60px; border-radius: 18px; background: #6d3a45; color: #ffe6df; font-size: 20px; font-weight: 600; display: flex; align-items: center; justify-content: center; gap: 12px; transition: background-color 0.2s, transform 0.16s; }
.ak-s:active { transform: scale(0.97); } .ak-s:focus-visible { outline: 3px solid #accff5; outline-offset: 2px; }
.af .ak-s.sure { background: #c0505c; } .ak-s.busy { opacity: 0.55; pointer-events: none; } .af .ak-s[hidden], .ak-b[hidden], .ak-f[hidden] { display: none; }
.ak.cook { --c: var(--y); background: #2c2a33; border-color: rgba(247, 199, 125, 0.28); } .ak.cook .ak-c::before, .ak.heat .ak-c::before { animation: af-puls 1.1s ease-in-out infinite alternate; } .ak.cook .ak-b i::after { animation: af-skin 2.4s ease-in-out infinite; }
.ak.heat, .ak.ready, .ak.warm, .ak.plan, .ak.pause, .ak.out { --c: var(--y); }
.ak.done { --c: var(--g); background: #1f3a38; border-color: rgba(134, 224, 180, 0.34); } .ak.done .ak-b i { background: var(--g); } .ak.done .ak-t { font-size: 72px; font-weight: 400; color: var(--g); }
.ak.off { opacity: 0.8; } .ak.off .ak-t, .ak.heat .ak-t.tx, .ak.out .ak-t.tx, .ak.plan .ak-t, .ak.ready .ak-t, .ak.warm .ak-t { font-size: 40px; font-weight: 400; letter-spacing: -0.01em; } .ak.off .ak-t { color: var(--sub); margin-bottom: auto; }
.am { position: relative; border-radius: 26px; background: radial-gradient(ellipse at 50% 38%, #24344f, #141f33 72%); border: 1px solid rgba(169, 205, 251, 0.1); overflow: hidden; display: grid; place-items: center; padding: 14px 18px 10px; }
.am svg { display: block; width: 100%; height: auto; overflow: visible; }
.am .d { font-family: Roboto, "Segoe UI", sans-serif; text-anchor: middle; fill: #33435f; transition: fill 0.5s; }
.am .d1 { font-size: 50px; font-weight: 300; } .am .d2 { font-size: 21px; font-weight: 500; }
.am .cook .d, .am .heat .d, .am .pause .d, .am .out .d, .am .ready .d, .am .warm .d, .am .plan .d { fill: #ffd9a0; } .am .done .d { fill: #86e0b4; }
.am .glo, .am .coil, .am .luft, .am .mad, .am .damp, .am .ok { opacity: 0; transition: opacity 1s; }
.am .coil { stroke: #ff6d2e; fill: none; stroke-width: 6; stroke-linecap: round; }
.am .koldt { stroke: #2b3850; fill: none; stroke-width: 6; stroke-linecap: round; }
.am .cook .coil, .am .heat .coil { opacity: 1; animation: af-gloed 1.6s ease-in-out infinite alternate; } .am .cook .glo, .am .heat .glo { opacity: 0.85; animation: af-gloed 2.3s ease-in-out infinite alternate; }
.am .warm .glo, .am .ready .glo, .am .done .glo { opacity: 0.35; } .am .pause .glo, .am .out .glo { opacity: 0.2; }
.am .cook .luft { opacity: 1; } .am .luft path { fill: none; stroke: #ffd2a0; stroke-width: 4; stroke-linecap: round; stroke-dasharray: 16 40; opacity: 0.55; } .am .cook .luft path { animation: af-luft 1.1s linear infinite; }
.am .cook .luft path:nth-child(2n) { animation-duration: 1.45s; animation-delay: -0.6s; }
.am .cook .mad, .am .done .mad, .am .pause .mad, .am .out .mad, .am .warm .mad { opacity: 1; }
.am .kv[data-k="1"] { --mad: var(--mad1); } .am .kv[data-k="2"] { --mad: var(--mad2); }
.am .mado .sk { fill: rgba(20, 8, 0, 0.5); stroke: none; } .am .mado .gl { fill: rgba(255, 255, 255, 0.28); stroke: none; }
.am :is(.mad, .mado) :is(rect, ellipse):not(.sk, .gl) { fill: var(--mad, #f3d98a); stroke: rgba(70, 35, 8, 0.38); stroke-width: 1.5; transition: fill 2s linear; }
.am .cook .mad g { animation: af-hop 0.42s ease-in-out infinite alternate; } .am .cook .mad g:nth-child(2) { animation-duration: 0.55s; } .am .cook .mad g:nth-child(3) { animation-duration: 0.36s; animation-delay: -0.2s; }
.am .cook .damp, .am .warm .damp { opacity: 0.45; } .am .done .damp, .am .out .damp { opacity: 0.9; }
.am .damp path { fill: none; stroke: #e6eefb; stroke-width: 5; stroke-linecap: round; opacity: 0; animation: af-damp 3s ease-in infinite; animation-play-state: paused; } .am .cook .damp path, .am .done .damp path, .am .out .damp path, .am .warm .damp path { animation-play-state: running; } .am .damp path:nth-child(2) { animation-delay: -1s; } .am .damp path:nth-child(3) { animation-delay: -2s; }
.am .blad { transform-box: fill-box; transform-origin: center; animation: af-spin 0.7s linear infinite; animation-play-state: paused; } .am .cook .blad { animation-play-state: running; } .am .heat .blad { animation-play-state: running; animation-duration: 1.4s; } .am .vifte { opacity: 0.35; transition: opacity 0.8s; } .am .cook .vifte, .am .heat .vifte { opacity: 0.9; }
.am .ring { fill: none; stroke: #2b3a56; stroke-width: 7; } .am .prog { fill: none; stroke: #f7a35c; stroke-width: 7; stroke-linecap: round; opacity: 0; transition: stroke-dasharray 1s linear, opacity 0.5s, stroke 0.6s; }
.am .cook .prog, .am .pause .prog, .am .out .prog { opacity: 1; } .am .done .prog { opacity: 1; stroke: #86e0b4; animation: af-puls2 1.1s ease-in-out infinite alternate; }
.am .done .ok { opacity: 1; } .am .ok g { transform-box: fill-box; transform-origin: center; } .am .done .ok g { animation: af-pop 0.6s cubic-bezier(0.2, 1.6, 0.4, 1) backwards; }
.am .hele, .am .skuf, .am .bakke { transform-origin: 0 0; transition: transform 1.25s cubic-bezier(0.32, 1.12, 0.44, 1); }
.am .hele, .am .skuf { transform: translate(0px, 0px) scale(1); } .am .bakke { transform: translate(38px, -180px) scale(0.9); }
.am.ude .hele { transform: translate(98.8px, -16px) scale(0.74); } .am.ude .skuf { transform: translate(-41px, 181.4px) scale(1.108); } .am.ude .bakke { transform: translate(0px, 0px) scale(1); }
.am .sky2, .am .lys { opacity: 0; transition: opacity 0.9s; } .am.ude .sky2 { opacity: 0.4; } .am.ude .lys { opacity: 0.8; animation: af-lys 2.2s ease-in-out infinite alternate; }
.am .lys path { fill: none; stroke: #ffc48a; stroke-width: 6; stroke-linecap: round; }
.am .skuf .rist, .am .skuf .koldt { transition: opacity 0.4s; } .am.ude .skuf :is(.rist, .koldt, .coil, .vifte, .mad, .damp, .luft, .glo, .ok) { opacity: 0; animation: none; }
.am .mado, .am .dampo { opacity: 0; transition: opacity 0.5s; } .am .hm .mado { opacity: 1; } .am.ude .hm .dampo { opacity: 1; transition-delay: 0.5s; }
.am .dampo path { fill: none; stroke: #eef3fc; stroke-width: 11; stroke-linecap: round; opacity: 0; } .am.ude .hm .dampo path { animation: af-dampo 3.4s ease-out infinite; } .am.ude .hm .dampo path:nth-child(2) { animation-delay: -1.2s; } .am.ude .hm .dampo path:nth-child(3) { animation-delay: -2.3s; }
.am .kontakt { stroke: #6b5a3c; transition: stroke 0.8s; } .am.igang .kontakt { stroke: #f7c77d; animation: af-puls2 1.4s ease-in-out infinite alternate; }
.am .luftud { opacity: 0; transition: opacity 1s; } .am.igang .luftud { opacity: 1; } .am .luftud path { fill: none; stroke: #ffd2a0; stroke-width: 5; stroke-linecap: round; opacity: 0; animation: af-damp 2.6s ease-in infinite; } .am .luftud path:nth-child(2) { animation-delay: -0.9s; } .am .luftud path:nth-child(3) { animation-delay: -1.7s; }
.af-foot { margin-top: 14px; text-align: center; font-size: 18px; color: var(--sub); } .af-foot[hidden] { display: none; }
@keyframes af-puls { from { transform: scale(0.75); opacity: 0.6; } to { transform: scale(1.2); opacity: 1; } }
@keyframes af-puls2 { from { stroke-opacity: 0.45; } to { stroke-opacity: 1; } }
@keyframes af-skin { from { transform: translateX(-120%); } to { transform: translateX(330%); } }
@keyframes af-gloed { from { opacity: 0.55; } to { opacity: 1; } }
@keyframes af-luft { to { stroke-dashoffset: -56; } }
@keyframes af-hop { from { transform: translateY(0) rotate(0); } to { transform: translateY(-3px) rotate(0.6deg); } }
@keyframes af-damp { 0% { transform: translateY(14px); opacity: 0; } 35% { opacity: 0.7; } 100% { transform: translateY(-34px); opacity: 0; } }
@keyframes af-lys { from { opacity: 0.55; } to { opacity: 0.95; } }
@keyframes af-dampo { 0% { transform: translateY(46px); opacity: 0; } 30% { opacity: 0.42; } 100% { transform: translateY(-60px); opacity: 0; } }
@keyframes af-spin { to { transform: rotate(360deg); } }
@keyframes af-pop { from { transform: scale(0); } }
@container (max-width: 900px) { .af-g { grid-template-columns: minmax(0, 1fr); } .am { order: -1; } }
@media (prefers-reduced-motion: reduce) { .af * { animation: none !important; transition: none !important; } }
`;
const tegnAirfryer = (hass, card) => {
const P = 'airfryer_';
const root = card.querySelector('.bubble-button-card-container');
if (!root) return '';
let el = root.querySelector(':scope > .af');
if (!el || !el._ny) {
  if (el) { clearInterval(el._iv); el.remove(); }
  el = document.createElement('div'); el.className = 'af'; el._ny = 1; root.appendChild(el);
  let sd = 11; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  /* Maden tegnes som pomfritter i kurv 1 og runde stykker i kurv 2; farven bliver mørkere, jo længere maden har fået */
  const fritter = (cx) => { const g = [[], [], []]; for (let i = 0; i < 26; i++) { const r = i < 11 ? 0 : i < 20 ? 1 : 2, n = [11, 9, 6][r], k = i - [0, 11, 20][r], x = cx + (k - (n - 1) / 2) * (r === 2 ? 21 : 20) + (rnd() - 0.5) * 9, y = 341 - r * 16 - rnd() * 5, a = (rnd() - 0.5) * (r ? 90 : 34); g[i % 3].push('<rect x="' + (x - 27).toFixed(1) + '" y="' + (y - 6).toFixed(1) + '" width="54" height="11" rx="4" transform="rotate(' + a.toFixed(0) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"></rect>'); } return g; };
  const runde = (cx) => { const g = [[], [], []]; for (let i = 0; i < 17; i++) { const r = i < 8 ? 0 : i < 14 ? 1 : 2, n = [8, 6, 3][r], k = i - [0, 8, 14][r], x = cx + (k - (n - 1) / 2) * 28 + (rnd() - 0.5) * 6, y = 336 - r * 21 - rnd() * 4; g[i % 3].push('<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="' + (17 + rnd() * 4).toFixed(1) + '" ry="' + (12.5 + rnd() * 3).toFixed(1) + '" transform="rotate(' + ((rnd() - 0.5) * 50).toFixed(0) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"></ellipse>'); } return g; };
  const boelge = (x, y, n) => { let d = 'M' + x + ' ' + y; for (let i = 0; i < n; i++) d += 'q11 ' + (i % 2 ? 13 : -13) + ' 22 0'; return d; };
  const rum = (n, x) => { const cx = x + 142;
    return '<g class="kv" data-k="' + n + '"><rect x="' + x + '" y="190" width="284" height="200" rx="26" fill="#080c14"></rect><g clip-path="url(#afc' + n + ')"><rect class="glo" x="' + x + '" y="190" width="284" height="200" fill="url(#afg)"></rect>'
      + '<g class="vifte" transform="translate(' + cx + ' 238)"><circle r="30" fill="none" stroke="#3a4a68" stroke-width="3"></circle><g class="blad"><circle r="26" fill="transparent"></circle><path d="M0 -4C-14 -10 -12 -25 0 -25S10 -12 0 -4zM4 0C10 -14 25 -12 25 0S12 10 4 0zM0 4C14 10 12 25 0 25S-10 12 0 4zM-4 0C-10 14 -25 12 -25 0S-12 -10 -4 0z" fill="#7487a8"></path></g><circle r="5" fill="#a9b9d4"></circle></g>'
      + '<path class="koldt" d="' + boelge(x + 32, 206, 10) + '"></path><path class="koldt" d="' + boelge(x + 32, 374, 10) + '"></path><path class="coil" d="' + boelge(x + 32, 206, 10) + '"></path><path class="coil" d="' + boelge(x + 32, 374, 10) + '"></path>'
      + '<g class="luft">' + [30, 78, 206, 254].map((q) => '<path d="M' + (x + q) + ' 218q-10 18 0 36t0 36t0 36t0 30"></path>').join('') + '</g>'
      + '<rect class="rist" x="' + (x + 20) + '" y="352" width="244" height="6" rx="3" fill="#56647d"></rect>'
      + '<g class="mad">' + (n === 1 ? fritter(cx) : runde(cx)).map((g) => '<g>' + g.join('') + '</g>').join('') + '</g>'
      + '<g class="damp">' + [-46, 4, 50].map((q) => '<path d="M' + (cx + q) + ' 296q-9 -11 0 -22t0 -22"></path>').join('') + '</g>'
      + '<path d="M' + (x + 26) + ' 190h62l-86 200h-30z" fill="#fff" opacity=".035"></path></g>'
      + '<rect class="ring" x="' + x + '" y="190" width="284" height="200" rx="26"></rect><rect class="prog" x="' + x + '" y="190" width="284" height="200" rx="26" pathLength="100" stroke-dasharray="0 200"></rect>'
      + '<g class="ok" transform="translate(' + cx + ' 268)"><g><circle r="34" fill="#86e0b4"></circle><path d="M-14 1l10 10 19 -21" fill="none" stroke="#12352b" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"></path></g></g></g>'; };
  /* Skuffen set lidt ovenfra: venstre kurv regnes ud, højre er spejlet. t er dybden, 0 = bagest, 1 = ved fronten */
  const bakke = (n) => { const m = (x) => (n === 1 ? x : 760 - x), vx = (t) => 109 - 45 * t, yy = (t) => 224 + 140 * t, p = (l) => l.map((q) => m(q[0]).toFixed(1) + ',' + q[1].toFixed(1)).join(' ');
    let hul = '', mad = ''; for (let i = 0; i < 5; i++) { const t = 0.3 + i * 0.16, a = vx(t) + 28, w = 352 - a; for (let j = 0; j < 9; j++) hul += '<ellipse cx="' + m(a + w * (j + 0.5) / 9).toFixed(1) + '" cy="' + yy(t).toFixed(1) + '" rx="' + (7 + 3 * t).toFixed(1) + '" ry="' + (2.6 + 1.6 * t).toFixed(1) + '"></ellipse>'; }
    const antal = n === 1 ? 40 : 15, dele = []; for (let i = 0; i < antal; i++) { const t = n === 1 ? 0.24 + 0.6 * rnd() : 0.3 + 0.25 * Math.floor(i / 5) + 0.05 * rnd(), a = vx(t) + 52, b = 332, x = n === 1 ? a + (b - a) * rnd() : a + (b - a) * ((i % 5) + 0.5 * (Math.floor(i / 5) % 2) + 0.1 + 0.3 * rnd()) / 4.6; dele.push([t, m(x), yy(t) - (n === 1 ? 7 * rnd() : 0), rnd(), rnd()]); }
    dele.sort((q, z) => q[2] - z[2]).forEach((d) => { const z = 0.82 + 0.36 * d[0], fig = (dx, dy, k) => n === 1 ? '<rect ' + k + 'x="' + (d[1] - 28 * z + dx).toFixed(1) + '" y="' + (d[2] - 6 * z + dy).toFixed(1) + '" width="' + (56 * z).toFixed(1) + '" height="' + (12 * z).toFixed(1) + '" rx="4" transform="rotate(' + ((d[3] - 0.5) * 120).toFixed(0) + ' ' + (d[1] + dx).toFixed(1) + ' ' + (d[2] + dy).toFixed(1) + ')"></rect>' : '<ellipse ' + k + 'cx="' + (d[1] + dx).toFixed(1) + '" cy="' + (d[2] + dy).toFixed(1) + '" rx="' + ((25 + 4 * d[3]) * z).toFixed(1) + '" ry="' + ((16 + 3 * d[4]) * z).toFixed(1) + '"></ellipse>'; mad += fig(2, 5, 'class="sk" ') + fig(0, 0, '') + (n === 1 ? '' : '<ellipse class="gl" cx="' + (d[1] - 6).toFixed(1) + '" cy="' + (d[2] - 6).toFixed(1) + '" rx="10" ry="4"></ellipse>'); });
    return '<g class="kv" data-k="' + n + '"><polygon points="' + p([[109, 224], [368, 224], [368, 364], [64, 364]]) + '" fill="#0a0e16" stroke="#0a0e16" stroke-width="10" stroke-linejoin="round"></polygon><polygon points="' + p([[109, 224], [368, 224], [356, 252], [126, 252]]) + '" fill="#2b3444"></polygon><polygon points="' + p([[109, 224], [126, 252], [92, 372], [62, 372]]) + '" fill="#1d2532"></polygon><polygon points="' + p([[368, 224], [356, 252], [354, 372], [368, 372]]) + '" fill="#151b26"></polygon><polygon points="' + p([[126, 252], [356, 252], [354, 372], [92, 372]]) + '" fill="#343f52"></polygon><g fill="#0d121b">' + hul + '</g><g class="mado">' + mad + '</g></g>'; };
  const dampo = (n) => '<g class="kv" data-k="' + n + '"><g class="dampo">' + [140, 215, 290].map((x) => { const q = n === 1 ? x : 760 - x; return '<path d="M' + q + ' 300q-20 -24 0 -48t0 -48t0 -48"></path>'; }).join('') + '</g></g>';
  const vis = (n, cx) => '<g class="kv" data-k="' + n + '"><text class="d d1" x="' + cx + '" y="117">––</text><text class="d d2" x="' + cx + '" y="146"></text></g>';
  const tavle = (n) => '<section class="ak off" data-p="' + n + '" aria-label="Kurv ' + n + '"><div class="ak-h"><b>Kurv ' + n + '</b><span class="ak-c"></span></div><div class="ak-t"></div><div class="ak-u"></div><div class="ak-b" hidden><i></i></div><div class="ak-m"></div><div class="ak-f" hidden></div>'
    + '<button type="button" class="ak-s" data-a="stop" data-n="' + n + '" hidden><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6h12v12H6z" fill="currentColor"></path></svg><span>Stop kurv ' + n + '</span></button></section>';
  el.innerHTML = '<div class="af-g">' + tavle(1) + '<div class="am"><svg viewBox="0 0 760 540" role="img" aria-label="Airfryer med to kurve"><defs>'
    + '<linearGradient id="afk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4252"></stop><stop offset=".12" stop-color="#242a36"></stop><stop offset="1" stop-color="#11151d"></stop></linearGradient>'
    + '<linearGradient id="afs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d3442"></stop><stop offset="1" stop-color="#171c26"></stop></linearGradient>'
    + '<linearGradient id="afh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ecd3a4"></stop><stop offset="1" stop-color="#9c7a45"></stop></linearGradient>'
    + '<linearGradient id="afg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7a2e" stop-opacity=".75"></stop><stop offset=".45" stop-color="#c2410c" stop-opacity=".22"></stop><stop offset=".7" stop-color="#c2410c" stop-opacity=".25"></stop><stop offset="1" stop-color="#ff7a2e" stop-opacity=".8"></stop></linearGradient>'
    + '<linearGradient id="afl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb066"></stop><stop offset="1" stop-color="#ff8a3c" stop-opacity="0"></stop></linearGradient><linearGradient id="afb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4456"></stop><stop offset="1" stop-color="#59657c"></stop></linearGradient><clipPath id="afo"><rect x="-60" y="208" width="880" height="600"></rect></clipPath><clipPath id="afc1"><rect x="86" y="190" width="284" height="200" rx="26"></rect></clipPath><clipPath id="afc2"><rect x="390" y="190" width="284" height="200" rx="26"></rect></clipPath></defs>'
    + '<g class="hele"><ellipse class="sky" cx="380" cy="500" rx="336" ry="20" fill="#000" opacity=".38"></ellipse><ellipse class="sky2" cx="380" cy="716" rx="352" ry="20" fill="#000"></ellipse><g class="luftud"><path d="M330 32q-10 -9 0 -18t0 -18"></path><path d="M380 32q-10 -9 0 -18t0 -18"></path><path d="M430 32q-10 -9 0 -18t0 -18"></path></g>'
    + '<rect x="96" y="470" width="70" height="26" rx="9" fill="#0c0f16"></rect><rect x="594" y="470" width="70" height="26" rx="9" fill="#0c0f16"></rect>'
    + '<rect x="40" y="36" width="680" height="448" rx="50" fill="url(#afk)" stroke="#46526a" stroke-width="2"></rect><path d="M92 41h576" stroke="#8494b3" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"></path>'
    + '<rect x="76" y="62" width="608" height="100" rx="26" fill="#070b13" stroke="#202c43" stroke-width="2"></rect>' + vis(1, 228) + vis(2, 532)
    + '<circle class="kontakt" cx="380" cy="112" r="27" fill="#0d1320" stroke-width="4"></circle><path d="M380 100v12M371.500 104.500a12 12 0 1 0 17 0" fill="none" stroke="#d9c094" stroke-width="3" stroke-linecap="round"></path>'
    + '<rect x="58" y="172" width="644" height="292" rx="36" fill="#05070c"></rect>'
    + '<g class="lys"><rect x="62" y="176" width="636" height="120" rx="32" fill="url(#afl)"></rect><path d="' + boelge(106, 194, 11) + '"></path><path d="' + boelge(412, 194, 11) + '"></path></g>'
    + '<g clip-path="url(#afo)"><g class="bakke"><path d="M96 210H664L718 396H42z" fill="url(#afb)" stroke="#7c8aa5" stroke-width="3" stroke-linejoin="round"></path>' + bakke(1) + bakke(2) + '</g></g>'
    + '<g class="skuf"><rect x="58" y="172" width="644" height="292" rx="36" fill="url(#afs)" stroke="#3c475c" stroke-width="2"></rect>' + rum(1, 86) + rum(2, 390)
    + '<rect x="282" y="414" width="196" height="26" rx="13" fill="url(#afh)"></rect><rect x="296" y="419" width="168" height="5" rx="2.500" fill="#fff" opacity=".35"></rect></g>' + dampo(1) + dampo(2) + '</g></svg></div>' + tavle(2) + '</div><div class="af-foot" hidden>Kurvene er synkroniseret, så de bliver færdige samtidig</div>';
  el.addEventListener('click', (ev) => { const b = ev.composedPath().find((n) => n.dataset && n.dataset.a === 'stop'); if (!b) return; ev.stopPropagation();
    const n = b.dataset.n, C = el._sure || (el._sure = {}), t = b.querySelector('span');
    if (!C[n] || Date.now() - C[n] > 4000) { C[n] = Date.now(); b.classList.add('sure'); t.textContent = 'Tryk igen for at stoppe';
      setTimeout(() => { if (C[n] && Date.now() - C[n] >= 4000) { C[n] = 0; b.classList.remove('sure'); t.textContent = 'Stop kurv ' + n; } }, 4100); return; }
    C[n] = 0; b.classList.add('busy'); setTimeout(() => { b.classList.remove('busy', 'sure'); t.textContent = 'Stop kurv ' + n; }, 8000);
    Promise.resolve(el._hass.callService('button', 'press', { entity_id: 'button.' + P + 'basket_' + n + '_stop_cooking' })).catch(() => { t.textContent = 'Kunne ikke stoppes'; }); });

  const S = (id) => el._hass.states[id];
  const num = (id) => { const s = S(id), v = s ? Number(s.state) : NaN; return s && String(s.state).trim() !== '' && Number.isFinite(v) ? v : null; };
  const p2 = (n) => String(n).padStart(2, '0');
  const hm = (t) => { const d = new Date(t); return p2(d.getHours()) + '.' + p2(d.getMinutes()); };
  const ur = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return s >= 3600 ? Math.floor(s / 3600) + ':' + p2(Math.floor(s % 3600 / 60)) + ':' + p2(s % 60) : Math.floor(s / 60) + ':' + p2(s % 60); };
  const ART = { cooking: 'cook', heating: 'heat', preheatend: 'ready', ready: 'ready', preheatstop: 'pause', cookingstop: 'pause', pullout: 'out', cookingend: 'done', hold: 'warm', appointing: 'plan' };
  const NAVN = { cook: 'Laver mad', heat: 'Varmer op', ready: 'Klar', pause: 'På pause', out: 'Skuffen er ude', done: 'Færdig', warm: 'Holder varm', plan: 'Udskudt start', off: 'Ikke i brug' };
  const txt = (n, v) => { if (n && n._v !== v) { n._v = v; n.textContent = v; } };
  const html = (n, v) => { if (n && n._v !== v) { n._v = v; n.innerHTML = v; } };
  const blend = (f) => { const a = [246, 222, 150], b = [226, 158, 66], c = [164, 92, 34], m = f < 0.6 ? [a, b, f / 0.6] : [b, c, (f - 0.6) / 0.4]; return 'rgb(' + m[0].map((v, i) => Math.round(v + (m[1][i] - v) * m[2])).join(',') + ')'; };
  /* Maskinen sletter sluttiden, når skuffen er ude eller den er på pause, så resttid og bruning huskes fra sidste aflæsning (samme hukommelse som forsiden) */
  const afHusk = (n, k, rem, tot, nu) => { const A = window.__afM || (window.__afM = { 1: {}, 2: {} }), m = A[n];
    if (['unavailable', 'unknown'].includes(k)) return m;
    if (k === 'cooking' && rem !== null) A[n] = { r: rem, t: tot, m: 1, f: tot ? Math.min(1, Math.max(0, 1 - rem / tot)) : 0 };
    else if (k === 'cookingend') { if (!m.d) A[n] = { r: 0, t: tot, m: 1, f: 1, d: nu }; }
    else if (k === 'pullout') m.o = 1;
    else if (['standby', ''].includes(k)) { if (!(m.d && !m.o && nu - m.d < 900000)) A[n] = {}; }
    else if (!['cooking', 'cookingstop', 'preheatstop', 'hold'].includes(k)) A[n] = {};
    return A[n]; };
  el._run = () => { const nu = Date.now(), alle = [];
    /* Er skuffen ude, uden at nogen af kurvene er i brug, står det på begge */
    const fri = [1, 2].every((n) => { const q = 'sensor.' + P + 'basket_' + n + '_'; return String(S(q + 'cooking_status')?.state) === 'pull_out' && !num(q + 'cooking_set_temperature') && !(Date.parse(S(q + 'cooking_end')?.state) > nu); });
    for (const n of [1, 2]) {
      const pre = 'sensor.' + P + 'basket_' + n + '_', raa = String(S(pre + 'cooking_status')?.state || '').toLowerCase().replace(/[^a-z]/g, '');
      const end = Date.parse(S(pre + 'cooking_end')?.state), tot = (num(pre + 'cooking_set_time') || 0) * 1000, sat = num(pre + 'cooking_set_temperature'), temp = num(pre + 'current_temperature');
      const k = ART[raa] || 'off'; alle.push(k);
      const ti = Number.isFinite(end), H = afHusk(n, raa, k === 'cook' && ti ? Math.max(0, end - nu) : null, tot, nu), hvil = (k === 'pause' || k === 'out') && H.r > 0, live = (k === 'cook' && ti) || hvil, rem = !live ? 0 : hvil ? H.r : Math.max(0, end - nu);
      const fk = ti ? end : Date.parse(S(pre + 'cooking_status')?.last_changed);
      /* Skuffen er fælles, så den anden kurv melder også "ude", selv om den ikke er i brug */
      const tom = k === 'out' && !live && !sat, vk = tom ? 'off' : k, f = k === 'done' ? 1 : k === 'cook' && live && tot ? Math.min(1, Math.max(0, 1 - rem / tot)) : hvil ? H.f : 0;
      /* Kommer skuffen ud lige efter tilberedning, ligger maden der stadig */
      const mad = k === 'out' && (!tom || H.m), fb = k === 'out' && H.m ? H.f : f;
      const p = el.querySelector('[data-p="' + n + '"]'); if (p._c !== vk) { p._c = vk; p.className = 'ak ' + vk; }
      txt(p.querySelector('.ak-c'), NAVN[tom && fri ? 'out' : vk]);
      const t = p.querySelector('.ak-t'), stor = live ? (rem > 0 ? ur(rem) : 'Straks') : vk === 'done' ? 'Færdig' : vk === 'heat' ? (temp !== null ? Math.round(temp) + '°' : 'Varmer op') : vk === 'out' ? 'Skuffen er ude' : vk === 'off' ? NAVN[tom && fri ? 'out' : 'off'] : vk === 'ready' ? 'Klar til maden' : NAVN[vk];
      txt(t, stor); t.classList.toggle('tx', /[a-z]/i.test(stor) && vk !== 'done');
      txt(p.querySelector('.ak-u'), live ? (vk === 'cook' ? 'tilbage' : 'tilbage, når den går i gang igen') : vk === 'done' ? (Number.isFinite(fk) ? 'kl. ' + hm(fk) : '') : vk === 'heat' && sat ? 'til ' + Math.round(sat) + '°' : '');
      const bar = p.querySelector('.ak-b'); bar.hidden = !(live || vk === 'done'); bar.firstElementChild.style.width = (f * 100).toFixed(1) + '%';
      txt(p.querySelector('.ak-m'), vk === 'done' ? 'Tag maden ud' : vk === 'cook' && ti ? 'Færdig kl. ' + hm(end) : '');
      const fa = p.querySelector('.ak-f'), bo = [[sat !== null, 'Indstillet', Math.round(sat) + '°'], [tot > 0, 'Tid i alt', Math.round(tot / 60000) + ' min'], [temp !== null, 'Temperatur nu', Math.round(temp) + '°']].filter((x) => x[0] && vk !== 'off'); fa.hidden = !bo.length; html(fa, bo.map((x) => '<div><span>' + x[1] + '</span><b>' + x[2] + '</b></div>').join(''));
      p.querySelector('.ak-s').hidden = ['off', 'done'].includes(vk) || !S('button.' + P + 'basket_' + n + '_stop_cooking');
      el.querySelectorAll('.kv[data-k="' + n + '"]').forEach((g) => { const c = 'kv ' + vk + (mad ? ' hm' : ''); if (g._c !== c) { g._c = c; g.setAttribute('class', c); } });
      txt(el.querySelector('.kv[data-k="' + n + '"] .d1'), live ? ur(rem) : vk === 'done' ? '0:00' : vk === 'heat' && temp !== null ? Math.round(temp) + '°' : '––'); txt(el.querySelector('.kv[data-k="' + n + '"] .d2'), sat !== null && vk !== 'off' ? Math.round(sat) + '°' : '');
      const pr = el.querySelector('.prog[x="' + (n === 1 ? 86 : 390) + '"]'), ds = (f * 100).toFixed(1) + ' 200'; if (pr._d !== ds) { pr._d = ds; pr.setAttribute('stroke-dasharray', ds); }
      const md = el.querySelector('.am'), fv = blend(fb); if (el._v[n] !== fv) { el._v[n] = fv; md.style.setProperty('--mad' + n, fv); }
    }
    const am = el.querySelector('.am'), ac = 'am' + (alle.includes('out') && nu >= el._aab ? ' ude' : '') + (alle.some((k) => k === 'cook' || k === 'heat') ? ' igang' : ''); if (am._c !== ac) { am._c = ac; am.className = ac; }
    el.querySelector('.af-foot').hidden = S('binary_sensor.' + P + 'sync_baskets')?.state !== 'on';
  };
  el._v = {}; el._aab = Date.now() + 700; setTimeout(() => { if (el._hass) el._run(); }, 750);
  /* Åbnes pop-uppen, mens skuffen er ude, kører skuffen ud igen, så man ser det */
  let set = true; el._io = new IntersectionObserver((l) => { const v = l[l.length - 1].isIntersecting; if (v && !set && el._hass) { el._aab = Date.now() + 700; el._run(); setTimeout(() => el._run(), 750); } set = v; });
  /* Pop-uppen tegnes forfra, hver gang den åbnes, så uret stoppes, når den gamle udgave er væk */
  el._start = () => { if (el._iv) return; let vaek = 0; el._io.observe(el); el._iv = setInterval(() => { if (el.isConnected) { vaek = 0; if (el._hass) el._run(); } else if (++vaek > 5) { clearInterval(el._iv); el._iv = 0; el._io.disconnect(); } }, 1000); };
}
el._start();
el._hass = hass;
el._run();
return '';
};

/* ---------- Vaskemaskine, tørretumbler, opvasker og ovne ---------- */
const MASKINE_STIL = `
.bubble-content-container, .bubble-background { display: none !important; }
ha-card, .bubble-container, .bubble-button-card-container { height: auto !important; min-height: 0 !important; background: transparent !important; border: none !important; box-shadow: none !important; overflow: visible !important; }
.bubble-button-card-container > *:not(.hx) { pointer-events: none !important; }
.hx { position: relative; z-index: 2; pointer-events: auto !important; container-type: inline-size; color: #f6f9ff; font-variant-numeric: tabular-nums; -webkit-tap-highlight-color: transparent; --sub: #c4d1e6; --g: #86e0b4; --y: #f7c77d; }
.hx * { box-sizing: border-box; } .hx [hidden] { display: none !important; }
.hx-g { display: grid; grid-template-columns: minmax(0, 390fr) minmax(0, 700fr) minmax(0, 390fr); gap: 18px; align-items: stretch; }
@container (max-width: 1080px) { .hx-g { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } .am { grid-column: 1 / -1; order: -1; } .am svg { max-width: 620px; } }
.ak { --c: var(--sub); display: flex; flex-direction: column; gap: 14px; min-width: 0; padding: 24px 26px; border-radius: 26px; background: #1c2940; border: 1px solid rgba(169, 205, 251, 0.12); transition: background-color 0.8s, border-color 0.8s; }
.ak-h { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 36px; } .ak-h b { font-size: 25px; font-weight: 600; white-space: nowrap; }
.ak-c { display: inline-flex; align-items: center; gap: 9px; height: 36px; padding: 0 16px; border-radius: 18px; background: rgba(255, 255, 255, 0.07); color: var(--c); font-size: 17px; font-weight: 500; white-space: nowrap; min-width: 0; } .ak-c span { overflow: hidden; text-overflow: ellipsis; } .ak-c:has(span:empty) { display: none; } .ho .ak-c { color: var(--sub); }
.ak-c::before { content: ""; width: 9px; height: 9px; flex: none; border-radius: 50%; background: currentColor; }
.ak-t { margin-top: auto; font-size: 104px; font-weight: 300; line-height: 1; letter-spacing: -0.03em; white-space: nowrap; } .ak-t small { font-size: 36px; letter-spacing: 0; color: var(--sub); } .ak-t.tx { font-size: 52px; font-weight: 400; letter-spacing: -0.01em; }
.ak-u { font-size: 21px; color: var(--sub); min-height: 25px; margin-top: -4px; }
.ak-b { position: relative; height: 12px; border-radius: 6px; background: #33425c; overflow: hidden; } .ak-b i { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 6px; background: var(--c); transition: width 1s linear; overflow: hidden; }
.ak-b i::after { content: ""; position: absolute; inset: 0; width: 45%; background: linear-gradient(90deg, rgba(255, 255, 255, 0), rgba(255, 255, 255, 0.55), rgba(255, 255, 255, 0)); transform: translateX(-120%); } .ve.run .ak-b i::after { animation: hx-skin 2.4s ease-in-out infinite; }
.ak-m { font-size: 24px; font-weight: 600; color: var(--c); }
.ak-x { margin-top: auto; padding-top: 10px; }
.ak-f { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; } .ak-f div { background: #26344e; border-radius: 16px; padding: 12px 16px; display: flex; flex-direction: column; gap: 3px; min-width: 0; } .ak-f span { font-size: 17px; color: var(--sub); white-space: nowrap; } .ak-f b { font-size: 21px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } .ak-f .gul { background: #4a3d2e; } .ak-f .gul b { color: var(--y); }
.ve.run.s-dry, .ve.run.s-heat, .ve.run.s-toer { background: #322c33; border-color: rgba(255, 180, 92, 0.3); } .ve.run.s-dry .ak-f div, .ve.run.s-heat .ak-f div { background: #453b40; } .ve.run.s-steam { background: #1b3642; border-color: rgba(127, 214, 232, 0.3); } .ve.run.s-steam .ak-f div { background: #274a58; } .ve.run.s-run, .ve.run.s-spin, .ve.run.s-vask, .ve.run.s-skyl, .ve.run.s-cool { background: #1b2f4e; border-color: rgba(127, 184, 255, 0.3); }
.ve.done { background: #1f3a38; border-color: rgba(134, 224, 180, 0.34); } .ve.done .ak-t { color: var(--g); font-size: 72px; } .ve.done .ak-f div { background: #2b4d49; } .ve.fejl { background: #40292f; border-color: rgba(243, 176, 165, 0.4); } .ve.s-warm { background: #3d2b2e; border-color: rgba(240, 138, 106, 0.36); } .ve.off .ak-t, .ve.vaek .ak-t { color: var(--sub); }
.ve.run .ak-c::before { animation: hx-puls 1.1s ease-in-out infinite alternate; }
.trin { --f: #7fb8ff; --h: #3a4a68; display: grid; grid-template-columns: repeat(4, 1fr); font-size: 16px; color: #b7c4da; text-align: center; } .trin.o { --f: #ffb45c; --h: #564a4c; } .trin span { position: relative; padding-top: 28px; white-space: nowrap; } .trin i { position: absolute; left: 50%; top: 2px; width: 18px; height: 18px; margin-left: -9px; border-radius: 50%; background: var(--h); z-index: 1; transition: background-color 0.6s; } .trin span::before { content: ""; position: absolute; left: -50%; width: 100%; top: 9px; height: 4px; background: var(--h); } .trin span:first-child::before { display: none; } .trin .naa { color: #f6f9ff; } .trin .naa i, .trin .naa::before { background: var(--f); } .trin .nu { font-weight: 600; } .trin.b .nu i { box-shadow: 0 0 0 5px rgba(127, 184, 255, 0.3); } .trin .maal { color: var(--g); font-weight: 600; } .trin .maal i { box-shadow: 0 0 0 3px #322c33, 0 0 0 6px var(--g); }
.hx-b { display: flex; flex-direction: column; gap: 12px; flex: 1; } .hx-n { font-size: 17px; line-height: 1.4; color: var(--sub); } .hx-n.gul { color: var(--y); }
.hx button, .hx select { font: inherit; border: 0; margin: 0; cursor: pointer; } .hx :is(button, select):focus-visible { outline: 3px solid #accff5; outline-offset: 2px; }
.vl { position: relative; display: block; height: 70px; border-radius: 16px; background: #26344e; min-width: 0; } .vl > span { position: absolute; left: 16px; top: 11px; font-size: 16px; color: var(--sub); pointer-events: none; white-space: nowrap; } .hx .vl select { width: 100%; height: 100%; padding: 28px 40px 0 16px; border-radius: 16px; background: transparent; color: #f6f9ff; font-size: 21px; font-weight: 600; -webkit-appearance: none; appearance: none; text-overflow: ellipsis; color-scheme: dark; } .hx .vl select:disabled { opacity: 1; cursor: default; } .vl select option { background: #1c2940; color: #f6f9ff; font-weight: 400; } .vl svg { position: absolute; right: 13px; top: 24px; color: var(--sub); pointer-events: none; } .vl.stor { height: 76px; background: #2d4266; } .vl.stor.on { background: #36517e; } .vl.stor select { font-size: 23px; }
.vls { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.vls > :last-child:nth-child(odd), .ak-f > :last-child:nth-child(odd), .kts.to2 > :last-child:nth-child(odd) { grid-column: 1 / -1; }
.ju { display: flex; align-items: center; gap: 10px; height: 72px; padding: 0 12px 0 16px; border-radius: 16px; background: #26344e; } .ju.sl { opacity: 0.5; } .ju span { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; } .ju em { font-style: normal; font-size: 16px; color: var(--sub); } .ju b { font-size: 22px; font-weight: 600; white-space: nowrap; } .hx .ju button { width: 50px; height: 50px; border-radius: 15px; background: #38507a; color: #f6f9ff; font-size: 28px; line-height: 1; display: grid; place-items: center; }
.kts { display: grid; gap: 10px; } .kts.to2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.hx .kt { display: flex; align-items: center; justify-content: space-between; gap: 8px; height: 58px; padding: 0 14px 0 16px; border-radius: 16px; background: #26344e; color: #f6f9ff; font-size: 19px; text-align: left; } .kt b { font-weight: 600; white-space: nowrap; } .kts.to2 .kt { font-size: 16.5px; padding: 0 11px 0 13px; gap: 5px; } .kt i { width: 50px; height: 30px; flex: none; border-radius: 15px; background: #42536f; position: relative; transition: background-color 0.2s; } .kts.to2 .kt i { width: 40px; height: 26px; } .kt i::after { content: ""; position: absolute; left: 4px; top: 4px; width: 22px; height: 22px; border-radius: 50%; background: #dbe6f6; transition: transform 0.2s; } .kts.to2 .kt i::after { width: 18px; height: 18px; } .kt.on i { background: #4f9cf0; } .kt.on i::after { transform: translateX(20px); background: #ffffff; } .kts.to2 .kt.on i::after { transform: translateX(14px); }
.kns { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 10px; margin-top: auto; } .hx .kn { height: 62px; border-radius: 18px; background: #2f4569; color: #f6f9ff; font-size: 20px; font-weight: 600; display: flex; align-items: center; justify-content: center; gap: 10px; white-space: nowrap; transition: background-color 0.2s, transform 0.16s; } .hx .kn.gn { background: #2c6650; } .hx .kn.roed { background: #6d3a45; color: #ffe6df; } .hx .kn.sure { background: #c0505c; } .hx .kn:disabled { opacity: 0.4; cursor: default; } .kn.busy { opacity: 0.55; pointer-events: none; } .hx :is(.kn, .kt, .ju button):not(:disabled):active { transform: scale(0.97); }
.am { position: relative; border-radius: 26px; background: radial-gradient(ellipse at 50% 42%, #24344f, #141f33 72%); border: 1px solid rgba(169, 205, 251, 0.1); overflow: hidden; display: grid; place-items: center; padding: 14px 18px; } .am svg { display: block; width: 100%; height: auto; overflow: visible; } .am text { font-family: Roboto, "Segoe UI", sans-serif; }
.vm .pr { transition: stroke-dasharray 1s linear; } .vm.done .pr { animation: hx-gl 1.3s ease-in-out infinite alternate; } .blink { animation: hx-blink 1.2s ease-in-out infinite alternate; }
.vm.run .drej { animation: hx-vug 5s ease-in-out infinite; } .vm.spin .drej { animation: hx-rund 0.7s linear infinite; } .vm.run .tumle { animation: hx-tum 2.5s ease-in-out infinite alternate; } .vm.run .stk { animation: hx-stk 1.7s ease-in-out infinite alternate; } .ring1 { animation: hx-rund 0.55s linear infinite; } .b1 { animation: hx-b 3s linear infinite; } .b2 { animation: hx-b 2.1s linear infinite reverse; } .skum { animation: hx-sk 2.4s ease-in-out infinite alternate; } .vm.spin .krop { animation: hx-ryst 0.12s linear infinite alternate; }
.bob { fill: #ffffff; opacity: 0; animation: hx-bob 2.6s ease-in infinite; } .fri { fill: rgba(190, 222, 255, 0.16); stroke: #bfe0ff; stroke-width: 1.6; opacity: 0; animation: hx-fri 6s ease-out infinite; }
.vm:is(.dry, .cool) .drej { animation: hx-rund 3.2s linear infinite; } .vm:is(.dry, .cool) .tumle { animation: hx-tum2 1.5s cubic-bezier(0.5, 0, 0.5, 1) infinite alternate; } .vm:is(.dry, .cool) .stk { animation: hx-stk2 0.95s ease-in-out infinite alternate; } .hvirvel { animation: hx-rund 2.6s linear infinite; } .hvirvel path { stroke-dasharray: 26 60; }
.glim path { animation: hx-gl 1.5s ease-in-out infinite alternate; } .glim path:nth-child(2n) { animation-delay: -0.6s; } .glim path:nth-child(3n) { animation-delay: -1.1s; }
.gloed { animation: hx-glo 1.8s ease-in-out infinite alternate; } .varme path { opacity: 0; animation: hx-var 3s ease-in infinite; } .vm:is(.heat, .steam) .blad { animation: hx-rund 1s linear infinite; } .vm.steam .blad { animation-duration: 1.6s; } .vm.heat .haev { animation: hx-haev 3s ease-in-out infinite alternate; } .sky3 circle { opacity: 0; animation: hx-sky 5.2s ease-out infinite; } .draab, .dryp { animation: hx-glo 1.8s ease-in-out infinite alternate; }
.sproejt { animation: hx-arm 1.9s ease-in-out infinite alternate; } .straale { opacity: 0; animation: hx-str 1.1s linear infinite; } .skum2 { animation: hx-sk2 2.6s ease-in-out infinite alternate; }
.vm.pau * { animation-play-state: paused !important; }
.laage.ny.n { transform-box: fill-box; transform-origin: 50% 0; animation: hx-ned 0.8s cubic-bezier(0.3, 1.25, 0.5, 1) backwards; } .laage.ny.v { transform-box: fill-box; transform-origin: 100% 50%; animation: hx-ud 0.8s cubic-bezier(0.3, 1.25, 0.5, 1) backwards; } .laage.ny.h { transform-box: fill-box; transform-origin: 0 50%; animation: hx-ud 0.8s cubic-bezier(0.3, 1.25, 0.5, 1) backwards; }
@keyframes hx-ned { from { transform: scaleY(0); } } @keyframes hx-ud { from { transform: scaleX(0); } }
@keyframes hx-skin { from { transform: translateX(-120%); } to { transform: translateX(260%); } } @keyframes hx-puls { from { opacity: 0.35; } to { opacity: 1; } } @keyframes hx-blink { from { opacity: 0.55; } to { opacity: 1; } }
@keyframes hx-vug { 0% { transform: rotate(-120deg); } 45% { transform: rotate(200deg); } 50% { transform: rotate(200deg); } 95% { transform: rotate(-120deg); } 100% { transform: rotate(-120deg); } }
@keyframes hx-rund { to { transform: rotate(360deg); } } @keyframes hx-tum { from { transform: rotate(-34deg); } to { transform: rotate(38deg); } } @keyframes hx-tum2 { from { transform: rotate(-64deg); } to { transform: rotate(70deg); } }
@keyframes hx-stk { from { transform: rotate(-12deg) translateY(4px); } to { transform: rotate(14deg) translateY(-9px); } } @keyframes hx-stk2 { from { transform: rotate(-20deg) translateY(6px); } to { transform: rotate(26deg) translateY(-26px); } }
@keyframes hx-b { from { transform: translateX(0); } to { transform: translateX(60px); } } @keyframes hx-sk { from { transform: translate(-7px, 2px) rotate(-3deg); } to { transform: translate(8px, -3px) rotate(4deg); } } @keyframes hx-sk2 { from { transform: translate(-8px, 2px); } to { transform: translate(8px, -3px); } }
@keyframes hx-bob { 0% { transform: translateY(20px); opacity: 0; } 25% { opacity: 0.8; } 100% { transform: translateY(-34px); opacity: 0; } } @keyframes hx-fri { 0% { transform: translate(-60px, 40px) scale(0.4); opacity: 0; } 25% { opacity: 0.9; } 100% { transform: translate(20px, -120px) scale(1.2); opacity: 0; } }
@keyframes hx-ryst { from { transform: translate(-1.2px, 0.4px); } to { transform: translate(1.2px, -0.4px); } } @keyframes hx-gl { from { opacity: 0.3; } to { opacity: 1; } } @keyframes hx-glo { from { opacity: 0.55; } to { opacity: 1; } }
@keyframes hx-var { 0% { transform: translateY(26px); opacity: 0; } 35% { opacity: 0.75; } 100% { transform: translateY(-34px); opacity: 0; } } @keyframes hx-haev { from { transform: scale(1, 0.94); } to { transform: scale(1.03, 1.05); } } @keyframes hx-sky { 0% { transform: translateY(20px); opacity: 0; } 30% { opacity: 0.5; } 100% { transform: translateY(-90px); opacity: 0; } }
@keyframes hx-arm { from { transform: scaleX(1); } to { transform: scaleX(-1); } } @keyframes hx-str { 0% { transform: translateY(10px); opacity: 0; } 25% { opacity: 0.85; } 100% { transform: translateY(-62px); opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .hx * { animation-duration: 0.01s !important; animation-iteration-count: 1 !important; } }
`;
const MASKINE = {
  vaskemaskine: {"k": "vaskemaskine", "navn": "Vaskemaskine", "den": "maskinen", "den2": "maskinen", "vaek": "Maskinen svarer ikke lige nu. Den kan være slukket på knappen.", "farve": "#7fb8ff", "done": "Tøjet kan tages ud", "op": "sensor.vaskemaskine_operation_state", "rem": "sensor.vaskemaskine_remaining_program_time", "prg": "sensor.vaskemaskine_program_progress", "total": "sensor.vaskemaskine_estimated_total_program_time", "fin": "binary_sensor.vaskemaskine_program_finished", "door": "binary_sensor.vaskemaskine_door", "program": "sensor.vaskemaskine_active_program", "sel": "select.vaskemaskine_selected_program", "faerdigOm": "sensor.vaskemaskine_finish_in", "poweroff": "button.vaskemaskine_poweroff", "start": "button.vaskemaskine_start", "stop": "button.vaskemaskine_abort", "pause": "button.vaskemaskine_pause", "resume": "button.vaskemaskine_resume", "selects": [{"id": "select.vaskemaskine_washing_temperature", "l": "Temperatur"}, {"id": "select.vaskemaskine_spin_speed", "l": "Centrifugering"}, {"id": "select.vaskemaskine_vario_perfect", "l": "Vario Perfect"}, {"id": "select.vaskemaskine_i_dos_1_level", "l": "i-DOS 1"}, {"id": "select.vaskemaskine_i_dos_2_level", "l": "i-DOS 2"}], "numbers": [], "switches": [{"id": "switch.vaskemaskine_prewash", "l": "Forvask"}], "felter": [{"id": "sensor.vaskemaskine_spin_speed", "l": "Centrifugering", "kunHvil": 1}, {"id": "binary_sensor.vaskemaskine_drum_clean_reminder", "l": "Tromlerens", "t": "prob", "ok": "OK", "nej": "Anbefales", "kunHvil": 1}, {"id": "binary_sensor.vaskemaskine_i_dos_1_low", "l": "i-DOS 1", "t": "prob", "ok": "OK", "nej": "Fyld på", "kunHvil": 1}, {"id": "binary_sensor.vaskemaskine_i_dos_2_low", "l": "i-DOS 2", "t": "prob", "ok": "OK", "nej": "Fyld på", "kunHvil": 1}], "dos": ["binary_sensor.vaskemaskine_i_dos_1_low", "binary_sensor.vaskemaskine_i_dos_2_low"], "fc": [{"id": "sensor.vaskemaskine_energy_forecast", "l": "Forventet strøm", "t": "pct"}, {"id": "sensor.vaskemaskine_water_forecast", "l": "Forventet vand", "t": "pct"}], "art": "vask"},
  toerretumbler: {"k": "toerretumbler", "navn": "Tørretumbler", "den": "maskinen", "den2": "maskinen", "vaek": "Maskinen svarer ikke lige nu. Den kan være slukket på knappen.", "farve": "#ffb45c", "done": "Tøjet kan tages ud", "op": "sensor.toerretumbler_operation_state", "rem": "sensor.toerretumbler_remaining_program_time", "prg": "sensor.toerretumbler_program_progress", "total": "sensor.toerretumbler_estimated_total_program_time", "fin": "binary_sensor.toerretumbler_program_finished", "door": "binary_sensor.toerretumbler_door", "program": "sensor.toerretumbler_active_program", "sel": "select.toerretumbler_selected_program", "faerdigOm": "sensor.toerretumbler_finish_in", "power": "select.toerretumbler_power_state", "on": "on", "off": "standby", "start": "button.toerretumbler_start", "stop": "button.toerretumbler_abort", "pause": "button.toerretumbler_pause", "resume": "button.toerretumbler_resume", "phase": "sensor.toerretumbler_process_phase", "maal": "select.toerretumbler_drying_target", "fnug": "binary_sensor.toerretumbler_lint_filter", "tank": "binary_sensor.toerretumbler_condensate_container", "selects": [{"id": "select.toerretumbler_drying_target", "l": "Tørhedsgrad"}, {"id": "select.toerretumbler_wrinkle_guard", "l": "Krølfri"}, {"id": "select.toerretumbler_spin_speed_before_drying", "l": "Centrifugeret ved"}], "numbers": [{"id": "number.toerretumbler_duration", "l": "Varighed", "s": 600, "f": "min", "lo": 600}], "switches": [{"id": "switch.toerretumbler_gentle", "l": "Skånsom"}, {"id": "switch.toerretumbler_child_lock", "l": "Børnesikring"}], "felter": [{"id": "select.toerretumbler_drying_target", "l": "Tørhedsgrad", "kunHvil": 1}, {"id": "select.toerretumbler_wrinkle_guard", "l": "Krølfri", "kunHvil": 1}, {"id": "binary_sensor.toerretumbler_lint_filter", "l": "Fnugfilter", "t": "prob", "ok": "OK", "nej": "Skal renses"}, {"id": "binary_sensor.toerretumbler_condensate_container", "l": "Beholder", "t": "prob", "ok": "OK", "nej": "Skal tømmes"}, {"id": "switch.toerretumbler_gentle", "l": "Skånsom", "t": "sw", "kunHvil": 1}, {"id": "binary_sensor.toerretumbler_care_cycle_recommended", "l": "Pleje", "t": "prob", "ok": "OK", "nej": "Anbefales"}], "art": "toer"},
  opvasker: {"k": "opvasker", "navn": "Opvasker", "den": "maskinen", "den2": "maskinen", "vaek": "Maskinen svarer ikke lige nu. Den kan være slukket på knappen.", "farve": "#7fb8ff", "done": "Opvasken kan tages ud", "op": "sensor.opvasker_operation_state", "rem": "sensor.opvasker_remaining_program_time", "prg": "sensor.opvasker_program_progress", "fin": "binary_sensor.opvasker_program_finished", "door": "binary_sensor.opvasker_door", "program": "sensor.opvasker_active_program", "sel": "select.opvasker_selected_program", "startOm": "sensor.opvasker_start_in", "power": "select.opvasker_power_state", "on": "on", "off": "off", "start": "button.opvasker_start", "stop": "button.opvasker_abort", "phase": "sensor.opvasker_program_phase", "salt": "sensor.opvasker_salt", "glans": "sensor.opvasker_rinse_aid", "selects": [], "numbers": [], "switches": [{"id": "switch.opvasker_extra_dry", "l": "Ekstra tør"}, {"id": "switch.opvasker_hygiene_plus", "l": "Hygiejne+"}, {"id": "switch.opvasker_intensiv_zone", "l": "Intensiv zone"}, {"id": "switch.opvasker_variospeedplus", "l": "VarioSpeed+"}], "felter": [{"id": "sensor.opvasker_energy_forecast", "l": "Forventet strøm", "t": "pct"}, {"id": "sensor.opvasker_water_forecast", "l": "Forventet vand", "t": "pct"}], "art": "opv"},
  ovn: {"k": "ovn", "navn": "Ovn", "den": "ovnen", "den2": "ovnen", "vaek": "Ovnen har ingen forbindelse til Home Assistant lige nu. Tjek, at den er på wi-fi.", "farve": "#ffb45c", "done": "Maden kan tages ud", "op": "sensor.ovn_operation_state", "rem": "sensor.ovn_remaining_program_time", "prg": "sensor.ovn_program_progress", "fin": "binary_sensor.ovn_program_finished", "door": "binary_sensor.ovn_door", "program": "sensor.ovn_active_program", "sel": "select.ovn_selected_program", "startOm": "sensor.ovn_start_in", "faerdigOm": "sensor.ovn_finish_in", "power": "select.ovn_power_state", "on": "on", "off": "standby", "start": "button.ovn_start", "stop": "button.ovn_abort", "pause": "button.ovn_pause", "resume": "button.ovn_resume", "selects": [], "numbers": [{"id": "number.ovn_setpoint_temperature", "l": "Temperatur", "s": 5, "f": "grad", "std": 175, "altid": 1}, {"id": "number.ovn_duration", "l": "Varighed", "s": 300, "f": "min", "lo": 60, "nul": "Ingen", "altid": 1}, {"id": "number.ovn_alarm_clock", "l": "Æggeur", "s": 60, "f": "sek", "lo": 0, "nul": "Ikke sat", "altid": 1}], "switches": [{"id": "switch.ovn_fast_preheat", "l": "Hurtig varme"}, {"id": "switch.ovn_oven_light_during_operation", "l": "Ovnlys"}, {"id": "switch.ovn_child_lock", "l": "Børnesikring"}], "to": 1, "felter": [], "set": "number.ovn_setpoint_temperature", "temp": "sensor.ovn_current_temperature", "brugt": "sensor.ovn_elapsed_program_time", "aeg": "number.ovn_alarm_clock", "aegGaaet": "binary_sensor.ovn_alarm_clock_elapsed", "spyd": "sensor.ovn_current_meatprobe_temperature", "art": "ovn"},
  dampovn: {"k": "dampovn", "navn": "Dampovn", "den": "dampovnen", "den2": "dampovnen", "vaek": "Dampovnen har ingen forbindelse til Home Assistant lige nu. Tjek, at den er på wi-fi.", "farve": "#ffb45c", "done": "Maden kan tages ud", "op": "sensor.dampovn_operation_state", "rem": "sensor.dampovn_remaining_program_time", "prg": "sensor.dampovn_program_progress", "fin": "binary_sensor.dampovn_program_finished", "door": "binary_sensor.dampovn_door", "program": "sensor.dampovn_active_program", "sel": "select.dampovn_selected_program", "startOm": "sensor.dampovn_start_in", "faerdigOm": "sensor.dampovn_finish_in", "power": "select.dampovn_power_state", "on": "on", "off": "standby", "start": "button.dampovn_start", "stop": "button.dampovn_abort", "pause": "button.dampovn_pause", "resume": "button.dampovn_resume", "selects": [], "numbers": [{"id": "number.dampovn_setpoint_temperature", "l": "Temperatur", "s": 5, "f": "grad", "std": 175, "altid": 1}, {"id": "number.dampovn_duration", "l": "Varighed", "s": 300, "f": "min", "lo": 60, "nul": "Ingen", "altid": 1}, {"id": "number.dampovn_alarm_clock", "l": "Æggeur", "s": 60, "f": "sek", "lo": 0, "nul": "Ikke sat", "altid": 1}], "switches": [{"id": "switch.dampovn_fast_preheat", "l": "Hurtig varme"}, {"id": "switch.dampovn_oven_light_during_operation", "l": "Ovnlys"}, {"id": "switch.dampovn_child_lock", "l": "Børnesikring"}], "to": 1, "felter": [], "set": "number.dampovn_setpoint_temperature", "temp": "sensor.dampovn_current_temperature", "brugt": "sensor.dampovn_elapsed_program_time", "aeg": "number.dampovn_alarm_clock", "aegGaaet": "binary_sensor.dampovn_alarm_clock_elapsed", "spyd": "sensor.dampovn_current_meatprobe_temperature", "vand": "sensor.dampovn_water_tank", "art": "damp"}
};
const tegnMaskine = (hass, card, M) => {
const root = card.querySelector('.bubble-button-card-container');
if (!root) return '';
let el = root.querySelector(':scope > .hx');
if (!el || !el._ny) {
  if (el) { clearInterval(el._iv); el.remove(); }
  el = document.createElement('div'); el.className = 'hx'; el._ny = 1; root.appendChild(el);
  const H = () => el._hass, S = (id) => id ? H().states[id] : undefined, st = (id) => S(id)?.state, on = (id) => st(id) === 'on';
  const doed = (s) => !s || ['unknown', 'unavailable', 'none', ''].includes(String(s.state).trim().toLowerCase()), findes = (id) => !!S(id) && st(id) !== 'unavailable';
  const tal = (id) => { const s = S(id), v = doed(s) ? NaN : Number(s.state); return Number.isFinite(v) ? v : null; };
  const min = (id) => { const v = tal(id); return v === null ? null : Math.max(0, Math.ceil(v * ({ h: 60, hr: 60, min: 1, s: 1 / 60 }[String(S(id).attributes?.unit_of_measurement ?? 'h').toLowerCase()] ?? 60) - 1e-7)); };
  const p2 = (n) => String(n).padStart(2, '0'), hm = (m) => m === null ? '– –' : Math.floor(m / 60) + ':' + p2(m % 60), dur = (m) => m >= 60 ? Math.floor(m / 60) + ' t' + (m % 60 ? ' ' + p2(m % 60) + ' min' : '') : m + ' min', sek = (s) => s >= 3600 ? dur(Math.round(s / 60)) : Math.floor(s / 60) + ':' + p2(Math.round(s % 60));
  const kl = (d) => { d = new Date(d); return p2(d.getHours()) + '.' + p2(d.getMinutes()); };
  const dag = (d) => { const g = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(d).setHours(0, 0, 0, 0)) / 864e5); return (g < 1 ? '' : g === 1 ? 'i går ' : new Date(d).toLocaleDateString('da-DK', { weekday: 'long' }) + ' ') + 'kl. ' + kl(d); };
  const esc = (v) => String(v ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  /* Browserens lager husker det, maskinerne kun sender, mens de er tændt */
  const gem = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }, hent = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const husk = (id, v) => { if (v) { gem('hv:' + id, v); return v; } return hent('hv:' + id); };
/* Ovnen sender ikke selv sin temperatur, så de seneste 45 minutter huskes, hvor varm den var stillet */
  const ovnHusk = (k, set) => gem('hv:ovn:' + k, JSON.stringify({ t: Date.now(), set: set || (ovnRaa(k) || {}).set || 0 })), ovnRaa = (k) => { try { return JSON.parse(hent('hv:ovn:' + k)); } catch (e) { return null; } }, ovnVarm = (k) => { const o = ovnRaa(k), m = o ? Math.floor((Date.now() - o.t) / 6e4) : 99; return o && o.set >= 100 && m < 45 ? { set: o.set, m: Math.max(1, m) } : null; };

  const DA = { eco_50: 'Eco 50°', auto_1: 'Auto 35–45°', auto_2: 'Auto 45–65°', auto_3: 'Auto 65–75°', quick_45: 'Hurtig 45°', quick_65: 'Hurtig 65°', intensiv_70: 'Intensiv 70°', intensiv_45: 'Intensiv 45°', glas_40: 'Glas 40°', night_wash: 'Stille', pre_rinse: 'Forskyl', machine_care: 'Maskinpleje', kurz_60: 'Kort 60°', express_sparkle_65: 'Express 65°',
    just_start: 'Bare start', cotton: 'Bomuld', cotton_eco: 'Eco 40–60', eco_40_60: 'Eco 40–60', synthetic: 'Syntetisk', mix: 'Mix', mix_night: 'Mix nat', easy_care: 'Strygelet', delicates_silk: 'Fint og silke', delicates: 'Fint', wool: 'Uld', wool_finish: 'Uld', sensitive: 'Sensitiv', quick: 'Hurtig', super_153045_super_15: 'Super 15', super_153045_super_1530: 'Super 15/30', super_40: 'Super 40', time_cold: 'Tid kold', time_warm: 'Tid varm', towels: 'Håndklæder', shirts_15: 'Skjorter 15', business_shirts: 'Skjorter', easy_iron: 'Skjorter', down_duvet_duvet: 'Dyne', down_feathers: 'Dun', drum_clean: 'Tromlerens', rinse: 'Skyl', rinse_rinse_spin_drain: 'Skyl og centrifugering', spin_spin_drain: 'Centrifugering', drain: 'Udpumpning', dark_wash: 'Mørkt tøj', jeans: 'Jeans', sportswear: 'Sportstøj', sport_fitness: 'Sportstøj', outdoor: 'Outdoor', water_proof: 'Imprægnering', hygiene_plus: 'Hygiejne+', hygiene: 'Hygiejne', allergy_plus: 'Allergi+', power_speed_59: 'Power speed 59 min', blankets: 'Tæpper', pillow: 'Puder', synthetic_refresh: 'Opfrisk', anti_shrink: 'Anti-krymp', baby_care: 'Babytøj', curtains: 'Gardiner', auto_30: 'Auto 30°', auto_40: 'Auto 40°', auto_60: 'Auto 60°',
    cold_refresh_1_piece: 'Opfrisk 1 stk.', cold_refresh_5_piece: 'Opfrisk 5 stk.', cold_refresh_business: 'Opfrisk skjorter', connected_dry: 'Efter vask', in_basket_wool_basket: 'Uld i kurv', maintenance_depth_care: 'Grundig pleje', maintenance_quick_care: 'Hurtig pleje', iron_dry: 'Strygetør', gentle_dry: 'Skånsom tør', cupboard_dry: 'Skabstør', cupboard_dry_plus: 'Skabstør+', extra_dry: 'Ekstra tør',
    eco_perfect: 'Eco', speed_perfect: 'Speed', light: 'Lidt', normal: 'Normal', strong: 'Meget', off: 'Fra', on: 'Til', cold: 'Kold', auto: 'Auto', ul_cold: 'Kold', ul_warm: 'Varm', ul_hot: 'Varm', ul_extra_hot: 'Ekstra varm',
    hot_air: 'Varmluft', hot_air_eco: 'Varmluft eco', hot_air_grilling: 'Varmluftgrill', top_bottom_heating: 'Over-/undervarme', top_bottom_heating_eco: 'Over-/undervarme eco', bottom_heating: 'Undervarme', pizza_setting: 'Pizza', slow_cook: 'Langtidsstegning', intensive_heat: 'Intensivvarme', keep_warm: 'Hold varm', preheat_ovenware: 'Forvarm service', frozen_heatup_special: 'Frostprogram', desiccation: 'Tørring', defrost: 'Optøning', defrosting: 'Optøning', proof: 'Hævning', dough_proving: 'Hævning', grill_large_area: 'Grill, stor flade', grill_small_area: 'Grill, lille flade', steam: 'Damp', hot_air_30_steam: 'Varmluft + 30 % damp', hot_air_60_steam: 'Varmluft + 60 % damp', hot_air_80_steam: 'Varmluft + 80 % damp', hot_air_100_steam: 'Varmluft + 100 % damp', hot_air_steam: 'Varmluft + damp', hot_air_gentle: 'Skånsom varmluft', sous_vide: 'Sous vide', reheat: 'Genopvarmning', reheating: 'Genopvarmning', pyrolysis: 'Pyrolyse', sabbath_programme: 'Sabbatprogram', circulated_air_grill: 'Varmluftgrill', full_surface_grill: 'Grill, stor flade', cleaning_pyrolysis: 'Pyrolyse (selvrens)', cleaning_descale: 'Afkalkning', cleaning_descaling: 'Afkalkning', cleaning_draining: 'Tømning', cleaning_drying: 'Tørring af ovnrum', cleaning_ecolysis: 'EcoClean', cleaning_flushing: 'Skylning', cleaning_rinsing: 'Skylning' };
  const nk = (x) => String(x ?? '').toLowerCase().replace(/[^a-z0-9]/g, ''), DN = {}; for (const a in DA) DN[nk(a)] = DA[a];
  const navn = (v, id) => { const raa = String(v), t = raa.toLowerCase().split('.').pop().split('_'), z = t[t.length - 1]; let m;
    if ((m = /^rpm(\d+)$/.exec(z))) return m[1] === '0' ? 'Ingen' : m[1] + ' omdr.'; if ((m = /^gc(\d+)$/.exec(z))) return m[1] + '°'; if ((m = /^min(\d+)$/.exec(z))) return m[1] + ' min'; if ((m = /^memory(\d+)$/.exec(z))) return 'Eget program ' + m[1];
    for (let n = t.length; n >= 1; n--) { const k = nk(t.slice(-n).join('')); if (DN[k]) return DN[k]; }
    let f = raa; try { if (H().formatEntityState && S(id)) f = H().formatEntityState({ ...S(id), state: raa }); } catch (e) {} if (DN[nk(f)]) return DN[nk(f)]; if (f !== raa && !/_/.test(f)) return f;
    const i = Math.max(...['program', 'heatingmode', 'steammodes', 'type', 'mode'].map((q) => t.lastIndexOf(q))); return t.slice(i + 1).join(' ').replace(/^./, (c) => c.toUpperCase()); };
  const navnAf = (id) => doed(S(id)) ? null : navn(st(id), id);

  const IK = { ned: 'M6 9l6 6 6-6', start: 'M8 5v14l11-7z', pause: 'M7 5h4v14H7zM13 5h4v14h-4z', stop: 'M6 6h12v12H6z', taend: 'M12 3v9M6.300 7.300a8 8 0 1 0 11.400 0' };
  const ik = (k) => '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="' + IK[k] + '" ' + (k === 'ned' || k === 'taend' ? 'fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"' : 'fill="currentColor"') + '></path></svg>';
  const felt = (a, b, c) => '<div class="' + (c || '') + '"><span>' + esc(a) + '</span><b>' + esc(b) + '</b></div>';
  const vaerdi = (t) => { const s = S(t.id), w = t.t === 'prob' && s?.state === 'on' || t.w && t.w.includes(st(t.id)), v = t.t === 'prob' ? (doed(s) ? null : w ? t.nej : t.ok) : t.t === 'pct' ? (tal(t.id) === null ? null : Math.round(tal(t.id)) + ' %') : t.t === 'sw' ? (doed(s) ? null : on(t.id) ? 'Til' : 'Fra') : navnAf(t.id); return [t.l, husk(t.id, v) ?? '—', w ? 'gul' : '']; };
  const felter = (l) => l.length ? '<div class="ak-f">' + l.map((t) => felt(...vaerdi(t))).join('') + '</div>' : '';
  const trin = (l, n, maal, f) => '<div class="trin ' + f + '">' + l.map((t, i) => '<span class="' + (i <= n ? 'naa' : '') + (i === n ? ' nu' : '') + (i === maal ? ' maal' : '') + '"><i></i>' + t + '</span>').join('') + '</div>';
  const GLIM = (l, f) => '<g class="glim" fill="' + f + '">' + l.map((s) => '<path transform="translate(' + s[0] + ' ' + s[1] + ') scale(' + s[2] + ')" d="M0 -18Q3 -3 18 0Q3 3 0 18Q-3 3 -18 0Q-3 -3 0 -18z"></path>').join('') + '</g>';

  /* Tegningen */
  let tegn, kunst, chip, bund;
  if (M.art === 'vask') {
  const B0 = (x, y, w, h, r, f, e) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + f + '"' + (e || '') + '></rect>', TX = (x, y, s, f, t, a, w) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '" font-size="' + s + '" font-weight="' + (w || 400) + '" fill="' + f + '">' + t + '</text>';
  const ringP = (cx, cy, r, w, p, f) => '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#2b3a56" stroke-width="' + w + '"></circle>' + (p ? '<circle class="pr" cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + f + '" stroke-width="' + w + '" stroke-linecap="round" pathLength="100" stroke-dasharray="' + p + ' 200" transform="rotate(-90 ' + cx + ' ' + cy + ')"></circle>' : '');
  const boble = (n, x, y, w, h, c) => Array.from({ length: n }, (_, i) => '<circle class="' + c + '" cx="' + (x + (i * 53) % w) + '" cy="' + (y + (i * 29) % h) + '" r="' + (3 + (i * 7) % 7) + '" style="animation-delay:-' + ((i * 0.47) % 4).toFixed(2) + 's"></circle>').join('');
  const pt = (r, a, x, y) => (x + Math.cos(a) * r).toFixed(1) + ' ' + (y + Math.sin(a) * r).toFixed(1);
  const troeje = (f, m) => '<path d="M-30 -22L-12 -30Q0 -20 12 -30L30 -22L40 0L26 8L22 -2V34H-22V-2L-26 8L-40 0z" fill="' + f + '"></path><path d="M-22 8H22" stroke="' + m + '" stroke-width="6"></path>', sok = (f, m) => '<path d="M-10 -28H10V4Q26 10 28 22Q26 32 8 30Q-10 26 -10 6z" fill="' + f + '"></path><path d="M-10 -20H10" stroke="' + m + '" stroke-width="6"></path>', haand = (f, m) => '<path d="M-34 -16Q-10 -28 8 -18T36 -14L30 18Q10 10 -6 18T-32 16z" fill="' + f + '"></path><path d="M-30 6Q-8 -4 8 6T32 6" stroke="' + m + '" stroke-width="5" fill="none"></path>', buks = (f) => '<path d="M-20 -32H20L26 32H6L0 -4L-6 32H-26z" fill="' + f + '"></path>';
  const TOEJ = [[troeje('#e8737d', '#f6b3b8'), -46, 44, -20, 1], [haand('#7fb8ff', '#d7e8ff'), 34, 58, 12, 1.05], [buks('#4f6fae'), 62, 20, 50, 0.9], [sok('#ffd166', '#fff0c2'), -4, 30, -35, 0.9], [haand('#86e0b4', '#d8f6e8'), -18, 72, -8, 1.1], [troeje('#cbb8f5', '#ece4ff'), 14, 6, 28, 0.8], [sok('#f3f6fb', '#e8737d'), -66, 10, 24, 0.8]];
  const tromle = (id, cx, cy, r, st) => { const k = r / 112; let hul = ''; for (const [q, n] of [[92, 26], [70, 20], [48, 14], [26, 8]]) for (let i = 0; i < n; i++) hul += '<circle cx="' + pt(q, i * 2 * Math.PI / n, 0, 0).replace(' ', '" cy="') + '" r="3.4"></circle>'; const vinge = [0, 1, 2].map((i) => '<path d="M-9 -110Q0 -78 9 -110z" transform="rotate(' + i * 120 + ')" fill="#8b98ae"></path>').join('');
    const spin = st === 'spin', toej = spin ? '<g class="ring1">' + TOEJ.concat(TOEJ).map((t, i) => '<g transform="rotate(' + i * 360 / 14 + ') translate(0 -78) scale(.72)">' + t[0] + '</g>').join('') + '</g>' : '<g class="tumle">' + TOEJ.map((t, i) => '<g transform="translate(' + t[1] + ' ' + t[2] + ') rotate(' + t[3] + ') scale(' + t[4] + ')"><g class="stk" style="animation-delay:-' + i * 0.31 + 's">' + t[0] + '</g></g>').join('') + '</g>';
    const boelge = (y, a) => { let d = 'M-360 ' + y; for (let x = -360; x < 360; x += 60) d += 'q15 ' + -a + ' 30 0t30 0'; return d + 'V130H-360z'; };
    return '<g transform="translate(' + cx + ' ' + cy + ') scale(' + k + ')"><defs><clipPath id="' + id + 'c"><circle r="112"></circle></clipPath><radialGradient id="' + id + 'd"><stop offset="0" stop-color="#7d8aa2"></stop><stop offset=".75" stop-color="#4c5870"></stop><stop offset="1" stop-color="#262f42"></stop></radialGradient><linearGradient id="' + id + 'g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".38"></stop><stop offset=".4" stop-color="#fff" stop-opacity=".04"></stop><stop offset="1" stop-color="#fff" stop-opacity="0"></stop></linearGradient></defs><g clip-path="url(#' + id + 'c)"><circle r="112" fill="url(#' + id + 'd)"></circle><g class="drej"><g fill="#1e2636">' + hul + '</g>' + vinge + '</g>' + (st === 'off' ? '' : toej) + (st === 'run' ? '<path class="b1" d="' + boelge(22, 13) + '" fill="#4f9cf0" opacity=".42"></path><path class="b2" d="' + boelge(32, 10) + '" fill="#8cc4ff" opacity=".4"></path><g fill="#ffffff" opacity=".9"><g class="skum">' + [[-78, 24, 14], [-56, 20, 17], [-32, 25, 13], [-10, 20, 16], [14, 24, 14], [36, 20, 17], [60, 24, 14], [82, 22, 13]].map((s) => '<circle cx="' + s[0] + '" cy="' + s[1] + '" r="' + s[2] + '" opacity=".78"></circle>').join('') + '</g></g>' + boble(9, -80, 46, 160, 50, 'bob') : '') + '<circle r="112" fill="url(#' + id + 'g)"></circle><path d="M-84 -52A98 98 0 0 1 -30 -94" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".5"></path></g></g>'; };
  /* Vaskemaskine og tørretumbler deler kabinet og tromle */
  const flaske = (x, nr, lav, c) => '<g transform="translate(' + x + ' 330)"><path d="M10 20Q10 8 20 6V-6H40V6Q50 8 50 20V108Q50 116 42 116H18Q10 116 10 108z" fill="#2c3c5a"' + (lav ? ' stroke="#f7c77d" stroke-width="3"' : '') + '></path><clipPath id="hf' + nr + '"><path d="M13 22Q13 11 22 9H38Q47 11 47 22V106Q47 113 41 113H19Q13 113 13 106z"></path></clipPath><rect x="10" y="' + (lav ? 94 : 38) + '" width="40" height="90" fill="' + c + '" clip-path="url(#hf' + nr + ')"></rect><rect x="18" y="-16" width="24" height="12" rx="4" fill="' + (lav ? '#f7c77d' : '#8fa2bf') + '"></rect><text x="30" y="76" text-anchor="middle" font-size="24" font-weight="600" fill="#f6f9ff">' + nr + '</text></g>';
  tegn = (V) => { const cx = 350, cy = 270, st = V.st;
    return '<svg class="vm ' + st + (V.pau ? ' pau' : '') + '" viewBox="-14 0 700 474"><defs><linearGradient id="hk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef2f8"></stop><stop offset="1" stop-color="#b4c0d3"></stop></linearGradient><linearGradient id="hr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7f9fc"></stop><stop offset=".5" stop-color="#8f9db4"></stop><stop offset="1" stop-color="#d5dde9"></stop></linearGradient></defs><ellipse cx="350" cy="456" rx="230" ry="12" fill="#070c16" opacity=".6"></ellipse>' + flaske(-6, '1', V.l1, '#4f9cf0') + flaske(54, '2', V.l2, '#a58be0') + '<text x="54" y="470" text-anchor="middle" font-size="16" fill="' + (V.l1 || V.l2 ? '#f7c77d' : '#c4d1e6') + '">' + (V.l1 || V.l2 ? 'Fyld på' : 'i-DOS') + '</text>'
      + '<g class="krop">' + B0(176, 444, 44, 12, 4, '#2a3346') + B0(480, 444, 44, 12, 4, '#2a3346') + '<rect x="160" y="14" width="380" height="434" rx="20" fill="url(#hk)"></rect><path d="M160 98H540" stroke="#9aa8bf" stroke-width="2"></path>' + B0(176, 30, 96, 52, 8, '#dbe2ed', ' stroke="#a9b6ca" stroke-width="1.500"') + B0(196, 64, 56, 7, 3.5, '#a9b6ca') + '<text x="224" y="54" text-anchor="middle" font-size="16" font-weight="600" fill="#66758f">i-DOS</text><circle cx="310" cy="56" r="25" fill="url(#hr)" stroke="#8f9db4" stroke-width="1.500"></circle><path d="M310 38V48" stroke="' + (V.f || '#66758f') + '" stroke-width="5" stroke-linecap="round"></path>' + B0(352, 28, 172, 56, 10, '#060b15') + '<text class="t1" x="368" y="66" font-size="31" fill="' + V.tx + '"></text><text class="t2" data-w="96" data-s="17" x="512" y="63" text-anchor="end" font-size="17" fill="' + V.tx + '" opacity=".85"></text>'
      + '<circle cx="350" cy="270" r="158" fill="#c4cede"></circle>' + ringP(cx, cy, 150, 10, 1, V.f || 'none') + '<circle cx="350" cy="270" r="142" fill="' + (V.open ? '#5d6a82' : 'url(#hr)') + '"></circle><circle cx="350" cy="270" r="122" fill="#1b2333"></circle>' + tromle('h', cx, cy, 116, st)
      + (V.open ? '<g class="laage v"><ellipse cx="168" cy="270" rx="46" ry="140" fill="url(#hr)"></ellipse><ellipse cx="164" cy="270" rx="32" ry="114" fill="#a8c4e6" opacity=".75"></ellipse><path d="M146 200Q140 270 148 330" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".6"></path></g>' : '<rect x="466" y="244" width="20" height="52" rx="10" fill="#6d7b94"></rect>') + '</g>'
      + (st === 'run' ? '<g>' + boble(7, 556, 150, 110, 230, 'fri') + '</g>' : '') + (st === 'done' ? GLIM([[572, 150, 1], [612, 210, 0.7], [586, 268, 0.85]], '#86e0b4') : '') + '</svg>'; };
  /* Maskinen melder ikke selv faserne, så centrifugeringen er et skøn ud fra de sidste 10 minutter */
  kunst = (V) => { const spinP = /spin|drain|centrif/i.test(String(st(M.program) || '').split('.').pop().replace('rinsespindrain', '')); V.st = V.k === 'done' ? 'done' : V.aktiv ? (spinP || (V.min !== null && V.min <= 10) ? 'spin' : 'run') : V.k === 'plan' ? 'vent' : 'off'; V.l1 = on(M.dos[0]); V.l2 = on(M.dos[1]); V.sig = [V.l1, V.l2]; V.t1 = V.aktiv ? hm(V.min) : { done: 'Slut', klar: 'Klar', plan: 'Vent', fejl: 'Fejl' }[V.k] || '– –'; V.t2 = V.aktiv ? V.prog : ''; };
  chip = (V) => V.st === 'spin' && !V.pau ? 'Snart færdig' : '';
  bund = () => felter([M.fc[0], M.fc[1]]);
  }
  if (M.art === 'toer') {
  const B0 = (x, y, w, h, r, f, e) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + f + '"' + (e || '') + '></rect>', TX = (x, y, s, f, t, a, w) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '" font-size="' + s + '" font-weight="' + (w || 400) + '" fill="' + f + '">' + t + '</text>';
  const ringP = (cx, cy, r, w, p, f) => '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#2b3a56" stroke-width="' + w + '"></circle>' + (p ? '<circle class="pr" cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + f + '" stroke-width="' + w + '" stroke-linecap="round" pathLength="100" stroke-dasharray="' + p + ' 200" transform="rotate(-90 ' + cx + ' ' + cy + ')"></circle>' : '');
  const boble = (n, x, y, w, h, c) => Array.from({ length: n }, (_, i) => '<circle class="' + c + '" cx="' + (x + (i * 53) % w) + '" cy="' + (y + (i * 29) % h) + '" r="' + (3 + (i * 7) % 7) + '" style="animation-delay:-' + ((i * 0.47) % 4).toFixed(2) + 's"></circle>').join('');
  const pt = (r, a, x, y) => (x + Math.cos(a) * r).toFixed(1) + ' ' + (y + Math.sin(a) * r).toFixed(1);
  const troeje = (f, m) => '<path d="M-30 -22L-12 -30Q0 -20 12 -30L30 -22L40 0L26 8L22 -2V34H-22V-2L-26 8L-40 0z" fill="' + f + '"></path><path d="M-22 8H22" stroke="' + m + '" stroke-width="6"></path>', sok = (f, m) => '<path d="M-10 -28H10V4Q26 10 28 22Q26 32 8 30Q-10 26 -10 6z" fill="' + f + '"></path><path d="M-10 -20H10" stroke="' + m + '" stroke-width="6"></path>', haand = (f, m) => '<path d="M-34 -16Q-10 -28 8 -18T36 -14L30 18Q10 10 -6 18T-32 16z" fill="' + f + '"></path><path d="M-30 6Q-8 -4 8 6T32 6" stroke="' + m + '" stroke-width="5" fill="none"></path>', buks = (f) => '<path d="M-20 -32H20L26 32H6L0 -4L-6 32H-26z" fill="' + f + '"></path>';
  const TOEJ = [[troeje('#e8737d', '#f6b3b8'), -46, 44, -20, 1], [haand('#7fb8ff', '#d7e8ff'), 34, 58, 12, 1.05], [buks('#4f6fae'), 62, 20, 50, 0.9], [sok('#ffd166', '#fff0c2'), -4, 30, -35, 0.9], [haand('#86e0b4', '#d8f6e8'), -18, 72, -8, 1.1], [troeje('#cbb8f5', '#ece4ff'), 14, 6, 28, 0.8], [sok('#f3f6fb', '#e8737d'), -66, 10, 24, 0.8]];
  const tromle = (id, cx, cy, r, st) => { const k = r / 112; let hul = ''; for (const [q, n] of [[92, 26], [70, 20], [48, 14], [26, 8]]) for (let i = 0; i < n; i++) hul += '<circle cx="' + pt(q, i * 2 * Math.PI / n, 0, 0).replace(' ', '" cy="') + '" r="3.4"></circle>'; const vinge = [0, 1, 2].map((i) => '<path d="M-9 -110Q0 -78 9 -110z" transform="rotate(' + i * 120 + ')" fill="#8b98ae"></path>').join('');
    const spin = st === 'spin', toej = spin ? '<g class="ring1">' + TOEJ.concat(TOEJ).map((t, i) => '<g transform="rotate(' + i * 360 / 14 + ') translate(0 -78) scale(.72)">' + t[0] + '</g>').join('') + '</g>' : '<g class="tumle">' + TOEJ.map((t, i) => '<g transform="translate(' + t[1] + ' ' + t[2] + ') rotate(' + t[3] + ') scale(' + t[4] + ')"><g class="stk" style="animation-delay:-' + i * 0.31 + 's">' + t[0] + '</g></g>').join('') + '</g>';
    const boelge = (y, a) => { let d = 'M-360 ' + y; for (let x = -360; x < 360; x += 60) d += 'q15 ' + -a + ' 30 0t30 0'; return d + 'V130H-360z'; };
    return '<g transform="translate(' + cx + ' ' + cy + ') scale(' + k + ')"><defs><clipPath id="' + id + 'c"><circle r="112"></circle></clipPath><radialGradient id="' + id + 'd"><stop offset="0" stop-color="#7d8aa2"></stop><stop offset=".75" stop-color="#4c5870"></stop><stop offset="1" stop-color="#262f42"></stop></radialGradient><linearGradient id="' + id + 'g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".38"></stop><stop offset=".4" stop-color="#fff" stop-opacity=".04"></stop><stop offset="1" stop-color="#fff" stop-opacity="0"></stop></linearGradient></defs><g clip-path="url(#' + id + 'c)"><circle r="112" fill="url(#' + id + 'd)"></circle><g class="drej"><g fill="#1e2636">' + hul + '</g>' + vinge + '</g>' + (st === 'off' ? '' : toej) + (st === 'run' ? '<path class="b1" d="' + boelge(22, 13) + '" fill="#4f9cf0" opacity=".42"></path><path class="b2" d="' + boelge(32, 10) + '" fill="#8cc4ff" opacity=".4"></path><g fill="#ffffff" opacity=".9"><g class="skum">' + [[-78, 24, 14], [-56, 20, 17], [-32, 25, 13], [-10, 20, 16], [14, 24, 14], [36, 20, 17], [60, 24, 14], [82, 22, 13]].map((s) => '<circle cx="' + s[0] + '" cy="' + s[1] + '" r="' + s[2] + '" opacity=".78"></circle>').join('') + '</g></g>' + boble(9, -80, 46, 160, 50, 'bob') : '') + '<circle r="112" fill="url(#' + id + 'g)"></circle><path d="M-84 -52A98 98 0 0 1 -30 -94" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".5"></path></g></g>'; };
  const luftspor = (f) => '<g class="hvirvel" fill="none" stroke="' + f + '" stroke-width="7" stroke-linecap="round">' + [[92, 0, 1.5], [74, 2, 1.7], [56, 4.1, 1.6], [90, 3.3, 1.1], [38, 1.2, 1.9]].map((q) => '<path d="M' + pt(q[0], q[1], 0, 0) + 'A' + q[0] + ' ' + q[0] + ' 0 0 1 ' + pt(q[0], q[1] + q[2], 0, 0) + '" opacity=".55"></path>').join('') + '</g>';
  tegn = (V) => { const cx = 350, cy = 270, st = V.st, kor = st === 'dry' || st === 'cool', g = '#f7c77d', T = (x, y, t, w) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="16" fill="' + (w ? g : '#c4d1e6') + '">' + t + '</text>', R = (y, w) => '<rect x="4" y="' + y + '" width="112" height="70" rx="12" fill="#2c3c5a"' + (w ? ' stroke="' + g + '" stroke-width="3"' : '') + '></rect>';
    const fnug = '<g' + (V.fnug ? ' class="blink"' : '') + '>' + R(262, V.fnug) + '<path d="' + [0, 1, 2, 3, 4, 5, 6].map((i) => 'M' + (18 + i * 14) + ' 274V320').join('') + [0, 1, 2, 3].map((i) => 'M14 ' + (276 + i * 14) + 'H106').join('') + '" stroke="#8fa2bf" stroke-width="2" opacity=".8"></path>' + (V.fnug ? '<path d="M14 320Q20 292 38 300Q44 280 62 292Q78 278 86 298Q104 290 106 320z" fill="#c4cede" opacity=".9"></path>' : '') + T(60, 254, V.fnug ? 'Rens filter' : 'Fnugfilter', V.fnug) + '</g>';
    const tank = '<g' + (V.tank ? ' class="blink"' : '') + '>' + R(372, V.tank) + '<clipPath id="hv"><rect x="10" y="378" width="100" height="58" rx="8"></rect></clipPath><g clip-path="url(#hv)"><path class="b1" d="M-60 ' + (V.tank ? 386 : 418) + 'q15 -7 30 0t30 0t30 0t30 0t30 0t30 0V450H-60z" fill="#4f9cf0" opacity=".85"></path></g>' + T(60, 364, V.tank ? 'Tøm beholder' : 'Beholder', V.tank) + '</g>';
    let s = '<svg class="vm ' + st + (V.pau ? ' pau' : '') + '" viewBox="-14 0 700 474"><defs><linearGradient id="hk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef2f8"></stop><stop offset="1" stop-color="#b4c0d3"></stop></linearGradient><linearGradient id="hr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7f9fc"></stop><stop offset=".5" stop-color="#8f9db4"></stop><stop offset="1" stop-color="#d5dde9"></stop></linearGradient><radialGradient id="hw"><stop offset="0" stop-color="' + (V.f || '#000') + '" stop-opacity=".5"></stop><stop offset="1" stop-color="' + (V.f || '#000') + '" stop-opacity=".08"></stop></radialGradient><clipPath id="hg2"><circle cx="350" cy="270" r="116"></circle></clipPath></defs><ellipse cx="350" cy="456" rx="230" ry="12" fill="#070c16" opacity=".6"></ellipse>' + tank + fnug
      + '<g class="krop">' + B0(176, 444, 44, 12, 4, '#2a3346') + B0(480, 444, 44, 12, 4, '#2a3346') + '<rect x="160" y="14" width="380" height="434" rx="20" fill="url(#hk)"></rect><path d="M160 98H540" stroke="#9aa8bf" stroke-width="2"></path>' + B0(176, 30, 96, 52, 8, '#dbe2ed', ' stroke="#a9b6ca" stroke-width="1.500"') + '<path d="M224 38c7 9 10 14 10 19a10 10 0 0 1-20 0c0-5 3-10 10-19z" fill="none" stroke="#66758f" stroke-width="2.600"></path><circle cx="310" cy="56" r="25" fill="url(#hr)" stroke="#8f9db4" stroke-width="1.500"></circle><path d="M310 38V48" stroke="' + (V.f || '#66758f') + '" stroke-width="5" stroke-linecap="round"></path>' + B0(352, 28, 172, 56, 10, '#060b15') + '<text class="t1" x="368" y="66" font-size="31" fill="' + V.tx + '"></text><text class="t2" data-w="96" data-s="17" x="512" y="63" text-anchor="end" font-size="17" fill="' + V.tx + '" opacity=".85"></text>'
      + '<circle cx="350" cy="270" r="158" fill="#c4cede"></circle>' + ringP(cx, cy, 150, 10, 1, V.f || 'none') + '<circle cx="350" cy="270" r="142" fill="' + (V.open ? '#5d6a82' : 'url(#hr)') + '"></circle><circle cx="350" cy="270" r="122" fill="#1b2333"></circle>' + tromle('h', cx, cy, 116, st === 'off' ? 'off' : 'done');
    if (kor) s += '<g clip-path="url(#hg2)"><circle class="gloed" cx="350" cy="270" r="116" fill="url(#hw)"></circle><g transform="translate(350 270)">' + luftspor(st === 'dry' ? '#ffd08a' : '#cfe6ff') + '</g></g>';
    s += (V.open ? '<g class="laage h"><ellipse cx="532" cy="270" rx="46" ry="140" fill="url(#hr)"></ellipse><ellipse cx="536" cy="270" rx="32" ry="114" fill="#a8c4e6" opacity=".75"></ellipse><path d="M518 200Q512 270 520 330" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".6"></path></g>' : '<rect x="214" y="244" width="20" height="52" rx="10" fill="#6d7b94"></rect>') + '</g>';
    if (kor) s += '<g class="varme" fill="none" stroke="' + V.f + '" stroke-width="6" stroke-linecap="round">' + [576, 610, 644].map((x, i) => '<path style="animation-delay:-' + i * 0.9 + 's" d="M' + x + ' ' + (330 - i * 30) + 'q-14 -22 0 -44t0 -44"></path>').join('') + '</g>';
    if (st === 'done') s += GLIM([[626, 130, 1], [652, 190, 0.7], [634, 250, 0.85]], '#86e0b4');
    return s + '</svg>'; };
  const FASE = { drying: 'Tørrer', irondryreached: 'Tørrer', cupboarddryreached: 'Tørrer', cupboarddryplusreached: 'Tørrer', extradryreached: 'Tørrer', gentlydryreached: 'Tørrer', slightlydampreached: 'Tørrer', cleaningheatexchanger: 'Renser sig selv', coolingdown: 'Køler af', additionalcoolingdown: 'Køler af', cooldown: 'Køler af', guardingwrinkle: 'Holder krølfrit', heating: 'Varmer op', detectingload: 'Vejer tøjet', coldrefreshing: 'Opfrisker' };
  const TRIN = { irondryreached: 1, gentlydryreached: 1, cupboarddryreached: 2, cupboarddryplusreached: 2, extradryreached: 3 };
  kunst = (V) => { const fa = String(st(M.phase) || '').toLowerCase().split('.').pop().replace(/[^a-z]/g, ''); V.fase = V.k === 'run' ? FASE[fa] || '' : ''; V.fnug = on(M.fnug); V.tank = on(M.tank); V.sig = [V.fnug, V.tank]; V.st = V.k === 'done' ? 'done' : V.aktiv ? (/cool|cold/.test(fa) ? 'cool' : 'dry') : V.k === 'plan' ? 'vent' : 'off'; V.slutfase = V.st === 'cool' || fa === 'guardingwrinkle'; if (V.st === 'cool' && !V.pau) V.f = V.tx = '#8cc4ff';
    /* Fasen hopper lidt frem og tilbage undervejs, så det højeste trin i dette program gælder */
    const H = window.__hvTrin || (window.__hvTrin = {}); if (V.aktiv) { const s0 = V.start || 0; if (H.s && Math.abs(H.s - s0) > 1000 && V.p < 5) H.n = 0; H.s = s0; H.n = Math.max(H.n || 0, TRIN[fa] || 0); } else { H.n = 0; H.s = 0; } V.trin = H.n || 0;
    V.t1 = V.aktiv ? hm(V.min) : { done: 'Slut', klar: 'Klar', plan: 'Vent', fejl: 'Fejl' }[V.k] || '– –'; V.t2 = V.aktiv ? V.prog : ''; };
  chip = (V) => V.fase;
  bund = (V) => { if (!V.aktiv) return ''; const m = husk(M.maal, navnAf(M.maal)), i = { 'Strygetør': 1, 'Skånsom tør': 1, 'Skabstør': 2, 'Skabstør+': 2, 'Ekstra tør': 3 }[m]; return trin(['Våd', 'Strygetør', m === 'Skabstør+' ? 'Skabstør+' : 'Skabstør', 'Ekstra tør'], V.slutfase ? Math.max(V.trin, i || 2) : V.trin, i, 'o'); };
  }
  if (M.art === 'opv') {
  const B0 = (x, y, w, h, r, f, e) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + f + '"' + (e || '') + '></rect>', TX = (x, y, s, f, t, a, w) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '" font-size="' + s + '" font-weight="' + (w || 400) + '" fill="' + f + '">' + t + '</text>';
  const ringP = (cx, cy, r, w, p, f) => '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#2b3a56" stroke-width="' + w + '"></circle>' + (p ? '<circle class="pr" cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + f + '" stroke-width="' + w + '" stroke-linecap="round" pathLength="100" stroke-dasharray="' + p + ' 200" transform="rotate(-90 ' + cx + ' ' + cy + ')"></circle>' : '');
  const boble = (n, x, y, w, h, c) => Array.from({ length: n }, (_, i) => '<circle class="' + c + '" cx="' + (x + (i * 53) % w) + '" cy="' + (y + (i * 29) % h) + '" r="' + (3 + (i * 7) % 7) + '" style="animation-delay:-' + ((i * 0.47) % 4).toFixed(2) + 's"></circle>').join('');
  const taller = (x, y, k, v) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + v + ') scale(' + k + ')"><ellipse rx="15" ry="46" fill="#dfe7f3"></ellipse><ellipse cx="4" rx="11" ry="40" fill="#ffffff"></ellipse><ellipse cx="6" rx="6.500" ry="26" fill="#cfdaea"></ellipse></g>';
  const glas = (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M-14 -34H14L10 0Q0 5 -10 0z" fill="#cfe8ff" opacity=".55" stroke="#ffffff" stroke-width="2"></path><path d="M-7 -28L-5 -8" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"></path></g>', kop = (x, y, f) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M15 -22q15 0 15 9t-15 9" fill="none" stroke="' + f + '" stroke-width="5"></path><path d="M-16 -27H16V-6Q16 2 8 2H-8Q-16 2 -16 -6z" fill="' + f + '"></path><path d="M-10 -21V-8" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".5"></path></g>';
  const gryde = (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M-40 -34H40V-8Q40 2 30 2H-30Q-40 2 -40 -8z" fill="#8f9db4"></path><rect x="-45" y="-41" width="90" height="9" rx="4" fill="#c4cede"></rect><path d="M-46 -22h-10M46 -22h10" stroke="#4a566e" stroke-width="7" stroke-linecap="round"></path><path d="M-28 -24V-10" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".5"></path></g>';
  const kurv = (y, h) => '<g fill="none" stroke="#aebbd0" stroke-width="3" stroke-linecap="round" opacity=".85"><path d="M-164 ' + (y - h) + 'V' + y + 'H164V' + (y - h) + 'M-164 ' + (y - h) + 'H164"></path><path stroke-width="2" d="' + Array.from({ length: 11 }, (_, i) => 'M' + (-140 + i * 28) + ' ' + (y - h) + 'V' + y).join('') + '"></path></g><circle cx="-150" cy="' + (y + 6) + '" r="6" fill="#6d7b94"></circle><circle cx="150" cy="' + (y + 6) + '" r="6" fill="#6d7b94"></circle>';
  const arm = (y, n, id, vand, f, forsk) => '<g transform="translate(0 ' + y + ')">' + (vand ? '<g fill="none" stroke="' + f + '" stroke-width="4" stroke-linecap="round">' + Array.from({ length: 9 }, (_, i) => { const x = -128 + i * 32, d = x * 0.22; return '<path class="straale" style="animation-delay:-' + ((i * 0.37 + forsk) % 1.1).toFixed(2) + 's" d="M' + x + ' -8q' + (d * 0.4).toFixed(1) + ' ' + (-n * 0.3).toFixed(1) + ' ' + d.toFixed(1) + ' ' + (-n * 0.55).toFixed(1) + '"></path>'; }).join('') + '</g>' : '') + '<g class="' + (vand ? 'sproejt' : '') + '" style="animation-delay:-' + forsk + 's"><rect x="-134" y="-6" width="268" height="11" rx="5.500" fill="#6d7b94"></rect><g fill="#dfe7f3">' + [-116, -84, -52, 52, 84, 116].map((x) => '<circle cx="' + x + '" cy="-1" r="3"></circle>').join('') + '</g></g><circle r="11" fill="#c4cede"></circle><circle r="5" fill="#6d7b94"></circle></g>';
  const opIndre = (id, st) => { const vand = st === 'vask' || st === 'skyl', f = st === 'vask' ? '#9fd4ff' : '#d3f1ff';
    let s = '<path d="M0 6V24" stroke="#6d7b94" stroke-width="8"></path>' + (st === 'off' ? '' : glas(-138, 128) + glas(-104, 128) + glas(-70, 128) + kop(-28, 126, '#e8737d') + kop(24, 126, '#ffd166') + kop(76, 126, '#7fb8ff') + glas(130, 128)) + kurv(134, 34) + arm(160, 80, id, vand, f, 0.2);
    s += (st === 'off' ? '' : [-142, -118, -94, -70, -46, -22].map((x, i) => taller(x, 246, 0.98 - (i % 2) * 0.05, 10)).join('') + gryde(62, 290) + '<g transform="translate(142 288)"><path d="M-14 -34L-17 -62M-4 -34V-70M7 -34L11 -60" stroke="#dfe7f3" stroke-width="5" stroke-linecap="round"></path><ellipse cx="-17" cy="-66" rx="6" ry="9" fill="#dfe7f3"></ellipse><path d="M6 -72h10M8 -72v12h7v-12" stroke="#dfe7f3" stroke-width="3" fill="none"></path><rect x="-20" y="-36" width="40" height="38" rx="5" fill="#4a566e"></rect></g>') + kurv(294, 40) + arm(316, 130, id, vand, f, 0.6);
    if (st === 'vask') s += '<g class="skum2" fill="#fff" opacity=".85">' + Array.from({ length: 15 }, (_, i) => '<circle cx="' + (-168 + i * 24) + '" cy="' + (334 - (i % 3) * 4) + '" r="' + (11 + (i * 5) % 7) + '" opacity=".8"></circle>').join('') + '</g>';
    if (vand) s += '<g fill="' + f + '">' + Array.from({ length: 12 }, (_, i) => '<path class="dryp" style="animation-delay:-' + (i * 0.43 % 2.4).toFixed(2) + 's" transform="translate(' + (-160 + (i * 83) % 320) + ' ' + (30 + (i * 47) % 150) + ')" d="M0 -8q6 8 6 12a6 6 0 0 1-12 0q0-4 6-12z"></path>').join('') + '</g>';
    if (st === 'toer') s += '<g class="sky3" fill="url(#' + id + 'dp)">' + Array.from({ length: 14 }, (_, i) => '<circle style="animation-delay:-' + (i * 0.53 % 5).toFixed(2) + 's" cx="' + (-150 + (i * 71) % 300) + '" cy="' + (300 - (i * 61) % 210) + '" r="' + (44 + (i * 11) % 28) + '"></circle>').join('') + '</g>';
    if (st === 'done') s += '<g class="glim" fill="#ffffff">' + [[-120, 82, 0.6], [30, 88, 0.55], [-60, 214, 0.8], [78, 244, 0.7], [120, 92, 0.6]].map((c) => '<path transform="translate(' + c[0] + ' ' + c[1] + ') scale(' + c[2] + ')" d="M0 -18Q3 -3 18 0Q3 3 0 18Q-3 3 -18 0Q-3 -3 0 -18z"></path>').join('') + '</g>';
    return s; };
  const beholder = (id, y, navn, lav, tegn) => { const c = lav ? '#f7c77d' : '#8fa2bf'; return '<g' + (lav ? ' class="blink"' : '') + '><rect x="14" y="' + y + '" width="92" height="104" rx="14" fill="#22304a" stroke="' + (lav ? '#f7c77d' : '#4a6a94') + '" stroke-width="3"' + (lav ? ' stroke-dasharray="9 7"' : '') + '></rect><rect x="8" y="' + (y - 6) + '" width="104" height="16" rx="7" fill="' + c + '"></rect>' + (lav ? '' : '<rect x="20" y="' + (y + 34) + '" width="80" height="64" rx="9" fill="' + (tegn === 'salt' ? '#dfe7f3' : '#4f9cf0') + '" opacity=".92"></rect>') + (tegn === 'salt' ? '<g fill="' + (lav ? '#f7c77d' : '#7d8ca8') + '">' + [[42, 52], [60, 44], [78, 54], [50, 66], [70, 68]].map((q) => '<rect x="' + (q[0] - 4) + '" y="' + (y + q[1] - 4) + '" width="8" height="8" rx="1.500" transform="rotate(20 ' + q[0] + ' ' + (y + q[1]) + ')"></rect>').join('') + '</g>' : '<path transform="translate(60 ' + (y + 58) + ')" d="M0 -19Q3 -3 19 0Q3 3 0 19Q-3 3 -19 0Q-3 -3 0 -19z" fill="' + (lav ? '#f7c77d' : '#ffffff') + '"></path>') + TX(60, y + 91, lav === 1 ? 14.5 : 16, lav ? '#f7c77d' : tegn === 'salt' ? '#22304a' : '#ffffff', lav === 2 ? 'Tom' : lav ? 'Næsten tom' : 'Fuld', 'middle', 600) + TX(60, y + 126, 16, lav ? '#f7c77d' : '#c4d1e6', navn) + '</g>'; };
  tegn = (V) => { const st = V.st, X0 = 156, X1 = 576, W = 420, Y0 = 12, Y1 = V.open ? 400 : 450, cx = 366, gx = 182, gw = 368, gy = 96, gh = Y1 - 20 - gy, k = gh / 336, F2 = { vask: ['#2b4a74', '#142744'], skyl: ['#275466', '#12303c'], toer: ['#5a4030', '#2e211c'], done: ['#33584c', '#182e29'] }[st] || ['#1b2436', '#0d1320'];
    let s = '<svg class="vm op ' + st + (V.pau ? ' pau' : '') + '" viewBox="0 0 700 474"><defs><linearGradient id="hk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef2f8"></stop><stop offset="1" stop-color="#b4c0d3"></stop></linearGradient><linearGradient id="hi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + F2[0] + '"></stop><stop offset="1" stop-color="' + F2[1] + '"></stop></linearGradient><linearGradient id="hv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb45c" stop-opacity="0"></stop><stop offset="1" stop-color="#ffb45c" stop-opacity=".4"></stop></linearGradient><radialGradient id="hdp"><stop offset="0" stop-color="#fff"></stop><stop offset=".45" stop-color="#fff" stop-opacity=".55"></stop><stop offset="1" stop-color="#fff" stop-opacity="0"></stop></radialGradient><clipPath id="hc"><rect x="' + gx + '" y="' + gy + '" width="' + gw + '" height="' + gh + '" rx="14"></rect></clipPath></defs><ellipse cx="366" cy="' + (V.open ? 408 : 456) + '" rx="231" ry="11" fill="#070c16" opacity=".6"></ellipse>' + beholder('h', 170, 'Afspænding', V.glans, 'glans') + beholder('h', 316, 'Salt', V.salt, 'salt');
    s += '<rect x="156" y="12" width="420" height="' + (Y1 - 12) + '" rx="18" fill="url(#hk)"></rect>' + B0(170, 24, 392, 54, 11, '#060b15') + '<text class="t1" x="190" y="61" font-size="28" fill="' + V.tx + '"></text><text class="t2" data-w="190" data-s="19" x="542" y="59" text-anchor="end" font-size="19" fill="' + V.tx + '"></text><rect x="' + (gx - 7) + '" y="' + (gy - 7) + '" width="' + (gw + 14) + '" height="' + (gh + 14) + '" rx="20" fill="#1b2333"></rect><g clip-path="url(#hc)"><rect x="' + gx + '" y="' + gy + '" width="' + gw + '" height="' + gh + '" fill="url(#hi)"></rect>' + (st === 'toer' ? '<rect class="gloed" x="' + gx + '" y="' + (gy + gh * 0.5) + '" width="' + gw + '" height="' + gh * 0.5 + '" fill="url(#hv)"></rect>' : '') + '<g transform="translate(366 96) scale(' + (k * (V.open ? 1.14 : 1)).toFixed(3) + ' ' + k.toFixed(3) + ')">' + opIndre('h', st) + '</g>' + (V.open ? '' : '<path d="M222 96L122 ' + (gy + gh) + 'H232L332 96z" fill="#fff" opacity=".06"></path>') + '</g>';
    if (V.f) s += '<rect x="' + (gx - 3) + '" y="' + (gy - 3) + '" width="' + (gw + 6) + '" height="' + (gh + 6) + '" rx="17" fill="none" stroke="#2b3a56" stroke-width="6"></rect><path class="pr" pathLength="100" stroke-dasharray="0 200" d="M366 93H' + (gx + gw - 14) + 'a17 17 0 0 1 17 17V' + (gy + gh - 14) + 'a17 17 0 0 1 -17 17H' + (gx + 14) + 'a17 17 0 0 1 -17 -17V' + (gy + 14) + 'a17 17 0 0 1 17 -17z" fill="none" stroke="' + V.f + '" stroke-width="6" stroke-linecap="round"></path>';
    if (V.open) s += '<g class="laage n"><path d="M164 392H568L602 450Q604 464 590 464H142Q128 464 130 450z" fill="#c4cede"></path><path d="M190 404H542L562 446H170z" fill="#8f9db4"></path><rect x="332" y="412" width="68" height="26" rx="7" fill="#dfe7f3"></rect></g>';
    if (st === 'toer') s += '<g class="varme" fill="none" stroke="#ffb45c" stroke-width="6" stroke-linecap="round">' + [606, 636, 666].map((x, i) => '<path style="animation-delay:-' + i * 0.9 + 's" d="M' + x + ' ' + (320 - i * 26) + 'q-12 -20 0 -40t0 -40"></path>').join('') + '</g>';
    if (st === 'vask') s += '<g>' + boble(6, 600, 190, 80, 200, 'fri') + '</g>';
    return s + '</svg>'; };
  const NR = { prerinse: 0, mainwash: 1, finalrinse: 2, drying: 3 };
  kunst = (V) => { const fa = String(st(M.phase) || '').toLowerCase().split('.').pop().replace(/[^a-z]/g, ''); V.nr = V.aktiv ? NR[fa] ?? -1 : -1; V.fase = V.k === 'run' ? ['Forskyller', 'Vasker', 'Skyller', 'Tørrer'][V.nr] || '' : ''; V.st = V.k === 'done' ? 'done' : V.aktiv ? ['skyl', 'vask', 'skyl', 'toer'][V.nr] || 'vask' : V.k === 'plan' ? 'vent' : 'off'; if (V.k === 'run' && V.st === 'toer') V.f = V.tx = '#ffb45c'; if (V.k === 'run' && V.nr === 2) V.f = V.tx = '#8fe0f2';
    const lav = (id) => { const v = String(st(id) || '').toLowerCase().split('.').pop(); return v === 'empty' ? 2 : v === 'nearly_empty' ? 1 : 0; }; V.salt = lav(M.salt); V.glans = lav(M.glans); V.sig = [V.salt, V.glans];
    V.t1 = V.aktiv ? hm(V.min) : { done: 'Færdig', klar: 'Klar', plan: 'Udskudt', fejl: 'Fejl', off: 'Slukket' }[V.k] || '– –'; V.t2 = V.aktiv ? V.prog : V.k === 'done' ? V.slut : ''; };
  chip = (V) => V.fase;
  bund = (V) => V.aktiv ? trin(['Forskyl', 'Vask', 'Skyl', 'Tørring'], V.nr, -1, V.st === 'toer' ? 'o' : 'b') : '';
  }
  if (M.art === 'ovn' || M.art === 'damp') {
  const B0 = (x, y, w, h, r, f, e) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + f + '"' + (e || '') + '></rect>', TX = (x, y, s, f, t, a, w) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '" font-size="' + s + '" font-weight="' + (w || 400) + '" fill="' + f + '">' + t + '</text>';
  const ringP = (cx, cy, r, w, p, f) => '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#2b3a56" stroke-width="' + w + '"></circle>' + (p ? '<circle class="pr" cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + f + '" stroke-width="' + w + '" stroke-linecap="round" pathLength="100" stroke-dasharray="' + p + ' 200" transform="rotate(-90 ' + cx + ' ' + cy + ')"></circle>' : '');
  const boble = (n, x, y, w, h, c) => Array.from({ length: n }, (_, i) => '<circle class="' + c + '" cx="' + (x + (i * 53) % w) + '" cy="' + (y + (i * 29) % h) + '" r="' + (3 + (i * 7) % 7) + '" style="animation-delay:-' + ((i * 0.47) % 4).toFixed(2) + 's"></circle>').join('');
  const bolle = (x, y, k, c, i) => '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><g class="haev" style="animation-delay:-' + i * 0.7 + 's"><path d="M-46 14Q-50 -26 0 -34Q50 -26 46 14Q44 22 0 22T-46 14z" fill="' + c + '"></path><path d="M-36 -6Q-26 -24 0 -27" stroke="#fff3d6" stroke-width="5" stroke-linecap="round" fill="none" opacity=".45"></path><path d="M-16 -22L10 -4M4 -26L26 -10" stroke="#8a4f1d" stroke-width="4" stroke-linecap="round" opacity=".55"></path></g></g>';
  const kaal = (x, y, k) => '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><path d="M-6 26L-8 0H8L6 26z" fill="#a7cf7a"></path>' + [[-16, -6, 15], [14, -8, 16], [0, -20, 17], [-24, 4, 11], [24, 4, 11], [0, 0, 14]].map((c, i) => '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="' + ['#4c9a4e', '#57a857', '#6abb62', '#458f49', '#4f9f50', '#5fb05b'][i] + '"></circle>').join('') + '</g>';
  const laks = (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M-70 14Q-74 -22 -30 -24Q30 -30 66 -10Q78 4 66 16Q10 26 -70 14z" fill="#f2906c"></path><path d="M-46 -18Q-34 0 -46 14M-18 -23Q-4 -2 -18 18M12 -23Q26 -2 12 19M40 -18Q52 0 42 16" stroke="#ffd2bd" stroke-width="4" fill="none" stroke-linecap="round"></path></g>', gulerod = (x, y, r) => '<path transform="translate(' + x + ' ' + y + ') rotate(' + r + ')" d="M-34 0Q-30 -9 -20 -9L34 -2Q38 0 34 3L-20 9Q-30 9 -34 0z" fill="#ff9a3c"></path>';
  const D = (M.art === 'damp');
  tegn = (V) => { const st = V.st, X0 = D ? 124 : 56, X1 = 644, Y0 = D ? 48 : 14, Y1 = V.open ? 372 : D ? 420 : 452, W = X1 - X0, cx = (X0 + X1) / 2, gy = Y0 + 122, gh = Y1 - 26 - gy, gx = X0 + 44, gw = W - 88, f = V.f, I = { steam: ['#5f8f9e', '#1b3640'], heat: ['#d4722a', '#4a1c0c'], done: ['#a86a32', '#3a2011'], warm: ['#5a2a20', '#24110f'] }[st] || ['#1b2331', '#0b0f18'];
    let s = '<svg class="vm ov ' + st + (V.pau ? ' pau' : '') + '" viewBox="0 0 700 474"><defs><linearGradient id="hk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4252"></stop><stop offset=".25" stop-color="#1f2531"></stop><stop offset="1" stop-color="#141923"></stop></linearGradient><linearGradient id="hh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef2f8"></stop><stop offset="1" stop-color="#8f9db4"></stop></linearGradient><radialGradient id="hi" cx=".5" cy=".55" r=".75"><stop offset="0" stop-color="' + I[0] + '"></stop><stop offset="1" stop-color="' + I[1] + '"></stop></radialGradient><radialGradient id="hgl"><stop offset=".45" stop-color="' + (f || '#000') + '" stop-opacity=".42"></stop><stop offset="1" stop-color="' + (f || '#000') + '" stop-opacity="0"></stop></radialGradient><radialGradient id="hdp"><stop offset="0" stop-color="#fff"></stop><stop offset=".45" stop-color="#fff" stop-opacity=".55"></stop><stop offset="1" stop-color="#fff" stop-opacity="0"></stop></radialGradient><clipPath id="hc"><rect x="' + gx + '" y="' + gy + '" width="' + gw + '" height="' + gh + '" rx="16"></rect></clipPath></defs><ellipse cx="' + cx + '" cy="' + (Y1 + 8) + '" rx="' + W * 0.52 + '" ry="11" fill="#070c16" opacity=".6"></ellipse>';
    if (['steam', 'heat', 'done'].includes(st)) s += '<ellipse class="gloed" cx="' + cx + '" cy="' + (gy + gh / 2) + '" rx="' + Math.min(W * 0.62, cx, 700 - cx) + '" ry="' + Math.min(gh * 0.95, gy + gh / 2) + '" fill="url(#hgl)"></ellipse>';
    s += '<rect x="' + X0 + '" y="' + Y0 + '" width="' + W + '" height="' + (Y1 - Y0) + '" rx="18" fill="url(#hk)" stroke="#4a566e" stroke-width="2"></rect>' + B0(X0 + 14, Y0 + 12, W - 28, 66, 12, '#060b15') + '<circle cx="' + cx + '" cy="' + (Y0 + 45) + '" r="27" fill="#0c1526" stroke="#26344e" stroke-width="5"></circle><circle class="pr" cx="' + cx + '" cy="' + (Y0 + 45) + '" r="27" fill="none" stroke="' + (f || 'none') + '" stroke-width="5" stroke-linecap="round" pathLength="100" stroke-dasharray="0 200" transform="rotate(-90 ' + cx + ' ' + (Y0 + 45) + ')"></circle><text class="t3" x="' + cx + '" y="' + (Y0 + 52) + '" text-anchor="middle" font-size="19" font-weight="500" fill="' + V.tx + '"></text><text class="t1" data-w="' + (W / 2 - 80) + '" data-s="27" x="' + (X0 + 40) + '" y="' + (Y0 + 54) + '" font-size="27" fill="' + V.tx + '"></text><text class="t2" data-w="' + (W / 2 - 80) + '" data-s="27" x="' + (X1 - 40) + '" y="' + (Y0 + 54) + '" text-anchor="end" font-size="27" fill="' + V.tx + '"></text>'
      + (V.open ? '' : '<rect x="' + (gx - 4) + '" y="' + (Y0 + 92) + '" width="' + (gw + 8) + '" height="14" rx="7" fill="url(#hh)"></rect>') + '<rect x="' + (gx - 8) + '" y="' + (gy - 8) + '" width="' + (gw + 16) + '" height="' + (gh + 16) + '" rx="22" fill="#05080f"></rect><g clip-path="url(#hc)"><rect x="' + gx + '" y="' + gy + '" width="' + gw + '" height="' + gh + '" fill="url(#hi)"></rect>';
    const vf = { heat: '#ff7a33', warm: '#a63c26' }[st] || '#2b3850', zig = (y) => { let d = 'M' + (gx + 44) + ' ' + y; const n = Math.floor((gw - 88) / 40); for (let i = 0; i < n; i++) d += 'q10 ' + (i % 2 ? 13 : -13) + ' 20 0t20 0'; return d; };
    if (!D || st === 'heat') s += '<g class="' + (st === 'heat' ? 'gloed' : '') + '" fill="none" stroke="' + vf + '" stroke-width="' + (D ? 5 : 7) + '" stroke-linecap="round"><path d="' + zig(gy + (D ? 15 : 20)) + '"></path>' + (D ? '' : '<path d="' + zig(gy + gh - 16) + '"></path>') + '</g>';
    if (st !== 'warm') s += '<g transform="translate(' + cx + ' ' + (gy + gh * 0.36) + ')"><circle r="' + (D ? 34 : 46) + '" fill="#000" opacity=".28"></circle><g class="blad" fill="' + (st === 'off' || st === 'vent' ? '#3a465e' : '#e8d6c4') + '" opacity=".55">' + [0, 72, 144, 216, 288].map((a) => '<path transform="rotate(' + a + ') scale(' + (D ? 0.72 : 1) + ')" d="M0 0Q-13 -22 0 -40Q17 -32 10 -10z"></path>').join('') + '</g></g>';
    const ry = gy + gh - (D ? 34 : 52), brun = st === 'done' ? '#d08a3c' : '#e3a856', z = D || V.open ? 0.74 : 1;
    if (V.mad) s += (V.mad === 'damp' ? laks(cx - 40, ry - 20) + kaal(cx + 78, ry - 26, 1.05) + kaal(cx + 132, ry - 20, 0.8) + gulerod(cx - 146, ry - 12, -8) + gulerod(cx - 138, ry - 24, 10) : [[-156, 0.92, 0], [-54, 1.02, 1], [54, 0.98, 2], [156, 0.92, 3]].map((q) => bolle(cx + q[0] * (D ? 0.8 : 1), ry - 21 * z, q[1] * z, brun, q[2])).join('')) + B0(cx - (D ? 196 : 224), ry - 2, D ? 392 : 448, 9, 4, '#20283a');
    s += '<path d="M' + gx + ' ' + (ry + 10) + 'H' + (gx + gw) + '" stroke="#9aa8bf" stroke-width="4" opacity=".7"></path>';
    if (st === 'steam') s += '<g class="sky3" fill="url(#hdp)">' + Array.from({ length: 16 }, (_, i) => '<circle style="animation-delay:-' + (i * 0.53 % 5).toFixed(2) + 's" cx="' + (gx + 30 + (i * 71) % (gw - 50)) + '" cy="' + (gy + gh - 30 - (i * 23) % 40) + '" r="' + (40 + (i * 11) % 30) + '"></circle>').join('') + '</g><g fill="#dff3f8" opacity=".55">' + Array.from({ length: 9 }, (_, i) => '<path class="draab" style="animation-delay:-' + (i * 0.8 % 4).toFixed(1) + 's" transform="translate(' + (gx + 26 + (i * 97) % (gw - 50)) + ' ' + (gy + 24 + (i * 31) % 90) + ')" d="M0 -8q6 8 6 12a6 6 0 0 1-12 0q0-4 6-12z"></path>').join('') + '</g>';
    if (st === 'heat') s += '<g class="varme ind" fill="none" stroke="#ffd2a0" stroke-width="5" stroke-linecap="round">' + [0, 1, 2, 3, 4].map((i) => '<path style="animation-delay:-' + i * 0.6 + 's" d="M' + (gx + 60 + i * (gw - 120) / 4) + ' ' + (gy + gh - 90) + 'q-10 -15 0 -30t0 -30"></path>').join('') + '</g>';
    s += (V.open ? '' : '<path d="M' + (gx + 30) + ' ' + gy + 'L' + (gx - 40) + ' ' + (gy + gh) + 'H' + (gx + 60) + 'L' + (gx + 130) + ' ' + gy + 'z" fill="#fff" opacity=".07"></path>') + '</g>';
    if (V.open) s += '<g class="laage n"><path d="M' + (gx - 8) + ' 352H' + (gx + gw + 8) + 'L' + (gx + gw + 46) + ' 448Q' + (gx + gw + 48) + ' 462 ' + (gx + gw + 34) + ' 462H' + (gx - 34) + 'Q' + (gx - 48) + ' 462 ' + (gx - 46) + ' 448z" fill="#2b3342" stroke="#56637c" stroke-width="2"></path><path d="M' + (gx + 26) + ' 366H' + (gx + gw - 26) + 'L' + (gx + gw - 4) + ' 436H' + (gx + 4) + 'z" fill="' + (st === 'off' ? '#4a566e' : '#c98a4c') + '" opacity=".28"></path><rect x="' + (gx + 10) + '" y="452" width="' + (gw - 20) + '" height="12" rx="6" fill="url(#hh)"></rect></g>';
    if (st === 'done') s += '<g class="varme" fill="none" stroke="#e8f3ee" stroke-width="7" stroke-linecap="round">' + [0, 1, 2].map((i) => '<path style="animation-delay:-' + i * 0.9 + 's" d="M' + (cx - 90 + i * 90) + ' ' + (gy + 60) + 'q-14 -20 0 -40t0 -40"></path>').join('') + '</g>';
    if (st === 'warm') s += '<g class="blink" transform="translate(' + cx + ' ' + (gy + gh * 0.45) + ')"><path d="M0 -34L38 30H-38z" fill="none" stroke="#f7c77d" stroke-width="6" stroke-linejoin="round"></path><path d="M0 -10V10M0 20V20.500" stroke="#f7c77d" stroke-width="6" stroke-linecap="round"></path></g>';
    if (D) { const g = '#f7c77d', t = V.tom, T = (y, z, c, x, w) => '<text x="54" y="' + y + '" text-anchor="middle" font-size="' + z + '" font-weight="' + w + '" fill="' + c + '">' + x + '</text>'; s += '<g><rect x="12" y="196" width="84" height="196" rx="16" fill="#22304a" stroke="' + (t ? g : '#4a6a94') + '" stroke-width="3"' + (t ? ' stroke-dasharray="9 7"' : '') + '></rect><rect x="4" y="186" width="100" height="18" rx="7" fill="' + (t ? g : '#8fa2bf') + '"></rect><path d="M34 186q0 -14 20 -14t20 14" fill="none" stroke="' + (t ? g : '#8fa2bf') + '" stroke-width="6"></path>' + (t ? '<path d="M54 262c12 15 18 24 18 33a18 18 0 0 1-36 0c0-9 6-18 18-33z" fill="none" stroke="' + g + '" stroke-width="4"></path>' + T(356, 18, g, V.ude ? 'Taget ud' : 'Tom', 600) : '<clipPath id="ht"><rect x="17" y="201" width="74" height="186" rx="12"></rect></clipPath><g clip-path="url(#ht)"><path class="b1" d="M-60 246q15 -8 30 0t30 0t30 0t30 0t30 0t30 0t30 0V400H-60z" fill="#4f9cf0" opacity=".9"></path></g><path d="M54 268c12 15 18 24 18 33a18 18 0 0 1-36 0c0-9 6-18 18-33z" fill="#ffffff" opacity=".9"></path>' + T(356, 18, '#ffffff', 'OK', 600)) + T(416, 16, t ? g : '#c4d1e6', 'Vandtank', 400) + '</g>'; }
    return s + '</svg>'; };
  kunst = (V) => { const ps = String(st(M.program) || '').toLowerCase(), damp = D && /steam|damp|proving|defrost|reheat/.test(ps), rens = /clean|pyro|descal/.test(ps), vt = M.vand ? String(st(M.vand) || '').toLowerCase().split('.').pop() : ''; V.set = tal(M.set); V.ude = vt === 'unplugged'; V.tom = vt === 'empty' || V.ude;
    /* Føleren i ovnen melder kun af og til. Den bruges kun, hvis den har flyttet sig, siden programmet gik i gang */
    const tS = S(M.temp), t = tal(M.temp), live = V.k === 'run' && t !== null && Date.parse(tS.last_changed) > (V.start || 0) + 60000; V.temp = live ? Math.round(t) : null; V.op = live && V.set && t < V.set - 3; V.gaaet = min(M.brugt);
    if (V.aktiv) ovnHusk(M.k, V.set); const o = ovnVarm(M.k); if (o && ['off', 'klar', 'vaek'].includes(V.k)) { V.varm = o; V.f = V.tx = '#f08a6a'; }
    V.st = V.k === 'done' ? 'done' : V.aktiv ? (damp ? 'steam' : 'heat') : V.k === 'plan' ? 'vent' : V.varm ? 'warm' : 'off'; V.mad = rens ? '' : V.st === 'steam' || V.st === 'done' && D ? 'damp' : V.aktiv || V.k === 'done' || V.k === 'plan' ? 'brod' : ''; if (V.st === 'steam' && V.k === 'run') V.f = V.tx = '#7fd6e8'; if (V.op) V.p = Math.max(1, Math.min(100, t / V.set * 100));
    V.sig = [V.tom, V.ude, V.mad]; V.t1 = V.aktiv ? V.prog : V.varm ? 'Pas på' : { done: 'Færdig', klar: 'Klar', plan: 'Udskudt', fejl: 'Fejl', off: 'Slukket' }[V.k] || '– –'; V.t3 = V.aktiv ? (V.set ? Math.round(V.set) + '°' : '') : V.k === 'done' ? '✓' : V.varm ? '!' : ''; V.t2 = V.aktiv ? (V.min ? hm(V.min) : '') : V.k === 'done' ? V.slut : V.varm ? 'Varm' : ''; };
  chip = (V) => V.op ? 'Varmer op' : V.st === 'steam' && V.k === 'run' ? 'Damper' : V.varm ? 'Pas på' : '';
  bund = (V) => { const l = []; if (V.aktiv) { l.push(['Program', V.prog || '—']); if (V.set) l.push(['Temperatur', Math.round(V.set) + '°']); } const e = tal(M.aeg), pr = tal(M.spyd); if (on(M.aegGaaet)) l.push(['Æggeur', 'Tiden er gået', 'gul']); else if (e) l.push(['Æggeur', sek(e)]); if (pr !== null) l.push(['Stegetermometer', Math.round(pr) + '°']); return l.length ? '<div class="ak-f">' + l.map((x) => felt(...x)).join('') + '</div>' : ''; };
  const stor = (V) => V.op ? [V.temp + '°', 'på vej mod ' + Math.round(V.set) + '°'] : V.aktiv && !V.min ? [V.set ? Math.round(V.set) + '°' : 'Tændt', V.gaaet ? 'har kørt i ' + dur(V.gaaet) : 'uden sluttid'] : V.varm ? ['Slukket', 'Var ' + Math.round(V.varm.set) + '° for ' + V.varm.m + ' min siden'] : null;
  }

  /* Hvad laver maskinen? */
  const laes = () => { const V = { open: on(M.door) }, raa = String(st(M.op) ?? '').toLowerCase().split('.').pop().replace(/[_\s-]/g, ''), fin = on(M.fin);
    V.k = ['run', 'running'].includes(raa) ? 'run' : ['pause', 'paused'].includes(raa) ? 'pause' : raa === 'delayedstart' ? 'plan' : ['error', 'failed', 'failure', 'aborting', 'actionrequired'].includes(raa) ? 'fejl' : raa === 'finished' || ['inactive', 'ready'].includes(raa) && fin ? 'done' : raa === 'ready' ? 'klar' : raa === 'inactive' ? 'off' : 'vaek';
    V.afbryder = raa === 'aborting'; V.aktiv = V.k === 'run' || V.k === 'pause'; V.pau = V.k === 'pause'; V.min = min(M.rem); V.start = Date.parse(S(M.op)?.last_changed) || 0; V.prog = V.aktiv || V.k === 'plan' ? navnAf(M.program) || navnAf(M.sel) || '' : '';
    const sl = fin ? S(M.fin).last_changed : S(M.op)?.last_changed; V.slutD = sl ? dag(sl) : ''; V.slut = sl ? kl(sl) : '';
    /* Fremdrift: maskinens egen værdi. Melder den 0, regnes den ud fra tid brugt og tid tilbage */
    if (V.aktiv) { const p = tal(M.prg) ?? 0, m = V.min, b = (Date.now() - V.start) / 6e4, tot = min(M.total); let a = 0, c = 0; if (m !== null && V.k === 'run' && b > 0) a = b / (b + m) * 100; if (m !== null && tot > m) c = (tot - m) / tot * 100;
      const G = window.__hvProg || (window.__hvProg = {}); G[M.op] = Math.max(G[M.op] || 0, p, a, c); V.p = Math.max(1, Math.min(100, G[M.op])); if (m === null && !p) V.p = 0; } else { if (window.__hvProg) delete window.__hvProg[M.op]; V.p = V.k === 'done' ? 100 : 0; }
    V.f = { run: M.farve, pause: '#f7c77d', plan: '#a9cdfb', done: '#86e0b4', fejl: '#f3b0a5' }[V.k] || ''; V.tx = V.f || '#7f90ad'; V.bad = V.k === 'vaek';
    kunst(V); return V; };

  /* Højre side: program, indstillinger og knapper */
  const P = window.__hvPend || (window.__hvPend = {}), venter = (id) => P[id] && Date.now() - P[id].t < 6000 ? P[id] : null;
  const vent = (id) => el._v && el._v[id] > Date.now();
  const erTaendt = () => { const r = String(st(M.op) ?? '').toLowerCase(); if (!M.power) return !['off', 'unavailable', 'unknown', ''].includes(r); return !['off', 'standby', 'mainsoff', 'unavailable', 'unknown', ''].includes(String(st(M.power) ?? '').toLowerCase().split('.').pop()); };
  const panel = (V) => { const pr = S(M.sel), taendt = erTaendt(), i = V.k === 'run' || V.k === 'plan', valg = (pr?.attributes?.options || []).filter((o) => o && !/^(unknown|none)$/i.test(o) && !/program[._]dish/i.test(o)), nu = venter(M.sel)?.v ?? pr?.state, kendt = valg.includes(nu);
    let h = '', vist = [];
    if (V.bad) return '<div class="hx-n">' + esc(M.vaek) + '</div>' + felter(M.felter);
    if (valg.length && (!V.aktiv && V.k !== 'plan' || !doed(pr))) h += '<label class="vl stor' + (kendt ? ' on' : '') + '"><span>' + (taendt ? 'Program' : 'Program · tænder selv ' + M.den) + '</span><select data-e="' + M.sel + '" aria-label="Vælg program"' + (V.aktiv || V.k === 'plan' ? ' disabled' : '') + '>' + (kendt ? '' : '<option value="" selected disabled>Vælg program</option>') + valg.map((o) => [o, navn(o, M.sel), /cleaning|memory|maintenance|drumclean|machinecare/.test(o) ? 1 : 0]).sort((a, b) => a[2] - b[2]).map(([o, n]) => '<option value="' + esc(o) + '"' + (o === nu ? ' selected' : '') + '>' + esc(n) + '</option>').join('') + '</select>' + ik('ned') + '</label>';
    const vl = M.selects.filter((o) => !doed(S(o.id)) && (S(o.id).attributes?.options || []).length); if (vl.length) { vist = vl.map((o) => o.id); h += '<div class="vls">' + vl.map((o) => { const v = venter(o.id)?.v ?? st(o.id); return '<label class="vl"><span>' + o.l + '</span><select data-e="' + o.id + '" aria-label="' + o.l + '">' + S(o.id).attributes.options.map((q) => '<option value="' + esc(q) + '"' + (q === v ? ' selected' : '') + '>' + esc(o.id.includes('spin_speed') && q === 'off' ? 'Ingen' : navn(q, o.id)) + '</option>').join('') + '</select>' + ik('ned') + '</label>'; }).join('') + '</div>'; }
    for (const n of M.numbers) { const s = S(n.id); if (!s || s.state === 'unavailable' && !n.altid) continue; const w = venter(n.id), v = w ? w.v : tal(n.id), t = v === null ? '—' : n.f === 'grad' ? Math.round(v) + '°' : v < (n.lo || 1) + 1 && n.nul ? n.nul : n.f === 'min' ? dur(Math.max(1, Math.round(v / 60))) : sek(v), ok = v !== null && s.state !== 'unavailable';
      h += '<div class="ju' + (ok ? '' : ' sl') + '"><span><em>' + n.l + '</em><b>' + t + '</b></span><button type="button" data-a="num" data-e="' + n.id + '" data-d="-1" aria-label="' + n.l + ' ned">−</button><button type="button" data-a="num" data-e="' + n.id + '" data-d="1" aria-label="' + n.l + ' op">+</button></div>'; }
    const sw = M.switches.filter((w) => findes(w.id)); if (sw.length) h += '<div class="kts' + (M.to || sw.length === 2 ? ' to2' : '') + '">' + sw.map((w) => { const p = (venter(w.id)?.v ?? st(w.id)) === 'on'; return '<button type="button" class="kt' + (p ? ' on' : '') + '" role="switch" aria-checked="' + p + '" data-a="sw" data-e="' + w.id + '"><b>' + w.l + '</b><i></i></button>'; }).join('') + '</div>';
    h += felter(M.felter.filter((t) => !vist.includes(t.id) && !sw.some((w) => w.id === t.id) && (!vl.length || vaerdi(t)[2] || !t.kunHvil)).slice(0, vl.length > 3 ? 2 : 8));
    const kn = (c, a, e, ic, t, ok) => '<button type="button" class="kn ' + c + (vent(e) ? ' busy' : '') + '" data-a="' + a + '" data-e="' + e + '"' + (ok ? '' : ' disabled') + '>' + ik(ic) + '<span>' + t + '</span></button>', sikker = el._sure > Date.now(), stop = () => kn('roed' + (sikker ? ' sure' : ''), 'stop', M.stop, 'stop', sikker ? 'Tryk igen' : V.k === 'plan' ? 'Annuller' : 'Stop', findes(M.stop));
    let k = '';
    if (i) k = (M.pause && V.k === 'run' ? kn('', 'btn', M.pause, 'pause', 'Pause', findes(M.pause)) : '') + stop(); else if (V.pau) k = kn('gn', 'btn', M.resume || M.start, 'start', 'Fortsæt', findes(M.resume || M.start)) + stop(); else if (V.k === 'fejl') k = stop();
    else if (!taendt && M.power) k = kn('gn', 'power', M.on, 'taend', vent(M.on) ? 'Tænder …' : 'Tænd', findes(M.power));
    else { k = kn('gn', 'btn', M.start, 'start', 'Start', findes(M.start)); if (M.power) k += kn('', 'power', M.off, 'taend', 'Sluk', findes(M.power)); else if (M.poweroff) k += kn('', 'btn', M.poweroff, 'taend', 'Sluk', findes(M.poweroff)); }
    h += '<div class="kns">' + k + '</div>';
    if (el._fejl > Date.now()) h += '<div class="hx-n gul">Det kunne ikke sendes. Prøv igen</div>'; else if (V.k === 'klar' && taendt && !findes(M.start)) h += '<div class="hx-n">Start herfra kræver, at Fjernstart er slået til på ' + M.den2 + '</div>';
    return h; };
  const kald = (d, s, x) => { const f = () => { el._fejl = Date.now() + 5000; if (x.entity_id in P) delete P[x.entity_id]; el._run(); }; try { Promise.resolve(H().callService(d, s, x)).catch(f); } catch (e) { f(); } };
  const venterPaa = (e, ms) => { (el._v || (el._v = {}))[e] = Date.now() + ms; };
  el.addEventListener('focusin', (ev) => { if (ev.composedPath()[0]?.tagName === 'SELECT') el._opt = 1; });
  el.addEventListener('focusout', (ev) => { if (ev.composedPath()[0]?.tagName === 'SELECT') { el._opt = 0; setTimeout(() => el._run(), 50); } });
  el.addEventListener('change', (ev) => { const x = ev.composedPath()[0]; if (!x || x.tagName !== 'SELECT' || !x.value) return; ev.stopPropagation(); const id = x.dataset.e, v = x.value; P[id] = { v, t: Date.now() };
    /* Er maskinen slukket, tændes den først, og programmet sendes, når den svarer */
    if (id === M.sel && M.power && !erTaendt()) { P[id].t = Date.now() + 14000; kald('select', 'select_option', { entity_id: M.power, option: M.on }); let n = 0; const iv = setInterval(() => { if (++n > 18) { clearInterval(iv); el._fejl = Date.now() + 5000; } else if (n > 1 && erTaendt() && findes(M.sel)) { clearInterval(iv); P[id].t = Date.now(); kald('select', 'select_option', { entity_id: id, option: v }); } }, 1000); } else kald('select', 'select_option', { entity_id: id, option: v });
    x.blur(); el._opt = 0; el._run(); });
  el.addEventListener('click', (ev) => { const b = ev.composedPath().find((n) => n.dataset && n.dataset.a); if (!b || b.disabled) return; ev.stopPropagation(); const a = b.dataset.a, e = b.dataset.e;
    if (a === 'stop') { if (!(el._sure > Date.now())) { el._sure = Date.now() + 4000; el._run(); return; } el._sure = 0; venterPaa(e, 8000); kald('button', 'press', { entity_id: e }); }
    else if (a === 'power') { venterPaa(e, 12000); kald('select', 'select_option', { entity_id: M.power, option: e }); }
    else if (a === 'btn') { venterPaa(e, 6000); kald('button', 'press', { entity_id: e }); }
    else if (a === 'sw') { const v = (venter(e)?.v ?? st(e)) === 'on' ? 'off' : 'on'; P[e] = { v, t: Date.now() }; kald('switch', 'turn_' + v, { entity_id: e }); }
    else if (a === 'num') { const n = M.numbers.find((q) => q.id === e), s = S(e), at = s?.attributes || {}, d = Number(b.dataset.d), g = n.s, w = venter(e), nu = w ? w.v : tal(e) ?? n.std ?? 0; let v = d > 0 ? (Math.floor(nu / g + 1e-6) + 1) * g : (Math.ceil(nu / g - 1e-6) - 1) * g; v = Math.max(n.lo ?? Number(at.min ?? 0), Math.min(Number(at.max ?? 1e6), v)); P[e] = { v, t: Date.now() }; clearTimeout(el['_t' + e]); el['_t' + e] = setTimeout(() => kald('number', 'set_value', { entity_id: e, value: v }), 700); }
    el._run(); });

  el.innerHTML = '<div class="hx-g"><section class="ak ve"><div class="ak-h"><b>' + M.navn + '</b><span class="ak-c"><span></span></span></div><div class="ak-t"></div><div class="ak-u"></div><div class="ak-b"><i></i></div><div class="ak-m"></div><div class="ak-x"></div></section><div class="am" role="img" aria-label="' + M.navn + '"></div><section class="ak ho"><div class="ak-h"><b>Indstillinger</b><span class="ak-c"><span></span></span></div><div class="hx-b"></div></section></div>';
  const q = (s) => el.querySelector(s), txt = (n, v) => { if (n && n._v !== v) { n._v = v; n.textContent = v; } }, html = (n, v) => { if (n && n._v !== v) { n._v = v; n.innerHTML = v; } }, cls = (n, v) => { if (n && n._c !== v) { n._c = v; n.className = v; } };
  el._run = () => { if (!el.isConnected && !el._hass) return; const lev = levende(el._hass); if (lev) el._hass = lev; const V = laes(), m = V.min, ve = q('.ve'), am = q('.am');
    cls(ve, 'ak ve ' + V.k + ' s-' + V.st); ve.style.setProperty('--c', V.f || '#c4d1e6');
    txt(ve.querySelector('.ak-c span'), (V.pau ? '' : chip(V)) || { run: 'Kører', pause: 'På pause', plan: 'Udskudt start', fejl: 'Fejl', done: 'Færdig', klar: 'Klar', off: 'Slukket', vaek: 'Offline' }[V.k]);
    let t = '', u = '', b = '', tx = 1; const eg = typeof stor === 'function' ? stor(V) : null;
    if (eg) { [t, u] = eg; tx = /[a-z]{3}/i.test(t); b = V.k === 'run' && m ? 'Færdig kl. ' + kl(Date.now() + m * 6e4) : V.pau ? 'Programmet er sat på pause' : V.varm ? 'Kan stadig være varm' : ''; }
    else if (V.aktiv) { tx = 0; t = m === null ? '– –' : m === 0 ? 'Straks' : m >= 60 ? hm(m) : m + '<small> min</small>'; tx = m === 0; u = m ? (m >= 60 ? 'timer tilbage' : 'tilbage') : m === 0 ? 'Afslutter programmet' : ''; b = V.pau ? 'Programmet er sat på pause' : m ? 'Færdig kl. ' + kl(Date.now() + m * 6e4) : ''; }
    else if (V.k === 'plan') { const s0 = min(M.startOm), f0 = min(M.faerdigOm); t = s0 ? (s0 >= 60 ? hm(s0) : s0 + '<small> min</small>') : 'Venter'; tx = !s0; u = s0 ? (s0 >= 60 ? 'timer til start' : 'til start') : 'Starter af sig selv'; b = s0 ? 'Starter kl. ' + kl(Date.now() + s0 * 6e4) : f0 ? 'Færdig kl. ' + kl(Date.now() + f0 * 6e4) : ''; }
    else if (V.k === 'done') { t = 'Færdig'; u = V.slutD; b = M.done; } else if (V.k === 'fejl') { t = V.afbryder ? 'Afbryder' : 'Se ' + M.den2; u = V.afbryder ? 'Programmet stoppes' : 'Der er noget, du skal gøre på ' + M.den2; } else if (V.k === 'klar') { t = 'Klar'; u = doed(S(M.sel)) ? 'Vælg program og start' : navnAf(M.sel) + ' er valgt'; } else if (V.k === 'off') { t = 'Slukket'; u = V.open ? 'Lågen er åben' : 'Intet program kører'; } else { t = 'Svarer ikke'; u = 'Ingen forbindelse lige nu'; }
    html(ve.querySelector('.ak-t'), t); ve.querySelector('.ak-t').classList.toggle('tx', !!tx); txt(ve.querySelector('.ak-u'), u); txt(ve.querySelector('.ak-m'), b); ve.querySelector('.ak-m').hidden = !b;
    const bar = ve.querySelector('.ak-b'); bar.hidden = !V.p; bar.firstElementChild.style.width = V.p.toFixed(1) + '%'; html(ve.querySelector('.ak-x'), bund(V)); txt(q('.ho .ak-c span'), V.prog || (V.bad ? 'Offline' : doed(S(M.door)) ? '' : V.open ? 'Lågen er åben' : 'Lågen er lukket'));
    const sig = [V.st, V.open, V.pau, V.f, V.tx, ...V.sig].join('|'); if (am._s !== sig) { const foer = am._o; am._s = sig; am._o = V.open; am.innerHTML = tegn(V); if (V.open && foer === false) am.querySelector('.laage')?.classList.add('ny'); }
    const T = (k, v) => { const n = am.querySelector('.' + k); if (n && n._v !== v) { n._v = v; n.textContent = v; const w = Number(n.dataset.w), z = Number(n.dataset.s); if (w) { const br = v.length * z * 0.54, g = Math.min(1, w / br); if (g < 0.72) n.textContent = v.slice(0, Math.floor(w / (z * 0.72 * 0.54)) - 1).trim() + '…'; n.setAttribute('font-size', (z * Math.max(0.72, g)).toFixed(1)); } } }; T('t1', V.t1 || ''); T('t2', V.t2 || ''); T('t3', V.t3 || '');
    const r = am.querySelector('.pr'), ds = (V.p || 0).toFixed(1) + ' 200'; if (r && r._d !== ds) { r._d = ds; r.setAttribute('stroke-dasharray', ds); r.style.opacity = V.p ? 1 : 0; }
    if (!el._opt) html(q('.hx-b'), panel(V)); };
  /* Pop-uppen tegnes forfra, hver gang den åbnes, så uret stoppes, når den gamle udgave er væk */
  el._start = () => { if (el._iv) return; let vaek = 0; el._iv = setInterval(() => { if (el.isConnected) { vaek = 0; if (el._hass) el._run(); } else if (++vaek > 5) { clearInterval(el._iv); el._iv = 0; } }, 1000); };
}
el._start();
el._hass = hass;
el._run();
return '';
};

/* ---------- Ventilationen ---------- */
const VENTILATION_STIL = `
.bubble-content-container, .bubble-background { display: none !important; }
ha-card, .bubble-container, .bubble-button-card-container { height: auto !important; min-height: 0 !important; background: transparent !important; border: none !important; box-shadow: none !important; overflow: visible !important; }
.bubble-button-card-container > *:not(.hx) { pointer-events: none !important; }
.hx { position: relative; z-index: 2; pointer-events: auto !important; container-type: inline-size; color: #f6f9ff; font-variant-numeric: tabular-nums; -webkit-tap-highlight-color: transparent; --sub: #c4d1e6; --g: #86e0b4; --y: #f7c77d; }
.hx * { box-sizing: border-box; } .hx [hidden] { display: none !important; }
.hx-g { display: grid; grid-template-columns: minmax(0, 390fr) minmax(0, 700fr) minmax(0, 390fr); gap: 18px; align-items: stretch; }
@container (max-width: 1080px) { .hx-g { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } .am { grid-column: 1 / -1; order: -1; } .am svg { max-width: 620px; } }
.ak { --c: var(--sub); display: flex; flex-direction: column; gap: 14px; min-width: 0; padding: 24px 26px; border-radius: 26px; background: #1c2940; border: 1px solid rgba(169, 205, 251, 0.12); transition: background-color 0.8s, border-color 0.8s; }
.ak-h { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 36px; } .ak-h b { font-size: 25px; font-weight: 600; white-space: nowrap; }
.ak-c { display: inline-flex; align-items: center; gap: 9px; height: 36px; padding: 0 16px; border-radius: 18px; background: rgba(255, 255, 255, 0.07); color: var(--c); font-size: 17px; font-weight: 500; white-space: nowrap; min-width: 0; } .ak-c span { overflow: hidden; text-overflow: ellipsis; } .ak-c:has(span:empty) { display: none; } .ho .ak-c { color: var(--sub); }
.ak-c::before { content: ""; width: 9px; height: 9px; flex: none; border-radius: 50%; background: currentColor; }
.ak-t { margin-top: auto; font-size: 104px; font-weight: 300; line-height: 1; letter-spacing: -0.03em; white-space: nowrap; } .ak-t small { font-size: 36px; letter-spacing: 0; color: var(--sub); } .ak-t.tx { font-size: 52px; font-weight: 400; letter-spacing: -0.01em; }
.ak-u { font-size: 21px; color: var(--sub); min-height: 25px; margin-top: -4px; }
.ak-b { position: relative; height: 12px; border-radius: 6px; background: #33425c; overflow: hidden; } .ak-b i { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 6px; background: var(--c); transition: width 1s linear; overflow: hidden; }
.ak-b i::after { content: ""; position: absolute; inset: 0; width: 45%; background: linear-gradient(90deg, rgba(255, 255, 255, 0), rgba(255, 255, 255, 0.55), rgba(255, 255, 255, 0)); transform: translateX(-120%); } 
.ak-m { font-size: 24px; font-weight: 600; color: var(--c); }
.ak-x { margin-top: auto; padding-top: 10px; }
.ak-f { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; } .ak-f div { background: #26344e; border-radius: 16px; padding: 12px 16px; display: flex; flex-direction: column; gap: 3px; min-width: 0; } .ak-f span { font-size: 17px; color: var(--sub); white-space: nowrap; } .ak-f b { font-size: 21px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } .ak-f .gul { background: #4a3d2e; } .ak-f .gul b { color: var(--y); }
   .ve.fejl { background: #40292f; border-color: rgba(243, 176, 165, 0.4); }  
.hx-b { display: flex; flex-direction: column; gap: 12px; flex: 1; } .hx-n { font-size: 17px; line-height: 1.4; color: var(--sub); } .hx-n.gul { color: var(--y); }
.hx button, .hx select { font: inherit; border: 0; margin: 0; cursor: pointer; } .hx :is(button, select):focus-visible { outline: 3px solid #accff5; outline-offset: 2px; }
.vl { position: relative; display: block; height: 70px; border-radius: 16px; background: #26344e; min-width: 0; } .vl > span { position: absolute; left: 16px; top: 11px; font-size: 16px; color: var(--sub); pointer-events: none; white-space: nowrap; } .hx .vl select { width: 100%; height: 100%; padding: 28px 40px 0 16px; border-radius: 16px; background: transparent; color: #f6f9ff; font-size: 21px; font-weight: 600; -webkit-appearance: none; appearance: none; text-overflow: ellipsis; color-scheme: dark; } .hx .vl select:disabled { opacity: 1; cursor: default; } .vl select option { background: #1c2940; color: #f6f9ff; font-weight: 400; } .vl svg { position: absolute; right: 13px; top: 24px; color: var(--sub); pointer-events: none; } .vl.stor { height: 76px; background: #2d4266; } .vl.stor.on { background: #36517e; } .vl.stor select { font-size: 23px; }
.vls { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.vls > :last-child:nth-child(odd), .ak-f > :last-child:nth-child(odd), .kts.to2 > :last-child:nth-child(odd) { grid-column: 1 / -1; }
.ju { display: flex; align-items: center; gap: 10px; height: 72px; padding: 0 12px 0 16px; border-radius: 16px; background: #26344e; } .ju.sl { opacity: 0.5; } .ju span { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; } .ju em { font-style: normal; font-size: 16px; color: var(--sub); } .ju b { font-size: 22px; font-weight: 600; white-space: nowrap; } .hx .ju button { width: 50px; height: 50px; border-radius: 15px; background: #38507a; color: #f6f9ff; font-size: 28px; line-height: 1; display: grid; place-items: center; }
.kts { display: grid; gap: 10px; } .kts.to2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.hx .kt { display: flex; align-items: center; justify-content: space-between; gap: 8px; height: 58px; padding: 0 14px 0 16px; border-radius: 16px; background: #26344e; color: #f6f9ff; font-size: 19px; text-align: left; } .kt b { font-weight: 600; white-space: nowrap; } .kts.to2 .kt { font-size: 16.5px; padding: 0 11px 0 13px; gap: 5px; } .kt i { width: 50px; height: 30px; flex: none; border-radius: 15px; background: #42536f; position: relative; transition: background-color 0.2s; } .kts.to2 .kt i { width: 40px; height: 26px; } .kt i::after { content: ""; position: absolute; left: 4px; top: 4px; width: 22px; height: 22px; border-radius: 50%; background: #dbe6f6; transition: transform 0.2s; } .kts.to2 .kt i::after { width: 18px; height: 18px; } .kt.on i { background: #4f9cf0; } .kt.on i::after { transform: translateX(20px); background: #ffffff; } .kts.to2 .kt.on i::after { transform: translateX(14px); }
.kns { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 10px; margin-top: auto; } .hx .kn { height: 62px; border-radius: 18px; background: #2f4569; color: #f6f9ff; font-size: 20px; font-weight: 600; display: flex; align-items: center; justify-content: center; gap: 10px; white-space: nowrap; transition: background-color 0.2s, transform 0.16s; } .hx .kn.gn { background: #2c6650; } .hx .kn.roed { background: #6d3a45; color: #ffe6df; } .hx .kn.sure { background: #c0505c; } .hx .kn:disabled { opacity: 0.4; cursor: default; } .kn.busy { opacity: 0.55; pointer-events: none; } .hx :is(.kn, .kt, .ju button):not(:disabled):active { transform: scale(0.97); }
.am { position: relative; border-radius: 26px; background: radial-gradient(ellipse at 50% 42%, #24344f, #141f33 72%); border: 1px solid rgba(169, 205, 251, 0.1); overflow: hidden; display: grid; place-items: center; } .am svg { display: block; } .am text { font-family: Roboto, "Segoe UI", sans-serif; }
@keyframes hx-rund { to { transform: rotate(360deg); } } @keyframes hx-blink { from { opacity: 0.55; } to { opacity: 1; } }
.vt .hx-g { grid-template-columns: minmax(0, 390fr) minmax(0, 760fr) minmax(0, 390fr); }
.vt .hsa { padding: 0; min-height: 0; } .vt .hsa svg { width: 100%; height: 100%; } .vt .ve { gap: 10px; } .vt .ve .ak-t { margin-top: 0; font-size: 88px; } .vt .ve .ak-u { margin: -2px 0 2px; } .vt .fejl { background: #40292f; border-color: rgba(243, 176, 165, 0.4); }
.skl { position: relative; height: 14px; border-radius: 7px; background: linear-gradient(90deg, #7a6a4a, #4a5a5a 30%, #33425c 34%, #33425c 66%, #3f5f86 70%, #4f7fb8); } .skl i { position: absolute; left: 33.3%; width: 33.3%; top: 0; bottom: 0; border-radius: 4px; background: #86e0b4; opacity: 0.75; } .skl u { position: absolute; top: -6px; width: 26px; height: 26px; margin-left: -13px; border-radius: 50%; background: #ffffff; border: 6px solid #86e0b4; transition: left 1s ease, border-color 0.6s; } .skt { display: flex; justify-content: space-between; font-size: 15px; color: #9fb0ca; }
.gv { display: flex; gap: 8px; margin-top: 10px; } .hx .gv button { height: 40px; padding: 0 16px; border-radius: 13px; background: #26344e; color: #c4d1e6; font-size: 16px; font-weight: 500; } .hx .gv button.on { background: #36517e; color: #ffffff; } .gr { min-height: 142px; } .ku { display: block; width: 100%; height: auto; overflow: visible; } .ku text { font-family: Roboto, "Segoe UI", sans-serif; paint-order: stroke; stroke: #1c2940; stroke-width: 4px; } .fejl .ku text { stroke: #40292f; } .tomg { height: 122px; display: grid; place-items: center; color: #9fb0ca; font-size: 16px; }
.leg { display: flex; justify-content: space-between; font-size: 15px; color: #c4d1e6; margin-top: 2px; } .leg span::before { content: ""; display: inline-block; width: 11px; height: 11px; border-radius: 50%; background: var(--f); margin-right: 7px; }
.fi { display: flex; align-items: center; gap: 16px; margin-top: auto; padding: 10px 16px; border-radius: 18px; background: #26344e; } .vt .fejl .fi { background: #523539; } .fi svg { width: 62px; height: 62px; flex: none; } .fi span { display: flex; flex-direction: column; gap: 2px; } .fi b { font-size: 20px; font-weight: 600; } .fi em { font-style: normal; font-size: 17px; color: var(--sub); }
.tr { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; } .hx .tk { display: grid; grid-template-columns: 52px minmax(0, 1fr); column-gap: 12px; align-items: center; padding: 14px 12px 13px; border-radius: 18px; background: #26344e; color: #7f95b8; text-align: left; transition: background-color 0.3s, transform 0.16s; } .tk svg { width: 52px; height: 52px; grid-row: 1 / 3; overflow: visible; } .tk b { font-size: 27px; font-weight: 600; line-height: 1; align-self: end; color: #f6f9ff; } .tk span { font-size: 16px; color: var(--sub); white-space: nowrap; align-self: start; margin-top: 3px; } .hx .tk.on { background: #3a6cb0; color: #ffffff; } .tk.on span { color: #ffffff; } .hx .tk:disabled { opacity: 0.45; } .hx .tk:active { transform: scale(0.97); } .tk.busy svg { animation: hx-blink 0.5s ease-in-out infinite alternate; }
.vt .hx-b { justify-content: flex-start; } .vt .hx-b .ak-f { margin-top: auto; } .vt .bl { margin: -2px 2px; }
.rot { animation: hx-rund 2s linear infinite; } .rot.ki { animation-duration: var(--ri); } .rot.ku { animation-duration: var(--ru); } .rot.kt { animation-duration: var(--dt); animation-play-state: paused; } .tk.on .rot.kt { animation-play-state: running; }
.lb { animation: vt-lb 1.3s linear infinite; } .lb.ki { animation-duration: var(--li); } .lb.ku { animation-duration: var(--lu); } @keyframes vt-lb { from { transform: translateX(0); } to { transform: translateX(32px); } }
.pu { opacity: 0; } .pu.ki { --p: var(--pi); } .pu.ku { --p: var(--pu); } .hs.off .rot, .hs.off .lb { animation-play-state: paused; } .hs.off .lb { opacity: 0.25; }
.stj { animation: vt-stj 2.6s ease-in-out infinite alternate; } @keyframes vt-stj { from { opacity: 0.25; } to { opacity: 0.95; } } .sky1 { animation: vt-sky 40s ease-in-out infinite alternate; } @keyframes vt-sky { from { transform: translateX(0); } to { transform: translateX(90px); } }
.regn path { animation: vt-regn 0.7s linear infinite; } @keyframes vt-regn { from { transform: translateY(0); opacity: 0.95; } to { transform: translateY(108px); opacity: 0.3; } } .dmp circle { opacity: 0; animation: vt-dmp 4.4s ease-out infinite; } @keyframes vt-dmp { 0% { transform: translateY(24px); opacity: 0; } 35% { opacity: 0.42; } 100% { transform: translateY(-130px); opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .vt * { animation-duration: 0.01s !important; animation-iteration-count: 1 !important; } }
@keyframes vt-pa { 0.0% { transform: translate(204.0px, 374.0px) rotate(137deg); opacity: 0; } 16.7% { transform: translate(195.3px, 382.2px) rotate(135deg); opacity: 0.95; } 33.2% { transform: translate(187.4px, 390.8px) rotate(130deg); opacity: 0.95; } 49.5% { transform: translate(180.2px, 400.0px) rotate(125deg); opacity: 0.95; } 65.9% { transform: translate(173.9px, 409.9px) rotate(120deg); opacity: 0.95; } 82.7% { transform: translate(168.5px, 420.5px) rotate(114deg); opacity: 0.95; } 100.0% { transform: translate(164.0px, 432.0px) rotate(111deg); opacity: 0; } } .pu.pa { animation: vt-pa var(--p) linear infinite; animation-delay: calc(var(--p) * var(--i) * -1); }
@keyframes vt-pb { 0.0% { transform: translate(234.0px, 374.0px) rotate(62deg); opacity: 0; } 10.3% { transform: translate(244.8px, 394.2px) rotate(51deg); opacity: 0.6; } 20.0% { transform: translate(261.5px, 407.9px) rotate(31deg); opacity: 0.95; } 30.1% { transform: translate(282.4px, 416.6px) rotate(18deg); opacity: 0.95; } 40.9% { transform: translate(305.8px, 422.1px) rotate(11deg); opacity: 0.95; } 51.9% { transform: translate(330.0px, 426.0px) rotate(11deg); opacity: 0.95; } 63.2% { transform: translate(354.4px, 432.0px) rotate(17deg); opacity: 0.95; } 73.2% { transform: translate(375.2px, 440.0px) rotate(25deg); opacity: 0.95; } 82.4% { transform: translate(393.2px, 449.9px) rotate(32deg); opacity: 0.95; } 91.3% { transform: translate(409.2px, 461.3px) rotate(38deg); opacity: 0.6; } 100.0% { transform: translate(424.0px, 474.0px) rotate(41deg); opacity: 0; } } .pu.pb { animation: vt-pb var(--p) linear infinite; animation-delay: calc(var(--p) * var(--i) * -1); }
@keyframes vt-pc { 0.0% { transform: translate(284.0px, 320.0px) rotate(-4deg); opacity: 0; } 11.7% { transform: translate(311.0px, 318.1px) rotate(-0deg); opacity: 0.6; } 22.7% { transform: translate(336.4px, 319.9px) rotate(9deg); opacity: 0.95; } 33.0% { transform: translate(359.5px, 325.6px) rotate(20deg); opacity: 0.95; } 42.7% { transform: translate(379.6px, 335.6px) rotate(34deg); opacity: 0.95; } 52.1% { transform: translate(396.0px, 350.0px) rotate(51deg); opacity: 0.95; } 61.7% { transform: translate(407.2px, 369.1px) rotate(67deg); opacity: 0.95; } 71.1% { transform: translate(413.3px, 389.9px) rotate(77deg); opacity: 0.95; } 80.6% { transform: translate(416.7px, 411.8px) rotate(82deg); opacity: 0.95; } 90.3% { transform: translate(419.6px, 434.0px) rotate(81deg); opacity: 0.6; } 100.0% { transform: translate(424.0px, 456.0px) rotate(79deg); opacity: 0; } } .pu.pc { animation: vt-pc var(--p) linear infinite; animation-delay: calc(var(--p) * var(--i) * -1); }
@keyframes vt-pd { 0.0% { transform: translate(440.0px, 478.0px) rotate(11deg); opacity: 0; } 11.1% { transform: translate(466.7px, 483.1px) rotate(4deg); opacity: 0.6; } 21.0% { transform: translate(490.8px, 481.2px) rotate(-15deg); opacity: 0.95; } 30.3% { transform: translate(511.1px, 471.2px) rotate(-39deg); opacity: 0.95; } 40.2% { transform: translate(526.6px, 452.5px) rotate(-62deg); opacity: 0.95; } 52.4% { transform: translate(536.0px, 424.0px) rotate(-77deg); opacity: 0.95; } 63.1% { transform: translate(539.6px, 398.1px) rotate(-84deg); opacity: 0.95; } 73.3% { transform: translate(541.2px, 373.4px) rotate(-88deg); opacity: 0.95; } 82.8% { transform: translate(541.3px, 350.0px) rotate(-91deg); opacity: 0.95; } 91.8% { transform: translate(540.7px, 328.1px) rotate(-92deg); opacity: 0.6; } 100.0% { transform: translate(540.0px, 308.0px) rotate(-92deg); opacity: 0; } } .pu.pd { animation: vt-pd var(--p) linear infinite; animation-delay: calc(var(--p) * var(--i) * -1); }
`;
const tegnVentilation = (hass, card) => {
const root = card.querySelector('.bubble-button-card-container');
if (!root) return '';
let el = root.querySelector(':scope > .hx');
if (!el || !el._ny) {
  if (el) { clearInterval(el._iv); el.remove(); }
  el = document.createElement('div'); el.className = 'hx vt'; el._ny = 1; root.appendChild(el);
  const ID = { fugt: 'sensor.vent_fugt', ude: 'sensor.vent_ude', ind: 'sensor.vent_ind', fra: 'sensor.vent_fra', ud: 'sensor.vent_ud', gen: 'sensor.vent_varmegenbrug', bi: 'sensor.vent_blaeser_ind', bu: 'sensor.vent_blaeser_ud', bypass: 'sensor.vent_bypass', grund: 'sensor.vent_aarsag', spjaeld: 'binary_sensor.vent_spjaeld', trin: 'number.vent_trin', klima: 'climate.vent_klima', prog: 'select.vent_program', alarm: 'sensor.vent_alarmer', filter: 'binary_sensor.vent_filter', dage: 'sensor.vent_filter_dage', interval: 'sensor.vent_filter_interval' };
  const K = '#6fb4ff', V = '#ffb45c', B = '#f08a6a', U = '#a99be8', G = '#86e0b4', Y = '#f7c77d', X = '#f3b0a5';
  const S = (id) => el._hass.states[id], st = (id) => S(id)?.state, doed = (s) => !s || ['unknown', 'unavailable', 'none', ''].includes(String(s.state).trim().toLowerCase());
  const tal = (id) => { const s = S(id), v = doed(s) ? NaN : Number(s.state); return Number.isFinite(v) ? v : null; };
  const p2 = (n) => String(n).padStart(2, '0'), gr = (v) => v === null ? '–' : v.toFixed(1).replace('.', ',') + '°', esc = (v) => String(v ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const P = {}, venter = (k) => P[k] && Date.now() - P[k].t < 8000 ? P[k].v : null;

  /* Huset */
  const T = (x, y, s, f, c, t, w) => '<text class="' + c + '" x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + s + '" font-weight="' + (w || 400) + '" fill="' + f + '">' + (t || '') + '</text>';
  const R = (x, y, w, h, r, f, e) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + f + '"' + (e || '') + '></rect>';
  const vifte = (x, y, r, f, kant, k) => '<g transform="translate(' + x + ' ' + y + ')">' + (kant ? '<circle r="' + (r + 6) + '" fill="#0f1a2e" stroke="' + kant + '" stroke-width="4"></circle>' : '') + '<g class="rot ' + k + '"><circle r="' + r + '" fill="transparent"></circle>' + [0, 72, 144, 216, 288].map((a) => '<path transform="rotate(' + a + ') scale(' + r / 40 + ')" d="M0 0Q-15 -20 -3 -39Q18 -34 12 -10z" fill="' + f + '"></path>').join('') + '</g><circle r="' + (r * 0.17).toFixed(1) + '" fill="#e8eef8"></circle></g>';
  /* Rørene: stregerne flyttes 32 enheder ad gangen inde i hvert lige stykke, så kun flytning animeres */
  let nr = 0;
  const roer = (p, f, k) => { const d = 'M' + p.map((q) => q.join(' ')).join('L'); let s = '<path d="' + d + '" fill="none" stroke="#3a4c6e" stroke-width="28" stroke-linejoin="round"></path><path d="' + d + '" fill="none" stroke="#17233a" stroke-width="20" stroke-linejoin="round"></path><path d="' + d + '" fill="none" stroke="' + f + '" stroke-width="20" stroke-linejoin="round" opacity=".32"></path>', sum = 0;
    for (let i = 1; i < p.length; i++) { const dx = p[i][0] - p[i - 1][0], dy = p[i][1] - p[i - 1][1], l = Math.hypot(dx, dy), id = 'vtk' + ++nr; s += '<clipPath id="' + id + '"><rect x="-4" y="-10" width="' + (l + 8) + '" height="20"></rect></clipPath><g transform="translate(' + p[i - 1].join(' ') + ') rotate(' + Math.round(Math.atan2(dy, dx) * 180 / Math.PI) + ')" clip-path="url(#' + id + ')"><g class="lb ' + k + '"><path d="M' + (-32 - sum % 32) + ' 0H' + (l + 8) + '" fill="none" stroke="' + f + '" stroke-width="8" stroke-linecap="round" stroke-dasharray="10 22"></path></g></g>'; sum += l; }
    return s; };
  const pust = (n, c, k, f) => Array.from({ length: n }, (_, i) => '<path class="pu ' + c + ' ' + k + '" style="--i:' + (i / n).toFixed(3) + '" d="M-7 0H7" stroke="' + f + '" stroke-width="4.500" stroke-linecap="round"></path>').join('');
  const maerke = (x, y, w, a, k, f) => '<g transform="translate(' + x + ' ' + y + ')">' + R(-w / 2, -30, w, 60, 16, '#1c2940', ' stroke="' + f + '" stroke-width="2" stroke-opacity=".55"') + T(0, -9, 14.5, '#c4d1e6', '', a) + T(0, 18, 25, f, k, '', 500) + '</g>';
  const hus = (Z) => { nr = 0; const by = Z.m === 'by', bad = Z.m === 'bad', off = Z.m === 'off', nat = Z.d === 'nat', dag = Z.d === 'dag', vc = by ? K : V, H = nat ? ['#101d38', '#27406a'] : dag ? ['#3f77b5', '#8db9df'] : ['#33406e', '#a8705e'], jord = nat ? '#0d1628' : dag ? '#3f6b4c' : '#1c2a35', ram = '#51658c', br = off ? ['#6a7a96', '#6a7a96', '#6a7a96', '#6a7a96'] : [K, vc, B, U];
    let s = '<svg viewBox="0 0 760 540" preserveAspectRatio="xMidYMid slice" class="hs ' + Z.m + '"><defs><linearGradient id="vth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + H[0] + '"></stop><stop offset="1" stop-color="' + H[1] + '"></stop></linearGradient><linearGradient id="vts" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b3b36"></stop><stop offset="1" stop-color="#6b4f3c"></stop></linearGradient><linearGradient id="vtb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f4a5e"></stop><stop offset="1" stop-color="#3d6278"></stop></linearGradient><radialGradient id="vtl"><stop offset="0" stop-color="#ffe2a8" stop-opacity=".8"></stop><stop offset="1" stop-color="#ffd27a" stop-opacity="0"></stop></radialGradient><radialGradient id="vtd"><stop offset="0" stop-color="#fff" stop-opacity=".9"></stop><stop offset="1" stop-color="#fff" stop-opacity="0"></stop></radialGradient></defs>' + R(0, 0, 760, 540, 0, 'url(#vth)');
    s += nat ? '<g fill="#fff">' + [[60, 60], [120, 34], [300, 28], [470, 44], [690, 150], [720, 180], [40, 200], [640, 26]].map((q, i) => '<circle class="stj" style="animation-delay:-' + i * 0.6 + 's" cx="' + q[0] + '" cy="' + q[1] + '" r="1.900"></circle>').join('') + '</g><g transform="translate(706 56) rotate(-24)"><path d="M4 -20A20 20 0 1 0 4 20A16 16 0 1 1 4 -20z" fill="#f5e6bd"></path></g>' : dag ? '<circle cx="694" cy="60" r="46" fill="#fff3c4" opacity=".28"></circle><circle cx="694" cy="60" r="27" fill="#ffe9a3"></circle><g class="sky1" fill="#fff" opacity=".7"><path d="M40 92q4 -18 22 -14q8 -20 28 -12q20 -8 26 12q18 0 14 14z"></path></g>' : '<circle cx="694" cy="452" r="30" fill="#ffcf8a" opacity=".9"></circle>';
    s += '<path d="M0 500Q200 478 380 496T760 490V540H0z" fill="' + jord + '"></path><path d="M130 258H630V508H130z" fill="#1a2438"></path>' + R(138, 266, 288, 236, 4, 'url(#vts)') + R(434, 266, 188, 236, 4, 'url(#vtb)') + '<path d="M380 50L668 258H92z" fill="#1d2a44" stroke="' + ram + '" stroke-width="7" stroke-linejoin="round"></path><path d="M130 262H630" stroke="' + ram + '" stroke-width="7"></path><path d="M130 258V506H630V258M430 262V430" fill="none" stroke="' + ram + '" stroke-width="7"></path>';
    s += (dag ? '' : '<circle cx="372" cy="386" r="74" fill="url(#vtl)"></circle>') + '<path d="M372 502V398" stroke="#c9b08c" stroke-width="4"></path><path d="M352 400L362 372H382L392 400z" fill="' + (dag ? '#c9bfa8' : '#ffe2a8') + '"></path>' + R(168, 440, 156, 46, 14, '#7d93bd') + R(158, 456, 28, 42, 11, '#8ea4cf') + R(306, 456, 28, 42, 11, '#8ea4cf') + R(182, 462, 128, 26, 9, '#9db3dc') + R(212, 446, 34, 26, 8, '#f0a36a') + '<g transform="translate(152 502)"><path d="M0 0V-46" stroke="#5a8f5c" stroke-width="4"></path><path d="M0 -40Q-18 -48 -14 -72Q2 -62 0 -40zM0 -34Q18 -40 20 -62Q2 -58 0 -34z" fill="#63a866"></path></g><g transform="translate(22 34)">' + R(272, 336, 50, 38, 4, '#33425f', ' stroke="#c9b08c" stroke-width="3"') + '<path d="M276 366L290 350L300 360L308 354L318 368V370H276z" fill="#6f97b8"></path></g>';
    s += R(462, 378, 40, 48, 20, '#bcd4e8', ' opacity=".85"') + R(456, 436, 52, 14, 7, '#eef3fa') + '<path d="M482 450V500" stroke="#dbe4f0" stroke-width="8"></path><path d="M604 500V350Q604 338 592 338H574" fill="none" stroke="#dbe4f0" stroke-width="5"></path><path d="M558 338H590L584 350H564z" fill="#eef3fa"></path>' + R(536, 490, 80, 11, 5, '#eef3fa');
    if (bad) s += '<g class="regn" stroke="#a9d8ff" stroke-width="3" stroke-linecap="round">' + [562, 568, 574, 580, 586].map((x, i) => '<path style="animation-delay:-' + (i * 0.17).toFixed(2) + 's" d="M' + x + ' 356v26"></path><path style="animation-delay:-' + (i * 0.17 + 0.35).toFixed(2) + 's" d="M' + x + ' 356v26"></path>').join('') + '</g><g class="dmp" fill="url(#vtd)">' + Array.from({ length: 11 }, (_, i) => '<circle style="animation-delay:-' + (i * 0.41).toFixed(2) + 's" cx="' + (500 + (i * 37) % 100) + '" cy="' + (470 - (i * 29) % 70) + '" r="' + (26 + (i * 7) % 16) + '"></circle>').join('') + '</g>';
    if (!off) s += '<g opacity=".85">' + pust(5, 'pa', 'ki', vc) + pust(8, 'pb', 'ki', vc) + pust(10, 'pc', 'ki', vc) + pust(9, 'pd', 'ku', B) + '</g>';
    s += roer([[214, 74], [214, 200], [304, 200]], br[0], 'ki') + roer([[456, 200], [546, 200], [546, 74]], br[3], 'ku') + roer([[336, 246], [336, 280], [236, 280], [236, 298]], br[1], 'ki') + roer([[540, 298], [540, 280], [424, 280], [424, 246]], br[2], 'ku') + R(212, 296, 48, 9, 4, '#dbe4f0') + R(516, 296, 48, 9, 4, '#dbe4f0') + '<path d="M196 72L214 58L232 72zM528 72L546 58L564 72z" fill="#8fa2bf"></path>';
    s += R(300, 160, 160, 90, 14, '#e6ecf5', ' stroke="#a9b6ca" stroke-width="2"') + R(308, 168, 144, 74, 9, '#18243a') + '<g transform="translate(380 205)"><clipPath id="vtv"><path d="M0 -34L40 0L0 34L-40 0z"></path></clipPath><path d="M0 -34L40 0L0 34L-40 0z" fill="#2b3a56" stroke="#8fa2bf" stroke-width="3"></path><g clip-path="url(#vtv)" stroke-width="2.500" opacity=".7">' + Array.from({ length: 13 }, (_, i) => { const x = -60 + i * 10; return '<path d="M' + x + ' -34L' + (x + 40) + ' 34" stroke="' + (by || off ? '#4a5b7a' : i % 2 ? K : V) + '"></path>'; }).join('') + '</g></g>' + vifte(330, 205, 14, '#cfe3fb', br[0], 'ki') + vifte(430, 205, 14, '#f9d5c6', br[2], 'ku') + T(380, 124, 26, off ? '#c4d1e6' : bad ? Y : G, 'mt1', '', 600) + T(380, 144, 14, '#c4d1e6', 'mt2');
    const bl = (x, f, k) => '<text x="' + x + '" y="244" text-anchor="middle" font-size="14.500" fill="#c4d1e6">blæser <tspan class="' + k + '" font-size="23" font-weight="600" fill="' + f + '"></tspan></text>'; s += bl(238, br[0], 'pin') + bl(522, br[2], 'pud');
    return s + maerke(136, 122, 112, 'Frisk luft', 'tu', K) + maerke(626, 122, 112, 'Ud af huset', 'td', U) + maerke(222, 338, 104, 'Ind i huset', 'ti', vc) + maerke(488, 338, 96, 'Fra huset', 'tf', B) + '</svg>'; };

  /* Grafen: fugt eller de fire temperaturer det seneste døgn, hentet fra historikken */
  const hent = () => { if (el._henter || Date.now() - (el._hentet || 0) < 3e5) return; el._henter = 1; const nu = Date.now(), l = [ID.fugt, ID.ude, ID.ind, ID.fra, ID.ud];
    Promise.resolve(el._hass.callWS({ type: 'history/history_during_period', start_time: new Date(nu - 864e5).toISOString(), end_time: new Date(nu).toISOString(), entity_ids: l, minimal_response: true, no_attributes: true, significant_changes_only: false })).then((r) => { const D = {}; for (const id of l) { const a = Array.from({ length: 97 }, () => []); for (const x of r[id] || []) { const v = Number(x.s), i = Math.round((x.lu * 1000 - nu + 864e5) / 9e5); if (Number.isFinite(v) && i >= 0 && i < 97) a[i].push(v); } let f = null; D[id] = a.map((q) => { if (q.length) f = q.reduce((m, z) => m + z, 0) / q.length; return f; }); } el._D = D; el._Dt = nu; el._hentet = nu; el._henter = 0; el._run(); }).catch(() => { el._henter = 0; el._hentet = nu - 24e4; }); };
  const kl = (i) => { const d = new Date(el._Dt - (96 - i) * 9e5); return p2(d.getHours()) + '.' + p2(d.getMinutes()); };
  const graf = () => { const D = el._D, W = 330, h = 96, vis = el._vis || 'fugt'; if (!D) return '<div class="tomg">' + (el._hentet && !el._henter ? 'Ingen historik lige nu' : 'Henter det seneste døgn …') + '</div>'; const x = (i) => (i / 96 * W).toFixed(1), tx = (a, b, f, t, an) => '<text x="' + a + '" y="' + b + '" text-anchor="' + an + '" font-size="14.500" fill="' + f + '">' + t + '</text>', akse = [0, 32, 64].map((i) => tx(x(i), h + 20, '#9fb0ca', kl(i).slice(0, 2) === '00' ? 'kl. 00' : 'kl. ' + kl(i).slice(0, 2), i ? 'middle' : 'start')).join('') + tx(W, h + 20, '#9fb0ca', 'Nu', 'end');
    const L = vis === 'fugt' ? [[ID.fugt, '#8cc4ff']] : [[ID.ude, K], [ID.ud, U], [ID.ind, V], [ID.fra, B]], alle = L.flatMap(([id]) => D[id].filter((v) => v !== null)); if (!alle.length) return '<div class="tomg">Ingen historik lige nu</div>';
    let lo = Math.min(...alle), hi = Math.max(...alle); if (vis === 'fugt') { lo = Math.min(45, Math.floor(lo) - 2); hi = Math.max(65, Math.ceil(hi) + 3); } else { lo = Math.floor(lo) - 1; hi = Math.ceil(hi) + 1; } const y = (v) => (h - 4 - (v - lo) / (hi - lo) * (h - 22)).toFixed(1), sti = (a) => { let d = ''; a.forEach((v, i) => { if (v !== null) d += (d ? 'L' : 'M') + x(i) + ' ' + y(v); }); return d; };
    let s = '<svg viewBox="-2 0 336 122" class="ku" role="img" aria-label="' + (vis === 'fugt' ? 'Luftfugtighed' : 'Temperaturer') + ' det seneste døgn">';
    if (vis === 'fugt') { const a = D[ID.fugt], y6 = Math.max(4, y(60)), y4 = Math.min(h, y(40)), mx = Math.max(...a.map((v) => v ?? -1)), i = a.indexOf(mx), snit = alle.reduce((m, z) => m + z, 0) / alle.length; s += '<rect x="0" y="' + y6 + '" width="' + W + '" height="' + (y4 - y6) + '" rx="6" fill="' + G + '" opacity=".13"></rect><path d="' + sti(a) + 'V' + h + 'H' + x(a.findIndex((v) => v !== null)) + 'z" fill="#7fb8ff" opacity=".16"></path>'; if (mx > snit + 2.5) s += '<circle cx="' + x(i) + '" cy="' + y(mx) + '" r="5" fill="' + Y + '"></circle>' + tx(Math.max(52, Math.min(W - 52, x(i))), Math.max(12, y(mx) - 9), Y, Math.round(mx) + ' % kl. ' + kl(i), 'middle'); }
    else s += [Math.ceil((lo + 1) / 5) * 5, Math.floor((hi - 1) / 5) * 5].filter((v, i, q) => q.indexOf(v) === i && v > lo && v < hi).map((v) => '<path d="M0 ' + y(v) + 'H' + W + '" stroke="#33425c"></path>' + tx(0, y(v) - 4, '#c4d1e6', v + '°', 'start')).join('');
    s += L.map(([id, f]) => { const a = D[id]; let e = 96; while (e > 0 && a[e] === null) e--; return a[e] === null ? '' : '<path d="' + sti(a) + '" fill="none" stroke="' + f + '" stroke-width="2.800" stroke-linejoin="round"></path><circle cx="' + x(e) + '" cy="' + y(a[e]) + '" r="5" fill="' + (vis === 'fugt' ? '#fff' : f) + '"></circle>'; }).join('');
    return s + akse + '</svg>' + (vis === 'fugt' ? '' : '<div class="leg"><span style="--f:' + K + '">Frisk</span><span style="--f:' + V + '">Ind</span><span style="--f:' + B + '">Fra</span><span style="--f:' + U + '">Ud</span></div>'); };

  const TRIN = [['1', 'Hverdag', 3], ['2', 'Mere luft', 1.6], ['3', 'Frisk luft', 0.9], ['4', 'Bad', 0.45]].map((t, i) => [t[0], hass.vs.C.ventilation?.trin_navne?.[i] || t[1], t[2]]), PN = { Off: 'Slukket', Heat: 'Varme', Cool: 'Køling', Auto: 'Auto' };
  const ned = '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
  el.innerHTML = '<div class="hx-g"><section class="ak ve"><div class="ak-h"><b>Ventilation</b><span class="ak-c"><span></span></span></div><div class="ak-t"></div><div class="ak-u"></div><div class="skl"><i></i><u></u></div><div class="skt"><span>Tørt</span><span>Godt 40–60 %</span><span>Fugtigt</span></div><div class="gv"><button type="button" data-a="graf" data-v="fugt">Fugt</button><button type="button" data-a="graf" data-v="temp">Temperaturer</button></div><div class="gr"></div><div class="fi"></div></section><div class="am hsa" role="img" aria-label="Luftens vej gennem huset"></div><section class="ak ho"><div class="ak-h"><b>Styring</b><span class="ak-c"><span></span></span></div><div class="tr">' + TRIN.map((t) => '<button type="button" class="tk" data-a="trin" data-v="' + t[0] + '"><svg viewBox="0 0 60 60" aria-hidden="true" style="--dt:' + t[2] + 's">' + vifte(30, 30, 24, 'currentColor', '', 'kt') + '</svg><b>' + t[0] + '</b><span>' + t[1] + '</span></button>').join('') + '</div><div class="hx-n bl"></div><div class="hx-b"></div></section></div>';
  const q = (s) => el.querySelector(s), txt = (n, v) => { if (n && n._v !== v) { n._v = v; n.textContent = v; } }, html = (n, v) => { if (n && n._v !== v) { n._v = v; n.innerHTML = v; } }, var_ = (n, k, v) => { if (n['_' + k] !== v) { n['_' + k] = v; n.style.setProperty(k, v); } };
  const kald = (d, s, x, k) => { const f = () => { delete P[k]; el._fejl = Date.now() + 5000; el._run(); }; try { Promise.resolve(el._hass.callService(d, s, x)).catch(f); } catch (e) { f(); } };
  el.addEventListener('focusin', (ev) => { if (ev.composedPath()[0]?.tagName === 'SELECT') el._opt = 1; });
  el.addEventListener('focusout', (ev) => { if (ev.composedPath()[0]?.tagName === 'SELECT') { el._opt = 0; setTimeout(() => el._run(), 50); } });
  el.addEventListener('change', (ev) => { const x = ev.composedPath()[0]; if (!x || x.tagName !== 'SELECT' || !x.value) return; ev.stopPropagation(); P.prog = { v: x.value, t: Date.now() }; kald('select', 'select_option', { entity_id: ID.prog, option: x.value }, 'prog'); x.blur(); el._opt = 0; el._run(); });
  el.addEventListener('click', (ev) => { const b = ev.composedPath().find((n) => n.dataset && n.dataset.a); if (!b || b.disabled) return; ev.stopPropagation(); const a = b.dataset.a;
    if (a === 'graf') el._vis = b.dataset.v;
    else if (a === 'trin') { const v = Number(b.dataset.v); if ((venter('trin') ?? tal(ID.trin)) !== v) { P.trin = { v, t: Date.now() }; kald('number', 'set_value', { entity_id: ID.trin, value: v }, 'trin'); } }
    else if (a === 'temp') { const at = S(ID.klima)?.attributes || {}, nu = venter('temp') ?? Number(at.temperature); if (Number.isFinite(nu)) { const v = Math.max(at.min_temp ?? 12, Math.min(at.max_temp ?? 30, Math.round(nu) + Number(b.dataset.d))); P.temp = { v, t: Date.now() }; clearTimeout(el._tt); el._tt = setTimeout(() => kald('climate', 'set_temperature', { entity_id: ID.klima, temperature: v }, 'temp'), 900); } }
    el._run(); });

  el._run = () => { const lev = levende(el._hass); if (lev) el._hass = lev; hent();
    const f = tal(ID.fugt), bi = tal(ID.bi), bu = tal(ID.bu), sat = tal(ID.trin), trin = venter('trin') ?? sat, pr = venter('prog') ?? st(ID.prog), grund = doed(S(ID.grund)) ? '' : st(ID.grund), vaek = f === null && doed(S(ID.klima)) && bi === null;
    /* Tilbagemeldingen på et tryk vises, til anlægget selv melder det samme */
    if (P.trin && sat === P.trin.v) delete P.trin; if (P.prog && st(ID.prog) === P.prog.v) delete P.prog; if (P.temp && Number(S(ID.klima)?.attributes?.temperature) === P.temp.v) delete P.temp;
    const off = !vaek && (st(ID.prog) === 'Off' || (bi === 0 && bu === 0)), bad = !off && /fugt/i.test(grund), by = !off && !bad && (/åb|aab|open/i.test(st(ID.bypass) || '') || st(ID.spjaeld) === 'on'), alarm = tal(ID.alarm) || 0, sk = st(ID.filter) === 'on', dage = tal(ID.dage), iv = parseInt(st(ID.interval), 10) || 360;
    const so = Number(S('sun.sun')?.attributes?.elevation), d = Number.isFinite(so) ? (so > 6 ? 'dag' : so > -7 ? 'skumring' : 'nat') : 'nat', m = vaek || off ? 'off' : bad ? 'bad' : by ? 'by' : 'normal';
    const am = q('.hsa'), sig = m + d; if (am._s !== sig) { am._s = sig; am.innerHTML = hus({ m, d }); }
    const ki = bi ?? 20, ku = bu ?? 25, rund = (v) => (3.1 - 2.72 * Math.min(1, v / 100)).toFixed(2) + 's', loeb = (v) => (1.55 - 1.2 * Math.min(1, v / 100)).toFixed(2) + 's', pus = (v) => (8.6 - 6 * Math.min(1, v / 100)).toFixed(2) + 's';
    var_(am, '--ri', rund(ki)); var_(am, '--ru', rund(ku)); var_(am, '--li', loeb(ki)); var_(am, '--lu', loeb(ku)); var_(am, '--pi', pus(ki)); var_(am, '--pu', pus(ku));
    const t = (k, v) => txt(am.querySelector('.' + k), v), gen = tal(ID.gen); t('tu', gr(tal(ID.ude))); t('ti', gr(tal(ID.ind))); t('tf', gr(tal(ID.fra))); t('td', gr(tal(ID.ud))); t('pin', bi === null ? '–' : Math.round(bi) + ' %'); t('pud', bu === null ? '–' : Math.round(bu) + ' %');
    t('mt1', vaek ? 'Svarer ikke' : off ? 'Slukket' : bad ? 'Ekstra sug' : by ? 'Bypass' : gen === null ? 'Kører' : Math.round(Math.max(0, Math.min(100, gen))) + ' %'); t('mt2', vaek ? 'ingen forbindelse' : off ? 'ingen frisk luft' : bad ? 'fugten er høj' : by ? 'uden om veksleren' : gen === null ? '' : 'varme genbrugt');
    const ve = q('.ve'), ch = vaek ? ['Offline', X] : alarm > 0 ? [alarm > 1 ? alarm + ' alarmer' : 'Alarm', X] : sk ? ['Skift filter', Y] : off ? ['Slukket', '#c4d1e6'] : bad ? ['Ekstra sug', Y] : ['Alt er godt', G]; txt(ve.querySelector('.ak-c span'), ch[0]); var_(ve, '--c', ch[1]); ve.classList.toggle('fejl', alarm > 0);
    const ord = f === null ? '' : f < 30 ? 'meget tørt' : f < 40 ? 'lidt tørt' : f <= 60 ? 'godt' : f <= 70 ? 'fugtigt' : 'meget fugtigt', ff = f === null ? '#c4d1e6' : f >= 40 && f <= 60 ? G : f < 30 || f > 70 ? X : Y;
    html(ve.querySelector('.ak-t'), f === null ? '–' : Math.round(f) + '<small> %</small>'); txt(ve.querySelector('.ak-u'), 'luftfugtighed' + (ord ? ' · ' + ord : '')); const u = ve.querySelector('.skl u'); u.hidden = f === null; if (f !== null) { u.style.left = Math.max(2, Math.min(98, (f - 20) / 60 * 100)).toFixed(1) + '%'; u.style.borderColor = ff; }
    ve.querySelectorAll('.gv button').forEach((b) => { const p = b.dataset.v === (el._vis || 'fugt'); b.classList.toggle('on', p); b.setAttribute('aria-pressed', p); }); html(ve.querySelector('.gr'), graf());
    const fr = sk ? 0 : dage === null ? 0 : Math.max(0, Math.min(1, dage / iv)), fc = sk ? X : dage !== null && dage <= 14 ? Y : G; html(ve.querySelector('.fi'), '<svg viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="35" fill="none" stroke="' + (sk ? X : '#33425c') + '" stroke-width="8"></circle><circle cx="42" cy="42" r="35" fill="none" stroke="' + fc + '" stroke-width="8" stroke-linecap="round" pathLength="100" stroke-dasharray="' + (fr * 100).toFixed(0) + ' 200" transform="rotate(-90 42 42)"' + (fr ? '' : ' opacity="0"') + '></circle><text x="42" y="50" text-anchor="middle" font-size="23" font-weight="600" fill="#f6f9ff">' + (sk ? '!' : dage === null ? '–' : Math.round(dage)) + '</text></svg><span><b>Filter</b><em>' + (sk ? 'Skal skiftes nu' : dage === null ? 'Ukendt' : Math.round(dage) === 1 ? '1 dag til skift' : Math.round(dage) + ' dage til skift') + '</em></span>');
    txt(q('.ho .ak-c span'), vaek ? 'Offline' : trin === null ? '' : trin === 0 ? 'Trin 0' : 'Trin ' + trin); el.querySelectorAll('.tk').forEach((b) => { const p = Number(b.dataset.v) === trin; b.classList.toggle('on', p); b.classList.toggle('busy', !!P.trin && p); b.setAttribute('aria-pressed', p); b.disabled = doed(S(ID.trin)); });
    txt(q('.bl'), vaek ? 'Anlægget svarer ikke lige nu' : bi === null ? '' : off ? 'Anlægget er slukket' : bad ? 'Skruer selv op, til fugten er væk' : by ? 'Bypass er åben og køler huset' : grund || 'Normal ventilation');
    const at = S(ID.klima)?.attributes || {}, mt = venter('temp') ?? (Number.isFinite(Number(at.temperature)) && !doed(S(ID.klima)) ? Number(at.temperature) : null), op = S(ID.prog)?.attributes?.options || [];
    if (!el._opt) html(q('.hx-b'), '<div class="ju' + (mt === null ? ' sl' : '') + '"><span><em>Ønsket temperatur</em><b>' + (mt === null ? '—' : mt + '°') + '</b></span><button type="button" data-a="temp" data-d="-1" aria-label="Koldere">−</button><button type="button" data-a="temp" data-d="1" aria-label="Varmere">+</button></div>' + (op.length && !doed(S(ID.prog)) ? '<label class="vl"><span>Program</span><select aria-label="Program">' + op.map((o) => '<option value="' + esc(o) + '"' + (o === pr ? ' selected' : '') + '>' + esc(PN[o] || o) + '</option>').join('') + '</select>' + ned + '</label>' : '')
      + '<div class="ak-f"><div><span>Bypass</span><b>' + (doed(S(ID.bypass)) ? '—' : esc(st(ID.bypass))) + '</b></div><div class="' + (alarm > 0 ? 'gul' : '') + '"><span>Alarmer</span><b>' + (vaek ? '—' : alarm > 0 ? alarm : 'Ingen') + '</b></div></div>' + (el._fejl > Date.now() ? '<div class="hx-n gul">Det kunne ikke sendes. Prøv igen</div>' : '')); };
  /* Pop-uppen tegnes forfra, hver gang den åbnes, så uret stoppes, når den gamle udgave er væk */
  el._start = () => { if (el._iv) return; let v = 0; el._iv = setInterval(() => { if (el.isConnected) { v = 0; if (el._hass) el._run(); } else if (++v > 5) { clearInterval(el._iv); el._iv = 0; } }, 1000); };
}
el._start();
el._hass = hass;
el._run();
return '';
};

/* ---------- Opsætning og oversættelse af navne ----------
   Koden bruger faste navne som sensor.bil_batteriniveau. Her bliver de oversat til de enheder, der står i kortets opsætning. */
const liste = (v) => (v === undefined || v === null || v === '' ? [] : Array.isArray(v) ? v : [v]).filter((x) => x !== null && x !== '');
const VENT = { klima: 'climate.vent_klima', trin: 'number.vent_trin', program: 'select.vent_program', fugt: 'sensor.vent_fugt', ude: 'sensor.vent_ude', ind: 'sensor.vent_ind', fra: 'sensor.vent_fra', ud: 'sensor.vent_ud', varmegenbrug: 'sensor.vent_varmegenbrug', blaeser_ind: 'sensor.vent_blaeser_ind', blaeser_ud: 'sensor.vent_blaeser_ud', bypass: 'sensor.vent_bypass', aarsag: 'sensor.vent_aarsag', spjaeld: 'binary_sensor.vent_spjaeld', alarmer: 'sensor.vent_alarmer', filter: 'binary_sensor.vent_filter', filter_dage: 'sensor.vent_filter_dage', filter_interval: 'sensor.vent_filter_interval' };
const STROEM = { pris: 'sensor.elpris', pris_i_morgen: 'binary_sensor.elpris_i_morgen', koeb: 'sensor.stroem_koeb', salg: 'sensor.stroem_salg', sol: 'sensor.stroem_sol', ladeboks: 'sensor.stroem_ladeboks', co2: 'sensor.stroem_co2' };
const BIL = { batteri: 'sensor.bil_batteriniveau', raekkevidde: 'sensor.bil_elektrisk_raekkevidde', maal: 'sensor.bil_lademal', kapacitet: 'sensor.bil_batterikapacitet_energi', lader: 'binary_sensor.bil_oplader_i_ojeblikket', stik: 'binary_sensor.bil_ladekabel_tilsluttet', effekt: 'sensor.bil_ladeeffekt', resttid: 'sensor.bil_resterende_ladetid', laas: 'binary_sensor.bil_dore_last', placering: 'device_tracker.cc_geolocation', kilometer: 'sensor.bil_kilometerstand', opdateret: 'sensor.bil_seneste_opdatering', smart: 'input_boolean.elbil_smart_opladning', klar_kl: 'input_datetime.elbil_klar_kl', styring: 'input_select.elbil_styring', ladeplan: 'sensor.elbil_ladeplan', ladet_i_dag: 'sensor.ev_lader_kwh_24_timer', ladet_maaned: 'sensor.ev_lader_kwh_1_manede', ladet_aar: 'sensor.ev_lader_kwh_1_ar', kroner_i_dag: 'sensor.elbil_opladning_i_dag', kroner_maaned: 'sensor.elbil_opladning_maned', kroner_aar: 'sensor.elbil_opladning_ar' };
const MASKINER = { vaskemaskine: 'Vaskemaskine', toerretumbler: 'Tørretumbler', opvasker: 'Opvasker', ovn: 'Ovn', dampovn: 'Dampovn' };
const laesOpsaetning = (c) => {
  const C = { familie: null, vejr: '', kalendere: [], rum: [], porte: [], kameraer: [], stroem: {}, musik: [], stoevsuger: [], ventilation: null, bil: null, maskiner: {}, airfryer: '', beskeder: [], flise: null, genveje: {}, enheder: {}, luk_efter: 0, ...c };
  for (const k of ['kalendere', 'rum', 'porte', 'kameraer', 'musik', 'stoevsuger', 'beskeder']) C[k] = liste(C[k]);
  for (const k of ['stroem', 'maskiner', 'genveje', 'enheder']) C[k] = C[k] || {};
  C.rum = C.rum.slice(0, 3).map((r) => ({ ...r, lys: liste(r.lys) })); C.porte = C.porte.slice(0, 2); C.kameraer = C.kameraer.slice(0, 3);
  C.maskiner = Object.fromEntries(Object.entries(C.maskiner).filter(([k, v]) => MASKINER[k] && liste(v).length)); C.lys = [...new Set(C.rum.flatMap((r) => r.lys))];
  if (C.familie) C.familie.personer = liste(C.familie.personer);
  const ens = {}, start = {}, fast = (C.fast = {}), saet = (navn, id) => { if (/^\d+([.,]\d+)?$/.test(String(id ?? ''))) fast[navn] = { entity_id: navn, state: String(id).replace(',', '.'), attributes: {}, last_changed: '', last_updated: '' }; else if (id) ens[navn] = String(id); };
  saet('weather.vejr', C.vejr); saet('calendar.helligdage', C.helligdage); saet('calendar.foedselsdage', C.foedselsdage);
  for (const k in STROEM) saet(STROEM[k], C.stroem[k]);
  (C.familie?.personer || []).forEach((p, i) => saet('person.person_' + (i + 1), p.enhed)); C.porte.forEach((p, i) => saet('cover.port_' + (i + 1), p.enhed));
  C.kameraer.forEach((k, i) => { saet('camera.kam_' + (i + 1), k.enhed); saet('binary_sensor.kam_' + (i + 1) + '_person', k.person); saet('binary_sensor.kam_' + (i + 1) + '_bil', k.bil); });
  if (C.ventilation) for (const k in VENT) saet(VENT[k], C.ventilation[k]);
  if (C.bil) { for (const k in BIL) saet(BIL[k], C.bil[k]); start.bil = liste(C.bil.vag_connect); start.cc = liste(C.bil.connectedcars); start.ladeboks = liste(C.bil.ladeboks); }
  for (const k in C.maskiner) start[k] = liste(C.maskiner[k]); start.airfryer = liste(C.airfryer);
  for (const [k, v] of Object.entries(C.enheder)) saet(k, v);
  /* Fast navn -> dine enheder. Er der flere mulige begyndelser, bruges den første, der findes. */
  const M = /^([a-z_]+)\.([a-z]+)_(.+)$/;
  C.id = (id, st) => { if (typeof id !== 'string') return id; if (ens[id]) return ens[id]; const m = M.exec(id), l = m && start[m[2]]; if (!l || !l.length) return id; const k = l.map((s) => m[1] + '.' + String(s).replace(/^[a-z_]+\./, '').replace(/_+$/, '') + '_' + m[3]); return (st && k.find((x) => x in st)) || k[0]; };
  return C; };
/* Et hass-objekt, der kender de faste navne. Alt andet går uændret videre til Home Assistant. */
const HUSK = new WeakMap();
const oversaet = (hass, C) => { if (!hass) return hass; let m = HUSK.get(hass); if (m) return m;
  const st = hass.states, id = (x) => Array.isArray(x) ? x.map(id) : C.id(x, st), laas = C.bil && /^lock\./.test(C.bil.laas || '');
  m = Object.create(hass); m.vs = { C, id, hass };
  m.states = new Proxy(st, { get: (t, k) => { if (typeof k !== 'string') return t[k]; if (C.fast[k]) return C.fast[k]; const s = t[C.id(k, t)]; return laas && s && k === BIL.laas ? { ...s, state: s.state === 'locked' ? 'off' : s.state === 'unlocked' ? 'on' : s.state } : s; }, has: (t, k) => typeof k === 'string' ? C.id(k, t) in t : k in t });
  m.callService = (d, s, x, t, ...r) => hass.callService(d, s, x && x.entity_id ? { ...x, entity_id: id(x.entity_id) } : x, t && t.entity_id ? { ...t, entity_id: id(t.entity_id) } : t, ...r);
  m.callWS = (b) => { const u = { ...b }, spurgt = {}, over = (l) => liste(l).map((x) => { const y = id(x); spurgt[y] = x; return y; }), tilbage = (o) => o && typeof o === 'object' && !Array.isArray(o) ? Object.fromEntries(Object.entries(o).map(([k, v]) => [spurgt[k] || k, v])) : o;
    if (b.target?.entity_id) u.target = { ...b.target, entity_id: over(b.target.entity_id) }; if (b.entity_ids) u.entity_ids = over(b.entity_ids); if (b.statistic_ids) u.statistic_ids = over(b.statistic_ids);
    return hass.callWS(u).then((r) => r && r.response ? { ...r, response: tilbage(r.response) } : tilbage(r)); };
  HUSK.set(hass, m); return m; };
const levende = (h) => { const n = document.querySelector('home-assistant')?.hass; return n && h?.vs ? oversaet(n, h.vs.C) : n; };

/* ---------- Selve kortet ---------- */
const VINDUER = { bil: ['Bilen', 'M5 16l1.500-5.500A2 2 0 0 1 8.400 9h7.200a2 2 0 0 1 1.900 1.500L19 16M4 16h16v3H4zM7 19v1.500M17 19v1.500M7.500 16v.01M16.500 16v.01', (C) => !!C.bil], airfryer: ['Airfryer', 'M6 3h12l1.500 9v7a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-7zM4.500 12h15M10 15.500h4M9 6.500h6', (C) => liste(C.airfryer).length > 0],
  ventilation: ['Ventilation', 'M12 10.500C8 6 9 3 12 3s3.500 4 0 7.500M13.500 12C18 8 21 9 21 12s-4 3.500-7.500 0M12 13.500C16 18 15 21 12 21s-3.500-4 0-7.500M10.500 12C6 16 3 15 3 12s4-3.500 7.500 0', (C) => !!C.ventilation], vaskemaskine: ['Vaskemaskine', 'M5 3h14v18H5zM5 8h14M8 5.500h.01M11 5.500h.01M12 10.500a4 4 0 1 0 0 8 4 4 0 0 0 0-8z'],
  toerretumbler: ['Tørretumbler', 'M5 3h14v18H5zM5 8h14M8 5.500h.01M12 10.500a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM10.500 16.500q-1-1.500 0-2.500t0-2M13.500 16.500q-1-1.500 0-2.500t0-2'], opvasker: ['Opvasker', 'M5 3h14v18H5zM5 8h14M8 5.500h.01M11 5.500h.01M12 11c2 2.400 2.600 3.400 2.600 4.400a2.600 2.600 0 0 1-5.200 0c0-1 .6-2 2.600-4.400z'], ovn: ['Ovn', 'M4 4h16v16H4zM4 9h16M7 6.500h.01M10 6.500h.01M17 6.500h.01M7 12h10v5H7z'], dampovn: ['Dampovn', 'M4 4h16v16H4zM4 9h16M7 6.500h.01M17 6.500h.01M10 17q-1.500-1.500 0-2.500t0-2.500M14 17q-1.500-1.500 0-2.500t0-2.500'] };
const findes = (C, h) => { const v = VINDUER[h]; return !!v && (v[2] ? v[2](C) : !!C.maskiner[h]); };
/* Hver del ligger i sit eget rum, så stilene ikke blander sig */
const rum = (vaert, stil, tegn) => { const r = vaert.attachShadow({ mode: 'open' }); r.innerHTML = '<style></style><style></style><ha-card style="display:block"><div class="bubble-container" style="display:block"><div class="bubble-button-card-container" style="display:block"></div></div></ha-card>'; const [a, b] = r.querySelectorAll('style'); a.textContent = ':host { display: block; font-family: Roboto, "Segoe UI", sans-serif; color: #f6f9ff; line-height: normal; }\n' + stil; return (h) => { const c = tegn(h, r) || ''; if (b._c !== c) { b._c = c; b.textContent = c; } }; };
class Vaegskaerm extends HTMLElement {
  setConfig(c) { if (!c || typeof c !== 'object') throw new Error('Opsætningen mangler'); this._C = laesOpsaetning(JSON.parse(JSON.stringify(c))); if (this.shadowRoot) this.shadowRoot.innerHTML = ''; this._klar = false; this._pop = {}; if (this._hass) this._tegn(); }
  getCardSize() { return 12; }
  static getStubConfig() { return { vejr: 'weather.forecast_home', familie: { navn: 'Hjemme', personer: [] } }; }
  set hass(h) { this._hass = h; if (!this._C || this._t) return; this._t = setTimeout(() => { this._t = 0; this._tegn(); }, this._klar ? 250 : 0); }
  connectedCallback() { this._lyt = this._lyt || (() => this._skift()); for (const t of ['location-changed', 'popstate', 'hashchange']) window.addEventListener(t, this._lyt); this._maaler = this._maaler || new ResizeObserver(() => this._maal()); this._maaler.observe(this); this._str = this._str || (() => this._maal()); window.addEventListener('resize', this._str);
    this._roert = Date.now(); this._rl = this._rl || (() => { this._roert = Date.now(); }); window.addEventListener('pointerdown', this._rl, true); this._tast = this._tast || ((ev) => { if (ev.key === 'Escape' && this._aaben && !ev.defaultPrevented && !document.querySelector('home-assistant')?.shadowRoot?.querySelector('ha-more-info-dialog')?.shadowRoot?.childElementCount) this._luk(); }); window.addEventListener('keydown', this._tast); clearInterval(this._iv); this._iv = setInterval(() => { const n = Number(this._C?.luk_efter); if (n > 0 && this._aaben && Date.now() - this._roert > n * 1000) this._luk(); }, 5000); if (this._klar) this._skift(); }
  disconnectedCallback() { for (const t of ['location-changed', 'popstate', 'hashchange']) window.removeEventListener(t, this._lyt); this._maaler?.disconnect(); window.removeEventListener('resize', this._str); window.removeEventListener('pointerdown', this._rl, true); window.removeEventListener('keydown', this._tast); clearInterval(this._iv); }
  _byg() { const s = this.shadowRoot || this.attachShadow({ mode: 'open' }); s.innerHTML = '<style>' + KORT_STIL + BIL_HOVED_STIL + '</style><div class="flade"><div class="forside"></div></div><div class="lag"></div>'; this._forside = rum(s.querySelector('.forside'), FORSIDE_STIL, tegnForside); s.querySelector('.lag').addEventListener('click', () => this._luk());
    if (!this._info) { this._info = (ev) => { const id = ev.detail?.entityId; if (id && this._hass) ev.detail.entityId = this._C.id(id, this._hass.states); }; this.addEventListener('hass-more-info', this._info, true); }
    this._klar = true; this._maalt = ''; this._aaben = ''; this._maal(); }
  /* Skærmens mål: kortet fylder resten af siden, også når Home Assistants menu og top er synlige */
  _maal() { const f = this.shadowRoot?.querySelector('.flade'); if (!f) return; const r = this.getBoundingClientRect(), w = r.width, h = Math.max(320, innerHeight - Math.max(0, r.top)); if (!w) return; const v = [w, h].join(); if (this._maalt === v) return; this._maalt = v; f.style.setProperty('--vsu', Math.min(w / 1920, h / 1080) + 'px'); f.style.setProperty('--vsh', h + 'px'); f.style.height = h + 'px'; const p = this._pop?.[this._aaben]; if (p) this._pas(p); }
  _tegn() { if (!this._hass) return; if (!this._klar) this._byg(); const h = oversaet(this._hass, this._C); try { this._forside(h); } catch (e) { console.error('Vægskærm: forside', e); } this._skift(); const p = this._pop[this._aaben]; if (p) this._vis(p, h); }
  _vis(p, h) { try { if (p.hoved) p.hoved(h); p.tegn(h); } catch (e) { console.error('Vægskærm: ' + this._aaben, e); } this._pas(p); }
  /* På en mindre skærm gøres vinduet mindre, så man ikke skal rulle */
  _pas(p) { const d = p.d, w = innerWidth, m = [w, innerHeight].join(); if (p.m !== m) { p.m = m; p.z = w < 900 ? 1 : Math.min(1, (w - 48) / 1500); d.style.setProperty('--z', p.z); } if (w < 900) return; for (let i = 0; i < 4 && d.scrollHeight > d.clientHeight + 1 && p.z > 0.55; i++) { p.z = Math.max(0.55, p.z * Math.max(0.6, d.clientHeight / d.scrollHeight) * 0.995); d.style.setProperty('--z', p.z); } }
  _skift() { if (!this._klar || !this._hass) return; const h = location.hash.slice(1), ny = findes(this._C, h) ? h : ''; if (ny === this._aaben) return; const s = this.shadowRoot; this._pop[this._aaben]?.d.classList.remove('aa'); this._aaben = ny; s.querySelector('.lag').classList.toggle('aa', !!ny); if (!ny) return;
    const p = this._pop[ny] || (this._pop[ny] = this._vindue(ny)); this._vis(p, oversaet(this._hass, this._C)); void p.d.offsetWidth; p.d.classList.add('aa'); p.d.scrollTop = 0; }
  _luk() { if (!location.hash) return; history.replaceState(history.state, '', location.pathname + location.search); window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: true } })); }
  _vindue(n) { const v = VINDUER[n], navn = n === 'bil' && this._C.bil.titel || v[0], d = document.createElement('section'); d.className = 'pu' + (n === 'ventilation' ? ' br' : ''); d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', navn);
    d.innerHTML = '<div class="puh"><span class="ik"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + v[1] + '"></path></svg></span><div class="bubble-name"></div><button type="button" class="luk" aria-label="Luk"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg></button></div><div class="ind"></div>'; d.querySelector('.bubble-name').textContent = navn;
    d.querySelector('.puh').style.backgroundImage = 'url("' + TOPBILLEDE + '")'; d.querySelector('.luk').addEventListener('click', () => this._luk()); this.shadowRoot.append(d); const i = d.querySelector('.ind'); new ResizeObserver(() => { const p = this._pop[n]; if (p && this._aaben === n) this._pas(p); }).observe(i);
    const T = { bil: [BIL_STIL, tegnBil], airfryer: [AIRFRYER_STIL, tegnAirfryer], ventilation: [VENTILATION_STIL, tegnVentilation] }[n] || [MASKINE_STIL, (h, r) => tegnMaskine(h, r, MASKINE[n])]; return { d, tegn: rum(i, T[0], T[1]), hoved: n === 'bil' ? (h) => tegnBilHoved(h, d) : null }; }
}
if (!customElements.get('vaegskaerm-kort')) customElements.define('vaegskaerm-kort', Vaegskaerm);
(window.customCards = window.customCards || []).push({ type: 'vaegskaerm-kort', name: 'Vægskærm', description: 'En hel forside til en fast skærm på væggen' });
console.info('%c Vægskærm ' + UDGAVE + ' ', 'background:#1c2940;color:#98e6d3;border-radius:4px');
})();
