function drawGore(){gore.forEach(function(g){var al=Math.max(0,Math.min(1,g.t/(g.mt*.5)));
if(g.k==='d'){ctx.fillStyle=g.c;ctx.globalAlpha=al;ctx.beginPath();ctx.arc(g.x,g.y,g.r,0,6.283);ctx.fill()}
else if(g.k==='u'){ctx.globalAlpha=al*.4;ctx.fillStyle=g.c;ctx.beginPath();ctx.arc(g.x,g.y,g.r,0,6.283);ctx.fill()}
else if(g.k==='e'||g.k==='m'){ctx.globalAlpha=g.k==='m'?1:al;ctx.fillStyle=g.c;ctx.beginPath();ctx.arc(g.x,g.y,g.r,0,6.283);ctx.fill()}
else{ctx.save();ctx.globalAlpha=al;ctx.translate(g.x,g.y);ctx.rotate(g.rot);
if(g.k==='c'){ctx.fillStyle=g.c;ctx.beginPath();ctx.ellipse(0,0,g.r,g.r*.6,0,0,6.283);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.4)';ctx.lineWidth=1;ctx.stroke()}
else if(g.k==='l'){ctx.strokeStyle=g.c;ctx.lineWidth=2.4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-g.r/2,0);ctx.lineTo(0,-g.r*.25);ctx.lineTo(g.r/2,0);ctx.stroke()}
else{ctx.strokeStyle=g.c;ctx.lineWidth=2.2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-g.r,0);ctx.lineTo(g.r,0);ctx.stroke();ctx.fillStyle=g.c;ctx.beginPath();ctx.arc(-g.r,0,1.8,0,6.283);ctx.arc(g.r,0,1.8,0,6.283);ctx.fill()}
ctx.restore()}});ctx.globalAlpha=1}
function drawArcher(a){
var pa=Math.max(0,Math.min(1,1-a.cd/1.1)),fire=(a.n+1)%3===0,t=performance.now()/1000;
ctx.save();ctx.translate(a.x,a.y);ctx.rotate(a.fa);
// Subtle fire-arrow aura when fire shot is next
if(fire){
var fg=ctx.createRadialGradient(14,2,2,14,2,24);fg.addColorStop(0,'rgba(255,130,30,'+(.22+.08*Math.sin(t*12))+')');fg.addColorStop(1,'rgba(255,80,10,0)');
ctx.fillStyle=fg;ctx.beginPath();ctx.arc(14,2,24,0,6.283);ctx.fill();
}
// Ground shadow
ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.ellipse(0,0,8.2,12.2,0,0,6.283);ctx.fill();
// Forest Ranger Cloak
ctx.fillStyle='#1b4437';ctx.beginPath();ctx.moveTo(-1.5,-9);ctx.quadraticCurveTo(-14+Math.sin(t*5+1)*1.5,0,-1.5,9);ctx.closePath();ctx.fill();
ctx.strokeStyle='#7cc99a';ctx.lineWidth=.8;ctx.stroke();
// Back Quiver with feathered arrows
ctx.save();ctx.translate(-4,-5);ctx.rotate(-.45);
ctx.fillStyle='#5c381c';ctx.fillRect(-5,-2,10,4.5);ctx.strokeStyle='#d4a038';ctx.lineWidth=.8;ctx.strokeRect(-5,-2,10,4.5);
ctx.fillStyle='#e8f5e9';ctx.beginPath();ctx.moveTo(-6,-1.2);ctx.lineTo(-9,-2.6);ctx.lineTo(-7,0);ctx.moveTo(-6,1.2);ctx.lineTo(-9,2.6);ctx.lineTo(-7,0);ctx.fill();
ctx.restore();
// Ranger Arms & Leather Bracers
ctx.strokeStyle='#2c6a58';ctx.lineWidth=3.5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(2,6);ctx.lineTo(13,3);ctx.moveTo(2,-6);ctx.lineTo(9-pa*4,1.5);ctx.stroke();
ctx.strokeStyle='#6e4220';ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(9,4.2);ctx.lineTo(13,3);ctx.stroke();
ctx.fillStyle='#c99a76';ctx.beginPath();ctx.arc(13,3,2,0,6.283);ctx.arc(9-pa*4,1.5,2,0,6.283);ctx.fill();
// Recurve Elf/Ranger Bow with gilded limb tips
ctx.strokeStyle='#9c6632';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(14,3,12,-1.22,1.22);ctx.stroke();
ctx.strokeStyle='#e8c252';ctx.lineWidth=2.2;
ctx.beginPath();ctx.arc(14,3,12,-1.22,-0.92);ctx.stroke();
ctx.beginPath();ctx.arc(14,3,12,0.92,1.22);ctx.stroke();
// Bowstring
var sx=18-pa*9;ctx.strokeStyle='#f2ead4';ctx.lineWidth=1.05;ctx.beginPath();ctx.moveTo(14+Math.cos(-1.22)*12,3+Math.sin(-1.22)*12);ctx.lineTo(sx,3);ctx.lineTo(14+Math.cos(1.22)*12,3+Math.sin(1.22)*12);ctx.stroke();
// Nocked Arrow (fletching, shaft, steel/flaming broadhead)
if(a.cd<.75){
ctx.strokeStyle=fire?'#ff9a35':'#d8c088';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(sx,3);ctx.lineTo(sx+20,3);ctx.stroke();
// Green fletching
ctx.strokeStyle='#5dff8a';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(sx+1,3);ctx.lineTo(sx-2,1.2);ctx.moveTo(sx+1,3);ctx.lineTo(sx-2,4.8);ctx.stroke();
if(fire){
var fg2=ctx.createRadialGradient(sx+21,3,0,sx+21,3,6.5);fg2.addColorStop(0,'rgba(255,250,200,.95)');fg2.addColorStop(.5,'rgba(255,120,20,.85)');fg2.addColorStop(1,'rgba(255,50,0,0)');
ctx.fillStyle=fg2;ctx.beginPath();ctx.arc(sx+21,3,6.5,0,6.283);ctx.fill();
}else{
ctx.fillStyle='#e2ecf4';ctx.beginPath();ctx.moveTo(sx+19,1.2);ctx.lineTo(sx+24,3);ctx.lineTo(sx+19,4.8);ctx.closePath();ctx.fill();
}
}
// Ranger Tunic & Gold Cross-Strap
ctx.fillStyle='#2c6a58';ctx.beginPath();ctx.ellipse(0,0,5.6,10,0,0,6.283);ctx.fill();
ctx.strokeStyle='#d4a038';ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(-3,-7);ctx.lineTo(3,7);ctx.stroke();
// Head & Pointed Ranger Hood with gold trim
ctx.fillStyle='#c99a76';ctx.beginPath();ctx.arc(1,0,5.2,0,6.283);ctx.fill();
ctx.fillStyle='#1b4437';ctx.beginPath();ctx.arc(1,0,5.8,Math.PI*.48,Math.PI*1.52);ctx.lineTo(-6.5,0);ctx.closePath();ctx.fill();
ctx.strokeStyle='#7cc99a';ctx.lineWidth=.9;ctx.beginPath();ctx.arc(1,0,5.8,Math.PI*.52,Math.PI*1.48);ctx.stroke();
ctx.restore();ctx.fillStyle=fire?'#ffbe76':'#b8f0d8';ctx.font='9px Georgia';ctx.textAlign='center';
}
function saveGame(){if(phase!==2)return;lsSet('hkl_s',JSON.stringify({v:1,w:wv.n,c:Math.floor(coins),own:own,wc:wcur,ku:katUp,gk:goldKat,tw:!!tower,tl:tl,or:ores,ds:hasDash,bl:blood,to:taiOwned,al:allies.map(function(a){return[a.lv,a.kills,a.shots||0]})}))}
function loadSave(){try{var d=JSON.parse(lsGet('hkl_s')||'null');return d&&d.v===1?d:null}catch(e){return null}}
var mb=$('mbg'),mx=mb.getContext('2d'),mbOn=false,mbp=[],menuOn=true,mbLast=0;
function refreshMenu(){var sv=loadSave(),c=$('cont');c.textContent=sv?'Continue Game (Wave '+Math.min(40,sv.w+1)+')':'Continue Game (no save)';c.disabled=!sv;$('snd').textContent=snd?'On':'Off';$('vol').value=Math.round(vol*100);$('vv').textContent=Math.round(vol*100)+'%'}
function showMenu(mode){$('comic').classList.add('hide');if($('wdlg'))$('wdlg').classList.add('hide');
menuOn=true;ov.classList.remove('hide');$('mm').classList.remove('hide');$('op').classList.add('hide');$('bye').classList.add('hide');
if(mode==='pause')$('res').classList.remove('hide');else $('res').classList.add('hide');
if(mode==='main'){$('t').textContent='DON\'T LOOK BACK';$('d').textContent='Level 1: Escape the maze. Level 2: Defend the base for 40 waves.'}
if(mode==='pause'){$('t').textContent='PAUSED';$('d').textContent=phase===2?'Wave '+wv.n+'/40. Progress saved.':'Level 1: find the generator, then the exit.'}
refreshMenu();mbStart();
}
function hideMenu(){menuOn=false;ov.classList.add('hide')}
function resume(){if(state!=='pause')return;clearInputs();state='play';hideMenu()}
function togglePause(){if(state==='play'){state='pause';saveGame();showMenu('pause')}else if(state==='pause')resume()}
function contGame(){clearInputs();
var sv=loadSave();if(!sv||state==='play')return;
if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
audio();if(ac&&ac.state==='suspended')ac.resume();
reset();phase=1;firing=false;toBase();
wv.n=sv.w;wv.inter=15;upgradeBaseDefenses(wv.n);coins=sv.c;own=sv.own.concat([false,false,false,false,false,false,false]).slice(0,7);hasDash=!!sv.ds;blood=!!sv.bl;taiOwned=!!sv.to;taiActive=false;taiHits=0;wcur=sv.wc;katUp=!!sv.ku;goldKat=!!sv.gk;goldSlashCd=0;if(sv.tw){buildTower();tl=sv.tl||1}ores=sv.or||[-1,-1,-1];
allies.forEach(function(a,i){if(sv.al&&sv.al[i]){a.lv=sv.al[i][0];a.kills=sv.al[i][1];a.shots=sv.al[i][2]||sv.al[i][1]*2}});
state='play';hideMenu();fireBtn.classList.remove('hide');say('Continuing. Wave '+(sv.w+1)+' starts in 15s.');
}
function mbTree(x,y,L,a,d,t){if(d<=0||L<4)return;var x2=x+Math.cos(a)*L,y2=y+Math.sin(a)*L;mx.lineWidth=d*1.7;mx.beginPath();mx.moveTo(x,y);mx.lineTo(x2,y2);mx.stroke();mbTree(x2,y2,L*.72,a-.45+Math.sin(t*.6+d)*.03,d-1,t);mbTree(x2,y2,L*.7,a+.5+Math.sin(t*.8+d)*.03,d-1,t)}
function mbStart(){menuOn=true;if(mbOn)return;mbOn=true;for(var i=mbp.length;i<70;i++)mbp.push({x:Math.random(),y:Math.random(),v:.015+Math.random()*.04,s:1+Math.random()*2.4,p:Math.random()*6});requestAnimationFrame(mbLoop)}
function mbLoop(ts){
if(!menuOn){mbOn=false;return}
var w=innerWidth,h=innerHeight,t=ts/1000,dt=Math.min(.05,(ts-mbLast)/1000||.016),i,g,u=h/700;mbLast=ts;
if(mb.width!==w||mb.height!==h){mb.width=w;mb.height=h}
g=mx.createLinearGradient(0,0,0,h);g.addColorStop(0,'#040205');g.addColorStop(.55,'#1b0508');g.addColorStop(1,'#07030a');mx.fillStyle=g;mx.fillRect(0,0,w,h);
var mxp=w*.72,myp=h*.26,mr=Math.min(w,h)*.12,fl=1+Math.sin(t*.7)*.04;
g=mx.createRadialGradient(mxp,myp,mr*.6,mxp,myp,mr*4.4);g.addColorStop(0,'rgba(190,30,30,'+(.4*fl)+')');g.addColorStop(1,'rgba(120,10,10,0)');mx.fillStyle=g;mx.fillRect(0,0,w,h);
mx.fillStyle='#c8b0a2';mx.beginPath();mx.arc(mxp,myp,mr,0,6.283);mx.fill();
mx.fillStyle='rgba(120,60,60,.35)';mx.beginPath();mx.arc(mxp-mr*.3,myp-mr*.2,mr*.22,0,6.283);mx.arc(mxp+mr*.35,myp+mr*.25,mr*.16,0,6.283);mx.arc(mxp+mr*.05,myp+mr*.5,mr*.1,0,6.283);mx.fill();
mx.fillStyle='rgba(150,15,15,.3)';mx.beginPath();mx.arc(mxp,myp,mr,0,6.283);mx.fill();
var hy=function(x){return h*.74+Math.sin(x*.006)*h*.04+Math.sin(x*.017)*h*.015};
mx.fillStyle='#0c0508';mx.beginPath();mx.moveTo(0,h);for(i=0;i<=w+20;i+=20)mx.lineTo(i,hy(i));mx.lineTo(w,h);mx.fill();
// skeleton king silhouette
var kx=w*.8,ky=hy(kx)+4,ku=u*1.5;mx.fillStyle='#030103';
mx.beginPath();mx.moveTo(kx-34*ku,ky);mx.lineTo(kx+34*ku,ky);mx.lineTo(kx+16*ku,ky-92*ku);mx.lineTo(kx-16*ku,ky-92*ku);mx.closePath();mx.fill();
mx.beginPath();mx.arc(kx,ky-104*ku,12*ku,0,6.283);mx.fill();mx.fillRect(kx-10*ku,ky-100*ku,20*ku,10*ku);
for(i=-2;i<=2;i++){mx.beginPath();mx.moveTo(kx+i*6*ku-3*ku,ky-114*ku);mx.lineTo(kx+i*6*ku,ky-126*ku-(i%2?0:6)*ku);mx.lineTo(kx+i*6*ku+3*ku,ky-114*ku);mx.fill()}
mx.fillRect(kx+30*ku,ky-100*ku,3*ku,100*ku);mx.beginPath();mx.arc(kx+31.5*ku,ky-104*ku,6*ku,0,6.283);mx.fill();
var ef=.7+Math.sin(t*1.3)*.2;g=mx.createRadialGradient(kx,ky-105*ku,0,kx,ky-105*ku,26*ku);g.addColorStop(0,'rgba(80,255,210,'+ef+')');g.addColorStop(1,'rgba(80,255,210,0)');mx.fillStyle=g;mx.fillRect(kx-30*ku,ky-135*ku,60*ku,60*ku);
// trees
mx.strokeStyle='#030103';mx.lineCap='round';mbTree(w*.06,h+10,h*.2,-1.57,6,t);mbTree(w*.94,h+10,h*.17,-1.57,6,t);mbTree(w*.52,hy(w*.52)+6,h*.1,-1.57,5,t);
// hanging spider
var sx=w*.27,sy=h*.2+Math.sin(t*.8)*h*.02,su=u*1.5;mx.strokeStyle='rgba(200,190,190,.35)';mx.lineWidth=1;mx.beginPath();mx.moveTo(sx,0);mx.lineTo(sx,sy);mx.stroke();
mx.strokeStyle='#030103';mx.lineWidth=4*su;mx.lineCap='round';
for(i=0;i<8;i++){var sd=i%2?1:-1,k=i>>1,an=.5+k*.45,sw1=Math.sin(t*1.6+i*1.1)*8*su;mx.beginPath();mx.moveTo(sx+sd*8*su,sy+(k-1.5)*7*su);mx.lineTo(sx+sd*(38+sw1)*su,sy+(k-2.6)*18*su-10*su);mx.lineTo(sx+sd*(58+sw1)*su,sy+(k-1)*16*su+22*su);mx.stroke()}
mx.fillStyle='#030103';mx.beginPath();mx.ellipse(sx,sy-8*su,16*su,22*su,0,0,6.283);mx.fill();mx.beginPath();mx.ellipse(sx,sy+16*su,12*su,10*su,0,0,6.283);mx.fill();
mx.fillStyle='rgba(190,20,20,.8)';mx.beginPath();mx.arc(sx-5*su,sy+22*su,2.4*su,0,6.283);mx.arc(sx+5*su,sy+22*su,2.4*su,0,6.283);mx.arc(sx-10*su,sy+18*su,1.6*su,0,6.283);mx.arc(sx+10*su,sy+18*su,1.6*su,0,6.283);mx.fill();
g=mx.createRadialGradient(sx,sy+20*su,0,sx,sy+20*su,34*su);g.addColorStop(0,'rgba(220,30,30,.3)');g.addColorStop(1,'rgba(220,30,30,0)');mx.fillStyle=g;mx.fillRect(sx-40*su,sy-20*su,80*su,80*su);
// fog
for(i=0;i<4;i++){var fxp=((t*(10+i*6)+i*340)%(w+700))-350;mx.save();mx.translate(fxp,h*(.6+i*.1));mx.scale(1,.28);g=mx.createRadialGradient(0,0,0,0,0,w*.45);g.addColorStop(0,'rgba(120,70,75,'+(.14+i*.02)+')');g.addColorStop(1,'rgba(60,20,25,0)');mx.fillStyle=g;mx.beginPath();mx.arc(0,0,w*.45,0,6.283);mx.fill();mx.restore()}
// graveyard foreground
mx.fillStyle='#020102';mx.fillRect(0,h*.93,w,h*.07);
for(i=0;i<10;i++){var cx2=w*(i/10+.04)+Math.sin(i*9)*20,cy2=h*.93,cu=u*(1+(i%3)*.3);mx.fillRect(cx2-3*cu,cy2-34*cu,6*cu,34*cu);mx.fillRect(cx2-13*cu,cy2-26*cu,26*cu,6*cu)}
// embers
mbp.forEach(function(q){q.y-=q.v*dt;q.x+=Math.sin(t+q.p)*.0002;if(q.y<-.05){q.y=1.05;q.x=Math.random()}mx.fillStyle='rgba(255,'+(90+Math.floor(q.s*30))+',40,'+(.25+.25*Math.sin(t*2+q.p))+')';mx.beginPath();mx.arc(q.x*w,q.y*h,q.s,0,6.283);mx.fill()});
g=mx.createRadialGradient(w/2,h/2,Math.min(w,h)*.25,w/2,h/2,Math.max(w,h)*.7);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.88)');mx.fillStyle=g;mx.fillRect(0,0,w,h);
requestAnimationFrame(mbLoop);
}
function buildTower(){tower={x:1000,y:1000,t:0};tl=1;walls.push({x:986,y:986,w:28,h:28});say('Summoning Tower built! A unit appears every 5 seconds (max 7 alive).');summonSfx(2)}
function heroWallPos(l){return l===0?{x:1000+rnd(-36,36),y:732+rnd(-12,12)}:l===1?{x:732+rnd(-12,12),y:1000+rnd(-36,36)}:{x:1268+rnd(-12,12),y:1000+rnd(-36,36)}}
function lanePos(l,lv){if(lv===3)return heroWallPos(l);return l===0?{x:1000+rnd(-40,40),y:350+rnd(-70,70)}:l===1?{x:350+rnd(-70,70),y:1000+rnd(-40,40)}:{x:1650+rnd(-70,70),y:1000+rnd(-40,40)}}
function laneThreat(l){
var h=['N','W','E'][l],n=0;
mons.forEach(function(o){if(!(o.hyp>0)&&hall(o)===h)n+=o.boss?6:1});
if(bars[l]&&bars[l].broken)n+=4;
return n;
}
function laneCounts(){
var cnt=[0,0,0];
sold.forEach(function(u){
if(u.dead||u.camp)return;
cnt[u.l]++;
});
return cnt;
}
function pickOpenLane(cnt){
var sc=[0,0,0],hmap={N:0,W:1,E:2},k;
var ph=hall(p);if(ph in hmap)sc[hmap[ph]]+=1.5;
allies.forEach(function(a){var ah=hall(a);if(ah in hmap)sc[hmap[ah]]+=.4});
for(k=0;k<3;k++){
sc[k]-=laneThreat(k)*.35;
}
var open=[];for(k=0;k<3;k++)if(cnt[k]===0)open.push(k);
if(!open.length)return -1;
var mn=Math.min.apply(null,open.map(function(k){return sc[k]})),cands=open.filter(function(k){return sc[k]===mn});
return cands[ri(cands.length)];
}
function assignUnitToLane(u,nl){
var lp=lanePos(nl,u.lv),hname=['N','W','E'][nl];
u.camp=false;
u.cs=-1;
u.l=nl;
u.wx=lp.x;
u.wy=lp.y;
u.wp=(hall(u)===hname)?1:0;
}
function assignUnitToCamp(u){
var cs=pickCampSpot(),sp=CAMP_SPOTS[cs];
u.camp=true;
u.cs=cs;
u.bx=sp.x;
u.by=sp.y;
u.bfa=sp.fa||0;
u.wp=0;
}
function rebalanceLanes(){
var i,j,k,u;
// Ensure at most 1 outside guard per lane; any excess outside units return to base camp spots
var laneUnits=[[],[],[]];
for(i=0;i<sold.length;i++){
u=sold[i];
if(u.dead||u.camp)continue;
if(u.l>=0&&u.l<3)laneUnits[u.l].push(u);
else assignUnitToCamp(u);
}
for(k=0;k<3;k++){
if(laneUnits[k].length>1){
var hname=['N','W','E'][k];
laneUnits[k].sort(function(a,b){
var aOut=(hall(a)===hname)?0:1,bOut=(hall(b)===hname)?0:1;
if(aOut!==bOut)return aOut-bOut;
return b.lv-a.lv;
});
for(j=1;j<laneUnits[k].length;j++){
assignUnitToCamp(laneUnits[k][j]);
}
}
}
// Fill any empty lane from available camped units
var cnt=laneCounts();
for(k=0;k<3;k++){
if(cnt[k]>0)continue;
for(i=0;i<sold.length;i++){
if(!sold[i].dead&&sold[i].camp){
var nl=pickOpenLane(cnt);
if(nl>=0){assignUnitToLane(sold[i],nl);cnt[nl]++;break}
}
}
}
// Ensure camped units occupy distinct base spots (2 on left side, 2 on right side)
var usedSpots={};
for(i=0;i<sold.length;i++){
u=sold[i];
if(u.dead||!u.camp)continue;
if(u.cs===undefined||u.cs<0||u.cs>=CAMP_SPOTS.length||usedSpots[u.cs]){
var ncs=pickCampSpot();
u.cs=ncs;u.bx=CAMP_SPOTS[ncs].x;u.by=CAMP_SPOTS[ncs].y;u.bfa=CAMP_SPOTS[ncs].fa||0;
}
usedSpots[u.cs]=true;
}
}
var CAMP_SPOTS=[{x:835,y:855,fa:0},{x:1165,y:855,fa:3.1416},{x:835,y:1105,fa:0},{x:1165,y:1105,fa:3.1416}];
function pickCampSpot(){
var used={};sold.forEach(function(u){if(!u.dead&&u.camp&&u.cs!==undefined&&u.cs>=0)used[u.cs]=true});
var leftCnt=(used[0]?1:0)+(used[2]?1:0),rightCnt=(used[1]?1:0)+(used[3]?1:0);
var order=leftCnt<=rightCnt?[0,2,1,3]:[1,3,0,2];
for(var i=0;i<order.length;i++)if(!used[order[i]])return order[i];
return ri(CAMP_SPOTS.length);
}
function summon(){
var d=UD[tl];if(sold.length>=7)return;
var cnt=laneCounts();
var l=pickOpenLane(cnt),camp=l<0,lp=camp?{x:0,y:0}:lanePos(l,tl),cs=camp?pickCampSpot():-1,sp=camp?CAMP_SPOTS[cs]:{x:0,y:0};
sold.push({x:tower.x+rnd(-8,8),y:tower.y+rnd(-8,8),l:camp?0:l,camp:camp,cs:cs,bx:sp.x,by:sp.y,bfa:sp.fa||0,wp:0,fa:0,cd:0,sw:0,ph:0,wx:lp.x,wy:lp.y,lv:tl,hp:d.hp,mhp:d.hp,shd:tl===3?3500:0,def:d.def,sp:d.sp,dmg:d.dmg+wv.n*d.k,cdA:d.cd,hurt:0,swd:tl===3?.26:.22,flame:false,spHaste:1.5,spShield:3});
fx.push({x:tower.x,y:tower.y,t:.5,c:tl===3?'255,200,80':tl===2?'170,210,255':'120,220,255'});summonSfx(tl);
}
function updSoldier(s,dt){
if(s.dying>0){
s.dying-=dt;s.fa+=26*dt;s.sw=.2;
if(gore.length<860){var sa=s.fa+rnd(-.4,.4),sr=rnd(20,52);gore.push({x:s.x+Math.cos(sa)*sr,y:s.y+Math.sin(sa)*sr,vx:Math.cos(sa)*120,vy:Math.sin(sa)*120,t:.25,mt:.25,r:rnd(2,3.8),c:'#ffd24a',k:'e'})}
if(s.dying<=0){s.dead=true;heroDeathBoom(s)}
return;
}
s.cd-=dt;s.sw=Math.max(0,s.sw-dt);s.hurt=Math.max(0,s.hurt-dt);if(s.spHaste>0)s.spHaste=Math.max(0,s.spHaste-dt);if(s.spShield>0)s.spShield=Math.max(0,s.spShield-dt);
if(!s.sk&&s.lv>=2&&s.hp>0&&s.hp<=s.mhp*.5){s.sk=true;if(s.lv===2)knightHammer(s);else heroSlash(s)}
if(s.lv===3&&!s.flame&&s.hp>0&&s.hp<s.mhp*.15){s.flame=true;s.dmg=Math.round(s.dmg*1.5);s.cdA*=.75;ex.push({x:s.x,y:s.y,t:.55,r:110,c:'255,110,20'});fx.push({x:s.x,y:s.y,t:.6,c:'255,140,40'});dsh=Math.max(dsh,.25);unitSfx('heroIgnite');for(var q=0;q<22&&gore.length<860;q++){var aa=rnd(0,6.283),vv=rnd(60,220);gore.push({x:s.x,y:s.y,vx:Math.cos(aa)*vv,vy:Math.sin(aa)*vv,t:rnd(.4,.8),mt:.8,r:rnd(2,3.6),c:q%2?'#ff7a20':'#ffd24a',k:'e'})}}
if(s.flame&&gore.length<860&&Math.random()<.45){gore.push({x:s.x+rnd(-12,12),y:s.y+rnd(-12,12),vx:rnd(-25,25),vy:rnd(-45,-15),t:rnd(.25,.5),mt:.5,r:rnd(1.8,3.4),c:Math.random()<.5?'#ff6a1a':'#ffd24a',k:'e'})}
var rg=s.lv===1?36:s.lv===2?42:50,hr=s.lv===3?260:260,tg=null,bd=hr,tx,ty,mv=true,sh=hall(s);
mons.forEach(function(o){
if(o.hyp>0)return;
var d=Math.hypot(o.x-s.x,o.y-s.y);
var oh=hall(o);
if(sh!=='B'&&oh!=='B'&&sh!==oh)return;
if(d<bd){bd=d;tg=o}
});
if(tg){tx=tg.x;ty=tg.y;if(bd<=rg){mv=false;s.fa=Math.atan2(ty-s.y,tx-s.x);
if(s.cd<=0){s.cd=s.cdA;s.sw=s.swd;s.sdir=-(s.sdir||1);s.scnt=(s.scnt||0)+1;unitSfx('s'+s.lv);tg.hp-=(s.dmg)*(tg.df||1);tg.hurt=.1;if(s.flame)tg.burn=Math.max(tg.burn||0,3);fx.push({x:tg.x,y:tg.y,t:.25,c:s.flame?'255,120,30':'255,255,255'});
if(s.lv===3){
var hx=s.x+Math.cos(s.fa)*30,hy=s.y+Math.sin(s.fa)*30;
for(var hq=0;hq<6&&gore.length<860;hq++){var ha2=s.fa+rnd(-.95,.95),hv2=rnd(90,230);gore.push({x:hx,y:hy,vx:Math.cos(ha2)*hv2,vy:Math.sin(ha2)*hv2,t:rnd(.16,.32),mt:.32,r:rnd(1.3,2.5),c:s.flame?(hq%2?'#ff7a20':'#ffd24a'):(hq%2?'#ffe680':'#ffffff'),k:'e'})}
mons.forEach(function(o){if(o!==tg&&!(o.hyp>0)&&Math.hypot(o.x-s.x,o.y-s.y)<68&&adiff(Math.atan2(o.y-s.y,o.x-s.x),s.fa)<1.15){o.hp-=(s.dmg*.7)*(o.df||1);o.hurt=.1;if(s.flame)o.burn=Math.max(o.burn||0,3)}})
}
if(tg.hp<=(tg.dth||0)){var ix=mons.indexOf(tg);if(ix>=0)killMon(ix,-1)}}}}
else if(s.camp){
tx=s.bx;ty=s.by;
if(Math.hypot(tx-s.x,ty-s.y)<6){mv=false;s.fa=s.bfa!==undefined?s.bfa:0}
}
else{
if(s.lv===3&&hall(s)===['N','W','E'][s.l])s.wp=1;
var w=s.wp===0?EN[['N','W','E'][s.l]]:{x:s.wx,y:s.wy};tx=w.x;ty=w.y;
if(Math.hypot(tx-s.x,ty-s.y)<8){if(s.wp===0)s.wp=1;else{mv=false;if(s.lv===3)s.fa=[-1.5708,3.1416,0][s.l]}}
}
if(mv){var dx=tx-s.x,dy=ty-s.y,d=Math.hypot(dx,dy)||1,curSp=s.sp*(s.spHaste>0?2:1);moveSafe(s,dx/d*curSp*dt,dy/d*curSp*dt,s.lv===3?10:8,false);s.ph+=dt*(curSp/9);s.fa=Math.atan2(dy,dx)}
}
function drawSoldier(s){
var L=s.lv,sc=[0,.85,1.15,1.5][L],sp=Math.sin(s.ph)*3,t=performance.now()/1000;
var spr=s.sw>0?Math.max(0,Math.min(1,1-s.sw/s.swd)):0;
var dir=(L===3&&(s.sdir||1)<0)?-1:1;
// Snappy anticipation -> explosive whip -> crisp follow-through easing for hero & units
var easeS=function(q){
if(q<.18){var k=q/.18;return -.22*Math.sin(k*Math.PI*.5)}
var k2=(q-.18)/.82;return -.22+1.22*(1-Math.pow(1-k2,3.2));
};
var sSpan=L===3?1.72:L===2?1.45:1.32;
var a=s.sw>0?(dir*(-sSpan+2*sSpan*easeS(spr))):-.38;
var lunge=s.sw>0?(Math.sin(Math.min(1,spr*1.25)*Math.PI)*(L===3?6.5:L===2?3.5:2.2)):0;
var bodyTwist=s.sw>0?(dir*(easeS(spr)-.45)*(L===3?.34:.18)):0;
var handX=8+lunge*.45,handY=dir>0?4:-3.5;

ctx.save();ctx.translate(s.x+Math.cos(s.fa)*lunge,s.y+Math.sin(s.fa)*lunge);ctx.rotate(s.fa+bodyTwist);ctx.scale(sc,sc);ctx.lineCap='round';
ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(0,0,7,11,0,0,6.283);ctx.fill();
if(L===3){
// Hero royal crimson cape billowing dynamically with slash twist
ctx.fillStyle='#a01820';ctx.beginPath();ctx.moveTo(-2,-9);ctx.quadraticCurveTo(-24+Math.sin(s.ph)*3,-bodyTwist*18,-2,9);ctx.closePath();ctx.fill();
ctx.strokeStyle='#f2c94a';ctx.lineWidth=.85;ctx.stroke();
}
ctx.fillStyle=L===1?'#1c2634':L===2?'#8a939c':'#d8a93a';ctx.beginPath();ctx.ellipse(0,0,5.5,9.5,0,0,6.283);ctx.fill();
if(L===1){ctx.fillStyle='#b02a2a';ctx.beginPath();ctx.ellipse(-3,0,3,7,0,0,6.283);ctx.fill()}
if(L>=2){ctx.fillStyle=L===2?'#6c747c':'#b8861f';ctx.beginPath();ctx.ellipse(1,-9,4.2,3.4,0,0,6.283);ctx.ellipse(1,9,4.2,3.4,0,0,6.283);ctx.fill()}
if(L===2){ctx.fillStyle='#5a626a';ctx.beginPath();ctx.moveTo(6,-14);ctx.lineTo(14,-9);ctx.lineTo(12,0);ctx.lineTo(6,-3);ctx.closePath();ctx.fill();ctx.strokeStyle='#2a2f34';ctx.lineWidth=1;ctx.stroke()}

var flm=L===3&&s.flame,col=flm?'255,120,30':L===3?'140,225,255':L===2?'210,232,255':'235,248,255';
if(s.dying>0){
var dk=1-s.dying/.75;
ctx.strokeStyle='rgba(255,215,70,.85)';ctx.lineWidth=15;ctx.beginPath();ctx.arc(0,0,46+dk*10,0,6.283);ctx.stroke();
ctx.strokeStyle='rgba(255,140,30,.65)';ctx.lineWidth=8;ctx.beginPath();ctx.arc(0,0,34+dk*8,0,6.283);ctx.stroke();
ctx.strokeStyle='rgba(255,255,220,.95)';ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,0,54+dk*12,-1.3,1.3);ctx.stroke();
}else if(s.sw>0&&spr>.12){
var slFade=Math.sin(Math.min(1,(spr-.12)/.88)*Math.PI);
var aStart=dir*(-sSpan*.92);
var aMin=Math.min(a,aStart),aMax=Math.max(a,aStart);
if(L===3){
// HERO MULTI-LAYERED CELESTIAL / BLAZING SLASH ARC + CRESCENT WAVE + SPARK TRAIL
var hR=45;
// 1. Translucent swept energy fan
ctx.fillStyle=flm?'rgba(255,110,20,'+(.22*slFade)+')':'rgba(130,220,255,'+(.2*slFade)+')';
ctx.beginPath();ctx.moveTo(handX,handY);ctx.arc(handX,handY,hR+4,aMin,aMax);ctx.closePath();ctx.fill();
// 2. Outer wide aura ribbon
ctx.strokeStyle='rgba('+col+','+(.35*slFade)+')';ctx.lineWidth=18;
ctx.beginPath();ctx.arc(handX,handY,hR+2,aMin,aMax);ctx.stroke();
// 3. Tapered multi-ribbon motion trail
for(var trk=0;trk<6;trk++){
var p0=Math.max(.12,spr-.045*(trk+1)),a0=dir*(-sSpan+2*sSpan*easeS(p0));
ctx.strokeStyle=flm?(trk%2?'rgba(255,220,80,'+((.85-trk*.12)*slFade)+')':'rgba(255,95,20,'+((.85-trk*.12)*slFade)+')'):(trk===0?'rgba(255,255,255,'+(.92*slFade)+')':'rgba(140,225,255,'+((.8-trk*.11)*slFade)+')');
ctx.lineWidth=Math.max(1.5,11-trk*1.6);
ctx.beginPath();ctx.arc(handX,handY,hR-trk*1.4,Math.min(a0,a),Math.max(a0,a));ctx.stroke();
}
// 4. Razor-sharp white-gold leading edge crescent
ctx.strokeStyle=flm?'rgba(255,250,205,'+(.95*slFade)+')':'rgba(255,255,255,'+(.96*slFade)+')';ctx.lineWidth=2.6;
ctx.beginPath();ctx.arc(handX,handY,hR+3.5,a-.28*dir,a+.04*dir,dir<0);ctx.stroke();
// 5. Forward shockwave crescent ahead of the blade tip
var tipX=handX+Math.cos(a)*(hR+8),tipY=handY+Math.sin(a)*(hR+8);
ctx.strokeStyle=flm?'rgba(255,190,60,'+(.75*slFade)+')':'rgba(190,240,255,'+(.75*slFade)+')';ctx.lineWidth=2.2;
ctx.beginPath();ctx.arc(handX,handY,hR+11,a-.45,a+.45);ctx.stroke();
// 6. Glittering slash sparks along the arc
for(var spk=0;spk<4;spk++){
var sa3=a-dir*(spk*.24),sr3=hR-2+(spk%2)*6;
ctx.fillStyle=flm?'rgba(255,235,130,'+slFade+')':'rgba(235,250,255,'+slFade+')';
ctx.beginPath();ctx.arc(handX+Math.cos(sa3)*sr3,handY+Math.sin(sa3)*sr3,1.7-spk*.25,0,6.283);ctx.fill();
}
}else if(L===2){
// KNIGHT HEAVY CLEAVE TRAIL
var kR=35;
ctx.fillStyle='rgba(190,220,255,'+(.14*slFade)+')';
ctx.beginPath();ctx.moveTo(handX,handY);ctx.arc(handX,handY,kR,aMin,aMax);ctx.closePath();ctx.fill();
ctx.strokeStyle='rgba(170,210,255,'+(.55*slFade)+')';ctx.lineWidth=9.5;
ctx.beginPath();ctx.arc(handX,handY,kR,aMin,aMax);ctx.stroke();
ctx.strokeStyle='rgba(255,255,255,'+(.85*slFade)+')';ctx.lineWidth=2.2;
ctx.beginPath();ctx.arc(handX,handY,kR+2,a-.32,a+.05);ctx.stroke();
}else{
// SWORDSMAN CRISP STEEL SLASH ARC
var uR=31;
ctx.strokeStyle='rgba(225,245,255,'+(.52*slFade)+')';ctx.lineWidth=6.5;
ctx.beginPath();ctx.arc(handX,handY,uR,aMin,aMax);ctx.stroke();
ctx.strokeStyle='rgba(255,255,255,'+(.88*slFade)+')';ctx.lineWidth=1.8;
ctx.beginPath();ctx.arc(handX,handY,uR+1.5,a-.28,a+.04);ctx.stroke();
}
}

ctx.save();ctx.translate(handX,handY);ctx.rotate(a);
if(flm){
ctx.strokeStyle='rgba(255,80,10,'+(.45+.2*Math.sin(t*22))+')';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(2,0);ctx.lineTo(38,-1);ctx.stroke();
for(var fk=0;fk<7;fk++){var fx2=5+fk*4.8,fh=4+Math.sin(t*28+fk*1.9)*2.5,sd=fk%2?1:-1;ctx.fillStyle=fk%2?'rgba(255,130,20,.9)':'rgba(255,220,70,.95)';ctx.beginPath();ctx.moveTo(fx2-2,0);ctx.lineTo(fx2+1,sd*(2.5+fh));ctx.lineTo(fx2+3,0);ctx.closePath();ctx.fill()}
}else if(L===3){
ctx.strokeStyle='rgba(120,200,255,'+(s.sw>0?.65:.35)+')';ctx.lineWidth=s.sw>0?6.5:4.5;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(38,-1);ctx.stroke();
}
drawBladeQ(0,0,15,-2,L===1?30:L===2?34:37,-1,L===1?2.4:L===2?3.4:4.2,flm?'#fff2b2':L===1?'#e6edf2':L===2?'#c4ccd4':'#e8fbff',flm?'#ffd23a':'#ffffff',L===2?'#6c747c':'#8696a8',flm?'rgba(255,170,60,.8)':'rgba(255,255,255,.65)');
ctx.fillStyle='#3a2a1a';ctx.fillRect(-5,-1.1,6,2.2);ctx.fillStyle='#c9a24a';ctx.beginPath();ctx.ellipse(1.6,0,1.5,4.6,0,0,6.283);ctx.fill();ctx.strokeStyle='#6b4a14';ctx.lineWidth=.8;ctx.stroke();ctx.restore();

// Dynamic sword-arm follow-through reaching toward the active blade hand
ctx.strokeStyle=L===1?'#1c2634':L===2?'#8a939c':'#d8a93a';ctx.lineWidth=3;
ctx.beginPath();ctx.moveTo(2,dir>0?5:-5);ctx.lineTo(handX,handY);ctx.moveTo(2,dir>0?-5:5);ctx.lineTo(7,dir>0?2:-2);ctx.stroke();

if(L===3&&s.shd>0){ctx.fillStyle='#b8861f';ctx.beginPath();ctx.moveTo(6,-13);ctx.lineTo(14,-8);ctx.lineTo(12,1);ctx.lineTo(6,-2);ctx.closePath();ctx.fill();ctx.strokeStyle='#ffe680';ctx.lineWidth=1.3;ctx.stroke();ctx.fillStyle='#a01820';ctx.beginPath();ctx.arc(9.5,-5.5,2.2,0,6.283);ctx.fill()}
ctx.fillStyle='#c99a76';ctx.beginPath();ctx.arc(1,0,4.6,0,6.283);ctx.fill();
ctx.fillStyle=L===1?'#10161f':L===2?'#7a838c':'#e8b83a';ctx.beginPath();ctx.arc(1,0,5,Math.PI*.5,Math.PI*1.5);ctx.fill();
if(L===2){ctx.fillStyle='#b02a2a';ctx.fillRect(-6,-1,5,2)}
if(L===3){ctx.fillStyle='#c01c24';ctx.beginPath();ctx.moveTo(-3,-2);ctx.lineTo(-9,0);ctx.lineTo(-3,2);ctx.closePath();ctx.fill()}
if(s.spHaste>0){ctx.strokeStyle='rgba(120,255,210,'+(.45+.35*Math.sin(t*24))+')';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-10,-7);ctx.lineTo(-18,-9);ctx.moveTo(-11,0);ctx.lineTo(-21,0);ctx.moveTo(-10,7);ctx.lineTo(-18,9);ctx.stroke()}
if(s.spShield>0){var sa2=Math.min(1,s.spShield/.6);ctx.fillStyle='rgba(110,210,255,'+(.16*sa2)+')';ctx.beginPath();ctx.arc(0,0,15,0,6.283);ctx.fill();ctx.strokeStyle='rgba(150,230,255,'+((.6+.3*Math.sin(t*14))*sa2)+')';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,15,0,6.283);ctx.stroke()}
if(s.hurt>0){ctx.fillStyle='rgba(255,255,255,.4)';ctx.beginPath();ctx.arc(0,0,9,0,6.283);ctx.fill()}
ctx.restore();
if(s.hp<s.mhp){var w=L===3?30:22;ctx.fillStyle='#000';ctx.fillRect(s.x-w/2,s.y-18*sc-6,w,3);ctx.fillStyle='#6bd16b';ctx.fillRect(s.x-w/2,s.y-18*sc-6,w*Math.max(0,s.hp/s.mhp),3)}
}
function drawTower(){
var t=performance.now()/1000,x=tower.x,y=tower.y,k=tower.t/5,L=tl,i,a,cc=L===3?'255,200,80':L===2?'170,210,255':'90,220,255',hx=L===3?'#ffd45a':L===2?'#bcd6ff':'#4adfff';
var g=ctx.createRadialGradient(x,y,4,x,y,92);g.addColorStop(0,'rgba('+cc+',.3)');g.addColorStop(1,'rgba('+cc+',0)');ctx.fillStyle=g;ctx.fillRect(x-92,y-92,184,184);
ctx.fillStyle='#10161d';ctx.beginPath();for(i=0;i<8;i++){a=i*.785+.39;ctx.lineTo(x+Math.cos(a)*32,y+Math.sin(a)*32)}ctx.closePath();ctx.fill();ctx.strokeStyle=L===3?'#8a6a1a':L===2?'#8a9aaa':'#3a4a5c';ctx.lineWidth=4;ctx.stroke();
ctx.fillStyle='#182230';ctx.beginPath();for(i=0;i<8;i++){a=i*.785+.39;ctx.lineTo(x+Math.cos(a)*25,y+Math.sin(a)*25)}ctx.closePath();ctx.fill();
ctx.strokeStyle='rgba('+cc+',.75)';ctx.lineWidth=1.6;for(i=0;i<16;i++){a=i*.3927-t*.5;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*20,y+Math.sin(a)*20);ctx.lineTo(x+Math.cos(a)*(i%2?24:27),y+Math.sin(a)*(i%2?24:27));ctx.stroke()}
ctx.strokeStyle='rgba('+cc+',1)';ctx.lineWidth=3.5;ctx.beginPath();ctx.arc(x,y,35,-1.57,-1.57+6.283*k);ctx.stroke();
[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(c,n){var px=x+c[0]*24,py=y+c[1]*24;ctx.strokeStyle='rgba('+cc+','+(.25+.2*Math.sin(t*4+n))+')';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(x,y);ctx.stroke();ctx.fillStyle='#2a3644';ctx.fillRect(px-4,py-4,8,8);ctx.fillStyle=hx;ctx.beginPath();ctx.arc(px,py,2.6,0,6.283);ctx.fill()});
var hv=Math.sin(t*2)*3;
if(L>=2){ctx.strokeStyle=L===3?'#d8a93a':'#aab6c4';ctx.lineWidth=3;for(i=0;i<4;i++){a=i*1.5708+t*.8;ctx.beginPath();ctx.arc(x,y,16,a,a+.9);ctx.stroke()}}
ctx.fillStyle=hx;ctx.beginPath();ctx.moveTo(x,y-20+hv);ctx.lineTo(x+9,y+hv);ctx.lineTo(x,y+20+hv);ctx.lineTo(x-9,y+hv);ctx.closePath();ctx.fill();
ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(x,y-12+hv);ctx.lineTo(x+4,y+hv);ctx.lineTo(x,y+12+hv);ctx.lineTo(x-4,y+hv);ctx.closePath();ctx.fill();
if(L===3){for(i=0;i<6;i++){a=i*1.047+t*1.4;ctx.fillStyle='rgba(255,200,80,.9)';ctx.beginPath();ctx.moveTo(x+Math.cos(a)*22,y+Math.sin(a)*22-4);ctx.lineTo(x+Math.cos(a)*26,y+Math.sin(a)*26);ctx.lineTo(x+Math.cos(a)*22,y+Math.sin(a)*22+4);ctx.closePath();ctx.fill()}
for(i=0;i<4;i++){var fy=(t*30+i*18)%34;ctx.fillStyle='rgba(255,'+(150+i*20)+',60,'+((1-fy/34)*.6)+')';ctx.beginPath();ctx.arc(x+Math.sin(i*2+t)*6,y-14-fy+hv,Math.max(.5,3-fy/14),0,6.283);ctx.fill()}}
ctx.fillStyle='#d8f6ff';ctx.font='9px Georgia';ctx.textAlign='center';ctx.fillText('Summoning Tower Lv'+L+'  ·  Units '+sold.length,x,y-40);
}
var UD=[null,{hp:70,def:1,sp:125,dmg:18,k:4,cd:.3,cap:7},{hp:380,def:.4,sp:55,dmg:40,k:8,cd:.9,cap:7},{hp:900,def:.5,sp:80,dmg:90,k:14,cd:.5,cap:7}];
var ORE=[{n:'Bronze',c:150,r:4,col:'#c8793a',rgb:'200,121,58'},{n:'Silver',c:400,r:8,col:'#cfd9e4',rgb:'207,217,228'},{n:'Gold',c:800,r:12,col:'#f2c94a',rgb:'242,201,74'},{n:'Emerald',c:1600,r:25,col:'#3ddc84',rgb:'61,220,132'}],OREP=[{x:960,y:1160},{x:1040,y:1160},{x:1120,y:1160}];
var TH={sb:{c:'120,255,60',r:70,T:1},zb:{c:'205,170,120',r:80,T:1.1},c:{c:'255,120,30',r:85,T:1},kg:{c:'140,220,255',r:70,T:.9},kf:{c:'255,60,90',r:70,T:.8},ph:{c:'240,200,90',r:75,T:1},ak:{c:'170,80,255',r:85,T:.9},af:{c:'200,90,255',r:80,T:.8}};
function skey(){return taiActive+'|'+taiOwned+'|'+tl+'|'+katUp+'|'+goldKat+'|'+(tower?1:0)+'|'+own.join('')+'|'+hasDash+'|'+blood}
function oreRate(){var r=0;ores.forEach(function(t){if(t>=0)r+=ORE[t].r});return r}
function renderOre(i){var t=ores[i],c=Math.floor(coins),h='<div class="oh">Ore Post '+(i+1)+(t>=0?' · '+ORE[t].n+' (+'+ORE[t].r+'/s)':' · empty')+'</div>';
ORE.forEach(function(o,k){if(k<=t)return;var cost=o.c-(t>=0?ORE[t].c:0);h+='<button data-p="'+i+'" data-t="'+k+'" class="'+(c<cost?'no':'')+'" style="color:'+o.col+'">'+(t>=0?'Upgrade to ':'Build ')+o.n+' ore  +'+o.r+'/s  ('+cost+'c)</button>'});
if(t===3)h+='<div class="oh">Max tier</div>';orpEl.innerHTML=h}
function summonSfx(lv){
if(!ac)return;ini();var t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain(),k=lv===3?.75:lv===2?.9:1;
o.type='sine';o.frequency.setValueAtTime(150*k,t);o.frequency.exponentialRampToValueAtTime(400*k,t+.35);g.gain.setValueAtTime(.0008,t);g.gain.exponentialRampToValueAtTime(.08,t+.12);g.gain.exponentialRampToValueAtTime(.0008,t+.45);o.connect(g);g.connect(out);o.start(t);o.stop(t+.5);
[523,659,784,1047].forEach(function(f,i){var q=ac.createOscillator(),h=ac.createGain(),s=t+.08+i*.07;q.type='triangle';q.frequency.value=f*k;h.gain.setValueAtTime(.0008,s);h.gain.exponentialRampToValueAtTime(.05,s+.02);h.gain.exponentialRampToValueAtTime(.0008,s+.34);q.connect(h);h.connect(out);q.start(s);q.stop(s+.4)});
var d=ac.createOscillator(),dg=ac.createGain();d.frequency.setValueAtTime(110*k,t+.05);d.frequency.exponentialRampToValueAtTime(50,t+.25);dg.gain.setValueAtTime(.1,t+.05);dg.gain.exponentialRampToValueAtTime(.0008,t+.28);d.connect(dg);dg.connect(out);d.start(t+.05);d.stop(t+.3);
}
var uSfxT={};
function unitSfx(k){
if(!ac)return;ini();var t=ac.currentTime;
if(uSfxT[k]&&t-uSfxT[k]<(k==='s1'||k==='s2'||k==='s3'?.06:.14))return;
uSfxT[k]=t;
function nz(type,f0,f1,dur,vol,q,dly){
var st=t+(dly||0),s=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();
s.buffer=nbuf;fl.type=type;if(q)fl.Q.value=q;
fl.frequency.setValueAtTime(f0,st);if(f1!==f0)fl.frequency.exponentialRampToValueAtTime(f1,st+dur);
g.gain.setValueAtTime(.0008,st);g.gain.exponentialRampToValueAtTime(vol,st+Math.min(.022,dur*.25));g.gain.exponentialRampToValueAtTime(.0008,st+dur);
s.connect(fl);fl.connect(g);g.connect(out);s.start(st,Math.random()*.35);s.stop(st+dur+.02);
}
function osc(type,f0,f1,dur,vol,dly){
var st=t+(dly||0),o=ac.createOscillator(),g=ac.createGain();
o.type=type;o.frequency.setValueAtTime(f0,st);if(f1!==f0)o.frequency.exponentialRampToValueAtTime(f1,st+dur);
g.gain.setValueAtTime(.0008,st);g.gain.exponentialRampToValueAtTime(vol,st+Math.min(.018,dur*.22));g.gain.exponentialRampToValueAtTime(.0008,st+dur);
o.connect(g);g.connect(out);o.start(st);o.stop(st+dur+.02);
}
if(k==='s1'){
// Lv1 Swordsman: crisp, subtle steel slash (not loud)
var r=1+(Math.random()-.5)*.14;
nz('bandpass',2200*r,680*r,.11,.055,1.8,0);
osc('triangle',880*r,320*r,.075,.024,0);
}else if(k==='s2'){
// Lv2 Knight: heavier broadsword cleave + metallic edge ring
var r2=1+(Math.random()-.5)*.12;
nz('bandpass',1350*r2,380*r2,.15,.075,1.4,0);
osc('sawtooth',340*r2,130*r2,.11,.032,0);
osc('sine',1480*r2,1120*r2,.12,.018,.01);
}else if(k==='s3'){
// Lv3 Hero: celestial golden-flame blade whoosh + harmonic shimmer
var r3=1+(Math.random()-.5)*.1;
nz('bandpass',1900*r3,480*r3,.17,.085,1.3,0);
osc('triangle',620*r3,240*r3,.14,.038,0);
osc('sine',1320*r3,1760*r3,.15,.026,.015);
}else if(k==='hammerCall'){
// Lv2 Knight Skill: Thundercloud charge + deep anvil call
osc('sawtooth',130,310,.42,.085,0);
osc('sine',520,780,.36,.05,.08);
nz('bandpass',900,2400,.45,.07,2.2,.05);
}else if(k==='hammerHit'){
// Lv2 Knight Skill Impact: Thunderclap + seismic bass thud
nz('highpass',2600,1200,.24,.15,0,0);
nz('lowpass',460,140,.42,.22,0,0);
osc('sawtooth',140,34,.36,.18,0);
osc('triangle',920,180,.18,.07,0);
}else if(k==='heroSlash'){
// Lv3 Hero Skill (50% HP): Golden Final Slash celestial wave
nz('bandpass',2400,420,.38,.14,1.2,0);
osc('sawtooth',440,110,.34,.11,0);
osc('sine',1046,1568,.32,.065,.02);
osc('triangle',523,261,.36,.07,.04);
}else if(k==='heroIgnite'){
// Lv3 Hero Skill (<15% HP): Blazing Blade Ignition roar
nz('bandpass',700,2200,.36,.13,1.1,0);
osc('sawtooth',165,420,.32,.09,0);
osc('sine',880,1320,.28,.055,.06);
}else if(k==='shieldBreak'){
// Lv3 Hero Skill (Shield Break): Metallic shatter + heroic dash whoosh + spinning shield throw
osc('triangle',1850,620,.16,.09,0);
osc('sine',2480,1420,.2,.065,.02);
nz('bandpass',420,1900,.22,.11,2.0,.04);
osc('sine',520,780,.26,.055,.12);
}else if(k==='shieldLand'){
// Lv3 Hero Skill (Shield Impact): Golden shield detonation
nz('lowpass',620,150,.36,.19,0,0);
osc('triangle',320,58,.32,.15,0);
osc('sine',1180,590,.24,.065,0);
}else if(k==='heroSpin'){
// Lv3 Hero Ultimate Trigger (0 HP): Rising golden blade vortex
osc('sine',280,880,.68,.09,0);
osc('triangle',420,1260,.68,.065,.05);
nz('bandpass',1200,3200,.68,.085,2.4,0);
}else if(k==='heroUltBoom'){
// Lv3 Hero Ultimate Finisher: Grand Golden Explosion
nz('lowpass',520,110,.55,.24,0,0);
nz('bandpass',1800,420,.45,.15,1.1,0);
osc('sawtooth',125,30,.48,.2,0);
osc('sine',784,1175,.42,.075,0);
osc('triangle',523,130,.45,.11,.02);
}
}
function heroDeathBoom(u){
var R=185,j,q;
ex.push({x:u.x,y:u.y,t:.75,r:R+45,c:'255,210,60'});
ex.push({x:u.x,y:u.y,t:.5,r:R*.7,c:'255,100,20'});
dsh=Math.max(dsh,.55);slowT=Math.max(slowT,.2);unitSfx('heroUltBoom');
addDecal(u.x,u.y,38,'#1a1210');

for(q=0;q<44&&gore.length<860;q++){var aa=rnd(0,6.283),vv=rnd(90,380);gore.push({x:u.x,y:u.y,vx:Math.cos(aa)*vv,vy:Math.sin(aa)*vv,t:rnd(.45,1.0),mt:1.0,r:rnd(2,4),c:q%3===0?'#fff2a0':q%2?'#ff8a20':'#ffd24a',k:'e'})}
for(j=mons.length-1;j>=0;j--){var o=mons[j],dx=o.x-u.x,dy=o.y-u.y,d=Math.hypot(dx,dy);
if(d<R+6*o.sc){o.hp-=2500;o.hurt=.25;if(d>0)shove(o,dx/d,dy/d,95,.6);fx.push({x:o.x,y:o.y,t:.45,c:'255,220,80'});pops.push({x:o.x,y:o.y-24,t:1.1,txt:'-2500',c:'255,220,80',s:1.4});if(o.hp<=(o.dth||0))killMon(j,-1)}}
}
function throwHeroShield(u){
var tg=null,bd=520,h=hall(u);
mons.forEach(function(o){if(o.hyp>0)return;var d=Math.hypot(o.x-u.x,o.y-u.y);if(d<bd&&(h==='B'||hall(o)==='B'||hall(o)===h)){bd=d;tg=o}});
if(!tg)mons.forEach(function(o){if(o.hyp>0)return;var d=Math.hypot(o.x-u.x,o.y-u.y);if(d<620){bd=d;tg=o}});
var tx=tg?tg.x:u.x+Math.cos(u.fa)*180,ty=tg?tg.y:u.y+Math.sin(u.fa)*180,ang=Math.atan2(ty-u.y,tx-u.x),dist=Math.hypot(tx-u.x,ty-u.y);
u.fa=ang;
var lungeDist=Math.max(0,Math.min(dist-24,220));
if(lungeDist>8){
moveSafe(u,Math.cos(ang)*lungeDist,Math.sin(ang)*lungeDist,10,false);
u.sw=.32;u.spHaste=Math.max(u.spHaste||0,.9);
ex.push({x:u.x,y:u.y,t:.35,r:65,c:'255,230,110'});
}
hshd.push({sx:u.x,sy:u.y,x:tx,y:ty,ang:ang,t:0,T:.42,r:125,dmg:1500});
ex.push({x:u.x,y:u.y,t:.35,r:55,c:'255,215,90'});
unitSfx('shieldBreak');

}
function updateHeroShields(dt){
for(var i=hshd.length-1;i>=0;i--){
var s=hshd[i];s.t+=dt;
if(s.t>=s.T){
ex.push({x:s.x,y:s.y,t:.65,r:s.r+40,c:'255,210,70'});
ex.push({x:s.x,y:s.y,t:.45,r:s.r*.7,c:'255,120,30'});
dsh=Math.max(dsh,.4);unitSfx('shieldLand');addDecal(s.x,s.y,28,'#1a1210');
for(var q=0;q<32&&gore.length<860;q++){var aa=rnd(0,6.283),vv=rnd(80,320);gore.push({x:s.x,y:s.y,vx:Math.cos(aa)*vv,vy:Math.sin(aa)*vv,t:rnd(.35,.8),mt:.8,r:rnd(1.8,3.6),c:q%2?'#ffd24a':'#fff2a8',k:'e'})}
var fa=s.ang!==undefined?s.ang:Math.atan2(s.y-s.sy,s.x-s.sx),fxu=Math.cos(fa),fyu=Math.sin(fa);
for(var j=mons.length-1;j>=0;j--){var o=mons[j],dx=o.x-s.x,dy=o.y-s.y,d=Math.hypot(dx,dy);
if(d<s.r+6*o.sc){o.hp-=s.dmg;o.hurt=.22;var rx=d>1?dx/d:fxu,ry=d>1?dy/d:fyu,px=fxu*.72+rx*.28,py=fyu*.72+ry*.28,pl=Math.hypot(px,py)||1;shove(o,px/pl,py/pl,175,.8);fx.push({x:o.x,y:o.y,t:.45,c:'255,215,80'});pops.push({x:o.x,y:o.y-24,t:1.1,txt:'-'+s.dmg,c:'255,220,80',s:1.35});if(o.hp<=(o.dth||0))killMon(j,-1)}}
hshd.splice(i,1);
}
}
}
function drawHeroShields(){
var t=performance.now()/1000;
hshd.forEach(function(s){
var k=Math.min(1,s.t/s.T);
ctx.fillStyle='rgba(255,205,70,'+(.09+.14*k)+')';ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,6.283);ctx.fill();
ctx.strokeStyle='rgba(255,220,90,'+(.55+.35*Math.sin(t*16))+')';ctx.lineWidth=2.5;ctx.setLineDash([8,6]);ctx.beginPath();ctx.arc(s.x,s.y,s.r*(1-.2*k),0,6.283);ctx.stroke();ctx.setLineDash([]);
ctx.strokeStyle='rgba(255,245,180,.9)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(s.x,s.y,s.r*(1-k),0,6.283);ctx.stroke();
var px=s.sx+(s.x-s.sx)*k,py=s.sy+(s.y-s.sy)*k,ah=Math.sin(Math.PI*k)*42;
ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(px,py,11,5,0,0,6.283);ctx.fill();
ctx.save();ctx.translate(px,py-ah);ctx.rotate(s.t*28);
ctx.strokeStyle='rgba(255,215,80,.45)';ctx.lineWidth=5;ctx.beginPath();ctx.arc(0,0,15,0,6.283);ctx.stroke();
ctx.fillStyle='#b8861f';ctx.beginPath();ctx.arc(0,0,12,0,6.283);ctx.fill();
ctx.fillStyle='#e8b83a';ctx.beginPath();ctx.arc(0,0,9.5,0,6.283);ctx.fill();
ctx.strokeStyle='#fff3b0';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,11.5,0,6.283);ctx.stroke();
ctx.fillStyle='#a01820';ctx.beginPath();ctx.moveTo(0,-6);ctx.lineTo(5,0);ctx.lineTo(0,6);ctx.lineTo(-5,0);ctx.closePath();ctx.fill();
ctx.restore();
});
}
function hurtUnit(u,d){if(u.dead||u.dying>0)return;if(u.spShield>0){fx.push({x:u.x,y:u.y,t:.2,c:'140,220,255'});return}if(u.lv===3&&u.shd>0){u.shd-=d;u.hurt=.2;fx.push({x:u.x,y:u.y,t:.25,c:'255,215,90'});if(u.shd<=0){var rem=-u.shd;u.shd=0;throwHeroShield(u);if(rem>0){u.hp-=rem*u.def;if(u.hp<=0){u.hp=0;u.dying=.75;u.spinA=u.fa;unitSfx('heroSpin');}}}return}u.hp-=d*u.def;u.hurt=.25;if(u.hp<=0){u.hp=0;if(u.lv===3){u.dying=.75;u.spinA=u.fa;unitSfx('heroSpin');}else{u.dead=true;fx.push({x:u.x,y:u.y,t:.5,c:'255,255,255'})}}}
// ---- Boss attacks are stopped by unbroken gates (they damage the gate instead of passing through) ----
function bossGate(x0,y0,x1,y1){var L=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.ceil(L/6)),i,k,b,x,y;for(i=0;i<=n;i++){x=x0+(x1-x0)*i/n;y=y0+(y1-y0)*i/n;for(k=0;k<bars.length;k++){b=bars[k];if(b.broken)continue;if(x>b.x&&x<b.x+b.w&&y>b.y&&y<b.y+b.h){var j=Math.max(0,i-1);return {b:b,x:x,y:y,px:x0+(x1-x0)*j/n,py:y0+(y1-y0)*j/n}}}}return null}
function gateAt(x,y,pad){for(var k=0;k<bars.length;k++){var b=bars[k];if(!b.broken&&x>b.x-pad&&x<b.x+b.w+pad&&y>b.y-pad&&y<b.y+b.h+pad)return b}return null}
function gateDmg(b,d,x,y){if(!b||b.broken)return;if(b.sh>0){fx.push({x:x,y:y,t:.3,c:'120,230,255'});return}if(!(b.shcd>0)&&b.hp-d<b.mhp*.1){gateShieldOn(b);return}b.hp-=d;fx.push({x:x,y:y,t:.35,c:'255,190,110'});if(b.hp<=0){b.hp=0;b.broken=true;say('The wall fell! Press R to rebuild (10c).')}}
function gateBlast(h){if(inBase(h.x,h.y,-2))return;for(var k=0;k<bars.length;k++){var b=bars[k];if(b.broken)continue;var cx=Math.max(b.x,Math.min(h.x,b.x+b.w)),cy=Math.max(b.y,Math.min(h.y,b.y+b.h));if(Math.hypot(h.x-cx,h.y-cy)<h.r){gateDmg(b,150+wv.n*6,cx,cy);return}}}
function pickTarget(o){
var c=[],R=260;function add(q,w){if(Math.hypot(q.x-o.x,q.y-o.y)<R)for(var i=0;i<w;i++)c.push({x:q.x,y:q.y})}
add(p,3);allies.forEach(function(a){add(a,1)});archers.forEach(function(a){add(a,1)});guards.forEach(function(a){add(a,1)});sold.forEach(function(u){add(u,2)});
if(!c.length)return null;var r=c[ri(c.length)],g=bossGate(o.x,o.y,r.x,r.y);if(g){r={x:g.px,y:g.py}}return r;
}
function landThrow(h){
var d=TH[h.k];ex.push({x:h.x,y:h.y,t:.5,r:h.r+30,c:d.c});dsh=Math.max(dsh,.25);zap(6);
if(h.k==='kg'){bolts.push({x:h.x,y:h.y,t:.35,s:rnd(0,1000)});zap(3)}
for(var i=0;i<14&&gore.length<580;i++){var a=rnd(0,6.283),v=rnd(40,180);gore.push({x:h.x,y:h.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:rnd(.3,.8),mt:.8,r:rnd(1.5,3.4),c:'rgb('+d.c+')',k:'e'})}
addDecal(h.x,h.y,22,h.k==='sb'?'#2a6a1a':(h.k==='zb'?'#3a3025':'#1a1210'));
gateBlast(h);if(Math.hypot(p.x-h.x,p.y-h.y)<h.r+8&&!bossGate(h.x,h.y,p.x,p.y)){playerDamage(150);hurtT=.3}
sold.forEach(function(u){if(Math.hypot(u.x-h.x,u.y-h.y)<h.r+6&&!bossGate(h.x,h.y,u.x,u.y))hurtUnit(u,150)});
allies.concat(guards,archers).forEach(function(a){if(Math.hypot(a.x-h.x,a.y-h.y)<h.r+6)fx.push({x:a.x,y:a.y,t:.35,c:d.c})});
}
function drawThrows(){
var t=performance.now()/1000;
thw.forEach(function(h){var d=TH[h.k],k=h.t/h.T,cc=d.c;
ctx.fillStyle='rgba('+cc+','+(.08+.14*k)+')';ctx.beginPath();ctx.arc(h.x,h.y,h.r,0,6.283);ctx.fill();
ctx.strokeStyle='rgba('+cc+','+(.55+.35*Math.sin(t*14))+')';ctx.lineWidth=2.5;ctx.setLineDash([8,6]);ctx.beginPath();ctx.arc(h.x,h.y,h.r*(1-.2*k),0,6.283);ctx.stroke();ctx.setLineDash([]);
ctx.strokeStyle='rgba('+cc+',.9)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(h.x,h.y,h.r*(1-k),0,6.283);ctx.stroke();
if(h.k!=='kg'){var px=h.sx+(h.x-h.sx)*k,py=h.sy+(h.y-h.sy)*k,ah=Math.sin(Math.PI*k)*46;
ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(px,py,8,4,0,0,6.283);ctx.fill();
if(h.k==='zb'){ctx.save();ctx.translate(px,py-ah);ctx.rotate(t*8);ctx.fillStyle='#6a6258';ctx.beginPath();ctx.moveTo(-9,-4);ctx.lineTo(-3,-10);ctx.lineTo(8,-6);ctx.lineTo(10,4);ctx.lineTo(0,10);ctx.lineTo(-8,6);ctx.closePath();ctx.fill();ctx.strokeStyle='#2a2620';ctx.lineWidth=1.5;ctx.stroke();ctx.restore()}
else{ctx.fillStyle='rgba('+cc+',.3)';ctx.beginPath();ctx.arc(px,py-ah,13,0,6.283);ctx.fill();ctx.fillStyle='rgb('+cc+')';ctx.beginPath();ctx.arc(px,py-ah,7,0,6.283);ctx.fill();ctx.fillStyle='rgba(255,255,255,.8)';ctx.beginPath();ctx.arc(px-2,py-ah-2,2.4,0,6.283);ctx.fill()}}});
bolts.forEach(function(b){var al=b.t/.35,x=b.x+Math.sin(b.s)*14,y=b.y-330,i,pts=[[x,y]];for(i=1;i<9;i++)pts.push([b.x+(x-b.x)*(1-i/9)+Math.sin(b.s+i*12.9)*22*(1-i/9),y+(b.y-y)*i/9]);pts.push([b.x,b.y]);
ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='rgba(120,200,255,'+(.35*al)+')';ctx.lineWidth=14;ctx.beginPath();pts.forEach(function(q,n){if(n)ctx.lineTo(q[0],q[1]);else ctx.moveTo(q[0],q[1])});ctx.stroke();
ctx.strokeStyle='rgba(235,250,255,'+al+')';ctx.lineWidth=3.5;ctx.beginPath();pts.forEach(function(q,n){if(n)ctx.lineTo(q[0],q[1]);else ctx.moveTo(q[0],q[1])});ctx.stroke();
ctx.fillStyle='rgba(200,235,255,'+(.6*al)+')';ctx.beginPath();ctx.arc(b.x,b.y,22*al+6,0,6.283);ctx.fill()});
}
function drawShop(){
var x=SHOP.x,y=SHOP.y,t=performance.now()/1000,i,g=ctx.createRadialGradient(x,y,6,x,y,80);g.addColorStop(0,'rgba(255,210,120,.24)');g.addColorStop(1,'rgba(255,210,120,0)');ctx.fillStyle=g;ctx.fillRect(x-82,y-82,164,164);
ctx.fillStyle='#2a2118';ctx.fillRect(x-42,y-30,84,58);
ctx.fillStyle='#3a2a1a';ctx.fillRect(x-38,y-28,76,9);ctx.fillStyle='#9aa5ae';ctx.fillRect(x-33,y-26,14,3);ctx.fillRect(x-14,y-26,22,2);ctx.fillStyle='#d36bff';ctx.beginPath();ctx.arc(x+16,y-24,3,0,6.283);ctx.fill();ctx.fillStyle='#f2c94a';ctx.fillRect(x+24,y-27,10,3);
ctx.fillStyle='#5a3d22';ctx.fillRect(x-36,y-6,72,20);ctx.fillStyle='#7a5632';ctx.fillRect(x-36,y-6,72,5);ctx.strokeStyle='#2a1a0c';ctx.lineWidth=2;ctx.strokeRect(x-36,y-6,72,20);
ctx.fillStyle='#f2c94a';for(i=0;i<4;i++){ctx.beginPath();ctx.ellipse(x-26,y-2-i*2,5,2,0,0,6.283);ctx.fill()}ctx.strokeStyle='#a8861f';ctx.lineWidth=1;for(i=0;i<4;i++){ctx.beginPath();ctx.ellipse(x-26,y-2-i*2,5,2,0,0,6.283);ctx.stroke()}
ctx.fillStyle='#1a1a1a';ctx.fillRect(x-8,y-3,16,4);ctx.fillRect(x-6,y,4,5);ctx.fillStyle='#3a4148';ctx.fillRect(x+10,y-4,14,3);ctx.fillStyle='#4a3a28';ctx.fillRect(x+26,y-5,8,8);
for(i=0;i<8;i++){ctx.fillStyle=i%2?'#e8dcc0':'#b02a2a';ctx.fillRect(x-40+i*10,y-34,10,13)}
ctx.fillStyle='#b02a2a';for(i=0;i<8;i+=2){ctx.beginPath();ctx.arc(x-35+i*10,y-21,5,0,3.1416);ctx.fill()}ctx.fillStyle='#e8dcc0';for(i=1;i<8;i+=2){ctx.beginPath();ctx.arc(x-35+i*10,y-21,5,0,3.1416);ctx.fill()}
ctx.strokeStyle='#2a1a0c';ctx.lineWidth=1.5;ctx.strokeRect(x-40,y-34,80,13);
var fl=.75+.25*Math.sin(t*9)+Math.sin(t*23)*.05;g=ctx.createRadialGradient(x+36,y-30,1,x+36,y-30,22);g.addColorStop(0,'rgba(255,190,80,'+(.6*fl)+')');g.addColorStop(1,'rgba(255,190,80,0)');ctx.fillStyle=g;ctx.fillRect(x+14,y-52,44,44);
ctx.fillStyle='#c8862a';ctx.fillRect(x+33,y-33,6,7);ctx.fillStyle='#ffe9a0';ctx.fillRect(x+34.5,y-31.5,3,4);
ctx.textAlign='center';ctx.font='bold 11px Georgia';ctx.fillStyle='rgba(80,220,255,.35)';ctx.fillText('SHOP',x,y-40);ctx.fillText('SHOP',x+.6,y-40.6);ctx.fillStyle='#bff6ff';ctx.fillText('SHOP',x,y-40.5);
}
function drawOres(){
var t=performance.now()/1000;
OREP.forEach(function(q,i){var tr=ores[i];
ctx.fillStyle='#232a31';ctx.beginPath();ctx.arc(q.x,q.y,17,0,6.283);ctx.fill();ctx.strokeStyle='#3d4852';ctx.lineWidth=3;ctx.stroke();
if(tr<0){ctx.strokeStyle='rgba(200,200,160,.45)';ctx.lineWidth=2;ctx.setLineDash([4,4]);ctx.beginPath();ctx.arc(q.x,q.y,22,0,6.283);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle='rgba(220,220,180,.75)';ctx.font='bold 16px Georgia';ctx.textAlign='center';ctx.fillText('+',q.x,q.y+6);ctx.font='8px Georgia';ctx.fillText('ORE POST',q.x,q.y+32);return}
var o=ORE[tr],g=ctx.createRadialGradient(q.x,q.y,2,q.x,q.y,38);g.addColorStop(0,'rgba('+o.rgb+',.4)');g.addColorStop(1,'rgba('+o.rgb+',0)');ctx.fillStyle=g;ctx.fillRect(q.x-38,q.y-38,76,76);
for(var k=0;k<5;k++){var a=k*1.257+.3,h=8+(k%3)*4;ctx.fillStyle=o.col;ctx.beginPath();ctx.moveTo(q.x+Math.cos(a)*5,q.y+Math.sin(a)*5);ctx.lineTo(q.x+Math.cos(a-.35)*12,q.y+Math.sin(a-.35)*12);ctx.lineTo(q.x+Math.cos(a)*(10+h*.6),q.y+Math.sin(a)*(10+h*.6));ctx.lineTo(q.x+Math.cos(a+.35)*12,q.y+Math.sin(a+.35)*12);ctx.closePath();ctx.fill();ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.moveTo(q.x+Math.cos(a)*5,q.y+Math.sin(a)*5);ctx.lineTo(q.x+Math.cos(a-.35)*12,q.y+Math.sin(a-.35)*12);ctx.lineTo(q.x+Math.cos(a)*(10+h*.6),q.y+Math.sin(a)*(10+h*.6));ctx.closePath();ctx.fill()}
ctx.strokeStyle='rgba(255,255,255,'+(.5+.4*Math.sin(t*5+i))+')';ctx.lineWidth=1.4;[[-8,-6],[9,5]].forEach(function(s,n){var ph=Math.sin(t*3+n+i)*.5+.5;ctx.beginPath();ctx.moveTo(q.x+s[0]-4*ph,q.y+s[1]);ctx.lineTo(q.x+s[0]+4*ph,q.y+s[1]);ctx.moveTo(q.x+s[0],q.y+s[1]-4*ph);ctx.lineTo(q.x+s[0],q.y+s[1]+4*ph);ctx.stroke()});
var ph2=(t+i*.33)%1;ctx.fillStyle='rgba(255,230,120,'+(1-ph2)+')';ctx.font='bold 11px Georgia';ctx.textAlign='center';ctx.fillText('+'+o.r,q.x,q.y-22-ph2*22);});
}
function ding(){if(!ac)return;var t=ac.currentTime;if(ding.l&&t-ding.l<.09)return;ding.l=t;ini();var o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.setValueAtTime(1568,t);o.frequency.exponentialRampToValueAtTime(2093,t+.1);g.gain.setValueAtTime(.035,t);g.gain.exponentialRampToValueAtTime(.0008,t+.16);o.connect(g);g.connect(out);o.start(t);o.stop(t+.18)}
function sniperSfx(){if(!ac)return;ini();var t=ac.currentTime;
function nz(type,f,dur,v){var s=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nbuf;fl.type=type;fl.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+dur);s.connect(fl);fl.connect(g);g.connect(out);s.start(t,Math.random()*.3);s.stop(t+dur+.02)}
nz('highpass',3200,.08,.16);nz('lowpass',700,.35,.32);nz('lowpass',260,.9,.1);
var o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(95,t);o.frequency.exponentialRampToValueAtTime(32,t+.3);g.gain.setValueAtTime(.26,t);g.gain.exponentialRampToValueAtTime(.0008,t+.34);o.connect(g);g.connect(out);o.start(t);o.stop(t+.36)}
var asnp=[];
function allySniper(al2,k){
var a=al2.fa,len=Math.min(1100,rayLen(al2.x,al2.y,a,1100)),c=Math.cos(a),s=Math.sin(a),j;
al2.snT=.45;asnp.push({x:al2.x,y:al2.y,a:a,len:len,t:.45});sniperSfx();
for(j=mons.length-1;j>=0;j--){var o=mons[j];if(o.hyp>0)continue;var dx=o.x-al2.x,dy=o.y-al2.y,al=dx*c+dy*s,pr=Math.abs(-dx*s+dy*c);
if(al>0&&al<len+20&&pr<14+7*o.sc){var dm=810+(o.boss?o.mhp*.045:0);o.hp-=dm;o.hurt=.2;shove(o,c,s,50,.5);fx.push({x:o.x,y:o.y,t:.4,c:'190,230,255'});pops.push({x:o.x,y:o.y-24,t:1,txt:'-'+Math.round(dm),c:'190,230,255',s:1.2});if(o.hp<=(o.dth||0))killMon(j,k)}}
}
function allyBazooka(al2,k,tg){
var a=al2.fa,dm=3600+(tg&&tg.boss?tg.mhp*.2:0);
al2.bzT=.55;addBul(al2.x,al2.y,a,dm,k,'bz');
ex.push({x:al2.x-Math.cos(a)*16,y:al2.y-Math.sin(a)*16,t:.35,r:38,c:'255,140,30'});
fx.push({x:al2.x+Math.cos(a)*28,y:al2.y+Math.sin(a)*28,t:.45,c:'255,180,60'});
for(var i=0;i<16&&gore.length<860;i++){var ba=a+Math.PI+rnd(-.6,.6),bv=rnd(80,240);gore.push({x:al2.x-Math.cos(a)*16,y:al2.y-Math.sin(a)*16,vx:Math.cos(ba)*bv,vy:Math.sin(ba)*bv,t:rnd(.35,.7),mt:.7,r:rnd(2.5,5),c:i%2?'#ff7a20':'#8a9096',k:i%2?'e':'u'})}
sniperSfx();zap(6);
}
