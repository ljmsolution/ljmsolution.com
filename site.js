{const m=document.getElementById('menu'),n=document.getElementById('nav');m.addEventListener('click',()=>m.setAttribute('aria-expanded',n.classList.toggle('o')))}
{const f=document.getElementById('qf');if(f){const s=document.getElementById('need'),t=f.elements.message,h=location.hash,k=h.match(/^#m(\d)$/);if(k)s.selectedIndex=+k[1];
if(h.startsWith('#layout=')){try{t.value=decodeURIComponent(h.slice(8))+'\n\nPart size and weight: \nParts per year: '}catch(e){}s.selectedIndex=2}
f.addEventListener('submit',e=>{e.preventDefault();const v=q=>f.elements[q].value.trim(),b=['Name: '+v('name'),'Company: '+v('company'),'Email: '+v('email'),'Phone: '+v('phone'),'Needs: '+(s.selectedIndex?s.value:''),'',v('message')].join('\r\n');
location.href='mailto:info@ljmsolution.com?subject='+encodeURIComponent('Website request: '+(s.selectedIndex?s.value:'general'))+'&body='+encodeURIComponent(b);document.getElementById('ok').hidden=false})}}

{const V=document.getElementById('room');if(V){const NS='http://www.w3.org/2000/svg',$=i=>document.getElementById(i);
const T={bag:{n:1,t:'Bulk bag station',s:'Bag',w:5,h:5},silo:{n:2,t:'Storage silo',s:'Silo',w:8,h:8,c:1},auger:{n:3,t:'Screw auger',s:'',w:12,h:1.5},mixer:{n:4,t:'Mixer',s:'Mixer',w:6,h:3.75},hpu:{n:5,t:'Hydraulic power unit',s:'Power',w:5,h:5},press:{n:6,t:'Compression press',s:'Press',w:8.17,h:6.58},
binder:{t:'Binder station',s:'Binder',w:5.5,h:4,x:1},cab:{t:'Control cabinet',s:'',w:4,h:1.33,x:1},pallet:{t:'Pallet',s:'Pallet',w:4,h:8,x:1},door:{t:'Overhead door',s:'',w:12.5,h:.8,d:1},post:{t:'Column',s:'',w:1.5,h:1.5,k:1},block:{t:'Blocked area',s:'Blocked',w:10,h:8,k:1}};
const SW=11.17,SH=4.5,ord=['bag','silo','auger','mixer','hpu','press'];
const D=()=>({W:60,H:50,su:2,p:[{k:'bag',x:3.5,y:4,r:0},{k:'silo',x:2,y:11,r:0},{k:'auger',x:10,y:14,r:0},{k:'mixer',x:22,y:13,r:0},{k:'hpu',x:32.5,y:12,r:0},{k:'press',x:20,y:20,r:0}]});
let S=D(),sel=-1;try{const o=JSON.parse(localStorage.getItem('ljms-floor'));if(o&&Array.isArray(o.p)&&o.p.every(q=>T[q.k]&&isFinite(q.x)&&isFinite(q.y)))S=o}catch(e){}
const f1=v=>{const a=Math.round(v*12),i=a%12;return Math.floor(a/12)+"'"+(i?i+'"':'')},R2=v=>Math.round(v*2)/2;
/* a piece's boxes in its own frame, before turning */
const base=q=>{const t=T[q.k],w=q.w||t.w,h=q.h||t.h;if(q.k!=='press')return{w,h,b:[[0,0,w,h,'bd']]};const L=S.su==2?SW:0,A=S.su>=1?SW:0,o=(h-SH)/2,b=[[L,0,w,h,'bd']];if(L)b.push([0,o,SW,SH,'sh']);if(A)b.push([L+w,o,SW,SH,'sh']);return{w:L+w+A,h,b}};
const geo=q=>{const g=base(q),r=q.r%4,m=([x,y,w,h,c])=>r==0?[x,y,w,h,c]:r==1?[g.h-y-h,x,h,w,c]:r==2?[g.w-x-w,g.h-y-h,w,h,c]:[y,g.w-x-w,h,w,c];return{w:r%2?g.h:g.w,h:r%2?g.w:g.h,b:g.b.map(m)}};
const clamp=q=>{const g=geo(q);if(q.k=='door'){const c=[q.y,S.W-q.x-g.w,S.H-q.y-g.h,q.x];if(q.r%2==0)q.y=q.y+g.h/2<S.H/2?0:S.H-g.h;else q.x=q.x+g.w/2<S.W/2?0:S.W-g.w}q.x=Math.max(0,Math.min(q.x,S.W-g.w));q.y=Math.max(0,Math.min(q.y,S.H-g.h))};
const fits=q=>{const g=geo(q);return g.w<=S.W+.01&&g.h<=S.H+.01};
const hit=(a,b)=>{const pr=[a.k,b.k];if(pr.includes('auger')&&(pr.includes('silo')||pr.includes('mixer')||pr.includes('bag')))return false;const A=geo(a),B=geo(b);
if(pr.includes('door')&&(pr.includes('door')))return A.b.some(u=>B.b.some(v=>ov(a,u,b,v)));return A.b.some(u=>B.b.some(v=>ov(a,u,b,v)))};
const ov=(a,u,b,v)=>a.x+u[0]+.05<b.x+v[0]+v[2]&&b.x+v[0]+.05<a.x+u[0]+u[2]&&a.y+u[1]+.05<b.y+v[1]+v[3]&&b.y+v[1]+.05<a.y+u[1]+u[3];
const el=(n,a,p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);p&&p.append(e);return e};
const name=q=>T[q.k].t;
function draw(){V.replaceChildren();const m=3.2,W=S.W,H=S.H;V.setAttribute('viewBox',`${-m} ${-m} ${W+m*2} ${H+m*2}`);
const st=W>120||H>120?20:W>45||H>45?10:5;el('rect',{x:0,y:0,width:W,height:H,fill:'#f7f9f8',stroke:'#12201b','stroke-width':.45},V);
for(let x=5;x<W;x+=5)el('line',{x1:x,y1:0,x2:x,y2:H,stroke:'#c9d3ce','stroke-width':x%10?.05:.12},V);for(let y=5;y<H;y+=5)el('line',{x1:0,y1:y,x2:W,y2:y,stroke:'#c9d3ce','stroke-width':y%10?.05:.12},V);
const fs=Math.max(1.3,Math.max(W,H)/42);for(let x=st;x<W;x+=st)el('text',{x,y:-1.4,class:'dm','font-size':fs},V).textContent=x+' ft';for(let y=st;y<H;y+=st)el('text',{x:-1.6,y,class:'dm','font-size':fs},V).textContent=y;
const bad=new Set(),msg=[];S.p.forEach((a,i)=>{if(!fits(a)){bad.add(i);msg.push(name(a)+' is longer than the room')}S.p.forEach((b,j)=>{if(j>i&&hit(a,b)){bad.add(i);bad.add(j);msg.push(name(a)+' and '+name(b).toLowerCase()+' overlap')}})});
S.p.forEach((q,i)=>{const t=T[q.k],g=geo(q),G=el('g',{class:'pc'+(t.x?' ex':'')+(t.k?' bk':'')+(t.d?' dr':'')+(bad.has(i)?' bad':'')+(sel==i?' on':''),transform:`translate(${q.x} ${q.y})`,tabindex:0,role:'button','aria-label':`${name(q)}, ${f1(q.x)} from the left, ${f1(q.y)} from the top`,'data-i':i},V);
if(sel==i&&!t.d&&!t.k)el('rect',{class:'halo',x:-3,y:-3,width:g.w+6,height:g.h+6},G);
el('rect',{x:-.5,y:-.5,width:g.w+1,height:g.h+1,fill:'transparent'},G);
g.b.forEach(b=>t.c?el('circle',{class:b[4],cx:b[2]/2,cy:b[3]/2,r:b[2]/2},G):el('rect',{class:b[4],x:b[0],y:b[1],width:b[2],height:b[3],rx:.15},G));
g.b.forEach((b,z)=>{const cx=b[0]+b[2]/2,cy=b[1]+b[3]/2,sm=Math.min(b[2],b[3]);const num=t.n?(z?7:t.n):'';const nm=z?'Shuttle':t.s;const two=nm&&num&&sm>=3.5;
if(num)el('text',{x:cx,y:cy-(two?.65:0),'font-size':Math.min(2.1,sm*.95),class:'nu'},G).textContent=num;if(nm&&sm>=3)el('text',{x:cx,y:cy+(num?1.15:0),'font-size':1.05,class:'nm'},G).textContent=nm})});
const ul=$('pl7');ul.replaceChildren();const rows=[...ord.map(k=>[k,T[k].n,T[k].t,f1(T[k].w)+' x '+f1(T[k].h)]),['sh',7,'Shuttle tables',S.su?(S.su==2?'2, ':'1, ')+f1(SW)+' x '+f1(SH):'Not used']];
rows.forEach(([k,n,t,z])=>{const ix=S.p.findIndex(q=>q.k==(k=='sh'?'press':k)),on=ix>=0&&!(k=='sh'&&!S.su),li=document.createElement('li'),b=document.createElement('button');b.type='button';b.className=on?'':'off';b.setAttribute('aria-pressed',on&&ix==sel);b.innerHTML=`<b>${n}</b><span>${t}</span><small>${on||k=='sh'?z:'Put back'}</small>`;b.onclick=()=>{if(k=='sh'&&!S.su){S.su=2;$('su').value=2;S.p.forEach(clamp)}if(ix<0&&k!='sh')add(k);else{sel=ix;draw()}};li.append(b);ul.append(li)});
const a=W*H,c=$('chk'),lo=a<3000;msg.push(...[]);c.className=msg.length||lo?'w1':'';c.textContent=`${W} x ${H} ft is ${a.toLocaleString('en-US')} sq ft. `+(lo?'That is under the 3,000 sq ft minimum for a single press line. ':'That meets the 3,000 sq ft minimum for a single press line. ')+(msg.length?msg.slice(0,3).join('. ')+'.':lo?'Nothing overlaps.':'Nothing overlaps.');
const q=S.p[sel];$('rot').disabled=$('del').disabled=!q;const bl=q&&q.k=='block';$('bsz').className=bl?'o':'';if(bl&&document.activeElement!=$('bw')&&document.activeElement!=$('bh')){$('bw').value=q.w||T.block.w;$('bh').value=q.h||T.block.h}
$('slay').href='contact.html#layout='+encodeURIComponent(`Floor layout: ${W} x ${H} ft, ${$('su').selectedOptions[0].text.toLowerCase()}\n`+S.p.map(q=>{const g=geo(q);return `${name(q)}: ${f1(q.x)} from left, ${f1(q.y)} from top, takes ${f1(g.w)} x ${f1(g.h)}`}).join('\n'));
try{localStorage.setItem('ljms-floor',JSON.stringify(S))}catch(e){}}
const foc=()=>{const e=V.querySelector(`[data-i="${sel}"]`);e&&e.focus({preventScroll:true})};
function add(k){const q={k,x:R2(S.W/2-T[k].w/2),y:R2(S.H-T[k].h-2),r:0};if(k=='door')q.y=S.H;for(let n=0;n<60&&k!='door';n++){clamp(q);if(!S.p.some(b=>hit(q,b)))break;q.x=R2(1+(n%8)*(S.W-T[k].w-2)/7);q.y=R2(S.H-T[k].h-1-Math.floor(n/8)*4)}clamp(q);S.p.push(q);sel=S.p.length-1;draw()}
function turn(){const q=S.p[sel];if(!q)return;const g=geo(q),cx=q.x+g.w/2,cy=q.y+g.h/2;q.r=(q.r+1)%4;const h=geo(q);q.x=R2(cx-h.w/2);q.y=R2(cy-h.h/2);clamp(q);draw();foc()}
const pt=e=>{const m=V.getScreenCTM().inverse(),p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m);return[p.x,p.y]};let dg=null;
V.addEventListener('pointerdown',e=>{const g=e.target.closest('.pc');if(!g){sel=-1;draw();return}e.preventDefault();sel=+g.dataset.i;const p=pt(e),q=S.p[sel];dg=[p[0]-q.x,p[1]-q.y];try{V.setPointerCapture(e.pointerId)}catch(x){}draw();foc()});
V.addEventListener('pointermove',e=>{if(!dg)return;const p=pt(e),q=S.p[sel];q.x=R2(p[0]-dg[0]);q.y=R2(p[1]-dg[1]);clamp(q);draw()});
const up=()=>{if(dg){dg=null;foc()}};V.addEventListener('pointerup',up);V.addEventListener('pointercancel',up);
V.addEventListener('keydown',e=>{const g=e.target.closest('.pc');if(!g)return;sel=+g.dataset.i;const q=S.p[sel],m={ArrowLeft:[-.5,0],ArrowRight:[.5,0],ArrowUp:[0,-.5],ArrowDown:[0,.5]}[e.key];if(m){e.preventDefault();q.x+=m[0];q.y+=m[1];clamp(q);draw();foc()}else if(e.key=='r'||e.key=='R')turn();else if(e.key=='Delete'||e.key=='Backspace'){e.preventDefault();rem()}else if(e.key=='Enter'||e.key==' '){e.preventDefault();draw();foc()}});
const rem=()=>{if(sel>=0){S.p.splice(sel,1);sel=-1;draw()}};$('rot').onclick=turn;$('del').onclick=rem;$('rst').onclick=()=>{S=D();sel=-1;io();draw()};
const io=()=>{$('rw').value=S.W;$('rh').value=S.H;$('su').value=S.su};const rs=()=>{const w=+$('rw').value,h=+$('rh').value;if(w>=20&&w<=300)S.W=w;if(h>=20&&h<=300)S.H=h;S.p.forEach(clamp);draw()};$('rw').oninput=$('rh').oninput=rs;$('rw').onblur=$('rh').onblur=io;$('su').onchange=()=>{S.su=+$('su').value;S.p.forEach(clamp);draw()};
$('bw').oninput=$('bh').oninput=()=>{const q=S.p[sel];if(!q||q.k!='block')return;const w=+$('bw').value,h=+$('bh').value;if(w>0&&w<=200)q.w=w;if(h>0&&h<=200)q.h=h;clamp(q);draw()};
document.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>add(b.dataset.add));
$('png').onclick=()=>{const o=sel;sel=-1;draw();const c=V.cloneNode(true),P=['fill','stroke','stroke-width','stroke-dasharray','font-family','font-weight','font-size','text-anchor','dominant-baseline','display'],A=V.querySelectorAll('*'),B=c.querySelectorAll('*');A.forEach((a,i)=>{const s=getComputedStyle(a);P.forEach(p=>B[i].style.setProperty(p,s.getPropertyValue(p)))});const vb=V.viewBox.baseVal,k=1600/vb.width;c.setAttribute('width',1600);c.setAttribute('height',vb.height*k);c.setAttribute('xmlns',NS);sel=o;draw();
const im=new Image();im.onload=()=>{const v=document.createElement('canvas');v.width=1600;v.height=vb.height*k;const x=v.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,v.width,v.height);x.drawImage(im,0,0);const a=document.createElement('a');a.download='LJMS floor layout.png';a.href=v.toDataURL('image/png');a.click()};im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(c))};
io();S.p.forEach(clamp);draw()}}
