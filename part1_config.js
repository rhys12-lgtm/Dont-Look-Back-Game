var cv=document.getElementById('c'),ctx=cv.getContext('2d'),off=document.createElement('canvas'),octx=off.getContext('2d');
var W,H,N=12,C=160,T=16,WS=N*C,TOTAL=1;
function rs(){W=cv.width=off.width=innerWidth;H=cv.height=off.height=innerHeight}
addEventListener('resize',rs);rs();
var $=function(i){return document.getElementById(i)},hg=$('hg'),hb=$('hb'),hf=$('hf'),hp=$('hp'),msg=$('msg'),ov=$('ov'),fireBtn=$('fire');
var DX=[1,0,-1,0],DY=[0,1,0,-1];
var gl=['Done. The power is back on. Find the exit!','Two done. I can hear it getting closer.','Three done. It is getting angry.','Only one left. Hurry up.','Done. Find the exit!'];
var E,S,walls,gens,items,exit,dist,safe,decor,wst,mapBig=false,inSafeF=false,phase=1,firing=false,wv={n:0},coins=0,hpv=1000,hurtT=0,bul=[],mons=[],allies=[],alliesDisabled=false,poofs=[],cd2=0,wcur=0,own=[true,false,false,false,false,false,false],lastSfx=0,lc=-1,lw=-1,lk=false,ln=null,bars=[],guards=[],archers=[],gore=[],decals=[],ex=[],sl=[],gs=[],sold=[],tower=null,hshd=[],katUp=false,goldKat=false,goldSlashCd=0,slN=0,taiOwned=false,taiActive=false,taiHits=0,taiAnim=null,goldenAppleT=0,goldenShield=0,goldenShieldT=0,msl=[],thw=[],bolts=[],ores=[-1,-1,-1],tl=1,orKey='',lsk='',hasDash=false,blood=false,pops=[],cl=[],hamm=[],snp=null,ghosts=[],dashV=null,combo=0,comboT=0,slowT=0,tmr=0,dsh=0,nbuf=null,out=null,kat=false,bowN=0,sw=null,fx=[],hb2=null,lb=null,leaves=[],slashDir=1,cd3=0,p,m,got,boost,fast,cd,flash,tr,state='menu',last=0,ac=null,drone=null,prox=0,shake=0,exitMsg=0;
var keys={},mouse={x:0,y:0,down:false};
function rnd(a,b){return a+Math.random()*(b-a)}
function ri(n){return Math.floor(Math.random()*n)}
function can(x,y,d){return d===0?x<N-1&&!E[x][y]:d===1?y<N-1&&!S[x][y]:d===2?x>0&&!E[x-1][y]:y>0&&!S[x][y-1]}
function cellOf(o){return[Math.max(0,Math.min(N-1,Math.floor(o.x/C))),Math.max(0,Math.min(N-1,Math.floor(o.y/C)))]}
function ctr(c){return{x:c[0]*C+C/2,y:c[1]*C+C/2}}
function inSafe(o){var c=cellOf(o);return safe.some(function(s){return s[0]===c[0]&&s[1]===c[1]})}
function build(){
var vis=[],x,y;E=[];S=[];
for(x=0;x<N;x++){E[x]=[];S[x]=[];vis[x]=[];for(y=0;y<N;y++){E[x][y]=true;S[x][y]=true;vis[x][y]=false}}
var st=[[0,0]];vis[0][0]=true;
while(st.length){
var c=st[st.length-1],nb=[];
for(var d=0;d<4;d++){var nx=c[0]+DX[d],ny=c[1]+DY[d];if(nx>=0&&ny>=0&&nx<N&&ny<N&&!vis[nx][ny])nb.push([nx,ny,d])}
if(!nb.length){st.pop();continue}
var n=nb[ri(nb.length)];
if(n[2]===0)E[c[0]][c[1]]=false;else if(n[2]===1)S[c[0]][c[1]]=false;else if(n[2]===2)E[n[0]][n[1]]=false;else S[n[0]][n[1]]=false;
vis[n[0]][n[1]]=true;st.push([n[0],n[1]]);
}
for(var i=0;i<38;i++){x=ri(N-1);y=ri(N-1);if(Math.random()<.5)E[x][y]=false;else S[x][y]=false}
walls=[];
for(x=0;x<N;x++)for(y=0;y<N;y++){
if(E[x][y])walls.push({x:(x+1)*C-T/2,y:y*C-T/2,w:T,h:C+T});
if(S[x][y])walls.push({x:x*C-T/2,y:(y+1)*C-T/2,w:C+T,h:T});
if(x===0)walls.push({x:-T/2,y:y*C-T/2,w:T,h:C+T});
if(y===0)walls.push({x:x*C-T/2,y:-T/2,w:C+T,h:T});
}
}
function inWall(x,y){for(var i=0;i<walls.length;i++){var w=walls[i];if(x>w.x&&x<w.x+w.w&&y>w.y&&y<w.y+w.h)return true}return false}
function los(ax,ay,bx,by){var d=Math.hypot(bx-ax,by-ay),n=Math.ceil(d/8);for(var i=1;i<n;i++){if(inWall(ax+(bx-ax)*i/n,ay+(by-ay)*i/n))return false}return true}
function rayLen(ax,ay,a,max){for(var l=8;l<max;l+=8){if(inWall(ax+Math.cos(a)*l,ay+Math.sin(a)*l))return l}return max}
function push(o,r){for(var pass=0;pass<2;pass++)for(var i=0;i<walls.length;i++){var w=walls[i];if(Math.abs(w.x+w.w/2-o.x)>w.w/2+r+4||Math.abs(w.y+w.h/2-o.y)>w.h/2+r+4)continue;
var cx=Math.max(w.x,Math.min(o.x,w.x+w.w)),cy=Math.max(w.y,Math.min(o.y,w.y+w.h)),d=Math.hypot(o.x-cx,o.y-cy);
if(d===0){var dl=o.x-w.x,dr=w.x+w.w-o.x,dt2=o.y-w.y,db2=w.y+w.h-o.y,mn=Math.min(dl,dr,dt2,db2);if(mn===dl)o.x=w.x-r;else if(mn===dr)o.x=w.x+w.w+r;else if(mn===dt2)o.y=w.y-r;else o.y=w.y+w.h+r}
else if(d<r){o.x=cx+(o.x-cx)/d*r;o.y=cy+(o.y-cy)/d*r}}}
function reset(){
build();var s=[ri(N),ri(N)];p=ctr(s);got=0;boost=0;fast=0;cd=0;flash=0;tr=null;exitMsg=0;
var used={};used[s]=1;
function pick(f){var c;do{c=[ri(N),ri(N)]}while(used[c]||(f&&!f(c)));used[c]=1;var q=ctr(c);q.x+=rnd(-40,40);q.y+=rnd(-40,40);return q}
var far=function(k){return function(c){return Math.abs(c[0]-s[0])+Math.abs(c[1]-s[1])>=k}};
gens=[];for(var i=0;i<TOTAL;i++){var g=pick(far(3));g.prog=0;g.fixed=false;gens.push(g)}
exit=pick(far(9));
items=[];for(i=0;i<5;i++){var it=pick();it.type=i<3?'b':'d';it.got=false;items.push(it)}
var mp=pick(far(9));m={x:mp.x,y:mp.y,lit:false,los:false,stun:0,ph:0};
safe=[s];for(i=0;i<3;i++){var sc;do{sc=[ri(N),ri(N)]}while(used[sc]);used[sc]=1;safe.push(sc)}
decor=[];var T2=['blood','blood','skull','bones','crate','barrel','hand','rubble','streak','skull'];
for(var cx=0;cx<N;cx++)for(var cy=0;cy<N;cy++){var nn=Math.random()<.35?2:(Math.random()<.5?1:0);for(var j=0;j<nn;j++)decor.push({t:T2[ri(T2.length)],x:cx*C+C/2+rnd(-52,52),y:cy*C+C/2+rnd(-52,52),a:rnd(0,6.28),r:rnd(.8,1.3)})}
wst=[];for(i=0;i<40;i++)wst.push({w:walls[ri(walls.length)],k:Math.random()});
inSafeF=false;
}
function audio(){
if(ac)return;try{ac=new(window.AudioContext||window.webkitAudioContext)();
var o=ac.createOscillator(),g=ac.createGain(),f=ac.createBiquadFilter();o.type='sawtooth';o.frequency.value=42;f.type='lowpass';f.frequency.value=140;g.gain.value=.02;o.connect(f);f.connect(g);g.connect(mgn());o.start();drone=g;beat()}catch(e){}
}
function thump(v){if(!ac)return;var o=ac.createOscillator(),g=ac.createGain();o.frequency.value=58;g.gain.setValueAtTime(v,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.18);o.connect(g);g.connect(mgn());o.start();o.stop(ac.currentTime+.2)}
function beat(){if(state==='play'){thump(.15+prox*.5);setTimeout(function(){thump(.1+prox*.4)},170)}setTimeout(beat,1200-prox*850)}
function bang(){shot(0,1)}
function shot(k,v,ally){
if(!ac)return;var t=ac.currentTime;
if(ally){if(t-shot.la<.035)return;shot.la=t}
if(!nbuf){nbuf=ac.createBuffer(1,ac.sampleRate*.8,ac.sampleRate);var dd=nbuf.getChannelData(0);for(var i=0;i<dd.length;i++)dd[i]=Math.random()*2-1}
if(!out){out=ac.createGain();out.gain.value=.5;var cp=ac.createDynamicsCompressor();out.connect(cp);cp.connect(mgn())}
var P=[{cf:2200,bf:1400,dc:.05,db:.14,th:160,lv:.42},{cf:1800,bf:900,dc:.07,db:.32,th:120,lv:.62},{cf:2800,bf:1800,dc:.045,db:.11,th:140,lv:.36},{cf:2400,bf:1500,dc:.03,db:.07,th:130,lv:.26}][k],r=ally?1+(Math.random()-.5)*.16:1;
function nz(type,f,dur,gv){var s=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nbuf;s.playbackRate.value=r;fl.type=type;fl.frequency.value=f;g.gain.setValueAtTime(gv*v,t);g.gain.exponentialRampToValueAtTime(.0008,t+dur);s.connect(fl);fl.connect(g);g.connect(out);s.start(t,Math.random()*.4);s.stop(t+dur+.03)}
nz('highpass',P.cf,P.dc,P.lv*.7);nz('lowpass',P.bf,P.db,P.lv);nz('lowpass',420,P.db*2.4,P.lv*.2);
var o=ac.createOscillator(),g2=ac.createGain();o.frequency.setValueAtTime(P.th*r,t);o.frequency.exponentialRampToValueAtTime(40,t+.12);g2.gain.setValueAtTime(P.lv*.8*v,t);g2.gain.exponentialRampToValueAtTime(.0008,t+.14);o.connect(g2);g2.connect(out);o.start(t);o.stop(t+.16);
}
shot.la=-1;
function say(t){msg.textContent=t;msg.style.opacity=1;clearTimeout(say.t);say.t=setTimeout(function(){msg.style.opacity=0},2800)}
function adiff(a,b){var d=a-b;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;return Math.abs(d)}
function aim(){return Math.atan2(mouse.y-H/2,mouse.x-W/2)}
function fire(){if(phase===2){fire2();return}
if(state!=='play'||cd>0)return;cd=5;flash=.09;bang();
var a=aim(),d=Math.hypot(m.x-p.x,m.y-p.y);
tr={a:a,len:rayLen(p.x,p.y,a,480),t:.12};
if(d<480&&adiff(Math.atan2(m.y-p.y,m.x-p.x),a)<.2&&m.los){
m.stun=1.6;var ux=(m.x-p.x)/d,uy=(m.y-p.y)/d;
for(var i=0;i<10;i++){m.x+=ux*18;m.y+=uy*18;push(m,8)}
say('You pushed it back.');
}
}
function end(win){
state='end';$('t').textContent=win?'You escaped.':'You were caught.';
$('d').textContent=win?'The door opened and nothing followed you out. Probably.':'You looked back too late.';
showMenu('end');fireBtn.classList.add('hide');$('mapb').classList.add('hide');
}
function update(dt){
cd=Math.max(0,cd-dt);boost=Math.max(0,boost-dt);fast=Math.max(0,fast-dt);flash=Math.max(0,flash-dt);m.stun=Math.max(0,m.stun-dt);if(tr){tr.t-=dt;if(tr.t<=0)tr=null}
var dx=0,dy=0;
if(keys.w||keys.KeyW||keys.ArrowUp)dy--;if(keys.s||keys.KeyS||keys.ArrowDown)dy++;if(keys.a||keys.KeyA||keys.ArrowLeft)dx--;if(keys.d||keys.KeyD||keys.ArrowRight)dx++;
if(mouse.down&&!dx&&!dy&&Math.hypot(mouse.x-W/2,mouse.y-H/2)>8){dx=mouse.x-W/2;dy=mouse.y-H/2}
var l=Math.hypot(dx,dy),sp=fast>0?250:175;if(l>0){p.x+=dx/l*sp*dt;p.y+=dy/l*sp*dt;push(p,8)}
var mx=m.x-p.x,my=m.y-p.y,d=Math.hypot(mx,my),R=boost>0?640:430,HA=boost>0?.52:.38,flick=d<160&&Math.random()<.22;
m.los=los(p.x,p.y,m.x,m.y);
m.lit=d<R*.95&&adiff(Math.atan2(my,mx),aim())<HA&&m.los&&!flick;
if(!m.lit&&m.stun<=0){
var pc=cellOf(p),mc=cellOf(m),tx=p.x,ty=p.y;
if(pc[0]!==mc[0]||pc[1]!==mc[1]){
var ds=[];for(var x=0;x<N;x++){ds[x]=[];for(var y=0;y<N;y++)ds[x][y]=999}
var q=[pc];ds[pc[0]][pc[1]]=0;
for(var h=0;h<q.length;h++){var c=q[h];for(var k=0;k<4;k++)if(can(c[0],c[1],k)){var nx=c[0]+DX[k],ny=c[1]+DY[k];if(ds[nx][ny]===999){ds[nx][ny]=ds[c[0]][c[1]]+1;q.push([nx,ny])}}}
var best=null,bd=ds[mc[0]][mc[1]];
for(k=0;k<4;k++)if(can(mc[0],mc[1],k)){var ax=mc[0]+DX[k],ay=mc[1]+DY[k];if(ds[ax][ay]<bd){bd=ds[ax][ay];best=[ax,ay]}}
if(best){var t=ctr(best);tx=t.x;ty=t.y}
}
var vx=tx-m.x,vy=ty-m.y,vl=Math.hypot(vx,vy)||1,ms=Math.min(48+got*16,120)*(inSafe(m)?.35:1);
m.x+=vx/vl*ms*dt;m.y+=vy/vl*ms*dt;push(m,8);m.ph+=dt*8;
}
var ins=inSafe(p);prox=Math.max(0,Math.min(1,1-(d-40)/520))*(m.los?1:.55)*(ins?.4:1);if(ins&&!inSafeF)say('It is bright here. Catch your breath.');inSafeF=ins;shake=prox>.7?(prox-.7)*14:0;
if(drone)drone.gain.value=.02+prox*.12;
items.forEach(function(it){if(!it.got&&Math.hypot(p.x-it.x,p.y-it.y)<22){it.got=true;if(it.type==='b'){boost=25;say('Battery. Flashlight is brighter.')}else{fast=10;say('Energy drink. Run!')}}});
gens.forEach(function(g){if(!g.fixed&&Math.hypot(p.x-g.x,p.y-g.y)<40){g.prog+=dt/4;if(g.prog>=1){g.fixed=true;say(gl[got]);got++}}});
if(Math.hypot(p.x-exit.x,p.y-exit.y)<26){if(got>=TOTAL){toBase();return}else if(exitMsg<=0){say('Still locked. Fix the generators first.');exitMsg=3}}
exitMsg-=dt;
if(d<18&&m.stun<=0)end(false);
hg.textContent='Generator '+got+'/'+TOTAL;
hb.textContent=boost>0?'Battery '+Math.ceil(boost)+'s':fast>0?'Speed '+Math.ceil(fast)+'s':'';
hf.textContent=cd>0?'Gun '+Math.ceil(cd)+'s':'Gun ready';
var near=gens.filter(function(g){return !g.fixed&&g.prog>0&&Math.hypot(p.x-g.x,p.y-g.y)<40})[0];
hp.textContent=near?'Repairing... '+Math.floor(near.prog*100)+'%':'';
fireBtn.textContent=cd>0?Math.ceil(cd)+'s':'Shoot';
}
function drawDecor(d){
if(Math.abs(d.x-p.x)>W||Math.abs(d.y-p.y)>H)return;
ctx.save();ctx.translate(d.x,d.y);ctx.rotate(d.a);ctx.scale(d.r,d.r);var t=d.t,i;
if(t==='blood'){ctx.fillStyle='rgba(90,10,10,.85)';for(i=0;i<6;i++){ctx.beginPath();ctx.arc(Math.cos(i*1.9)*9,Math.sin(i*2.7)*7,4+i%3*3,0,6.283);ctx.fill()}ctx.fillStyle='rgba(140,18,18,.6)';ctx.beginPath();ctx.arc(0,0,6,0,6.283);ctx.fill()}
else if(t==='streak'){ctx.strokeStyle='rgba(100,12,12,.75)';ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-34,0);ctx.quadraticCurveTo(0,10,34,-4);ctx.stroke()}
else if(t==='skull'){ctx.fillStyle='#d3cdb9';ctx.beginPath();ctx.ellipse(0,0,8,9,0,0,6.283);ctx.fill();ctx.fillRect(-5,6,10,6);ctx.fillStyle='#111';ctx.beginPath();ctx.arc(-3.2,-1,2.3,0,6.283);ctx.arc(3.2,-1,2.3,0,6.283);ctx.fill();ctx.fillRect(-.8,3,1.6,3);ctx.fillRect(-3,9,1,3);ctx.fillRect(0,9,1,3);ctx.fillRect(2.5,9,1,3)}
else if(t==='bones'){ctx.strokeStyle='#bdb7a4';ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-14,-6);ctx.lineTo(14,6);ctx.moveTo(-14,6);ctx.lineTo(14,-6);ctx.stroke();ctx.fillStyle='#bdb7a4';[[-14,-6],[14,6],[-14,6],[14,-6]].forEach(function(q){ctx.beginPath();ctx.arc(q[0],q[1],3,0,6.283);ctx.fill()})}
else if(t==='crate'){ctx.fillStyle='#4b3a26';ctx.fillRect(-14,-14,28,28);ctx.strokeStyle='#2e2315';ctx.lineWidth=2;ctx.strokeRect(-14,-14,28,28);ctx.beginPath();ctx.moveTo(-14,-14);ctx.lineTo(14,14);ctx.moveTo(14,-14);ctx.lineTo(-14,14);ctx.stroke()}
else if(t==='barrel'){ctx.fillStyle='#33433a';ctx.beginPath();ctx.arc(0,0,13,0,6.283);ctx.fill();ctx.strokeStyle='#1f2a24';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,9,0,6.283);ctx.stroke()}
else if(t==='hand'){ctx.fillStyle='rgba(130,15,15,.8)';ctx.beginPath();ctx.ellipse(0,0,6,7,0,0,6.283);ctx.fill();ctx.strokeStyle='rgba(130,15,15,.8)';ctx.lineWidth=2.5;ctx.lineCap='round';for(i=-2;i<=1;i++){ctx.beginPath();ctx.moveTo(i*3.2+1.6,-5);ctx.lineTo(i*3.6+1.6,-14);ctx.stroke()}ctx.beginPath();ctx.moveTo(5,0);ctx.lineTo(11,-5);ctx.stroke()}
else{ctx.fillStyle='#3b3f42';for(i=0;i<6;i++){ctx.beginPath();ctx.arc(Math.cos(i*2.3)*10,Math.sin(i*1.7)*8,2+i%3*1.5,0,6.283);ctx.fill()}}
ctx.restore();
}
function drawWst(s){var w=s.w;if(w.x>p.x+W||w.x+w.w<p.x-W||w.y>p.y+H||w.y+w.h<p.y-H)return;ctx.fillStyle='rgba(120,14,14,.85)';var L=Math.max(w.w,w.h),o=8+s.k*(L-50);
if(w.w<w.h){ctx.fillRect(w.x+1,w.y+o,w.w-2,26);ctx.fillRect(w.x+4,w.y+o+26,3,10+s.k*14)}else{ctx.fillRect(w.x+o,w.y+1,26,w.h-2);ctx.fillRect(w.x+o+26,w.y+4,10+s.k*14,3)}}
// ---- Sword outfit skins: katana = White Ninja, Ichigo sword = Ichigo, Golden sword = Meliodas ----
function outSpikes(col,a0,n,step,len){var k,a;ctx.fillStyle=col;for(k=0;k<n;k++){a=a0+k*step;ctx.beginPath();ctx.moveTo(1+Math.cos(a-.2)*5.2,Math.sin(a-.2)*5.2);ctx.lineTo(1+Math.cos(a)*len,Math.sin(a)*len);ctx.lineTo(1+Math.cos(a+.2)*5.2,Math.sin(a+.2)*5.2);ctx.closePath();ctx.fill()}ctx.beginPath();ctx.arc(1,0,6.2,1.05,5.24);ctx.fill()}
var OUTFITS={
n:{arm:'#f2f4f7',body:'#f2f4f7',hair:'#f2f4f7',
deco:function(){ctx.strokeStyle='#9aa4b0';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(0,0,6,12,0,0,6.283);ctx.stroke();ctx.strokeStyle='#3a4250';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-1,-9);ctx.lineTo(-1,9);ctx.stroke();ctx.fillStyle='#3a4250';ctx.fillRect(-2.2,-1.5,3.2,3)},
head:function(){var t=performance.now()/1000,w=Math.sin(t*6)*2;ctx.fillStyle='#f2f4f7';ctx.beginPath();ctx.arc(1,0,6.4,0,6.283);ctx.fill();ctx.fillStyle='#c99a76';ctx.beginPath();ctx.ellipse(4.6,0,2,3.4,0,0,6.283);ctx.fill();ctx.fillStyle='#1b1b22';ctx.fillRect(3.4,-2.3,1.2,1.2);ctx.fillRect(3.4,1.1,1.2,1.2);ctx.strokeStyle='#3a4250';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(-2,-6);ctx.lineTo(-2,6);ctx.stroke();ctx.strokeStyle='#e4e8ee';ctx.lineWidth=2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-4,-1);ctx.quadraticCurveTo(-10,-3+w,-16,-1+w*1.5);ctx.moveTo(-4,1);ctx.quadraticCurveTo(-10,3-w,-15,2-w*1.5);ctx.stroke()}},
i:{arm:'#15151c',body:'#15151c',hair:'#ff8a1a',
deco:function(){ctx.strokeStyle='#f2f2f2';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(3,-8);ctx.lineTo(-1,0);ctx.lineTo(3,8);ctx.stroke();ctx.strokeStyle='#d9d9e0';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(0,0,6,12,0,0,6.283);ctx.stroke()},
head:function(){outSpikes('#ff8a1a',1.2,9,.47,11.5)}},
m:{arm:'#2a2a35',body:'#2a2a35',hair:'#f6dc5a',
deco:function(){ctx.strokeStyle='#c0352f';ctx.lineWidth=1.6;ctx.beginPath();ctx.ellipse(0,0,6,12,0,0,6.283);ctx.stroke();ctx.strokeStyle='#e8b84a';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(-2,-8);ctx.lineTo(-2,8);ctx.stroke()},
head:function(){outSpikes('#f6dc5a',1.1,8,.5,10)}},
t:{arm:'#c99a76',body:'#26352f',hair:'#171b1c',
deco:function(){ctx.strokeStyle='#d6b45c';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(0,0,6,12,0,0,6.283);ctx.stroke();ctx.fillStyle='#a52d32';ctx.fillRect(-6,-2,12,4);ctx.strokeStyle='#e7c56b';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-2,-8);ctx.lineTo(2,8);ctx.stroke()},
head:function(){ctx.fillStyle='#171b1c';ctx.beginPath();ctx.moveTo(-5,-3);ctx.lineTo(-10,-10);ctx.lineTo(-2,-7);ctx.lineTo(2,-12);ctx.lineTo(4,-6);ctx.lineTo(8,-9);ctx.lineTo(7,-1);ctx.closePath();ctx.fill();ctx.fillStyle='#a52d32';ctx.fillRect(-5,-5,12,2);ctx.fillStyle='#d6b45c';ctx.fillRect(0,-5,2,2)}}};
function outfitOf(){if(phase!==2)return null;if(taiActive)return OUTFITS.t;if(!kat)return null;return goldKat?OUTFITS.m:(katUp?OUTFITS.i:OUTFITS.n)}
function drawPlayer(){
affTalkDots();
if(phase===2&&(sleepT>0||inBed)){
var bt=performance.now()/1000,br=Math.sin(bt*2.4)*1.1,actB=(wife.act==='kiss'||wife.act==='cuddle')&&wife.actT>0?Math.sin((1-wife.actT/Math.max(.1,wife.actDur||2))*Math.PI):0;
ctx.save();ctx.translate(p.x+actB*3.5,p.y+br*0.4);ctx.rotate(0.16+actB*0.1);
// Head resting on left pillow facing wife
ctx.fillStyle='#c99a76';ctx.beginPath();ctx.arc(0,-12,6.2,0,6.283);ctx.fill();
ctx.fillStyle='#2a1a10';ctx.beginPath();ctx.arc(0,-13.5,6.5,Math.PI*0.95,Math.PI*2.05);ctx.fill();
// Peaceful closed eye & gentle smile / kiss
ctx.strokeStyle='#241310';ctx.lineWidth=1.1;ctx.beginPath();ctx.arc(2.4,-11.8,1.3,0.1,3.04);ctx.stroke();
if(wife.act==='kiss'&&wife.actT>0){
ctx.fillStyle='#a84438';ctx.beginPath();ctx.arc(5.2,-9.8,1.5,0,6.283);ctx.fill();
}else{
ctx.strokeStyle='#8c4a38';ctx.lineWidth=1;ctx.beginPath();ctx.arc(2.2,-9.6,1.8,0.2,2.8);ctx.stroke();
}
// Torso & arm cuddling around wife
ctx.fillStyle='#2e4a3a';ctx.beginPath();ctx.ellipse(2,1,8,12,0,0,6.283);ctx.fill();
ctx.strokeStyle='#2e4a3a';ctx.lineWidth=4.2;ctx.lineCap='round';
ctx.beginPath();ctx.moveTo(4,-2);ctx.quadraticCurveTo(18,-1+Math.sin(bt*2)*1.5,28,2);ctx.stroke();
ctx.fillStyle='#c99a76';ctx.beginPath();ctx.arc(28,2,2.5,0,6.283);ctx.fill();
ctx.restore();
return;
}
var romAct=(phase===2&&(wife.act==='hug'||wife.act==='kiss')&&wife.actT>0);
if(romAct){
var pulse=affPulse();
var wAng=Math.atan2(wife.y-p.y,wife.x-p.x),distW=Math.hypot(wife.x-p.x,wife.y-p.y);
var lean=(wife.act==='kiss'?3.8:3.0)*pulse;
ctx.save();ctx.translate(p.x+Math.cos(wAng)*lean,p.y+Math.sin(wAng)*lean);ctx.rotate(wAng+Math.sin(performance.now()/420)*.05*pulse);ctx.scale(1,1-.05*pulse);
ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(0,0,9,14,0,0,6.283);ctx.fill();
// Both arms wrapping warmly around wife's waist/shoulders
var reach=Math.min(18,distW+4);
ctx.strokeStyle='#2c4636';ctx.lineWidth=4.2;ctx.lineCap='round';
ctx.beginPath();ctx.moveTo(2,7);ctx.quadraticCurveTo(reach*0.65,9+pulse*2,reach,4);ctx.stroke();
ctx.beginPath();ctx.moveTo(2,-7);ctx.quadraticCurveTo(reach*0.65,-9-pulse*2,reach,-4);ctx.stroke();
ctx.fillStyle='#c99a76';ctx.beginPath();ctx.arc(reach,4,2.4,0,6.283);ctx.arc(reach,-4,2.4,0,6.283);ctx.fill();
ctx.fillStyle='#2e4a3a';ctx.beginPath();ctx.ellipse(0,0,6,12,0,0,6.283);ctx.fill();
ctx.fillStyle='#c99a76';ctx.beginPath();ctx.arc(1.5,0,6,0,6.283);ctx.fill();
ctx.fillStyle='#2a1a10';ctx.beginPath();ctx.arc(1,0,6.3,Math.PI*.5,Math.PI*1.5);ctx.fill();
if(wife.act==='kiss'){
ctx.fillStyle='#b84438';ctx.beginPath();ctx.arc(7.2,0,1.6,0,6.283);ctx.fill();
}
ctx.restore();
return;
}
ctx.save();ctx.translate(p.x,p.y);
var OFT=outfitOf();
var pAng=(sw?sw.a:(taiAnim?taiAnim.a:(aff.talkT>0&&aff.sp<25?Math.atan2(wife.y-p.y,wife.x-p.x):aim())));
ctx.rotate(pAng);var rc=flash>0?-2:0;
var wmv=Math.min(1,(aff.sp||0)/55),wst=Math.sin(aff.wph||0)*6*wmv,wbt=Math.sin(performance.now()/620)*.02,wtk=aff.talkT>0?Math.sin(performance.now()/105)*.03:0;
ctx.scale(taiActive?1:1+wbt+Math.abs(Math.sin(aff.wph||0))*.035*wmv+wtk,taiActive?1:1-wbt);
ctx.fillStyle='#17110d';ctx.beginPath();ctx.ellipse(wst-1,5,4.6,2.6,0,0,6.283);ctx.fill();ctx.beginPath();ctx.ellipse(-wst-1,-5,4.6,2.6,0,0,6.283);ctx.fill();
ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(0,0,9,14,0,0,6.283);ctx.fill();
if(taiActive){var taiPulseTime=performance.now()/1000;ctx.fillStyle='rgba(255,220,120,.10)';ctx.beginPath();ctx.ellipse(0,0,18+Math.sin(taiPulseTime*9)*2,23+Math.sin(taiPulseTime*9)*2,0,0,6.283);ctx.fill();ctx.strokeStyle='rgba(255,225,145,.62)';ctx.lineWidth=1.5;ctx.setLineDash([4,3]);ctx.beginPath();ctx.ellipse(0,0,15,20,0,taiPulseTime*1.8,taiPulseTime*1.8+6.283);ctx.stroke();ctx.setLineDash([])}ctx.strokeStyle=(OFT?OFT.arm:'#2c4636');ctx.lineWidth=taiActive?5:4;ctx.lineCap='round';if(taiActive){ctx.beginPath();ctx.moveTo(2,7);ctx.lineTo(11,4);ctx.moveTo(2,-7);ctx.lineTo(11,-4);ctx.stroke();ctx.fillStyle='#c99a76';ctx.beginPath();ctx.arc(12,4,3.2,0,6.283);ctx.arc(12,-4,3.2,0,6.283);ctx.fill()}else{ctx.beginPath();ctx.moveTo(2,7);ctx.lineTo(15+rc,3);ctx.moveTo(2,-7);ctx.lineTo(9,-10);ctx.stroke()}
if(!taiActive){ctx.save();ctx.translate(10,-12);ctx.rotate(-.3);ctx.fillStyle='#d8c99a';ctx.fillRect(0,-5,10,12);ctx.strokeStyle='#7a6a3a';ctx.lineWidth=.8;ctx.strokeRect(0,-5,10,12);ctx.beginPath();ctx.moveTo(2,-1);ctx.lineTo(8,-1);ctx.moveTo(2,2);ctx.lineTo(7,4);ctx.stroke();ctx.restore()}
ctx.fillStyle=(OFT?OFT.body:'#2e4a3a');ctx.beginPath();ctx.ellipse(0,0,6,12,0,0,6.283);ctx.fill();if(OFT)OFT.deco();if(taiActive){ctx.strokeStyle='#08090b';ctx.lineWidth=3.2;ctx.beginPath();ctx.moveTo(-5,1);ctx.lineTo(5,1);ctx.stroke();ctx.fillStyle='#d8c99a';ctx.fillRect(-1.5,-1,3,4);ctx.strokeStyle='#4b3826';ctx.lineWidth=.7;ctx.strokeRect(-1.5,-1,3,4)}
if(!taiActive)drawWeapon(rc);
if(taiActive&&taiAnim){var ta=Math.max(0,1-taiAnim.t/(taiAnim.dur||.14)),ex=taiAnim.k==='kick'?30+Math.sin(ta*Math.PI/2)*25:taiAnim.k==='elbow'?17+Math.sin(ta*Math.PI/2)*15:taiAnim.k==='knee'?22+Math.sin(ta*Math.PI/2)*18:30+Math.sin(ta*Math.PI/2)*(taiAnim.k==='smash'?48:30),ey=taiAnim.k==='kick'?12:taiAnim.k==='elbow'?-9:taiAnim.k==='knee'?16:2;ctx.strokeStyle='#c99a76';ctx.lineWidth=taiAnim.k==='kick'||taiAnim.k==='knee'?6:7;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();if(taiAnim.k==='kick'||taiAnim.k==='knee'){ctx.moveTo(-2,8);ctx.lineTo(ex*.55,ey*.5);ctx.lineTo(ex,ey)}else if(taiAnim.k==='elbow'){ctx.moveTo(2,-7);ctx.lineTo(13,-13);ctx.lineTo(ex,ey)}else{ctx.moveTo(2,5);ctx.lineTo(ex,ey)}ctx.stroke();ctx.fillStyle='#c99a76';ctx.beginPath();ctx.arc(ex,ey,5.5,0,6.283);ctx.fill();if(taiAnim.k==='smash'){ctx.strokeStyle='rgba(235,245,255,'+(ta)*.8+')';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(18,-12);ctx.quadraticCurveTo(95,-27,205,-4);ctx.quadraticCurveTo(112,8,18,12);ctx.stroke();ctx.strokeStyle='rgba(255,225,155,'+(ta)*.9+')';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(24,0);ctx.lineTo(190,0);ctx.moveTo(45,-9);ctx.lineTo(160,-15);ctx.moveTo(45,9);ctx.lineTo(160,15);ctx.stroke()}}
if(taiActive&&taiAnim){var tjK=taiAnim.k,tjC=tjK==='kick'?'255,215,110':tjK==='elbow'?'255,160,70':tjK==='knee'?'255,120,90':'200,230,255',tjG=ctx.createLinearGradient(4,0,ex,ey);tjG.addColorStop(0,'rgba('+tjC+',0)');tjG.addColorStop(1,'rgba('+tjC+','+(.75*ta)+')');ctx.strokeStyle=tjG;ctx.lineWidth=tjK==='smash'?16:11;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(4,ey*.4);ctx.lineTo(ex,ey);ctx.stroke();var tjR=ctx.createRadialGradient(ex,ey,1,ex,ey,16+(tjK==='smash'?10:0));tjR.addColorStop(0,'rgba(255,255,255,'+(.9*ta)+')');tjR.addColorStop(.45,'rgba('+tjC+','+(.55*ta)+')');tjR.addColorStop(1,'rgba('+tjC+',0)');ctx.fillStyle=tjR;ctx.beginPath();ctx.arc(ex,ey,16+(tjK==='smash'?10:0),0,6.283);ctx.fill();ctx.strokeStyle='rgba(255,255,255,'+(.6*ta)+')';ctx.lineWidth=1.4;ctx.beginPath();for(var tjI=0;tjI<5;tjI++){var tjY=-12+tjI*6;ctx.moveTo(-4-tjI%2*6,tjY);ctx.lineTo(8+ta*8,tjY)}ctx.stroke()}
ctx.fillStyle='#c99a76';if(!taiActive){ctx.beginPath();ctx.arc(16+rc,3,2.6,0,6.283);ctx.fill();ctx.beginPath();ctx.arc(10,-9.5,2.4,0,6.283);ctx.fill()}ctx.beginPath();ctx.arc(1,0,6,0,6.283);ctx.fill();
ctx.fillStyle=(OFT?OFT.hair:'#2a1a10');ctx.beginPath();ctx.arc(1,0,6.3,Math.PI*.5,Math.PI*1.5);ctx.fill();if(OFT)OFT.head();
if(flash>0){ctx.fillStyle='rgba(255,230,150,.9)';ctx.beginPath();ctx.arc(30,3,6+flash*30,0,6.283);ctx.fill()}
ctx.restore();
}
function drawMap(){if(phase===2)return;
var sz=mapBig?Math.min(380,W-30,H-30):140,cs=sz/N,x0=mapBig?(W-sz)/2:W-sz-14,y0=mapBig?(H-sz)/2:14,k=sz/WS,x,y;
ctx.fillStyle='rgba(8,10,9,.82)';ctx.fillRect(x0-6,y0-6,sz+12,sz+12);
ctx.fillStyle='rgba(255,225,140,.2)';safe.forEach(function(c){ctx.fillRect(x0+c[0]*cs,y0+c[1]*cs,cs,cs)});
ctx.strokeStyle='#7d8a78';ctx.lineWidth=mapBig?2:1;ctx.beginPath();
for(x=0;x<N;x++)for(y=0;y<N;y++){if(E[x][y]){ctx.moveTo(x0+(x+1)*cs,y0+y*cs);ctx.lineTo(x0+(x+1)*cs,y0+(y+1)*cs)}if(S[x][y]){ctx.moveTo(x0+x*cs,y0+(y+1)*cs);ctx.lineTo(x0+(x+1)*cs,y0+(y+1)*cs)}}
ctx.moveTo(x0,y0);ctx.lineTo(x0,y0+sz);ctx.moveTo(x0,y0);ctx.lineTo(x0+sz,y0);ctx.stroke();
gens.forEach(function(g){ctx.fillStyle=g.fixed?'#4cff7a':'#ff4a4a';ctx.fillRect(x0+g.x*k-3,y0+g.y*k-3,6,6)});
ctx.fillStyle=got>=TOTAL?'#4cff7a':'#7a2a2a';ctx.fillRect(x0+exit.x*k-4,y0+exit.y*k-4,8,8);
ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x0+p.x*k,y0+p.y*k,3.5,0,6.283);ctx.fill();
ctx.strokeStyle='#fff';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x0+p.x*k,y0+p.y*k);ctx.lineTo(x0+p.x*k+Math.cos(aim())*9,y0+p.y*k+Math.sin(aim())*9);ctx.stroke();
}
function monGateR(o,r){if(!o||o.sc===undefined)return r;var exR=(o.t==='c'||o.t==='d'||o.t==='w'||o.t==='sb'||o.t==='zb'||o.t==='z')?31:27;return Math.max(r,exR*o.sc)}
function pushB(o,r){var hit=null,br=monGateR(o,r);for(var i=0;i<bars.length;i++){var b=bars[i];if(b.broken)continue;var cx=Math.max(b.x,Math.min(o.x,b.x+b.w)),cy=Math.max(b.y,Math.min(o.y,b.y+b.h)),d=Math.hypot(o.x-cx,o.y-cy);if(d===0){if(i===0)o.y=b.y-br;else if(i===1)o.x=b.x-br;else o.x=b.x+b.w+br;hit=b}else if(d<br){o.x=cx+(o.x-cx)/d*br;o.y=cy+(o.y-cy)/d*br;hit=b}}if(!bars[0].broken&&o.x>912&&o.x<1088&&o.y>bars[0].y-br&&o.y<860){o.y=bars[0].y-br;hit=bars[0]}if(!bars[1].broken&&o.y>912&&o.y<1088&&o.x>bars[1].x-br&&o.x<860){o.x=bars[1].x-br;hit=bars[1]}if(!bars[2].broken&&o.y>912&&o.y<1088&&o.x<bars[2].x+bars[2].w+br&&o.x>1140){o.x=bars[2].x+bars[2].w+br;hit=bars[2]}return hit}
function rebuild(){var nb=null,nd=110;bars.forEach(function(b){if(b.broken){var d=Math.hypot(p.x-b.cx,p.y-b.cy);if(d<nd){nd=d;nb=b}}});if(!nb)return;if(coins>=10){coins-=10;nb.hp=nb.mhp;nb.broken=false;say('Wall repaired.')}else say('Not enough coins.')}
$('rbb').addEventListener('click',rebuild);$('rb').addEventListener('pointerdown',function(e){e.stopPropagation()});
var wallTier=1;
function upgradeBaseDefenses(n){
var t=n>=20?3:n>=10?2:1;
if(t<=wallTier)return;
wallTier=t;
var newMhp=t===2?700:1400;
bars.forEach(function(b){
var ratio=b.broken?0:b.hp/b.mhp;
b.mhp=newMhp;
if(!b.broken)b.hp=Math.max(1,Math.round(newMhp*ratio));
});
if(t>=2&&guards.length===3){
guards=[
{x:975,y:832,fa:-1.57,cd:0,th:0,atkN:0},{x:1025,y:832,fa:-1.57,cd:.35,th:0,atkN:0},
{x:832,y:975,fa:3.14,cd:0,th:0,atkN:0},{x:832,y:1025,fa:3.14,cd:.35,th:0,atkN:0},
{x:1168,y:975,fa:0,cd:0,th:0,atkN:0},{x:1168,y:1025,fa:0,cd:.35,th:0,atkN:0}
];
say('Walls upgraded to Brick (2x HP) and Guards doubled!');
}
if(t>=3&&archers.length===3){
archers=[
{x:975,y:885,fa:-1.57,cd:.5,n:0},{x:1025,y:885,fa:-1.57,cd:.9,n:0},
{x:885,y:975,fa:3.14,cd:.8,n:0},{x:885,y:1025,fa:3.14,cd:1.2,n:0},
{x:1115,y:975,fa:0,cd:1,n:0},{x:1115,y:1025,fa:0,cd:1.4,n:0}
];
say('Walls upgraded to Steel (2x HP) and Archers doubled!');
}
}
function drawBar(b){
if(b.broken){ctx.strokeStyle='rgba(200,170,90,.55)';ctx.setLineDash([6,6]);ctx.lineWidth=2;ctx.strokeRect(b.x,b.y,b.w,b.h);ctx.setLineDash([]);return}
var f=b.hp/b.mhp,hor=b.w>b.h,n=6,i;
if(wallTier===1){
ctx.fillStyle='#6b4a2b';ctx.fillRect(b.x,b.y,b.w,b.h);ctx.fillStyle='#8a6238';
for(i=0;i<n;i++){if(hor)ctx.fillRect(b.x+i*b.w/n+2,b.y+2,b.w/n-4,b.h-4);else ctx.fillRect(b.x+2,b.y+i*b.h/n+2,b.w-4,b.h/n-4)}
ctx.strokeStyle='#2a1a0c';
}else if(wallTier===2){
ctx.fillStyle='#5a2822';ctx.fillRect(b.x,b.y,b.w,b.h);ctx.fillStyle='#964336';
for(i=0;i<n;i++){if(hor)ctx.fillRect(b.x+i*b.w/n+2,b.y+2,b.w/n-4,b.h-4);else ctx.fillRect(b.x+2,b.y+i*b.h/n+2,b.w-4,b.h/n-4)}
ctx.strokeStyle='#c8beb4';ctx.lineWidth=1;
if(hor){ctx.beginPath();ctx.moveTo(b.x,b.y+b.h/2);ctx.lineTo(b.x+b.w,b.y+b.h/2);ctx.stroke()}
else{ctx.beginPath();ctx.moveTo(b.x+b.w/2,b.y);ctx.lineTo(b.x+b.w/2,b.y+b.h);ctx.stroke()}
ctx.strokeStyle='#361512';
}else{
ctx.fillStyle='#4a545e';ctx.fillRect(b.x,b.y,b.w,b.h);ctx.fillStyle='#788490';
for(i=0;i<n;i++){if(hor)ctx.fillRect(b.x+i*b.w/n+2,b.y+2,b.w/n-4,b.h-4);else ctx.fillRect(b.x+2,b.y+i*b.h/n+2,b.w-4,b.h/n-4)}
ctx.fillStyle='#cfd8e0';
for(i=0;i<n;i++){if(hor){ctx.fillRect(b.x+i*b.w/n+4,b.y+3,2,2);ctx.fillRect(b.x+i*b.w/n+4,b.y+b.h-5,2,2)}else{ctx.fillRect(b.x+3,b.y+i*b.h/n+4,2,2);ctx.fillRect(b.x+b.w-5,b.y+i*b.h/n+4,2,2)}}
ctx.strokeStyle='#1d242b';
}
ctx.lineWidth=2;ctx.strokeRect(b.x,b.y,b.w,b.h);
if(f<.6){ctx.strokeStyle='#1a0e06';ctx.beginPath();ctx.moveTo(b.x+b.w*.3,b.y);ctx.lineTo(b.x+b.w*.4,b.y+b.h);ctx.moveTo(b.x+b.w*.7,b.y);ctx.lineTo(b.x+b.w*.6,b.y+b.h);ctx.stroke()}
ctx.fillStyle='#000';ctx.fillRect(b.cx-30,b.y-14,60,5);ctx.fillStyle=f>.5?'#6bd16b':f>.25?'#e0b84a':'#d33';ctx.fillRect(b.cx-30,b.y-14,60*f,5);
}
function spearSfx(){
if(!ac)return;var t=ac.currentTime;
if(!nbuf){nbuf=ac.createBuffer(1,ac.sampleRate*.8,ac.sampleRate);var dd=nbuf.getChannelData(0);for(var i=0;i<dd.length;i++)dd[i]=Math.random()*2-1}
if(!out){out=ac.createGain();out.gain.value=.5;var cp=ac.createDynamicsCompressor();out.connect(cp);cp.connect(mgn())}
var s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nbuf;f.type='bandpass';f.Q.value=1.2;f.frequency.setValueAtTime(500,t+.12);f.frequency.exponentialRampToValueAtTime(2200,t+.24);
g.gain.setValueAtTime(.0008,t+.1);g.gain.exponentialRampToValueAtTime(.12,t+.19);g.gain.exponentialRampToValueAtTime(.0008,t+.3);s.connect(f);f.connect(g);g.connect(out);s.start(t+.1,Math.random()*.4);s.stop(t+.32);
var o=ac.createOscillator(),g2=ac.createGain();o.frequency.setValueAtTime(95,t+.22);o.frequency.exponentialRampToValueAtTime(42,t+.34);
g2.gain.setValueAtTime(.0008,t+.21);g2.gain.exponentialRampToValueAtTime(.22,t+.225);g2.gain.exponentialRampToValueAtTime(.0008,t+.36);o.connect(g2);g2.connect(out);o.start(t+.21);o.stop(t+.38);
}
function drawGuard(g){
var e=g.th>0?.45-g.th:-1,ext=0,lean=0,k,t=performance.now()/1000,ultReady=((g.atkN||0)%3===2);
if(e>=0){if(e<.15){k=e/.15;ext=-16*k*k;lean=-3*k}else if(e<.22){k=(e-.15)/.07;ext=-16+68*k;lean=-3+9*k}else{k=(e-.22)/.23;ext=52*Math.pow(1-k,2);lean=6*(1-k)}}
var thr=e>=.15&&e<.3,i;
ctx.save();ctx.translate(g.x,g.y);ctx.rotate(g.fa);
// Ready aura when 3rd push ultimate is charged
if(ultReady){
var ug=ctx.createRadialGradient(14,0,2,14,0,28);ug.addColorStop(0,'rgba(255,210,70,'+(.28+.1*Math.sin(t*12))+')');ug.addColorStop(1,'rgba(255,140,20,0)');
ctx.fillStyle=ug;ctx.beginPath();ctx.arc(14,0,28,0,6.283);ctx.fill();
}
if(thr){ctx.strokeStyle=ultReady?'rgba(255,225,110,.65)':'rgba(255,255,255,.38)';ctx.lineWidth=ultReady?2.2:1.5;for(i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(10,4+i*3);ctx.lineTo(44+ext,4+i*2);ctx.stroke()}}
ctx.translate(lean,0);
// Ground shadow
ctx.fillStyle='rgba(0,0,0,.42)';ctx.beginPath();ctx.ellipse(0,0,8.5,12.5,0,0,6.283);ctx.fill();
// Flowing crimson war-cape
ctx.fillStyle='#8c1c1c';ctx.beginPath();ctx.moveTo(-2,-8.5);ctx.quadraticCurveTo(-15+Math.sin(t*5)*2,0,-2,8.5);ctx.closePath();ctx.fill();
ctx.strokeStyle='#d4a038';ctx.lineWidth=.9;ctx.stroke();
// Heavy Halberd / Spear Shaft with brass grip bands
ctx.strokeStyle='#6e4722';ctx.lineWidth=2.6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-10+ext*.5,4);ctx.lineTo(40+ext,4);ctx.stroke();
ctx.fillStyle='#d8a83a';ctx.fillRect(6+ext*.45,2.6,3,2.8);ctx.fillRect(22+ext*.5,2.6,3,2.8);
// Crimson horsehair tassel below spearhead
ctx.fillStyle='#c41e24';ctx.beginPath();ctx.moveTo(39+ext,4);ctx.lineTo(33+ext,1.2);ctx.lineTo(35+ext,4);ctx.lineTo(33+ext,6.8);ctx.closePath();ctx.fill();
// Ornate Broad Steel Spearhead with golden fuller & charged glow
if(ultReady){
var sg=ctx.createRadialGradient(48+ext,4,1,48+ext,4,16);sg.addColorStop(0,'rgba(255,235,120,'+(.75+.25*Math.sin(t*16))+')');sg.addColorStop(1,'rgba(255,150,20,0)');
ctx.fillStyle=sg;ctx.beginPath();ctx.arc(48+ext,4,16,0,6.283);ctx.fill();
}
ctx.fillStyle=ultReady?'#ffe680':'#dce4ec';ctx.beginPath();ctx.moveTo(39+ext,1.5);ctx.lineTo(44+ext,0.4);ctx.lineTo(56+ext,4);ctx.lineTo(44+ext,7.6);ctx.lineTo(39+ext,6.5);ctx.closePath();ctx.fill();
ctx.strokeStyle='#7a8896';ctx.lineWidth=.9;ctx.stroke();
ctx.fillStyle=ultReady?'#ff8c1a':'#b8861f';ctx.beginPath();ctx.moveTo(41+ext,3.2);ctx.lineTo(51+ext,4);ctx.lineTo(41+ext,4.8);ctx.closePath();ctx.fill();
// Armored Gauntlets & Arms
ctx.strokeStyle='#5c6670';ctx.lineWidth=3.6;ctx.beginPath();ctx.moveTo(2,6);ctx.lineTo(12+ext*.45,4);ctx.moveTo(2,-6);ctx.lineTo(7+ext*.3,3);ctx.stroke();
ctx.fillStyle='#c99a76';ctx.beginPath();ctx.arc(12+ext*.45,4,2.1,0,6.283);ctx.arc(7+ext*.3,3,2,0,6.283);ctx.fill();
// Steel Cuirass & Gold-Trimmed Pauldrons
ctx.fillStyle='#4a545e';ctx.beginPath();ctx.ellipse(0,0,5.8+(thr?1.4:0),10.2,0,0,6.283);ctx.fill();
ctx.strokeStyle='#d8a83a';ctx.lineWidth=1.2;ctx.stroke();
ctx.fillStyle='#6c7884';ctx.beginPath();ctx.ellipse(0.5,-8.8,3.6,2.8,0,0,6.283);ctx.ellipse(0.5,8.8,3.6,2.8,0,0,6.283);ctx.fill();
ctx.strokeStyle='#d8a83a';ctx.lineWidth=.9;ctx.stroke();
// Head & Crested Spartan/Sentinel Helmet
ctx.fillStyle='#c99a76';ctx.beginPath();ctx.arc(1,0,5.2,0,6.283);ctx.fill();
ctx.fillStyle='#5c6670';ctx.beginPath();ctx.arc(1,0,5.7,Math.PI*.48,Math.PI*1.52);ctx.fill();
ctx.strokeStyle='#d8a83a';ctx.lineWidth=1.1;ctx.stroke();
// Helmet crest & noseguard
ctx.fillStyle='#c41e24';ctx.fillRect(-5.5,-1.1,6.5,2.2);
ctx.fillStyle='#5c6670';ctx.fillRect(4.5,-0.8,2.2,1.6);
if(thr){ctx.fillStyle='#ffd24a';ctx.beginPath();ctx.arc(5.5,-2,1.1,0,6.283);ctx.arc(5.5,2,1.1,0,6.283);ctx.fill()}
// Normal thrust burst
if(g.sp>0){var s=1-g.sp/.25,x0=54+ext,a;ctx.strokeStyle='rgba(255,240,200,'+(1-s)+')';ctx.lineWidth=2;
for(i=0;i<8;i++){a=i*.785+.2;ctx.beginPath();ctx.moveTo(x0+Math.cos(a)*(6+s*6),Math.sin(a)*(6+s*6));ctx.lineTo(x0+Math.cos(a)*(12+s*20),Math.sin(a)*(12+s*20));ctx.stroke()}
ctx.beginPath();ctx.arc(x0+10,0,10+s*34,-1,1);ctx.stroke();ctx.fillStyle='rgba(255,255,255,'+(.7*(1-s))+')';ctx.beginPath();ctx.arc(x0,0,8*(1-s)+2,0,6.283);ctx.fill()}
// IMPROVED PUSH ULTIMATE ART SKILL (Every 3rd Push Attack): Golden Dragon-Tiger Shockwave & Sonic Thrust Rings
if(g.fsl>0){
var fs=1-g.fsl/.45,al=Math.pow(1-fs,.75),xTip=46+ext;
// Expanding golden-orange shockwave cone gradient
var cg=ctx.createRadialGradient(18,0,6,28,0,115+fs*65);
cg.addColorStop(0,'rgba(255,250,200,'+(.55*al)+')');
cg.addColorStop(.55,'rgba(255,175,40,'+(.36*al)+')');
cg.addColorStop(1,'rgba(255,90,10,0)');
ctx.fillStyle=cg;ctx.beginPath();ctx.moveTo(14,0);ctx.arc(14,0,115+fs*65,-1.18,1.18);ctx.closePath();ctx.fill();
// Triple layered crescent shockwaves
ctx.lineCap='round';
ctx.strokeStyle='rgba(255,245,190,'+al+')';ctx.lineWidth=5.5*(1-fs)+1.5;
ctx.beginPath();ctx.arc(22,0,46+fs*78,-1.15,1.15);ctx.stroke();
ctx.strokeStyle='rgba(255,165,35,'+(.9*al)+')';ctx.lineWidth=8*(1-fs)+2;
ctx.beginPath();ctx.arc(16,0,34+fs*62,-1.22,1.22);ctx.stroke();
ctx.strokeStyle='rgba(255,95,20,'+(.75*al)+')';ctx.lineWidth=4*(1-fs)+1;
ctx.beginPath();ctx.arc(10,0,22+fs*46,-1.28,1.28);ctx.stroke();
// Piercing central golden lance beam & sonic Mach rings
var lg2=ctx.createLinearGradient(xTip,0,xTip+115+fs*45,0);
lg2.addColorStop(0,'rgba(255,255,230,'+al+')');lg2.addColorStop(.6,'rgba(255,195,55,'+(.8*al)+')');lg2.addColorStop(1,'rgba(255,110,20,0)');
ctx.fillStyle=lg2;ctx.beginPath();ctx.moveTo(xTip,-7*(1-fs*.5));ctx.lineTo(xTip+115+fs*45,0);ctx.lineTo(xTip,7*(1-fs*.5));ctx.closePath();ctx.fill();
for(i=0;i<3;i++){
var rx=xTip+16+i*24+fs*36,ry=12+i*5+fs*8;
ctx.strokeStyle='rgba(255,230,130,'+((.85-i*.2)*al)+')';ctx.lineWidth=2.2;
ctx.beginPath();ctx.ellipse(rx,0,4.5,ry,0,0,6.283);ctx.stroke();
}
// Radiating golden wind streaks
for(i=-3;i<=3;i++){
var wa2=i*.34,r0=28+fs*18,r1=68+fs*85;
ctx.strokeStyle=i%2?'rgba(255,245,195,'+(.85*al)+')':'rgba(255,175,45,'+(.85*al)+')';
ctx.lineWidth=i===0?3:1.8;
ctx.beginPath();ctx.moveTo(16+Math.cos(wa2)*r0,Math.sin(wa2)*r0);ctx.lineTo(16+Math.cos(wa2)*r1,Math.sin(wa2)*r1);ctx.stroke();
}
}
ctx.restore();ctx.fillStyle=ultReady?'#ffe070':'#ffd9a0';ctx.font='9px Georgia';ctx.textAlign='center';
}
function ini(){if(!ac)return;if(!nbuf){nbuf=ac.createBuffer(1,ac.sampleRate*.8,ac.sampleRate);var dd=nbuf.getChannelData(0);for(var i=0;i<dd.length;i++)dd[i]=Math.random()*2-1}if(!out){out=ac.createGain();out.gain.value=.5;var cp=ac.createDynamicsCompressor();out.connect(cp);cp.connect(mgn())}}
function zap(k){if(!ac)return;ini();var q=[null,{t:'triangle',f0:1200,f1:260,d:.5,v:.12},{t:'sawtooth',f0:300,f1:900,d:.3,v:.07},{t:'sawtooth',f0:2200,f1:500,d:.13,v:.05},{t:'triangle',f0:260,f1:120,d:.09,v:.1},{t:'sawtooth',f0:95,f1:36,d:.9,v:.1},{t:'sawtooth',f0:180,f1:40,d:.4,v:.12}][k],t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type=q.t;o.frequency.setValueAtTime(q.f0,t);o.frequency.exponentialRampToValueAtTime(q.f1,t+q.d);g.gain.setValueAtTime(q.v,t);g.gain.exponentialRampToValueAtTime(.0008,t+q.d);o.connect(g);g.connect(out);o.start(t);o.stop(t+q.d+.02)}
function hypno(a){
var len=Math.min(720,rayLen(p.x,p.y,a,720)),c=Math.cos(a),s=Math.sin(a);hb2={x:p.x,y:p.y,a:a,len:len,t:.55};zap(1);
mons.forEach(function(o){var dx=o.x-p.x,dy=o.y-p.y,al=dx*c+dy*s,pr=Math.abs(-dx*s+dy*c);if(al>-10&&al<len+20&&pr<48+7*o.sc){o.hyp=o.t==='boss'?5:14;fx.push({x:o.x,y:o.y,t:.4,c:'211,107,255'})}});
}
function hypLogic(o,dt){
var tg=null,bd=520;mons.forEach(function(q){if(q!==o&&!(q.hyp>0)){var d=Math.hypot(q.x-o.x,q.y-o.y);if(d<bd){bd=d;tg=q}}});
if(!tg||o.stat)return;
var vx=tg.x-o.x,vy=tg.y-o.y,vl=Math.hypot(vx,vy)||1;o.fa=Math.atan2(vy,vx);
if(vl>7*o.sc+7*tg.sc){moveSafe(o,vx/vl*o.sp*1.3*dt,vy/vl*o.sp*1.3*dt,Math.min(16,7*o.sc),true);o.ph+=dt*8}
else if(o.cdm<=0){tg.hp-=(o.dmg*1.6)*(tg.df||1);tg.hurt=.12;o.cdm=.6;fx.push({x:tg.x,y:tg.y,t:.3,c:'255,90,90'})}
}
function bowShot(a){bowN++;zap(4);addBul(p.x,p.y,a+rnd(-.07,.07),WP[5].dmg,-1,'a');if(bowN%15===0)leafBeam(a)}
function leafBeam(a){
var len=Math.min(650,rayLen(p.x,p.y,a,650)),c=Math.cos(a),s=Math.sin(a),j;lb={x:p.x,y:p.y,a:a,len:len,t:.6};zap(2);dsh=Math.max(dsh,.15);
for(j=mons.length-1;j>=0;j--){var o=mons[j],dx=o.x-p.x,dy=o.y-p.y,al=dx*c+dy*s,pr=Math.abs(-dx*s+dy*c);
if(al>0&&al<len+20&&pr<32+7*o.sc){o.hp-=(120)*(goldenAppleT>0?10:1)*(o.df||1);o.hurt=.15;shove(o,c,s,100,.7);fx.push({x:o.x,y:o.y,t:.4,c:'93,255,122'});if(o.hp<=(o.dth||0))killMon(j,-1)}}
}
function playerDamage(d){if(goldenShieldT>0&&goldenShield>0){var a=Math.min(goldenShield,d);goldenShield-=a;d-=a;if(d<=0)return}hpv-=d}
function slash(){if(state!=='play'||phase!==2||sw||cd3>0)return;if(taiActive){taiStrike();return}if(!kat)return;slN++;var big=(goldKat||katUp)&&slN%5===0,spd=blood?3:1,dur=(big?.62:.28)/spd;sw={t:0,a:aim(),dir:big?1:slashDir,hit:false,big:big,gold:goldKat,dur:dur,ht:dur*(big?.62:.28)};if(!big)slashDir=-slashDir;cd3=Math.max((goldKat?.25:katUp?.3:.36)/spd,big?dur*.4:0);zap(big?6:3)}
function taiStrike(){if(!taiOwned||!taiActive||taiAnim||cd3>0)return;taiHits++;var n=taiHits%5,k=n===0?'smash':n===1?'kick':n===2?'elbow':n===3?'knee':'punch',a=aim(),R=k==='smash'?270:95,D=1600*(goldenAppleT>0?10:1);taiAnim={t:0,k:k,a:a,dur:blood?.14/3:.2};cd3=(blood?.11:.33);zap(k==='smash'?6:3);vfxTai(k,a,R);if(k==='smash'){dsh=Math.max(dsh,.35);for(var taiWindIndex=0;taiWindIndex<9;taiWindIndex++){var taiWindAngle=a+(taiWindIndex-4)*.075,taiWindRadius=R*(.48+taiWindIndex%3*.13);fx.push({x:p.x+Math.cos(taiWindAngle)*taiWindRadius,y:p.y+Math.sin(taiWindAngle)*taiWindRadius,t:.28,c:taiWindIndex%2?'185,225,255':'255,235,180'})}}for(var j=mons.length-1;j>=0;j--){var o=mons[j],dx=o.x-p.x,dy=o.y-p.y,d=Math.hypot(dx,dy);if(d<R+6*o.sc&&d>0&&adiff(Math.atan2(dy,dx),a)<(k==='smash'?.6:.95)){o.hp-=D*(o.df||1);o.hurt=.2;if(k==='smash')o.stun=Math.max(o.stun||0,1.5);shove(o,k==='smash'?Math.cos(a):dx/d,k==='smash'?Math.sin(a):dy/d,k==='smash'?260:75,k==='smash'?1.5:.45);fx.push({x:o.x,y:o.y,t:.35,c:k==='smash'?'190,225,255':'255,210,100'});if(o.hp<=(o.dth||0))killMon(j,-1)}}}
function slashHit(){
var a=sw.a,R=goldKat?190:katUp?165:140,D=goldKat?320:katUp?200:150;sl.push({x:p.x+Math.cos(a)*30,y:p.y+Math.sin(a)*30,a:a,t:.42,h:[],up:katUp,gold:goldKat});
if(sw.big){var isG=!!sw.gold;gs.push({x:p.x+Math.cos(a)*40,y:p.y+Math.sin(a)*40,a:a,t:.85,h:[],gold:isG,dmg:isG?1800:520});dsh=Math.max(dsh,.55);slowT=.18;ex.push({x:p.x,y:p.y,t:.6,r:210,c:isG?'255,205,70':'255,40,40'});addDecal(p.x,p.y,34,'#1a0a0c');zap(6);say(isG?'GOLDEN FINAL SLASH!':'GETSUGA TENSHOU!');D*=isG?2.6:1.8;R+=40;
for(var q=0;q<26&&gore.length<860;q++){var aa=a+rnd(-1.2,1.2),vv=rnd(120,420);gore.push({x:p.x,y:p.y,vx:Math.cos(aa)*vv,vy:Math.sin(aa)*vv,t:rnd(.4,.9),mt:.9,r:rnd(1.8,3.6),c:isG?(q%2?'#ffd24a':'#fff2a8'):(q%2?'#ff3030':'#2a0508'),k:'e'})}}
for(var j=mons.length-1;j>=0;j--){var o=mons[j],dx=o.x-p.x,dy=o.y-p.y,d=Math.hypot(dx,dy);
if(d<R+6*o.sc&&d>0&&adiff(Math.atan2(dy,dx),a)<1.5){o.hp-=D*(goldenAppleT>0?10:1)*(o.df||1);o.hurt=.12;if(sw.gold)o.gburn=3;shove(o,dx/d,dy/d,sw.big?95:65,.35);fx.push({x:o.x,y:o.y,t:.3,c:sw.gold?'255,215,90':'255,255,255'});if(o.hp<=(o.dth||0))killMon(j,-1)}}
}
function drawBladeQ(ax,ay,cx,cy,bx,by,w0,body,edge,spine,ham){
var n=16,i,E=[],Sp=[],H=[];
for(i=0;i<=n;i++){var t=i/n,u=1-t,x=u*u*ax+2*u*t*cx+t*t*bx,y=u*u*ay+2*u*t*cy+t*t*by,dx=2*u*(cx-ax)+2*t*(bx-cx),dy=2*u*(cy-ay)+2*t*(by-cy),dl=Math.hypot(dx,dy)||1,nx=-dy/dl,ny=dx/dl,w=t<.84?w0*(1-.3*t):w0*.748*(1-(t-.84)/.16),h=w/2;
E.push([x-nx*h,y-ny*h]);Sp.push([x+nx*h,y+ny*h]);H.push([x-nx*h*.35,y-ny*h*.35])}
ctx.fillStyle=body;ctx.beginPath();ctx.moveTo(E[0][0],E[0][1]);for(i=1;i<=n;i++)ctx.lineTo(E[i][0],E[i][1]);for(i=n;i>=0;i--)ctx.lineTo(Sp[i][0],Sp[i][1]);ctx.closePath();ctx.fill();
ctx.lineCap='butt';ctx.lineJoin='miter';
ctx.strokeStyle=spine;ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(Sp[0][0],Sp[0][1]);for(i=1;i<n;i++)ctx.lineTo(Sp[i][0],Sp[i][1]);ctx.stroke();
ctx.strokeStyle=edge;ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(E[0][0],E[0][1]);for(i=1;i<=n;i++)ctx.lineTo(E[i][0],E[i][1]);ctx.stroke();
ctx.strokeStyle=ham;ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(H[2][0],H[2][1]);for(i=3;i<=n-2;i++)ctx.lineTo(H[i][0],H[i][1]);ctx.stroke();
ctx.lineCap='round'}
function drawKatana(){
var prog=sw?Math.min(1,sw.t/sw.dur):0,ang=-.5,k,up=katUp,gk=goldKat,big=sw&&sw.big,cf=.55,t=performance.now()/1000,e=function(q){return 1-Math.pow(1-Math.max(0,Math.min(1,q)),2)};
var A=function(pr){if(big){if(pr<cf){var cq=pr/cf;return -.5-1.4*Math.pow(cq,.6)+Math.sin(sw.t*70)*.03*cq}return -1.9+3.4*e((pr-cf)/(1-cf)*1.5)}return sw.dir*(-1.6+3.2*e(pr))};
if(sw)ang=A(prog);
if(blood){ctx.fillStyle='rgba(255,40,40,.13)';ctx.beginPath();ctx.arc(0,0,22,0,6.283);ctx.fill()}
if(gk){
var ga=ctx.createRadialGradient(0,0,4,0,0,28);ga.addColorStop(0,'rgba(255,230,110,'+(.22+.07*Math.sin(t*8))+')');ga.addColorStop(1,'rgba(255,190,40,0)');ctx.fillStyle=ga;ctx.beginPath();ctx.arc(0,0,28,0,6.283);ctx.fill();
ctx.strokeStyle='rgba(255,215,85,'+(.3+.15*Math.sin(t*10))+')';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(0,0,21,t*2.5,t*2.5+2.1);ctx.stroke();
for(k=0;k<3;k++){var ma=t*3.2+k*2.094;ctx.fillStyle='rgba(255,245,175,.85)';ctx.beginPath();ctx.arc(Math.cos(ma)*20,Math.sin(ma)*20,1.6,0,6.283);ctx.fill()}
}
if(big&&prog<cf){var q2=prog/cf;ctx.lineCap='round';for(k=0;k<3;k++){ctx.strokeStyle='rgba('+(gk?'255,205,70':'255,40,40')+','+(.25+.5*q2)+')';ctx.lineWidth=2.4;ctx.beginPath();ctx.arc(0,0,14+k*9+(1-q2)*28,t*(k+2),t*(k+2)+2.2);ctx.stroke()}}
if(sw&&(!big||prog>=cf)){var col=gk?'255,215,85':up?'255,70,70':'225,245,255',R=big?108:(gk?76:66);ctx.lineCap='round';ctx.fillStyle='rgba('+(gk?'255,205,70':up?'255,60,60':'200,230,255')+',.16)';ctx.beginPath();ctx.moveTo(12,3);var sa=big?-1.9:sw.dir*-1.6;ctx.arc(12,3,big?195:(gk?170:up?150:125),Math.min(ang,sa),Math.max(ang,sa));ctx.closePath();ctx.fill();
for(k=0;k<8;k++){var a0=A(Math.max(0,prog-.05*(k+1)));ctx.strokeStyle='rgba('+col+','+(.7-k*.075)+')';ctx.lineWidth=(big?19:gk?13:11)-k*1.5;ctx.beginPath();ctx.arc(12,3,R,Math.min(a0,ang),Math.max(a0,ang));ctx.stroke()}}
ctx.save();ctx.translate(12,3);ctx.rotate(ang);
ctx.fillStyle=gk?'#5a3b0c':'#2a1a1a';ctx.fillRect(-10,-1.6,11,3.2);ctx.strokeStyle='rgba(0,0,0,.45)';ctx.lineWidth=.7;for(k=-9;k<=-1;k+=2){ctx.beginPath();ctx.moveTo(k,-1.6);ctx.lineTo(k+1.2,1.6);ctx.stroke()}ctx.fillStyle=gk?'#ffd24a':up?'#ff5a5a':'#c9a24a';ctx.beginPath();ctx.arc(-10,0,2,0,6.283);ctx.fill();
if(gk){ctx.fillStyle='#ffd24a';for(k=-8;k<=-2;k+=3)ctx.fillRect(k,-1.6,1.4,3.2);ctx.fillStyle='#ffe680';ctx.beginPath();ctx.ellipse(2,0,2.2,5.2,0,0,6.283);ctx.fill();ctx.strokeStyle='#9a6410';ctx.lineWidth=1;ctx.stroke()}
else{ctx.fillStyle=up?'#3a1c24':'#b8923a';ctx.beginPath();ctx.ellipse(2,0,1.9,5.4,0,0,6.283);ctx.fill();ctx.strokeStyle=up?'#ff5a5a':'#6b4a14';ctx.lineWidth=.9;ctx.stroke();ctx.fillStyle=up?'#ff5a5a':'#f3dc8a';ctx.beginPath();ctx.arc(2,-3.4,.8,0,6.283);ctx.arc(2,3.4,.8,0,6.283);ctx.fill()}
var bLen=gk?68:62;
if(gk||up||big){ctx.strokeStyle='rgba('+(gk?'255,205,60':'255,40,40')+','+(big?.5:gk?.4:.32)+')';ctx.lineWidth=big?6.5:gk?5:4;ctx.beginPath();ctx.moveTo(2,0);ctx.quadraticCurveTo(bLen*.5,-4.5,bLen,-2);ctx.stroke()}
drawBladeQ(2,0,bLen*.5,-4.5,bLen,-2,gk?3.7:3.1,gk?'#ffd24a':up?'#241217':'#e3ebf2',gk?'#fffbe0':up?'#ff5a5a':'#ffffff',gk?'#b8861f':up?'#0b0507':'#7f8b96',gk?'rgba(255,255,235,.75)':up?'rgba(255,110,110,.6)':'rgba(255,255,255,.55)');
ctx.fillStyle=gk?'#fff0a0':up?'#c9a24a':'#d9b45a';ctx.fillRect(3.2,-1.7,2.4,3.4);
ctx.restore();
}
function drawWeapon(rc){
var x=15+rc,w=phase===2?wcur:0;
if(phase===2&&kat){drawKatana();return}
if(w===5){ctx.strokeStyle='#8a5a2a';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(x+2,3,13,-1.25,1.25);ctx.stroke();
ctx.strokeStyle='#5dff7a';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x+2+Math.cos(-1.25)*13,3+Math.sin(-1.25)*13);ctx.lineTo(x-(cd2>0?0:4),3);ctx.lineTo(x+2+Math.cos(1.25)*13,3+Math.sin(1.25)*13);ctx.stroke();
if(cd2<=0){ctx.strokeStyle='#c8b07a';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(x-4,3);ctx.lineTo(x+14,3);ctx.stroke()}
ctx.fillStyle='#5dff7a';ctx.beginPath();ctx.ellipse(x+14,3,2.5,1.2,0,0,6.283);ctx.fill()}
else if(w===4){ctx.fillStyle='#3a1a4a';ctx.fillRect(x,1,14,5);ctx.fillStyle='#d36bff';ctx.beginPath();ctx.arc(x+16,3.5,4,0,6.283);ctx.fill();ctx.fillStyle='rgba(211,107,255,.3)';ctx.beginPath();ctx.arc(x+16,3.5,8,0,6.283);ctx.fill()}
else{var L=[11,18,22,16][w];ctx.fillStyle='#1a1a1a';ctx.fillRect(x,1.5,L,w===3?5:4);ctx.fillRect(x,5,4,4);if(w===3){ctx.fillStyle='#444';ctx.fillRect(x+L-6,1,2,6);ctx.fillRect(x+L-2,1,2,6)}}
}
var MT={s:{hp:80,sp:46,dmg:8,sc:.8,coin:6},sb:{hp:1300,sp:50,dmg:20,sc:2.4,coin:120,kn:.3,rg:8,boss:1,bw:2},z:{hp:400,sp:34,dmg:16,sc:1.1,coin:14},zb:{hp:3000,sp:42,dmg:40,sc:2.5,coin:150,kn:.25,pl:1,boss:1},d:{hp:90,sp:105,dmg:9,sc:.9,coin:8},c:{hp:4000,sp:30,dmg:55,sc:3.2,coin:250,kn:.2,bw:6,boss:1},k:{hp:120,sp:42,dmg:12,sc:1,coin:8},kn:{hp:480,sp:38,dmg:24,sc:1.4,coin:20},kg:{hp:9000,sp:30,dmg:40,sc:3.3,coin:500,kn:.05,stat:1,boss:1},kf:{hp:2000,sp:95,dmg:50,sc:2.2,coin:200,kn:.4,boss:1},m:{hp:500,sp:40,dmg:22,sc:1.1,coin:16,udm:2},ph:{hp:9000,sp:30,dmg:50,sc:3.2,coin:700,kn:.05,stat:1,boss:1},pc:{hp:4000,sp:105,dmg:70,sc:2.4,coin:400,kn:.4,boss:1,udm:2},w:{hp:700,sp:115,dmg:30,sc:1.15,coin:22,udm:3},ak:{hp:12000,sp:30,dmg:80,sc:3.6,coin:1500,kn:.03,stat:1,boss:1},abk:{hp:1100,sp:42,dmg:45,sc:1.5,coin:40,udm:1.5},af:{hp:6000,sp:125,dmg:120,sc:2.8,coin:1000,kn:.3,boss:1}};
var LANES=[{x:1000,y:350,lane:0},{x:350,y:1000,lane:1},{x:1650,y:1000,lane:2}];
var NM={s:'Spiders',sb:'Spider Boss',z:'Shield Zombies',zb:'Buffed Zombie Boss',d:'Zombie Dogs',c:'Cerberus',k:'Skeletons',kn:'Skeleton Knights',kg:'Skeleton King',m:'Mummies',ph:'Pharaoh',w:'Werewolves',ak:'Purple Abyss Knight'};
var TT=['The Monsters’ Entrance','Webs in the Dark','Eight Legs, Eight Hungers','The Nest Awakens','The Rot Walks In','Shields of the Dead','Muscle and Mourning','No Rest, No Mercy','The Brute’s Last Stand','Hell Unleashed','Bones Begin to Rattle','A March of Bones','Knights of the Grave','Steel and Marrow','The Skeleton King','Wrapped in Sand','The Curse of the Tomb','Dust and Bandages','The Sealed Gate Opens','The Pharaoh’s Wrath','Everything Awakens','The Great Horde','Nothing Stays Buried','All Hell Breaks Loose','The Last Gathering','The Full Moon Rises','Howls in the Dark','Fangs and Fury','The Alpha Hunts','The Purple Abyss','Beyond the Abyss','Corridors of Dread','Relentless Horde','Blood Moon Overdrive','Citadel Under Siege','Shadow Legion','Nightmare Gauntlet','Apex Predators','Final Reckoning','The Last Stand'];
function waveSpec(n){
var P=[],st=[],en=[],rb=0;
if(n<=10)P.push(['s',n<5?10:5]);
if(n>=5&&n<=10)P.push(['z',n===5?3:5]);
if(n===10)P.push(['d',4]);
if(n>=10&&n<=15)P.push(['k',n===10?3:8]);
if(n>=13&&n<=15)P.push(['kn',4]);
if(n>=16&&n<=20)P.push(['m',10]);
if(n>=21&&n<=25)P.push(['s',3],['z',3],['d',2],['k',3],['kn',2],['m',4]);
if(n>=26&&n<=30)P.push(['w',10]);
if(n>=31){
var pool=[['s',3],['z',4],['d',3],['k',3],['kn',5],['m',5],['w',6],['abk',5]];
pool.sort(function(){return Math.random()-.5});
P=pool.slice(0,5);
var bpool=['sb','zb','c','kg','ph','ak'];
for(var bi=0;bi<3;bi++)st.push(bpool[ri(bpool.length)]);
if(st.indexOf('ak')<0)st[ri(3)]='ak';
return{P:P,st:st,en:en,rb:0,q:Math.min(85,45+(n-30)*4),allCorridors:true};
}
if(n>=5&&n<=9)st.push('zb');
if(n===10)st.push('c');
if(n===15)st.push('kg');
if(n===20)st.push('ph');
if(n===30)st.push('ak');
if(n>=16&&n<=25)rb=n===20?1:2;
if(n>=26&&n<=29)rb=1;
if(n<=5)en.push('sb');
return{P:P,st:st,en:en,rb:rb,q:Math.min(60,10+n*3)};
}
function pickType(P){var t=0,i;for(i=0;i<P.length;i++)t+=P[i][1];var r=Math.random()*t;for(i=0;i<P.length;i++){r-=P[i][1];if(r<=0)return P[i][0]}return P[0][0]}
function startWave(){
wv.n++;wv.active=true;upgradeBaseDefenses(wv.n);var sp=waveSpec(wv.n),lanes=[0,1,2].sort(function(){return Math.random()-.5}),li=0;wv.sp=sp;wv.q=sp.q;wv.t=0;wv.en=sp.en.slice();
function spawnB(b){var l=lanes[li++%3];spawnMon(b,(b==='kg'||b==='ph'||b==='ak')?LANES[l]:ENDS[l])}
sp.st.forEach(function(b){if(sp.allCorridors||b==='kg'||b==='ph'||b==='ak')spawnB(b);else spawnMon(b,null)});
var bp=['sb','zb','c','kg'];if(wv.n>=21)bp.push('ph');bp=bp.filter(function(b){return sp.st.indexOf(b)<0});
for(var i=0;i<sp.rb;i++)spawnB(bp[ri(bp.length)]);
announce(wv.n);
}
function announce(n){
var sp=wv.sp,a=sp.P.map(function(x){return NM[x[0]]}),b=sp.st.map(function(x){return NM[x]}),c=sp.en.map(function(x){return NM[x]});
$('wbt').textContent='WAVE '+n+': '+TT[n-1].toUpperCase();
$('wbs').textContent='Incoming: '+a.join(', ')+(b.length?'  |  Boss: '+b.join(', '):'')+(c.length?'  |  Boss at the end: '+c.join(', '):'')+(sp.rb?'  |  '+sp.rb+' random boss'+(sp.rb>1?'es':'')+' (different lanes)':'');
var w=$('wb');w.style.opacity=1;clearTimeout(announce.t);announce.t=setTimeout(function(){w.style.opacity=0},4800);zap(5);
}
function moveSafe(o,dx,dy,r,bar){var l=Math.hypot(dx,dy),n=Math.max(1,Math.ceil(l/4));for(var i=0;i<n;i++){o.x+=dx/n;o.y+=dy/n;push(o,r);if(bar)pushB(o,r)}}
var _nbs=false;
function shove(o,ux,uy,dist,stun){var kk=o.kn||1;moveSafe(o,ux*dist*kk,uy*dist*kk,Math.min(16,7*o.sc),true);o.stun=Math.max(o.stun||0,stun*kk)}
function killMon(j,own){
var o=mons[j],i;coins+=o.coin;combo++;comboT=3;pops.push({x:o.x,y:o.y-14,t:1,txt:'+'+o.coin,c:'255,225,110',s:1});
if(combo>=5&&combo%5===0)pops.push({x:p.x,y:p.y-46,t:1.3,txt:'COMBO x'+combo,c:'255,120,80',s:1.7});
if(o.t==='kg'){fx.push({x:o.x,y:o.y,t:.6,c:'80,255,200'});spawnMon('kf',{x:o.x,y:o.y});say('The Skeleton King shatters... and rises as a knight!');zap(5)}else if(o.t==='ph'){spawnMon('pc',{x:o.x,y:o.y});say('The Pharaoh falls... and rises as a charging mummy!');zap(5)}else if(o.t==='ak'){spawnMon('af',{x:o.x,y:o.y});say('The Abyss Knight awakens in his 2nd form!');zap(5)}else addKill(own);
deathFx(o);slowT=Math.max(slowT,o.boss?.35:.04);ding();
for(i=0;i<Math.min(9,3+Math.round(o.coin/6))&&gore.length<880;i++){var a=rnd(0,6.283),v=rnd(80,260);gore.push({x:o.x,y:o.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:rnd(.8,1.2),mt:1.2,r:rnd(2,3.4),c:'#ffd24a',k:'m'})}
mons.splice(j,1);
}
function inRoom(x,y){return x>=828&&x<=1172&&y>=1192&&y<=1472}
function lost(o){var x=o.x,y=o.y;if(!inRoom(x,y)&&((x>=792&&x<=1208&&y>=792&&y<=1208)||(x>=912&&x<=1088&&y>=-108&&y<=808)||(x>=-108&&x<=808&&y>=912&&y<=1088)||(x>=1192&&x<=2108&&y>=912&&y<=1088)))return;var b=ENDS[0],bd=1e9;ENDS.forEach(function(e){var d=Math.hypot(e.x-x,e.y-y);if(d<bd){bd=d;b=e}});o.x=b.x;o.y=b.y}
function drawMon(o){
var t=o.t,lg=o.atk>0?Math.sin(o.atk/.3*Math.PI)*9*o.sc:0,x=o.x+(o.hurt>0?rnd(-2,2):0)+Math.cos(o.fa)*lg,y=o.y+Math.sin(o.fa)*lg,gc=(t==='z'||t==='zb')?'80,255,80':t==='d'?'255,120,40':t==='c'?'255,70,20':(t==='m'||t==='ph'||t==='pc')?'230,190,90':t==='w'?'255,150,60':(t==='ak'||t==='abk'||t==='af')?'170,80,255':t[0]==='k'?'120,200,255':'255,30,30';
ctx.fillStyle='rgba('+gc+','+(.1+.05*Math.sin(performance.now()/300+o.ph))+')';ctx.beginPath();ctx.arc(x,y,22*o.sc,0,6.283);ctx.fill();
if(t==='s'||t==='sb')drawSpider(x,y,o.fa,o.sc,o.ph,t==='sb');
else if(t==='z'||t==='zb')drawZombie(o,x,y);
else if(t==='d')drawDog(o,x,y);
else if(t==='c')drawCerb(o,x,y);
else if(t==='m'||t==='pc'||t==='ph')drawMummy(o,x,y);else if(t==='w')drawWolf(o,x,y);else drawSkel(o,x,y);
if(o.cast>0){ctx.strokeStyle='rgba('+TH[t].c+','+(.4+.4*Math.sin(performance.now()/60))+')';ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,26*o.sc,0,6.283);ctx.stroke();ctx.fillStyle='rgba('+TH[t].c+',.12)';ctx.beginPath();ctx.arc(x,y,26*o.sc,0,6.283);ctx.fill()}
}
function drawZombie(o,x,y){
var b=o.t==='zb',ph=o.ph,s=Math.sin(ph),W2=b?15:9;
ctx.save();ctx.translate(x,y);ctx.rotate(o.fa);ctx.scale(o.sc,o.sc);ctx.lineCap='round';ctx.lineJoin='round';
ctx.strokeStyle='#26261c';ctx.lineWidth=b?6:4;ctx.beginPath();ctx.moveTo(-3,-4);ctx.lineTo(-9+s*6,-6);ctx.moveTo(-3,4);ctx.lineTo(-9-s*6,6);ctx.stroke();
ctx.rotate(s*.09);
[-1,1].forEach(function(sd,i){var r=(i?s:-s)*4;ctx.strokeStyle=b?'#6b8560':'#789070';ctx.lineWidth=b?8:3.4;ctx.beginPath();ctx.moveTo(3,sd*W2*.8);ctx.lineTo(12+r,sd*W2*.9);ctx.lineTo(22+r,sd*W2*.55);ctx.stroke();
ctx.strokeStyle='#2c3a26';ctx.lineWidth=1.4;for(var f=-1;f<=1;f++){ctx.beginPath();ctx.moveTo(22+r,sd*W2*.55);ctx.lineTo(28+r,sd*W2*.55+f*2.5);ctx.stroke()}});
ctx.fillStyle=b?'#4a5a40':'#505a3c';ctx.beginPath();ctx.ellipse(0,0,b?11:8,W2,0,0,6.283);ctx.fill();
ctx.fillStyle='#5e0d0d';ctx.beginPath();ctx.ellipse(-1,3,4,3.5,0,0,6.283);ctx.ellipse(3,-5,3,2,0,0,6.283);ctx.fill();
if(b){ctx.strokeStyle='#2b3b2a';ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(2,-12);ctx.quadraticCurveTo(7,-6,2,0);ctx.moveTo(2,12);ctx.quadraticCurveTo(7,6,2,0);ctx.stroke();ctx.strokeStyle='#8a8f94';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,11,.4,2.6);ctx.stroke()}
var hy=Math.sin(ph*.7)*2.5;
ctx.fillStyle=b?'#7c9670':'#8aa07c';ctx.beginPath();ctx.arc(10,hy,b?6.5:5.5,0,6.283);ctx.fill();
ctx.fillStyle='#050';ctx.beginPath();ctx.arc(13,hy-2,1.7,0,6.283);ctx.arc(13,hy+2,1.7,0,6.283);ctx.fill();
ctx.fillStyle='rgba(120,255,90,.95)';ctx.beginPath();ctx.arc(13.5,hy-2,.9,0,6.283);ctx.arc(13.5,hy+2,.9,0,6.283);ctx.fill();
ctx.fillStyle='#2a0505';ctx.beginPath();ctx.ellipse(14,hy+(Math.sin(ph*2)+1)*.8,2,3,0,0,6.283);ctx.fill();
if(o.t==='z'){ctx.fillStyle='#585f66';ctx.beginPath();ctx.moveTo(25,-13);ctx.quadraticCurveTo(33,0,25,13);ctx.lineTo(21,10);ctx.quadraticCurveTo(27,0,21,-10);ctx.closePath();ctx.fill();ctx.strokeStyle='#2a2f34';ctx.lineWidth=1.5;ctx.stroke();ctx.fillStyle='#6a1010';ctx.fillRect(24,-4,3,6)}
ctx.restore();
}
function drawDog(o,x,y){
var ph=o.ph,s=Math.sin(ph*1.6),j=Math.abs(Math.sin(ph*2.2))*4,q;
ctx.save();ctx.translate(x,y);ctx.rotate(o.fa);ctx.scale(o.sc,o.sc);ctx.lineCap='round';
ctx.strokeStyle='#3a2f2a';ctx.lineWidth=2.6;
[[8,-1,s],[8,1,-s],[-8,-1,-s],[-8,1,s]].forEach(function(l){ctx.beginPath();ctx.moveTo(l[0],l[1]*4);ctx.lineTo(l[0]+l[2]*7,l[1]*10);ctx.lineTo(l[0]+l[2]*9+3,l[1]*9);ctx.stroke()});
ctx.fillStyle='#5a4a3a';ctx.beginPath();ctx.ellipse(0,0,13,6,0,0,6.283);ctx.fill();
ctx.strokeStyle='#d8d0b8';ctx.lineWidth=1;for(q=-2;q<=2;q++){ctx.beginPath();ctx.arc(q*4,0,5,-1.2,1.2);ctx.stroke()}
ctx.strokeStyle='#4a3a2a';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(-12,0);ctx.quadraticCurveTo(-18,s*5,-24,-s*7);ctx.stroke();
ctx.fillStyle='#6a5a48';ctx.beginPath();ctx.ellipse(16,0,7,4.5,0,0,6.283);ctx.fill();
ctx.fillStyle='#3a0808';ctx.beginPath();ctx.moveTo(18,-1);ctx.lineTo(25,-j-1.5);ctx.lineTo(25,j+1.5);ctx.lineTo(18,1);ctx.fill();
ctx.fillStyle='#fff';for(q=0;q<3;q++){ctx.fillRect(20+q*1.8,-j*.6-1.5,1,2);ctx.fillRect(20+q*1.8,j*.6-.5,1,2)}
ctx.fillStyle='#ff5a1a';ctx.beginPath();ctx.arc(15,-3,1.4,0,6.283);ctx.arc(15,3,1.4,0,6.283);ctx.fill();
ctx.restore();
}
function drawCerb(o,x,y){
var ph=o.ph,i,q;
ctx.save();ctx.translate(x,y);ctx.rotate(o.fa);ctx.scale(o.sc,o.sc);ctx.lineCap='round';
ctx.strokeStyle='#1a0f0f';ctx.lineWidth=4;
for(i=0;i<6;i++){var sd=i%2?1:-1,k=i>>1,st=Math.sin(ph+i*2);ctx.beginPath();ctx.moveTo(-6+k*8,sd*7);ctx.lineTo(-4+k*8+st*4,sd*15);ctx.lineTo(-2+k*8+st*6,sd*14);ctx.stroke()}
ctx.fillStyle='#2a1612';ctx.beginPath();ctx.ellipse(0,0,16,11,0,0,6.283);ctx.fill();
for(i=0;i<9;i++){var a=-1.4+i*.35,L=6+Math.sin(performance.now()/90+i)*2.5;ctx.fillStyle='rgba(255,'+(80+i*10)+',20,.85)';ctx.beginPath();ctx.moveTo(8+Math.cos(a)*9,Math.sin(a)*9);ctx.lineTo(8+Math.cos(a)*(9+L),Math.sin(a)*(9+L));ctx.lineTo(8+Math.cos(a+.2)*9,Math.sin(a+.2)*9);ctx.fill()}
[-1,0,1].forEach(function(h,n){var hy=h*11+Math.sin(ph*1.3+n*2)*2.5,j=Math.abs(Math.sin(ph*2+n*1.7))*4.5;
ctx.strokeStyle='#2a1612';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(10,h*5);ctx.lineTo(17,hy);ctx.stroke();
ctx.fillStyle='#3c1e18';ctx.beginPath();ctx.ellipse(21,hy,8,5.5,0,0,6.283);ctx.fill();
ctx.fillStyle='#500808';ctx.beginPath();ctx.moveTo(23,hy-1);ctx.lineTo(31,hy-j-2);ctx.lineTo(31,hy+j+2);ctx.lineTo(23,hy+1);ctx.fill();
ctx.fillStyle='#fff';for(q=0;q<4;q++){ctx.fillRect(25+q*1.6,hy-j*.7-2,1,2.4);ctx.fillRect(25+q*1.6,hy+j*.7-.4,1,2.4)}
ctx.fillStyle='#ff3a10';ctx.beginPath();ctx.arc(19,hy-3,1.6,0,6.283);ctx.arc(19,hy+3,1.6,0,6.283);ctx.fill();
ctx.fillStyle='rgba(255,120,30,.7)';ctx.beginPath();ctx.arc(32,hy+j*.3,2+Math.sin(ph*3+n),0,6.283);ctx.fill()});
ctx.restore();
}
function drawSkel(o,x,y){
var t=o.t,ph=o.ph,s=Math.sin(ph),ab=t==='abk'||t==='ak'||t==='af',kn=t==='kn'||t==='abk'||t==='ak',kg=t==='kg',kf=t==='kf'||t==='af',ar=kn||kf,cape=kg||t==='ak',i;
var eye=kf?(ab?'255,70,200':'255,40,40'):kg?'80,255,200':ab?'200,120,255':'120,200,255',A1=ab?'#3a2468':'#6c737a',A2=ab?'#6a45b0':'#8a939c',A3=ab?'#4a2f80':'#5a6168',A4=ab?'#5a3a9a':'#7a838c';
ctx.save();ctx.translate(x,y);ctx.rotate(o.fa);ctx.scale(o.sc,o.sc);ctx.lineCap='round';
if(cape){ctx.fillStyle=ab?'rgba(60,20,110,.8)':'rgba(90,20,110,.75)';ctx.beginPath();ctx.moveTo(4,-14);ctx.quadraticCurveTo(-18,Math.sin(ph)*3,4,14);ctx.lineTo(-4,0);ctx.fill();ctx.strokeStyle=ab?'rgba(190,110,255,.35)':'rgba(80,255,200,.35)';ctx.lineWidth=2;for(i=0;i<3;i++){ctx.beginPath();ctx.arc(0,0,22+i*5+Math.sin(ph*2+i)*2,0,6.283);ctx.stroke()}}
ctx.strokeStyle='#d9d3bd';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-3,-3);ctx.lineTo(-6+s*5,-6);ctx.lineTo(-9+s*6,-5);ctx.moveTo(-3,3);ctx.lineTo(-6-s*5,6);ctx.lineTo(-9-s*6,5);ctx.stroke();
ctx.fillStyle=kf?(ab?'#1a1030':'#2a1214'):(kn||kg)?A1:'#2a2a24';ctx.beginPath();ctx.ellipse(0,0,7,10,0,0,6.283);ctx.fill();
ctx.strokeStyle='#e4dec6';ctx.lineWidth=1.2;for(i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(-3,i*3.2);ctx.quadraticCurveTo(3,i*3.2-1.4,5,i*3.2);ctx.stroke()}ctx.beginPath();ctx.moveTo(-4,-9);ctx.lineTo(-4,9);ctx.stroke();
if(ar){ctx.fillStyle=kf?(ab?'#2a1850':'#3a1a1e'):A2;ctx.beginPath();ctx.ellipse(1,-9,4,3.4,0,0,6.283);ctx.ellipse(1,9,4,3.4,0,0,6.283);ctx.fill()}
var sw2=Math.sin(ph*.9)*.5,bl=(ar||kg)?22:15;
ctx.strokeStyle='#e4dec6';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(3,8);ctx.lineTo(11,10+s);ctx.lineTo(18,6+sw2*6);ctx.stroke();
ctx.strokeStyle=kf?(ab?'#d070ff':'#ff4a4a'):ab?'#b890ff':'#b9b2a0';ctx.lineWidth=kf?3:2;ctx.beginPath();ctx.moveTo(18,6+sw2*6);ctx.lineTo(18+Math.cos(-.9+sw2)*bl,6+sw2*6+Math.sin(-.9+sw2)*bl);ctx.stroke();
ctx.strokeStyle='#e4dec6';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(3,-8);ctx.lineTo(10,-10-s);ctx.lineTo(15,-7);ctx.stroke();
if(kn||kg){ctx.fillStyle=A3;ctx.beginPath();ctx.moveTo(14,-14);ctx.lineTo(24,-9);ctx.lineTo(22,-1);ctx.lineTo(14,-4);ctx.closePath();ctx.fill();ctx.strokeStyle=ab?'#8a6ad0':'#2a2f34';ctx.lineWidth=1;ctx.stroke()}
ctx.fillStyle=ab?'#c8b8e8':'#ece6d0';ctx.beginPath();ctx.arc(9,0,5.4,0,6.283);ctx.fill();
var jaw=Math.abs(Math.sin(ph*2.4))*2.2;ctx.fillStyle=ab?'#a898c8':'#d6d0b8';ctx.fillRect(10,1+jaw*.2,5,1.6+jaw*.4);
ctx.fillStyle='#000';ctx.beginPath();ctx.arc(11,-2.2,1.8,0,6.283);ctx.arc(11,2.2,1.8,0,6.283);ctx.fill();
ctx.fillStyle='rgba('+eye+',.95)';ctx.beginPath();ctx.arc(11.4,-2.2,.9,0,6.283);ctx.arc(11.4,2.2,.9,0,6.283);ctx.fill();
ctx.fillStyle='rgba('+eye+',.25)';ctx.beginPath();ctx.arc(11.4,-2.2,3.2,0,6.283);ctx.arc(11.4,2.2,3.2,0,6.283);ctx.fill();
if(ar){ctx.fillStyle=kf?(ab?'#2a1850':'#3a1a1e'):A4;ctx.beginPath();ctx.arc(9,0,6,Math.PI*.5,Math.PI*1.5);ctx.fill();ctx.fillRect(3,-1,5,2)}
if(t==='ak'||t==='af'){ctx.strokeStyle='#9a7ae8';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(8,-4);ctx.quadraticCurveTo(10,-12,17,-12);ctx.moveTo(8,4);ctx.quadraticCurveTo(10,12,17,12);ctx.stroke()}
if(kg){ctx.fillStyle='#e8c24a';for(i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(6,i*2.4-1);ctx.lineTo(3,i*2.4);ctx.lineTo(6,i*2.4+1);ctx.fill()}ctx.fillRect(5,-5,1.5,10)}
ctx.restore();
}
function explode(x,y,dmg,rad,col,own){
var R=rad||85,c=col||'255,150,40',ow=own!==undefined?own:-1,j,i;ex.push({x:x,y:y,t:.5,r:R+25,c:col});zap(6);dsh=Math.max(dsh,rad?.28:.12);
decals.push({x:x,y:y,r:rad?34:22,c:'#1a1210',t:3,b:null});
for(i=0;i<(rad?28:16);i++){var a=rnd(0,6.283),v=rnd(40,rad?280:200);gore.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:rnd(.3,.8),mt:.8,r:rnd(1.5,3.6),c:col?'#ff8c24':'#ffb040',k:'e'})}
for(j=mons.length-1;j>=0;j--){var o=mons[j];if(o.hyp>0)continue;var dx=o.x-x,dy=o.y-y,d=Math.hypot(dx,dy);
if(d<R+6*o.sc){o.hp-=(dmg*(1-d/(R+6*o.sc+30)))*(o.df||1);o.hurt=.15;if(d>0&&!(_nbs&&o.boss))shove(o,dx/d,dy/d,rad?75:45,.4);fx.push({x:o.x,y:o.y,t:.35,c:c});if(o.hp<=(o.dth||0))killMon(j,ow)}}
}
function inBase(x,y,pad){var pd=pad||0;return (x>=772-pd&&x<=1228+pd&&y>=772-pd&&y<=1228+pd)||(x>=832-pd&&x<=1168+pd&&y>=1192-pd&&y<=1468+pd)}
function addDecal(x,y,r,c){if(phase===2&&inBase(x,y,r))return;if(decals.length>240)decals.shift();var b=[],i;for(i=0;i<6;i++)b.push([rnd(-.8,.8),rnd(-.8,.8),rnd(.25,.6)]);decals.push({x:x,y:y,r:r,c:c,t:3,b:b})}
function deathSfx(sk){if(!ac)return;var t=ac.currentTime;if(deathSfx.l&&t-deathSfx.l<.05)return;deathSfx.l=t;ini();
var s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nbuf;f.type=sk?'highpass':'lowpass';f.frequency.value=sk?2800:520;
g.gain.setValueAtTime(sk?.09:.3,t);g.gain.exponentialRampToValueAtTime(.0008,t+(sk?.3:.22));s.connect(f);f.connect(g);g.connect(out);s.start(t,Math.random()*.4);s.stop(t+.34);
if(!sk){var o=ac.createOscillator(),g2=ac.createGain();o.frequency.setValueAtTime(75,t);o.frequency.exponentialRampToValueAtTime(30,t+.16);g2.gain.setValueAtTime(.12,t);g2.gain.exponentialRampToValueAtTime(.0008,t+.18);o.connect(g2);g2.connect(out);o.start(t);o.stop(t+.2)}}
function deathFx(o){
var t=o.t,sk=t[0]==='k',sc=o.sc,n,i,a,v;deathSfx(sk);ex.push({x:o.x,y:o.y,t:.3,r:30+22*sc,c:sk?'225,225,205':'255,70,70'});dsh=Math.max(dsh,o.boss?.45:.06);if(gore.length>900)return;
if(!sk){
var bl=(t==='z'||t==='zb')?'#3d5a2a':(t==='s'||t==='sb')?'#2a1a22':t==='c'?'#8a2a10':'#8a0f10',bl2=(t==='z'||t==='zb')?'#6f9a46':'#c01818';
if(!(phase===2&&inBase(o.x,o.y,12))){
n=Math.round(60*Math.pow(sc,.8));for(i=0;i<n;i++){a=rnd(0,6.283);v=rnd(60,430)*(.6+.4*sc);gore.push({x:o.x,y:o.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:rnd(.4,.9),mt:.9,r:rnd(1.5,4),c:Math.random()<.6?bl:bl2,k:'d'})}
n=Math.round(10+6*sc);for(i=0;i<n;i++){a=rnd(0,6.283);v=rnd(40,260);gore.push({x:o.x,y:o.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:rnd(.9,1.8),mt:1.8,r:rnd(3,7)*Math.sqrt(sc),c:Math.random()<.5?'#a3262a':'#6a1018',k:'c',rot:rnd(0,6),vr:rnd(-9,9)})}
}
if(t==='s'||t==='sb')for(i=0;i<7;i++){a=rnd(0,6.283);v=rnd(50,170);gore.push({x:o.x,y:o.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:rnd(.8,1.6),mt:1.6,r:rnd(9,16)*Math.sqrt(sc),c:'#1a0c0c',k:'l',rot:rnd(0,6),vr:rnd(-8,8)})}
if(t==='c')for(i=0;i<10;i++){a=rnd(0,6.283);v=rnd(40,200);gore.push({x:o.x,y:o.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:rnd(.4,.9),mt:.9,r:rnd(1.5,3),c:'#ff8a20',k:'e'})}
addDecal(o.x,o.y,rnd(16,24)*sc,bl);for(i=0;i<3;i++)addDecal(o.x+rnd(-30,30)*sc,o.y+rnd(-30,30)*sc,rnd(7,13)*sc,bl2==='#c01818'?'#7a0c0c':bl);
}else{
n=Math.round(22*sc);for(i=0;i<n;i++){a=rnd(0,6.283);v=rnd(60,300);gore.push({x:o.x,y:o.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:rnd(.5,.9),mt:.9,r:rnd(4,9),c:'#ece6d0',k:'b',rot:rnd(0,6),vr:rnd(-14,14)})}
if(t==='kn'||t==='kf')for(i=0;i<5;i++){a=rnd(0,6.283);v=rnd(40,150);gore.push({x:o.x,y:o.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:rnd(.9,1.6),mt:1.6,r:rnd(3,6),c:t==='kf'?'#3a1a1e':'#8a939c',k:'c',rot:rnd(0,6),vr:rnd(-9,9)})}
n=Math.round(60*sc);for(i=0;i<n;i++){a=rnd(0,6.283);v=rnd(15,160);gore.push({x:o.x+rnd(-8,8),y:o.y+rnd(-8,8),vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:rnd(1,2.2),mt:2.2,r:rnd(3,7),c:t==='kg'&&i%2?'#7af0d0':'#d6cfba',k:'u'})}
addDecal(o.x,o.y,rnd(14,20)*sc,'#8d8878');
}
}
function drawDecals(){ctx.save();decals.forEach(function(d){if(Math.abs(d.x-p.x)>W||Math.abs(d.y-p.y)>H)return;ctx.globalAlpha=Math.min(1,d.t/1.2)*.85;ctx.fillStyle=d.c;
if(d.b){d.b.forEach(function(q){ctx.beginPath();ctx.arc(d.x+q[0]*d.r,d.y+q[1]*d.r,q[2]*d.r,0,6.283);ctx.fill()})}else{ctx.beginPath();ctx.arc(d.x,d.y,d.r,0,6.283);ctx.fill()}});ctx.restore()}
