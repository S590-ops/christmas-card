const $=id=>document.getElementById(id);
const colors=['#ff5d6c','#ffcf6b','#6fd3ff','#8cf08c'];
colors.concat(colors,colors).forEach(c=>{const i=document.createElement('i');i.style.color=c;$('lights').append(i)});
[[86,70],[115,84],[70,122],[102,112],[134,128],[48,178],[82,160],[118,172],[152,180],[100,145],[105,55]].forEach(([x,y],k)=>{
  const c=document.createElementNS('http://www.w3.org/2000/svg','circle');
  c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('r',5);c.setAttribute('class','bulb');c.style.color=colors[k%4];$('bulbs').append(c)});

function preview(){
  $('pName').textContent='Merry Christmas, '+($('n').value.trim()||'friend')+'!';
  $('pMsg').textContent=$('m').value;
  $('pFrom').textContent=$('f').value.trim()?'With love from '+$('f').value.trim():'';
}
/* The card travels inside the link as hex text: #c-.... No server needed. */
const enc=o=>'c-'+Array.from(new TextEncoder().encode(JSON.stringify(o)),b=>b.toString(16).padStart(2,'0')).join('');
function load(){
  const h=location.hash.slice(1);
  if(!h.startsWith('c-'))return document.body.classList.remove('viewing');
  try{
    const d=JSON.parse(new TextDecoder().decode(new Uint8Array(h.slice(2).match(/../g).map(x=>parseInt(x,16)))));
    ['n','m','f'].forEach((k,i)=>$(k).value=String(d[i]||''));
    document.body.classList.add('viewing');preview();
  }catch(e){document.body.classList.remove('viewing')}
}
function build(){
  const hash=enc([$('n').value.trim(),$('m').value,$('f').value.trim()]);
  try{history.replaceState(null,'','#'+hash)}catch(e){}
  const base=location.href.split('#')[0];
  const ok=/^https?:\/\//.test(base);
  $('link').value=ok?base+'#'+hash:'';
  $('copy').hidden=$('wa').hidden=!ok;
  $('native').hidden=!ok||!navigator.share;
  $('wa').href='https://wa.me/?text='+encodeURIComponent('A Christmas card for you 🎄 '+$('link').value);
  $('status').textContent=ok?'Your link is ready.':'Put this website online first. A file opened from your phone cannot be shared as a link.';
}
$('form').addEventListener('input',e=>{
  preview();
  if(!$('result').hidden&&e.target.id!=='link')build();
});
$('form').onsubmit=e=>{e.preventDefault();$('result').hidden=false;build()};
$('copy').onclick=async()=>{
  try{await navigator.clipboard.writeText($('link').value);$('status').textContent='Link copied.'}
  catch(e){$('link').select();$('status').textContent='Press and hold the selected link to copy it.'}
};
$('native').onclick=()=>navigator.share({title:'A Christmas card for you',url:$('link').value}).catch(()=>{$('status').textContent='Sharing did not open. Use Copy link.'});
$('make').onclick=()=>{try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
  document.body.classList.remove('viewing');$('n').value=$('f').value='';preview()};
addEventListener('hashchange',load);

const cv=$('snow'),g=cv.getContext('2d');
const flakes=Array.from({length:80},()=>({x:Math.random(),y:Math.random(),r:Math.random()*2+1,p:Math.random()*6}));
function snow(t){
  const w=cv.width=cv.clientWidth,h=cv.height=cv.clientHeight;
  g.fillStyle='rgba(255,255,255,.8)';
  for(const f of flakes){
    f.y=(f.y+f.r*.0006)%1;
    g.beginPath();g.arc(f.x*w+Math.sin(t/900+f.p)*9,f.y*h,f.r,0,7);g.fill();
  }
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)requestAnimationFrame(snow);
}
preview();load();requestAnimationFrame(snow);
