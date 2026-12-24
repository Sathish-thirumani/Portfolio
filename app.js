{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches,wait=ms=>new Promise(r=>setTimeout(r,ms));

/* platform parts */
const parts=[
 ['Personalities','PERSONALITIES','Three Ways to Bargain','Every agent has a configurable personality: aggressive, collaborative or risk-averse. It shapes how the agent opens, counters and gives ground.',['LLM APIs','Prompt engineering']],
 ['LLM Engine','MY PART','Answers the System Can Trust','The orchestrator runs each turn. My LLM engine replies in structured outputs, and a rule-based fallback takes over when it needs to.',['Structured outputs','Python','Fallback rules']],
 ['Live Arena','TWO MODES','Watch It, or Join In','AI against AI as a simulation, or a person against AI as practice, with voice input and a live AI coach.',['React','Voice input']],
 ['Deadlocks','MY PART','Getting Agents Unstuck','It spots repeated positions, stalls, repeated rejections and the round limit, then a four-step ladder resolves them. In a 30-run benchmark, all 19 deadlocks ended in agreement.',['Benchmark','pytest']],
 ['Dossier','AFTER THE DEAL','A Report After Every Deal','Each negotiation ends with a resolution quality score, a sentiment timeline and personalised coaching.',['Scoring','Coaching']],
 ['Dashboard','MY PART','Progress Across Sessions','A performance dashboard with KPIs, charts and filters. Sign-in and history are saved in SQLite.',['React','SQLite']]];
const tabs=$('.tabs'),panel=$('#panel');
tabs.innerHTML=parts.map((p,i)=>`<button type="button" role="tab" id="tab${i}" aria-controls="panel" data-l="b">P${i+1}: ${p[0]}</button>`).join('');
const open=i=>{[...tabs.children].forEach((b,k)=>{b.setAttribute('aria-selected',k===i);b.tabIndex=k===i?0:-1});const p=parts[i];panel.setAttribute('aria-labelledby','tab'+i);panel.innerHTML=`<small>PART 0${i+1} // ${p[1]}</small><h4>${p[2]}</h4><p>${p[3]}</p><ul class="tags">${p[4].map(t=>`<li>${t}</li>`).join('')}</ul>`};
[...tabs.children].forEach((b,i)=>{b.onclick=()=>open(i);b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.stopPropagation();const n=(i+d+parts.length)%parts.length;open(n);tabs.children[n].focus()}}});open(1);

/* skill filter */
const cards=$$('#grid article'),kinds=['All','Testing','Engineering','AI','Data'];
$('.fil').innerHTML=kinds.map((k,i)=>`<button type="button" data-l="b" aria-pressed="${!i}">${i?k:`All Skills (${cards.length})`}</button>`).join('');
$$('.fil button').forEach((b,i)=>b.onclick=()=>{cards.forEach(c=>c.hidden=i>0&&c.dataset.k!==kinds[i]);cards.forEach(c=>c.style.display=c.hidden?'none':'');$$('.fil button').forEach(x=>x.setAttribute('aria-pressed',x===b))});

$('#copy').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText('sathishthirumani123@gmail.com');b.textContent='Email copied'}catch{getSelection().selectAllChildren($('#mail'));b.textContent='Email selected'}setTimeout(()=>b.textContent='Copy email',2000)};

/* checks: each layer is tested right after it is drawn */
const lum=c=>{const [r,g,b]=c.match(/[\d.]+/g).map(v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b};
const ground=e=>{for(;e;e=e.parentElement){const c=getComputedStyle(e).backgroundColor,m=c.match(/[\d.]+/g);if(m.length<4||+m[3]===1)return c}return 'rgb(5,5,5)'};
const check=e=>{
  if(e.matches('img'))return e.naturalWidth>0&&!!e.alt;
  if(e.matches('a')){const h=e.getAttribute('href');if(!(h[0]==='#'?document.getElementById(h.slice(1)):/^(https:|mailto:.+@)/.test(h)))return false}
  if(e.dataset.l==='t'||e.matches('li,a,button,p')){if(e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline')return false;const s=getComputedStyle(e),[a,b]=[lum(s.color),lum(ground(e))].sort((x,y)=>y-x);return (a+.05)/(b+.05)>=(parseFloat(s.fontSize)>=24?3:4.5)}
  return e.getBoundingClientRect().width>0;
};

/* extra looks for the crew */
document.head.insertAdjacentHTML('beforeend',`<style>
.cur{width:26px;height:26px;transform-origin:0 0}.cur[data-m=p] .pn{display:block}
#tile{position:fixed;z-index:12;left:50%;top:50%;width:64px;height:64px;margin:-32px;display:grid;place-items:center;border-radius:13px;background:var(--red);color:var(--on);font:700 25px/1 var(--mono);transition:opacity .4s,transform .4s}#tile.off{opacity:0;transform:scale(1.7)}
body.dark nav{opacity:0}nav{transition:opacity .5s}
.ghost{position:absolute;z-index:13;left:0;top:0;margin:0!important;pointer-events:none;opacity:.85;outline:1.5px solid #ff6a3d}.ghost .un{opacity:1!important}
.ms{position:absolute;z-index:14;left:0;top:0;pointer-events:none;background:#ff4b2b}.ms b{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:#ff4b2b;color:#1c0400;border-radius:3px;padding:0 5px;font:700 13px/1.5 "Plus Jakarta Sans",Arial}
.old{position:absolute;inset:0 0 auto 0}.old.sel,.pick{background:#1a6fc4;color:#fff}
.gl{position:fixed;z-index:13;top:0;bottom:0;width:1px;background:#ff4b2b;pointer-events:none}
.ru{position:fixed;z-index:17;background:#232323;color:#b5b3b3;font:500 10px/1 var(--mono);pointer-events:none;opacity:0;transition:opacity .25s;overflow:hidden}.ru.on{opacity:1}.ru span{position:absolute}
#rx{left:0;right:0;top:0;height:17px;background-image:repeating-linear-gradient(90deg,#777 0 1px,transparent 1px 50px);background-size:auto 5px;background-repeat:repeat-x;background-position:0 100%}#ry{top:0;bottom:0;left:0;width:17px}#ry span{writing-mode:vertical-rl;transform:rotate(180deg);left:3px}.ru i{position:absolute;background:#1a9bff66}
</style>`);

/* the crew: cursors fly in, design the page, and keep the visitor's pointer company */
const colours=['#29b6ff','#a855f7','#ff6b57','#ffc21a','#16c784','#ec4899','#ff5a1f','#38d6e0','#ff9a1f'],letters='SATHISH',TAU=Math.PI*2,phone=innerWidth<700;
const bar=$('#bar'),say=$('#say'),fill=$('.pr i'),tb=$('#auto');$('.av').innerHTML=colours.slice(0,5).map((c,i)=>`<i style="background:${c}">${letters[i]}</i>`).join('');
let live=false,speed=1,snd=null,auto=false,intro=0;
const blip=(f,v)=>{if(!snd)return;const o=snd.createOscillator(),g=snd.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(v,snd.currentTime);g.gain.exponentialRampToValueAtTime(.0001,snd.currentTime+.07);o.connect(g).connect(snd.destination);o.start();o.stop(snd.currentTime+.08)};
$('#snd').onclick=e=>{if(snd){snd.close();snd=null}else{const A=window.AudioContext||window.webkitAudioContext;if(A)snd=new A}e.target.textContent=snd?'Sound off':'Sound on';e.target.setAttribute('aria-pressed',!!snd)};
$('#spd').onclick=e=>{speed=speed===4?1:speed*2;e.target.textContent=speed+'\u00d7'};
const setAuto=v=>{auto=v;tb.setAttribute('aria-pressed',v)};

const W=()=>document.documentElement.clientWidth,H=()=>innerHeight,restore=new Map,done=new Set,taken=new Set,crew=[];
let all=[],bad=[],hover=null;
const mouse={x:0,y:0,on:false,at:0};
const svg=c=>`<svg viewBox="0 0 24 24"><path class="ar" d="M3 3l7 18 3.2-7.6L21 10z" fill="${c}"/><path class="ib" d="M7 3h10v3h-3.3v12H17v3H7v-3h3.3V6H7z" fill="${c}"/><path class="cr" d="M10.5 2h3v8.5H22v3h-8.5V22h-3v-8.5H2v-3h8.5z" fill="${c}"/><path class="pn" d="M3 3l12 4 3 8 4 4-3 3-4-4-8-3z" fill="${c}"/></svg>`;
const div=(c,css,html='')=>{const d=document.createElement('div');d.className=c;d.style.cssText=css;d.innerHTML=html;d.setAttribute('aria-hidden','true');document.body.append(d);return d};
const inView=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.top<H()*.97&&r.bottom>70};
const next=()=>all.find(e=>!done.has(e)&&!taken.has(e)&&inView(e)&&!e.parentElement.closest('.un')&&ready(e));
const ready=e=>{const p=twin(e);return !p||whole(p)||!inView(p)};
const frame=(r,box,label)=>{const L=Math.max(2,r.left),w=Math.min(r.width,W()-L-3);return div('fr'+(box?' box':''),`transform:translate(${L-2}px,${r.top+scrollY-2}px);width:${w+4}px;height:${r.height+4}px`,label?`<b>${Math.round(r.width)} \u00d7 ${Math.round(r.height)}</b>`:'')};
const mode=(a,m)=>{a.el.dataset.m=m};
/* a card that repeats a finished neighbour is copied from it instead of drawn */
const twin=e=>{if(!e.matches('article.card,.kp div,.nums li,.edu .card'))return null;const p=e.parentElement.querySelector(':scope>'+e.tagName);return p&&p!==e&&all.includes(p)&&p.className.replace(' un','')===e.className.replace(' un','')&&Math.abs(p.offsetWidth-e.offsetWidth)<30?p:null},whole=e=>done.has(e)&&all.every(x=>done.has(x)||!e.contains(x));

function status(){
  const n=done.size,left=n<all.length;fill.style.transform=`scaleX(${n/all.length})`;
  say.textContent=left?`${phone?'':crew.length+' agents | '}${n} / ${all.length} layers`:bad.length?`${n-bad.length} checks passed, ${bad.length} failed`:`${n} checks passed`;
  if(!left&&!window.tourResult){window.tourResult={layers:n,bad,crew:crew.length};const t=auto;setAuto(false);tb.textContent='Replay';tb.style.display='block';blip(880,.04);if(t)setTimeout(()=>live&&!mouse.held&&scrollTo({top:0,behavior:'smooth'}),1800)}
}
function hint(){const h=$('#hint'),n=all.length-done.size;h.hidden=!n||auto||taken.size>0;if(!h.hidden)h.textContent=all.some(e=>!done.has(e)&&e.getBoundingClientRect().top>H()*.9)?'Scroll to keep building':`Scroll up, ${n} left`}
function rulers(r){
  if(phone)return;const x=$('#rx')||div('ru',''),y=$('#ry')||div('ru','');x.id='rx';y.id='ry';let a='',b='';for(let i=100;i<W();i+=100)a+=`<span style="left:${i+3}px;top:2px">${i}</span>`;for(let i=100-scrollY%100;i<H();i+=100)b+=`<span style="top:${i}px">${Math.round(i+scrollY)}</span>`;
  x.innerHTML=a+`<i style="left:${r.left}px;width:${r.width}px;top:0;bottom:0"></i>`;y.innerHTML=b+`<i style="top:${r.top}px;height:${r.height}px;left:0;right:0"></i>`;[x,y].forEach(q=>q.classList.add('on'));clearTimeout(rulers.t);rulers.t=setTimeout(()=>[x,y].forEach(q=>q.classList.remove('on')),1100);
}
async function work(a){
  while(live){
    const e=!document.hidden&&next();
    if(!e){a.goal=null;mode(a,'a');hint();await wait(60+a.i*4);continue}
    taken.add(e);$('#hint').hidden=true;
    const text=e.dataset.l==='t'&&!e.children.length||restore.has(e),src=!text&&(p=>p&&done.has(p)&&inView(p)?p:null)(twin(e)),at=(px,py)=>()=>{const r=e.getBoundingClientRect(),L=Math.max(2,r.left),w=Math.min(r.width,W()-L-3);return [Math.min(L+w*px,W()-24),r.top+r.height*py]};
    if(src){
      /* copy, drag, drop */
      const p=src.getBoundingClientRect();a.goal=()=>{const q=src.getBoundingClientRect();return [q.left+q.width*.5,q.top+q.height*.5]};mode(a,'a');await wait(300/speed);if(!live)return;
      const r=e.getBoundingClientRect(),g=src.cloneNode(true);g.removeAttribute('id');g.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));g.classList.add('ghost');g.setAttribute('aria-hidden','true');g.inert=true;const A=[...src.querySelectorAll('*')],B=[...g.querySelectorAll('*')];A.forEach((x,i)=>{const c=getComputedStyle(x);for(const k of ['font','color','letterSpacing','margin','padding','border','borderRadius','display','justifyContent','alignItems','gap','background'])B[i].style[k]=c[k]});const s=src.getBoundingClientRect();g.style.cssText=`width:${s.width}px;height:${s.height}px;transform:translate(${s.left}px,${s.top+scrollY}px)`;document.body.append(g);
      const ms=520/speed,t0=performance.now(),k=()=>Math.min(1,(performance.now()-t0)/ms),z=v=>v*v*(3-2*v);a.goal=()=>{const v=z(k()),q=e.getBoundingClientRect(),o=src.getBoundingClientRect();return [o.left+(q.left-o.left)*v+q.width*.5,o.top+(q.top-o.top)*v+q.height*.5]};
      g.animate([{transform:`translate(${s.left}px,${s.top+scrollY}px)`},{transform:`translate(${r.left}px,${r.top+scrollY}px)`}],{duration:ms,easing:'ease-in-out',fill:'forwards'});
      const across=Math.abs(r.top-s.top)<20,gap=Math.round(across?r.left-s.right:r.top-s.bottom);let m;if(gap>0)m=across?div('ms',`transform:translate(${s.right}px,${s.top+scrollY+s.height/2}px);width:${gap}px;height:1px`,`<b>${gap}</b>`):div('ms',`transform:translate(${s.left+s.width/2}px,${s.bottom+scrollY}px);width:1px;height:${gap}px`,`<b>${gap}</b>`);
      blip(330,.03);await wait(ms);if(!live)return;
      const f=frame(r,true,true),old=[...src.querySelectorAll('[data-l=t]')],kids=[...e.querySelectorAll('[data-l=t]')];
      kids.forEach((c,i)=>{if(!old[i]||c.children.length||taken.has(c)||done.has(c))return;const s=c.textContent;restore.set(c,s);c.textContent='';const x=document.createElement('span'),y=document.createElement('span');x.style.opacity=0;x.textContent=s;y.className='old';y.textContent=old[i].textContent;c.style.position='relative';c.append(x,y);c.classList.remove('un')});
      e.classList.remove('un');g.remove();await wait(220/speed);f.classList.add('out');m?.remove();setTimeout(()=>f.remove(),260);
    }else if(text){
      a.goal=at(0,.3);mode(a,'i');await wait(260/speed);if(!live)return;
      const s=restore.get(e)??e.textContent,o=e.querySelector('.old'),r=e.getBoundingClientRect(),f=frame(r);
      if(o){o.classList.add('sel');await wait(200/speed);if(!live)return}
      if(e.matches('h2')){rulers(r);const g=div('gl',`left:${r.left}px`);setTimeout(()=>g.remove(),900)}
      const x=document.createElement('span'),y=document.createElement('span');x.className='car';y.style.opacity=0;restore.set(e,s);e.textContent='';e.append(x,y);e.classList.remove('un');
      const n=Math.max(5,Math.min(30,Math.ceil(s.length/3)));for(let q=1;q<=n&&live;q++){const m=Math.ceil(s.length*q/n);x.textContent=s.slice(0,m);y.textContent=s.slice(m);a.goal=at(Math.min(.97,q/n),.3);if(q%3===0)blip(480+a.i%8*40,.01);await wait(34/speed)}
      f.remove();if(!live)return;e.textContent=s;e.style.position='';restore.delete(e);
    }else{
      a.goal=at(0,0);mode(a,e.matches('svg')?'p':'c');await wait(260/speed);if(!live)return;
      const r=e.getBoundingClientRect(),f=frame(r,true,r.width>54);a.goal=at(1,1);
      f.animate([{width:'8px',height:'8px'},{width:r.width+4+'px',height:r.height+4+'px'}],{duration:400/speed,easing:'cubic-bezier(.4,.1,.2,1)'});blip(240+a.i%8*45,.025);
      await wait(410/speed);if(!live){f.remove();return}e.classList.remove('un');mode(a,'a');await wait(190/speed);f.classList.add('out');setTimeout(()=>f.remove(),260);
    }
    if(!live)return;if(!check(e))bad.push(e.textContent.trim().slice(0,40)||e.tagName);taken.delete(e);done.add(e);status();
    if(crew.length<(phone?9:25)&&done.size%28===0)hire();
  }
}
/* every frame: fly in, go to work, or gather round the pointer; the arrow turns the way it travels */
let last=0;
function move(ms){
  if(!live)return;requestAnimationFrame(move);const dt=Math.min(.05,(ms-last)/1000);last=ms;const t=ms/1000,near=mouse.on,calm=near&&ms-mouse.at<1800,since=(ms-intro)/1000;
  crew.forEach((a,i)=>{
    let g,k;const q=i/crew.length*TAU;
    if(since<1.7&&!a.goal){const R=Math.max(70,(1-since/1.5)*W()*.55)*(1+i%3*.22),h=q*1.0+since*3.4;g=[W()/2+Math.cos(h)*R,H()/2+Math.sin(h)*R*.72];k=9}
    else if(a.goal){g=a.goal();k=13*Math.sqrt(speed)}
    else if(near&&(calm||i%2)){const h=q+t*(i%2?.5:-.38),R=(calm?58:130)+(i%5)*(calm?24:52);g=[mouse.x+Math.cos(h)*R*1.25,mouse.y+Math.sin(h)*R];k=calm?8-i%6*.7:2.4}
    else{const h=q+t*(i%2?.3:-.22);g=[W()*(.5+(.2+i%4*.08)*Math.cos(h)),H()*(.5+(.18+i%3*.08)*Math.sin(h*1.4))];k=1.9}
    const c=1-Math.exp(-k*dt),ox=a.x,oy=a.y;a.x+=(g[0]-a.x)*c;a.y+=(g[1]-a.y)*c;if(since>1.7){a.x=Math.min(W()-22,Math.max(3,a.x));a.y=Math.min(H()-20,Math.max(3,a.y))}
    const vx=(a.x-ox)/dt,vy=(a.y-oy)/dt,v=Math.hypot(vx,vy),m=a.el.dataset.m;let to=v>150&&m!=='i'?Math.atan2(vy,vx)*57.3+135-10:0;to=((to-a.r+540)%360+360)%360-180;a.r+=to*(1-Math.exp(-(v>150?11:8)*dt));
    a.el.style.transform=`translate(${a.x.toFixed(1)}px,${a.y.toFixed(1)}px) rotate(${a.r.toFixed(1)}deg)`;
  });
  /* touring: keep the highest unfinished layer in the upper third, whatever its place in the markup */
  if(auto&&since>2){let top=1e9,n=0;for(const e of all){if(done.has(e))continue;const r=e.getBoundingClientRect();if(!r.width)continue;if(r.top<top)top=r.top;if(++n>40)break}if(n){const d=top-H()*.3;if(d>0||top<60)scrollBy({top:Math.max(-13,Math.min(d*.045,13))*Math.sqrt(speed),behavior:'instant'})}}
}
/* pointing at a finished layer selects it, like in a design tool */
function pointAt(e){
  if(!live||e===hover?.e)return;hover?.f.remove();hover=null;if(!e||!done.has(e))return;
  const r=e.getBoundingClientRect();if(r.width>12){hover={e,f:frame(r,true,true)};hover.f.classList.add('stay')}
}
function hire(){
  const i=crew.length,el=div('cur','',svg(colours[i%colours.length])),s=i%4,a={el,i,r:0,goal:null,x:s===0?-40:s===1?W()+20:W()*((i*.37)%1),y:s===2?-40:s===3?H()+20:H()*((i*.61)%1)};
  mode(a,'a');crew.push(a);setTimeout(()=>live&&work(a),performance.now()-intro<1500?1500+i*55:300);
}
function start(){
  live=true;delete window.tourResult;done.clear();taken.clear();bad=[];crew.length=0;scrollTo({top:0,behavior:'instant'});
  all=$$('[data-l]').filter(e=>e.offsetParent||e.closest('svg'));all.forEach(e=>e.classList.add('un'));document.body.classList.add('dark');
  bar.hidden=false;say.textContent='Scanning page...';fill.style.transform='scaleX(0)';tb.textContent='Touring';tb.style.display='';setAuto(true);
  const tile=div('','','ST');tile.id='tile';setTimeout(()=>{tile.classList.add('off');document.body.classList.remove('dark');if(live)status()},1500);setTimeout(()=>tile.remove(),2000);
  intro=last=performance.now();for(let i=0;i<(phone?7:18);i++)hire();requestAnimationFrame(move);
}
function finish(){live=false;setAuto(false);document.body.classList.remove('dark');restore.forEach((t,e)=>{e.textContent=t;e.style.position=''});restore.clear();$$('.un').forEach(e=>e.classList.remove('un'));$$('.cur,.fr,.ghost,.ms,.gl,.ru,#tile').forEach(e=>e.remove());hover=null;bar.hidden=true}
tb.onclick=()=>{if(tb.textContent==='Replay'){finish();setTimeout(start,150)}else setAuto(!auto)};
$('#x').onclick=finish;
addEventListener('pointermove',e=>{mouse.x=e.clientX;mouse.y=e.clientY;mouse.on=true;mouse.at=performance.now();if(e.pointerType==='mouse')pointAt(e.target.closest?.('[data-l]'))},{passive:true});
document.documentElement.addEventListener('pointerleave',()=>{mouse.on=false;pointAt(null)});
addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')setTimeout(()=>mouse.on=false,1500)});
addEventListener('scroll',()=>pointAt(null),{passive:true});addEventListener('resize',()=>pointAt(null));
const own=()=>{mouse.held=true;if(auto)setAuto(false)};
['wheel','touchmove'].forEach(n=>addEventListener(n,own,{passive:true}));$$('a[href^="#"]').forEach(a=>a.addEventListener('click',own));
addEventListener('keydown',e=>{if(e.key==='Escape')finish();else if(/^(Arrow|Page|Home|End| )/.test(e.key)&&!e.target.closest('#bar'))own()});
if(!still)(document.fonts?.ready||Promise.resolve()).then(()=>Promise.race([$('.pic img').decode().catch(()=>{}),wait(1500)])).then(start);
}
