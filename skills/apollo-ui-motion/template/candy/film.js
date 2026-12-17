(function(){
const DUR = window.DUR;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const tl = gsap.timeline({ paused: true });
const SPRING = "elastic.out(1, 0.75)";
let seed = 7; const rnd = (a, b) => { seed = (seed * 9301 + 49297) % 233280; return a + (b - a) * seed / 233280; };

// ---------- build message cards ----------
const MSG = [
  ['س','سارة','السلام، الكورس متاح؟','9:41','y'], ['أ','أحمد','قداش سعر الاشتراك؟','9:38',''], ['م','مريم','نبي نسأل على الموعد','9:35','l'],
  ['ي','يوسف','وصلتني الفاتورة؟','9:30','g'], ['ه','هدى','عندكم توصيل لبنغازي؟','9:22',''], ['ع','علي','شكرًا، نستنى ردكم','9:18','y'],
  ['ن','نور','الرابط ما يفتحش','9:12','l'], ['خ','خالد','متى يبدا الكورس؟','9:05',''], ['ر','ريم','فيه خصم للطلبة؟','8:58','g'],
  ['ط','طارق','نبي نغيّر الموعد','8:51','y'], ['ل','ليلى','كيف ندفع؟','8:44',''], ['ح','حمزة','الحساب ما يفتحش','8:40','l'],
  ['د','دعاء','عندي سؤال صغير','8:33','g'], ['ف','فرح','وين نلقى الدرس؟','8:27',''],
];
const world = $('#world');
MSG.forEach((m, i) => {
  const c = document.createElement('div'); c.className = 'card'; c.id = 'k' + i;
  c.innerHTML = `<div class="av ${m[4]}">${m[0]}</div><div class="tx2"><div class="nm">${m[1]}</div><div class="pv">${m[2]}</div></div><div class="tm"><span class="ltr">${m[3]}</span><i class="dot"></i></div>`;
  world.appendChild(c);
});
const K = $$('.card');

// ---------- balls ----------
const BL = $('#balls');
const ball = (id, cls, s, x, y) => { const b = document.createElement('div'); b.className = 'ball ' + cls; b.id = id; b.style.cssText = `--s:${s}px;left:${x}px;top:${y}px`; BL.appendChild(b); return b; };
const shadow = (id, s, x, y) => { const d = document.createElement('div'); d.className = 'shd'; d.id = id; d.style.cssText = `--s:${s}px;left:${x}px;top:${y - s * 0.11}px`; BL.appendChild(d); return d; };
// scene-1 flock
const F1 = [['a1','pink',190,190,560,0],['a2','blue',120,430,470,0],['a3','violet',170,800,610,0],['a4','green',130,930,1180,1],
            ['a5','cyan',260,900,1500,9],['a6','orange',150,150,1560,6],['a7','yellow',90,620,380,2]];
F1.forEach(f => ball(f[0], f[1], f[2], f[3], f[4]));
// corner framing set (scenes 4-6)
const F2 = [['c1','blue',150,120,330,0],['c2','pink',170,965,300,0],['c3','orange',140,960,1640,4],['c4','green',110,110,1610,6]];
F2.forEach(f => ball(f[0], f[1], f[2], f[3], f[4]));
// finale floor set: id, cls, size, x, contactY, blur
const F3 = [['d1','blue',150,75,990,4],['d2','violet',200,200,1160,0],['d3','yellow',90,250,800,1],['d4','orange',110,780,800,2],
            ['d5','cyan',110,860,860,1],['d6','green',150,950,1000,0],['d7','pink',230,900,1210,0]];
F3.forEach(f => { shadow('h' + f[0], f[2], f[3], f[4]); ball(f[0], f[1], f[2], f[3], f[4] - f[2] / 2); });
shadow('horb', 220, 540, 1020);
$('#horb').style.zIndex = 17; $('#orb').style.zIndex = 17;

// chips + panel rows
const CH = 'سأميهعنخرطلحدف'.split('');
CH.forEach(ch => { const i = document.createElement('i'); i.textContent = ch; $('#chips').appendChild(i); });
const PR = [['س','سارة','السعر 120 د.ل للكورس كامل','y'],['أ','أحمد','الاشتراك شهري أو سنوي','' ],['م','مريم','الموعد السبت 8 المغرب','l'],['ي','يوسف','بعتنالك الفاتورة توا','g']];
const CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
PR.forEach(p => { const r = document.createElement('div'); r.className = 'prow';
  r.innerHTML = `<div class="av ${p[3]}">${p[0]}</div><div class="tx2"><div class="nm">${p[1]}</div><div class="pv">${p[2]}</div></div><div class="chk"><i>${CHECK}</i></div>`; $('#prows').appendChild(r); });

// ---------- measure (layout is deterministic) ----------
const s1t = $('#s1t'), s1c = $('#s1c');
const s1w = s1t.offsetWidth;
s1c.style.left = (s1t.offsetLeft + s1w + 4) + 'px'; s1c.style.top = (s1t.offsetTop + 14) + 'px'; s1c.style.height = (s1t.offsetHeight - 28) + 'px'; s1c.style.right = 'auto';
$('#inl').style.opacity = 1; const sb = $('#send').getBoundingClientRect(); $('#inl').style.opacity = 0;
const SEND = { x: sb.left + sb.width / 2, y: sb.top + sb.height / 2 };
// brand: orb on the right, wordmark's right edge anchored beside it (no width measuring: fonts may load late)
const OS = 0.74; const BR = { x: 700, y: 910 };

// ---------- initial states ----------
gsap.set('#world', { rotationX: 36, rotationZ: -16, rotationY: 4, z: -760 });
gsap.set('#phone', { z: 220, rotationY: -40, rotationZ: 12, rotationX: 10 });
K.forEach((c, i) => { const z = rnd(-520, 380);
  gsap.set(c, { x: rnd(-430, 430), y: rnd(-860, 860), z, rotationZ: rnd(-38, 38), rotationX: rnd(-24, 24), rotationY: rnd(-30, 30), filter: `blur(${Math.min(7, Math.abs(z - 120) / 90).toFixed(1)}px)` }); });
F1.forEach(f => gsap.set('#' + f[0], { scale: 0.85, filter: `blur(${f[5]}px)` }));
F2.forEach(f => gsap.set('#' + f[0], { scale: 0, filter: `blur(${f[5]}px)` }));
F3.forEach(f => { gsap.set('#' + f[0], { y: -(f[4] + 400), filter: `blur(${f[5]}px)` }); gsap.set('#h' + f[0], { opacity: 0, scale: 0.3 }); });
gsap.set('#orb', { scale: 0 }); gsap.set('#horb', { opacity: 0, scale: 0.3 });
gsap.set(s1t, { clipPath: 'inset(-30% 0% -30% 100%)' }); gsap.set(s1c, { opacity: 0 });
gsap.set('#ipill', { scaleX: 0.08, opacity: 0 }); gsap.set('#ipTx', { clipPath: 'inset(-30% 0% -30% 100%)' }); gsap.set('#send', { scale: 0 });
gsap.set(['#iw1', '#iw2'], { opacity: 0, filter: 'blur(10px)' });
gsap.set('.chk i', { scale: 0 }); gsap.set('#chips i', { scale: 0 });
gsap.set('#word', { clipPath: 'inset(-30% 0% -30% 100%)' });

const blurIn = (sel, at, d = 0.4, y = 24) => tl.fromTo(sel, { opacity: 0, y, filter: 'blur(14px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: d, ease: 'expo.out', immediateRender: false }, at);
const blurOut = (sel, at, d = 0.3) => tl.to(sel, { opacity: 0, filter: 'blur(14px)', duration: d, ease: 'power2.in' }, at);
const typeR = (sel, at, d) => { const n = (typeof sel === "string" ? $(sel) : sel).textContent.length; tl.to(sel, { clipPath: 'inset(-30% 0% -30% 0%)', duration: d, ease: `steps(${n})` }, at); };

// ===== S1 0–3.2  camera flies through a 3D field of messages + phone =====
tl.to('#world', { rotationX: 16, rotationZ: -5, rotationY: 8, z: 140, duration: 3.1, ease: 'power2.inOut' }, 0);
tl.to('#phone', { rotationY: 14, rotationZ: 4, rotationX: 2, duration: 3.0, ease: 'power2.inOut' }, 0);
K.forEach((c, i) => tl.to(c, { rotationZ: '+=' + rnd(-10, 10), y: '-=' + rnd(40, 140), duration: 3.2, ease: 'none' }, 0));
F1.forEach(f => tl.to('#' + f[0], { x: (f[3] - 540) * 0.25, y: (f[4] - 900) * 0.18 - 60, scale: 1.05, duration: 3.0, ease: 'sine.inOut' }, 0));
// exit: balls rush past the lens, phone falls back
F1.forEach(f => tl.to('#' + f[0], { x: (f[3] - 540) * 1.6, y: (f[4] - 900) * 1.5, scale: 1.9, filter: 'blur(18px)', opacity: 0, duration: 0.6, ease: 'power3.in' }, 2.85));
tl.to('#phone', { z: -1100, rotationY: 40, opacity: 0, filter: 'blur(14px)', duration: 0.7, ease: 'power3.in' }, 2.9);

// ===== S2 3.2–6.0  camera settles flat, messages drift, typed line =====
tl.to('#world', { rotationX: 0, rotationZ: 0, rotationY: 0, z: 0, duration: 0.9, ease: 'power3.inOut' }, 3.0);
const P2 = [[-170,-620,-120],[200,-470,-260],[-210,-330,-60],[180,-200,-180],[-190,260,-160],[220,400,-60],[-160,540,-240],[200,680,-120]];
K.forEach((c, i) => { if (i < 8) { const p = P2[i];
    tl.to(c, { x: p[0], y: p[1], z: p[2], rotationX: 0, rotationY: 0, rotationZ: rnd(-5, 5), filter: `blur(${(Math.abs(p[2]) / 70).toFixed(1)}px)`, duration: 0.9, ease: 'power3.inOut' }, 3.0);
    tl.to(c, { y: p[1] - 50, duration: 2.6, ease: 'none' }, 3.9);
  } else tl.to(c, { z: -1600, opacity: 0, duration: 0.7, ease: 'power2.in' }, 3.0); });
tl.set('#s1', { opacity: 1 }, 3.95);
tl.set(s1c, { opacity: 1 }, 3.95);
typeR(s1t, 4.05, 1.0);
tl.to(s1c, { x: -s1w - 10, duration: 1.0, ease: `steps(${s1t.textContent.length})` }, 4.05);
[5.15, 5.55].forEach(t => { tl.set(s1c, { opacity: 0 }, t); tl.set(s1c, { opacity: 1 }, t + 0.2); });
blurOut('#s1', 5.9, 0.3);

// ===== S3 6.0–8.4  messages pile into an inbox; one goes unanswered =====
K.forEach((c, i) => { if (i < 6) tl.to(c, { x: 0, y: -300 + i * 124, z: 0, rotationZ: 0, filter: 'blur(0px)', opacity: 1, duration: 0.6, ease: 'expo.out' }, 6.0 + i * 0.04);
                       else if (i < 8) tl.to(c, { z: -1400, opacity: 0, duration: 0.5, ease: 'power2.in' }, 6.0); });
tl.to('#k2', { backgroundColor: '#ffe1d8', scale: 1.04, duration: 0.25, ease: 'power2.out' }, 6.85);
tl.to('#k2 .dot', { backgroundColor: '#ff5a3c', scale: 1.5, duration: 0.25, ease: 'back.out(3)' }, 6.85);
const P3 = [[-220,-560,-200],[240,-420,-320],[-230,230,-40],[230,380,-260],[-200,520,-180],[220,640,-360]];
K.forEach((c, i) => { if (i < 6) { const p = P3[i];
  tl.to(c, { x: p[0], y: p[1], z: p[2], rotationZ: i === 2 ? -7 : rnd(-6, 6), filter: i === 2 ? 'blur(0px)' : `blur(${(Math.abs(p[2]) / 60).toFixed(1)}px)`, opacity: i === 2 ? 1 : 0.75, duration: 0.7, ease: 'power3.inOut' }, 7.25);
  tl.to(c, { y: p[1] - 40, duration: 1.0, ease: 'none' }, 7.95); } });
gsap.set('#s2', { top: 860 });
blurIn('#s2', 7.55, 0.45);
tl.to('#k2', { x: -900, rotationZ: -18, opacity: 0, filter: 'blur(10px)', duration: 0.6, ease: 'power3.in' }, 8.1);
blurOut('#s2', 8.25, 0.25);
K.forEach((c, i) => { if (i < 6 && i !== 2) tl.to(c, { z: -1600, opacity: 0, duration: 0.45, ease: 'power2.in' }, 8.2); });

// ===== S4 8.5–9.6  logo orb pops, candy framing =====
tl.to('#orb', { opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(2.2)' }, 8.55);
tl.fromTo('#ring', { opacity: 0.9, scale: 0.9 }, { opacity: 0, scale: 2.3, duration: 0.8, ease: 'expo.out', immediateRender: false }, 8.65);
F2.forEach((f, i) => tl.to('#' + f[0], { scale: 1, duration: 0.6, ease: SPRING }, 8.75 + i * 0.08));
F2.forEach((f, i) => tl.to('#' + f[0], { y: i % 2 ? 26 : -26, duration: 5.4, ease: 'sine.inOut' }, 9.4));
tl.to('#orb .dots i', { y: -10, duration: 0.18, ease: 'power2.out', stagger: 0.07, yoyo: true, repeat: 1 }, 9.1);

// ===== S5 9.6–11.8  "تقني [pill] يرد." =====
tl.to('#orb', { left: SEND.x, top: SEND.y, scale: 64 / 220, duration: 0.55, ease: 'expo.inOut' }, 9.6);
tl.set('#inl', { opacity: 1 }, 9.7);
tl.to('#ipill', { opacity: 1, scaleX: 1, duration: 0.5, ease: 'expo.out' }, 9.75);
tl.to(['#iw1', '#iw2'], { opacity: 1, filter: 'blur(0px)', duration: 0.4, ease: 'expo.out', stagger: 0.08 }, 9.85);
tl.set('#send', { scale: 1 }, 10.15); tl.set('#orb', { opacity: 0 }, 10.15);
typeR('#ipTx', 10.3, 1.0);
tl.to('#send', { scale: 0.82, duration: 0.09, ease: 'power2.in' }, 11.4);
tl.to('#send', { scale: 1, duration: 0.4, ease: 'back.out(3)' }, 11.49);
tl.to('#ipTx', { y: -50, opacity: 0, duration: 0.3, ease: 'power3.in' }, 11.5);
blurOut('#inl', 11.75, 0.3);

// ===== S6 11.9–14.7  results: replies, counter, chips =====
blurIn('#panel', 11.95, 0.5, 40);
$$('.chk i').forEach((c, i) => tl.to(c, { scale: 1, duration: 0.4, ease: 'back.out(2.6)' }, 12.25 + i * 0.22));
blurIn('#count', 12.3, 0.45);
tl.fromTo('#num', { innerText: 0 }, { innerText: 227, duration: 1.6, ease: 'power2.out', modifiers: { innerText: v => Math.round(v) }, immediateRender: false }, 12.35);
$$('#chips i').forEach((c, i) => tl.to(c, { scale: 1, duration: 0.3, ease: 'back.out(2.4)' }, 12.45 + i * 0.1));
tl.fromTo('#btn', { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(2)', immediateRender: false }, 13.95);
tl.to('#btn', { scale: 0.92, duration: 0.09 }, 14.35); tl.to('#btn', { scale: 1, duration: 0.3, ease: 'back.out(3)' }, 14.44);
blurOut(['#panel', '#count', '#chips', '#btn'], 14.7, 0.3);
F2.forEach(f => tl.to('#' + f[0], { x: (f[3] - 540) * 0.9, y: -(f[4] < 900 ? 500 : -500), opacity: 0, filter: 'blur(16px)', duration: 0.5, ease: 'power3.in' }, 14.65));

// ===== S7 14.9–19.5  candy rain on a floor, logo + wordmark =====
tl.to(['#floor', '#horizon'], { opacity: 1, duration: 0.6, ease: 'power2.out' }, 14.85);
F3.forEach((f, i) => { const at = 14.95 + [0, .18, .1, .3, .22, .06, .14][i];
  tl.to('#' + f[0], { y: 0, duration: 1.0, ease: 'bounce.out' }, at);
  tl.to('#h' + f[0], { opacity: 1, scale: 1, duration: 1.0, ease: 'bounce.out' }, at); });
gsap.set('#ring', { left: 540, top: 910 });
tl.set('#orb', { left: 540, top: 910, scale: 1, y: -1300, opacity: 1 }, 15.2);
tl.to('#orb', { y: 0, duration: 1.05, ease: 'bounce.out' }, 15.3);
tl.to('#horb', { opacity: 1, scale: 1, duration: 1.05, ease: 'bounce.out' }, 15.3);
tl.to('#orb', { left: BR.x, scale: OS, duration: 0.65, ease: 'expo.inOut' }, 16.45);
tl.to('#horb', { left: BR.x, scale: OS, duration: 0.65, ease: 'expo.inOut' }, 16.45);
tl.fromTo('#word', { x: 40 }, { clipPath: 'inset(-30% 0% -30% 0%)', x: 0, duration: 0.7, ease: 'expo.out', immediateRender: false }, 16.75);
tl.fromTo('#word', { filter: 'blur(8px)' }, { filter: 'blur(0px)', duration: 0.5, ease: 'expo.out', immediateRender: false }, 16.75);
gsap.set('#tag', { top: 1090 }); gsap.set('#handle', { top: 1180 });
blurIn('#tag', 17.25, 0.5, 20);
tl.fromTo('#handle', { opacity: 0 }, { opacity: 1, duration: 0.4, immediateRender: false }, 17.6);
tl.to('#orb .dots i', { y: -9, duration: 0.16, ease: 'power2.out', stagger: 0.07, yoyo: true, repeat: 1 }, 17.9);
// slow breathing camera on the whole end frame
tl.to(['#balls', '#brand', '#tag', '#handle'], { scale: 1.03, transformOrigin: '540px 960px', duration: 2.4, ease: 'sine.inOut' }, 17.0);

tl.set({}, {}, DUR);
window.__timelines = window.__timelines || {};
window.__timelines['main'] = tl;
window.__tl = tl;
window.seek = t => tl.seek(t);
tl.seek(0);
})();
