document.querySelectorAll('.bb-hero, .me-wave').forEach(hero => {
  const canvas = hero.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const control = hero.querySelector('button');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let paused=reduce.matches, visible=true, frame=0, previous=0, time=0;
  let w,h,color,aim=0,shift=0;
  const palette=['#8785ff','#56eee3','#9abfff','#ffb3cf','#fff1cc','#bba3ff','#7ad9ff','#fdc8cd'];
  function draw() {
    ctx.clearRect(0,0,w,h);
    ctx.globalCompositeOperation='lighter';
    ctx.strokeStyle=color;
    ctx.lineWidth=w < 650 ? .65 : .9;
    const n=w<650?38:58;
    const steps=Math.ceil(w/7);
    for(let i=0;i<n;i++){
      const a=i/(n-1)-.5;
      ctx.beginPath();
      for(let j=0;j<=steps;j++){
        const x=j/steps, v=x*5.4+time*.63+shift*.45;
        const y=.53+.13*Math.sin(v+time*.27)+.53*a*Math.cos(x*4.6+time*.35-.7)+.077*Math.sin(v*1.6+a*4+shift);
        ctx.lineTo(x*w,y*h);
        if((i*37+j*13)%11===0){
          ctx.fillStyle=palette[(i+j)%8];
          ctx.globalAlpha=.26+.22*Math.sin(time*2+i*4+j);
          ctx.fillRect(x*w,y*h,1.6,1.6);
        }
      }
      ctx.globalAlpha=.42+.27*Math.cos(a*5+time);
      ctx.stroke();
    }
  }
  function resize(){
    const ratio=Math.min(devicePixelRatio||1,2);
    w=canvas.clientWidth;h=canvas.clientHeight;
    canvas.width=w*ratio;canvas.height=h*ratio;
    ctx.setTransform(ratio,0,0,ratio,0,0);
    color=ctx.createLinearGradient(0,0,w,0);
    palette.forEach((c,i)=>color.addColorStop(i/(palette.length-1),c));
    draw();
  }
  function tick(now){
    if(now-previous>=32){
      time+=Math.min(now-previous,60)/1000;
      previous=now;
      shift+=(aim-shift)*.075;
      draw();
    }
    frame=requestAnimationFrame(tick);
  }
  function sync(){
    cancelAnimationFrame(frame);
    if(!paused&&visible&&!document.hidden) frame=requestAnimationFrame(tick);
    control.textContent=paused?'▶':'Ⅱ';
    control.setAttribute('aria-label',paused?'웨이브 재생':'웨이브 일시 정지');
  }
  resize();
  canvas.classList.add('ready');
  control.hidden=false;
  control.onclick=()=>{paused=!paused;sync()};
  hero.addEventListener('pointermove',e=>{aim=(e.clientX-hero.getBoundingClientRect().left)/w-.5});
  hero.addEventListener('pointerleave',()=>{aim=0});
  window.addEventListener('resize',resize);
  document.addEventListener('visibilitychange',sync);
  reduce.addEventListener('change',()=>{paused=reduce.matches;sync()});
  if('IntersectionObserver' in window) new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(hero);
  sync();
});
