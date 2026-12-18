/* Pictoflex site stats: cookieless page views + contact clicks. No personal data is stored. */
(function(){
  if(navigator.webdriver||/^(localhost|127\.)/.test(location.hostname))return;
  /* Owner opt-out: open any page with ?me=1 once on each of your devices (?me=0 to undo). */
  try{var mq=new URLSearchParams(location.search).get('me');
    if(mq==='1'){localStorage.setItem('pfx_me','1');alertMe('Views from this device are no longer counted.')}
    else if(mq==='0'){localStorage.removeItem('pfx_me');alertMe('Views from this device are counted again.')}
    if(localStorage.getItem('pfx_me')==='1')return}catch(_){}
  function alertMe(t){var d=document.createElement('div');d.textContent=t;d.setAttribute('role','status');
    d.style.cssText='position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:99999;background:#111;color:#fff;padding:12px 18px;border-radius:999px;font:600 14px system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.3)';
    (document.body||document.documentElement).appendChild(d);setTimeout(function(){d.remove()},4000)}
  var URL_='https://hszxsjsofmerwhebyixi.supabase.co/functions/v1/hit',q=new URLSearchParams(location.search);
  function send(e,l){var b=JSON.stringify({e:e,l:l||'',p:location.pathname,r:document.referrer,us:q.get('utm_source')||'',um:q.get('utm_medium')||'',uc:q.get('utm_campaign')||'',w:innerWidth});
    try{if(navigator.sendBeacon&&navigator.sendBeacon(URL_,new Blob([b],{type:'text/plain'})))return}catch(_){}
    try{fetch(URL_,{method:'POST',body:b,keepalive:true,mode:'no-cors',headers:{'Content-Type':'text/plain'}})}catch(_){}}
  send('view');
  document.addEventListener('click',function(ev){var a=ev.target.closest&&ev.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href')||'',t=(a.textContent||'').trim().slice(0,60);
    if(/calendly\.com/.test(h))send('book_click',t);
    else if(/wa\.me|whatsapp/.test(h))send('whatsapp_click',t);
    else if(/^tel:/.test(h))send('call_click',t);
    else if(/^mailto:/.test(h))send('email_click',t);
    else if(/free-audit|\/a\/|\/audit/.test(h))send('audit_click',t)},true);
})();
