(function(){
  'use strict';

  // Only favourite emojis for blast
  const EMOJI_BLAST_SET = ['🖤','👀','👻','✌️'];
  const FLOAT_SET = ['🎂','🎉','✨','🥳','🖤','👻','✌️','👀'];

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const rand = (a,b) => a + Math.random()*(b-a);

  document.addEventListener('DOMContentLoaded', ()=>{
    initSplash();
    bindEarlyButtons();
    initBackgroundCanvas();
  });

  function initSplash(){
    const splash = $('#splash');
    const num = $('#splash-number');
    const app = $('#app');
    let count = 5;
    num.textContent = count;
    const iv = setInterval(()=>{
      count--;
      if(count <= 0){
        clearInterval(iv);
        splash.style.display='none';
        app.classList.remove('hidden');
        app.setAttribute('aria-hidden','false');
        onAppShow();
      } else {
        num.textContent = count;
        num.animate([{ transform:'scale(1)' },{ transform:'scale(1.06)' },{ transform:'scale(1)' }], { duration:700, easing:'ease-out' });
      }
    }, 1000);
  }

  function onAppShow(){
    startHappyText();
    startBirthdayCountdown(new Date(2004,9,10)); // Oct 10, 2004
    startFloatingEmojiSpawner();
    initCakeState();
    initFireworksEngine();
    setTimeout(()=> { launchFireworksBurst(4); spawnConfettiBurst(48); }, 300);
    attachButtons();
  }

  function startHappyText(){
    const el = $('#happyText');
    const left = el.querySelector('.happy-word');
    const right = el.querySelector('.birthday-word');
    const textL = 'Happy';
    const textR = 'Birthday';
    let i=0, j=0;
    left.textContent = ''; right.textContent = '';
    // type left then right
    const t1 = setInterval(()=>{
      i++; left.textContent = '🖤 ' + textL.slice(0,i);
      if(i >= textL.length){ clearInterval(t1);
        const t2 = setInterval(()=>{
          j++; right.textContent = textR.slice(0,j) + (j === textR.length ? ' 👀' : '');
          if(j >= textR.length){ clearInterval(t2);
            left.textContent = '🖤 ' + textL;
            right.textContent = textR + ' 👀';
            left.animate([
              { transform:'translateY(0) scale(1)' },
              { transform:'translateY(-10px) scale(1.08)' },
              { transform:'translateY(0) scale(1)' }
            ], { duration:1100, easing:'cubic-bezier(.2,.8,.2,1)' });
            right.animate([
              { transform:'translateY(0) scale(1)' },
              { transform:'translateY(-10px) scale(1.08)' },
              { transform:'translateY(0) scale(1)' }
            ], { duration:1100, easing:'cubic-bezier(.2,.8,.2,1)' });
          }
        }, 70);
      }
    }, 70);
  }

  function startBirthdayCountdown(originalDate){
    function nextOcc(){
      const now = new Date();
      let cand = new Date(now.getFullYear(), originalDate.getMonth(), originalDate.getDate(), 0,0,0,0);
      if(cand.getTime() <= Date.now()) cand = new Date(now.getFullYear()+1, originalDate.getMonth(), originalDate.getDate(), 0,0,0,0);
      return cand;
    }
    let target = nextOcc();
    const dd = $('#cd-days'), hh = $('#cd-hours'), mm = $('#cd-mins'), ss = $('#cd-secs');
    function tick(){
      const now = Date.now();
      let diff = target.getTime() - now;
      if(diff < 0) diff = 0;
      const days = Math.floor(diff/(1000*60*60*24));
      const hours = Math.floor((diff%(1000*60*60*24))/(1000*60*60));
      const mins = Math.floor((diff%(1000*60*60))/(1000*60));
      const secs = Math.floor((diff%(1000*60))/1000);
      dd.textContent = String(days).padStart(2,'0');
      hh.textContent = String(hours).padStart(2,'0');
      mm.textContent = String(mins).padStart(2,'0');
      ss.textContent = String(secs).padStart(2,'0');
      [dd,hh,mm,ss].forEach(n=> n.animate([{ transform:'translateY(0) scale(1)' },{ transform:'translateY(-8px) scale(1.03)' },{ transform:'translateY(0) scale(1)' }], { duration:700, easing:'cubic-bezier(.2,.8,.2,1)' }) );
    }
    tick(); setInterval(tick,1000);
  }

  function startFloatingEmojiSpawner(){
    const wrap = $('#floatingEmojis');
    if(!wrap) return;
    setInterval(()=>{
      const e = document.createElement('div');
      e.className = 'float-emoji';
      const size = Math.floor(rand(18,36));
      const left = rand(6,92);
      e.style.left = left + '%';
      e.style.top = '92%';
      e.style.fontSize = size + 'px';
      e.style.position = 'absolute';
      e.style.opacity = 0;
      e.textContent = FLOAT_SET[Math.floor(Math.random()*FLOAT_SET.length)];
      wrap.appendChild(e);
      e.animate([
        { transform:'translateY(0) scale(0.85)', opacity:0 },
        { transform:'translateY(-220px) scale(1)', opacity:1 },
        { transform:'translateY(-420px) scale(0.85)', opacity:0 }
      ], { duration: rand(2600,4200), easing:'cubic-bezier(.2,.8,.2,1)' });
      setTimeout(()=> e.remove(), 4400);
    }, 900);
  }

  function bindEarlyButtons(){
    document.addEventListener('click', (ev) => {
      if(!ev.target) return;
      if(ev.target.id === 'cutCakeBtn') onCutCakeSequence();
    });
  }

  function attachButtons(){
    const cut = $('#cutCakeBtn'); if(cut) cut.addEventListener('click', onCutCakeSequence);
    const fun = $('#funBtn'); if(fun) fun.addEventListener('click', ()=> { spawnConfettiBurst(120); spawnEmojiBurst(22); });
    const mem = $('#memoriesBtn'); if(mem) mem.addEventListener('click', ()=> alert('Memories feature — add images here 📸'));
    const sup = $('#surpriseBtn'); if(sup) sup.addEventListener('click', onSurprise);
    const letter = $('#letterBtn'); if(letter) letter.addEventListener('click', ()=> alert('Letter: implement modal/editor ✉️'));
  }

  function initCakeState(){
    $$('.cake-layer').forEach(l => { l.style.transform = 'translateX(0) rotate(0deg)'; l.style.opacity = '1'; });
  }

  function onCutCakeSequence(){
    const layers = $$('.cake-layer');
    layers.forEach((layer, idx) => {
      const dir = (idx % 2 === 0) ? -1 : 1;
      layer.animate([
        { transform:'translateX(0) rotate(0deg)', opacity:1 },
        { transform:`translateX(${dir*180}px) rotate(${dir*14}deg)`, opacity:0.22 }
      ], { duration:750, delay: idx*120, easing:'cubic-bezier(.2,.85,.2,1)', fill:'forwards' });
      setTimeout(()=> {
        layer.animate([{ transform:'translateX(0) rotate(0deg)', opacity:1 }], { duration:700, easing:'cubic-bezier(.2,.85,.2,1)', fill:'forwards' });
      }, 1600 + idx*90);
    });
    const flame = document.querySelector('.flame');
    if(flame){
      flame.animate([{ transform:'scaleY(1)', opacity:1 }, { transform:'scaleY(0.06)', opacity:0 }], { duration:420, easing:'ease-out', fill:'forwards' });
    }
    setTimeout(()=> {
      spawnConfettiBurst(240);
      launchFireworksBurst(10);
    }, 420);
    startEmojiBlast(2000);
  }

  function onSurprise(){
    const vid = $('#surpriseVideo'), modal = $('#videoModal');
    if(vid && modal){
      modal.classList.remove('hidden'); modal.style.display='flex'; modal.setAttribute('aria-hidden','false');
      try{ vid.play(); }catch(e){}
      $('#closeVideo').addEventListener('click', ()=>{
        vid.pause(); vid.currentTime = 0; modal.classList.add('hidden'); modal.style.display='none';
      }, { once:true });
    } else {
      alert('Surprise: add "surprise-video.mp4" to the folder to use this.');
    }
  }

  function startEmojiBlast(durationMs=2000){
    const intervalMs = 160;
    const times = Math.ceil(durationMs / intervalMs);
    let fired = 0;
    const t = setInterval(()=>{
      spawnEmojiBurst(6, true);
      fired++;
      if(fired >= times) clearInterval(t);
    }, intervalMs);
  }

  function spawnConfettiBurst(count = 120){
    for(let i=0;i<count;i++){
      const d = document.createElement('div');
      d.className = 'confetti-dot';
      const size = Math.floor(rand(6,12));
      d.style.width = size + 'px'; d.style.height = Math.floor(size*0.62) + 'px';
      d.style.left = (window.innerWidth*0.5 + rand(-260,260)) + 'px';
      d.style.top = (window.innerHeight*0.38 + rand(-60,60)) + 'px';
      d.style.background = `hsl(${Math.floor(rand(0,360))} 90% 60%)`;
      d.style.zIndex = 9999; d.style.opacity = 1;
      d.style.pointerEvents = 'none';
      document.body.appendChild(d);
      const dx = rand(-500,500), dy = rand(180,800);
      d.animate([
        { transform:'translateY(0) rotate(0deg)', opacity:1 },
        { transform:`translate(${dx}px, ${dy}px) rotate(${Math.floor(rand(90,720))}deg)`, opacity:0.04 }
      ], { duration: rand(1200,2400), easing:'cubic-bezier(.2,.8,.2,1)' });
      setTimeout(()=> { try{ d.remove(); }catch(e){} }, 2600 + rand(0,600));
    }
  }

  function spawnEmojiBurst(count=12, smallBurst=false){
    for(let i=0;i<count;i++){
      const e = document.createElement('div');
      e.className = 'burst-emoji';
      e.textContent = EMOJI_BLAST_SET[Math.floor(Math.random()*EMOJI_BLAST_SET.length)];
      const cx = window.innerWidth*0.5 + (smallBurst ? rand(-120,120) : rand(-300,300));
      const cy = window.innerHeight*0.35 + (smallBurst ? rand(-40,40) : rand(-120,120));
      e.style.left = cx + 'px';
      e.style.top = cy + 'px';
      e.style.fontSize = Math.floor(rand(18,44)) + 'px';
      e.style.zIndex = 9999; e.style.pointerEvents = 'none';
      document.body.appendChild(e);
      e.animate([
        { transform:'translateY(0) scale(0.9)', opacity:1 },
        { transform:`translateY(${rand(-160,-360)}px) scale(1)`, opacity:1 },
        { transform:`translateY(${rand(-420,-760)}px) scale(0.85)`, opacity:0 }
      ], { duration: rand(1400,2400), easing:'cubic-bezier(.2,.8,.2,1)' });
      setTimeout(()=> { try{ e.remove(); }catch(e){} }, 2800);
    }
  }

  let fireCanvas, fireCtx, fireworks = [];
  function initFireworksEngine(){
    fireCanvas = $('#fireCanvas');
    if(!fireCanvas) return;
    fireCanvas.width = window.innerWidth; fireCanvas.height = window.innerHeight;
    fireCtx = fireCanvas.getContext('2d');
    requestAnimationFrame(drawFireworks);
  }

  function launchFireworksBurst(amount=4){
    for(let i=0;i<amount;i++){
      fireworks.push(createFirework(rand(120, window.innerWidth-120), rand(80, window.innerHeight/2 - 40)));
    }
  }

  function createFirework(x,y){
    const hue = Math.floor(rand(0,360));
    const parts = [];
    for(let i=0;i<70;i++){
      const angle = rand(0, Math.PI*2);
      const speed = rand(2.5,9);
      parts.push({ x, y, vx: Math.cos(angle)*speed, vy: Math.sin(angle)*speed, life: rand(40,110), hue, size: rand(1.2,3.6) });
    }
    return { parts, ttl: 220 };
  }

  function drawFireworks(){
    if(!fireCtx) return requestAnimationFrame(drawFireworks);
    fireCtx.clearRect(0,0,fireCanvas.width,fireCanvas.height);
    for(let i=fireworks.length-1;i>=0;i--){
      const fw = fireworks[i];
      fw.parts.forEach(p=>{
        fireCtx.beginPath();
        const alpha = Math.max(0, p.life/120);
        fireCtx.fillStyle = `hsla(${p.hue},100%,60%,${alpha})`;
        fireCtx.arc(p.x, p.y, p.size, 0, Math.PI*2);
        fireCtx.fill();
        p.x += p.vx; p.y += p.vy + 0.04;
        p.vx *= 0.995; p.vy *= 0.995;
        p.life -= 1;
      });
      fw.ttl -= 1;
      if(fw.ttl < 0 || fw.parts.every(p => p.life < 0)) fireworks.splice(i,1);
    }
    requestAnimationFrame(drawFireworks);
  }

  let bgCanvas, bgCtx, bgParticles = [];
  function initBackgroundCanvas(){
    bgCanvas = $('#bgCanvas'); if(!bgCanvas) return;
    bgCanvas.width = window.innerWidth; bgCanvas.height = window.innerHeight; bgCtx = bgCanvas.getContext('2d');
    for(let i=0;i<140;i++){
      bgParticles.push({ x: Math.random()*bgCanvas.width, y: Math.random()*bgCanvas.height, r: Math.random()*1.6+0.2, alpha: Math.random()*0.6+0.12, vx: (Math.random()-0.5)*0.18, vy: (Math.random()-0.5)*0.18 });
    }
    requestAnimationFrame(drawBackground);
  }
  function drawBackground(){
    if(!bgCtx) return requestAnimationFrame(drawBackground);
    bgCtx.clearRect(0,0,bgCanvas.width,bgCanvas.height);
    bgCtx.fillStyle = 'rgba(255,255,255,0.01)'; bgCtx.fillRect(0,0,bgCanvas.width,bgCanvas.height);
    bgParticles.forEach(p=>{
      bgCtx.beginPath(); bgCtx.fillStyle = `rgba(255,255,255,${p.alpha})`; bgCtx.arc(p.x,p.y,p.r,0,Math.PI*2); bgCtx.fill();
      p.x += p.vx; p.y += p.vy;
      if(p.x < 0) p.x = bgCanvas.width; if(p.x > bgCanvas.width) p.x = 0;
      if(p.y < 0) p.y = bgCanvas.height; if(p.y > bgCanvas.height) p.y = 0;
    });
    requestAnimationFrame(drawBackground);
  }
    window._birthdayDebug = { spawnConfettiBurst, spawnEmojiBurst, launchFireworksBurst, startEmojiBlast };
})();