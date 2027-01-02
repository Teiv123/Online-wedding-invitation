(function(){
  var cover=document.getElementById('cover');
  if(cover&&!cover.querySelector('.deco')){
    var d=document.createElement('div');d.className='deco';d.setAttribute('aria-hidden','true');
    var h='<i class="glow"></i><i class="waves"></i><i class="cloud c1"></i><i class="cloud c2"></i><i class="cloud c3"></i><i class="crane k1"></i><i class="crane k2"></i>';
    for(var i=0;i<18;i++){h+='<i class="dust" style="--x:'+(Math.random()*96).toFixed(1)+'%;--y:'+(Math.random()*92).toFixed(1)+'%;--s:'+(4+Math.random()*8).toFixed(1)+'px;--d:'+(3+Math.random()*4).toFixed(1)+'s;--w:'+(Math.random()*5).toFixed(1)+'s"></i>';}
    d.innerHTML=h;cover.insertBefore(d,cover.firstChild);
  }
  var btn=document.getElementById('open-button');
  if(btn)btn.addEventListener('click',function(){
    if(btn.classList.contains('opened')||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    var r=btn.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
    for(var i=0;i<36;i++){var s=document.createElement('span');s.className='burst-dot';
      var a=Math.random()*6.283,m=70+Math.random()*190;
      s.style.cssText='left:'+cx+'px;top:'+cy+'px;--dx:'+Math.cos(a)*m+'px;--dy:'+(Math.sin(a)*m-60)+'px';
      document.body.appendChild(s);setTimeout(function(e){e.remove()},1500,s);}
  },true);
  var audio=document.getElementById('wedding-music'),tg=document.getElementById('music-toggle');
  if(audio&&tg){var sync=function(){tg.classList.toggle('paused',audio.paused)};
    ['play','pause','ended'].forEach(function(e){audio.addEventListener(e,sync)});sync();}
})();
