(function(){
  document.querySelectorAll('.screen.carousel').forEach(function(sc){
    var imgs=[].slice.call(sc.querySelectorAll('img'));
    if(imgs.length<2)return;
    var dots=document.createElement('div');dots.className='dots';
    imgs.forEach(function(im,i){var b=document.createElement('button');b.setAttribute('aria-label','captura '+(i+1));
      b.addEventListener('click',function(){show(i);stop();start();});dots.appendChild(b);});
    sc.appendChild(dots);
    var cur=0,timer=null;
    function show(i){cur=i;imgs.forEach(function(im,j){im.classList.toggle('on',j===i);});
      [].forEach.call(dots.children,function(b,j){b.classList.toggle('on',j===i);});}
    function start(){timer=setInterval(function(){show((cur+1)%imgs.length);},4500);}
    function stop(){if(timer)clearInterval(timer);}
    sc.addEventListener('mouseenter',stop);sc.addEventListener('mouseleave',start);
    show(0);start();
  });
})();
(function(){
  document.querySelectorAll('video[data-next]').forEach(function(v){
    v.addEventListener('ended', function(){
      var nx = v.getAttribute('data-next');
      if(!nx) return;
      v.removeAttribute('poster');
      v.src = nx;
      v.play().catch(function(){});
    });
  });
})();
