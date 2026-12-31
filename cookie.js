(function(){if(localStorage.getItem('cookie-ok'))return;var d=document.createElement('div');d.style.cssText='position:fixed;bottom:0;left:0;right:0;background:#222;color:#fff;padding:14px 18px;font-family:sans-serif;font-size:14px;z-index:9999;display:flex;gap:14px;align-items:center;justify-content:center;flex-wrap:wrap';d.innerHTML='<span>We use cookies to improve your experience and show relevant ads.</span><button id="ck-ok" style="background:#f5b301;border:0;padding:8px 20px;border-radius:20px;font-weight:bold;cursor:pointer">Accept</button>';document.body.appendChild(d);document.getElementById('ck-ok').onclick=function(){localStorage.setItem('cookie-ok','1');d.remove();};})();

/* Share-link fix: rebuild share URLs with properly encoded title + canonical
   URL. Older pages shipped raw spaces / unencoded params that broke sharing. */
(function(){
  'use strict';
  function fix(){
    var canon=document.querySelector('link[rel="canonical"]');
    var url=(canon&&canon.href)||window.location.href.split('#')[0];
    var title=document.title||'';
    var links=document.querySelectorAll('a[href*="wa.me/"],a[href*="facebook.com/sharer"],a[href*="twitter.com/intent"],a[href*="x.com/intent"],a[href*="t.me/share"]');
    Array.prototype.forEach.call(links,function(a){
      try{
        var u=new URL(a.href);
        if(u.hostname==='wa.me'){ u.search=''; u.searchParams.set('text',title+' \u2014 '+url); }
        else if(u.hostname.indexOf('facebook.com')>-1){ u.search=''; u.searchParams.set('u',url); }
        else if(u.hostname==='t.me'){ u.search=''; u.searchParams.set('url',url); u.searchParams.set('text',title); }
        else { u.search=''; u.searchParams.set('text',title); u.searchParams.set('url',url); }
        a.href=u.toString();
      }catch(e){}
    });
  }
  if(document.readyState==='loading'){ document.addEventListener('DOMContentLoaded',fix); } else { fix(); }
})();
