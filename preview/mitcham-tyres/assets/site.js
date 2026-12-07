(function(){
const WA='447360615101';
const S={
 focus:{plate:'SAMPLE 1',veh:'Ford Focus 1.0 EcoBoost Zetec, 2018',sizes:[['Front and rear','205/60 R16','92V']]},
 golf:{plate:'SAMPLE 2',veh:'Volkswagen Golf 1.5 TSI Life, 2021',sizes:[['Front and rear','205/55 R16','91V']]},
 cclass:{plate:'SAMPLE 3',veh:'Mercedes-Benz C-Class AMG Line, 2019',sizes:[['Front','225/45 R18','95Y'],['Rear','245/40 R18','97Y']]}
};
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const waLink=msg=>`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
function wheel(size){
  const el=$('#wheel');if(!el)return;
  let tread='';for(let i=0;i<48;i++){const a=i*7.5*Math.PI/180;tread+=`<line x1="${(150+136*Math.cos(a)).toFixed(1)}" y1="${(150+136*Math.sin(a)).toFixed(1)}" x2="${(150+146*Math.cos(a+.05)).toFixed(1)}" y2="${(150+146*Math.sin(a+.05)).toFixed(1)}" stroke="#2b2d31" stroke-width="6"/>`}
  let spokes='';for(let i=0;i<5;i++)spokes+=`<rect x="144" y="70" width="12" height="62" rx="5" fill="#c7cbd1" transform="rotate(${i*72} 150 150)"/>`;
  el.innerHTML=`<defs><path id="arcT" d="M 52 150 A 98 98 0 0 1 248 150"/></defs><circle cx="150" cy="150" r="146" fill="#141517"/>${tread}<circle cx="150" cy="150" r="128" fill="#1d1f22"/><text font-family="Archivo, Arial, sans-serif" font-weight="900" font-size="24" fill="#f2c200" letter-spacing="2"><textPath href="#arcT" startOffset="50%" text-anchor="middle">${esc(size)}</textPath></text><circle cx="150" cy="150" r="84" fill="#9aa0a8"/><circle cx="150" cy="150" r="78" fill="#2b2d31"/>${spokes}<circle cx="150" cy="150" r="22" fill="#e1e4e8"/><circle cx="150" cy="150" r="8" fill="#141517"/>`;
}
function show(o){
  const r=$('#result');if(!r)return;
  $('#veh').textContent=o.veh||'';
  $('#resTitle').textContent=o.sizes.length>1?'Your car takes two sizes':'Your tyre size';
  $('#sizes').innerHTML=o.sizes.map(([w,s,l])=>`<div class="size"><small>${esc(w)}</small><b>${esc(s)}</b>${l?` <small style="display:inline">${esc(l)}</small>`:''}</div>`).join('');
  wheel(o.sizes[0][1].length<14?o.sizes[0][1]:'YOUR SIZE');
  const sz=o.sizes.filter(s=>/\d/.test(s[1]));
  const msg=sz.length?`Hi, can I get a price for ${sz.map(s=>(sz.length>1?s[0]+': ':'')+s[1]).join(', ')} tyres?`+(o.plate?` Reg: ${o.plate}`:'')+(o.veh?` (${o.veh})`:''):`Hi, can I get a tyre price?`+(o.plate?` My reg is ${o.plate}.`:'')+` I'll send a photo of my tyre.`;
  document.querySelectorAll('.js-wa').forEach(a=>a.href=waLink(msg));
  $('#resNote').textContent=o.note||'Sizes shown are the manufacturer’s standard fitment. We double-check against your actual tyres before fitting.';
  r.hidden=false;r.scrollIntoView({behavior:'smooth',block:'start'});
}
const SAMPLE_NOTE='This is a sample result. Live registration lookup switches on when the website goes live.';
document.querySelectorAll('[data-s]').forEach(b=>b.addEventListener('click',()=>{const s=S[b.dataset.s];const i=$('#reg');if(i)i.value=s.plate;show({...s,note:SAMPLE_NOTE})}));
const reg=$('#reg');
if(reg){
  reg.addEventListener('input',e=>{e.target.value=e.target.value.toUpperCase().replace(/[^A-Z0-9 ]/g,'')});
  $('#regForm').addEventListener('submit',e=>{e.preventDefault();const v=reg.value.trim();if(v.replace(/\s/g,'').length<2){reg.focus();return}
    const s=Object.values(S).find(x=>x.plate===v);if(s){show({...s,note:SAMPLE_NOTE});return}
    show({plate:v,veh:'',sizes:[['Your size','Check sidewall','']],note:'Live registration lookup switches on when the website goes live. For now, choose your size under “Know your size already?”, or tap WhatsApp and send us a photo of your tyre.'});
  });
  const opt=(el,arr,d)=>{el.innerHTML=arr.map(v=>`<option${v===d?' selected':''}>${v}</option>`).join('')};
  opt($('#sw'),[145,155,165,175,185,195,205,215,225,235,245,255,265,275,285,295,305],205);
  opt($('#sp'),[25,30,35,40,45,50,55,60,65,70,75,80],55);
  opt($('#sr'),['R13','R14','R15','R16','R17','R18','R19','R20','R21','R22'],'R16');
  $('#useSize').addEventListener('click',()=>show({plate:reg.value.trim(),veh:'',sizes:[['Front and rear',`${$('#sw').value}/${$('#sp').value} ${$('#sr').value}`,'']]}));
}
// open now + today
const now=new Date(),d=(now.getDay()+6)%7,h=now.getHours()+now.getMinutes()/60,isOpen=h>=9&&h<18;
document.querySelectorAll('.hours tr').forEach((tr,i)=>{if(i===d)tr.classList.add('today')});
document.querySelectorAll('.open').forEach(o=>{o.classList.toggle('on',isOpen);const s=o.querySelector('span');if(s)s.textContent=isOpen?'Open now until 6pm':'Closed now. Open 9am to 6pm'});
// size-page WhatsApp buttons carry their size
document.querySelectorAll('[data-wa]').forEach(a=>a.href=waLink(a.dataset.wa));
})();
