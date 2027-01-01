{
// Put the App Store link here on launch day. Empty means "coming soon".
const STORE='';

const $=(id)=>document.getElementById(id),all=(s,el=document)=>[...el.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,art=(n)=>`art/${n}.webp`;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,root=document.documentElement;
const move=(el,frames,o)=>calm?null:el.animate(frames,o);
root.classList.add('js');

// id: [name, centre x, centre y, width, height] on the 900 x 874 body, the same numbers as the app.
const T=[450,590,900,420];
const SETS={
 Hats:{slot:'hat',of:{daisy:['Daisy chain',450,168,440,208],beanie:['Bobble beanie',450,85,440,410],party:['Party popper',450,50,370,459],chef:['Head chef',452,52,560,468],cowboy:['Yeehaw',450,90,600,379],propeller:['Propeller cap',450,90,450,353],pirate:['Poop deck captain',450,125,560,322],tophat:['Sir Poops',450,70,470,391],tproll:['On a roll',482,68,530,429],plunger:['Plunger head',450,30,430,488],wizard:['Stool sorcerer',450,45,540,474],crown:['Number one (two)',450,92,450,395]}},
 Outfits:{slot:'top',flat:1,of:{sailor:['Seaside stripes',...T],hoodie:['Sunny hoodie',...T],jersey:['Number 2 jersey',...T],hawaiian:['Leave me on leave',...T],robe:['Spa day robe',...T],tux:['Black tie',...T],hero:['Captain Flush',...T],astronaut:['Uranus explorer',...T]}},
 Eyewear:{slot:'eyes',of:{sunglasses:['Too cool',450,315,400,154],hearts:['Love is blind',450,312,380,179],goggles:['Splash guard',450,305,390,210],stars:['Superstar',450,308,400,210]}},
 Stuff:{slot:'hand',of:{newspaper:['Morning paper',885,510,150,289],mug:['The trigger',900,500,210,257],phone:['Doomscroller',885,510,160,249],duck:['Quackers',895,490,220,207],balloon:['Lighter now',895,380,230,382],plungerstick:['Trusty plunger',890,470,210,297],wand:['Magic movement',892,440,160,290],trophy:['Personal best',895,490,230,213]}},
 Places:{of:{hills:['Hills','#FFD34E'],town:['Rooftops','#1656B8',1],jungle:['Jungle','#007A68',1],party:['Party','#FFD34E'],stadium:['Stadium','#FF8636'],stage:['Stage','#FF5445'],cinema:['Cinema','#8544D8',1]}},
};
const ALL=Object.assign({},...Object.values(SETS).filter((s)=>s.slot).map((s)=>s.of));
const layers=(on)=>['top','eyes','hat','hand'].filter((s)=>on[s]).map((s)=>{const[,x,y,w,h]=ALL[on[s]];return`<img src="${art(on[s])}" alt="" style="left:${(x-w/2)/9}%;top:${(y-h/2)/8.74}%;width:${w/9}%;height:${h/8.74}%">`}).join('');

// ---- one poop, drawn the same way everywhere
const FACE=`<svg viewBox="0 0 900 874" fill="none" stroke="#2D0F08" stroke-linecap="round" stroke-linejoin="round"><g class="cheeks" fill="#FF7A5C" stroke="none" opacity=".55"><ellipse cx="290" cy="385" rx="30" ry="17"/><ellipse cx="610" cy="385" rx="30" ry="17"/></g>
<g data-m="happy"><g class="lids"><g fill="#2D0F08" stroke="none"><ellipse cx="364" cy="330" rx="31" ry="39"/><ellipse cx="536" cy="330" rx="31" ry="39"/></g><g class="look" fill="#fff" stroke="none"><circle cx="369" cy="320" r="12.500"/><circle cx="541" cy="320" r="12.500"/><circle cx="350" cy="349" r="6" opacity=".8"/><circle cx="522" cy="349" r="6" opacity=".8"/></g></g><path class="mouth" d="M412 372h76q-4 44-38 44t-38-44z" fill="#7A1420" stroke-width="9"/></g>
<g data-m="joy"><path d="M330 345q34-52 68 0M502 345q34-52 68 0" stroke-width="16"/><g class="mouth"><path d="M400 362h100q-4 62-50 62t-50-62z" fill="#7A1420" stroke-width="9"/><path d="M422 404q28-20 56 0q-10 16-28 16t-28-16z" fill="#FF7A8A" stroke="none"/></g></g>
<g data-m="push"><ellipse cx="450" cy="375" rx="190" ry="48" fill="#FF4B2E" stroke="none" opacity=".28"/><path d="M335 305l53 27l-53 26M565 305l-53 27l53 26" stroke-width="15"/><path class="mouth" d="M412 398q10-13 20 0t20 0t20 0t20 0" stroke-width="12"/></g>
<g data-m="wow"><g fill="#fff" stroke-width="11"><circle cx="360" cy="325" r="42"/><circle cx="540" cy="325" r="42"/></g><g class="look" fill="#2D0F08" stroke="none"><circle cx="360" cy="325" r="19"/><circle cx="540" cy="325" r="19"/></g><ellipse class="mouth" cx="450" cy="402" rx="21" ry="27" fill="#7A1420" stroke-width="9"/></g>
<g data-m="sleep"><path d="M332 332q32 30 64 0M504 332q32 30 64 0" stroke-width="14"/><ellipse class="mouth" cx="450" cy="396" rx="14" ry="12" fill="#7A1420" stroke-width="8"/></g></svg>`;
// The curl pokes out of most hats, so a poop in a hat has none.
const body=(on)=>on?.hat&&on.hat!=='daisy'?'body-hat':'body';
const poop=(el,on,mood='happy')=>{el.innerHTML=`<img class="skin" src="${art(body(on))}" alt="">${FACE}<span class="wear">${on?layers(on):''}</span>`;el.dataset.mood=mood;el.classList.toggle('specs',!!on?.eyes)};
const mood=(el,m,ms,then='happy')=>{clearTimeout(el.back);el.dataset.mood=m;if(ms)el.back=setTimeout(()=>el.dataset.mood=then,ms)};
const hop=(el,k=1)=>move(el,[{translate:'0 0',scale:'1 1'},{translate:'0 0',scale:'1.07 .9',offset:.2},{translate:`0 ${-14*k}%`,scale:'.96 1.05',offset:.55},{translate:'0 0',scale:'1.05 .95',offset:.88},{translate:'0 0',scale:'1 1'}],{duration:480,easing:'ease-out'});
const squish=(el)=>move(el,[{scale:'1 1'},{scale:'1.09 .88'},{scale:'.98 1.03'},{scale:'1 1'}],{duration:300,easing:'ease-out'});

// ---- sound
let muted=false;const cache={};
const play=(n,v=.5)=>{if(muted||!navigator.userActivation?.hasBeenActive&&navigator.userActivation)return;const a=(cache[n]??=new Audio(`sound/${n}.mp3`)).cloneNode();a.volume=v;a.play().catch(()=>{})};
$('mute').onclick=()=>{muted=!muted;$('mute').setAttribute('aria-label',muted?'Sound is off':'Sound is on');$('wave').setAttribute('d',muted?'M16 9.5l5 5M21 9.5l-5 5':'M15.5 9q2.4 3 0 6M18.3 6.5q4.6 5.5 0 11');if(!muted)play('pop',.4)};

// ---- coins: they fly to the counter at the top
let coins=0;
const gain=(k,x,y,n=1)=>{
 const land=(v)=>{coins+=v;$('coins').textContent=coins;$('tally').textContent=`You made ${coins} coins on the way down. They stay here, sorry.`;move($('purse'),[{scale:1},{scale:1.14},{scale:1}],{duration:200})};
 if(calm||x==null)return land(k);
 const r=$('purse').getBoundingClientRect(),tx=r.left+22,ty=r.top+22;
 for(let i=0;i<n;i++){const c=new Image();c.src=art('coin');c.className='fly';c.alt='';document.body.append(c);const a=Math.random()*6.3,d=n>1?40+Math.random()*50:10,bx=x+Math.cos(a)*d,by=y+Math.sin(a)*d;
  c.animate([{transform:`translate(${x}px,${y}px) scale(.4)`},{transform:`translate(${bx}px,${by}px) scale(1.15)`,offset:.3,easing:'cubic-bezier(.6,0,.8,.5)'},{transform:`translate(${tx}px,${ty}px) scale(.8)`}],{duration:620,delay:i*45,fill:'backwards'}).onfinish=()=>{c.remove();land(i===n-1?k-Math.floor(k/n)*(n-1):Math.floor(k/n))}}
};
const rain=()=>{if(calm)return;for(let i=0;i<26;i++){const c=new Image();c.src=art('coin');c.alt='';c.className='bit';c.style.width='52px';document.body.append(c);const x=Math.random()*innerWidth;c.animate([{transform:`translate(${x}px,-70px) rotate(0)`},{transform:`translate(${x+(Math.random()-.5)*120}px,${innerHeight+70}px) rotate(${(Math.random()-.5)*700}deg)`}],{duration:1100+Math.random()*900,delay:Math.random()*500,easing:'ease-in',fill:'backwards'}).onfinish=()=>c.remove()}};
let hide;const shout=(big,small,ms)=>{const s=$('score');s.style.display='flex';s.children[0].textContent=big;s.children[1].textContent=small;clearTimeout(hide);hide=setTimeout(()=>s.style.display='none',ms)};

// ---- headings
let li=0;const letters=(t)=>[...t].map((c)=>`<span class="ch" aria-hidden="true" style="--i:${li++}">${c}</span>`).join('');
const eye=()=>`<span class="ch" aria-hidden="true" style="--i:${li++}"><span class="eye" data-eye><b></b></span></span>`;
$('title').innerHTML=`<span>${letters('P')+eye()+eye()+letters('p')}</span> <span>${letters('with')}</span> <span>${letters('friends.')}</span>`;
$('title').addEventListener('pointerover',(e)=>{const c=e.target.closest('.ch');if(c&&!c.getAnimations().some((a)=>!a.animationName&&a.playState==='running'))move(c,[{translate:'0 0',scale:'1 1'},{translate:'0 0',scale:'1.12 .82',offset:.2},{translate:'0 -26%',scale:'.94 1.08',offset:.55},{translate:'0 0',scale:'1 1'}],{duration:420,easing:'ease-out'})});
all('h2').forEach((h)=>{h.setAttribute('aria-label',h.textContent);h.innerHTML=h.textContent.split(' ').map((w,i)=>`<span class="w" aria-hidden="true" style="--i:${i}"><span>${w}</span></span>`).join(' ')});
all('[data-store]').forEach((a)=>{a.firstChild.textContent=STORE?'Download on the App Store':'Coming soon to iPhone';if(STORE)a.href=STORE;else{a.classList.add('soon');a.onclick=()=>{play('plop',.4);move(a,[0,-7,6,-4,2,0].map((x)=>({transform:`translateX(${x}px)`})),{duration:340})}}});

// ---- the main poop
const wear={hat:'propeller'},me=all('[data-me]'),hero=me[0],rideFace=()=>$('rider').firstElementChild;
me.forEach((el)=>poop(el,wear));hero.classList.add('breathes');
let place='hills',tab='Hats',started=0,tick;
const cheer=(ms=1300)=>mood(hero,'joy',ms,started?'push':'happy');
const dress=()=>me.forEach((el)=>{el.querySelector('.wear').innerHTML=layers(wear);const k=el.querySelector('.skin'),src=art(body(wear));if(k.getAttribute('src')!==src)k.src=src;el.classList.toggle('specs',!!wear.eyes)});
const LINES=['Oi!','Do you mind?','Occupied!','Rude.','That tickles','Warm hands','I felt that','Again?'];let line=0;
const say=(t)=>{const s=$('says');s.textContent=t;s.style.top=Math.max(6,P.offsetTop-48)+'px';s.getAnimations().forEach((a)=>a.cancel());if(calm){s.style.opacity=1;setTimeout(()=>s.style.opacity=0,1400);return}s.animate([{opacity:0,transform:'translateY(14px) scale(.6)'},{opacity:1,transform:'none',offset:.12},{opacity:1,transform:'none',offset:.86},{opacity:0,transform:'translateY(-8px)'}],{duration:1500,easing:'ease-out'})};
const marks=()=>{const s=SETS[tab];all('button',$('items')).forEach((x)=>x.setAttribute('aria-pressed',s.slot?wear[s.slot]===x.dataset.id:place===x.dataset.id))};
const trays=()=>{
 $('tabs').innerHTML=Object.keys(SETS).map((k)=>`<button aria-pressed="${k===tab}">${k}</button>`).join('');const s=SETS[tab];
 $('items').innerHTML=Object.entries(s.of).map(([id,[n]],i)=>`<button data-id="${id}" style="--i:${i}" class="${s.slot?'':'place'}" aria-label="${n}" title="${n}"><img src="${art(s.flat?id+'-flat':s.slot?id:'s-'+id)}" alt=""></button>`).join('');marks();
};
$('tabs').onclick=(e)=>{const b=e.target.closest('button');if(!b)return;tab=b.textContent;trays();$('items').scrollLeft=0;play('pop',.3);b.isConnected||$('tabs').querySelector('[aria-pressed=true]').focus({preventScroll:true})};
// New clothes jump from the tray onto the poop; a new place opens out from where you tapped.
$('items').onclick=(e)=>{
 const b=e.target.closest('button');if(!b)return;const id=b.dataset.id,s=SETS[tab],r=b.getBoundingClientRect();
 if(s.slot){
  const off=wear[s.slot]===id;wear[s.slot]=off?null:id;play('equip');
  if(off||calm){dress();squish(hero)}else{
   const p=$('poop').getBoundingClientRect(),g=new Image();g.src=b.firstChild.src;g.className='fly';g.style.cssText='width:70px;margin:-35px';document.body.append(g);
   const x=r.left+r.width/2,y=r.top+r.height/2,X=p.left+p.width/2,Y=p.top+p.height*(s.slot==='hat'?.1:s.slot==='eyes'?.35:.65);
   g.animate([{transform:`translate(${x}px,${y}px) scale(.8)`},{transform:`translate(${(x+X)/2}px,${Math.min(y,Y)-50}px) scale(1.5) rotate(180deg)`,offset:.55},{transform:`translate(${X}px,${Y}px) scale(${p.width/150}) rotate(360deg)`}],{duration:340,easing:'ease-in-out'}).onfinish=()=>{g.remove();dress();squish(hero);cheer(1000);say(s.of[id][0])};
  }
 }else if(place!==id){
  place=id;const[,c,dark]=s.of[id],v=$('view'),q=v.getBoundingClientRect(),n=document.createElement('i'),old=v.lastElementChild;n.className='pic';n.style.setProperty('--pic',`url(${art('s-'+id)})`);v.append(n);$('stage').style.setProperty('--sky',c);$('stage').classList.toggle('dark',!!dark);play('whoosh',.4);
  const at=`${r.left+r.width/2-q.left}px ${r.top+r.height/2-q.top}px`,a=move(n,[{clipPath:`circle(0 at ${at})`},{clipPath:`circle(${Math.hypot(q.width,q.height)*1.4}px at ${at})`}],{duration:620,easing:'cubic-bezier(.4,0,.3,1)'});if(a)a.onfinish=()=>old.remove();else old.remove();cheer(900);
 }
 marks();
};

// Until someone plays, it keeps trying things on. Leave it alone and it dozes off.
const LOOKS=[{hat:'crown',top:'robe'},{hat:'cowboy',eyes:'sunglasses'},{hat:'chef',top:'sailor'},{hat:'wizard',hand:'wand'},{hat:'tophat',top:'tux'},{eyes:'goggles',top:'hero'},{hat:'propeller'}];
let touched=false,look=0,last=performance.now();
new Image().src=art('body');LOOKS.forEach((l)=>Object.values(l).forEach((n)=>{new Image().src=art(n)}));
const showing=()=>scrollY<innerHeight*.12&&!document.hidden;
if(!calm)setInterval(()=>{if(touched||started||!showing())return;const l=LOOKS[look++%LOOKS.length];['hat','top','eyes','hand'].forEach((k)=>wear[k]=l[k]??null);dress();marks();squish(hero);cheer(700)},2600);
const zzz=()=>{const z=document.createElement('span');z.className='zed';z.textContent='z';$('spot').append(z);z.animate([{transform:'none',opacity:0},{opacity:1,offset:.2},{transform:'translate(46px,-90px) scale(1.7) rotate(14deg)',opacity:0}],{duration:2000,easing:'ease-out'}).onfinish=()=>z.remove()};
if(!calm)setInterval(()=>{if(started||!touched||performance.now()-last<12000||!showing())return;mood(hero,'sleep');zzz()},1500);
const wake=()=>{last=performance.now();if(hero.dataset.mood==='sleep'){mood(hero,'wow',700);squish(hero)}};

const puff=()=>{if(calm)return;const p=new Image();p.src=art('i-toot');p.className='puff';p.alt='';const l=Math.random()<.5;p.style.cssText=`left:${l?6:62}%;bottom:16%`;$('spot').append(p);p.animate([{transform:'scale(.2)',opacity:0},{transform:`translate(${l?-20:20}%,-30%) scale(1)`,opacity:1,offset:.3},{transform:`translate(${l?-50:50}%,-120%) scale(1.15)`,opacity:0}],{duration:1100,easing:'ease-out'}).onfinish=()=>p.remove()};
// Pick it up, wave it about, let go.
let held=null;const P=$('poop');
P.onpointerdown=(e)=>{if(e.button)return;held={x:e.clientX,y:e.clientY,far:false,lx:e.clientX,tilt:0};P.setPointerCapture(e.pointerId)};
P.onpointermove=(e)=>{if(!held)return;const x=e.clientX-held.x,y=e.clientY-held.y;if(!held.far&&Math.hypot(x,y)>9){held.far=true;P.classList.add('held');mood(hero,'wow');play('pop',.3)}if(!held.far)return;held.tilt=mix(held.tilt,clamp((e.clientX-held.lx)*2.6,-28,28),.3);held.lx=e.clientX;held.at=`translate(${x}px,${y}px)`;P.style.transform=`${held.at} rotate(${held.tilt}deg) scale(.97,1.05)`};
const drop1=()=>{if(!held)return;const h=held;held=null;if(!h.far)return;P.dropped=performance.now();P.classList.remove('held');P.style.transform='';const land=()=>{play('plop',.6);squish(hero);say('Gently!');mood(hero,'joy',900,started?'push':'happy')};if(calm)return land();P.style.transition='none';P.animate([{transform:`${h.at} rotate(${h.tilt}deg)`},{transform:started?'translateY(-26%) scale(.8)':'none'}],{duration:300,easing:'cubic-bezier(.5,0,.9,.6)'}).onfinish=()=>{P.style.transition='';land()}};
P.onpointerup=drop1;P.onpointercancel=drop1;
P.onclick=(e)=>{if(performance.now()-(P.dropped??-1e4)<250)return;play('toot',.45);cheer();hop(P);puff();say(LINES[line++%LINES.length]);const r=P.getBoundingClientRect();gain(1,r.left+r.width/2,r.top+r.height*.4)};

// ---- a visit
const label=(b,t)=>{b.querySelector('span').textContent=t};
$('go').onclick=()=>{
 if(!started){started=Date.now();mood(hero,'push');play('plop',.6);$('spot').classList.add('on');label($('go'),'All done');const show=()=>{const s=Math.floor((Date.now()-started)/1000);$('time').textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};show();tick=setInterval(show,250);return}
 started=0;clearInterval(tick);$('spot').classList.remove('on');label($('go'),"I'm pooping");play('flush',.5);setTimeout(()=>play('coins',.5),500);cheer(2200);rain();shout('+40','coins, just for that',2200);const r=P.getBoundingClientRect();gain(40,r.left+r.width/2,r.top+r.height/2,8);
};

// ---- throwing: every 28 cover the screen once, then a new layer starts
let n=0,bits=[],rest,cells=[],who='it',kind='i-roll',swallow=-1e4;
const toss=(x,y,name,img='i-roll')=>{
 if(who!==name&&n)drop();who=name;if(!cells.length)cells=[...Array(28).keys()].sort(()=>Math.random()-.5);
 const c=cells.pop(),b=new Image();n++;b.src=art(img);b.alt='';b.className='bit';document.body.append(b);
 const w=b.offsetWidth||Math.min(innerWidth*.42,250),tx=((c%4)+.5+(Math.random()-.5)*.5)/4*innerWidth-w/2,ty=(Math.floor(c/4)+.5+(Math.random()-.5)*.5)/7*innerHeight-w/2,r=(Math.random()-.5)*80,end=`translate(${tx}px,${ty}px) rotate(${r}deg)`;
 b.style.transform=end;b.dataset.at=end;
 move(b,[{transform:`translate(${x-w/2}px,${y-w/2}px) rotate(${r-400}deg) scale(.3)`},{transform:`translate(${(x-w/2+tx)/2}px,${(y-w/2+ty)/2-90}px) rotate(${r-160}deg) scale(1.1)`,offset:.5},{transform:end}],{duration:380,easing:'ease-out'});
 bits.push(b);if(bits.length>90)bits.shift().remove();play('pop',.35);
 if(name==='it'){squish(hero);if(!started)mood(hero,'wow',700)}else mates[name]?.();
 shout('×'+n,n>=100?'That is a bulk order!':n>=50?'Someone get a plunger!':n>=25?'Total wipeout!':n>=10?'What an arm!':n>=3?'Tap anywhere!':name==='it'?'Direct hit':`${name} felt that`,1700);
 clearTimeout(rest);rest=setTimeout(drop,1500);
};
const drop=()=>{clearTimeout(rest);if(n>=10)gain(Math.floor(n/5));n=0;const old=bits;bits=[];old.forEach((b)=>{if(calm)return b.remove();b.animate([{transform:b.dataset.at},{transform:`translateY(${innerHeight*1.2}px) `+b.dataset.at}],{duration:650,delay:Math.random()*220,easing:'ease-in',fill:'forwards'}).onfinish=()=>b.remove()})};
$('throw').addEventListener('click',(e)=>{if(e.detail&&n>=3)return;kind='i-roll';const r=$('throw').getBoundingClientRect();toss(r.left+r.width/2,r.top,'it')});
addEventListener('pointerdown',(e)=>{touched=true;wake();if(n<3||e.target.closest('a'))return;e.preventDefault();e.stopPropagation();swallow=performance.now();toss(e.clientX,e.clientY,who,kind)},{capture:true});
// The tap that threw something must not also press what is under it.
addEventListener('click',(e)=>{if(e.detail&&performance.now()-swallow<600&&!e.target.closest('a')){e.stopPropagation();e.preventDefault()}},{capture:true});
addEventListener('keydown',()=>{touched=true;wake()});

// ---- friends
const CREW=[['Mei',{hat:'crown',eyes:'hearts'},'','i-roll','Throw a toilet roll at','#FFD34E','hills'],['Dev',{hat:'pirate',top:'sailor'},'2 hours ago','i-heart','Send love to','#007A68','jungle'],['Sam',{top:'tux',hat:'tophat'},'8am regular','i-poke','Nudge','#1656B8','town']],mates={};
$('crew').innerHTML=CREW.map(([name,,st,img,verb,c,s],i)=>`<button data-i="${i}" style="--n:${i};--r:${[-9,4,10][i]}deg" aria-label="${verb} ${name}"><span class="den ${i?'':'sits'}" style="--c:${c};--s:url(${art('s-'+s)})">${i?'':`<img src="${art('gold')}" alt="">`}<span class="mate"><span class="poo breathes" style="animation-delay:${-i*1.1}s"></span></span></span><b>${name}</b><span class="st">${st}</span><img class="go" src="${art(img)}" alt=""></button>`).join('');
all('.mate',$('crew')).forEach((m,i)=>{const p=m.firstChild;poop(p,CREW[i][1],i?'happy':'push');mates[CREW[i][0]]=()=>{mood(p,i===0?'wow':'joy',800,i?'happy':'push');if(i===0)move(m,[0,-9,8,-6,3,0].map((x)=>({transform:`translateX(${x}%) rotate(${x/2}deg)`})),{duration:360});else hop(m,1.4)}});
const mei=$('crew').querySelector('.st'),since=Date.now()-134e3,clock=()=>{const s=Math.floor((Date.now()-since)/1000);mei.textContent=`Pooping ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};clock();setInterval(clock,1000);
$('crew').onclick=(e)=>{const b=e.target.closest('button');if(!b)return;const[name,,,img]=CREW[b.dataset.i],r=b.querySelector('.go').getBoundingClientRect();if(n<3||who!==name){kind=img;toss(r.left+22,r.top+22,name,img)}};

// ---- houses: scrolling climbs from the outhouse up into orbit
const H=[['The Outhouse','Draughty, but it is yours.',[189,235,255]],['Porta-Palace','It has a lock now. Luxury.',[150,222,255]],['Cosy Cottage','The chimney is a toilet roll.',[255,200,150]],['Spa Villa','Warm seats. Whale sounds.',[255,145,130]],['Royal Flush Castle','You are basically royalty.',[132,84,214]],['Orbital Bowl','Zero gravity. Good luck.',[38,24,92]]];
let step=-1;$('pips').innerHTML='<i></i>'.repeat(6);
$('stars').innerHTML=Array.from({length:46},(_,i)=>`<i style="left:${(i*37.7)%100}%;top:${(i*61.3)%78}%;--w:${2+i%4*2}px;--t:${1.6+i%5*.7}s"></i>`).join('');
const lodger=$('lodger').firstChild;lodger.dataset.mood='joy';
const settle=(s)=>{
 if(s===step)return;const up=s>step,first=step<0;step=s;$('house').src=art('h'+(s+1));$('hname').textContent=H[s][0];$('hline').textContent=H[s][1];label($('up'),s===5?'Back to the outhouse':'Upgrade');all('i',$('pips')).forEach((p,i)=>p.classList.toggle('got',i<=s));$('pin').classList.toggle('dark',s>3);
 if(first)return;play(up?'success':'plop',.25);
 move($('house'),[{transform:'scale(1.25,.45)'},{transform:'scale(.92,1.1)',offset:.45},{transform:'scale(1.03,.98)',offset:.75},{transform:'none'}],{duration:420,easing:'ease-out'});
 move($('hname'),[{transform:'translateY(14px)',opacity:0},{transform:'none',opacity:1}],{duration:220,easing:'ease-out'});
 const side=s%2?-1:1,w=Math.min($('house').offsetWidth||200,innerWidth-150);
 move($('lodger'),[{transform:'translate(-50%,20%) scale(.7)'},{transform:`translate(calc(-50% + ${side*w*.52}px),-6%) rotate(${side*13}deg)`,offset:.22},{transform:`translate(calc(-50% + ${side*w*.52}px),0) rotate(${side*10}deg)`,offset:.8},{transform:'translate(-50%,20%) scale(.7)'}],{duration:1900,delay:180,easing:'ease-in-out'});
};
settle(0);
const homeAt=(s)=>$('home').offsetTop+(s/5.6+.03)*($('home').offsetHeight-innerHeight);
$('up').onclick=(e)=>{const s=(step+1)%6,r=$('up').getBoundingClientRect();if(calm)return settle(s);if(s)gain(5,r.left+r.width/2,r.top,3);scrollTo({top:homeAt(s),behavior:'smooth'})};
const climb=()=>{
 const r=$('home').getBoundingClientRect(),room=r.height-innerHeight;if(r.top>innerHeight||r.bottom<0||calm)return;
 const q=clamp(-r.top/room*5.6,0,5),a=H[Math.floor(q)][2],b=H[Math.min(5,Math.floor(q)+1)][2],t=q%1;settle(Math.round(q));
 $('pin').style.backgroundColor=`rgb(${a.map((v,i)=>Math.round(mix(v,b[i],t)))})`;$('stars').style.opacity=clamp(q-3.2);$('pin').style.setProperty('--floor',q<4?'#8FD069':'#C9BFF2');
 $('ground').style.transform=`translateY(${clamp((q-3.6)/.9)*115}%)`;$('moon').style.transform=`translateY(${(1-clamp((q-4.1)/.7))*115}%)`;
 const low=document.querySelector('.lead').offsetTop+document.querySelector('.lead').offsetHeight-20;all('i',$('drift')).forEach((c,i)=>{const h=innerHeight+260,y=(([.12,.34,.62,.8][i]*h+q*innerHeight*(.42+i*.09))%h)-130;c.style.transform=`translate(${Math.sin(now/2600+i*2)*14}px,${y}px)`;c.style.opacity=(1-clamp(q-4))*clamp((y-low)/70)});
};

// ---- ghost mode
$('ghost').onclick=()=>{const on=$('ghost').getAttribute('aria-checked')!=='true';$('ghost').setAttribute('aria-checked',on);root.classList.toggle('ghost',on);play(on?'whoosh':'pop',.4);$('gt').textContent=on?'Poof. Nobody knows where you are.':'One switch hides your country and your trips. Try it.'};

// ---- loo paper ticker
const SHEETS=['Wash your hands','i-water','No straining','i-roll','Courtesy flush','i-toot','Put the seat down','i-heart','Take your time','i-stopwatch'];
const sheet=SHEETS.map((s)=>s.startsWith('i-')?`<span><img src="${art(s)}" alt=""></span>`:`<span>${s}</span>`).join('');$('paper').innerHTML=sheet.repeat(4);let paper=0,paperW=1;

// ---- the last toilet
const THRONES=['classic','retro','gold','bucket','gamer','cloud'];let throne=0;
$('seat').onclick=()=>{throne=(throne+1)%6;$('seat').firstChild.src=art(THRONES[throne]);play('equip');squish($('seat'));if(arrived)hop($('rider').firstElementChild,.7);mood(rideFace(),'joy',900)};
all('.prop').forEach((b)=>b.onclick=()=>{play(b.classList.contains('duck')?'pop':'plop',.5);hop(b,2.4);const r=b.getBoundingClientRect(),s=document.createElement('span');s.className='says';s.textContent=b.dataset.line;s.style.cssText='position:fixed;z-index:20;margin:0;left:'+clamp(r.left,10,innerWidth-130)+'px;top:'+(r.top-54)+'px';document.body.append(s);s.animate([{opacity:0,transform:'translateY(14px) scale(.6)'},{opacity:1,transform:'none',offset:.14},{opacity:1,offset:.85},{opacity:0}],{duration:1300}).onfinish=()=>s.remove()});

// ---- the pipe. Two runs of path in page coordinates; the poop rides them as you scroll.
let W=54,runs=[],marksAt=[],track=null,g=0,arrived=false,now=0,bub=[];
const NS='http://www.w3.org/2000/svg';
const bend=(x0,y,x1,R)=>{const d=Math.sign(x1-x0);if(Math.abs(x1-x0)<4)return'';R=Math.min(R,Math.abs(x1-x0)/2);return`V${y-R}A${R} ${R} 0 0 ${d>0?0:1} ${x0+d*R} ${y}H${x1-d*R}A${R} ${R} 0 0 ${d>0?1:0} ${x1} ${y+R}`};
const survey=(d)=>{ // where each length sits, and how far along to be for each height on the page
 const p=document.createElementNS(NS,'path');p.setAttribute('d',d);const L=p.getTotalLength(),pts=[];for(let l=0;l<=L;l+=4){const q=p.getPointAtLength(l);pts.push([q.x,q.y])}
 const y0=pts[0][1],y1=pts.at(-1)[1],m=new Float32Array(Math.ceil((y1-y0)/4)+1);pts.forEach(([,y],i)=>{const k=clamp(Math.round((y-y0)/4),0,m.length-1);m[k]=Math.max(m[k],i*4)});for(let i=1;i<m.length;i++)m[i]=Math.max(m[i],m[i-1]);
 const s=new Float32Array(m.length);for(let i=0;i<m.length;i++){const w=Math.min(45,i,m.length-1-i);let t=0;for(let j=-w;j<=w;j++)t+=m[i+j];s[i]=t/(2*w+1)}
 return{L,pts,y0,y1,at:(l)=>{const i=clamp(l/4,0,pts.length-1.001),k=Math.floor(i),t=i-k,a=pts[k],b=pts[Math.min(k+1,pts.length-1)];return[mix(a[0],b[0],t),mix(a[1],b[1],t),Math.atan2(b[1]-a[1],b[0]-a[0])]},by:(y)=>s[clamp(Math.round((y-y0)/4),0,s.length-1)]};
};
const top=(el)=>{let y=0;for(;el&&el!==document.body;el=el.offsetParent)y+=el.offsetTop;return y};
const build=()=>{
 const vw=root.clientWidth,wide=vw>=900,vh=innerHeight,cx=vw/2;W=wide?92:54;const r=wide?88:46,R=wide?74:40;
 const fr=top($('friends')),hm=top($('home')),hb=hm+$('home').offsetHeight,sf=top($('safe')),en=top($('end')),sp=$('spot').getBoundingClientRect(),pw=P.offsetWidth;
 // first run: out of the hero, round a loop, past the friends, into the clouds
 const mx=wide?sp.left+sp.width/2:vw*.2,d=wide?-1:1,ly=fr+(wide?236:166),lx=wide?cx-r:vw*.52,ex=lx-d*r,far=vw-25,m1=fr-(wide?66:60),end1=hm+6;
 const a1=`M${mx} ${m1}V${ly-R}A${R} ${R} 0 0 ${d>0?0:1} ${mx+d*R} ${ly}H${lx}A${r} ${r} 0 0 ${d>0?0:1} ${lx} ${ly-2*r}`,b0=`A${r} ${r} 0 0 ${d>0?0:1} ${ex} ${ly-r}`,b1=(wide?'':bend(ex,ly+62,far,R))+`V${end1}`;
 // second run: out of the moon, through the private part, over the bathroom
 const seat=$('seat'),sy=top(seat),s0=wide?vw*.76:vw*.5,s1=wide?cx:26,y2=hb-20,m2=wide?en+150:sy-34,a2=`M${s0} ${y2}`+bend(s0,sf+(wide?120:82),s1,R)+`V${m2}`;
 runs=[survey(a1+b0+b1),survey(a2)];
 const tube=(p,ink='#3B1B10',fill='#D4F0FF')=>`<path d="${p}" fill="none" stroke="${ink}" stroke-width="${W}"/><path d="${p}" fill="none" stroke="${fill}" stroke-width="${W-10}"/>`;
 const shine=(p)=>`<path d="${p}" transform="translate(${-W*.23} ${-W*.23})" fill="none" stroke="#fff" stroke-width="${W*.08}" stroke-linecap="round" stroke-dasharray="${W*1.5} ${W*.35} ${W*.2} ${W*1.4}" stroke-dashoffset="${-W*.7}" opacity=".95"/>`;
 const ring=(x,y,a=0,k=1.2,h=.24)=>`<rect x="${-W*k/2}" y="${-W*h/2}" width="${W*k}" height="${W*h}" rx="${W*.09}" transform="translate(${x} ${y}) rotate(${a})" fill="#FFD34E" stroke="#3B1B10" stroke-width="5"/>`;
 $('pipes').innerHTML=tube(a1)+tube(`M${lx} ${ly-2*r}`+b0+b1)+tube(a2);
 const top2=sf+(wide?210:150),low2=en-70,hidden=`M${s1} ${top2}V${low2}`;
 $('gloss').innerHTML=shine(a1)+shine(`M${lx} ${ly-2*r}`+b0+b1)+shine(a2)+tube(hidden,'#3B1B10','#128570')+`<path d="${hidden}" transform="translate(${-W*.24})" fill="none" stroke="#4FDCC2" stroke-width="${W*.09}" stroke-linecap="round" stroke-dasharray="${W*2} ${W*.4} ${W*.2} ${W}"/>`
  +ring(mx,m1,0,1.34,.34)+ring(mx,ly-R-8)+ring(lx,ly-2*r,90)+ring(ex,ly+(wide?64:10))+ring(wide?ex:far,fr+$('friends').offsetHeight*.7)+ring(s1,top2)+ring(s1,low2)+ring(s1,m2,0,1.34,.34);
 const hw=wide?84:40,hy=wide?sf+$('safe').offsetHeight*.56:sf+$('safe').offsetHeight*.42;$('hatch').style.cssText+=`;left:${s1}px;top:${hy}px;width:${hw}px;height:${hw}px`;
 // the ride, end to end: hop in, run one, hidden in the houses, run two, drop onto the toilet
 const px=wide?sp.left+sp.width/2:vw/2,pr=P.offsetTop+top($('spot'))+P.offsetHeight/2,sw=seat.offsetWidth,sr=seat.getBoundingClientRect(),docH=root.scrollHeight,F0=vh*.5;
 const hopL=Math.hypot(mx-px,m1-pr)+300,fallL=700;
 track={px,py:pr,mx,m1,hopL,fallL,pw,s:(W*.74)/pw,fy0:F0+24,L1:runs[0].L,L2:runs[1].L,gap:900,end1,y2,m2,ex:s1,tx:sr.left+sw/2,ty:sy+seat.offsetHeight*(wide?.3:.3),ts:sw*1.02/pw,fy1:Math.min(m2+vh*.36,docH-vh*.2),docH,vh};
 track.total=hopL+track.L1+track.gap+track.L2+fallL;
 base=0;
 // coins to pick up, and bubbles that keep the pipe moving
 const had=new Set(marksAt.filter((c)=>c.got).map((c)=>c.id));marksAt=[];runs.forEach((run,k)=>{const c=Math.max(3,Math.round(run.L/(wide?260:210)));for(let i=1;i<c;i++){const l=run.L*i/c,[x,y]=run.at(l);if(k&&y>top2-20&&y<low2+20)continue;const id=k+'-'+i;marksAt.push({id,l:l+(k?hopL+track.L1+track.gap:hopL),x,y,got:had.has(id)})}});
 bub=[];runs.forEach((run,k)=>{for(let i=0;i<(wide?9:6);i++)bub.push({run,o:run.L*i/(wide?9:6),z:.5+((i*7)%5)/5,w:((i*13)%7-3)/3})});
 $('inside').innerHTML=calm?'':bub.map(()=>'<i style="transform:translate(-99px,0)"></i>').join('')+marksAt.map((c)=>`<img src="${art('coin')}" alt="" style="transform:translate(${c.x}px,${c.y}px)${c.got?';display:none':''}">`).join('');
 const el=[...$('inside').children];bub.forEach((b,i)=>b.el=el[i]);marksAt.forEach((c,i)=>c.el=el[bub.length+i]);
 paperW=$('paper').scrollWidth/4;
};
const goal=()=>{ // scroll position to distance along the ride
 const t=track,max=t.docH-t.vh,f=.5+.32*clamp((scrollY-(max-t.vh*1.1))/(t.vh*1.1)),y=scrollY+t.vh*f;
 if(y<t.fy0)return 0;if(y<t.m1)return clamp((y-t.fy0)/(t.m1-t.fy0))*t.hopL;
 if(y<t.end1)return t.hopL+runs[0].by(y);const a=t.hopL+t.L1;
 if(y<t.y2)return a+clamp((y-t.end1)/(t.y2-t.end1))*t.gap;
 if(y<t.m2)return a+t.gap+runs[1].by(y);
 return a+t.gap+t.L2+clamp((y-t.m2)/(t.fy1-t.m2))*t.fallL;
};
let zone='',vel=0,base=0;
const ride=(dt)=>{
 const t=track,R=$('rider'),want=goal(),was=g;g=Math.abs(want-g)>5000?want:g+(want-g)*(1-Math.exp(-dt*9));if(Math.abs(want-g)<.4)g=want;vel=mix(vel,(g-was)/Math.max(dt,.004),.25);
 const a=t.hopL,b=a+t.L1,c=b+t.gap,e=c+t.L2;let x,y,s=t.s,z,rot=0,sx=1,sy=1;
 if(g<2)z='home';else if(g<a)z='hop';else if(g<b)z='pipe';else if(g<c)z='away';else if(g<e)z='pipe2';else z='fall';
 if(z!==zone){
  const old=zone;zone=z;R.style.visibility=z==='home'||z==='away'?'hidden':'visible';P.style.visibility=z==='home'?'':'hidden';R.classList.toggle('out',z==='hop'||z==='fall');
  if(old&&(z==='pipe'&&old==='hop')){play('plop',.45);splash(t.mx,t.m1)}if(old&&z==='fall'){play('pop',.35);splash(t.ex,t.m2)}
  mood(rideFace(),z==='fall'||z==='hop'?'wow':'joy');if(z!=='fall')arrived=false;
 }
 if(z==='home'||z==='away')return;
 if(z==='hop'){const p=g/a,k=p<.28?0:(p-.28)/.72;x=mix(t.px,t.mx,p);y=mix(t.py,t.m1,p*p*(3-2*p))-Math.sin(p*Math.PI)*t.vh*.17;s=mix(1,t.s,Math.pow(k,.8));rot=Math.sin(p*Math.PI)*(t.mx<t.px-9?-1:1)*20;sy=1+Math.sin(p*Math.PI)*.07}
 else if(z==='fall'){const p=(g-e)/t.fallL,k=p*p;x=mix(t.ex,t.tx,1-(1-p)*(1-p));y=mix(t.m2,t.ty,k)-Math.sin(p*Math.PI)*t.vh*.05;s=mix(t.s,t.ts,p);rot=Math.sin(p*Math.PI)*24;
  if(p>.985&&!arrived){arrived=true;mood(rideFace(),'joy');play('plop',.6);squish(rideFace());squish($('seat'));if(!landed){landed=true;setTimeout(()=>{play('coins',.4);rain();gain(25)},120)}}if(p<.9)arrived=false}
 else{const run=z==='pipe'?runs[0]:runs[1],q=run.at(g-(z==='pipe'?a:c));x=q[0];y=q[1];const v=clamp(vel/5200,-1,1),st=1+Math.abs(v)*.32,vert=Math.abs(Math.sin(q[2]));sy=vert>.5?st:1/st;sx=1/sy;rot=Math.cos(q[2])*-14*Math.sign(vel||1)*Math.min(1,Math.abs(v)*6)+Math.sin(now/300)*3}
 const size=Math.round(t.pw*(z==='hop'?1:z==='fall'?t.ts:t.s));if(size!==base){base=size;R.style.width=size+'px'}s*=t.pw/size;
 R.style.transform=`translate(${x-size/2}px,${y-size*.4856}px) rotate(${rot}deg) scale(${s*sx},${s*sy})`;
 marksAt.forEach((m)=>{if(!m.got&&g>m.l-W*.3&&z!=='fall'||!m.got&&z==='fall'){m.got=true;m.el.style.display='none';const Y=m.y-scrollY;if(Y>-60&&Y<innerHeight+60){play('coin',.22);gain(5,m.x,Y)}else gain(5)}});
};
let landed=false;
const splash=(x,y)=>{if(calm)return;for(let i=0;i<9;i++){const d=document.createElement('i');d.style.zIndex=9;$('inside').append(d);const a=-Math.PI*(.12+.76*i/8),k=60+Math.random()*50;d.animate([{transform:`translate(${x}px,${y}px) scale(1.6)`},{transform:`translate(${x+Math.cos(a)*k}px,${y+Math.sin(a)*k}px) scale(1.2)`,offset:.45,easing:'ease-in'},{transform:`translate(${x+Math.cos(a)*k*1.5}px,${y+50}px) scale(.3)`}],{duration:620,easing:'ease-out'}).onfinish=()=>d.remove()}};

// ---- eyes follow the pointer, the scenery leans a little
let mxp=innerWidth*.3,myp=innerHeight*.6,eyesDue=true;
addEventListener('pointermove',(e)=>{mxp=e.clientX;myp=e.clientY;eyesDue=true;wake()},{passive:true});
const eyes=()=>{
 all('.poo,[data-eye],#hatch').forEach((el)=>{const r=el.getBoundingClientRect();if(r.bottom<-50||r.top>innerHeight+50||!r.width)return;const poo=el.classList.contains('poo'),x=mxp-r.left-r.width/2,y=myp-r.top-r.height*(poo?.38:.5),d=Math.hypot(x,y)||1,k=Math.min(1,d/160)*(poo?13:el.id==='hatch'?r.width*.055:r.width*.17);el.style.setProperty('--lx',x/d*k+'px');el.style.setProperty('--ly',y/d*k+'px')});
};
let lean=0,wasY=scrollY,before=performance.now(),count=0;
const frame=(t)=>{
 now=t;const dt=Math.min(.05,(t-before)/1000);before=t;const dy=scrollY-wasY;wasY=scrollY;
 ride(dt);climb();
 if(eyesDue||dy||++count%20===0){eyesDue=false;eyes()}
 if(scrollY<innerHeight){lean=mix(lean,(mxp/innerWidth-.5)*-18,.06);$('view').lastElementChild.style.transform=`translate(${lean}px,${scrollY*.12}px) scale(1.04)`;all('.puffy',$('stage')).forEach((c,i)=>c.style.translate=`${lean*(1.5+i)}px ${scrollY*(.2+i*.1)}px`)}
 paper=(paper+dt*46+Math.abs(dy)*.55)%paperW;$('paper').style.transform=`translateX(${-paper}px) skewX(${clamp(dy*.5,-9,9)}deg)`;
 bub.forEach((b)=>{const l=(b.o+t*.05*(1+b.z))%b.run.L,q=b.run.at(l);if(q[1]<scrollY-90||q[1]>scrollY+innerHeight+90)return;b.el.style.transform=`translate(${q[0]-Math.sin(q[2])*b.w*W*.28}px,${q[1]+Math.cos(q[2])*b.w*W*.28}px) scale(${b.z})`});
 requestAnimationFrame(frame);
};

// ---- things that wait until you reach them
const io=new IntersectionObserver((es)=>es.forEach((e)=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.35});
[...all('h2'),$('crew').parentElement,$('rules')].forEach((el)=>io.observe(el));

trays();build();
if(calm){$('rider').style.visibility='hidden';$('tally').textContent='';addEventListener('pointermove',eyes,{passive:true})}else requestAnimationFrame(frame);
let due;new ResizeObserver(()=>{clearTimeout(due);due=setTimeout(build,120)}).observe($('main'));document.fonts.ready.then(build);addEventListener('load',build);
}
