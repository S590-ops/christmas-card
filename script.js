'use strict';
const F={b:'Berkshire Swash',g:'Great Vibes',l:'Lobster',m:'Mountains of Christmas',p:'Pacifico',s:'Playfair Display'};
// name, top colour, bottom colour, text, accent, headline font, illustration, frame
const DESIGNS=[
['Midnight Tree','#0b1d46','#27508f','#fff','#ffd66b','g','tree',0],
['Santa’s Visit','#a5121f','#df3b3b','#fff','#ffe29a','l','santa',1],
['Snowman Morning','#bfe6f5','#f5fcff','#16385c','#c22e3a','p','snowman',2],
['Gift Stack','#174c36','#2e7d52','#fff8e1','#ffcf4d','b','gifts',3],
['Golden Baubles','#211337','#4d2b68','#fff3d0','#f2bd4a','s','baubles',0],
['Cosy Cottage','#152c4a','#6a5b8c','#fff','#ffc978','m','house',1],
['Holly Wreath','#fbf3df','#f0dfbb','#234a32','#b3202e','g','wreath',2],
['Candlelight','#2a0c12','#6e2230','#ffeed2','#ffb84d','s','candle',3],
['Candy Lane','#ffd9df','#fff5f2','#7a1630','#d92c45','p','candy',0],
['Silver Bells','#3b4d63','#8ea3ba','#fff','#ffe08a','b','bells',1],
['Frosted Pine','#e4f1ee','#b4d8d3','#10423c','#a92638','m','tree',3],
['Ruby Santa','#450716','#99152f','#fff4df','#f5c568','b','santa',2],
['Arctic Friend','#06384c','#1188a0','#fff','#aef1ff','m','snowman',0],
['Berry Presents','#661445','#b53573','#fff','#ffdf72','l','gifts',1],
['Teal Ornaments','#d5f3ee','#fdfaf0','#0c4f50','#c4472d','l','baubles',2],
['Northern Home','#03131f','#146b63','#efffff','#8dffc9','g','house',3],
['Evergreen Wreath','#0e3b2b','#166044','#fff6db','#ef5261','s','wreath',0],
['Peach Glow','#ffc7a1','#fff0d9','#60243a','#b23a48','g','candle',1],
['Peppermint Night','#19213f','#8c2147','#fff','#8ff0d0','p','candy',2],
['Ivory Bells','#fffdf4','#ecdcae','#503a10','#9d1f2f','s','bells',3]];
const $=id=>document.getElementById(id);
const DEF='May your home be filled with warmth, laughter and a little bit of magic this Christmas.';
const newId=()=>Math.random().toString(36).slice(2,10);
const q=new URLSearchParams(location.search);
const viewing=q.has('d');
const clamp=n=>Number.isInteger(n)&&n>=0&&n<DESIGNS.length?n:0;
const state={
  d:viewing?clamp(Number(q.get('d'))):Math.floor(Math.random()*DESIGNS.length),
  to:(q.get('to')||'').slice(0,30),from:(q.get('from')||'').slice(0,30),
  msg:(q.get('msg')||(viewing?'':DEF)).slice(0,220),id:q.get('id')||newId()
};

function draw(canvas,s){
  const [,top,bot,ink,acc,font,art,frame]=DESIGNS[s.d];
  const c=canvas.getContext('2d'),k=canvas.width/1080;
  c.setTransform(k,0,0,k,0,0);
  const dot=(x,y,r,f)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
  const box=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
  const poly=(f,...p)=>{c.fillStyle=f;c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.fill()};
  const line=(f,w,path)=>{c.strokeStyle=f;c.lineWidth=w;c.lineCap='round';c.beginPath();path();c.stroke()};
  const g=c.createLinearGradient(0,0,0,1350);g.addColorStop(0,top);g.addColorStop(1,bot);box(0,0,1080,1350,g);

  // snow, seeded by the card id so each link keeps its own pattern
  let n=[...s.id+s.d].reduce((a,ch)=>(a*31+ch.charCodeAt(0))>>>0,7);
  const rnd=()=>(n=(n*1664525+1013904223)>>>0)/4294967296;
  const light=parseInt(top.slice(1,3),16)>180;
  for(let i=0;i<110;i++){
    const x=rnd()*1080,y=rnd()*1350,r=2+rnd()*5,col=light?'#ffffffee':'#ffffff99';
    if(i%9)dot(x,y,r,col);
    else line(light?'#6a9fc0':col,3,()=>{for(let a=0;a<3;a++){const dx=Math.cos(a*1.047)*r*3,dy=Math.sin(a*1.047)*r*3;c.moveTo(x-dx,y-dy);c.lineTo(x+dx,y+dy)}});
  }

  c.fillStyle='#f4fbff';c.beginPath();c.moveTo(0,1260);c.quadraticCurveTo(300,1190,620,1265);c.quadraticCurveTo(880,1320,1080,1230);c.lineTo(1080,1350);c.lineTo(0,1350);c.fill();
  const tree=(x,y,z)=>{
    box(x-18*z,y-35*z,36*z,55*z,'#754522');
    [[190,0,190],[150,105,170],[110,200,150]].forEach(([w,up,h])=>poly('#1c7a46',x-w*z,y-(up+30)*z,x,y-(up+h+30)*z,x+w*z,y-(up+30)*z));
    [[-90,75],[10,95],[95,65],[-50,170],[55,185],[-25,265],[30,310]].forEach(([a,b],i)=>dot(x+a*z,y-b*z,13*z,i%2?'#e8394a':'#ffd24a'));
    dot(x,y-380*z,24*z,'#ffe36e');
  };
  const bauble=(x,y,r,f)=>{line(acc,5,()=>{c.moveTo(x,720);c.lineTo(x,y-r)});box(x-18,y-r-18,36,24,'#d7a83e');dot(x,y,r,f);dot(x-r*.35,y-r*.35,r*.2,'#ffffffaa')};
  const gift=(x,y,w,h,f,r)=>{box(x,y,w,h,f);box(x+w/2-18,y,36,h,r);box(x,y+h*.3,w,28,r);dot(x+w/2-32,y-18,28,r);dot(x+w/2+32,y-18,28,r)};
  const bell=(x,y)=>{c.fillStyle='#f4bd32';c.beginPath();c.moveTo(x-130,y+150);c.quadraticCurveTo(x-70,y+110,x-80,y);c.bezierCurveTo(x-70,y-130,x+70,y-130,x+80,y);c.quadraticCurveTo(x+70,y+110,x+130,y+150);c.fill();dot(x,y+170,30,'#c98d16')};

  const ART={
    tree(){tree(540,1240,1.25);tree(190,1260,.6);tree(890,1250,.7)},
    santa(){
      poly('#fff',350,1000,730,1000,690,1180,540,1260,390,1180);dot(540,950,135,'#f6c7a0');
      [-150,-90,-30,30,90,150].forEach(a=>dot(540+a,1060+(Math.abs(a)<100?55:0),62,'#fff'));
      dot(490,930,15,'#222');dot(590,930,15,'#222');dot(540,985,32,'#e8837c');dot(490,1025,45,'#fff');dot(590,1025,45,'#fff');
      poly('#7d0b18',395,875,540,700,780,850,700,890);box(380,840,320,65,'#fff');dot(790,860,45,'#fff');
    },
    snowman(){
      tree(200,1260,.65);tree(890,1250,.55);dot(540,1120,160,'#fff');dot(540,915,105,'#fff');
      box(435,815,210,28,'#222');box(475,715,130,105,'#222');box(475,785,130,22,'#c71f2d');
      dot(505,890,13,'#222');dot(575,890,13,'#222');poly('#f08a24',540,915,640,940,540,950);
      box(445,1000,190,42,'#c71f2d');box(580,1020,45,120,'#c71f2d');[1085,1140,1195].forEach(y=>dot(540,y,15,'#333'));
    },
    gifts(){gift(230,1040,270,200,'#d52b3f','#ffd45c');gift(530,990,320,250,'#2374ab','#fff');gift(370,850,230,160,'#2f9c5a','#e8394a')},
    baubles(){bauble(310,950,115,'#d52b3f');bauble(540,1070,145,'#e8ae2e');bauble(790,920,105,'#1e8f8a')},
    house(){
      tree(180,1260,.75);tree(910,1250,.65);box(350,960,380,290,'#9b4535');box(650,780,55,140,'#6d2e24');
      poly('#fff',310,980,540,760,770,980);box(500,1110,90,140,'#4b2a1c');
      [390,620].forEach(x=>{box(x,1030,75,75,'#ffd66b');box(x+34,1030,7,75,'#6d2e24')});
    },
    wreath(){
      for(let i=0;i<44;i++){const a=i/44*6.283,x=540+Math.cos(a)*190,y=990+Math.sin(a)*190;dot(x,y,52,i%2?'#1f7a45':'#2f9a58');if(i%5==0)dot(x,y,18,'#d9283c')}
      poly('#d9283c',540,1180,420,1125,430,1240);poly('#d9283c',540,1180,660,1125,650,1240);dot(540,1180,30,'#a81527');
    },
    candle(){
      [[400,930,.8],[540,820,1],[680,980,.7]].forEach(([x,y,z])=>{dot(x,y-70*z,80*z,'#ffd25a44');box(x-48,y,96,1220-y,'#fff1cf');dot(x,y-48*z,32*z,'#ff9f2e');poly('#ff9f2e',x-32*z,y-52*z,x,y-135*z,x+32*z,y-52*z);dot(x,y-42*z,14*z,'#fff3a0')});
      [-240,-160,-80,0,80,160,240].forEach((a,i)=>dot(540+a,1225,55,i%2?'#1f7a45':'#c32b3c'));
    },
    candy(){
      [[390,1],[690,-1]].forEach(([x,v])=>{
        const p=()=>{c.moveTo(x,1230);c.lineTo(x,870);c.arc(x+v*85,870,85,v>0?Math.PI:0,v>0?0:Math.PI,v<0)};
        line('#fff',70,p);c.setLineDash([38,46]);c.lineCap='butt';c.strokeStyle='#d9283c';c.stroke();c.setLineDash([]);
      });
      tree(540,1245,.7);
    },
    bells(){bell(420,940);bell(660,990);dot(540,815,45,'#c71f2d');poly('#c71f2d',540,815,390,750,400,875);poly('#c71f2d',540,815,690,750,680,875)}
  };
  ART[art]();

  c.strokeStyle=acc;c.lineWidth=8;
  if(frame==0)c.strokeRect(36,36,1008,1278);
  if(frame==1){c.strokeRect(30,30,1020,1290);c.lineWidth=3;c.strokeRect(52,52,976,1246)}
  if(frame==2){c.setLineDash([2,30]);c.lineCap='round';c.lineWidth=14;c.strokeRect(38,38,1004,1274);c.setLineDash([])}
  if(frame==3)[[36,36],[1044,36],[36,1314],[1044,1314]].forEach(([x,y])=>{const a=x<500?1:-1,b=y<500?1:-1;line(acc,9,()=>{c.moveTo(x+a*120,y);c.lineTo(x,y);c.lineTo(x,y+b*120)});dot(x+a*30,y+b*30,13,acc)});

  c.textAlign='center';
  const fit=(t,y,size,fam,col)=>{do{c.font=`${size}px "${fam}", serif`}while(c.measureText(t).width>940&&--size>20);c.fillStyle=col;c.fillText(t,540,y)};
  fit('Merry Christmas',185,font=='g'?150:112,F[font],acc);
  if(s.to)fit('Dear '+s.to+',',290,58,F.s,ink);
  const wrap=()=>{
    const out=[];
    s.msg.split('\n').forEach(par=>{
      let l='';
      par.split(' ').forEach(w=>{
        const t=l?l+' '+w:w;
        if(c.measureText(t).width<=880){l=t;return}
        if(l)out.push(l);
        l='';
        for(const ch of w){if(c.measureText(l+ch).width>880){out.push(l);l=''}l+=ch}
      });
      out.push(l);
    });
    return out;
  };
  let size=46,lines;
  do{c.font=`${size}px "${F.s}", serif`;lines=wrap()}while(lines.length*size*1.35>240&&--size>18);
  c.fillStyle=ink;lines.forEach((l,i)=>c.fillText(l,540,370+i*size*1.35));
  if(s.from)fit('With love, '+s.from,655,52,F.p,ink);
  canvas.setAttribute('aria-label',`Christmas card. ${s.to?'Dear '+s.to+'. ':''}${s.msg} ${s.from?'From '+s.from:''}`);
}

function cardURL(s){
  const u=new URL(location.href);
  u.hash='';
  u.search=new URLSearchParams({d:s.d,to:s.to,from:s.from,msg:s.msg,id:s.id});
  return u.href;
}
const fontsReady=text=>Promise.all(Object.values(F).map(f=>document.fonts.load(`40px "${f}"`,text))).catch(()=>{});

function update(){
  draw($('card'),state);
  if(viewing)return;
  const url=cardURL(state);
  $('link').value=url;
  $('wa').href='https://wa.me/?text='+encodeURIComponent(`${state.to?state.to+', ':''}I made you a Christmas card 🎄\n${url}`);
  [...$('designs').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===state.d));
}

if(viewing){
  document.title=state.to?`A Christmas card for ${state.to}`:'A Christmas card for you';
}else{
  DESIGNS.forEach((d,i)=>{
    const b=document.createElement('button'),cv=document.createElement('canvas');
    b.type='button';b.title=d[0];b.setAttribute('aria-label',d[0]);cv.width=160;cv.height=200;
    b.append(cv);b.onclick=()=>{state.d=i;update()};$('designs').append(b);
  });
  ['to','from','msg'].forEach(k=>{
    $(k).value=state[k];
    $(k).oninput=e=>{state[k]=e.target.value;update();fontsReady(e.target.value).then(update)};
  });
  $('new').onclick=()=>{
    Object.assign(state,{d:(state.d+1)%DESIGNS.length,id:newId(),to:'',from:'',msg:DEF});
    ['to','from','msg'].forEach(k=>$(k).value=state[k]);update();$('to').focus();
  };
  $('copy').onclick=async()=>{
    try{await navigator.clipboard.writeText($('link').value);$('status').textContent='Link copied.'}
    catch{$('link').select();$('status').textContent='Press and hold the link above to copy it.'}
  };
  $('png').onclick=async()=>{
    await fontsReady(state.to+state.from+state.msg);update();
    $('card').toBlob(blob=>{
      const a=document.createElement('a');
      a.href=URL.createObjectURL(blob);a.download=`christmas-card-${state.id}.png`;a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),5000);
      $('status').textContent='PNG downloaded.';
    },'image/png');
  };
}
function thumbs(){if(!viewing)[...$('designs').children].forEach((b,i)=>draw(b.firstChild,{d:i,to:'',from:'',msg:'',id:'thumb'}))}
update();thumbs();
fontsReady(state.to+state.from+state.msg).then(()=>{update();thumbs()});
