{
  const root=document.documentElement, calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.classList.add('js');
  // Background films play only while they are on screen, and stay paused if the visitor pauses them.
  const seen=new IntersectionObserver(list=>{ for(const {target,isIntersecting} of list) isIntersecting && !target.dataset.held ? target.play().catch(()=>{}) : target.pause(); },{threshold:.25});
  for(const film of document.querySelectorAll('.loop'))
  {
    const hold=film.nextElementSibling;
    const set=held=>{ held ? film.dataset.held=1 : delete film.dataset.held; hold.textContent=held?'Play':'Pause'; hold.setAttribute('aria-label',(held?'Play':'Pause')+' the film'); };
    set(calm); seen.observe(film);
    hold.addEventListener('click',()=>{ const held=!film.dataset.held; set(held); held ? film.pause() : film.play(); });
  }
  // Films with sound start only when asked.
  for(const box of document.querySelectorAll('.film'))
  {
    const clip=box.querySelector('video');
    box.querySelector('.play').addEventListener('click',()=>{ clip.currentTime=0; clip.controls=true; clip.play(); clip.focus(); box.classList.add('on'); });
    clip.addEventListener('ended',()=>{ box.classList.remove('on'); clip.controls=false; clip.load(); });
  }
  // The island clock fades through its pictures, one on top of the next.
  for(const clock of document.querySelectorAll('.clock'))
  {
    const dial=clock.querySelector('input'), skies=[...clock.querySelectorAll('.sky img')], hours=[...clock.querySelectorAll('.hours button')]; let glide=0;
    const turn=at=>{ skies.forEach((sky,i)=>{ sky.style.opacity=i?Math.min(1,Math.max(0,at-i+1)):1; }); const near=Math.round(at); hours.forEach((h,i)=>h.classList.toggle('on',i===near)); dial.setAttribute('aria-valuetext',hours[near].textContent); };
    dial.addEventListener('input',()=>{ cancelAnimationFrame(glide); turn(+dial.value); });
    hours.forEach((h,i)=>h.addEventListener('click',()=>{ cancelAnimationFrame(glide); const from=+dial.value, began=performance.now(), span=calm?1:500+450*Math.abs(i-from);
      const step=now=>{ const k=Math.min(1,Math.max(0,(now-began)/span)), at=from+(i-from)*k*k*(3-2*k); dial.value=at; turn(at); if(k<1) glide=requestAnimationFrame(step); }; glide=requestAnimationFrame(step); }));
    turn(+dial.value);
  }
  const tabs=[...document.querySelectorAll('[data-hero]')];
  if(tabs.length)
  {
    const show=id=>{ for(const t of tabs) { t.setAttribute('aria-pressed',t.dataset.hero===id); document.getElementById(t.dataset.hero).classList.toggle('on',t.dataset.hero===id); } };
    const asked=()=>{ const id=location.hash.slice(1); show(tabs.some(t=>t.dataset.hero===id)?id:tabs[0].dataset.hero); };
    for(const t of tabs) t.addEventListener('click',()=>{ show(t.dataset.hero); history.replaceState(null,'','#'+t.dataset.hero); });
    addEventListener('hashchange',asked); asked();
  }
}
