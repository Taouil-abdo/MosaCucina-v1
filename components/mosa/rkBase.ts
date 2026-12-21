// The Services page's base styles, shared by the pages built in its look
// (Contact, À propos). Copied line for line from MosaServicesKinetic.tsx's CSS:
// tokens, labels, display type, reveal, buttons, sections, steps, FAQ and the
// dark closing section. No header, menu or loading-screen rules: the site bar
// (components/site/SiteHeader) replaces those.
//
// Use inside an element with class "rk".

export const RK_BASE = String.raw`
/* ---------- tokens and base (Services CSS lines 292–298) ---------- */
.rk{--bg:#F0F0F7;--ink:#111219;--accent:#2E3BFF;--mut:#6F707D;--mut2:#A2A3B0;--line:#E2E2EB;--card:#FFFFFF;--e:cubic-bezier(.22,1,.36,1);container-type:inline-size;position:relative;width:100%;background:var(--bg);color:var(--ink);font-family:"Inter",system-ui,-apple-system,sans-serif;font-weight:400;-webkit-font-smoothing:antialiased;overflow-x:clip}
.rk *{box-sizing:border-box;margin:0;padding:0}
:where(.rk) a{color:inherit;text-decoration:none}
.rk img{display:block;max-width:100%}
.rk ::selection{background:var(--accent);color:#fff}
.rk button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
.rk-wrap{width:100%;max-width:1440px;margin:0 auto;padding-left:clamp(20px,4cqw,64px);padding-right:clamp(20px,4cqw,64px)}

/* ---------- micro label, display type (Services CSS lines 300–312) ---------- */
/* ---------- micro label ---------- */
.rk-lab{display:flex;align-items:center;gap:1.2cqw;font-size:clamp(9px,0.72cqw,11px);letter-spacing:.32cqw;text-transform:uppercase;color:var(--mut);font-weight:500;white-space:nowrap}
.rk-lab i{font-style:normal;color:var(--accent)}
.rk-lab--inv{color:var(--mut2)}
.rk-lab--inv i{color:#8FA0FF}

/* ---------- display type ---------- */
.rk-disp{font-weight:500;letter-spacing:-.035em;line-height:.98;text-transform:none}
.rk-line{display:block;overflow:hidden;padding-bottom:.06em;margin-bottom:-.06em}
.rk-line>span{display:block;transform:translateY(115%);transition:transform 1s var(--e)}
.rk-in .rk-line>span,.rk-static .rk-line>span{transform:none}
.rk-echo{position:relative}
.rk-echo::after{content:attr(data-echo);position:absolute;inset:0;color:transparent;-webkit-text-stroke:1px rgba(17,18,25,.14);transform:translate(2.5%,3.5%);pointer-events:none;user-select:none;white-space:pre-wrap}

/* ---------- reveal on scroll, image clip reveal (Services CSS lines 314–324) ---------- */
/* ---------- reveal ---------- */
.rk-rv{opacity:0;transform:translateY(28px);transition:opacity .9s var(--e),transform .9s var(--e)}
.rk-in.rk-rv,.rk-static .rk-rv{opacity:1;transform:none}

/* ---------- image clip reveal ---------- */
.rk-clip .ph{clip-path:inset(0 0 100% 0);transition:clip-path 1.1s var(--e)}
.rk-clip.rk-in .ph{clip-path:inset(0 0 0% 0)}
.rk-clip .ph img{transform:scale(1.18);transition:transform 1.4s var(--e)}
.rk-clip.rk-in .ph img{transform:scale(1)}
.rk-static .rk-clip .ph{clip-path:none}
.rk-static .rk-clip .ph img{transform:none}

/* ---------- buttons (Services CSS lines 386–390) ---------- */
.rk-btn{display:inline-flex;align-items:center;gap:.8cqw;height:clamp(46px,4.4cqw,58px);padding:0 clamp(18px,2cqw,30px);border-radius:999px;background:var(--ink);color:var(--bg);font-size:clamp(11px,.95cqw,14px);letter-spacing:.08cqw;font-weight:500;transition:background-color .3s,color .3s,transform .15s var(--e);white-space:nowrap}
.rk-btn:hover{background:var(--accent)}
.rk-btn:active{transform:scale(.97)}
.rk-btn--ghost{background:transparent;color:var(--ink);box-shadow:inset 0 0 0 1px rgba(17,18,25,.35)}
.rk-btn--ghost:hover{background:rgba(17,18,25,.05);color:var(--ink)}

/* ---------- sections and section head (Services CSS lines 437–441) ---------- */
/* ---------- sections ---------- */
.rk-sec{padding:clamp(70px,10cqw,160px) 0;position:relative}
.rk-sec-head{display:flex;justify-content:space-between;align-items:flex-end;gap:clamp(20px,4cqw,80px);margin-bottom:clamp(36px,6cqw,96px)}
.rk-sec-head h2{font-size:clamp(36px,7.6cqw,120px)}
.rk-sec-side{max-width:34ch;font-size:clamp(12px,1.1cqw,16px);line-height:1.7;color:var(--mut);padding-bottom:.6cqw}

/* ---------- numbered steps (process) (Services CSS lines 466–478) ---------- */
/* process */
.rk-proc{display:grid;grid-template-columns:auto 1fr;gap:clamp(30px,6cqw,120px);align-items:start}
.rk-vtext{writing-mode:vertical-rl;font-size:clamp(40px,7cqw,110px);font-weight:500;letter-spacing:-.02em;color:transparent;-webkit-text-stroke:1px rgba(17,18,25,.35);line-height:1;position:sticky;top:20vh;user-select:none}
.rk-acts{display:flex;flex-direction:column}
.rk-act{display:grid;grid-template-columns:auto 1fr;gap:clamp(20px,3cqw,60px);padding:clamp(26px,3.6cqw,56px) 0;border-top:1px solid var(--line)}
.rk-act:last-child{border-bottom:1px solid var(--line)}
.rk-act .no{font-size:clamp(11px,.9cqw,14px);letter-spacing:.24cqw;color:var(--accent);font-weight:600;padding-top:.6cqw}
.rk-act h3{font-size:clamp(22px,2.6cqw,42px);font-weight:500;letter-spacing:-.025em;margin-bottom:.6cqw}
.rk-act .lead2{font-size:clamp(13px,1.15cqw,17px);color:var(--ink);font-weight:500;margin-bottom:.5cqw}
.rk-act p{font-size:clamp(12px,1.05cqw,15px);line-height:1.7;color:var(--mut);max-width:58ch}
.rk-proc-foot{display:flex;justify-content:space-between;align-items:center;margin-top:clamp(26px,3cqw,48px);gap:20px;flex-wrap:wrap}
.rk-proc-count{font-size:clamp(10px,.85cqw,13px);letter-spacing:.26cqw;color:var(--mut2);font-variant-numeric:tabular-nums}
@media (max-width:900px){.rk-proc{grid-template-columns:1fr}.rk-vtext{position:static;writing-mode:horizontal-tb;-webkit-text-stroke:0;color:var(--mut2);font-size:clamp(28px,8cqw,54px)}}

/* ---------- tags (Services CSS lines 490–493) ---------- */
/* tags */
.rk-tags{display:flex;gap:clamp(8px,1cqw,14px);flex-wrap:wrap}
.rk-tag{font-size:clamp(10px,.85cqw,13px);letter-spacing:.2cqw;text-transform:uppercase;padding:.9cqw 1.8cqw;border:1px solid var(--line);border-radius:999px;color:var(--mut);transition:border-color .3s,color .3s,background-color .3s}
.rk-tag:hover{border-color:var(--accent);color:var(--accent)}

/* ---------- FAQ accordion (Services CSS lines 495–510) ---------- */
/* faq */
.rk-faq{border-top:1px solid var(--line)}
.rk-faq-item{border-bottom:1px solid var(--line)}
.rk-faq-q{width:100%;display:grid;grid-template-columns:auto 1fr auto;gap:clamp(16px,3cqw,48px);align-items:baseline;text-align:left;padding:clamp(22px,3cqw,44px) 0;transition:padding-left .4s var(--e)}
.rk-faq-q:hover{padding-left:1.2cqw}
.rk-faq-q .no{font-size:clamp(10px,.85cqw,13px);letter-spacing:.24cqw;color:var(--accent);font-weight:600}
.rk-faq-q h3{font-size:clamp(18px,2.2cqw,36px);font-weight:500;letter-spacing:-.025em;line-height:1.15;transition:color .3s}
.rk-faq-item.open .rk-faq-q h3{color:var(--accent)}
.rk-faq-ic{width:clamp(34px,3.4cqw,48px);height:clamp(34px,3.4cqw,48px);border:1px solid var(--line);border-radius:50%;display:flex;align-items:center;justify-content:center;transition:transform .5s var(--e),background-color .3s,border-color .3s;flex:none;align-self:center}
.rk-faq-ic::before,.rk-faq-ic::after{content:"";position:absolute;width:12px;height:1px;background:currentColor;transition:transform .4s var(--e)}
.rk-faq-ic::after{transform:rotate(90deg)}
.rk-faq-item.open .rk-faq-ic{transform:rotate(135deg);background:var(--ink);color:var(--bg);border-color:var(--ink)}
.rk-faq-a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .55s var(--e)}
.rk-faq-item.open .rk-faq-a{grid-template-rows:1fr}
.rk-faq-a>div{overflow:hidden}
.rk-faq-a p{font-size:clamp(13px,1.15cqw,16px);line-height:1.75;color:var(--mut);max-width:64ch;padding:0 0 clamp(26px,3.4cqw,52px) calc(clamp(10px,.85cqw,13px) + clamp(16px,3cqw,48px) + clamp(18px,2.2cqw,36px) + 1ch)}

/* ---------- dark closing section, light and outline buttons (Services CSS lines 512–531) ---------- */
/* contact — dark */
.rk-contact{background:var(--ink);color:var(--bg);position:relative;overflow:hidden}
.rk-contact::before{content:"";position:absolute;inset:0;background:radial-gradient(60cqw 40cqw at 80% 0%,rgba(46,59,255,.16),transparent 60%);pointer-events:none}
.rk-contact .rk-sec{padding-bottom:clamp(40px,5cqw,80px)}
.rk-contact h2{color:#F5F5FA}
.rk-contact .rk-sec-side{color:var(--mut2)}
.rk-contact-lead{font-size:clamp(14px,1.4cqw,20px);line-height:1.7;color:#C9CAD6;max-width:56ch;margin-top:clamp(14px,2cqw,24px)}
.rk-contact-acts{display:flex;gap:12px;flex-wrap:wrap;margin-top:clamp(28px,3.6cqw,52px)}
.rk-btn--w{background:var(--bg);color:var(--ink)}
.rk-btn--w:hover{background:var(--accent);color:#fff}
.rk-btn--inv{background:transparent;color:var(--bg);box-shadow:inset 0 0 0 1px rgba(240,240,247,.4)}
.rk-btn--inv:hover{background:rgba(240,240,247,.1);color:var(--bg)}
.rk-cgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(18px,3cqw,48px);margin-top:clamp(50px,7cqw,110px);padding-top:clamp(28px,4cqw,56px);border-top:1px solid rgba(240,240,247,.14)}
.rk-cgrid b{display:block;font-size:clamp(9px,.78cqw,12px);letter-spacing:.28cqw;text-transform:uppercase;color:var(--mut2);font-weight:500;margin-bottom:clamp(8px,1cqw,14px)}
.rk-cgrid a{font-size:clamp(14px,1.5cqw,22px);letter-spacing:-.01em;transition:color .3s}
.rk-cgrid a:hover{color:#8FA0FF}
.rk-foot{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-top:clamp(40px,5cqw,80px);padding-top:clamp(20px,2.6cqw,36px);border-top:1px solid rgba(240,240,247,.14);font-size:clamp(9px,.8cqw,12px);letter-spacing:.2cqw;color:var(--mut2);text-transform:uppercase}
.rk-foot a{transition:color .3s}
.rk-foot a:hover{color:#fff}
@media (max-width:900px){.rk-cgrid{grid-template-columns:1fr;gap:22px}}

/* ---------- reduced motion (Services CSS lines 545–545) ---------- */
@media (prefers-reduced-motion:reduce){.rk-mq-in{animation:none}.rk-gal-in{animation:none}.rk-grain{animation:none}.rk-hero-scroll i{animation:none}.rk-clip .ph,.rk-clip .ph img{transition:none;clip-path:none;transform:none}}
`
