function sniper(a){
var len=Math.min(1100,rayLen(p.x,p.y,a,1100)),c=Math.cos(a),s=Math.sin(a),j;snp={x:p.x,y:p.y,a:a,len:len,t:.5};sniperSfx();dsh=Math.max(dsh,.3);
for(j=mons.length-1;j>=0;j--){var o=mons[j],dx=o.x-p.x,dy=o.y-p.y,al=dx*c+dy*s,pr=Math.abs(-dx*s+dy*c);
if(al>0&&al<len+20&&pr<14+7*o.sc){var dm=1800*(goldenAppleT>0?10:1)+(o.boss?o.mhp*.1:0);o.hp-=dm;o.hurt=.2;shove(o,c,s,50,.5);fx.push({x:o.x,y:o.y,t:.4,c:'190,230,255'});pops.push({x:o.x,y:o.y-24,t:1,txt:'-'+Math.round(dm),c:'190,230,255',s:1.3});if(o.hp<=(o.dth||0))killMon(j,-1)}}
}
function dashSfx(){
if(!ac)return;ini();var t=ac.currentTime;
var s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();
s.buffer=nbuf;f.type='bandpass';f.Q.value=2.4;
f.frequency.setValueAtTime(240,t);f.frequency.exponentialRampToValueAtTime(1450,t+.065);f.frequency.exponentialRampToValueAtTime(360,t+.16);
g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.28,t+.035);g.gain.exponentialRampToValueAtTime(.0008,t+.17);
s.connect(f);f.connect(g);g.connect(out);s.start(t,Math.random()*.35);s.stop(t+.18);
var o=ac.createOscillator(),g2=ac.createGain();
o.type='sine';o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(48,t+.13);
g2.gain.setValueAtTime(.16,t);g2.gain.exponentialRampToValueAtTime(.0008,t+.14);
o.connect(g2);g2.connect(out);o.start(t);o.stop(t+.15);
}
function dash(){if(!hasDash||state!=='play'||phase!==2)return;var dx=0,dy=0;if(keys.w||keys.KeyW||keys.ArrowUp)dy--;if(keys.s||keys.KeyS||keys.ArrowDown)dy++;if(keys.a||keys.KeyA||keys.ArrowLeft)dx--;if(keys.d||keys.KeyD||keys.ArrowRight)dx++;var a=(dx||dy)?Math.atan2(dy,dx):aim();dashV={x:Math.cos(a)*1100,y:Math.sin(a)*1100,t:.14,a:a,f:dashForm(),h:[]};dashV.v=dashV.f?vfxDash(dashV.f,a):null;dashSfx();if(dashV.f)zap(dashV.f==='t'?6:3)}
function knightHammer(s){hamm.push({x:s.x,y:s.y,t:.55,hit:false,dmg:250+wv.n*15,R:130});unitSfx('hammerCall')}
function hammerHit(h){
bolts.push({x:h.x,y:h.y,t:.45,s:rnd(0,1000)});ex.push({x:h.x,y:h.y,t:.6,r:h.R+40,c:'150,210,255'});dsh=Math.max(dsh,.45);unitSfx('hammerHit');addDecal(h.x,h.y,28,'#1a1a22');
for(var j=mons.length-1;j>=0;j--){var o=mons[j],dx=o.x-h.x,dy=o.y-h.y,d=Math.hypot(dx,dy);if(d<h.R+6*o.sc){o.hp-=h.dmg*(o.df||1);o.hurt=.2;if(d>0)shove(o,dx/d,dy/d,70,.6);fx.push({x:o.x,y:o.y,t:.4,c:'170,220,255'});if(o.hp<=(o.dth||0))killMon(j,-1)}}
}
function heroSlash(s){
var tg=null,bd=400;mons.forEach(function(o){var d=Math.hypot(o.x-s.x,o.y-s.y);if(d<bd){bd=d;tg=o}});
var a=tg?Math.atan2(tg.y-s.y,tg.x-s.x):s.fa;s.fa=a;gs.push({x:s.x+Math.cos(a)*30,y:s.y+Math.sin(a)*30,a:a,t:.8,h:[],gold:true,dmg:(600+wv.n*30)*5});
ex.push({x:s.x,y:s.y,t:.6,r:170,c:'255,205,70'});dsh=Math.max(dsh,.45);unitSfx('heroSlash');
for(var j=mons.length-1;j>=0;j--){var o=mons[j],dx=o.x-s.x,dy=o.y-s.y,d=Math.hypot(dx,dy);if(d<150+6*o.sc&&d>0){o.hp-=((300+wv.n*15)*5)*(o.df||1);o.hurt=.2;shove(o,dx/d,dy/d,60,.4);fx.push({x:o.x,y:o.y,t:.4,c:'255,215,90'});if(o.hp<=(o.dth||0))killMon(j,-1)}}
for(var q=0;q<30&&gore.length<860;q++){var aa=rnd(0,6.283),vv=rnd(80,300);gore.push({x:s.x,y:s.y,vx:Math.cos(aa)*vv,vy:Math.sin(aa)*vv,t:rnd(.4,.9),mt:.9,r:rnd(1.8,3.4),c:'#ffd24a',k:'e'})}
}
function drawGs(g){
var gold=g.gold,c1=g.pur?'170,80,255':gold?'255,205,70':'255,30,30',c2=g.pur?'225,190,255':gold?'255,245,190':'255,110,110',life=Math.min(1,g.t/.35),k,t=performance.now()/1000;
ctx.save();ctx.translate(g.x,g.y);ctx.rotate(g.a);ctx.scale(1.2,1.2);
for(k=5;k>=1;k--){ctx.fillStyle='rgba('+c1+','+(life*.1)+')';ctx.beginPath();ctx.arc(-30-k*20,0,100+k*7,-1.18,1.18);ctx.arc(-58-k*20,0,86+k*7,1.14,-1.14,true);ctx.closePath();ctx.fill()}
ctx.beginPath();ctx.arc(-30,0,100,-1.18,1.18);ctx.arc(-62,0,84,1.14,-1.14,true);ctx.closePath();
ctx.fillStyle=gold?'rgba(255,238,160,'+(.92*life)+')':g.pur?'rgba(20,6,40,'+(.95*life)+')':'rgba(6,2,6,'+(.95*life)+')';ctx.fill();
var gr=ctx.createLinearGradient(-60,0,70,0);gr.addColorStop(0,'rgba('+c1+',0)');gr.addColorStop(1,'rgba('+c1+','+(.75*life)+')');ctx.fillStyle=gr;ctx.fill();
ctx.strokeStyle='rgba('+c2+','+(.9*life)+')';ctx.lineWidth=2;ctx.beginPath();for(k=0;k<=14;k++){var a=-1.18+k*.1686,r=100+Math.sin(t*40+k*2.7)*5,px=-30+Math.cos(a)*r,py=Math.sin(a)*r;if(k)ctx.lineTo(px,py);else ctx.moveTo(px,py)}ctx.stroke();
ctx.strokeStyle='rgba('+c1+','+life+')';ctx.lineWidth=6;ctx.beginPath();ctx.arc(-30,0,100,-1.18,1.18);ctx.stroke();
ctx.strokeStyle='rgba('+c1+','+(.3*life)+')';ctx.lineWidth=20;ctx.beginPath();ctx.arc(-30,0,106,-1.12,1.12);ctx.stroke();
ctx.strokeStyle='rgba(255,255,255,'+(.9*life)+')';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(-30,0,99,-1.15,1.15);ctx.stroke();
ctx.restore();
}
function drawLb(){
if(!lb)return;var T=.6,pr=1-lb.t/T,gw=Math.min(1,pr*5),L=lb.len*(1-Math.pow(1-gw,3)),fade=Math.pow(Math.max(0,lb.t/T),.8),wd=52*Math.sin(Math.min(1,pr*1.6)*Math.PI*.5)*(.55+.45*fade),t=performance.now()/1000,i,n=Math.max(2,Math.floor(L/12)),gr;
ctx.save();ctx.translate(lb.x,lb.y);ctx.rotate(lb.a);
ctx.fillStyle='rgba(70,230,110,'+(.22*fade)+')';ctx.beginPath();for(i=0;i<=n;i++){var x=18+L*i/n,w=wd*.5*(1+.18*Math.sin(x*.06-t*18));if(i)ctx.lineTo(x,-w);else ctx.moveTo(x,-w)}for(i=n;i>=0;i--){var x2=18+L*i/n,w2=wd*.5*(1+.18*Math.sin(x2*.06-t*18+2));ctx.lineTo(x2,w2)}ctx.closePath();ctx.fill();
gr=ctx.createLinearGradient(0,-wd/2,0,wd/2);gr.addColorStop(0,'rgba(93,255,122,0)');gr.addColorStop(.5,'rgba(150,255,170,'+(.65*fade)+')');gr.addColorStop(1,'rgba(93,255,122,0)');ctx.fillStyle=gr;ctx.fillRect(18,-wd*.35,L,wd*.7);
ctx.strokeStyle='rgba(235,255,240,'+fade+')';ctx.lineWidth=3+3*fade;ctx.lineCap='round';ctx.beginPath();for(i=0;i<=n;i++){var xc=18+L*i/n,yc=Math.sin(xc*.09-t*24)*3*fade;if(i)ctx.lineTo(xc,yc);else ctx.moveTo(xc,yc)}ctx.stroke();
for(var h=0;h<2;h++){ctx.strokeStyle='rgba(120,255,150,'+(.8*fade)+')';ctx.lineWidth=2;ctx.beginPath();for(i=0;i<=n;i++){var xh=18+L*i/n,yh=Math.sin(xh*.07-t*14+h*3.14)*wd*.3;if(i)ctx.lineTo(xh,yh);else ctx.moveTo(xh,yh)}ctx.stroke()}
var gb=ctx.createRadialGradient(18,0,0,18,0,34*fade+8);gb.addColorStop(0,'rgba(220,255,225,'+(.8*fade)+')');gb.addColorStop(1,'rgba(93,255,122,0)');ctx.fillStyle=gb;ctx.beginPath();ctx.arc(18,0,34*fade+8,0,6.283);ctx.fill();
ctx.restore();
}
function drawBeam(b,maxT){
var k=Math.pow(b.t/maxT,1.4),L=b.len,t=1-b.t/maxT,gr,i;ctx.save();ctx.translate(b.x,b.y);ctx.rotate(b.a);
gr=ctx.createLinearGradient(0,-16,0,16);gr.addColorStop(0,'rgba(140,210,255,0)');gr.addColorStop(.5,'rgba(190,235,255,'+(.55*k)+')');gr.addColorStop(1,'rgba(140,210,255,0)');ctx.fillStyle=gr;ctx.fillRect(20,-16*k-2,L,32*k+4);
ctx.fillStyle='rgba(255,255,255,'+k+')';ctx.fillRect(20,-1.5,L,3);ctx.strokeStyle='rgba(200,240,255,'+(.7*k)+')';ctx.lineWidth=2;
for(i=0;i<4;i++){var x=20+((t*1.8+i*.25)%1)*L;ctx.beginPath();ctx.arc(x,0,14*k+3,-1.2,1.2);ctx.stroke()}
ctx.fillStyle='rgba(255,255,255,'+(.8*k)+')';ctx.beginPath();ctx.arc(L+14,0,10*k+2,0,6.283);ctx.fill();ctx.restore();
}
function drawSnp(){
if(snp)drawBeam(snp,.5);
for(var j=0;j<asnp.length;j++)drawBeam(asnp[j],.45);
}
function drawClaws(){cl.forEach(function(c){var k=c.t/.3,s=Math.max(1,c.s);ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.a);ctx.lineCap='round';
for(var i=-1;i<=1;i++){ctx.strokeStyle='rgba('+c.c+','+k+')';ctx.lineWidth=Math.max(1.5,3*Math.min(2.5,s)*k);ctx.beginPath();ctx.moveTo(-8*s,i*7*s-12*s);ctx.lineTo(-8*s+(18*s)*(1-k*.3),i*7*s+12*s);ctx.stroke()}
ctx.restore()})}
function drawHammers(){hamm.forEach(function(h){var k=Math.max(0,(h.t-.2)/.35),t=performance.now()/1000;
ctx.strokeStyle='rgba(150,210,255,'+(.5+.4*Math.sin(t*20))+')';ctx.lineWidth=2.5;ctx.setLineDash([8,6]);ctx.beginPath();ctx.arc(h.x,h.y,h.R,0,6.283);ctx.stroke();ctx.setLineDash([]);
if(!h.hit){var y=h.y-150*k;ctx.save();ctx.translate(h.x,y);ctx.fillStyle='rgba(140,200,255,.25)';ctx.beginPath();ctx.arc(0,0,34,0,6.283);ctx.fill();
ctx.fillStyle='#8a939c';ctx.fillRect(-22,-14,44,26);ctx.fillStyle='#5a626a';ctx.fillRect(-22,-14,44,6);ctx.fillStyle='#6b4a2b';ctx.fillRect(-4,12,8,34);
ctx.strokeStyle='rgba(210,240,255,.95)';ctx.lineWidth=2;for(var i=0;i<3;i++){ctx.beginPath();ctx.moveTo(-26+i*26,-16);ctx.lineTo(-18+i*26+Math.sin(t*30+i)*4,-4);ctx.lineTo(-24+i*26,6);ctx.stroke()}ctx.restore()}})}
var vfx=[];
function dashForm(){if(phase!==2)return '';if(taiActive)return 't';if(!kat)return '';return goldKat?'g':(katUp?'i':'n')}
function vfxTai(k,a,R){var d=k==='smash'?.5:.34;vfx.push({k:'tai',m:k,a:a,x:p.x,y:p.y,R:R,t:d,mt:d});if(vfx.length>40)vfx.shift()}
function vfxDash(f,a){var v={k:'dash',f:f,a:a,x0:p.x,y0:p.y,x1:p.x,y1:p.y,t:.42,mt:.42};vfx.push(v);if(vfx.length>40)vfx.shift();return v}
function dashSlash(){var f=dashV&&dashV.f;if(!f)return;if(dashV.v){dashV.v.x1=p.x;dashV.v.y1=p.y}
var D=f==='g'?320:f==='i'?200:f==='t'?800:150,ca=Math.cos(dashV.a),sa=Math.sin(dashV.a);
for(var j=mons.length-1;j>=0;j--){var o=mons[j];if(dashV.h.indexOf(o)>=0)continue;var dx=o.x-p.x,dy=o.y-p.y;if(Math.hypot(dx,dy)>=44+8*o.sc)continue;dashV.h.push(o);o.hp-=D*(goldenAppleT>0?10:1)*(o.df||1);o.hurt=.14;if(f==='g')o.gburn=3;shove(o,ca,sa,f==='t'?70:45,.3);fx.push({x:o.x,y:o.y,t:.35,c:f==='g'?'255,215,90':f==='i'?'255,60,60':f==='t'?'190,225,255':'255,255,255'});dsh=Math.max(dsh,.1);if(o.hp<=(o.dth||0))killMon(j,-1)}}
function drawVfx(){
ghosts.forEach(function(g){if(!g.f)return;var c=g.f==='i'?'255,60,50':g.f==='g'?'255,210,70':g.f==='t'?'160,215,255':'235,240,250';ctx.save();ctx.translate(g.x,g.y);ctx.rotate(g.a);ctx.fillStyle='rgba('+c+','+(g.t/.3*.4)+')';ctx.beginPath();ctx.ellipse(0,0,6,12,0,0,6.283);ctx.fill();ctx.beginPath();ctx.arc(1,0,6,0,6.283);ctx.fill();ctx.restore()});
vfx.forEach(function(v){var al=Math.max(0,v.t/v.mt),pr=1-al,k,q;ctx.save();ctx.lineCap='round';
if(v.k==='dash'){var f=v.f,cD=f==='i'?'30,0,8':f==='g'?'150,95,10':f==='t'?'60,110,190':'110,125,145',cM=f==='i'?'255,45,45':f==='g'?'255,210,70':f==='t'?'150,210,255':'225,235,250',cC=f==='g'?'255,250,215':'255,255,255';
ctx.strokeStyle='rgba('+cD+','+(.55*al)+')';ctx.lineWidth=4+18*al;ctx.beginPath();ctx.moveTo(v.x0,v.y0);ctx.lineTo(v.x1,v.y1);ctx.stroke();
ctx.strokeStyle='rgba('+cM+','+(.85*al)+')';ctx.lineWidth=2+10*al;ctx.beginPath();ctx.moveTo(v.x0,v.y0);ctx.lineTo(v.x1,v.y1);ctx.stroke();
ctx.strokeStyle='rgba('+cC+','+al+')';ctx.lineWidth=1+3*al;ctx.beginPath();ctx.moveTo(v.x0,v.y0);ctx.lineTo(v.x1,v.y1);ctx.stroke();
ctx.translate(v.x1,v.y1);ctx.rotate(v.a);
if(f==='t'){for(k=-1;k<=1;k+=2){ctx.strokeStyle='rgba('+cM+','+(.7*al)+')';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-70*(.6+al*.4),k*11);ctx.lineTo(-4,k*11);ctx.stroke()}
ctx.strokeStyle='rgba(255,255,255,'+(.8*al)+')';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,14+pr*46,0,6.283);ctx.stroke();ctx.strokeStyle='rgba('+cM+','+(.6*al)+')';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,8+pr*30,0,6.283);ctx.stroke();
var tg=ctx.createRadialGradient(4,0,1,4,0,22);tg.addColorStop(0,'rgba(255,255,255,'+al+')');tg.addColorStop(1,'rgba('+cM+',0)');ctx.fillStyle=tg;ctx.beginPath();ctx.arc(4,0,22,0,6.283);ctx.fill()}
else{var big=f==='i'||f==='g',cr=big?58:44;for(k=0;k<3;k++){ctx.strokeStyle='rgba('+(k===0?cD:k===1?cM:cC)+','+(al*(.9-k*.12))+')';ctx.lineWidth=(big?11:7)-k*3;ctx.beginPath();ctx.arc(-14-k*8-pr*10,0,cr-k*5+pr*8,-1.05,1.05);ctx.stroke()}
ctx.strokeStyle='rgba('+cC+','+(.8*al)+')';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-26,-30);ctx.lineTo(30,30);ctx.moveTo(-18,24);ctx.lineTo(22,-26);ctx.stroke();
if(f==='g'){ctx.fillStyle='rgba(255,240,150,'+al+')';for(q=0;q<6;q++){var sx=-60+q*18+pr*14,sy=Math.sin(q*2.3)*24,sr=3.5*al+1;ctx.beginPath();ctx.moveTo(sx,sy-sr*2);ctx.lineTo(sx+sr,sy);ctx.lineTo(sx,sy+sr*2);ctx.lineTo(sx-sr,sy);ctx.closePath();ctx.fill()}}
if(f==='i'){ctx.fillStyle='rgba(255,40,40,'+(.8*al)+')';for(q=0;q<7;q++){ctx.fillRect(-70+q*13+pr*12,Math.sin(q*1.7)*26,6,2)}}}}
else if(v.k==='tai'){var m=v.m,R=v.R;ctx.translate(v.x,v.y);ctx.rotate(v.a);
if(m==='punch'){var rr=R*(.55+.45*pr);ctx.strokeStyle='rgba(200,230,255,'+al+')';ctx.lineWidth=5;ctx.beginPath();ctx.arc(0,0,rr,-.4,.4);ctx.stroke();ctx.strokeStyle='rgba(255,255,255,'+al+')';ctx.lineWidth=2;ctx.beginPath();for(k=-1;k<=1;k++){ctx.moveTo(22,k*7);ctx.lineTo(rr+8,k*7)}ctx.stroke()}
else if(m==='kick'){var rk=R*(.6+.4*pr);for(k=0;k<2;k++){ctx.strokeStyle=k?'rgba(255,255,255,'+al+')':'rgba(255,205,90,'+(.85*al)+')';ctx.lineWidth=k?3:10;ctx.beginPath();ctx.arc(0,0,rk-k*3,-.95,.95);ctx.stroke()}}
else if(m==='elbow'){var re=R*(.5+.4*pr);for(k=-1;k<=1;k+=2){ctx.strokeStyle='rgba(255,160,70,'+(.9*al)+')';ctx.lineWidth=6;ctx.beginPath();ctx.arc(0,0,re,k*.15,k*.65);ctx.stroke()}ctx.strokeStyle='rgba(255,240,200,'+al+')';ctx.lineWidth=2;ctx.beginPath();for(q=0;q<6;q++){var ea=q*1.047;ctx.moveTo(re*.85+Math.cos(ea)*4,Math.sin(ea)*4);ctx.lineTo(re*.85+Math.cos(ea)*(10+pr*12),Math.sin(ea)*(10+pr*12))}ctx.stroke()}
else if(m==='knee'){var kx=R*.6;ctx.strokeStyle='rgba(255,120,90,'+al+')';ctx.lineWidth=5;ctx.beginPath();ctx.arc(kx,0,10+pr*34,0,6.283);ctx.stroke();ctx.strokeStyle='rgba(255,230,170,'+al+')';ctx.lineWidth=2;ctx.beginPath();for(q=0;q<8;q++){var ka=q*.785;ctx.moveTo(kx+Math.cos(ka)*(14+pr*34),Math.sin(ka)*(14+pr*34));ctx.lineTo(kx+Math.cos(ka)*(22+pr*44),Math.sin(ka)*(22+pr*44))}ctx.stroke()}
else{var sg=ctx.createRadialGradient(0,0,10,0,0,R);sg.addColorStop(0,'rgba(210,235,255,'+(.4*al)+')');sg.addColorStop(1,'rgba(210,235,255,0)');ctx.fillStyle=sg;ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,R,-.6,.6);ctx.closePath();ctx.fill();
var cx=R*.62,cr2=R*.14+pr*R*.34;ctx.strokeStyle='rgba(255,255,255,'+al+')';ctx.lineWidth=5;ctx.beginPath();ctx.arc(cx,0,cr2,0,6.283);ctx.stroke();ctx.strokeStyle='rgba(255,225,150,'+(.8*al)+')';ctx.lineWidth=3;ctx.beginPath();ctx.arc(cx,0,cr2*.62,0,6.283);ctx.stroke();
ctx.strokeStyle='rgba(235,245,255,'+(.9*al)+')';ctx.lineWidth=2.5;ctx.beginPath();for(q=0;q<9;q++){var ca2=q*.698+.2,l1=cr2*.5,l2=cr2*(.9+(q%3)*.25);ctx.moveTo(cx+Math.cos(ca2)*l1,Math.sin(ca2)*l1);ctx.lineTo(cx+Math.cos(ca2)*l2,Math.sin(ca2)*l2)}ctx.stroke()}}
ctx.restore()})}
function drawGhosts(){ghosts.forEach(function(g){if(g.f)return;ctx.save();ctx.translate(g.x,g.y);ctx.rotate(g.a);ctx.fillStyle='rgba(120,200,255,'+(g.t/.3*.45)+')';ctx.beginPath();ctx.ellipse(0,0,6,12,0,0,6.283);ctx.fill();ctx.beginPath();ctx.arc(1,0,6,0,6.283);ctx.fill();ctx.restore()})}
function drawPops(){ctx.textAlign='center';pops.forEach(function(q){var al=Math.min(1,q.t*2);ctx.font='bold '+Math.round(12*q.s)+'px Georgia';ctx.lineWidth=3;ctx.strokeStyle='rgba(0,0,0,'+al*.7+')';ctx.strokeText(q.txt,q.x,q.y);ctx.fillStyle='rgba('+q.c+','+al+')';ctx.fillText(q.txt,q.x,q.y)})}

function startMonSlash(o){
var tg=null,bd=700,cands=[{x:p.x,y:p.y}];sold.forEach(function(u){if(!u.dead)cands.push(u)});
cands.forEach(function(c){var d=Math.hypot(c.x-o.x,c.y-o.y);if(d<bd){bd=d;tg=c}});if(!tg)tg={x:p.x,y:p.y};
msl.push({x:o.x,y:o.y,a:Math.atan2(tg.y-o.y,tg.x-o.x),t:0,tel:1,f:false,hp:0,h:[]});o.cast=1;
}
function switchLane(o){var nl=(o.lane+1+ri(2))%3,c=o.t==='ph'?'240,200,90':'190,110,255';fx.push({x:o.x,y:o.y,t:.6,c:c});ex.push({x:o.x,y:o.y,t:.5,r:70,c:c});o.lane=nl;o.x=LANES[nl].x;o.y=LANES[nl].y;fx.push({x:o.x,y:o.y,t:.6,c:c});ex.push({x:o.x,y:o.y,t:.5,r:70,c:c})}
function statBoss(o,dt){
if(o.t==='ph'){
o.sum=(o.sum===undefined?1.5:o.sum)-dt;if(o.sum<=0){o.sum=3;spawnMon('m',{x:o.x,y:o.y});fx.push({x:o.x,y:o.y,t:.4,c:'240,200,90'})}
o.sw=(o.sw===undefined?10:o.sw)-dt;if(o.sw<=0){o.sw=10;switchLane(o);say('The Pharaoh changes lane!')}
}else if(o.t==='ak'){
o.sum=(o.sum===undefined?4:o.sum)-dt;if(o.sum<=0){o.sum=10;for(var j=0;j<3;j++)spawnMon('abk',{x:o.x,y:o.y});fx.push({x:o.x,y:o.y,t:.6,c:'190,110,255'});ex.push({x:o.x,y:o.y,t:.6,r:90,c:'170,80,255'});zap(5)}
o.sl=(o.sl===undefined?6:o.sl)-dt;if(o.sl<=0){o.sl=10;startMonSlash(o)}
if(!o.half&&o.hp<=o.mhp*.5){o.half=true;switchLane(o);say('The Abyss Knight changes lane!')}
}
}
function drawMsl(){
msl.forEach(function(q){ctx.save();ctx.translate(q.x,q.y);ctx.rotate(q.a);
if(!q.f){var k=q.t/q.tel,al=.1+.18*k,t=performance.now()/1000;ctx.fillStyle='rgba(170,80,255,'+al+')';ctx.fillRect(0,-95,680,190);ctx.strokeStyle='rgba(210,150,255,'+(.5+.4*Math.sin(t*16))+')';ctx.lineWidth=2.5;ctx.setLineDash([14,10]);ctx.strokeRect(0,-95,680,190);ctx.setLineDash([]);ctx.fillStyle='rgba(210,150,255,'+(.35*k)+')';ctx.fillRect(0,-95,680*k,190)}
ctx.restore();
if(q.f)drawGs({x:q.x,y:q.y,a:q.a,t:Math.max(.05,.9-q.t),pur:true})});
}
function drawMummy(o,x,y){
var t=o.t,ph=o.ph,s=Math.sin(ph),pha=t==='ph',pc=t==='pc',i;
ctx.save();ctx.translate(x,y);ctx.rotate(o.fa);ctx.scale(o.sc,o.sc);ctx.lineCap='round';ctx.lineJoin='round';
if(pha){var gp=ctx.createRadialGradient(0,0,4,0,0,34);gp.addColorStop(0,'rgba(240,200,90,.35)');gp.addColorStop(1,'rgba(240,200,90,0)');ctx.fillStyle=gp;ctx.beginPath();ctx.arc(0,0,34,0,6.283);ctx.fill()}
ctx.strokeStyle='#d9ccaa';ctx.lineWidth=2;for(i=0;i<5;i++){var by=-8+i*4;ctx.beginPath();ctx.moveTo(-6,by);ctx.quadraticCurveTo(-16-Math.sin(ph*2+i)*4,by+Math.sin(ph+i)*6,-24-i*2,by+Math.sin(ph*1.5+i*1.7)*8);ctx.stroke()}
ctx.strokeStyle='#c9b98f';ctx.lineWidth=4.2;ctx.beginPath();ctx.moveTo(-3,-4);ctx.lineTo(-8+s*6,-6);ctx.moveTo(-3,4);ctx.lineTo(-8-s*6,6);ctx.stroke();
ctx.rotate(s*.07);
[-1,1].forEach(function(sd,k){var r=(k?s:-s)*(pc?7:3.5);ctx.strokeStyle='#d6c8a2';ctx.lineWidth=3.4;ctx.beginPath();ctx.moveTo(3,sd*9);ctx.lineTo(13+r,sd*9.5);ctx.lineTo(22+r,sd*(pc?10:6));ctx.stroke();
if(pc){ctx.save();ctx.translate(22+r,sd*10);ctx.rotate(sd*(.5+s*.5*(k?1:-1)));ctx.fillStyle='#8a8f94';ctx.fillRect(0,-4,16,8);ctx.fillStyle='#d8dde0';ctx.fillRect(0,-4,16,2);ctx.fillStyle='#5a3a1a';ctx.fillRect(-7,-2,8,4);ctx.fillStyle='#8a1010';ctx.fillRect(10,-1,4,3);ctx.restore()}
else{ctx.strokeStyle='#8a7a50';ctx.lineWidth=1.2;for(var f=-1;f<=1;f++){ctx.beginPath();ctx.moveTo(22+r,sd*6);ctx.lineTo(27+r,sd*6+f*2);ctx.stroke()}}});
ctx.fillStyle='#cdbf98';ctx.beginPath();ctx.ellipse(0,0,8,10,0,0,6.283);ctx.fill();
ctx.strokeStyle='#9a8a62';ctx.lineWidth=1.2;for(i=-3;i<=3;i++){ctx.beginPath();ctx.moveTo(-6,i*2.8);ctx.lineTo(6,i*2.8+(i%2?1.5:-1.5));ctx.stroke()}
ctx.fillStyle='rgba(90,30,20,.55)';ctx.beginPath();ctx.ellipse(-1,3,3,2.5,0,0,6.283);ctx.fill();
ctx.fillStyle='#d9ccaa';ctx.beginPath();ctx.arc(10,0,5.5,0,6.283);ctx.fill();
ctx.strokeStyle='#9a8a62';ctx.lineWidth=1;for(i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(7,i*2);ctx.lineTo(14,i*2+1);ctx.stroke()}
if(pha){ctx.fillStyle='#e8c24a';ctx.beginPath();ctx.moveTo(4,-10);ctx.lineTo(17,-4);ctx.lineTo(17,4);ctx.lineTo(4,10);ctx.lineTo(-5,7);ctx.lineTo(-5,-7);ctx.closePath();ctx.fill();
ctx.fillStyle='#2a5aa0';for(i=-3;i<=3;i++)ctx.fillRect(-4,i*2.6-.6,19,1.3);
ctx.fillStyle='#f0d070';ctx.beginPath();ctx.arc(10,0,4.6,0,6.283);ctx.fill();
ctx.strokeStyle='#e8c24a';ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(4,13);ctx.lineTo(30,13);ctx.stroke();ctx.beginPath();ctx.arc(33,13,3.4,0,6.283);ctx.stroke();ctx.beginPath();ctx.moveTo(30,13);ctx.lineTo(36,13);ctx.moveTo(33,16.4);ctx.lineTo(33,21);ctx.stroke()}
ctx.fillStyle='#000';ctx.beginPath();ctx.arc(12,-2,1.7,0,6.283);ctx.arc(12,2,1.7,0,6.283);ctx.fill();
ctx.fillStyle=pha?'rgba(90,190,255,.95)':'rgba(220,255,90,.95)';ctx.beginPath();ctx.arc(12.4,-2,.9,0,6.283);ctx.arc(12.4,2,.9,0,6.283);ctx.fill();
ctx.restore();
}
function drawWolf(o,x,y){
var ph=o.ph,s=Math.sin(ph*1.5),j=Math.abs(Math.sin(ph*2))*4,i;
ctx.save();ctx.translate(x,y);ctx.rotate(o.fa);ctx.scale(o.sc,o.sc);ctx.lineCap='round';ctx.lineJoin='round';
ctx.strokeStyle='#2a1f1a';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-8,-5);ctx.lineTo(-13+s*7,-9);ctx.lineTo(-17+s*8,-7);ctx.moveTo(-8,5);ctx.lineTo(-13-s*7,9);ctx.lineTo(-17-s*8,7);ctx.stroke();
ctx.strokeStyle='#3a2a22';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-12,0);ctx.quadraticCurveTo(-22,s*6,-30,-s*8);ctx.stroke();
ctx.fillStyle='#4a3a30';ctx.beginPath();ctx.ellipse(-2,0,13,9,0,0,6.283);ctx.fill();
ctx.strokeStyle='#2a1f1a';ctx.lineWidth=1.4;for(i=-4;i<=4;i++){ctx.beginPath();ctx.moveTo(-6+i*2.5,-8);ctx.lineTo(-8+i*2.5,-12-Math.abs(s));ctx.moveTo(-6+i*2.5,8);ctx.lineTo(-8+i*2.5,12+Math.abs(s));ctx.stroke()}
[-1,1].forEach(function(sd,k){var r=(k?s:-s)*6;ctx.strokeStyle='#3a2a22';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(6,sd*8);ctx.lineTo(14+r,sd*11);ctx.lineTo(22+r,sd*7);ctx.stroke();ctx.strokeStyle='#e8e0d0';ctx.lineWidth=1.6;for(var f=-1;f<=1;f++){ctx.beginPath();ctx.moveTo(22+r,sd*7);ctx.lineTo(29+r,sd*7+f*3);ctx.stroke()}});
ctx.fillStyle='#5a4638';ctx.beginPath();ctx.ellipse(13,0,8,6,0,0,6.283);ctx.fill();ctx.beginPath();ctx.ellipse(21,0,6,3.8,0,0,6.283);ctx.fill();
ctx.beginPath();ctx.moveTo(8,-5);ctx.lineTo(7,-11);ctx.lineTo(13,-6);ctx.fill();ctx.beginPath();ctx.moveTo(8,5);ctx.lineTo(7,11);ctx.lineTo(13,6);ctx.fill();
ctx.fillStyle='#2a0a0a';ctx.beginPath();ctx.moveTo(19,-1);ctx.lineTo(28,-j-1);ctx.lineTo(28,j+1);ctx.lineTo(19,1);ctx.fill();
ctx.fillStyle='#fff';for(i=0;i<4;i++){ctx.fillRect(21+i*1.8,-j*.6-1.6,1,2.2);ctx.fillRect(21+i*1.8,j*.6-.6,1,2.2)}
ctx.fillStyle='rgba(255,60,30,.3)';ctx.beginPath();ctx.arc(15,-3,4,0,6.283);ctx.arc(15,3,4,0,6.283);ctx.fill();ctx.fillStyle='#ff3a1a';ctx.beginPath();ctx.arc(15,-3,1.6,0,6.283);ctx.arc(15,3,1.6,0,6.283);ctx.fill();
ctx.restore();
}
function hall(o){return o.y<800?'N':(o.x<800?'W':(o.x>1200?'E':'B'))}
function addBul(x,y,a,dmg,own,k){if(own===-1&&goldenAppleT>0)dmg*=10;var sp=k==='a'?900:(k==='cb'||k==='cbf')?840:k==='bz'?680:720,off=Math.min(24,Math.max(4,rayLen(x,y,a,28)-6));bul.push({x:x+Math.cos(a)*off,y:y+Math.sin(a)*off,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,dmg:dmg,own:own,k:k,life:k==='bz'?1.6:(k==='a'||k==='f')?0.9:(k==='cb'||k==='cbf')?0.85:0.7})}
function addAllyShot(i,n){if(i<0)return;var a=allies[i];a.shots=(a.shots||0)+(n||1);var nl=Math.min(10,1+Math.floor(a.shots/12));if(nl>a.lv){a.lv=nl;if(nl===10){fx.push({x:a.x,y:a.y,t:.75,c:'190,230,255'});ex.push({x:a.x,y:a.y,t:.6,r:80,c:'140,210,255'});zap(5);say('Ally '+(i+1)+' MAX Lv 10: Hitman Magnum Sniper!')}else if(nl===4){fx.push({x:a.x,y:a.y,t:.6,c:'255,190,60'});ex.push({x:a.x,y:a.y,t:.45,r:60,c:'255,160,40'});zap(5);say('Ally '+(i+1)+' Lv 4: Cowboy Shotgunner!')}else say('Ally '+(i+1)+' Lv '+nl+'!')}}
function addKill(i){if(i<0)return;var a=allies[i];a.kills++;addAllyShot(i,3)}
function fire2(){
if(state!=='play'||phase!==2)return;if(taiActive){taiStrike();return}if(kat){slash();return}if(cd2>0)return;
var w=WP[wcur],a=aim();cd2=w.cd;flash=.06;if(w.hyp){hypno(a);return}if(w.bow){bowShot(a);return}if(w.snp){sniper(a);return}
for(var i=0;i<w.pel;i++){if(w.par){var lo=(i-(w.pel-1)/2)*w.par;addBul(p.x-Math.sin(a)*lo,p.y+Math.cos(a)*lo,a+rnd(-.012,.012),w.dmg,-1)}else{var off=w.pel>1?(i-(w.pel-1)/2)*w.sp:rnd(-w.sp,w.sp);addBul(p.x,p.y,a+off,w.dmg,-1)}}
shot(wcur,1);
}
function spawnMon(ty,pos){
var n=wv.n,d=MT[ty],e=(pos&&!inRoom(pos.x,pos.y))?pos:ENDS[ri(3)],sx=e.x+rnd(-50,50),sy=e.y+rnd(-50,50);if(inRoom(sx,sy)){var fb=ENDS[ri(3)];sx=fb.x+rnd(-35,35);sy=fb.y+rnd(-35,35)}
var hf=1+(Math.min(n,20)-1)*.22+Math.max(0,n-20)*.12+(n>30?(n-30)*.45:0),o={x:sx,y:sy,t:ty,ph:rnd(0,6),fa:0,hurt:0,cdm:0,stun:0};
o.hp=o.mhp=Math.round(d.hp*hf*(n>30?1.6:1));o.sp=d.sp*(1+(n-1)*.02+(n>30?.12:0));o.dmg=Math.round(d.dmg*(1+(n-1)*.06)*(n>30?1.45:1));o.sc=d.sc*(n>30&&!d.boss?1.15:1);o.coin=Math.round(d.coin*(1+n*.05));
o.kn=d.kn||1;o.rg=d.rg||0;o.bw=d.bw||1;o.pl=d.pl||0;o.stat=d.stat||0;o.boss=d.boss||0;o.udm=d.udm||1;o.df=(d.boss?.5:1)*(n>30?.65:1);o.w=rnd(0,6.28);
if(ty==='kg'){o.lane=e.lane||0;o.half=false;o.sum=3;o.dth=o.mhp*.01}else if(ty==='ph'||ty==='ak'){o.lane=e.lane||0;o.half=false}
mons.push(o);
}
function showVictoryComic(){
state='end';clearInputs();shopEl.classList.add('hide');rbEl.classList.add('hide');orpEl.classList.add('hide');fireBtn.classList.add('hide');$('mapb').classList.add('hide');
endCineStart();zap(5);
}
var endCineEl=null,endCineT=[],endCineS=0,endCineL=0,endCineTy=null,endCineDone=true,endCineKey=null;
function ecMan(x,y,s,body,hair,arms,extra){return '<g transform="translate('+x+' '+y+') scale('+s+')"><rect x="-6" y="-16" width="12" height="20" rx="5" fill="'+body+'"/><circle cy="-22" r="6.2" fill="#c99a76"/><path d="M-6.4-23a6.4 6.4 0 0 1 12.8 0c-3-3-9-3-12.8 0z" fill="'+hair+'"/><path d="M-6-12L'+(arms?'-14 -30':'-12 -2')+'M6-12L'+(arms?'14 -30':'12 -2')+'" stroke="'+body+'" stroke-width="4" stroke-linecap="round"/><path d="M-3 4v10M3 4v10" stroke="#17110d" stroke-width="4" stroke-linecap="round"/>'+(extra||'')+'</g>'}
function ecStars(n,h){var o='',i;for(i=0;i<n;i++)o+='<circle cx="'+((i*97)%400)+'" cy="'+((i*53)%h)+'" r="'+(.5+(i%3)*.4)+'" fill="#fff" opacity="'+(.3+(i%4)*.15)+'"/>';return o}
var ENDCINE=[
{l:[['','Wave forty. The Purple Abyss Lord rose from the dark one last time.'],['You','"This ends tonight."'],['','One slash. That was all it took.']],
art:function(){return '<svg viewBox="0 40 400 170" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="ecA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#12040a"/><stop offset=".7" stop-color="#4a0f22"/><stop offset="1" stop-color="#1a0a10"/></linearGradient></defs><rect width="400" height="225" fill="url(#ecA)"/><circle cx="320" cy="42" r="22" fill="#e8c8c8" opacity=".85"/>'+ecStars(40,90)+'<path d="M0 190q60-14 120-4t140-6 140 6v39H0z" fill="#0a0407"/><g class="ec-lord"><path d="M255 190l-8-70 14-28-6-26 22 14 20-14-6 26 14 28-8 70z" fill="#3a2468" stroke="#6a45b0" stroke-width="2"/><path d="M247 96l-18-26M293 96l18-26" stroke="#4a2f80" stroke-width="6" stroke-linecap="round"/><circle cx="268" cy="82" r="3" fill="#ff46c8"/><circle cx="280" cy="82" r="3" fill="#ff46c8"/><path d="M262 120h24" stroke="#a070ff" stroke-width="3"/></g><g class="ec-hero">'+ecMan(120,170,1.6,'#2e4a3a','#2a1a10',true,'<path d="M12-28L40-60" stroke="#e6edf2" stroke-width="3" stroke-linecap="round"/>')+'</g><path class="ec-draw" d="M150 150L345 55" stroke="#ff3b30" stroke-width="7" stroke-linecap="round" fill="none"/><path class="ec-draw" d="M150 150L345 55" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/></svg><div class="ec-flash1"></div>'}},
{l:[['','The screaming in the corridors stopped.'],['','Forty waves. Forty nights. And then... silence.']],
art:function(){var o='',i;for(i=0;i<34;i++)o+='<circle class="ec-ash" style="animation-delay:'+((i%9)*.55)+'s;animation-duration:'+(4+(i%5))+'s" cx="'+((i*61)%400)+'" cy="-6" r="'+(1+(i%3)*.8)+'" fill="#b8b0c8"/>';return '<svg viewBox="0 40 400 170" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="ecB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05070e"/><stop offset="1" stop-color="#1a2233"/></linearGradient></defs><rect width="400" height="225" fill="url(#ecB)"/>'+ecStars(60,110)+'<path d="M0 185h400v40H0z" fill="#0b0e14"/><path d="M60 185v-40h30v40M310 185v-40h30v40M150 185v-22h100v22" fill="#1a2028" stroke="#2c3644" stroke-width="2"/><g opacity=".9">'+ecMan(200,185,1.4,'#2e4a3a','#2a1a10',false)+'</g>'+o+'</svg><div class="ec-big">40 / 40<span>WAVES CLEARED</span></div>'}},
{l:[['Ally','"We did it, Boss! Not a single monster left standing!"'],['You','"Reload. Rest. Nobody gets past this base."']],
art:function(){var o='',cols=['#3b5a78','#5c361c','#14171c','#6a2a5a','#2a5a4a','#7a6a2a'],i;for(i=0;i<6;i++)o+='<g class="ec-jump" style="animation-delay:'+(i*.18)+'s">'+ecMan(50+i*58,176,1.25,cols[i],i%2?'#4a2c16':'#17110d',true)+'</g>';return '<svg viewBox="0 40 400 170" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="ecC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a5a"/><stop offset=".6" stop-color="#e0703a"/><stop offset="1" stop-color="#ffb86a"/></linearGradient></defs><rect width="400" height="225" fill="url(#ecC)"/><circle cx="200" cy="150" r="46" fill="#ffd98a" opacity=".5"/><path d="M0 178h400v47H0z" fill="#3a3f48"/><path d="M0 178h400" stroke="#1a1d22" stroke-width="3"/>'+o+'<text x="200" y="64" text-anchor="middle" font-size="22" font-weight="900" fill="#ffe853" stroke="#111" stroke-width="1" class="ec-pulse">★ VICTORY! ★</text></svg>'}},
{l:[['','For the first time in forty nights, the sky began to burn gold.'],['','The sun was coming up.']],
art:function(){return '<svg viewBox="0 40 400 170" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="ecD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1840"/><stop offset="1" stop-color="#3a3a6a"/></linearGradient><linearGradient id="ecD2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5aa8e0"/><stop offset=".6" stop-color="#ffb870"/><stop offset="1" stop-color="#ff8a4a"/></linearGradient><radialGradient id="ecD3" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6c0"/><stop offset="1" stop-color="#ffd24a" stop-opacity="0"/></radialGradient></defs><rect width="400" height="225" fill="url(#ecD2)"/><rect class="ec-night" width="400" height="225" fill="url(#ecD)"/><g class="ec-sun"><circle cx="200" cy="150" r="70" fill="url(#ecD3)"/><circle cx="200" cy="150" r="26" fill="#fff2a8"/></g><path d="M0 190h400v35H0z" fill="#2a3a2a"/><path d="M70 190v-36h40v36M290 190v-36h40v36M130 190v-26h140v26" fill="#4a545e" stroke="#1a1d22" stroke-width="2.5"/><path d="M130 164h140" stroke="#2a3038" stroke-width="3"/><path d="M90 154v-18l16 6-16 6M310 154v-18l16 6-16 6" fill="#d33a3a" stroke="#111" stroke-width="1.5" class="ec-flag"/>'+ecMan(200,164,1.1,'#2e4a3a','#2a1a10',true)+'</svg>'}},
{l:[['Wife','"You came home. You really came home."'],['You','"I told you. I never looked back."']],
art:function(){var o='',i;for(i=0;i<7;i++)o+='<path class="ec-heart" style="animation-delay:'+(2.6+i*.35)+'s;transform:translateX('+((i%4-1.5)*18)+'px)" d="M200 120c-8-9-20-1-12 9l12 11 12-11c8-10-4-18-12-9z" fill="#ff5a7a"/>';return '<svg viewBox="0 40 400 170" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="ecE" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffcf9a"/><stop offset="1" stop-color="#ff9a6a"/></linearGradient></defs><rect width="400" height="225" fill="url(#ecE)"/><circle cx="330" cy="60" r="26" fill="#fff2a8" opacity=".9"/><path d="M0 185h400v40H0z" fill="#6b8e4e"/><path d="M40 185v-60l30-14 30 14v60z" fill="#a88a6a" stroke="#5a4028" stroke-width="2"/><rect x="62" y="150" width="16" height="35" fill="#5a3a22"/><g class="ec-hero2">'+ecMan(235,184,1.9,'#2e4a3a','#2a1a10',false)+'</g><g class="ec-wife">'+ecMan(165,184,1.8,'#e86a9a','#4a2412',true,'<path d="M-6.4-22q-6 14-2 26M6.4-22q6 14 2 26" stroke="#4a2412" stroke-width="3" fill="none"/>')+'</g>'+o+'</svg>'}},
{final:true,l:[],art:function(){return '<svg viewBox="0 40 400 170" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="ecF" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#2a1a10"/><stop offset="1" stop-color="#050406"/></radialGradient></defs><rect width="400" height="225" fill="url(#ecF)"/>'+ecStars(70,225)+'</svg><div class="ec-title"><h1>DON’T LOOK BACK</h1><h2>Huwag Kang Lumingon</h2><div class="ec-stat"><span>Waves cleared</span><b>40 / 40</b></div><div class="ec-stat"><span>Coins on hand</span><b>'+Math.floor(coins)+'</b></div><p>The base stands. The sun is up. Everyone you love is home.</p><p class="ec-sub">Stay out of the dark.</p><button class="ec-fin">Finish &amp; Victory Screen</button></div>'}}
];
function endCineStop(){endCineT.forEach(clearTimeout);endCineT=[];if(endCineTy){clearInterval(endCineTy);endCineTy=null}if(endCineKey){removeEventListener('keydown',endCineKey,true);endCineKey=null}if(endCineEl){if(endCineEl.parentNode)endCineEl.parentNode.removeChild(endCineEl);endCineEl=null}}
function endCineLine(){var sc=ENDCINE[endCineS],ln=sc.l[endCineL],who=endCineEl.querySelector('.ec-who'),tx=endCineEl.querySelector('.ec-txt'),i=0;if(endCineTy)clearInterval(endCineTy);who.textContent=ln[0];who.style.display=ln[0]?'block':'none';tx.textContent='';tx.className='ec-txt'+(ln[0]?'':' nar');endCineDone=false;endCineTy=setInterval(function(){i++;tx.textContent=ln[1].slice(0,i);if(i>=ln[1].length){clearInterval(endCineTy);endCineTy=null;endCineDone=true;endCineT.push(setTimeout(endCineNext,2600))}},28)}
function endCineShow(n){endCineT.forEach(clearTimeout);endCineT=[];if(endCineTy){clearInterval(endCineTy);endCineTy=null}endCineS=n;endCineL=0;var sc=ENDCINE[n],st=endCineEl.querySelector('.ec-stage'),box=endCineEl.querySelector('.ec-box'),ctl=endCineEl.querySelector('.ec-ctl'),dots=endCineEl.querySelector('.ec-dots'),h='',i;st.innerHTML=sc.art();st.className='ec-stage ec-s'+n+' ec-in';for(i=0;i<ENDCINE.length;i++)h+='<i'+(i<=n?' class="on"':'')+'></i>';dots.innerHTML=h;zap(sc.final?5:1);
if(sc.final){box.style.display='none';ctl.style.display='none';var fb=st.querySelector('.ec-fin');fb.addEventListener('click',function(e){e.stopPropagation();endCineStop();$('comic').classList.add('hide');end2(true)})}else{box.style.display='block';ctl.style.display='flex';endCineLine()}}
function endCineNext(){if(!endCineEl)return;var sc=ENDCINE[endCineS];if(sc.final)return;endCineT.forEach(clearTimeout);endCineT=[];if(!endCineDone){if(endCineTy){clearInterval(endCineTy);endCineTy=null}endCineEl.querySelector('.ec-txt').textContent=sc.l[endCineL][1];endCineDone=true;endCineT.push(setTimeout(endCineNext,1800));return}
if(endCineL<sc.l.length-1){endCineL++;endCineLine();return}
var st=endCineEl.querySelector('.ec-stage'),nx=endCineS+1;st.classList.add('ec-out');endCineT.push(setTimeout(function(){if(endCineEl)endCineShow(nx)},520))}
function endCineStart(){endCineStop();var el=document.createElement('div');el.id='endc';el.innerHTML='<div class="ec-stage"></div><div class="ec-bar t"></div><div class="ec-bar b"></div><div class="ec-dots"></div><div class="ec-box"><div class="ec-who"></div><div class="ec-txt"></div></div><div class="ec-ctl"><button class="ec-skip">Skip ⏭</button><button class="ec-next">Next ▶</button></div>';document.body.appendChild(el);endCineEl=el;
el.addEventListener('pointerdown',function(e){e.stopPropagation()});el.addEventListener('click',function(e){var t=e.target;if(t.closest&&t.closest('.ec-skip')){endCineShow(ENDCINE.length-1);return}if(t.closest&&t.closest('.ec-fin'))return;endCineNext()});
endCineKey=function(e){e.stopImmediatePropagation();if(e.key===' '||e.key==='Enter'||e.key==='ArrowRight'){e.preventDefault();endCineNext()}};addEventListener('keydown',endCineKey,true);endCineShow(0)}
$('cmcont').addEventListener('click',function(){$('comic').classList.add('hide');end2(true)});
function end2(w){end(w);$('t').textContent=w?'Your team won.':'You fell.';$('d').textContent=w?'The boss has fallen. The facility is quiet... for now.':'You did not survive past wave '+wv.n+'.';shopEl.classList.add('hide')}
var wife={x:972,y:1332,fa:0,idx:0,dlgT:0,heartT:0,act:'',actT:0,actDur:0,sx:972,sy:1332,inBed:false},sleepT=0,inBed=false,roomHealT=0,BED={x:901,y:1398},romFx=[];
var WIFE_LINES=[
"I am right here waiting for you. Whenever you get hurt, come inside and rest so you can heal up.",
"Please be careful out there! Repair the walls with R when they break, and use your coins at the shop to buy stronger weapons.",
"You already survived the dark maze to get here. I know you are strong enough to beat all 40 waves!",
"If the monsters get too close, fall back to the base and let your guards, archers, and allies help you.",
"Come over here if you want a hug or a kiss, or let's cuddle in bed together—I'll stay in bed until you press X or C to get up!"
];
function showWifeMsg(txt,dur){
wife.dlgT=dur||5.5;
var wd=$('wdlg'),wt=$('wdlgt');
if(wd&&wt){wt.textContent='“'+txt+'”';wd.classList.remove('hide')}
}
function spawnHearts(cx,cy,cnt,spread){
var sp=spread||22;
for(var i=0;i<(cnt||8);i++){
var a=rnd(0,6.283),d=rnd(4,sp);
romFx.push({x:cx+Math.cos(a)*d*0.5,y:cy+Math.sin(a)*d*0.3-8,vx:Math.cos(a)*rnd(10,32),vy:-rnd(22,52),s:rnd(4.5,8.5),t:rnd(1.1,1.8),mt:1.8,c:i%2?'255,105,150':'255,175,195'});
}
}
function spawnKissBurst(cx,cy){
fx.push({x:cx,y:cy,t:.55,c:'255,130,175'});
spawnHearts(cx,cy,14,28);
for(var i=0;i<14;i++){
var a=i*(6.283/14)+rnd(-.2,.2),v=rnd(28,85);
romFx.push({x:cx,y:cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v-10,s:rnd(3.5,6.5),t:rnd(.8,1.3),mt:1.3,c:'255,90,145'});
}
}
function talkWife(){
aff.talkT=2.6;
var line=WIFE_LINES[wife.idx%WIFE_LINES.length];
wife.idx++;wife.heartT=1.8;
spawnHearts(wife.x,wife.y-10,5,16);
showWifeMsg(line,6.5);
ding();
}
function hugWife(){
if(!(inBed||sleepT>0)&&wife.act==='hug'&&wife.actT>.6)return;
if(inBed||sleepT>0){
wife.act='cuddle';wife.actT=2.8;wife.actDur=2.8;wife.heartT=2.8;
hpv=Math.min(1000,hpv+150);
p.x=888;p.y=1392;wife.x=910;wife.y=1392;
spawnHearts(899,1386,12,24);
fx.push({x:899,y:1392,t:.45,c:'255,165,195'});
pops.push({x:899,y:1368,t:1.2,txt:'+150 HP (Cuddling)',c:'255,155,185',s:1.1});
showWifeMsg("Mmm... holding you right here in bed feels so warm and safe.",5.0);
ding();
return;
}
var ang=Math.atan2(p.y-wife.y,p.x-wife.x);
affGo(wife.x+Math.cos(ang)*10,wife.y+Math.sin(ang)*10);
wife.fa=Math.atan2(p.y-wife.y,p.x-wife.x);
wife.act='hug';wife.actT=3.0;wife.actDur=3.0;wife.heartT=3.0;
hpv=Math.min(1000,hpv+150);
var mx=(p.x+wife.x)/2,my=(p.y+wife.y)/2;
spawnHearts(mx,my,12,24);
fx.push({x:mx,y:my,t:.5,c:'255,165,195'});
pops.push({x:mx,y:my-24,t:1.2,txt:'+150 HP (Warm Hug)',c:'255,155,185',s:1.1});affLater('hug');
showWifeMsg("I'm holding you tight. Take a deep breath—you're safe here with me.",5.0);
ding();
}
function kissWife(){
if(!(inBed||sleepT>0)&&wife.act==='kiss'&&wife.actT>.6)return;
if(inBed||sleepT>0){
wife.act='kiss';wife.actT=2.4;wife.actDur=2.4;wife.heartT=2.6;
hpv=Math.min(1000,hpv+250);
p.x=890;p.y=1392;wife.x=908;wife.y=1392;
spawnKissBurst(899,1384);
pops.push({x:899,y:1366,t:1.2,txt:'+250 HP (Sweet Kiss)',c:'255,110,150',s:1.15});
showWifeMsg("Mwah! Stay right here and cuddle with me as long as you want.",5.0);
ding();
return;
}
var ang=Math.atan2(p.y-wife.y,p.x-wife.x);
affGo(wife.x+Math.cos(ang)*8.5,wife.y+Math.sin(ang)*8.5);
wife.fa=Math.atan2(p.y-wife.y,p.x-wife.x);
wife.act='kiss';wife.actT=2.4;wife.actDur=2.4;wife.heartT=2.6;
hpv=Math.min(1000,hpv+250);
var mx=(p.x+wife.x)/2,my=(p.y+wife.y)/2;
affLater('kiss');
pops.push({x:mx,y:my-26,t:1.2,txt:'+250 HP (Sweet Kiss)',c:'255,110,150',s:1.15});
showWifeMsg("Mwah! Come back to me alive after every wave, okay? I love you!",5.0);
ding();
}
function sleepBed(){
if(inBed||sleepT>0){
wife.act='cuddle';wife.actT=2.8;wife.actDur=2.8;wife.heartT=2.8;
hpv=1000;
p.x=888;p.y=1392;wife.x=910;wife.y=1392;
spawnHearts(899,1386,12,24);
fx.push({x:899,y:1392,t:.5,c:'255,175,195'});
showWifeMsg("I'm staying right here in bed with you until you decide to get up. Press [X] or [C] to get out of bed.",5.5);
ding();
return;
}
inBed=true;
sleepT=3.2;
wife.inBed=true;
wife.act='sleep';wife.actT=3.2;wife.actDur=3.2;wife.heartT=3.2;
hpv=1000;
spawnHearts(899,1386,14,26);
fx.push({x:899,y:1392,t:.6,c:'255,175,195'});
showWifeMsg("Let's cuddle together in bed! I won't get up unless you cancel—press [X] or [C] whenever you're ready.",6.5);
say('Cuddling in bed with your wife! She will stay in bed until you cancel ([X] or [C]).');
ding();
}
function cancelBed(){
if(!inBed&&sleepT<=0&&!wife.inBed)return;
inBed=false;
sleepT=0;
wife.inBed=false;
wife.act='';wife.actT=0;
wfGetUp();
p.x=954;p.y=1392;
showWifeMsg("Whenever you want to cuddle or rest again, just come back to bed with me!",4.5);
say('You and your wife got up from bed.');
ding();
}
// ---- Spouse affection prompt + touch buttons: F talk / G hug / H kiss / K cuddle on bed ----
var wprEl=$('wpr'),wtbEl=$('wtb'),wprMode='';
function wifeNear(){return Math.hypot(p.x-wife.x,p.y-wife.y)<76}
function wifeBedNear(){return Math.hypot(p.x-BED.x,p.y-BED.y)<78}
function wifeAct(k){
if(state!=='play'||phase!==2)return;
var inB=(inBed||sleepT>0),nw=wifeNear();
if(k==='f'){if(inB)sleepBed();else if(nw)talkWife();else if(wifeBedNear())sleepBed()}
else if(k==='g'){if(inB||nw)hugWife()}
else if(k==='h'){if(inB||nw)kissWife()}
else if(k==='k'){if(inB||nw||wifeBedNear())sleepBed()}
else if(k==='x'){if(inB||wife.inBed)cancelBed()}
}
[['wtF','f'],['wtG','g'],['wtH','h'],['wtK','k'],['wtX','x']].forEach(function(b){
var el=$(b[0]);
el.addEventListener('pointerdown',function(e){e.stopPropagation();e.preventDefault();wifeAct(b[1]);el.blur()});
});
wtbEl.addEventListener('pointerdown',function(e){e.stopPropagation()});
setInterval(function(){
var bed=(inBed||sleepT>0||wife.inBed),on=(state==='play'&&phase===2&&(bed||wifeNear())),mode=on?(bed?'bed':'near'):'';
if(mode===wprMode)return;
wprMode=mode;
if(!mode){wprEl.classList.add('hide');wtbEl.classList.add('hide');return}
if(mode==='bed'){wprEl.innerHTML='<b>[G]</b> Hug<i>·</i><b>[H]</b> Kiss<i>·</i><b>[K]</b> Cuddle<i>·</i><b>[X]</b> Get up';$('wtX').classList.remove('hide')}
else{wprEl.innerHTML='<b>[F]</b> Talk<i>·</i><b>[G]</b> Hug<i>·</i><b>[H]</b> Kiss<i>·</i><b>[K]</b> Cuddle on bed';$('wtX').classList.add('hide')}
wprEl.classList.remove('hide');wtbEl.classList.remove('hide');
},100);
// ---- Wall skills: <75% = 3 Cavalry, <25% = Legendary Cavalry (re-arm when healed back above the threshold) ----
// scale used: 1 meter = 40px, so a 3m push = 120px
var cavs=[],WALLN=['North','West','East'];
function cavHit(j,dm,push,ux,uy,stun,fire){var o=mons[j];if(!o)return;o.hp-=dm*(o.df||1);if(fire)o.gburn=Math.max(o.gburn||0,3);o.hurt=.15;if(push>0)shove(o,ux,uy,push,stun||.4);fx.push({x:o.x,y:o.y,t:.35,c:fire?'255,130,35':'170,205,255'});if(o.hp<=(o.dth||0))killMon(j,-1)}
function cavSpawn(bi,k){
var b=bars[bi],leg=(k==='leg'),ux=bi===0?0:(bi===1?-1:1),uy=bi===0?-1:0,px=-uy,py=ux,offs=leg?[0]:[-52,0,52];
offs.forEach(function(off){cavs.push({k:k,bi:bi,x:b.cx-ux*16+px*off,y:b.cy-uy*16+py*off,ux:ux,uy:uy,fa:Math.atan2(uy,ux),st:'charge',t:0,age:0,trav:0,L:leg?400:310,spd:leg?760:700,life:leg?10:5,hit:[],tr:[],ph:rnd(0,6),cd:.1,hs:.5,rt:0,sw:0,mv:true,tgt:null})});
fx.push({x:b.cx,y:b.cy,t:.6,c:leg?'255,215,90':'140,190,255'});

try{summonSfx(leg?3:2)}catch(e){}
}
function wallSkills(dt){
for(var i=0;i<bars.length;i++){var b=bars[i];if(b.k75===undefined){b.k75=true;b.k25=true}
var r=b.broken?0:b.hp/b.mhp;
if(dt>0){if(b.shcd>0)b.shcd-=dt;if(b.sh>0){b.sh-=dt;var hn=Math.min(3,Math.floor((6-Math.max(0,b.sh))/2)+1);while((b.shn||0)<hn){b.shn=(b.shn||0)+1;b.hp=Math.min(b.mhp,b.hp+b.mhp*.2);fx.push({x:b.cx,y:b.cy,t:.4,c:'120,230,255'})}if(b.sh<0)b.sh=0}else if(!b.broken&&r<.1&&!(b.shcd>0)){gateShieldOn(b)}}
if(b.broken&&!b.tw0){b.tw0=true;b.sh=0;torSpawn(i)}else if(!b.broken)b.tw0=false;
if(r>=.75)b.k75=true;
if(r>=.25)b.k25=true;
if(r<.25&&b.k25){b.k25=false;b.k75=false;cavSpawn(i,'leg')}
else if(r<.75&&b.k75){b.k75=false;cavSpawn(i,'cav')}
}
}
function cavDetonate(c,leg){var dm=leg?3500:2000,R=leg?250:180,j,o,d,ux,uy;bolts.push({x:c.x,y:c.y,t:.35,s:rnd(0,1000)});ex.push({x:c.x,y:c.y,t:.65,r:R+45,c:leg?'255,205,70':'150,210,255'});fx.push({x:c.x,y:c.y,t:.7,c:leg?'255,215,90':'170,220,255'});dsh=Math.max(dsh,.5);zap(6);for(j=mons.length-1;j>=0;j--){o=mons[j];if(o.hyp>0)continue;d=Math.hypot(o.x-c.x,o.y-c.y);if(d<R+6*o.sc){ux=d>1?(o.x-c.x)/d:0;uy=d>1?(o.y-c.y)/d:-1;o.hp-=dm*(o.df||1);o.hurt=.25;if(d>0)shove(o,ux,uy,leg?100:75,.6);fx.push({x:o.x,y:o.y,t:.4,c:leg?'255,200,70':'170,220,255'});if(o.hp<=(o.dth||0))killMon(j,-1)}}}
function cavStep(dt){
torStep(dt);
for(var i=cavs.length-1;i>=0;i--){
var c=cavs[i],leg=(c.k==='leg'),b=bars[c.bi],j,o,d,rx,ry;
c.age+=dt;c.ph+=dt*(c.st==='charge'?26:(c.mv?20:8));
for(j=0;j<c.tr.length;j++)c.tr[j].a-=dt*3.2;
while(c.tr.length&&c.tr[c.tr.length-1].a<=0)c.tr.pop();
if(c.sw>0)c.sw-=dt;
c.mv=false;
if(c.st==='charge'){
var mv=c.spd*dt;c.x+=c.ux*mv;c.y+=c.uy*mv;c.trav+=mv;c.mv=true;
c.tr.unshift({x:c.x,y:c.y,a:1});if(c.tr.length>10)c.tr.pop();
var R=leg?100:34;
for(j=mons.length-1;j>=0;j--){o=mons[j];if(o.hyp>0||c.hit.indexOf(o)>=0)continue;d=Math.hypot(o.x-c.x,o.y-c.y);if(d<R+6*o.sc){c.hit.push(o);cavHit(j,leg?420+wv.n*20:130+wv.n*7,120,c.ux,c.uy,.9,leg)}}
if(c.trav>=c.L){
c.st='fight';c.t=0;c.cd=.1;c.hs=.5;
if(leg){fx.push({x:c.x,y:c.y,t:.7,c:'255,215,90'});for(j=mons.length-1;j>=0;j--){o=mons[j];if(o.hyp>0)continue;d=Math.hypot(o.x-c.x,o.y-c.y);if(d<200+6*o.sc){rx=d>1?(o.x-c.x)/d:c.ux;ry=d>1?(o.y-c.y)/d:c.uy;cavHit(j,200+wv.n*10,120,rx,ry,.8,leg)}}}
}
}else if(c.st==='fight'){
c.t+=dt;
c.au=(c.au||0)-dt;if(c.au<=0){c.au=.5;var AR=leg?140:70,AD=leg?60+wv.n*4:25+wv.n*2;for(j=mons.length-1;j>=0;j--){o=mons[j];if(o.hyp>0)continue;if(Math.hypot(o.x-c.x,o.y-c.y)<AR+6*o.sc)cavHit(j,AD,0,0,0,0,leg)}}
if(c.t>=c.life){c.st='out';c.t=0}
else{
c.rt-=dt;
if(!c.tgt||c.rt<=0||mons.indexOf(c.tgt)<0){
c.rt=.5;c.tgt=null;var lim=leg?520:460,bd=1e9;
for(j=0;j<mons.length;j++){o=mons[j];if(o.hyp>0)continue;if(Math.hypot(o.x-b.cx,o.y-b.cy)>lim)continue;d=Math.hypot(o.x-c.x,o.y-c.y);if(d<bd){bd=d;c.tgt=o}}
}
var reach=leg?58:30;
if(c.tgt){
o=c.tgt;var dx=o.x-c.x,dy=o.y-c.y;d=Math.hypot(dx,dy)||1;c.fa=Math.atan2(dy,dx);reach+=6*o.sc;
if(d>reach){var sp=(leg?360:320)*dt;c.x+=dx/d*sp;c.y+=dy/d*sp;c.mv=true;c.tr.unshift({x:c.x,y:c.y,a:.7});if(c.tr.length>8)c.tr.pop()}
}
c.cd-=dt;
if(leg){
if(c.cd<=0){var hits=0;for(j=mons.length-1;j>=0;j--){o=mons[j];if(o.hyp>0)continue;d=Math.hypot(o.x-c.x,o.y-c.y);if(d<88+6*o.sc){rx=d>1?(o.x-c.x)/d:Math.cos(c.fa);ry=d>1?(o.y-c.y)/d:Math.sin(c.fa);hits++;cavHit(j,260+wv.n*16,60,rx,ry,.35,leg)}}if(hits>0){c.cd=.38;c.sw=.25;fx.push({x:c.x,y:c.y,t:.3,c:'255,225,120'})}}
c.hs-=dt;
if(c.hs<=0){c.hs=1.4;for(j=mons.length-1;j>=0;j--){o=mons[j];if(o.hyp>0)continue;if(Math.hypot(o.x-c.x,o.y-c.y)<480)cavHit(j,140+wv.n*9,0,0,0,0,leg)}}
}else if(c.tgt&&c.cd<=0){
o=c.tgt;d=Math.hypot(o.x-c.x,o.y-c.y);
if(d<30+6*o.sc+8){c.cd=.55;c.sw=.22;j=mons.indexOf(o);if(j>=0)cavHit(j,160+wv.n*12,45,(o.x-c.x)/(d||1),(o.y-c.y)/(d||1),.3,leg)}
}
}
}else{
c.t+=dt;
if(c.t>=.5){cavDetonate(c,leg);fx.push({x:c.x,y:c.y,t:.5,c:leg?'255,215,90':'140,190,255'});cavs.splice(i,1)}
}
}
}
function cavAura(c,leg,al){
var tt=performance.now()/1000,R=leg?140:70,pl=.5+.5*Math.sin(tt*5+c.ph*.1),rgb=leg?'255,215,90':'140,190,255',k,a,fl;
ctx.save();ctx.globalAlpha=al;
var gr=ctx.createRadialGradient(c.x,c.y,R*.15,c.x,c.y,R);gr.addColorStop(0,'rgba('+rgb+','+(.22+.1*pl)+')');gr.addColorStop(1,'rgba('+rgb+',0)');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(c.x,c.y,R,0,6.283);ctx.fill();
ctx.strokeStyle='rgba('+rgb+','+(.4+.3*pl)+')';ctx.lineWidth=leg?2.4:1.8;ctx.setLineDash([9,7]);ctx.lineDashOffset=-tt*40;ctx.beginPath();ctx.arc(c.x,c.y,R*(.82+.1*pl),0,6.283);ctx.stroke();ctx.setLineDash([]);
ctx.strokeStyle='rgba('+rgb+','+(.2+.2*(1-pl))+')';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(c.x,c.y,R*(.5+.5*((tt*.9+c.ph*.05)%1)),0,6.283);ctx.stroke();
for(k=0;k<(leg?12:7);k++){a=tt*(1.4+k*.07)+k*(6.283/(leg?12:7));fl=(tt*1.3+k*.37)%1;ctx.fillStyle='rgba('+(leg?'255,235,150':'200,225,255')+','+(.75*(1-fl))+')';ctx.beginPath();ctx.arc(c.x+Math.cos(a)*R*.7,c.y+Math.sin(a)*R*.7-fl*18,(leg?3:2.2)*(1-fl*.6),0,6.283);ctx.fill()}
ctx.restore()}
// ---- Gate shield (below 10%: 6s shield, 3 heals, 25s cooldown) + Tornado when a gate breaks (throws enemies 5m = 200px) ----
var tors=[];
function gateShieldOn(b){b.sh=6;b.shn=0;b.shcd=25;fx.push({x:b.cx,y:b.cy,t:.6,c:'120,230,255'});try{summonSfx(2)}catch(e){}}
function torSpawn(bi){var b=bars[bi],ux=bi===0?0:(bi===1?-1:1),uy=bi===0?-1:0;tors.push({bi:bi,x:b.cx+ux*20,y:b.cy+uy*20,ux:ux,uy:uy,trav:0,L:300,spd:480,age:0,out:0,hit:[],ph:0});fx.push({x:b.cx,y:b.cy,t:.6,c:'200,230,255'});try{summonSfx(2)}catch(e){}}
function torStep(dt){
var i,j,o,d,t;
for(j=mons.length-1;j>=0;j--){o=mons[j];if(o.tw){var mv=Math.min(o.tw.left,333*dt);moveSafe(o,o.tw.ux*mv,o.tw.uy*mv,Math.min(16,7*o.sc),true);o.tw.left-=mv;o.stun=Math.max(o.stun||0,.15);o.spn=.12;if(o.tw.left<=.5){o.tw=null;o.stun=Math.max(o.stun||0,.6)}}else if(o.spn>0)o.spn-=dt}
for(i=tors.length-1;i>=0;i--){t=tors[i];t.age+=dt;t.ph+=dt*14;
if(t.out>0){t.out+=dt;if(t.out>=.5)tors.splice(i,1);continue}
var m=t.spd*dt;t.x+=t.ux*m;t.y+=t.uy*m;t.trav+=m;
for(j=mons.length-1;j>=0;j--){o=mons[j];if(o.hyp>0||o.tw||t.hit.indexOf(o)>=0)continue;d=Math.hypot(o.x-t.x,o.y-t.y);if(d<62+6*o.sc){t.hit.push(o);var rx=o.x-t.x,ry=o.y-t.y,rl=Math.hypot(rx,ry)||1,dx=t.ux*.85+rx/rl*.25,dy=t.uy*.85+ry/rl*.25,dl=Math.hypot(dx,dy)||1;o.tw={ux:dx/dl,uy:dy/dl,left:o.boss?100:200};fx.push({x:o.x,y:o.y,t:.35,c:'200,230,255'})}}
if(t.trav>=t.L)t.out=.01}
}
function drawGateShields(){
var tt=performance.now()/1000;
bars.forEach(function(b){if(!(b.sh>0)||b.broken)return;
var pad=16,x=b.x-pad,y=b.y-pad,w=b.w+pad*2,h=b.h+pad*2,cx=b.x+b.w/2,cy=b.y+b.h/2,vert=b.h>b.w,fl=b.sh<1.2?(Math.sin(tt*40)>0?1:.35):1,pl=.5+.5*Math.sin(tt*6),r7=7,dx=r7*1.732,dy=r7*1.5,ro,co,hx,hy,a2,k;
ctx.save();ctx.globalAlpha=fl;
var g=ctx.createRadialGradient(cx,cy,10,cx,cy,Math.max(w,h)*.6);g.addColorStop(0,'rgba(90,220,255,'+(.28+.12*pl)+')');g.addColorStop(1,'rgba(90,220,255,0)');ctx.fillStyle=g;ctx.fillRect(x-30,y-30,w+60,h+60);
ctx.fillStyle='rgba(60,200,255,'+(.16+.08*pl)+')';ctx.fillRect(x,y,w,h);
ctx.strokeStyle='rgba(150,240,255,.9)';ctx.lineWidth=2;ctx.strokeRect(x,y,w,h);
ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
ctx.strokeStyle='rgba(170,245,255,.38)';ctx.lineWidth=1;ctx.beginPath();
for(ro=0;ro*dy<h+dy;ro++)for(co=0;co*dx<w+dx;co++){hx=x+co*dx+(ro%2?dx/2:0);hy=y+ro*dy;for(k=0;k<6;k++){a2=1.047*k+.5236;if(k)ctx.lineTo(hx+Math.cos(a2)*r7,hy+Math.sin(a2)*r7);else ctx.moveTo(hx+Math.cos(a2)*r7,hy+Math.sin(a2)*r7)}ctx.closePath()}
ctx.stroke();
var sc=(tt*1.6)%1;ctx.fillStyle='rgba(220,255,255,.55)';if(vert)ctx.fillRect(x,y+sc*h-2,w,4);else ctx.fillRect(x+sc*w-2,y,4,h);
ctx.restore()})}
function drawTors(){
var tt=performance.now()/1000;
tors.forEach(function(t){var al=t.out>0?Math.max(0,1-t.out/.5):1,k,f,wd,yo,off,a,r;
ctx.save();ctx.globalAlpha=al;
ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(t.x,t.y+6,34,12,0,0,6.283);ctx.fill();
var g=ctx.createRadialGradient(t.x,t.y,5,t.x,t.y,70);g.addColorStop(0,'rgba(210,235,255,.35)');g.addColorStop(1,'rgba(210,235,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(t.x,t.y,70,0,6.283);ctx.fill();
for(k=0;k<9;k++){f=k/8;wd=10+f*34;yo=-f*54;off=Math.sin(t.ph+k*.9)*6*(1-f*.3);ctx.strokeStyle='rgba('+(k%2?'235,248,255':'150,200,235')+','+(.75-f*.3)+')';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(t.x+off,t.y+yo,wd,wd*.34,0,t.ph*.5+k,t.ph*.5+k+4.2);ctx.stroke()}
for(k=0;k<8;k++){a=t.ph*.9+k*.785;r=24+(k%3)*12;ctx.fillStyle='rgba(235,248,255,.8)';ctx.beginPath();ctx.arc(t.x+Math.cos(a)*r,t.y+Math.sin(a)*r*.45-((tt*30+k*9)%40),2,0,6.283);ctx.fill()}
ctx.restore()})}
var _drawMonBase=drawMon;
drawMon=function(o){if(o.spn>0){var sv=o.fa;o.fa=sv+performance.now()/60;_drawMonBase(o);o.fa=sv}else _drawMonBase(o)};
function drawCavs(){
var tt=performance.now()/1000,i,c,j;
drawGateShields();
for(i=0;i<bars.length;i++){var b=bars[i];if(b.broken||b.k75===undefined)continue;
var ix=i===0?0:(i===1?1:-1),iy=i===0?1:0,qx=i===0?1:0,qy=i===0?0:1,x0=b.cx+ix*16,y0=b.cy+iy*16;
ctx.fillStyle=b.k75?'#8fc4ff':'#46505a';ctx.beginPath();ctx.arc(x0-qx*6,y0-qy*6,2.6,0,6.283);ctx.fill();
ctx.fillStyle=b.k25?'#ffd24a':'#46505a';ctx.beginPath();ctx.arc(x0+qx*6,y0+qy*6,2.6,0,6.283);ctx.fill();ctx.fillStyle=(b.sh>0)?'#ffffff':((b.shcd>0)?'#46505a':'#7fe8ff');ctx.beginPath();ctx.arc(x0,y0,2.6,0,6.283);ctx.fill()}
for(i=0;i<cavs.length;i++){
c=cavs[i];
var leg=(c.k==='leg'),S=leg?1.75:1,al=c.st==='out'?Math.max(0,1-c.t/.5):1,gl=Math.sin(c.ph);
c.tr.forEach(function(q){ctx.globalAlpha=Math.max(0,q.a)*.3*al;ctx.fillStyle=leg?'#ffd24a':'#9fc4ff';ctx.beginPath();ctx.ellipse(q.x,q.y,15*S,7*S,c.fa,0,6.283);ctx.fill()});
cavAura(c,leg,al);ctx.save();ctx.globalAlpha=al;ctx.translate(c.x,c.y);ctx.rotate(c.fa);ctx.scale(S,S);
var gr=ctx.createRadialGradient(0,0,4,0,0,40);gr.addColorStop(0,leg?'rgba(255,215,90,.5)':'rgba(150,200,255,.38)');gr.addColorStop(1,'rgba(255,215,90,0)');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(0,0,40,0,6.283);ctx.fill();
ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(0,2,18,9,0,0,6.283);ctx.fill();
ctx.strokeStyle=leg?'#8a6a20':'#5c4028';ctx.lineWidth=2.4;ctx.lineCap='round';
for(j=0;j<4;j++){var lx=(j<2?9:-9),ly=(j%2?6:-6),sw2=Math.sin(c.ph+j*1.6)*4;ctx.beginPath();ctx.moveTo(lx,ly*.7);ctx.lineTo(lx+sw2,ly*1.45);ctx.stroke()}
ctx.fillStyle=leg?'#f5ecd0':'#d9d9e0';ctx.strokeStyle=leg?'#c9a640':'#7c7c8c';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(0,0,17,7.5,0,0,6.283);ctx.fill();ctx.stroke();
ctx.fillStyle=leg?'#e0a830':'#3a5a9a';ctx.fillRect(-8,-6.6,12,13.2);
ctx.fillStyle=leg?'#fff0a8':'#c8d8f4';ctx.fillRect(-8,-6.6,12,2);ctx.fillRect(-8,4.6,12,2);
ctx.fillStyle=leg?'#f5ecd0':'#d9d9e0';ctx.beginPath();ctx.ellipse(17,0,7,4.2,0,0,6.283);ctx.fill();ctx.beginPath();ctx.ellipse(23,0,4.2,3,0,0,6.283);ctx.fill();
ctx.strokeStyle=leg?'#ffdf70':'#2a2e3a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(18,-2);ctx.quadraticCurveTo(10,-6+gl*1.5,3,-4);ctx.stroke();
ctx.beginPath();ctx.moveTo(-17,0);ctx.quadraticCurveTo(-23,gl*3,-28,gl*4+(c.mv?0:2));ctx.stroke();
ctx.fillStyle=leg?'#ffd34a':'#9fb4d8';ctx.beginPath();ctx.ellipse(-1,0,5.5,7,0,0,6.283);ctx.fill();
ctx.fillStyle=leg?'#fff3b0':'#dfe8f8';ctx.beginPath();ctx.arc(1,0,4.4,0,6.283);ctx.fill();
ctx.strokeStyle=leg?'#ff7a30':'#d83a3a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-2,0);ctx.quadraticCurveTo(-8,gl*2,-12,gl*3);ctx.stroke();
ctx.strokeStyle='#e8dcc0';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(4,5);ctx.lineTo(34,5);ctx.stroke();
ctx.fillStyle=leg?'#ffd24a':'#dfe8f8';ctx.beginPath();ctx.moveTo(34,3);ctx.lineTo(40,5);ctx.lineTo(34,7);ctx.closePath();ctx.fill();
ctx.fillStyle=leg?'#ff5a2a':'#d83a3a';ctx.beginPath();ctx.moveTo(28,5);ctx.lineTo(22,5+2+gl);ctx.lineTo(22,5-1);ctx.closePath();ctx.fill();
if(c.sw>0){var atkAl=al*Math.min(1,c.sw/.12);ctx.globalAlpha=atkAl;ctx.strokeStyle=leg?'#fff0a0':'#e5f2ff';ctx.lineWidth=leg?5:3.5;ctx.beginPath();ctx.arc(28,0,leg?24:19,-1.35,1.35);ctx.stroke();ctx.strokeStyle=leg?'rgba(255,115,35,.9)':'rgba(125,190,255,.85)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(17,-8);ctx.quadraticCurveTo(35,-17,48,0);ctx.quadraticCurveTo(35,17,17,8);ctx.stroke();ctx.fillStyle=leg?'#fff0a0':'#e5f2ff';ctx.beginPath();ctx.arc(43,0,leg?4:2.8,0,6.283);ctx.fill()}
ctx.restore();
if(leg){ctx.save();ctx.globalAlpha=al;for(j=0;j<6;j++){var sa=tt*2.4+j*1.047;ctx.fillStyle='rgba(255,226,120,.85)';ctx.beginPath();ctx.arc(c.x+Math.cos(sa)*34,c.y+Math.sin(sa)*34,2.4,0,6.283);ctx.fill()}

ctx.restore()}
}
ctx.globalAlpha=1;
drawTors();
}
// ---- Wife wandering (cozy room), greeting, bed glide, player talk dots ----
var wfm={tx:null,ty:null,wt:2,mv:0,wph:0,mode:''},
WOBS=[[854,1210,74,20],[856,1352,90,92],[954,1414,28,28],[1124,1295,28,70],[1062,1306,32,46],[1018,1316,30,26],[1124,1212,24,24],[1124,1422,24,24]],
WPTS=[[972,1332],[1000,1255],[900,1295],[1095,1255],[985,1395],[1050,1405],[1100,1385],[880,1262],[1010,1290],[1090,1215]];
function wfBlk(x,y){if(x<866||x>1134||y<1220||y>1440)return true;for(var i=0;i<WOBS.length;i++){var r=WOBS[i];if(x>r[0]-9&&x<r[0]+r[2]+9&&y>r[1]-9&&y<r[1]+r[3]+9)return true}return false}
function wfClear(x0,y0,x1,y1){var L=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.ceil(L/6));for(var i=1;i<=n;i++){if(L*i/n<26)continue;if(wfBlk(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n))return false}return true}
function wfPick(){var c=[],i,q;for(i=0;i<WPTS.length;i++){q=WPTS[i];if(Math.hypot(q[0]-wife.x,q[1]-wife.y)>50&&wfClear(wife.x,wife.y,q[0],q[1]))c.push(q)}if(!c.length)return false;q=c[Math.floor(Math.random()*c.length)];wfm.tx=q[0];wfm.ty=q[1];return true}
function wfGetUp(){wife.x=914;wife.y=1388;wfm.tx=null;wfm.wt=.4}
function bedSnap(){var k=.2;p.x+=(886-p.x)*k;p.y+=(1392-p.y)*k;wife.x+=(912-wife.x)*k;wife.y+=(1392-wife.y)*k;if(Math.abs(p.x-886)+Math.abs(p.y-1392)<.6){p.x=886;p.y=1392}if(Math.abs(wife.x-912)+Math.abs(wife.y-1392)<.6){wife.x=912;wife.y=1392}}
function wfStep(dt){
var busy=(inBed||sleepT>0||wife.inBed||wife.actT>0||wife.dlgT>0),moving=false,sp=0;
if(!busy){
var pd=Math.hypot(p.x-wife.x,p.y-wife.y),inRoom=(p.x>846&&p.x<1154&&p.y>1206&&p.y<1454),tx=null,ty=null,mode='';
if(inRoom&&pd<210&&pd>46){var ux=(wife.x-p.x)/pd,uy=(wife.y-p.y)/pd,gx=p.x+ux*40,gy=p.y+uy*40;if(!wfBlk(gx,gy)){tx=gx;ty=gy;sp=54;mode='greet';wfm.tx=null}}
if(mode===''){
if(inRoom&&pd<=46){wfm.wt=1.2}
else if(wfm.tx!==null){tx=wfm.tx;ty=wfm.ty;sp=32;mode='wander'}
else{wfm.wt-=dt;if(wfm.wt<=0&&!wfPick())wfm.wt=2}
}
if(tx!==null){
var dx=tx-wife.x,dy=ty-wife.y,dd=Math.hypot(dx,dy);
if(dd<3){if(mode==='wander'){wfm.tx=null;wfm.wt=2.5+Math.random()*3.5}}
else{
var st=Math.min(dd,sp*dt),nx=wife.x+dx/dd*st,ny=wife.y+dy/dd*st;
if(wfBlk(nx,ny)&&!wfBlk(wife.x,wife.y)){wfm.tx=null;wfm.wt=1}
else{wife.x=nx;wife.y=ny;wife.fa=Math.atan2(dy,dx);moving=true}
}
}
}
wfm.mv+=((moving?1:0)-wfm.mv)*Math.min(1,dt*8);
if(moving)wfm.wph+=sp*dt*.28;
}
function affTalkDots(){if(!(aff.talkT>0))return;var t=performance.now()/1000;ctx.save();ctx.font='bold 13px Georgia';ctx.textAlign='center';ctx.fillStyle='rgba(255,235,200,'+Math.min(1,aff.talkT)+')';for(var i=0;i<3;i++){ctx.fillText('•',p.x-7+i*7,p.y-22-Math.max(0,Math.sin(t*8-i*.9))*3)}ctx.restore()}
// ---- Affection animation helpers: eased pose, glide-in, trickle hearts, timed peak effects, walk-away exit ----
var aff={on:false,tx:0,ty:0,ev:'',evT:0,hT:0,last:performance.now(),lx:0,ly:0,sp:0,wph:0,talkT:0};
function affPulse(){var pr=1-wife.actT/Math.max(.1,wife.actDur||2);return Math.min(1,Math.max(0,Math.sin(pr*Math.PI))*1.5)}
function affGo(tx,ty){aff.on=true;aff.tx=tx;aff.ty=ty}
function affLater(k){aff.ev=k;aff.evT=(wife.actDur||2)*.45}
(function affTick(){
var nw=performance.now(),dt=Math.min(.05,(nw-aff.last)/1000);aff.last=nw;
if(state==='play'&&phase===2){
if(aff.on){var gk=Math.min(1,dt*13);p.x+=(aff.tx-p.x)*gk;p.y+=(aff.ty-p.y)*gk;if(Math.hypot(aff.tx-p.x,aff.ty-p.y)<.5){p.x=aff.tx;p.y=aff.ty;aff.on=false}}
var mvd=Math.hypot(p.x-aff.lx,p.y-aff.ly)/Math.max(dt,.001);aff.lx=p.x;aff.ly=p.y;if(mvd>420)mvd=0;
aff.sp+=(mvd-aff.sp)*Math.min(1,dt*10);aff.wph+=aff.sp*dt*.07;if(aff.talkT>0)aff.talkT-=dt;
wfStep(dt);wallSkills(dt);cavStep(dt);
var act=wife.actT>0&&(wife.act==='hug'||wife.act==='kiss'||wife.act==='cuddle');
if(act){
var mx=(p.x+wife.x)/2,my=(p.y+wife.y)/2;
if(!aff.on&&wife.act!=='cuddle'&&!(inBed||sleepT>0)&&Math.hypot(p.x-wife.x,p.y-wife.y)>24){wife.act='';wife.actT=0;wife.heartT=Math.min(wife.heartT,.6);aff.ev=''}
else{
aff.hT-=dt;if(aff.hT<=0){aff.hT=.38;spawnHearts(mx,my-6,1,10)}
if(aff.ev){aff.evT-=dt;if(aff.evT<=0){
if(aff.ev==='kiss'){spawnKissBurst(mx,my-6);pops.push({x:mx,y:my-34,t:1,txt:'Mwah!',c:'255,130,175',s:1.05})}
else{fx.push({x:mx,y:my,t:.45,c:'255,165,195'});spawnHearts(mx,my,6,16)}
aff.ev=''}}
}
}else aff.ev='';
}else{aff.on=false;if(state==='menu'||state==='end')cavs.length=0}
requestAnimationFrame(affTick);
})();
function drawWife(t){
var x=wife.x,y=wife.y,distP=Math.hypot(p.x-x,p.y-y),sleeping=(wife.inBed||inBed||sleepT>0),hugging=((wife.act==='hug'||wife.act==='cuddle')&&wife.actT>0),kissing=(wife.act==='kiss'&&wife.actT>0);
if(distP<220&&!sleeping)wife.fa=Math.atan2(p.y-y,p.x-x);
var actPulse=(hugging||kissing)?affPulse():0;
var bob=sleeping?Math.sin(t*2.4)*0.8:Math.sin(t*2.6)*1.2-Math.abs(Math.sin(wfm.wph))*1.4*wfm.mv+(wife.dlgT>0?Math.sin(t*9)*.7:0),sway=sleeping?0:Math.sin(t*3.2)*2.2;
ctx.save();
// Animated lean toward player during hug/kiss
var leanX=0,leanY=0;
if((hugging||kissing)&&!sleeping){
var pa0=Math.atan2(p.y-y,p.x-x);
leanX=Math.cos(pa0)*actPulse*4.5;
leanY=Math.sin(pa0)*actPulse*4.5;
}
ctx.translate(x+leanX,y+leanY);ctx.rotate(Math.sin(wfm.wph)*.05*wfm.mv);
if(sleeping)ctx.rotate(-0.18);
else if(kissing)ctx.rotate(Math.cos(wife.fa)*0.12*actPulse);
else if(hugging)ctx.rotate(Math.cos(wife.fa)*0.07*actPulse);
// Warm romantic rose-gold aura
var wg=ctx.createRadialGradient(0,0,4,0,0,46);
wg.addColorStop(0,'rgba(255,175,195,'+(.26+.07*Math.sin(t*3.5))+')');
wg.addColorStop(.6,'rgba(255,215,150,'+(.12+.04*Math.sin(t*2.5))+')');
wg.addColorStop(1,'rgba(255,150,175,0)');
ctx.fillStyle=wg;ctx.beginPath();ctx.arc(0,0,46,0,6.283);ctx.fill();
// Soft ground shadow
if(!sleeping){ctx.fillStyle='rgba(0,0,0,.36)';ctx.beginPath();ctx.ellipse(0,12,10,5,0,0,6.283);ctx.fill()}
// Walking feet peeking under the gown
if(!sleeping&&wfm.mv>.05){var fs=Math.sin(wfm.wph)*wfm.mv;ctx.fillStyle='#3a2018';ctx.beginPath();ctx.ellipse(-4,14.5-Math.max(0,fs)*2.4,3,2,0,0,6.283);ctx.ellipse(4,14.5-Math.max(0,-fs)*2.4,3,2,0,0,6.283);ctx.fill()}
// Flowing crimson-rose gown skirt
ctx.fillStyle='#b8324a';
ctx.beginPath();ctx.moveTo(-7,-1+bob);ctx.quadraticCurveTo(-11,10+bob,-12,13);ctx.lineTo(12,13);ctx.quadraticCurveTo(11,10+bob,7,-1+bob);ctx.closePath();ctx.fill();
ctx.strokeStyle='#f2c678';ctx.lineWidth=1.1;ctx.stroke();
// Cream & rose bodice + delicate shawl
ctx.fillStyle='#f7e6ea';ctx.beginPath();ctx.ellipse(0,-3+bob,6.5,6.5,0,0,6.283);ctx.fill();
ctx.fillStyle='#d44660';ctx.beginPath();ctx.moveTo(-6,-4+bob);ctx.quadraticCurveTo(0,1+bob,6,-4+bob);ctx.lineTo(5,1+bob);ctx.lineTo(-5,1+bob);ctx.closePath();ctx.fill();
// Arms (open embrace when hugging/kissing/cuddling, clasped otherwise)
ctx.strokeStyle='#f5cbb0';ctx.lineWidth=2.6;ctx.lineCap='round';
if(sleeping){
ctx.beginPath();ctx.moveTo(-5,-2+bob);ctx.quadraticCurveTo(-14,-1+Math.sin(t*2.2)*1.5,-22,1);ctx.stroke();
}else if(hugging||kissing){
var pa=Math.atan2(p.y-y,p.x-x),reach=12+actPulse*4;
ctx.beginPath();ctx.moveTo(-5,-3+bob);ctx.quadraticCurveTo(Math.cos(pa-.55)*reach,Math.sin(pa-.55)*reach,Math.cos(pa)*reach,Math.sin(pa)*reach);
ctx.moveTo(5,-3+bob);ctx.quadraticCurveTo(Math.cos(pa+.55)*reach,Math.sin(pa+.55)*reach,Math.cos(pa)*reach,Math.sin(pa)*reach);ctx.stroke();
}else{
var aws=Math.sin(wfm.wph)*2.4*wfm.mv;ctx.beginPath();ctx.moveTo(-6,-3+bob);ctx.quadraticCurveTo(-4-aws*.6,3+bob+aws,0,2+bob);ctx.moveTo(6,-3+bob);ctx.quadraticCurveTo(4+aws*.6,3+bob-aws,0,2+bob);ctx.stroke();
}
// Long flowing dark-chestnut hair (back layer)
ctx.fillStyle='#2b1714';
ctx.beginPath();ctx.moveTo(-7,-12+bob);ctx.quadraticCurveTo(-11+sway*.5,0,-9+sway,9);ctx.quadraticCurveTo(0,11,9+sway,9);ctx.quadraticCurveTo(11+sway*.5,0,7,-12+bob);ctx.closePath();ctx.fill();
// Face
ctx.fillStyle='#f7cfb6';ctx.beginPath();ctx.arc(0,-11+bob,6.2,0,6.283);ctx.fill();
// Rosy cheeks & gentle eyes/smile
var lk=sleeping?-1.1:Math.cos(wife.fa)*1.3;
ctx.fillStyle=(hugging||kissing||sleeping)?'rgba(255,85,120,.65)':'rgba(240,110,130,.42)';ctx.beginPath();ctx.arc(-3.2+lk,-9.6+bob,1.8,0,6.283);ctx.arc(3.2+lk,-9.6+bob,1.8,0,6.283);ctx.fill();
if(sleeping||hugging||kissing){
// Happy closed eyes
ctx.strokeStyle='#241310';ctx.lineWidth=1.1;
ctx.beginPath();ctx.arc(-2.2+lk,-11.2+bob,1.3,0.1,3.04);ctx.stroke();
ctx.beginPath();ctx.arc(2.2+lk,-11.2+bob,1.3,0.1,3.04);ctx.stroke();
}else{
ctx.fillStyle='#241310';ctx.beginPath();ctx.arc(-2.2+lk,-11.2+bob,1.15,0,6.283);ctx.arc(2.2+lk,-11.2+bob,1.15,0,6.283);ctx.fill();
ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-1.9+lk,-11.5+bob,.45,0,6.283);ctx.arc(2.5+lk,-11.5+bob,.45,0,6.283);ctx.fill();
}
if(kissing){
ctx.fillStyle='#d92b4b';ctx.beginPath();ctx.arc(lk*1.3,-9.1+bob,1.5,0,6.283);ctx.fill();
}else{
ctx.strokeStyle='#b84458';ctx.lineWidth=1.1;ctx.beginPath();ctx.arc(lk,-9.4+bob,2.1,.25,2.89);ctx.stroke();
}
// Hair bangs & red-gold flower hairclip
ctx.fillStyle='#2b1714';ctx.beginPath();ctx.arc(0,-12.5+bob,6.5,Math.PI*1.02,Math.PI*1.98);ctx.fill();
ctx.fillStyle='#ff5a78';ctx.beginPath();ctx.arc(5.2,-14.5+bob,2.4,0,6.283);ctx.fill();
ctx.fillStyle='#ffd86b';ctx.beginPath();ctx.arc(5.2,-14.5+bob,1,0,6.283);ctx.fill();
// Floating love heart when interacting or cuddling in bed
if(wife.heartT>0||sleeping){
var htBase=sleeping?(t*0.7):(wife.heartT*1.4);
var hk=htBase%1,hy=-22-hk*18,ha=sleeping?(0.55+0.35*Math.sin(t*3)):Math.min(1,wife.heartT*2);
ctx.fillStyle='rgba(255,105,140,'+ha+')';
ctx.beginPath();ctx.moveTo(0,hy+3);ctx.bezierCurveTo(-5,hy-1,-5,hy-6,0,hy-3);ctx.bezierCurveTo(5,hy-6,5,hy-1,0,hy+3);ctx.fill();
}
ctx.restore();
// Nameplate & interaction prompt
ctx.textAlign='center';
ctx.font='bold 10px Georgia';ctx.fillStyle='#ffb8c6';
if(distP<76&&!sleeping){
ctx.font='bold 9.5px Georgia';ctx.fillStyle='rgba(20,10,14,.88)';ctx.fillRect(x-102,y+17,204,16);
ctx.strokeStyle='#e88fa0';ctx.lineWidth=1;ctx.strokeRect(x-102,y+17,204,16);
ctx.fillStyle='#ffe8ec';ctx.fillText('[F] Talk  [G] Hug  [H] Kiss  [K] Cuddle',x,y+28);
}
}
function toBase(){
phase=2;walls=[];
var hw=function(x1,y,x2){walls.push({x:x1-T/2,y:y-T/2,w:x2-x1+T,h:T})},vw=function(x,y1,y2){walls.push({x:x-T/2,y:y1-T/2,w:T,h:y2-y1+T})};
hw(800,800,920);hw(1080,800,1200);hw(800,1200,950);hw(1050,1200,1200);vw(800,800,920);vw(800,1080,1200);vw(1200,800,920);vw(1200,1080,1200);vw(840,1200,1460);vw(1160,1200,1460);hw(840,1460,1160);
vw(920,-100,800);vw(1080,-100,800);hw(920,-100,1080);hw(-100,920,800);hw(-100,1080,800);vw(-100,920,1080);hw(1200,920,2100);hw(1200,1080,2100);vw(2100,920,1080);
var T2=['blood','skull','bones','hand','rubble','streak'],TB=['crate','barrel','rubble'],R=[[948,-40,1052,540],[-40,948,540,1052],[1460,948,2040,1052],[820,820,1180,1180]];
decor=[];R.forEach(function(r,k){var pool=k===3?TB:T2;for(var i=0;i<(k===3?5:11);i++)decor.push({t:pool[ri(pool.length)],x:rnd(r[0],r[2]),y:rnd(r[1],r[3]),a:rnd(0,6.28),r:rnd(.75,1.1)})});
var hallWalls=walls.filter(function(w){return w.y<760||w.x<760||w.x+w.w>1240});
wst=[];for(var i=0;i<7;i++)wst.push({w:hallWalls[ri(hallWalls.length)],k:Math.random()});
safe=[];gens=[];items=[];exit={x:-9999,y:-9999};m.x=-5000;m.y=-5000;m.los=false;m.lit=false;m.stun=999;tr=null;flash=0;
p={x:1000,y:1040};allies=[];alliesDisabled=false;poofs=[];for(i=0;i<6;i++)allies.push({x:p.x+rnd(-40,40),y:p.y+rnd(-40,40),fa:0,cd:rnd(0,1),kills:0,shots:0,lv:1,ang:i*1.047});
mons=[];bul=[];wv={n:0,active:false,inter:20,q:0,t:0,en:[],sp:{P:[],st:[],en:[]}};
bars=[{x:928,y:772,w:144,h:16,cx:1000,cy:780},{x:772,y:928,w:16,h:144,cx:780,cy:1000},{x:1212,y:928,w:16,h:144,cx:1220,cy:1000}];bars.forEach(function(b){b.hp=b.mhp=350;b.broken=false});wallTier=1;
guards=[{x:1000,y:832,fa:-1.57,cd:0,th:0},{x:832,y:1000,fa:3.14,cd:0,th:0},{x:1168,y:1000,fa:0,cd:0,th:0}];archers=[{x:1000,y:885,fa:-1.57,cd:.5,n:0},{x:885,y:1000,fa:3.14,cd:.8,n:0},{x:1115,y:1000,fa:0,cd:1,n:0}];gore=[];decals=[];ex=[];sl=[];dsh=0;coins=60;hpv=1000;own=[true,false,false,false,false,false,false];wcur=0;cd2=0;boost=0;fast=0;prox=0;shake=0;lc=-1;kat=false;sw=null;fx=[];hb2=null;lb=null;leaves=[];bowN=0;tower=null;sold=[];hshd=[];gs=[];slN=0;katUp=false;goldKat=false;goldSlashCd=0;msl=[];thw=[];bolts=[];ores=[-1,-1,-1];tl=1;orKey='';hasDash=false;blood=false;taiOwned=false;taiActive=false;taiHits=0;taiAnim=null;goldenAppleT=0;goldenShield=0;goldenShieldT=0;pops=[];cl=[];hamm=[];snp=null;asnp=[];ghosts=[];dashV=null;combo=0;comboT=0;slowT=0;wife={x:972,y:1332,fa:0,idx:0,dlgT:0,heartT:0,act:'',actT:0,actDur:0,sx:972,sy:1332,inBed:false};sleepT=0;inBed=false;roomHealT=0;romFx=[];if($('wdlg'))$('wdlg').classList.add('hide');
$('mapb').classList.add('hide');mapBig=false;
say('Base. 6 allies are with you and spear guards watch each hallway. Survive 40 waves. Wave 1 starts in 20s. Shop: bottom-left. R: repair broken wall (10c).');
}
