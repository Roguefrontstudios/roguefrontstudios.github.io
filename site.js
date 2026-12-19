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
  const tabs=[...document.querySelectorAll('[data-hero]')];
  if(tabs.length)
  {
    const show=id=>{ for(const t of tabs) { t.setAttribute('aria-pressed',t.dataset.hero===id); document.getElementById(t.dataset.hero).classList.toggle('on',t.dataset.hero===id); } };
    const asked=()=>{ const id=location.hash.slice(1); show(tabs.some(t=>t.dataset.hero===id)?id:tabs[0].dataset.hero); };
    for(const t of tabs) t.addEventListener('click',()=>{ show(t.dataset.hero); history.replaceState(null,'','#'+t.dataset.hero); });
    addEventListener('hashchange',asked); asked();
  }
}
