/* Pictoflex site stats: cookieless page views + contact clicks. No personal data is stored. */
(function(){
  if(navigator.webdriver||/^(localhost|127\.)/.test(location.hostname))return;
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
