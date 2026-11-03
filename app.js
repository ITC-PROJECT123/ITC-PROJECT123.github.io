(function(){
  var KEY='folder-wipe', DUR=window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:600;
  var d=document.createElement('div'); d.className='decor'; d.setAttribute('aria-hidden','true');
  d.innerHTML='<div class="petals">'+'<b></b>'.repeat(10)+'</div><div class="garden">'+'<i></i>'.repeat(9)+'</div>';
  document.body.prepend(d);
  var wipe=document.createElement('div'); wipe.className='wipe'; document.body.appendChild(wipe);
  function set(c,x,y){wipe.style.setProperty('--wc',c);wipe.style.setProperty('--x',x+'px');wipe.style.setProperty('--y',y+'px');}
  // arriving: start covered, then shrink back to where the click happened
  try{
    var s=JSON.parse(sessionStorage.getItem(KEY)||'null');
    if(s){
      sessionStorage.removeItem(KEY);
      set(s.c,s.x,s.y); wipe.classList.add('nt','cover'); void wipe.offsetWidth;
      wipe.classList.remove('nt'); requestAnimationFrame(function(){wipe.classList.remove('cover');});
    }
  }catch(e){}
  window.addEventListener('pageshow',function(e){if(e.persisted)wipe.classList.remove('cover');});
  // leaving: expand colour from the click point, then navigate
  document.addEventListener('click',function(e){
    var a=e.target.closest('a[data-go]');
    if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;
    e.preventDefault();
    var c=getComputedStyle(a).getPropertyValue('--c').trim()||'#fff';
    var x=e.clientX||innerWidth/2, y=e.clientY||innerHeight/2;
    if(!e.clientX){var r=a.getBoundingClientRect();x=r.left+r.width/2;y=r.top+r.height/2;}
    try{sessionStorage.setItem(KEY,JSON.stringify({c:c,x:x,y:y}));}catch(_){}
    set(c,x,y); wipe.classList.add('cover');
    setTimeout(function(){location.href=a.href;},DUR);
  });
})();
