(function(){
  function vis(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'}
  function find(t){
    if(t.text){var best=null,bs=0;document.querySelectorAll(t.tags||'span,p,div').forEach(function(e){if(e.children.length===0&&e.textContent.trim()===t.text&&vis(e)){var s=parseFloat(getComputedStyle(e).fontSize);if(s>bs){bs=s;best=e}}});return best}
    var l=document.querySelectorAll(t.sel);for(var i=0;i<l.length;i++)if(vis(l[i]))return l[i];return null}
  function place(){
    document.querySelectorAll('.lbal-pin-js').forEach(function(p){p.remove()});
    (window.LBAL_PINS||[]).forEach(function(t){var e=find(t);if(!e)return;var r=e.getBoundingClientRect();
      var p=document.createElement('span');p.className='lbal-pin lbal-pin-js';p.textContent=t.n;
      var x=Math.max(4,r.left+scrollX-(t.dx||34));p.style.cssText='position:absolute;left:'+x+'px;top:'+(r.top+scrollY+(t.dy||0))+'px';
      document.body.appendChild(p)})}
  window.addEventListener('load',function(){place();setTimeout(place,800);setTimeout(place,2500)});
  window.addEventListener('resize',function(){clearTimeout(window.__lp);window.__lp=setTimeout(place,200)});
})();
