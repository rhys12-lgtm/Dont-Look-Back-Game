function update2(dt){
if(slowT>0){slowT-=dt;dt*=.35}
var dx=0,dy=0,i,j,o;
cd2=Math.max(0,cd2-dt);flash=Math.max(0,flash-dt);hurtT=Math.max(0,hurtT-dt);tmr+=dt;goldenAppleT=Math.max(0,goldenAppleT-dt);goldenShieldT=Math.max(0,goldenShieldT-dt);if(goldenShieldT<=0)goldenShield=0;if(taiAnim){taiAnim.t+=dt;if(taiAnim.t>=(taiAnim.dur||.14))taiAnim=null}comboT-=dt;if(comboT<=0)combo=0;coins+=(2+oreRate())*dt;cd3=Math.max(0,cd3-dt);goldSlashCd=Math.max(0,goldSlashCd-dt);
if(snp){snp.t-=dt;if(snp.t<=0)snp=null}
for(i=asnp.length-1;i>=0;i--){asnp[i].t-=dt;if(asnp[i].t<=0)asnp.splice(i,1)}
for(i=cl.length-1;i>=0;i--){cl[i].t-=dt;if(cl[i].t<=0)cl.splice(i,1)}
for(i=pops.length-1;i>=0;i--){var pp=pops[i];pp.t-=dt*.9;pp.y-=26*dt;if(pp.t<=0)pops.splice(i,1)}
for(i=ghosts.length-1;i>=0;i--){ghosts[i].t-=dt;if(ghosts[i].t<=0)ghosts.splice(i,1)}for(i=vfx.length-1;i>=0;i--){vfx[i].t-=dt;if(vfx[i].t<=0)vfx.splice(i,1)}
for(i=hamm.length-1;i>=0;i--){var hm2=hamm[i];hm2.t-=dt;if(!hm2.hit&&hm2.t<=.2){hm2.hit=true;hammerHit(hm2)}if(hm2.t<=0)hamm.splice(i,1)}
if(lb&&leaves.length<160){var pr2=1-lb.t/.6,LL=lb.len*Math.min(1,pr2*5),lc=Math.cos(lb.a),ls=Math.sin(lb.a);for(var q=0;q<3;q++){var ld=rnd(10,Math.max(20,LL)),lsd=rnd(-1,1);leaves.push({x:lb.x+lc*ld-ls*lsd*22,y:lb.y+ls*ld+lc*lsd*22,vx:lc*rnd(40,140)-ls*lsd*90,vy:ls*rnd(40,140)+lc*lsd*90,a:rnd(0,6.28),w:rnd(-9,9),r:rnd(4,8),t:rnd(.4,.8)})}}
if(dashV){dashV.t-=dt;moveSafe(p,dashV.x*dt,dashV.y*dt,8,false);ghosts.push({x:p.x,y:p.y,a:dashV.a,t:.3,f:dashV.f});dashSlash();if(ghosts.length>50)ghosts.shift();if(gore.length<860)gore.push({x:p.x,y:p.y,vx:rnd(-30,30),vy:rnd(-30,30),t:rnd(.4,.8),mt:.8,r:rnd(2,4),c:'#cfc8b4',k:'u'});if(dashV.t<=0)dashV=null}
if(hb2){hb2.t-=dt;if(hb2.t<=0)hb2=null}if(lb){lb.t-=dt;if(lb.t<=0)lb=null}
for(i=fx.length-1;i>=0;i--){fx[i].t-=dt;if(fx[i].t<=0)fx.splice(i,1)}
for(i=leaves.length-1;i>=0;i--){var lf=leaves[i];lf.t-=dt;lf.x+=lf.vx*dt;lf.y+=lf.vy*dt;lf.a+=lf.w*dt;if(lf.t<=0)leaves.splice(i,1)}
if(sw){sw.t+=dt;if(sw.big&&sw.t<sw.dur*.55&&gore.length<860){var ca=rnd(0,6.283),cr=rnd(50,95);gore.push({x:p.x+Math.cos(ca)*cr,y:p.y+Math.sin(ca)*cr,vx:-Math.cos(ca)*170,vy:-Math.sin(ca)*170,t:.35,mt:.35,r:rnd(1.5,3.2),c:sw.gold?'#ffd24a':'#ff3030',k:'e'})}if(!sw.hit&&sw.t>=sw.ht){sw.hit=true;slashHit()}if(sw.t>=sw.dur)sw=null}
for(i=thw.length-1;i>=0;i--){var hh=thw[i];hh.t+=dt;if(hh.t>=hh.T){landThrow(hh);thw.splice(i,1)}}
for(i=bolts.length-1;i>=0;i--){bolts[i].t-=dt;if(bolts[i].t<=0)bolts.splice(i,1)}
for(i=msl.length-1;i>=0;i--){var mq=msl[i];
if(!mq.f){mq.t+=dt;if(mq.t>=mq.tel){mq.f=true;mq.t=0;zap(6);dsh=Math.max(dsh,.3)}}
else{mq.t+=dt;mq.x+=Math.cos(mq.a)*720*dt;mq.y+=Math.sin(mq.a)*720*dt;
if(inWall(mq.x,mq.y)||mq.t>.9){msl.splice(i,1);continue}
var mg=gateAt(mq.x,mq.y,18);if(mg){gateDmg(mg,300+wv.n*10,mq.x,mq.y);dsh=Math.max(dsh,.25);msl.splice(i,1);continue}
if(!mq.hp&&Math.hypot(p.x-mq.x,p.y-mq.y)<95&&!bossGate(mq.x,mq.y,p.x,p.y)){mq.hp=1;playerDamage(300);hurtT=.4;dsh=Math.max(dsh,.35);fx.push({x:p.x,y:p.y,t:.4,c:'190,110,255'})}
sold.forEach(function(u){if(!u.dead&&mq.h.indexOf(u)<0&&Math.hypot(u.x-mq.x,u.y-mq.y)<95&&!bossGate(mq.x,mq.y,u.x,u.y)){mq.h.push(u);hurtUnit(u,300)}})}}
if(hpv<=0){end2(false);return}
for(i=ex.length-1;i>=0;i--){ex[i].t-=dt;if(ex[i].t<=0)ex.splice(i,1)}
for(i=decals.length-1;i>=0;i--){decals[i].t-=dt;if(decals[i].t<=0)decals.splice(i,1)}
for(i=gore.length-1;i>=0;i--){var g=gore[i];g.t-=dt;g.x+=g.vx*dt;g.y+=g.vy*dt;if(phase===2&&(g.k==='d'||g.k==='c')&&inBase(g.x,g.y,4)){gore.splice(i,1);continue}var fr=Math.pow(g.k==='u'?.4:g.k==='m'?.25:.05,dt);g.vx*=fr;g.vy*=fr;if(g.k==='m'){var mdx=p.x-g.x,mdy=p.y-g.y,md=Math.hypot(mdx,mdy)||1;if(g.t<.6){g.vx+=mdx/md*1400*dt;g.vy+=mdy/md*1400*dt}if(md<14)g.t=0}if(g.vr!==undefined)g.rot+=g.vr*dt;if(g.k==='u')g.r+=dt*12;
if(g.t<=0){if(g.k==='d'&&!(phase===2&&inBase(g.x,g.y,g.r*1.4))&&decals.length<260&&Math.random()<.6)decals.push({x:g.x,y:g.y,r:g.r*1.4,c:g.c,t:3,b:null});if(g.k==='b'&&gore.length<600)for(var q=0;q<3;q++)gore.push({x:g.x,y:g.y,vx:rnd(-30,30),vy:rnd(-30,30),t:rnd(.8,1.5),mt:1.5,r:rnd(2,4),c:'#d6cfba',k:'u'});gore.splice(i,1)}}
for(i=gs.length-1;i>=0;i--){var G=gs[i];G.t-=dt;G.x+=Math.cos(G.a)*820*dt;G.y+=Math.sin(G.a)*820*dt;
if(inWall(G.x,G.y)||G.t<=0){gs.splice(i,1);continue}
if(gore.length<560)gore.push({x:G.x-Math.cos(G.a)*10-Math.sin(G.a)*rnd(-60,60),y:G.y-Math.sin(G.a)*10+Math.cos(G.a)*rnd(-60,60),vx:rnd(-20,20),vy:rnd(-20,20),t:rnd(.3,.6),mt:.6,r:rnd(2,4),c:G.gold?'#ffd24a':'#ff3030',k:'e'});
for(j=mons.length-1;j>=0;j--){o=mons[j];if(G.h.indexOf(o)>=0)continue;if(Math.hypot(o.x-G.x,o.y-G.y)<95+6*o.sc){G.h.push(o);o.hp-=((G.dmg||420))*(o.df||1);o.hurt=.15;if(G.gold)o.gburn=3;shove(o,Math.cos(G.a),Math.sin(G.a),90,.5);fx.push({x:o.x,y:o.y,t:.4,c:G.gold?'255,215,90':'255,60,60'});if(o.hp<=(o.dth||0))killMon(j,-1)}}}
for(i=sl.length-1;i>=0;i--){var w=sl[i];w.t-=dt;w.x+=Math.cos(w.a)*700*dt;w.y+=Math.sin(w.a)*700*dt;
if(inWall(w.x,w.y)||w.t<=0){sl.splice(i,1);continue}
if(w.gold&&gore.length<620&&Math.random()<.65)gore.push({x:w.x-Math.sin(w.a)*rnd(-34,34),y:w.y+Math.cos(w.a)*rnd(-34,34),vx:rnd(-25,25),vy:rnd(-25,25),t:.25,mt:.25,r:rnd(1.5,3),c:Math.random()<.5?'#ffd24a':'#fff5b8',k:'e'});for(j=mons.length-1;j>=0;j--){o=mons[j];if(w.h.indexOf(o)>=0)continue;if(Math.hypot(o.x-w.x,o.y-w.y)<(w.gold?56:46)+6*o.sc){w.h.push(o);o.hp-=((w.gold?260:w.up?140:100))*(o.df||1);o.hurt=.12;if(w.gold)o.gburn=Math.max(o.gburn||0,3);shove(o,Math.cos(w.a),Math.sin(w.a),w.gold?45:35,.25);fx.push({x:o.x,y:o.y,t:.3,c:w.gold?'255,215,85':'200,235,255'});if(o.hp<=(o.dth||0))killMon(j,-1)}}}
if(wife.heartT>0)wife.heartT=Math.max(0,wife.heartT-dt);
if(wife.actT>0){wife.actT=Math.max(0,wife.actT-dt);if(wife.actT<=0){wife.act=wife.inBed?'sleep':''}}
if(wife.dlgT>0){wife.dlgT-=dt;if(wife.dlgT<=0&&$('wdlg'))$('wdlg').classList.add('hide')}
if(keys.w||keys.KeyW||keys.ArrowUp)dy--;if(keys.s||keys.KeyS||keys.ArrowDown)dy++;if(keys.a||keys.KeyA||keys.ArrowLeft)dx--;if(keys.d||keys.KeyD||keys.ArrowRight)dx++;
if(mouse.down&&!dx&&!dy&&Math.hypot(mouse.x-W/2,mouse.y-H/2)>8){dx=mouse.x-W/2;dy=mouse.y-H/2}
for(i=romFx.length-1;i>=0;i--){var rf=romFx[i];rf.t-=dt;rf.x+=rf.vx*dt;rf.y+=rf.vy*dt;rf.vx*=Math.pow(.2,dt);if(rf.t<=0)romFx.splice(i,1)}
if(inBed||sleepT>0){
if(sleepT>0)sleepT=Math.max(0,sleepT-dt);
hpv=Math.min(1000,hpv+350*dt);
if(!(wife.act==='kiss'||wife.act==='cuddle')||wife.actT<=0){bedSnap()}
wife.inBed=true;
}else{
var l=Math.hypot(dx,dy);if(l>0){p.x+=dx/l*130*dt;p.y+=dy/l*130*dt;push(p,8)}
}
if(p.x>=840&&p.x<=1160&&p.y>=1200&&p.y<=1460){
if(hpv<1000)hpv=Math.min(1000,hpv+10*dt);
roomHealT+=dt;
if(roomHealT>=1){roomHealT-=1;if(hpv<1000)pops.push({x:p.x+rnd(-10,10),y:p.y-20,t:.9,txt:'+10 HP',c:'110,255,145',s:.95})}
}else{roomHealT=0}
if(firing)fire2();
if(!wv.active){wv.inter-=dt;hpv=Math.min(1000,hpv+15*dt);if(wv.inter<=0)startWave()}
else if(wv.q>0){wv.t-=dt;if(wv.t<=0){if(mons.length<70){spawnMon(pickType(wv.sp.P));wv.q--}wv.t=Math.max(.2,.9-wv.n*.035)}}
else if(mons.length===0){
if(wv.en.length){var bt=wv.en.shift();spawnMon(bt);say('The boss arrives: '+NM[bt]+'!');zap(5)}
else{wv.active=false;var bonus=40+wv.n*12;coins+=bonus;if(wv.n>=40){lsDel('hkl_s');showVictoryComic();return}wv.inter=15;say('Wave '+wv.n+' cleared. +'+bonus+' coins. Shop time.');saveGame()}
}
var dmin=999;
for(i=0;i<mons.length;i++){
o=mons[i];o.hurt=Math.max(0,o.hurt-dt);o.cdm-=dt;o.cast=Math.max(0,(o.cast||0)-dt);o.atk=Math.max(0,(o.atk||0)-dt);
if(o.rg&&o.hp<o.mhp)o.hp=Math.min(o.mhp,o.hp+o.rg*dt);
if(o.burn>0){o.burn-=dt;o.hp-=(35+wv.n*3)*(o.df||1)*dt;if(gore.length<860&&Math.random()<.35)gore.push({x:o.x+rnd(-8,8)*o.sc,y:o.y+rnd(-8,8)*o.sc,vx:rnd(-15,15),vy:rnd(-40,-15),t:rnd(.2,.45),mt:.45,r:rnd(1.6,3)*Math.sqrt(o.sc),c:Math.random()<.5?'#ff6a1a':'#ffd24a',k:'e'})}
if(o.gburn>0){o.gburn-=dt;o.hp-=500*(o.df||1)*dt;if(gore.length<860&&Math.random()<.45)gore.push({x:o.x+rnd(-10,10)*o.sc,y:o.y+rnd(-10,10)*o.sc,vx:rnd(-20,20),vy:rnd(-50,-15),t:rnd(.2,.45),mt:.45,r:rnd(1.8,3.4)*Math.sqrt(o.sc),c:Math.random()<.5?'#ffd24a':'#fff3b0',k:'e'})}
if(o.hyp>0){o.hyp-=dt;hypLogic(o,dt);lost(o);continue}
if(o.boss&&TH[o.t]){o.thr=(o.thr===undefined?rnd(1.5,3):o.thr)-dt;if(o.thr<=0){var tg=pickTarget(o);if(tg){o.thr=4;o.cast=TH[o.t].T;thw.push({k:o.t,sx:o.x,sy:o.y,x:tg.x,y:tg.y,t:0,T:TH[o.t].T,r:TH[o.t].r})}else o.thr=.6}}
if(o.stat){
o.ph+=dt*2;o.fa=Math.atan2(p.y-o.y,p.x-o.x);if(o.t!=='kg'){statBoss(o,dt)}else{o.sum-=dt;
if(o.sum<=0){o.sum=20;for(j=0;j<6;j++)spawnMon('kn',{x:o.x,y:o.y});fx.push({x:o.x,y:o.y,t:.6,c:'80,255,200'});say('The Skeleton King summons 6 knights!');zap(5)}
if(!o.half&&o.hp<=o.mhp*.5){o.half=true;var nl=(o.lane+1+ri(2))%3;fx.push({x:o.x,y:o.y,t:.6,c:'80,255,200'});o.lane=nl;o.x=LANES[nl].x;o.y=LANES[nl].y;fx.push({x:o.x,y:o.y,t:.6,c:'80,255,200'});say('The King changes lane!')}}
}else{
var hm=hall(o),hq=hall(p),t=p;if(hm!==hq)t=EN[hm==='B'?hq:hm];
if(o.t==='af'){o.sl=(o.sl===undefined?3:o.sl)-dt;if(o.sl<=0){o.sl=6;startMonSlash(o)}}
var ut=null,ud=170,rr0=Math.min(16,7*o.sc),hold=false;sold.forEach(function(u){if(u.dead)return;var d=Math.hypot(u.x-o.x,u.y-o.y);if(d<ud&&hall(u)===hm){ud=d;ut=u}});
if(ut&&(hm===hq?ud<Math.hypot(p.x-o.x,p.y-o.y)+80:true)){t=ut;if(ud<rr0+10)hold=true}
var vx=t.x-o.x,vy=t.y-o.y,vl=Math.hypot(vx,vy)||1,wa=Math.sin(tmr*.9+o.w)*.4*Math.min(1,vl/150),nvx=vx*Math.cos(wa)-vy*Math.sin(wa),nvy=vx*Math.sin(wa)+vy*Math.cos(wa);vx=nvx;vy=nvy;o.fa=Math.atan2(vy,vx);
var rr=Math.min(16,7*o.sc),bb=null;
if(o.stun>0)o.stun-=dt;else if(!hold){var mdx=vx/vl*o.sp*dt,mdy=vy/vl*o.sp*dt,ml=Math.hypot(mdx,mdy),ms2=Math.max(1,Math.ceil(ml/4));for(var stp=0;stp<ms2;stp++){o.x+=mdx/ms2;o.y+=mdy/ms2;push(o,rr);var b2=pushB(o,rr);if(b2)bb=b2}o.ph+=dt*(6+o.sp/18)}
}
var rr=Math.min(16,7*o.sc);push(o,rr);var bb2=pushB(o,rr);if(bb2)bb=bb2;
if(bb){if(!(bb.sh>0))bb.hp-=o.dmg*.6*o.bw*dt;if(o.cdm<=0){var gx=Math.max(bb.x,Math.min(o.x,bb.x+bb.w)),gy=Math.max(bb.y,Math.min(o.y,bb.y+bb.h));o.atk=.3;o.atkA=Math.atan2(gy-o.y,gx-o.x);o.cdm=.65;cl.push({x:gx,y:gy,a:o.atkA,t:.3,s:o.sc,c:o.boss?'255,120,40':'255,215,140'});fx.push({x:gx,y:gy,t:.25,c:'255,190,110'})}if(bb.hp<=0){bb.hp=0;bb.broken=true;say('The wall fell! Press R to rebuild (10c).')}}
if(o.atk>0)o.fa=o.atkA;
lost(o);
o.cdu=(o.cdu||0)-dt;if(o.cdu<=0)for(j=0;j<sold.length;j++){var uu=sold[j];if(!uu.dead&&Math.hypot(uu.x-o.x,uu.y-o.y)<rr+13&&!(inBase(uu.x,uu.y,-6)&&!inBase(o.x,o.y,-6)&&bars.some(function(gb){return !gb.broken}))){hurtUnit(uu,o.dmg*(o.udm||1));o.cdu=.8;o.atk=.3;o.atkA=Math.atan2(uu.y-o.y,uu.x-o.x);cl.push({x:uu.x,y:uu.y,a:o.atkA,t:.3,s:o.sc,c:o.boss?'255,80,60':'255,255,255'});break}}
for(j=i+1;j<mons.length;j++){var q=mons[j],dd=Math.hypot(q.x-o.x,q.y-o.y),mn=(o.sc+q.sc)*9;if(dd<mn&&dd>0){var f=(mn-dd)/2/dd;o.x-=(q.x-o.x)*f;o.y-=(q.y-o.y)*f;q.x+=(q.x-o.x)*f;q.y+=(q.y-o.y)*f;var qr=Math.min(16,7*q.sc);push(q,qr);pushB(q,qr)}}
push(o,rr);pushB(o,rr);
var br=monGateR(o,rr);
if(!bars[0].broken&&o.x>912&&o.x<1088&&o.y>bars[0].y-br&&o.y<860)o.y=bars[0].y-br;
if(!bars[1].broken&&o.y>912&&o.y<1088&&o.x>bars[1].x-br&&o.x<860)o.x=bars[1].x-br;
if(!bars[2].broken&&o.y>912&&o.y<1088&&o.x<bars[2].x+bars[2].w+br&&o.x>1140)o.x=bars[2].x+bars[2].w+br;
if(o.x>830&&o.x<1170&&o.y>1192-br)o.y=1192-br;
var dp=Math.hypot(p.x-o.x,p.y-o.y);dmin=Math.min(dmin,dp);
if(dp<rr+12&&o.cdm<=0){o.atk=.3;o.atkA=Math.atan2(p.y-o.y,p.x-o.x);cl.push({x:p.x,y:p.y,a:o.atkA,t:.3,s:o.sc,c:'255,80,60'});playerDamage(o.dmg);o.cdm=.7;hurtT=.25;if(o.pl&&dp>0)moveSafe(p,(p.x-o.x)/dp*110,(p.y-o.y)/dp*110,8,false);if(hpv<=0){end2(false);return}}
}
for(j=mons.length-1;j>=0;j--)if(mons[j].hp<=(mons[j].dth||0))killMon(j,-1);
prox=Math.max(0,Math.min(1,1-(dmin-30)/350));dsh=Math.max(0,dsh-dt);shake=hurtT>0?5:dsh>0?4:0;if(drone)drone.gain.value=.02+prox*.1;
for(i=poofs.length-1;i>=0;i--){poofs[i].t+=dt;if(poofs[i].t>=poofs[i].T)poofs.splice(i,1)}
var tier=wv.n<5?0:wv.n<10?1:2,AS=ASTAT[tier];
if(!alliesDisabled)allies.forEach(function(a,k){
a.ang+=dt*.5;
var rOrb=58,tx=p.x+Math.cos(a.ang)*rOrb,ty=p.y+Math.sin(a.ang)*rOrb;
// Shrink orbit radius if target point is inside/behind a wall so allies stay in the corridor with the player
while(rOrb>14&&(!los(p.x,p.y,tx,ty)||inWall(tx,ty))){rOrb-=8;tx=p.x+Math.cos(a.ang)*rOrb;ty=p.y+Math.sin(a.ang)*rOrb}
if(!los(p.x,p.y,tx,ty)||inWall(tx,ty)){tx=p.x;ty=p.y}
moveSafe(a,(tx-a.x)*Math.min(1,5*dt),(ty-a.y)*Math.min(1,5*dt),11,false);
// If somehow separated from player by a wall, snap back onto player
if(!los(p.x,p.y,a.x,a.y)){a.x=p.x;a.y=p.y;push(a,11)}
var best=null,bd=a.lv>=10?950:460;mons.forEach(function(z){if(z.hyp>0)return;var d=Math.hypot(z.x-a.x,z.y-a.y);if(d<bd&&los(a.x,a.y,z.x,z.y)){bd=d;best=z}});
a.cd-=dt;
if(best){a.fa=Math.atan2(best.y-a.y,best.x-a.x);if(a.cd<=0){addAllyShot(k,1);var mu=1+.18*(a.lv-1);if(a.lv>=10){a.snN=(a.snN||0)+1;if(a.snN%4===0){allyBazooka(a,k,best)}else{allySniper(a,k)}a.cd=6}else if(a.lv>=4){a.cbN=(a.cbN||0)+1;var ult=a.cbN%4===0,cnt=ult?18:9,spread=ult?.52:.34,bdmg=(ult?26:19)*mu;for(var u=0;u<cnt;u++){var angOff=(u-(cnt-1)/2)/(cnt-1)*spread+rnd(-.035,.035);addBul(a.x,a.y,a.fa+angOff,bdmg,k,ult?'cbf':'cb')}if(ult){a.ultT=.45;ex.push({x:a.x+Math.cos(a.fa)*28,y:a.y+Math.sin(a.fa)*28,t:.45,r:75,c:'255,130,30'});fx.push({x:a.x+Math.cos(a.fa)*24,y:a.y+Math.sin(a.fa)*24,t:.45,c:'255,210,80'});dsh=Math.max(dsh,.12);for(var fq2=0;fq2<24&&gore.length<860;fq2++){var fa3=a.fa+rnd(-.55,.55),fv3=rnd(110,340);gore.push({x:a.x+Math.cos(a.fa)*24,y:a.y+Math.sin(a.fa)*24,vx:Math.cos(fa3)*fv3,vy:Math.sin(fa3)*fv3,t:rnd(.3,.65),mt:.65,r:rnd(2,4),c:fq2%3===0?'#fff2a8':fq2%2?'#ff6a1a':'#ffd24a',k:'e'})}}shot(1,ult?.42:.3,true);a.cd=1}else{for(var u=0;u<AS.pel;u++){var off=AS.pel>1?(u-(AS.pel-1)/2)*AS.sp:rnd(-AS.sp,AS.sp);addBul(a.x,a.y,a.fa+off,AS.dmg*mu,k)}shot(tier,.28,true);a.cd=AS.cd*(1-.04*(a.lv-1))*rnd(.9,1.2)}}}else a.fa=aim();
});
for(i=bul.length-1;i>=0;i--){
var b=bul[i],st=Math.ceil(900*dt/9),dead=false;b.life-=dt;if(b.life<=0)dead=true;
for(var s2=0;s2<st&&!dead;s2++){
b.x+=b.vx*dt/st;b.y+=b.vy*dt/st;if(inWall(b.x,b.y)){dead=true;break}
for(j=0;j<mons.length;j++){o=mons[j];if(b.own!==-1&&o.hyp>0)continue;if(Math.hypot(b.x-o.x,b.y-o.y)<7*o.sc+4){o.hp-=(b.dmg)*(o.df||1);o.hurt=.1;if(b.k==='cbf'){o.burn=Math.max(o.burn||0,3.5);fx.push({x:o.x,y:o.y,t:.25,c:'255,120,30'})}dead=true;if(o.hp<=(o.dth||0))killMon(j,b.own);break}}
}
if(dead){if(b.k==='f'){_nbs=(b.own===-3);explode(b.x,b.y,b.dmg*2.2);_nbs=false}if(b.k==='bz'){explode(b.x,b.y,b.dmg,165,'255,120,30',b.own);pops.push({x:b.x,y:b.y-28,t:1.1,txt:'-'+Math.round(b.dmg)+' AOE',c:'255,150,50',s:1.35})}if(b.k==='cbf'&&gore.length<860){for(var fq=0;fq<3;fq++){var fa2=rnd(0,6.283),fv2=rnd(40,150);gore.push({x:b.x,y:b.y,vx:Math.cos(fa2)*fv2,vy:Math.sin(fa2)*fv2,t:rnd(.2,.45),mt:.45,r:rnd(1.5,3),c:fq%2?'#ff6a1a':'#ffd24a',k:'e'})}}bul.splice(i,1)}
}
guards.forEach(function(g){g.cd-=dt;g.th=Math.max(0,g.th-dt);g.fsl=Math.max(0,(g.fsl||0)-dt);var best=null,bd=82;mons.forEach(function(o){if(o.hyp>0)return;var d=Math.max(0,Math.hypot(o.x-g.x,o.y-g.y)-monGateR(o,7));if(d<bd){bd=d;best=o}});
if(best){if(g.th<=0)g.fa=Math.atan2(best.y-g.y,best.x-g.x);if(g.cd<=0){g.cd=1;g.th=.45;g.hit=false;spearSfx()}}
if(g.th>0&&!g.hit&&g.th<=.23){g.hit=true;g.atkN=(g.atkN||0)+1;var isFinal=g.atkN%3===0,pushDist=isFinal?145:52,arc=isFinal?1.15:.7,reach=isFinal?112:82;if(isFinal){g.fsl=.45;zap(6);ex.push({x:g.x+Math.cos(g.fa)*48,y:g.y+Math.sin(g.fa)*48,t:.45,r:95,c:'255,195,60'});fx.push({x:g.x+Math.cos(g.fa)*42,y:g.y+Math.sin(g.fa)*42,t:.45,c:'255,230,120'});for(var gq=0;gq<14&&gore.length<860;gq++){var ga2=g.fa+rnd(-.85,.85),gv2=rnd(130,310);gore.push({x:g.x+Math.cos(g.fa)*36,y:g.y+Math.sin(g.fa)*36,vx:Math.cos(ga2)*gv2,vy:Math.sin(ga2)*gv2,t:rnd(.28,.55),mt:.55,r:rnd(1.8,3.4),c:gq%2?'#ffd24a':'#fff3b0',k:'e'})}}else{g.sp=.25}var dm=6+wv.n*2;for(var j2=mons.length-1;j2>=0;j2--){var o2=mons[j2],rawD=Math.hypot(o2.x-g.x,o2.y-g.y),dd=Math.max(0,rawD-monGateR(o2,7));if(o2.hyp>0)continue;if(dd<reach&&rawD>0&&adiff(Math.atan2(o2.y-g.y,o2.x-g.x),g.fa)<arc){o2.hp-=(dm)*(o2.df||1);o2.hurt=.1;if(!o2.boss)shove(o2,(o2.x-g.x)/rawD,(o2.y-g.y)/rawD,pushDist,isFinal?.75:.5);if(o2.hp<=(o2.dth||0))killMon(j2,-1)}}}g.sp=Math.max(0,(g.sp||0)-dt);
});
if(tower){tower.t+=dt;if(tower.t>=5){tower.t=0;summon()}}
sold.forEach(function(s){updSoldier(s,dt)});sold=sold.filter(function(u){return !u.dead});updateHeroShields(dt);
rebalanceLanes();
archers.forEach(function(a){a.cd-=dt;
var best=null,bd=560;mons.forEach(function(o){if(o.hyp>0)return;var d=Math.hypot(o.x-a.x,o.y-a.y);if(d<bd){bd=d;best=o}});
if(best){var an=Math.atan2(best.y-a.y,best.x-a.x);a.fa=an;if(a.cd<=0&&rayLen(a.x,a.y,an,bd)>=bd-10){a.cd=1.1;a.n++;var fire=a.n%3===0;addBul(a.x,a.y,an,(fire?30:22)+wv.n*2,-3,fire?'f':'a');zap(4)}}
});
bars.forEach(function(b){if(!b.broken)b.hp=Math.min(b.mhp,b.hp+b.mhp*.03*dt)});
var nb=null,nd=110;bars.forEach(function(b){if(b.broken){var d=Math.hypot(p.x-b.cx,p.y-b.cy);if(d<nd){nd=d;nb=b}}});rbEl.classList[nb?'remove':'add']('hide');
var np=-1;OREP.forEach(function(q,n){if(Math.hypot(p.x-q.x,p.y-q.y)<48)np=n});
var ok=np+'|'+ores.join('');
if(ok!==orKey){orKey=ok;if(np>=0)renderOre(np);orpEl.classList[np>=0?'remove':'add']('hide')}
if(np>=0){var c2=Math.floor(coins);orpEl.querySelectorAll('[data-t]').forEach(function(b){var tt=+b.dataset.t,cur=ores[np],cost=ORE[tt].c-(cur>=0?ORE[cur].c:0);b.classList.toggle('no',c2<cost)})}
var near=Math.hypot(p.x-SHOP.x,p.y-SHOP.y)<72;
if(near!==ln||wcur!==lw||kat!==lk||skey()!==lsk){ln=near;lc=Math.floor(coins);lw=wcur;lk=kat;lsk=skey();renderShop();shopEl.classList[near?'remove':'add']('hide')}
else if(near&&Math.floor(coins)!==lc){lc=Math.floor(coins);updateShopCoins()}
hg.textContent='Wave '+wv.n+'/40';hb.textContent='Coins '+Math.floor(coins)+' (+'+(2+oreRate())+'/s)  HP '+Math.ceil(hpv);
hf.textContent=taiActive?'Tai Jutsu (Q: gun)':kat?(goldKat?'Mythical Golden Sword (Golden Final Slash in '+(5-slN%5)+')':'Katana'+(katUp?' (Ichigo slash in '+(5-slN%5)+')':''))+' (Space/F: slash, Q: gun)':WP[wcur].n+(wcur===4&&cd2>0?' '+Math.ceil(cd2)+'s':'')+(wcur===5?' (leaf in '+(15-bowN%15)+')':'')+' (1-7, Q: katana, E: dash)';
hp.textContent=(combo>=3?'Combo x'+combo+'   ':'')+(wv.active?'Remaining: '+(mons.length+wv.q):'Next wave: '+Math.ceil(wv.inter)+'s')+(tower?'  Units '+sold.length:'');
}
function drawSpider(x,y,fa,sc,ph,boss){
ctx.save();ctx.translate(x,y);ctx.rotate(fa);ctx.scale(sc,sc);ctx.lineCap='round';ctx.lineJoin='round';
var i,side,k,st,bx,ba,kx,ky,fx,fy;
for(i=0;i<8;i++){
side=i%2?1:-1;k=i>>1;st=Math.round(Math.sin(ph+i*2.3)*2)/2;bx=9-k*6;ba=.35+k*.5;
kx=bx+Math.cos(ba)*12+st*5;ky=side*(5+Math.sin(ba)*20+Math.abs(st)*3);fx=bx+Math.cos(ba)*26-(k-1.5)*5+st*10+(Math.random()-.5)*2;fy=side*(34+k*2);
ctx.strokeStyle='#120c0c';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(bx,side*4);ctx.lineTo(kx,ky);ctx.lineTo(fx,fy);ctx.stroke();
ctx.strokeStyle='#6a1010';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(kx,ky);ctx.lineTo(fx,fy);ctx.stroke();
}
ctx.fillStyle='#1d1111';ctx.beginPath();ctx.ellipse(-8,0,14,10,0,0,6.283);ctx.fill();
ctx.fillStyle='#7a0d0d';ctx.beginPath();ctx.ellipse(-8,0,6,3.5,0,0,6.283);ctx.fill();
if(boss){ctx.fillStyle='#2a0808';for(i=0;i<5;i++){ctx.beginPath();ctx.moveTo(-18+i*5,-8);ctx.lineTo(-16+i*5,-17);ctx.lineTo(-14+i*5,-8);ctx.fill();ctx.beginPath();ctx.moveTo(-18+i*5,8);ctx.lineTo(-16+i*5,17);ctx.lineTo(-14+i*5,8);ctx.fill()}}
ctx.fillStyle='#cfc5b3';ctx.beginPath();ctx.ellipse(5,0,9,7,0,0,6.283);ctx.fill();
ctx.strokeStyle='#8a7f70';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(2,-5);ctx.lineTo(2,5);ctx.moveTo(6,-5);ctx.lineTo(6,5);ctx.stroke();
ctx.strokeStyle='#d9d0bf';ctx.lineWidth=2.4;
[-1,1].forEach(function(s){var w=Math.sin(ph*1.4+s)*3;ctx.beginPath();ctx.moveTo(8,s*6);ctx.lineTo(22+w,s*(11+w*.4));ctx.lineTo(33,s*5);ctx.stroke();ctx.strokeStyle='#1a0a0a';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(33,s*5);ctx.lineTo(38,s*3);ctx.moveTo(33,s*5);ctx.lineTo(38,s*7);ctx.stroke();ctx.strokeStyle='#d9d0bf';ctx.lineWidth=2.4});
ctx.fillStyle='#ddd4c2';ctx.beginPath();ctx.arc(17,0,7,0,6.283);ctx.fill();
ctx.fillStyle='rgba(255,40,40,.28)';ctx.beginPath();ctx.arc(20,-3,5,0,6.283);ctx.arc(20,3,5,0,6.283);ctx.fill();
ctx.fillStyle='#ff2a2a';ctx.beginPath();ctx.arc(20,-3,2,0,6.283);ctx.arc(20,3,2,0,6.283);ctx.arc(22,-5.5,1.1,0,6.283);ctx.arc(22,5.5,1.1,0,6.283);ctx.arc(18,-5.5,1,0,6.283);ctx.arc(18,5.5,1,0,6.283);ctx.fill();
ctx.fillStyle='#4a0606';ctx.beginPath();ctx.ellipse(23,0,4.5,5.5*(.8+.3*Math.sin(ph*2)),0,0,6.283);ctx.fill();
ctx.fillStyle='#f0ead8';for(i=-2;i<=2;i++)ctx.fillRect(22,i*2.2-.5,3.5,1);
ctx.fillStyle='#8a1212';ctx.beginPath();ctx.arc(27,2,1.4,0,6.283);ctx.arc(26,-3,1,0,6.283);ctx.fill();
ctx.restore();
}
function drawSpiderM(){if(!(m.los||Math.hypot(m.x-p.x,m.y-p.y)<60))return;var j=(m.lit||m.stun>0)?rnd(-2,2):0;drawSpider(m.x+j,m.y+j,Math.atan2(p.y-m.y,p.x-m.x),1.5,m.ph,false)}
function drawAlly(a){
if(a.lv>=10){
var t=performance.now()/1000,st=a.snT||0,bt=a.bzT||0,bazMode=((a.snN||0)%4===3)||bt>0,rc=bt>0?-Math.sin((bt/.55)*Math.PI)*7:st>0?-Math.sin((st/.45)*Math.PI)*5:0,ready=a.cd<=0;
if(st>0)a.snT=Math.max(0,st-.016);
if(bt>0)a.bzT=Math.max(0,bt-.016);
ctx.save();ctx.translate(a.x,a.y);ctx.rotate(a.fa);
// Aura (fiery orange-red in Bazooka Ultimate mode, ice-blue in Sniper mode)
if(bazMode){
ctx.fillStyle='rgba(255,105,25,'+(.22+.09*Math.sin(t*12))+')';ctx.beginPath();ctx.arc(0,0,23,0,6.283);ctx.fill();
ctx.strokeStyle='rgba(255,185,55,'+(.6+.35*Math.sin(t*16))+')';ctx.lineWidth=1.8;ctx.setLineDash([5,4]);ctx.beginPath();ctx.arc(0,0,21+Math.sin(t*10)*1.5,t*3,t*3+6.283);ctx.stroke();ctx.setLineDash([]);
}else{
ctx.fillStyle='rgba(140,210,255,'+(.16+.06*Math.sin(t*8))+')';ctx.beginPath();ctx.arc(0,0,21,0,6.283);ctx.fill();
if(ready){ctx.strokeStyle='rgba(180,230,255,'+(.45+.3*Math.sin(t*12))+')';ctx.lineWidth=1.5;ctx.setLineDash([4,4]);ctx.beginPath();ctx.arc(0,0,19,t*2,t*2+6.283);ctx.stroke();ctx.setLineDash([])}
}
// Shadow
ctx.fillStyle='rgba(0,0,0,.42)';ctx.beginPath();ctx.ellipse(0,0,9,13,0,0,6.283);ctx.fill();
// Suited arms
ctx.strokeStyle='#14171c';ctx.lineWidth=4;ctx.lineCap='round';
if(bazMode){ctx.beginPath();ctx.moveTo(2,7);ctx.lineTo(13+rc,5.5);ctx.moveTo(2,-6);ctx.lineTo(17+rc,4.5);ctx.stroke()}
else{ctx.beginPath();ctx.moveTo(2,6);ctx.lineTo(14+rc,3);ctx.moveTo(2,-6);ctx.lineTo(15+rc,1.5);ctx.stroke()}
// White shirt cuffs
ctx.fillStyle='#f2f5f8';
if(bazMode){ctx.fillRect(11+rc,4.2,2.5,2.5);ctx.fillRect(15+rc,3.2,2.5,2.2)}
else{ctx.fillRect(12+rc,1.8,2.5,2.5);ctx.fillRect(13+rc,0.4,2.5,2.2)}
// Tailored black suit jacket shoulders & torso
ctx.fillStyle='#14171c';ctx.beginPath();ctx.ellipse(0,0,6.5,11.5,0,0,6.283);ctx.fill();
ctx.strokeStyle=bazMode?'#5c3324':'#2f3640';ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(0,0,6.5,11.5,0,0,6.283);ctx.stroke();
// Crisp white V-neck dress shirt & crimson necktie
ctx.fillStyle='#f4f7fa';ctx.beginPath();ctx.moveTo(5.5,-3.2);ctx.lineTo(1.5,0);ctx.lineTo(5.5,3.2);ctx.closePath();ctx.fill();
ctx.fillStyle='#c91e28';ctx.beginPath();ctx.moveTo(5.2,-0.8);ctx.lineTo(2.4,0);ctx.lineTo(5.2,0.8);ctx.closePath();ctx.fill();
if(bazMode){
// Heavy Shoulder-Mounted Bazooka Launcher
ctx.fillStyle='#3c4a2e';ctx.fillRect(-16+rc,2.2,48,6.6);
ctx.fillStyle='#26301d';ctx.fillRect(-12+rc,3.2,40,4.6);
// Flared exhaust bell & front warhead shroud
ctx.fillStyle='#4e5e3c';ctx.fillRect(-19+rc,1.2,4,8.6);ctx.fillRect(30+rc,1.2,5,8.6);
// Gold/hazard bands on launcher tube
ctx.fillStyle='#e8a830';ctx.fillRect(18+rc,2.2,2.5,6.6);ctx.fillRect(23+rc,2.2,2.5,6.6);
// Optical launcher sight
ctx.fillStyle='#14181c';ctx.fillRect(10+rc,-0.5,8,2.8);
ctx.fillStyle='#ff9a30';ctx.beginPath();ctx.arc(18.5+rc,0.9,1.3,0,6.283);ctx.fill();
// Loaded red-tipped rocket warhead protruding from muzzle before firing
if(bt<=0){ctx.fillStyle='#c92a1d';ctx.beginPath();ctx.moveTo(35+rc,2.2);ctx.lineTo(42+rc,5.5);ctx.lineTo(35+rc,8.8);ctx.closePath();ctx.fill();ctx.fillStyle='rgba(255,150,40,'+(.65+.35*Math.sin(t*18))+')';ctx.beginPath();ctx.arc(42+rc,5.5,3.2,0,6.283);ctx.fill()}
// Bazooka blast & backblast flash when firing
if(bt>0){var bk=bt/.55;var bg4=ctx.createRadialGradient(38+rc,5.5,1,38+rc,5.5,30*bk+6);bg4.addColorStop(0,'rgba(255,250,210,'+(.95*bk)+')');bg4.addColorStop(.5,'rgba(255,120,25,'+(.7*bk)+')');bg4.addColorStop(1,'rgba(255,50,0,0)');ctx.fillStyle=bg4;ctx.beginPath();ctx.arc(38+rc,5.5,30*bk+6,0,6.283);ctx.fill()}
}else{
// Magnum Sniper Rifle (long heavy barrel, muzzle brake, scope, bipod/stock)
ctx.fillStyle='#1b2026';ctx.fillRect(6+rc,0.5,31,3.4);
ctx.fillStyle='#aeb7be';ctx.fillRect(18+rc,1.1,19,1.8);
// Muzzle brake
ctx.fillStyle='#2a3038';ctx.fillRect(35+rc,0,4,4.4);
// Tactical scope with glowing ice-blue lens
ctx.fillStyle='#0e1114';ctx.fillRect(13+rc,-2.2,11,2.6);
ctx.fillStyle='#9be0ff';ctx.beginPath();ctx.arc(24.5+rc,-0.9,1.3,0,6.283);ctx.fill();
// Laser sight beam when aiming
ctx.strokeStyle='rgba(155,224,255,.32)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(39+rc,2.2);ctx.lineTo(110,2.2);ctx.stroke();
// Muzzle flash on sniper shot
if(st>0){var sk=st/.45;var sg=ctx.createRadialGradient(41+rc,2,1,41+rc,2,26*sk+5);sg.addColorStop(0,'rgba(255,255,255,'+(.95*sk)+')');sg.addColorStop(.5,'rgba(150,215,255,'+(.65*sk)+')');sg.addColorStop(1,'rgba(100,180,255,0)');ctx.fillStyle=sg;ctx.beginPath();ctx.arc(41+rc,2,26*sk+5,0,6.283);ctx.fill()}
}
// Head, slicked dark hair & dark sunglasses
ctx.fillStyle='#c99a76';ctx.beginPath();ctx.arc(1,0,5.4,0,6.283);ctx.fill();
ctx.fillStyle='#111317';ctx.beginPath();ctx.arc(0.5,0,5.7,Math.PI*.52,Math.PI*1.48);ctx.fill();
// Sunglasses
ctx.fillStyle='#080a0d';ctx.fillRect(3.8,-3.3,2.3,2.7);ctx.fillRect(3.8,0.6,2.3,2.7);
ctx.fillStyle=bazMode?'#ffaa40':'#9be0ff';ctx.fillRect(4.5,-2.8,0.8,1.2);ctx.fillRect(4.5,1.1,0.8,1.2);
ctx.restore();ctx.fillStyle=bazMode?'#ffaa40':'#9be0ff';ctx.font='bold 9px Georgia';ctx.textAlign='center';ctx.fillText(bazMode?'Hitman BAZOOKA':'Hitman MAX',a.x,a.y-18);
return;
}
if(a.lv>=4){
var ultReady=((a.cbN||0)%4===3),t=performance.now()/1000,ut=a.ultT||0,rc=ut>0?-Math.sin((ut/.45)*Math.PI)*5:0;
if(ut>0)a.ultT=Math.max(0,ut-.016);
ctx.save();ctx.translate(a.x,a.y);ctx.rotate(a.fa);
if(ultReady){
ctx.fillStyle='rgba(255,110,20,'+(.22+.1*Math.sin(t*12))+')';ctx.beginPath();ctx.arc(0,0,22,0,6.283);ctx.fill();
ctx.strokeStyle='rgba(255,190,60,'+(.55+.35*Math.sin(t*16))+')';ctx.lineWidth=1.8;ctx.setLineDash([5,5]);ctx.beginPath();ctx.arc(0,0,20+Math.sin(t*10)*2,t*3,t*3+6.283);ctx.stroke();ctx.setLineDash([]);
}
if(ut>0){
var uk=ut/.45;
ctx.strokeStyle='rgba(255,140,30,'+(.85*uk)+')';ctx.lineWidth=4*uk+1;ctx.beginPath();ctx.arc(28,2,18+(1-uk)*34,-.85,.85);ctx.stroke();
ctx.strokeStyle='rgba(255,245,190,'+uk+')';ctx.lineWidth=2.5*uk;ctx.beginPath();ctx.arc(30,2,12+(1-uk)*24,-.65,.65);ctx.stroke();
var mg2=ctx.createRadialGradient(34+rc,2,1,34+rc,2,28*uk+6);mg2.addColorStop(0,'rgba(255,250,210,'+(.95*uk)+')');mg2.addColorStop(.5,'rgba(255,120,20,'+(.65*uk)+')');mg2.addColorStop(1,'rgba(255,60,0,0)');ctx.fillStyle=mg2;ctx.beginPath();ctx.arc(34+rc,2,28*uk+6,0,6.283);ctx.fill();
}
ctx.fillStyle='rgba(0,0,0,.38)';ctx.beginPath();ctx.ellipse(0,0,9,13,0,0,6.283);ctx.fill();
ctx.fillStyle='#8f241e';ctx.beginPath();ctx.moveTo(-2,-11);ctx.quadraticCurveTo(-15+Math.sin(t*6+a.ang)*2,0,-2,11);ctx.closePath();ctx.fill();
ctx.strokeStyle='#6b4226';ctx.lineWidth=3.8;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(2,6);ctx.lineTo(14,3);ctx.moveTo(2,-6);ctx.lineTo(13,1);ctx.stroke();
ctx.fillStyle='#5c361c';ctx.beginPath();ctx.ellipse(0,0,6.2,11,0,0,6.283);ctx.fill();
ctx.strokeStyle='#d8a83a';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-3,-8);ctx.lineTo(4,8);ctx.stroke();
ctx.fillStyle='#1c1e22';ctx.fillRect(11+rc,-0.5,21,5);ctx.fillStyle='#8a949e';ctx.fillRect(14+rc,0,18,1.5);ctx.fillRect(14+rc,2.8,18,1.5);
ctx.fillStyle='#7a4a24';ctx.fillRect(7+rc,0.5,6,3.5);
if(ultReady){ctx.fillStyle='rgba(255,140,30,'+(.75+.25*Math.sin(t*18))+')';ctx.beginPath();ctx.arc(33,2,3.5,0,6.283);ctx.fill();ctx.fillStyle='#fff2a8';ctx.beginPath();ctx.arc(33,2,1.6,0,6.283);ctx.fill()}
ctx.fillStyle='#c99a76';ctx.beginPath();ctx.arc(1,0,5.3,0,6.283);ctx.fill();
ctx.fillStyle='#4a2c16';ctx.beginPath();ctx.ellipse(0,0,8.8,9.6,0,0,6.283);ctx.fill();
ctx.strokeStyle='#d8a83a';ctx.lineWidth=1.4;ctx.beginPath();ctx.ellipse(0,0,6.2,6.8,0,0,6.283);ctx.stroke();
ctx.fillStyle='#6b4226';ctx.beginPath();ctx.ellipse(0,0,5.2,5.8,0,0,6.283);ctx.fill();
ctx.restore();ctx.fillStyle=ultReady?'#ffb347':'#ffd98a';ctx.font='bold 9px Georgia';ctx.textAlign='center';ctx.fillText('Cowboy Lv'+a.lv,a.x,a.y-18);
return;
}
ctx.save();ctx.translate(a.x,a.y);ctx.rotate(a.fa);var tier=wv.n<5?0:wv.n<10?1:2,gl=[10,14,18][tier];
ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(0,0,8,12,0,0,6.283);ctx.fill();
ctx.strokeStyle='#3b5a78';ctx.lineWidth=3.5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(2,6);ctx.lineTo(12,3);ctx.moveTo(2,-6);ctx.lineTo(11,1);ctx.stroke();
ctx.fillStyle='#3b5a78';ctx.beginPath();ctx.ellipse(0,0,5.5,10,0,0,6.283);ctx.fill();
ctx.fillStyle='#111';ctx.fillRect(11,.5,gl,tier===1?4:3);
ctx.fillStyle='#c99a76';ctx.beginPath();ctx.arc(1,0,5.3,0,6.283);ctx.fill();ctx.fillStyle='#8fb4d4';ctx.beginPath();ctx.arc(1,0,5.6,Math.PI*.5,Math.PI*1.5);ctx.fill();
ctx.restore();ctx.fillStyle='#bfe3ff';ctx.font='9px Georgia';ctx.textAlign='center';ctx.fillText('Lv'+a.lv,a.x,a.y-16);
}
function poofSfx(){
if(!ac)return;ini();var t=ac.currentTime;
var s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();
s.buffer=nbuf;f.type='bandpass';f.Q.value=1.4;
f.frequency.setValueAtTime(520,t);f.frequency.exponentialRampToValueAtTime(160,t+.24);
g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.32,t+.025);g.gain.exponentialRampToValueAtTime(.0008,t+.26);
s.connect(f);f.connect(g);g.connect(out);s.start(t,Math.random()*.3);s.stop(t+.28);
var o=ac.createOscillator(),g2=ac.createGain();
o.type='sine';o.frequency.setValueAtTime(210,t);o.frequency.exponentialRampToValueAtTime(55,t+.16);
g2.gain.setValueAtTime(.22,t);g2.gain.exponentialRampToValueAtTime(.0008,t+.17);
o.connect(g2);g2.connect(out);o.start(t);o.stop(t+.18);
}
function spawnNarutoPoof(x,y){
var puffs=[],i,a,dist,r;
for(i=0;i<16;i++){
a=i*(6.283/16)+rnd(-.25,.25);dist=rnd(3,22);r=rnd(8,17);
puffs.push({ox:Math.cos(a)*dist,oy:Math.sin(a)*dist,vx:Math.cos(a)*rnd(18,56),vy:Math.sin(a)*rnd(18,56)-rnd(4,16),r:r,shade:i%3===0?'#ffffff':i%2?'#e6eaef':'#cfd6df'});
}
poofs.push({x:x,y:y,t:0,T:.58,puffs:puffs});
}
function drawPoofs(){
poofs.forEach(function(pf){
var k=pf.t/pf.T,al=k<.2?(k/.2):Math.pow(Math.max(0,1-(k-.2)/.8),1.15);
// Classic Naruto white star/ring flash at center on pop
if(k<.32){
var fk=1-k/.32;
ctx.save();ctx.translate(pf.x,pf.y);ctx.rotate(k*3);
ctx.fillStyle='rgba(255,255,255,'+(.85*fk)+')';
ctx.beginPath();
for(var s=0;s<8;s++){var sa=s*.7854,sr=(s%2===0)?(24*(1-fk*.4)):7;if(s===0)ctx.moveTo(Math.cos(sa)*sr,Math.sin(sa)*sr);else ctx.lineTo(Math.cos(sa)*sr,Math.sin(sa)*sr)}
ctx.closePath();ctx.fill();ctx.restore();
}
// Billowing white-grey ninja smoke puffs
pf.puffs.forEach(function(u){
var px=pf.x+u.ox+u.vx*k,py=pf.y+u.oy+u.vy*k,pr=u.r*(.65+k*.95);
ctx.fillStyle=u.shade;ctx.globalAlpha=al*.92;
ctx.beginPath();ctx.arc(px,py,pr,0,6.283);ctx.fill();
ctx.strokeStyle='rgba(165,175,188,'+(al*.45)+')';ctx.lineWidth=1.2;ctx.stroke();
});
ctx.globalAlpha=1;
});
}
function toggleAllies(){
if(state!=='play'||phase!==2||!allies.length)return;
alliesDisabled=!alliesDisabled;
poofSfx();
if(alliesDisabled){
allies.forEach(function(a){spawnNarutoPoof(a.x,a.y)});
say('POOF! Circle army dismissed (press L to summon back).');
}else{
allies.forEach(function(a,k){
var ang=a.ang||k*1.047,rOrb=58,tx=p.x+Math.cos(ang)*rOrb,ty=p.y+Math.sin(ang)*rOrb;
while(rOrb>14&&(!los(p.x,p.y,tx,ty)||inWall(tx,ty))){rOrb-=8;tx=p.x+Math.cos(ang)*rOrb;ty=p.y+Math.sin(ang)*rOrb}
if(!los(p.x,p.y,tx,ty)||inWall(tx,ty)){tx=p.x;ty=p.y}
a.x=tx;a.y=ty;push(a,11);
spawnNarutoPoof(a.x,a.y);
});
say('POOF! Circle army summoned back!');
}
}
function drawBaseMilitaryDecor(t){
ctx.save();
// Subtle tactical floor border & hazard threshold strips at the 3 base entrances
ctx.strokeStyle='rgba(122,142,108,.22)';ctx.lineWidth=2;ctx.strokeRect(814,814,372,372);
ctx.strokeStyle='rgba(122,142,108,.12)';ctx.lineWidth=1;ctx.setLineDash([10,8]);ctx.strokeRect(822,822,356,356);ctx.setLineDash([]);
// Subtle tactical ring around center command point
ctx.strokeStyle='rgba(130,152,114,.16)';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(1000,1000,56,0,6.283);ctx.stroke();
// Stenciled sector labels (very subtle on floor)
ctx.fillStyle='rgba(148,166,134,.22)';ctx.font='bold 8px monospace';ctx.textAlign='center';
ctx.fillText('SECTOR N-01',1000,806);ctx.fillText('SECTOR W-02',808,904);ctx.fillText('SECTOR E-03',1192,904);
// Yellow-black caution stripes at the 3 corridor thresholds
[[932,796,136,5,1],[796,932,5,136,0],[1199,932,5,136,0]].forEach(function(s){
ctx.fillStyle='rgba(30,32,28,.65)';ctx.fillRect(s[0],s[1],s[2],s[3]);
ctx.fillStyle='rgba(205,170,55,.32)';
for(var k=0;k<8;k++){if(s[4])ctx.fillRect(s[0]+4+k*17,s[1],9,s[3]);else ctx.fillRect(s[0],s[1]+4+k*17,s[2],9)}
});
// Compact sandbag mini-barricades flanking the 3 entrance jambs
function sandbags(x,y,ang){
ctx.save();ctx.translate(x,y);ctx.rotate(ang);
[[-8,-3],[4,-3],[-5,3],[7,3]].forEach(function(b,idx){
ctx.fillStyle=idx%2?'#6e654c':'#5d553f';ctx.fillRect(b[0]-6,b[1]-3,12,6);
ctx.strokeStyle='#342f22';ctx.lineWidth=1;ctx.strokeRect(b[0]-6,b[1]-3,12,6);
});
ctx.restore();
}
sandbags(914,812,0);sandbags(1086,812,0);
sandbags(812,914,1.5708);sandbags(812,1086,1.5708);
sandbags(1188,914,1.5708);sandbags(1188,1086,1.5708);
// NW Corner (824,824): Compact Military Field Radio & Map Table
ctx.fillStyle='#2b3528';ctx.fillRect(808,808,34,22);ctx.strokeStyle='#182016';ctx.lineWidth=1.5;ctx.strokeRect(808,808,34,22);
ctx.fillStyle='#1b221e';ctx.fillRect(811,811,16,12);
ctx.fillStyle=Math.sin(t*5)>0?'#5cff7a':'#236b32';ctx.beginPath();ctx.arc(815,815,1.8,0,6.283);ctx.fill();
ctx.fillStyle='#e8b84a';ctx.beginPath();ctx.arc(821,815,1.5,0,6.283);ctx.fill();
ctx.strokeStyle='#8f9aa2';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(837,812);ctx.lineTo(845,803);ctx.stroke();
// NE Corner (1176,824): Military Olive Ammo Crates
ctx.fillStyle='#3d4b32';ctx.fillRect(1162,809,28,18);ctx.strokeStyle='#222b1b';ctx.lineWidth=1.5;ctx.strokeRect(1162,809,28,18);
ctx.fillStyle='#b8a84a';ctx.fillRect(1166,816,20,2.5);
ctx.fillStyle='#49593c';ctx.fillRect(1168,829,22,16);ctx.strokeStyle='#222b1b';ctx.strokeRect(1168,829,22,16);
// SE Corner (1176,1176): Fuel Drum & Sandbag Stack
ctx.fillStyle='#364638';ctx.beginPath();ctx.arc(1180,1176,10,0,6.283);ctx.fill();ctx.strokeStyle='#1d261e';ctx.lineWidth=2;ctx.stroke();
ctx.fillStyle='#c89b32';ctx.fillRect(1174,1174.5,12,3);
sandbags(1158,1184,0);
// 4 subtle corner spotlight fixtures mounted on base inner walls
[[808,808,0.785],[1192,808,2.356],[808,1192,-0.785],[1192,1192,-2.356]].forEach(function(lp){
var lg=ctx.createRadialGradient(lp[0],lp[1],2,lp[0],lp[1],44);lg.addColorStop(0,'rgba(210,230,195,.14)');lg.addColorStop(1,'rgba(210,230,195,0)');
ctx.fillStyle=lg;ctx.beginPath();ctx.arc(lp[0],lp[1],44,0,6.283);ctx.fill();
ctx.fillStyle='#242a2e';ctx.beginPath();ctx.arc(lp[0],lp[1],4,0,6.283);ctx.fill();
ctx.fillStyle='#dfe8d5';ctx.beginPath();ctx.arc(lp[0]+Math.cos(lp[2])*2,lp[1]+Math.sin(lp[2])*2,1.8,0,6.283);ctx.fill();
});

// --- COZY ROOM BELOW BOX BASE (x: 840..1160, y: 1200..1460, no hallway) ---
// Warm hardwood plank floor
ctx.fillStyle='#3b2718';ctx.fillRect(848,1208,304,244);
ctx.fillStyle='#4a311e';
for(var py=1212;py<1448;py+=16){
ctx.fillRect(850,py,300,13);
ctx.strokeStyle='#2b1b10';ctx.lineWidth=1;
for(var px=850+((py/16)%2)*28;px<1145;px+=56){ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px,py+13);ctx.stroke()}
}
// Warm wood trim border & doorway welcome mat
ctx.strokeStyle='#26170c';ctx.lineWidth=3;ctx.strokeRect(848,1208,304,244);
ctx.fillStyle='#7a2e2e';ctx.fillRect(966,1204,68,20);
ctx.strokeStyle='#d8a84a';ctx.lineWidth=1.2;ctx.strokeRect(969,1207,62,14);

// Plush woven area rug in center of cozy room
ctx.fillStyle='#6b2428';ctx.beginPath();ctx.roundRect ? ctx.roundRect(925,1275,150,110,12) : ctx.fillRect(925,1275,150,110);ctx.fill();
ctx.strokeStyle='#d9a441';ctx.lineWidth=2.5;ctx.strokeRect(932,1282,136,96);
ctx.strokeStyle='#e8cfa0';ctx.lineWidth=1;ctx.setLineDash([5,4]);ctx.strokeRect(937,1287,126,86);ctx.setLineDash([]);
// Rug tassels
ctx.strokeStyle='#e8cfa0';ctx.lineWidth=1.5;
for(var rt=1282;rt<=1378;rt+=8){ctx.beginPath();ctx.moveTo(919,rt);ctx.lineTo(925,rt);ctx.moveTo(1075,rt);ctx.lineTo(1081,rt);ctx.stroke()}

// Cozy Double Bed (bottom-left corner: x 856..946, y 1352..1444)
ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(859,1355,90,92);
// Wooden headboard & frame
ctx.fillStyle='#5c361c';ctx.fillRect(856,1352,90,92);
ctx.fillStyle='#3d2210';ctx.fillRect(856,1436,90,10);
// Soft cream mattress & folded warm quilt blanket
ctx.fillStyle='#f0e6d2';ctx.fillRect(861,1357,80,78);
ctx.fillStyle='#8c2d32';ctx.fillRect(861,1382,80,53);
ctx.fillStyle='#a83b40';ctx.fillRect(861,1382,80,10);
ctx.strokeStyle='#e0b458';ctx.lineWidth=1.2;ctx.strokeRect(865,1395,72,36);
// Two fluffy pillows
ctx.fillStyle='#fffaf0';ctx.fillRect(866,1361,32,17);ctx.fillRect(904,1361,32,17);
ctx.strokeStyle='#cfc2a8';ctx.lineWidth=1;ctx.strokeRect(866,1361,32,17);ctx.strokeRect(904,1361,32,17);

// Nightstand & Glowing Warm Bedside Lamp (x: 954, y: 1416)
ctx.fillStyle='#4e2d16';ctx.fillRect(954,1414,28,28);ctx.strokeStyle='#2a1609';ctx.lineWidth=1.5;ctx.strokeRect(954,1414,28,28);
var lampGlow=ctx.createRadialGradient(968,1428,2,968,1428,74);
lampGlow.addColorStop(0,'rgba(255,205,115,'+(.36+.05*Math.sin(t*4))+')');
lampGlow.addColorStop(1,'rgba(255,170,70,0)');
ctx.fillStyle=lampGlow;ctx.beginPath();ctx.arc(968,1428,74,0,6.283);ctx.fill();
ctx.fillStyle='#ffd26a';ctx.beginPath();ctx.arc(968,1428,7,0,6.283);ctx.fill();
ctx.fillStyle='#fff6d6';ctx.beginPath();ctx.arc(968,1428,3.2,0,6.283);ctx.fill();

// Crackling Brick Fireplace on the East Wall (x: 1124..1152, y: 1295..1365)
ctx.fillStyle='#5c2c24';ctx.fillRect(1124,1295,28,70);
ctx.strokeStyle='#2b1410';ctx.lineWidth=2;ctx.strokeRect(1124,1295,28,70);
ctx.fillStyle='#1a1210';ctx.fillRect(1124,1307,18,46);
var fpGlow=ctx.createRadialGradient(1120,1330,4,1112,1330,95);
fpGlow.addColorStop(0,'rgba(255,145,45,'+(.42+.08*Math.sin(t*11))+')');
fpGlow.addColorStop(.6,'rgba(255,95,20,.16)');
fpGlow.addColorStop(1,'rgba(255,70,10,0)');
ctx.fillStyle=fpGlow;ctx.beginPath();ctx.arc(1112,1330,95,0,6.283);ctx.fill();
// Logs & animated flames
ctx.fillStyle='#3b2010';ctx.fillRect(1126,1316,10,28);
ctx.fillStyle='#ff6a1a';ctx.beginPath();ctx.arc(1131,1330+Math.sin(t*14)*2,7,0,6.283);ctx.fill();
ctx.fillStyle='#ffd24a';ctx.beginPath();ctx.arc(1130,1330-Math.cos(t*17)*2,4,0,6.283);ctx.fill();

// Cozy Armchair & Low Coffee Table with Steaming Mug + Open Book (near fireplace)
ctx.fillStyle='#3a5a48';ctx.fillRect(1062,1310,32,38);
ctx.fillStyle='#263d30';ctx.fillRect(1084,1310,10,38);ctx.fillRect(1062,1306,32,7);ctx.fillRect(1062,1345,32,7);
ctx.fillStyle='#5e391e';ctx.fillRect(1018,1316,30,26);ctx.strokeStyle='#2e1a0c';ctx.lineWidth=1.2;ctx.strokeRect(1018,1316,30,26);
// Mug & open book on table
ctx.fillStyle='#f4efe6';ctx.beginPath();ctx.arc(1028,1324,3.5,0,6.283);ctx.fill();
ctx.fillStyle='#5c2c16';ctx.beginPath();ctx.arc(1028,1324,2,0,6.283);ctx.fill();
ctx.fillStyle='#faf4e4';ctx.fillRect(1035,1328,10,8);ctx.strokeStyle='#8a7a60';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(1040,1328);ctx.lineTo(1040,1336);ctx.stroke();

// Wooden Bookshelf (top-left corner: x 854..928, y 1210..1230)
ctx.fillStyle='#4a2b14';ctx.fillRect(854,1210,74,20);ctx.strokeStyle='#261509';ctx.lineWidth=1.5;ctx.strokeRect(854,1210,74,20);
var bCols=['#b83232','#2e6b4e','#385a8c','#d49b35','#7a3e7a','#c45a28'];
for(var bi=0;bi<10;bi++){ctx.fillStyle=bCols[bi%bCols.length];ctx.fillRect(858+bi*6.6,1213,5,14)}

// Potted Indoor Plants in corners (NE & SE of cozy room)
[[1136,1224],[1136,1434]].forEach(function(pt){
ctx.fillStyle='#9c4a2a';ctx.beginPath();ctx.arc(pt[0],pt[1],9,0,6.283);ctx.fill();
ctx.fillStyle='#2e6f3e';
for(var lf=0;lf<6;lf++){var la=lf*1.047+Math.sin(t*2+lf)*.08;ctx.beginPath();ctx.ellipse(pt[0]+Math.cos(la)*7,pt[1]+Math.sin(la)*7,6,3.2,la,0,6.283);ctx.fill()}
ctx.fillStyle='#489c58';ctx.beginPath();ctx.arc(pt[0],pt[1],4.5,0,6.283);ctx.fill();
});

// Bed sleep prompt & Cozy Quarters healing indicator
if(Math.hypot(p.x-BED.x,p.y-BED.y)<78&&!inBed&&sleepT<=0){
ctx.font='bold 10px Georgia';ctx.textAlign='center';
ctx.fillStyle='rgba(20,14,10,.88)';ctx.fillRect(BED.x-72,BED.y-12,144,15);
ctx.strokeStyle='#e0b458';ctx.lineWidth=1;ctx.strokeRect(BED.x-72,BED.y-12,144,15);
ctx.fillStyle='#fff3d6';ctx.fillText('[K / F] Go to Bed & Cuddle',BED.x,BED.y-1);
}
if(inBed||sleepT>0){
// Soft warm quilt pulled over the couple while cuddling in bed
ctx.fillStyle='rgba(140,45,50,.92)';ctx.fillRect(861,1391,80,44);
ctx.fillStyle='rgba(168,59,64,.95)';ctx.fillRect(861,1391,80,8);
ctx.strokeStyle='#e0b458';ctx.lineWidth=1.1;ctx.strokeRect(865,1401,72,30);
ctx.font='bold 11px Georgia';ctx.textAlign='center';ctx.fillStyle='#ffe8a8';
ctx.fillText('♥ Cuddling Together ♥  [G] Hug  [H] Kiss  [X / C] Get Up',BED.x+16,BED.y-26+Math.sin(t*3.5)*2.5);
}
ctx.fillStyle='rgba(145,240,165,.55)';ctx.font='italic 9px Georgia';ctx.textAlign='center';
ctx.fillText('Cozy Quarters (+10 HP/s)',1000,1444);
ctx.restore();
}
function drawWorld2(){
var t=performance.now()/1000;
drawBaseMilitaryDecor(t);drawWife(t);
romFx.forEach(function(rf){
var al=Math.min(1,rf.t/(rf.mt*0.5));
ctx.fillStyle='rgba('+rf.c+','+al+')';
ctx.beginPath();ctx.moveTo(rf.x,rf.y+rf.s*0.5);
ctx.bezierCurveTo(rf.x-rf.s,rf.y-rf.s*0.3,rf.x-rf.s,rf.y-rf.s*1.2,rf.x,rf.y-rf.s*0.5);
ctx.bezierCurveTo(rf.x+rf.s,rf.y-rf.s*1.2,rf.x+rf.s,rf.y-rf.s*0.3,rf.x,rf.y+rf.s*0.5);
ctx.fill();
});
drawDecals();drawShop();drawOres();
bars.forEach(drawBar);ENDS.forEach(function(e,idx){
var px=e.x,py=e.y,ang=idx===0?1.5708:idx===1?0:3.1416,pulse=.85+.15*Math.sin(t*4+idx*1.7);
ctx.save();ctx.translate(px,py);ctx.rotate(ang);
var og=ctx.createRadialGradient(0,0,6,0,0,76*pulse);
og.addColorStop(0,'rgba(255,25,25,.52)');og.addColorStop(.45,'rgba(130,0,18,.34)');og.addColorStop(1,'rgba(40,0,0,0)');
ctx.fillStyle=og;ctx.beginPath();ctx.arc(0,0,76*pulse,0,6.283);ctx.fill();
ctx.strokeStyle='rgba(120,10,15,.45)';ctx.lineWidth=2;
for(var tv=0;tv<7;tv++){var va=-1.2+tv*.4,vl=38+Math.sin(t*3+tv*2+idx)*8;ctx.beginPath();ctx.moveTo(Math.cos(va)*24,Math.sin(va)*34);ctx.quadraticCurveTo(Math.cos(va)*(24+vl*.5),Math.sin(va)*(34+vl*.3)+Math.sin(t*5+tv)*5,Math.cos(va)*(24+vl),Math.sin(va)*(34+vl*.45));ctx.stroke()}
ctx.fillStyle='#1c161a';ctx.strokeStyle='#4a1418';ctx.lineWidth=2.5;
for(var st=0;st<12;st++){var sa=st*.5236+t*.45,sr1=28,sr2=39+Math.sin(t*7+st*3)*4;ctx.beginPath();ctx.moveTo(Math.cos(sa-.14)*sr1,Math.sin(sa-.14)*sr1*1.25);ctx.lineTo(Math.cos(sa)*sr2,Math.sin(sa)*sr2*1.25);ctx.lineTo(Math.cos(sa+.14)*sr1,Math.sin(sa+.14)*sr1*1.25);ctx.closePath();ctx.fill();ctx.stroke()}
ctx.fillStyle='#050103';ctx.beginPath();ctx.ellipse(0,0,26*pulse,36*pulse,0,0,6.283);ctx.fill();
ctx.strokeStyle='#8a0d16';ctx.lineWidth=3.5;ctx.stroke();
for(var swr=0;swr<4;swr++){ctx.strokeStyle='rgba('+(swr%2?'220,25,35':'130,10,45')+','+(.55-.08*swr)+')';ctx.lineWidth=2.4-swr*.3;ctx.beginPath();for(var sp=0;sp<=18;sp++){var pfrac=sp/18,angS=pfrac*4.6-t*(3.2+swr*.4)+swr*1.57,radX=(24-pfrac*20)*pulse,radY=(33-pfrac*28)*pulse,sx=Math.cos(angS)*radX,sy=Math.sin(angS)*radY;if(sp===0)ctx.moveTo(sx,sy);else ctx.lineTo(sx,sy)}ctx.stroke()}
var cg=ctx.createRadialGradient(0,0,1,0,0,15*pulse);
cg.addColorStop(0,'rgba(255,210,180,.95)');cg.addColorStop(.35,'rgba(255,35,35,.85)');cg.addColorStop(1,'rgba(90,0,10,0)');
ctx.fillStyle=cg;ctx.beginPath();ctx.ellipse(0,0,9*pulse,16*pulse,0,0,6.283);ctx.fill();
ctx.fillStyle='#060002';ctx.beginPath();ctx.ellipse(0,0,2.4,11*pulse,0,0,6.283);ctx.fill();
for(var fg=-3;fg<=3;fg++){var fy=fg*8.5,flen=5.5+Math.sin(t*9+fg)*1.5;ctx.fillStyle='#d8cbb8';ctx.beginPath();ctx.moveTo(-21,fy-2.4);ctx.lineTo(-21+flen,fy);ctx.lineTo(-21,fy+2.4);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(21,fy-2.4);ctx.lineTo(21-flen,fy);ctx.lineTo(21,fy+2.4);ctx.closePath();ctx.fill()}
ctx.restore();
});
mons.forEach(function(o){drawMon(o);
if(o.hyp>0){ctx.fillStyle='rgba(211,107,255,.18)';ctx.beginPath();ctx.arc(o.x,o.y,18*o.sc,0,6.283);ctx.fill();ctx.strokeStyle='rgba(225,150,255,.9)';ctx.lineWidth=2;var spn=performance.now()/180;ctx.beginPath();for(var q2=0;q2<40;q2++){var ar=q2*.5+spn,rr=q2*.5*o.sc;ctx.lineTo(o.x+Math.cos(ar)*rr,o.y-14*o.sc+Math.sin(ar)*rr*.55)}ctx.stroke()}
if(o.hp<o.mhp){var bw=o.boss?90:36,by=o.y-26*o.sc-4;ctx.fillStyle='#000';ctx.fillRect(o.x-bw/2,by,bw,4);ctx.fillStyle='#d33';ctx.fillRect(o.x-bw/2,by,bw*o.hp/o.mhp,4)}});
if(!alliesDisabled)allies.forEach(drawAlly);drawPoofs();guards.forEach(drawGuard);archers.forEach(drawArcher);if(tower)drawTower();sold.forEach(drawSoldier);
drawGore();drawCavs();drawMsl();drawGhosts();drawVfx();drawClaws();drawHammers();drawSnp();drawThrows();drawHeroShields();drawPops();if(hb2){var k=hb2.t/.55,wd=90*(.3+.7*k),gh;ctx.save();ctx.translate(hb2.x,hb2.y);ctx.rotate(hb2.a);gh=ctx.createLinearGradient(0,-wd/2,0,wd/2);gh.addColorStop(0,'rgba(211,107,255,0)');gh.addColorStop(.5,'rgba(235,170,255,'+(.55*k)+')');gh.addColorStop(1,'rgba(211,107,255,0)');ctx.fillStyle=gh;ctx.fillRect(10,-wd/2,hb2.len,wd);
ctx.fillStyle='rgba(255,255,255,'+k+')';ctx.fillRect(10,-1-3*k,hb2.len,2+6*k);ctx.strokeStyle='rgba(255,200,255,'+(.8*k)+')';ctx.lineWidth=2;
for(var i2=0;i2<5;i2++){var rx=((1-k)*hb2.len*1.2+i2*hb2.len/5)%hb2.len;ctx.beginPath();ctx.arc(10+rx,0,wd*.4*(1-rx/hb2.len)+4,-1.2,1.2);ctx.stroke()}ctx.restore()}
drawLb();
leaves.forEach(function(l){ctx.save();ctx.translate(l.x,l.y);ctx.rotate(l.a);ctx.fillStyle='rgba(93,255,122,'+Math.min(1,l.t*2)+')';ctx.beginPath();ctx.moveTo(-l.r,0);ctx.quadraticCurveTo(0,-l.r*.7,l.r,0);ctx.quadraticCurveTo(0,l.r*.7,-l.r,0);ctx.fill();ctx.strokeStyle='rgba(20,90,40,.8)';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(-l.r,0);ctx.lineTo(l.r,0);ctx.stroke();ctx.restore()});
ex.forEach(function(e){var k=e.t/.5,r=e.r*(1.25-.55*k),gx=ctx.createRadialGradient(e.x,e.y,0,e.x,e.y,r);gx.addColorStop(0,e.c?'rgba('+e.c+','+(.5*k)+')':'rgba(255,200,80,'+(.5*k)+')');gx.addColorStop(.6,e.c?'rgba('+e.c+','+(.3*k)+')':'rgba(255,110,20,'+(.35*k)+')');gx.addColorStop(1,e.c?'rgba('+e.c+',0)':'rgba(120,20,0,0)');ctx.fillStyle=gx;ctx.beginPath();ctx.arc(e.x,e.y,r,0,6.283);ctx.fill();ctx.strokeStyle=e.c?'rgba('+e.c+','+(.7*k)+')':'rgba(255,170,60,'+(.7*k)+')';ctx.lineWidth=3;ctx.beginPath();ctx.arc(e.x,e.y,r*.9,0,6.283);ctx.stroke()});
sl.forEach(function(w){ctx.save();ctx.translate(w.x,w.y);ctx.rotate(w.a);var al=Math.min(1,w.t/.3);for(var k=0;k<4;k++){ctx.strokeStyle=(w.gold?(k===0?'rgba(255,250,200,':'rgba(255,205,65,'):w.up?'rgba(255,70,70,':'rgba(215,242,255,')+(al*(.88-k*.18))+')';ctx.lineWidth=(w.gold?10:8)-k*1.8;ctx.lineCap='round';ctx.beginPath();ctx.arc(-16-k*7,0,w.gold?60:52,-1.0,1.0);ctx.stroke()}ctx.restore()});
gs.forEach(drawGs);
fx.forEach(function(f){var r=14*(1-f.t/.4);ctx.strokeStyle='rgba('+f.c+','+Math.min(1,f.t*3)+')';ctx.lineWidth=2;ctx.beginPath();for(var i=0;i<8;i++){var a=i*.785;ctx.moveTo(f.x+Math.cos(a)*(4+r*.4),f.y+Math.sin(a)*(4+r*.4));ctx.lineTo(f.x+Math.cos(a)*(8+r),f.y+Math.sin(a)*(8+r))}ctx.stroke()});
ctx.lineWidth=2;bul.forEach(function(b){if(b.k==='a'){ctx.save();ctx.translate(b.x,b.y);ctx.rotate(Math.atan2(b.vy,b.vx));ctx.strokeStyle='rgba(93,255,122,.3)';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-60,0);ctx.lineTo(0,0);ctx.stroke();ctx.strokeStyle='#d8c48a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-26,0);ctx.lineTo(0,0);ctx.stroke();ctx.fillStyle='#e8f5ff';ctx.beginPath();ctx.moveTo(0,-3);ctx.lineTo(9,0);ctx.lineTo(0,3);ctx.fill();ctx.strokeStyle='#5dff7a';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-26,0);ctx.lineTo(-31,-3.5);ctx.moveTo(-26,0);ctx.lineTo(-31,3.5);ctx.moveTo(-22,0);ctx.lineTo(-27,-3.5);ctx.moveTo(-22,0);ctx.lineTo(-27,3.5);ctx.stroke();ctx.restore()}else if(b.k==='f'){ctx.save();ctx.translate(b.x,b.y);ctx.rotate(Math.atan2(b.vy,b.vx));var fg=ctx.createLinearGradient(-50,0,0,0);fg.addColorStop(0,'rgba(255,90,0,0)');fg.addColorStop(1,'rgba(255,170,40,.8)');ctx.strokeStyle=fg;ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(-50,0);ctx.lineTo(0,0);ctx.stroke();ctx.strokeStyle='#d8c48a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-26,0);ctx.lineTo(0,0);ctx.stroke();ctx.fillStyle='#ffb040';ctx.beginPath();ctx.arc(2,0,4+Math.sin(performance.now()/50),0,6.283);ctx.fill();ctx.fillStyle='#fff3c0';ctx.beginPath();ctx.arc(2,0,1.8,0,6.283);ctx.fill();ctx.restore()}else if(b.k==='cbf'){ctx.fillStyle='rgba(255,90,15,.35)';ctx.beginPath();ctx.arc(b.x,b.y,6.5,0,6.283);ctx.fill();ctx.fillStyle='#ff8c24';ctx.beginPath();ctx.arc(b.x,b.y,4,0,6.283);ctx.fill();ctx.fillStyle='#fff6b8';ctx.beginPath();ctx.arc(b.x,b.y,2,0,6.283);ctx.fill()}else if(b.k==='bz'){ctx.save();ctx.translate(b.x,b.y);ctx.rotate(Math.atan2(b.vy,b.vx));var bg3=ctx.createLinearGradient(-46,0,0,0);bg3.addColorStop(0,'rgba(255,80,10,0)');bg3.addColorStop(1,'rgba(255,180,40,.9)');ctx.strokeStyle=bg3;ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(-46,0);ctx.lineTo(0,0);ctx.stroke();ctx.fillStyle='#3b4a2e';ctx.fillRect(-14,-3.5,16,7);ctx.fillStyle='#d83a24';ctx.beginPath();ctx.moveTo(2,-4.5);ctx.lineTo(13,0);ctx.lineTo(2,4.5);ctx.closePath();ctx.fill();ctx.fillStyle='#fff3b0';ctx.beginPath();ctx.arc(-14,0,4,0,6.283);ctx.fill();ctx.restore()}else if(b.k==='cb'){ctx.fillStyle='rgba(255,190,70,.3)';ctx.beginPath();ctx.arc(b.x,b.y,4.5,0,6.283);ctx.fill();ctx.fillStyle='#ffd470';ctx.beginPath();ctx.arc(b.x,b.y,2.6,0,6.283);ctx.fill()}else{ctx.strokeStyle='#ffe9a0';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.lineTo(b.x-b.vx*.02,b.y-b.vy*.02);ctx.stroke()}});
}
function holes2(){var X=800-p.x+W/2,Y=800-p.y+H/2;octx.fillStyle='rgba(0,0,0,.88)';octx.fillRect(X,Y,400,400);octx.fillStyle='rgba(0,0,0,.92)';octx.fillRect(840-p.x+W/2,1200-p.y+H/2,320,260);if(!alliesDisabled)allies.forEach(function(a){hole(a.x,a.y,75,.6)});ENDS.forEach(function(e){hole(e.x,e.y,45,.45)});ctx.save();ctx.translate(W/2-p.x,H/2-p.y);drawPlayer();ctx.restore()}
function hole(x,y,r,a){var X=x-p.x+W/2,Y=y-p.y+H/2,g=octx.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,'rgba(0,0,0,'+a+')');g.addColorStop(1,'rgba(0,0,0,0)');octx.fillStyle=g;octx.beginPath();octx.arc(X,Y,r,0,6.283);octx.fill()}
function glow(x,y,r,col){var X=x-p.x+W/2,Y=y-p.y+H/2,g=ctx.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(X-r,Y-r,2*r,2*r)}
function draw(){
var now=performance.now()/1000;
ctx.fillStyle=phase===2?'#1c2227':'#0d1012';ctx.fillRect(0,0,W,H);
ctx.save();ctx.translate(W/2-p.x+rnd(-shake,shake),H/2-p.y+rnd(-shake,shake));
ctx.strokeStyle='#14181b';ctx.lineWidth=1;
for(var i=0;i<=N;i++){ctx.beginPath();ctx.moveTo(i*C,0);ctx.lineTo(i*C,WS);ctx.moveTo(0,i*C);ctx.lineTo(WS,i*C);ctx.stroke()}
decor.forEach(drawDecor);walls.forEach(function(w){if(w.x>p.x+W||w.x+w.w<p.x-W||w.y>p.y+H||w.y+w.h<p.y-H)return;ctx.fillStyle='#2b333a';ctx.fillRect(w.x,w.y,w.w,w.h);ctx.fillStyle='#3a444c';ctx.fillRect(w.x+2,w.y+2,Math.max(2,w.w-4),Math.max(2,w.h-4))});
wst.forEach(drawWst);safe.forEach(function(c){var q=ctr(c);ctx.fillStyle='#fff3c4';ctx.beginPath();ctx.arc(q.x,q.y,6,0,6.283);ctx.fill()});ctx.fillStyle=got>=TOTAL?'#1f5a2f':'#4a1a1a';ctx.fillRect(exit.x-16,exit.y-20,32,40);ctx.fillStyle='#0b0d0e';ctx.fillRect(exit.x-11,exit.y-15,22,30);
gens.forEach(function(g){ctx.fillStyle='#3d4348';ctx.fillRect(g.x-16,g.y-11,32,22);ctx.fillStyle='#22272b';ctx.fillRect(g.x-12,g.y-7,24,6);
ctx.fillStyle=g.fixed?'#4cff7a':(Math.sin(now*6)>0?'#ff3b3b':'#551111');ctx.beginPath();ctx.arc(g.x+9,g.y+4,3,0,6.283);ctx.fill();
if(!g.fixed&&g.prog>0){ctx.fillStyle='#111';ctx.fillRect(g.x-16,g.y-20,32,5);ctx.fillStyle='#e8d36a';ctx.fillRect(g.x-16,g.y-20,32*g.prog,5)}});
items.forEach(function(it){if(it.got)return;ctx.fillStyle=it.type==='b'?'#f2d34a':'#4aa8f2';ctx.fillRect(it.x-5,it.y-8,10,16)});
drawSpiderM();
drawPlayer();if(phase===2)drawWorld2();
ctx.restore();
octx.globalCompositeOperation='source-over';octx.clearRect(0,0,W,H);octx.fillStyle='rgba(0,0,0,'+(phase===2?.15:.975)+')';octx.fillRect(0,0,W,H);
octx.globalCompositeOperation='destination-out';
var a=aim(),cx=W/2,cy=H/2,R=boost>0?640:430,HA=boost>0?.52:.38,g=octx.createRadialGradient(cx,cy,10,cx,cy,R);
g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');
octx.fillStyle=g;octx.beginPath();octx.moveTo(cx,cy);octx.arc(cx,cy,R,a-HA,a+HA);octx.closePath();octx.fill();
hole(p.x,p.y,100,.75);if(phase===2)holes2();safe.forEach(function(c){var q=ctr(c),X=q.x-p.x+W/2,Y=q.y-p.y+H/2;octx.fillStyle='rgba(0,0,0,.92)';octx.fillRect(X-C/2,Y-C/2,C,C)});
gens.forEach(function(q){hole(q.x,q.y,q.fixed?90:34,q.fixed?.6:.5)});
items.forEach(function(it){if(!it.got)hole(it.x,it.y,26,.7)});
hole(exit.x,exit.y,got>=TOTAL?130:30,.6);
ctx.drawImage(off,0,0);safe.forEach(function(c){var q=ctr(c);ctx.fillStyle='rgba(255,225,140,.07)';ctx.fillRect(q.x-p.x+W/2-C/2,q.y-p.y+H/2-C/2,C,C)});drawMap();
gens.forEach(function(q){if(q.fixed)glow(q.x,q.y,90,'rgba(80,255,120,.18)')});
if(got>=TOTAL)glow(exit.x,exit.y,130,'rgba(80,255,120,.3)');
items.forEach(function(it){if(!it.got)glow(it.x,it.y,34,it.type==='b'?'rgba(242,211,74,.35)':'rgba(74,168,242,.35)')});
if(tr){ctx.strokeStyle='rgba(255,240,200,'+(tr.t/.12)+')';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(tr.a)*tr.len,cy+Math.sin(tr.a)*tr.len);ctx.stroke()}
if(prox>.4){ctx.fillStyle='rgba(220,230,215,'+(prox*.5)+')';for(i=0;i<60*prox;i++)ctx.fillRect(rnd(0,W),rnd(0,H),rnd(1,3),1)}
if(prox>.55){ctx.fillStyle='rgba(143,29,29,'+((prox-.55)*.35)+')';ctx.fillRect(0,0,W,H)}
if(phase===2&&wife.actT>0&&(wife.act==='hug'||wife.act==='kiss'||wife.act==='cuddle')){var ap=affPulse(),vg=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.25,W/2,H/2,Math.max(W,H)*.7);vg.addColorStop(0,'rgba(255,150,175,0)');vg.addColorStop(1,'rgba(255,120,160,'+(.22*ap)+')');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H)}
if(phase===2&&(inBed||sleepT>0)){var sa=sleepT>0?(Math.sin(Math.min(1,sleepT/3.4)*Math.PI)*.45):.22;ctx.fillStyle='rgba(16,8,14,'+sa+')';ctx.fillRect(0,0,W,H);ctx.fillStyle='rgba(255,215,185,.92)';ctx.font='italic 19px Georgia';ctx.textAlign='center';ctx.fillText('Cuddling together in bed with your wife (+1000 HP) — Press [X] or [C] to get up',W/2,H*.22)}
drawHpBar();
}
function drawHpBar(){
if(state==='menu')return;
var bw=Math.min(230,W*.42),bh=16,x=W-bw-14,y=(phase===1&&!mapBig?172:14),r=Math.max(0,Math.min(1,hpv/1000)),col=r>.6?'#4cd964':(r>.3?'#e8c53a':'#e03a3a'),tx='HP '+Math.ceil(hpv)+' / 1000';
ctx.save();ctx.textAlign='center';ctx.fillStyle='rgba(8,10,9,.78)';ctx.fillRect(x-4,y-4,bw+8,bh+8);ctx.fillStyle='#2a1212';ctx.fillRect(x,y,bw,bh);
ctx.fillStyle=hurtT>0?'#ff8a8a':col;ctx.fillRect(x,y,bw*r,bh);ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=1;ctx.strokeRect(x+.5,y+.5,bw-1,bh-1);
ctx.font='bold 11px Georgia';ctx.lineWidth=3;ctx.strokeStyle='rgba(0,0,0,.75)';ctx.strokeText(tx,x+bw/2,y+12);ctx.fillStyle='#fff';ctx.fillText(tx,x+bw/2,y+12);ctx.restore()}
function loop(t){var dt=Math.min(.05,(t-last)/1000);last=t;if(state==='play')(phase===2?update2:update)(dt);if(state!=='menu')draw();requestAnimationFrame(loop)}
function start(){clearInputs();if(state==='play')return;if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();audio();if(ac&&ac.state==='suspended')ac.resume();reset();phase=1;firing=false;$('shop').classList.add('hide');state='play';hideMenu();fireBtn.classList.remove('hide');$('mapb').classList.remove('hide');mapBig=false;say('Fix the generator. Don\'t look back.')}
$('go').addEventListener('click',start);
function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
function lsSet(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function lsDel(k){try{localStorage.removeItem(k)}catch(e){}}
var snd=true,vol=.7,mg=null;
try{var oo=JSON.parse(lsGet('hkl_o')||'{}');if(oo.snd===false)snd=false;if(typeof oo.vol==='number')vol=Math.max(0,Math.min(1,oo.vol))}catch(e){}
function applyVol(){if(mg)mg.gain.value=snd?vol:0}
function mgn(){if(!mg){mg=ac.createGain();mg.connect(ac.destination);applyVol()}return mg}
function saveOpts(){lsSet('hkl_o',JSON.stringify({snd:snd,vol:vol}))}
var shopEl=$('shop'),rbEl=$('rb'),WP=[{n:'Pistol',cd:.5,pel:1,sp:.02,dmg:30,c:0},{n:'Shotgun',cd:.85,pel:3,sp:.28,dmg:26,c:120},{n:'Rifle',cd:.13,pel:1,sp:.04,dmg:22,c:300},{n:'Minigun',cd:.07,pel:3,sp:0,par:7,dmg:13,c:700},{n:'Hypno Gun',cd:4,pel:0,sp:0,dmg:0,c:1200,hyp:true},{n:'Legendary Bow',cd:.1,pel:1,sp:.01,dmg:62,c:2400,bow:true},{n:'Magnum Sniper',cd:3,pel:0,sp:0,dmg:1800,c:2300,snp:true}],ASTAT=[{cd:.8,pel:1,sp:.03,dmg:18},{cd:1.3,pel:3,sp:.25,dmg:16},{cd:.22,pel:1,sp:.04,dmg:15}],ENDS=[{x:1000,y:-40},{x:-40,y:1000},{x:2040,y:1000}],EN={N:{x:1000,y:850},W:{x:850,y:1000},E:{x:1150,y:1000}},SHOP={x:860,y:1150};
var SHI=[
'<svg viewBox="0 0 120 48"><rect x="22" y="13" width="62" height="11" rx="2" fill="#cfd6dc"/><rect x="26" y="15" width="38" height="2" fill="#8f99a1"/><path d="M30 24h18l-4 18H31z" fill="#7a838b"/><path d="M50 24v7h9v-7" fill="none" stroke="#9aa3ab" stroke-width="2"/><rect x="84" y="15" width="8" height="5" fill="#9aa3ab"/></svg>',
'<svg viewBox="0 0 120 48"><rect x="30" y="17" width="84" height="6" rx="2" fill="#aeb7be"/><rect x="30" y="24" width="84" height="4" rx="2" fill="#7e8890"/><rect x="58" y="22" width="26" height="9" rx="3" fill="#6b4a2b"/><rect x="26" y="19" width="22" height="9" fill="#2a2f34"/><path d="M4 21l26-2v14L10 38z" fill="#6b4a2b"/></svg>',
'<svg viewBox="0 0 120 48"><rect x="22" y="19" width="68" height="9" rx="2" fill="#3a4148"/><rect x="88" y="21" width="28" height="3" fill="#aeb7be"/><rect x="52" y="12" width="22" height="6" rx="2" fill="#2a2f34"/><rect x="56" y="28" width="9" height="15" rx="1" fill="#556068"/><path d="M5 20l17-1v12L8 36z" fill="#2a2f34"/><rect x="34" y="28" width="7" height="12" fill="#556068"/></svg>',
'<svg viewBox="0 0 120 48"><rect x="52" y="12" width="60" height="4" rx="2" fill="#aeb7be"/><rect x="52" y="20" width="60" height="4" rx="2" fill="#aeb7be"/><rect x="52" y="28" width="60" height="4" rx="2" fill="#aeb7be"/><rect x="44" y="9" width="12" height="26" rx="3" fill="#e08a2e"/><rect x="18" y="14" width="30" height="18" rx="4" fill="#3a4148"/><circle cx="33" cy="23" r="5" fill="#e08a2e"/><path d="M26 32l6 12h8l-3-12z" fill="#2a2f34"/></svg>',
'<svg viewBox="0 0 120 48"><defs><radialGradient id="hg"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#e49bff"/><stop offset="1" stop-color="#8a2be2" stop-opacity="0"/></radialGradient></defs><rect x="18" y="16" width="56" height="14" rx="4" fill="#3a1a4a"/><rect x="24" y="19" width="34" height="3" fill="#b45bff"/><path d="M32 30h14l-3 14H33z" fill="#2a1236"/><circle cx="88" cy="23" r="18" fill="url(#hg)"/><circle cx="88" cy="23" r="7" fill="#d36bff"/><path d="M80 23a8 8 0 1 1 8 8" fill="none" stroke="#fff" stroke-width="1.5"/></svg>',
'<svg viewBox="0 0 120 48"><defs><linearGradient id="bg2" x1="0" x2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset="1" stop-color="#c8902a"/></linearGradient></defs><path d="M50 4Q86 24 50 44" fill="none" stroke="url(#bg2)" stroke-width="5" stroke-linecap="round"/><path d="M50 4L50 44" stroke="#e8e0c8" stroke-width="1.2"/><path d="M14 24h78" stroke="#d8c48a" stroke-width="2.4"/><path d="M92 24l-9-4v8z" fill="#e8f5ff"/><path d="M14 24l-6-5M14 24l-6 5M20 24l-6-5M20 24l-6 5" stroke="#5dff7a" stroke-width="1.6"/><path d="M62 38q8-8 18-6-4 8-18 6z" fill="#5dff7a"/></svg>',
'<svg viewBox="0 0 120 48"><rect x="48" y="8" width="24" height="32" rx="6" fill="#d33a3a"/><rect x="38" y="18" width="44" height="12" rx="6" fill="#d33a3a"/><rect x="52" y="12" width="16" height="24" rx="4" fill="#fff"/><rect x="42" y="21" width="36" height="6" rx="3" fill="#fff"/></svg>'];
var SHC=['#9aa5ae','#6bd16b','#4aa8f2','#f2913a','#d36bff','#f2c94a','#e05a5a','#ff3a3a','#4adfff','#9be0ff','#7affc8','#ff4a4a'];
SHI.push('<svg viewBox="0 0 120 48"><path d="M10 40L104 8" stroke="#ff2a2a" stroke-width="9" opacity=".3" stroke-linecap="round"/><path d="M12 39L102 9" stroke="#15090c" stroke-width="4.5" stroke-linecap="round"/><path d="M14 37L100 10" stroke="#ff5a5a" stroke-width="1.1"/><circle cx="16" cy="38" r="5" fill="#c9a24a"/><path d="M4 44l10-8" stroke="#2a1a1a" stroke-width="5" stroke-linecap="round"/><path d="M84 6q22 4 26 22-12-14-26-22z" fill="#0a0508" stroke="#ff3a3a" stroke-width="1.5"/></svg>','<svg viewBox="0 0 120 48"><ellipse cx="60" cy="40" rx="32" ry="6" fill="#1a222c"/><rect x="48" y="18" width="24" height="22" fill="#2a3644"/><rect x="52" y="20" width="16" height="3" fill="#4adfff"/><path d="M60 1l11 13-11 13-11-13z" fill="#4adfff"/><path d="M60 7l5 7-5 7-5-7z" fill="#e8ffff"/><circle cx="60" cy="14" r="16" fill="#4adfff" opacity=".18"/><circle cx="30" cy="34" r="4" fill="#1c2634"/><circle cx="90" cy="34" r="4" fill="#1c2634"/><path d="M30 30v-4M90 30v-4" stroke="#b02a2a" stroke-width="2"/></svg>');
SHI.push('<svg viewBox="0 0 120 48"><rect x="6" y="20" width="80" height="6" rx="2" fill="#aeb7be"/><rect x="60" y="16" width="30" height="4" fill="#2a2f34"/><rect x="84" y="21" width="30" height="3" fill="#cfd6dc"/><rect x="28" y="13" width="34" height="7" rx="3" fill="#3a4148"/><circle cx="35" cy="16" r="3" fill="#9be0ff"/><path d="M14 26l-9 14h12l6-14z" fill="#556068"/><path d="M40 26l-4 14h6l5-14z" fill="#2a2f34"/></svg>','<svg viewBox="0 0 120 48"><path d="M20 30q10-14 30-14l24 0-6 8 22-4-8 12q-14 8-36 8z" fill="#2a3a44" stroke="#7affc8" stroke-width="1.5"/><path d="M8 20h22M4 28h26M12 36h20" stroke="#7affc8" stroke-width="2.5" stroke-linecap="round" opacity=".8"/><path d="M92 16l14 8-14 8z" fill="#7affc8"/></svg>','<svg viewBox="0 0 120 48"><path d="M60 4C42 20 36 28 36 34a24 24 0 0 0 48 0c0-6-6-14-24-30z" fill="#c01c24"/><path d="M52 30c0 8 6 12 12 12" stroke="#ff8a8a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M14 40L40 14M106 40L80 14" stroke="#e6edf2" stroke-width="3" stroke-linecap="round"/></svg>');
SHI.push('<svg viewBox="0 0 120 48"><polygon points="60,4 86,16 86,32 60,44 34,32 34,16" fill="#182230" stroke="#bcd6ff" stroke-width="2"/><path d="M60 12l8 12-8 12-8-12z" fill="#ffd45a"/><path d="M20 10l4 8-4 8M100 10l-4 8 4 8" stroke="#8ff" stroke-width="2" fill="none"/><text x="60" y="27" font-size="9" text-anchor="middle" fill="#10161d" font-family="Georgia">UP</text></svg>',
'<svg viewBox="0 0 120 48"><defs><linearGradient id="gsw" x1="0" x2="1"><stop offset="0" stop-color="#fff4b8"/><stop offset=".5" stop-color="#ffd24a"/><stop offset="1" stop-color="#d89018"/></linearGradient></defs><path d="M10 40L104 8" stroke="#ffd24a" stroke-width="11" opacity=".35" stroke-linecap="round"/><path d="M12 39L102 9" stroke="url(#gsw)" stroke-width="4.8" stroke-linecap="round"/><path d="M14 37L100 10" stroke="#fffbe0" stroke-width="1.3"/><circle cx="16" cy="38" r="5.5" fill="#ffe680" stroke="#9a6410" stroke-width="1.2"/><path d="M4 44l10-8" stroke="#5a3b0c" stroke-width="5" stroke-linecap="round"/><path d="M84 6q22 4 26 22-12-14-26-22z" fill="#ffd24a" stroke="#fff8c8" stroke-width="1.5"/></svg>');
var SHCAT={0:'Gun',1:'Gun',2:'Gun',3:'Gun',4:'Gun',5:'Bow',6:'Gun',7:'Sword',8:'Structure',9:'Heal',10:'Structure',11:'Skill',12:'Skill',13:'Sword',15:'Martial'};
var SHD={0:'Reliable sidearm. Accurate single shots. Your starter.',1:'3-pellet spread that shreds crowds at close range.',2:'Rapid fire. Steady damage at mid range.',3:'3 parallel barrels, near-constant fire. Melts hordes.',4:'Hypnotized monsters turn on each other for 14s.',5:'Fast arrows. Every 15th shot fires a Leaf Laser beam.',6:'Long beam hits every monster in line. Ignores defense.',7:'Red Ichigo blade. Wide slashes, Getsuga every 5th. Red slash dash on E.',8:'Auto-summons a unit every 5s with speed boost and shield.',9:'Instantly restores 500 HP.',10:'Lv2 summons Buffed Knights. Lv3 summons a Hero.',11:'Burst forward on E. In sword or Tai Jutsu form it slashes through enemies.',12:'Katana and Tai Jutsu attack at 300% speed.',13:'Golden waves that burn. Golden Final Slash every 5th. Golden slash dash on E.',15:'Fists only: kick, elbow, knee, punch, then a stunning Smash. Long reach.'};
var SHTIER=[{n:'Common',c:'#aab4bc',m:0},{n:'Uncommon',c:'#5fd16b',m:250},{n:'Rare',c:'#4aa8f2',m:700},{n:'Epic',c:'#b266ff',m:1500},{n:'Legendary',c:'#ffa63a',m:2500},{n:'Mythic',c:'#ff4a5e',m:4000}];
var SHI2={
0:'<svg viewBox="0 0 120 48"><defs><linearGradient id="siA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef3f7"/><stop offset=".5" stop-color="#aab4bc"/><stop offset="1" stop-color="#69747d"/></linearGradient></defs><ellipse cx="60" cy="44" rx="40" ry="3" fill="#000" opacity=".35"/><rect x="18" y="11" width="74" height="13" rx="3" fill="url(#siA)" stroke="#1f262c" stroke-width="1.3"/><rect x="88" y="13" width="12" height="9" rx="2" fill="#2d363d" stroke="#1f262c"/><circle cx="100" cy="17.5" r="2" fill="#0a0d10"/><rect x="24" y="7" width="3" height="5" fill="#1f262c"/><rect x="78" y="7" width="3" height="5" fill="#1f262c"/><path d="M28 24h22l-5 19c-1 2-3 3-5 3h-7c-2 0-3-1-3-3z" fill="#5a4332" stroke="#1c1511" stroke-width="1.3"/><path d="M33 29h12M32 34h11M31 39h10" stroke="#2a1d14" stroke-width="1.2"/><path d="M50 24q0 9 9 9h4v-9" fill="none" stroke="#8d98a1" stroke-width="2"/><path d="M55 24v7" stroke="#2d363d" stroke-width="2.4" stroke-linecap="round"/><rect x="30" y="13" width="48" height="2.2" fill="#fff" opacity=".55"/><path d="M60 13v10M66 13v10M72 13v10" stroke="#59636b" stroke-width="1"/></svg>',
1:'<svg viewBox="0 0 120 48"><defs><linearGradient id="siB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d7dde2"/><stop offset="1" stop-color="#6e7881"/></linearGradient><linearGradient id="siB2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a6a3c"/><stop offset="1" stop-color="#5a3a1e"/></linearGradient></defs><ellipse cx="60" cy="44" rx="52" ry="3" fill="#000" opacity=".35"/><rect x="40" y="14" width="78" height="5" rx="2.5" fill="url(#siB)" stroke="#20272d"/><rect x="40" y="21" width="78" height="5" rx="2.5" fill="url(#siB)" stroke="#20272d"/><rect x="62" y="24" width="30" height="9" rx="4" fill="url(#siB2)" stroke="#2a1b0e" stroke-width="1.2"/><path d="M62 28h30" stroke="#c89a62" stroke-width="1"/><rect x="28" y="16" width="26" height="11" rx="2" fill="#2a3036" stroke="#12161a"/><rect x="34" y="12" width="12" height="5" rx="1.5" fill="#3b434a"/><path d="M4 22l24-3v13L8 40c-3 1-5-1-4-4z" fill="url(#siB2)" stroke="#2a1b0e" stroke-width="1.2"/><path d="M36 27q2 9 9 9" fill="none" stroke="#8d98a1" stroke-width="2"/><circle cx="118" cy="16.5" r="1.4" fill="#0a0d10"/><circle cx="118" cy="23.5" r="1.4" fill="#0a0d10"/></svg>',
2:'<svg viewBox="0 0 120 48"><defs><linearGradient id="siC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#58646d"/><stop offset="1" stop-color="#232a30"/></linearGradient></defs><ellipse cx="60" cy="45" rx="50" ry="2.5" fill="#000" opacity=".35"/><rect x="86" y="21" width="30" height="4" rx="1.5" fill="#b3bcc3" stroke="#2a3238"/><rect x="112" y="19" width="6" height="8" rx="1" fill="#2a3238"/><rect x="22" y="18" width="66" height="11" rx="3" fill="url(#siC)" stroke="#12161a" stroke-width="1.3"/><rect x="48" y="9" width="26" height="8" rx="2" fill="#20272d" stroke="#0b0e10"/><circle cx="52" cy="13" r="2.5" fill="#79e0ff"/><rect x="60" y="11" width="11" height="4" fill="#556068"/><path d="M52 29h9l-2 14h-8z" fill="#3a444c" stroke="#12161a"/><rect x="31" y="29" width="9" height="14" rx="1.5" fill="#556068" stroke="#12161a"/><path d="M4 19l18-1v13L8 37c-3 1-5-1-4-4z" fill="#3a2b22" stroke="#120c08"/><path d="M26 20h56" stroke="#8a97a1" stroke-width="1.2" opacity=".6"/><path d="M68 18v11M76 18v11" stroke="#12161a" stroke-width="1"/></svg>',
3:'<svg viewBox="0 0 120 48"><defs><linearGradient id="siD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c6ced4"/><stop offset="1" stop-color="#6b757e"/></linearGradient></defs><ellipse cx="62" cy="45" rx="50" ry="2.5" fill="#000" opacity=".35"/><rect x="58" y="10" width="58" height="4.5" rx="2" fill="url(#siD)" stroke="#1e252b"/><rect x="58" y="18" width="58" height="4.5" rx="2" fill="url(#siD)" stroke="#1e252b"/><rect x="58" y="26" width="58" height="4.5" rx="2" fill="url(#siD)" stroke="#1e252b"/><circle cx="116" cy="12" r="1.5" fill="#ff9a2e"/><circle cx="116" cy="20" r="1.5" fill="#ff9a2e"/><circle cx="116" cy="28" r="1.5" fill="#ff9a2e"/><rect x="50" y="7" width="12" height="26" rx="3" fill="#e08a2e" stroke="#6a3c0e" stroke-width="1.2"/><rect x="14" y="11" width="38" height="21" rx="5" fill="#363e45" stroke="#12161a" stroke-width="1.3"/><circle cx="33" cy="21.5" r="6" fill="#e08a2e" stroke="#6a3c0e"/><path d="M33 16v11M27.5 21.5h11" stroke="#6a3c0e" stroke-width="1.2"/><path d="M26 32l6 12h9l-3-12z" fill="#20262b" stroke="#0b0e10"/><path d="M20 10q10-8 26-6" fill="none" stroke="#9aa5ae" stroke-width="2.5" stroke-linecap="round"/><path d="M62 12h50M62 20h50" stroke="#fff" stroke-width="1" opacity=".5"/></svg>',
4:'<svg viewBox="0 0 120 48"><defs><radialGradient id="siE" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#e9a5ff"/><stop offset="1" stop-color="#8a2be2" stop-opacity="0"/></radialGradient><linearGradient id="siE2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a2a8a"/><stop offset="1" stop-color="#2a1236"/></linearGradient></defs><ellipse cx="60" cy="45" rx="46" ry="2.5" fill="#000" opacity=".35"/><rect x="16" y="15" width="58" height="15" rx="5" fill="url(#siE2)" stroke="#12081a" stroke-width="1.3"/><rect x="23" y="19" width="36" height="3.5" rx="1.5" fill="#d36bff"/><circle cx="66" cy="22.5" r="3" fill="#f0c4ff"/><path d="M30 30h15l-3 14H32z" fill="#2a1236" stroke="#12081a"/><circle cx="92" cy="23" r="20" fill="url(#siE)"/><circle cx="92" cy="23" r="8" fill="#d36bff" stroke="#fff" stroke-width="1"/><path d="M82 23a10 10 0 1 1 10 10" fill="none" stroke="#fff" stroke-width="1.6"/><path d="M104 14l8-4M106 24h10M104 33l8 4" stroke="#e9a5ff" stroke-width="1.6" stroke-linecap="round"/><path d="M74 22h8" stroke="#d36bff" stroke-width="3"/></svg>',
5:'<svg viewBox="0 0 120 48"><defs><linearGradient id="siF" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff0a0"/><stop offset=".6" stop-color="#e8b53a"/><stop offset="1" stop-color="#a8721a"/></linearGradient></defs><path d="M52 3Q92 24 52 45" fill="none" stroke="#5dff7a" stroke-width="9" opacity=".22" stroke-linecap="round"/><path d="M52 3Q92 24 52 45" fill="none" stroke="url(#siF)" stroke-width="5" stroke-linecap="round"/><path d="M52 3L52 45" stroke="#f3ecd2" stroke-width="1.2"/><path d="M12 24h82" stroke="#e6d49a" stroke-width="2.4"/><path d="M94 24l-12-5v10z" fill="#f2fbff" stroke="#9db"/><path d="M12 24l-8-7M12 24l-8 7M20 24l-8-7M20 24l-8 7" stroke="#5dff7a" stroke-width="1.8"/><path d="M60 38q10-10 22-7-5 10-22 7z" fill="#5dff7a" stroke="#1e8a3a"/><circle cx="52" cy="3" r="2.5" fill="#5dff7a"/><circle cx="52" cy="45" r="2.5" fill="#5dff7a"/></svg>',
6:'<svg viewBox="0 0 120 48"><defs><linearGradient id="siG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a5560"/><stop offset="1" stop-color="#1d242b"/></linearGradient></defs><ellipse cx="60" cy="45" rx="54" ry="2.5" fill="#000" opacity=".35"/><rect x="74" y="22" width="40" height="3.5" rx="1.5" fill="#b8c2ca" stroke="#20272d"/><rect x="110" y="19" width="8" height="9" rx="1.5" fill="#2a3238"/><path d="M118 20l2-3M118 27l2 3" stroke="#ff4a4a" stroke-width="1.4"/><rect x="18" y="20" width="62" height="9" rx="3" fill="url(#siG)" stroke="#0e1215" stroke-width="1.2"/><rect x="40" y="9" width="30" height="8" rx="3" fill="#20272d" stroke="#0b0e10"/><circle cx="46" cy="13" r="3.2" fill="#79e0ff"/><rect x="52" y="11" width="15" height="4" fill="#556068"/><path d="M30 29l-7 13h7l7-13z" fill="#3a444c" stroke="#12161a"/><path d="M58 29l5 14" stroke="#9aa5ae" stroke-width="2.4" stroke-linecap="round"/><path d="M4 20l14-1v11L7 34c-3 1-5-1-4-4z" fill="#5a4332" stroke="#1c1511"/><path d="M24 22h50" stroke="#79e0ff" stroke-width="1.2" opacity=".7"/><path d="M118 24h2" stroke="#ff3a3a" stroke-width="3"/></svg>',
7:'<svg viewBox="0 0 120 48"><defs><linearGradient id="siH" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#8a1018"/><stop offset=".6" stop-color="#ff4a4a"/><stop offset="1" stop-color="#fff0f0"/></linearGradient></defs><path d="M8 42L106 8" stroke="#ff2a2a" stroke-width="12" opacity=".28" stroke-linecap="round"/><path d="M12 40L104 9" stroke="#15090c" stroke-width="6" stroke-linecap="round"/><path d="M16 38L102 10" stroke="url(#siH)" stroke-width="3" stroke-linecap="round"/><path d="M22 36L100 10" stroke="#fff" stroke-width=".9" opacity=".8"/><rect x="14" y="31" width="8" height="12" rx="2" transform="rotate(-18 18 37)" fill="#c9a24a" stroke="#6a4a10"/><path d="M5 45l10-9" stroke="#2a1a1a" stroke-width="5.5" stroke-linecap="round"/><path d="M5 45l10-9" stroke="#5a1a1a" stroke-width="1.4" stroke-dasharray="3 3"/><path d="M80 4q26 4 32 26-14-16-32-26z" fill="#0a0508" stroke="#ff3a3a" stroke-width="1.6"/><path d="M88 10q16 4 20 16-10-10-20-16z" fill="#ff3a3a" opacity=".8"/></svg>',
8:'<svg viewBox="0 0 120 48"><defs><linearGradient id="siI" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f7f90"/><stop offset="1" stop-color="#27303a"/></linearGradient><radialGradient id="siI2" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#e8ffff"/><stop offset="1" stop-color="#4adfff" stop-opacity="0"/></radialGradient></defs><ellipse cx="60" cy="43" rx="40" ry="5" fill="#141b22"/><path d="M44 42l4-26h24l4 26z" fill="url(#siI)" stroke="#0e1319" stroke-width="1.3"/><rect x="42" y="14" width="36" height="5" rx="1.5" fill="#3a4654" stroke="#0e1319"/><path d="M48 24h24M47 31h26" stroke="#4adfff" stroke-width="1.6" opacity=".8"/><circle cx="60" cy="8" r="16" fill="url(#siI2)"/><path d="M60 0l8 9-8 9-8-9z" fill="#4adfff" stroke="#e8ffff" stroke-width="1"/><path d="M60 5l3 4-3 4-3-4z" fill="#fff"/><path d="M26 42v-10l6 3 6-3v10M82 42v-10l6 3 6-3v10" fill="#27303a" stroke="#0e1319"/><path d="M32 30v-5M88 30v-5" stroke="#b02a2a" stroke-width="2"/></svg>',
9:'<svg viewBox="0 0 120 48"><defs><linearGradient id="siJ" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6a6a"/><stop offset="1" stop-color="#a81818"/></linearGradient></defs><ellipse cx="60" cy="43" rx="30" ry="3" fill="#000" opacity=".35"/><rect x="34" y="8" width="52" height="33" rx="7" fill="url(#siJ)" stroke="#4a0808" stroke-width="1.5"/><rect x="50" y="4" width="20" height="8" rx="3" fill="#d8dde2" stroke="#4a0808"/><rect x="52" y="14" width="16" height="22" rx="3" fill="#fff"/><rect x="44" y="21" width="32" height="8" rx="3" fill="#fff"/><rect x="55" y="17" width="10" height="16" rx="2" fill="#e02a2a"/><rect x="47" y="23" width="26" height="4" rx="2" fill="#e02a2a"/><path d="M38 12h14" stroke="#fff" stroke-width="2" opacity=".5" stroke-linecap="round"/><path d="M92 12l3 6 6 1-5 4 1 6-5-3-5 3 1-6-5-4 6-1z" fill="#7affc8" opacity=".85" transform="translate(4 -2) scale(.7)"/></svg>',
10:'<svg viewBox="0 0 120 48"><defs><linearGradient id="siK" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#3a8a5a"/><stop offset="1" stop-color="#b8ffd8"/></linearGradient></defs><path d="M60 3l22 24H68v16H52V27H38z" fill="url(#siK)" stroke="#0e3a22" stroke-width="1.5"/><path d="M60 9l12 14h-8" fill="none" stroke="#fff" stroke-width="1.5" opacity=".7"/><path d="M14 40h20M86 40h20M18 33h12M90 33h12M22 26h4M94 26h4" stroke="#7affc8" stroke-width="2.5" stroke-linecap="round" opacity=".75"/><circle cx="60" cy="24" r="22" fill="#7affc8" opacity=".12"/></svg>',
11:'<svg viewBox="0 0 120 48"><defs><linearGradient id="siL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7affc8" stop-opacity="0"/><stop offset="1" stop-color="#7affc8"/></linearGradient></defs><path d="M2 12h54M10 20h50M0 28h58M8 36h52" stroke="url(#siL)" stroke-width="3" stroke-linecap="round"/><path d="M52 8l28 8 24 0-6 8 6 8-24 0-28 8 6-16z" fill="#2a3a44" stroke="#7affc8" stroke-width="1.8" stroke-linejoin="round"/><path d="M66 24h38" stroke="#fff" stroke-width="2" opacity=".8"/><path d="M98 14l16 10-16 10z" fill="#7affc8" stroke="#e8fff6"/><circle cx="62" cy="24" r="4" fill="#7affc8"/></svg>',
12:'<svg viewBox="0 0 120 48"><defs><linearGradient id="siM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff5a5a"/><stop offset="1" stop-color="#7a0a12"/></linearGradient></defs><path d="M60 3C44 17 36 27 36 33a24 24 0 0 0 48 0c0-6-8-16-24-30z" fill="url(#siM)" stroke="#3a0408" stroke-width="1.5"/><path d="M50 30c0 9 6 13 13 13" stroke="#ffb0b0" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M60 12c-7 9-10 14-10 18" stroke="#ff9a9a" stroke-width="2" fill="none" opacity=".6" stroke-linecap="round"/><path d="M12 42L40 12M108 42L80 12" stroke="#e6edf2" stroke-width="4" stroke-linecap="round"/><path d="M12 42L40 12M108 42L80 12" stroke="#ff3a3a" stroke-width="1.2" stroke-linecap="round"/><circle cx="60" cy="30" r="2" fill="#fff" opacity=".7"/></svg>',
13:'<svg viewBox="0 0 120 48"><defs><linearGradient id="siN" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#d89018"/><stop offset=".55" stop-color="#ffd24a"/><stop offset="1" stop-color="#fffbe0"/></linearGradient><radialGradient id="siN2" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6c0"/><stop offset="1" stop-color="#ffd24a" stop-opacity="0"/></radialGradient></defs><circle cx="60" cy="24" r="24" fill="url(#siN2)" opacity=".55"/><path d="M8 42L106 8" stroke="#ffd24a" stroke-width="13" opacity=".3" stroke-linecap="round"/><path d="M12 40L104 9" stroke="#8a5a0c" stroke-width="6.4" stroke-linecap="round"/><path d="M16 38L102 10" stroke="url(#siN)" stroke-width="4" stroke-linecap="round"/><path d="M22 36L100 10" stroke="#fff" stroke-width="1" opacity=".9"/><path d="M13 33l9 3-3 9-9-3z" fill="#ffe680" stroke="#9a6410" stroke-width="1.2"/><path d="M5 45l10-9" stroke="#5a3b0c" stroke-width="5.5" stroke-linecap="round"/><path d="M82 4q26 4 32 26-14-16-32-26z" fill="#ffd24a" stroke="#fff8c8" stroke-width="1.4"/><path d="M30 8l2 5 5 2-5 2-2 5-2-5-5-2 5-2zM96 36l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z" fill="#fff8c8"/></svg>',
15:'<svg viewBox="0 0 120 48"><defs><radialGradient id="siO" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6d0"/><stop offset="1" stop-color="#e8b84a" stop-opacity="0"/></radialGradient><linearGradient id="siO2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0aa84"/><stop offset="1" stop-color="#a8774f"/></linearGradient></defs><circle cx="74" cy="24" r="22" fill="url(#siO)" opacity=".7"/><path d="M2 14h34M6 22h30M0 30h34" stroke="#cfe6ff" stroke-width="2.4" stroke-linecap="round" opacity=".7"/><path d="M36 14l26 2 10-2 6 4v16l-6 4-10-2-26 2z" fill="#26352f" stroke="#0c1210" stroke-width="1.3"/><rect x="62" y="12" width="26" height="24" rx="8" fill="url(#siO2)" stroke="#5a3a22" stroke-width="1.4"/><path d="M68 17v14M74 16v16M80 17v14" stroke="#5a3a22" stroke-width="1.2" stroke-linecap="round"/><path d="M64 24h-6" stroke="#5a3a22" stroke-width="1.2"/><rect x="36" y="22" width="30" height="4" fill="#a52d32"/><path d="M94 10l8-6M96 24h14M94 38l8 6" stroke="#fff6d0" stroke-width="2.4" stroke-linecap="round"/></svg>'};
function shopStyleCards(gr,pm){Array.prototype.slice.call(gr.children).forEach(function(cd){var i=+cd.dataset.i,pc=(i===10&&!pm[i])?600:pm[i],t=0,k,tg=cd.querySelector('.tg'),ic=cd.querySelector('.ic'),ds=document.createElement('span');for(k=0;k<SHTIER.length;k++){if(pc>=SHTIER[k].m)t=k}cd.style.setProperty('--rc',SHTIER[t].c);cd.classList.add('tr'+t);if(tg)tg.textContent=SHTIER[t].n;if(ic&&SHI2[i])ic.innerHTML=SHI2[i];ds.className='ds';ds.innerHTML=(SHCAT[i]?'<b>'+SHCAT[i]+'</b> · ':'')+(SHD[i]||'');var st=cd.querySelector('.st');if(st&&st.nextSibling)cd.insertBefore(ds,st.nextSibling);else cd.appendChild(ds)})}
function updateShopCoins(){
var c=Math.floor(coins),sc=$('shc');if(sc)sc.textContent=c+' coins';
var costs=[0,120,300,700,1200,2400,2300,2600,3200,40,tower&&tl<3?[0,600,1200][tl]:0,1500,1500,5000,0,1400];
var owned=[own[0],own[1],own[2],own[3],own[4],own[5],own[6],katUp,!!tower,false,!tower||tl>=3,hasDash,blood,goldKat,false,taiOwned];
shopEl.querySelectorAll('[data-i]').forEach(function(b){
var i=+b.dataset.i,locked=(i===13&&!katUp),canBuy=!locked&&(owned[i]||c>=costs[i]);
b.classList.toggle('no',!canBuy);
var pr=b.querySelector('.pr');if(pr&&!owned[i]&&!locked)pr.classList.toggle('bad',c<costs[i]);
});
}
function renderShop(){
var c=Math.floor(coins),h='<div class="sh"><span>Shop</span><span>Weapon: '+(taiActive?'Tai Jutsu':kat?'Katana':WP[wcur].n)+'</span><b id="shc">'+c+' coins</b></div><div class="gr">';
WP.forEach(function(w,i){
var st=w.snp?'DMG '+w.dmg+' · ignores defense · CD '+w.cd+'s':w.hyp?'Hypno beam · 14s · CD '+w.cd+'s':w.bow?'DPS '+Math.round(w.dmg/w.cd)+' · Leaf laser /15':'DPS '+Math.round(w.dmg*w.pel/w.cd)+(w.pel>1?' · x'+w.pel+' shots':'')+' · '+(1/w.cd).toFixed(1)+'/s';
var tag=i===6?'Mythic':i===5?'Legendary':i===4?'Epic':i===3?'Rare':i===0?'Starter':'Rare',eq=own[i]&&wcur===i&&!kat;
h+='<button class="cd'+(eq?' eq':'')+(!own[i]&&c<w.c?' no':'')+'" data-i="'+i+'" style="--rc:'+SHC[i===6?9:i]+'"><span class="tg">'+tag+'</span><div class="ic">'+SHI[i===6?9:i]+'</div><span class="nm">'+(i+1)+'. '+w.n+'</span><span class="st">'+st+'</span><span class="pr '+(own[i]?'ok':c<w.c?'bad':'')+'">'+(own[i]?(eq?'Equipped':'Equip'):w.c+' coins')+'</span></button>';
});
h+='<button class="cd'+(katUp?' eq':(c<2600?' no':''))+'" data-i="7" style="--rc:'+SHC[7]+'"><span class="tg">Mythic</span><div class="ic">'+SHI[7]+'</div><span class="nm">Upgraded Katana</span><span class="st">Bigger AOE · Ichigo slash / 5</span><span class="pr '+(katUp?'ok':c<2600?'bad':'')+'">'+(katUp?'Owned':'2600 coins')+'</span></button>';
h+='<button class="cd'+(goldKat?' eq':((!katUp||c<5000)?' no':''))+'" data-i="13" style="--rc:#ffd24a"><span class="tg">Mythical</span><div class="ic">'+SHI[13]+'</div><span class="nm">Mythical Golden Sword</span><span class="st">'+(!katUp?'Buy Upgraded Katana first':'Gold wave · Golden Final Slash / 5 · 500/s burn')+'</span><span class="pr '+(goldKat?'ok':(!katUp||c<5000?'bad':''))+'">'+(goldKat?'Owned':(!katUp?'Locked':'5000 coins'))+'</span></button>';
h+='<button class="cd'+(tower?' eq':(c<3200?' no':''))+'" data-i="8" style="--rc:'+SHC[8]+'"><span class="tg">Structure</span><div class="ic">'+SHI[8]+'</div><span class="nm">Summoning Tower</span><span class="st">Unit / 5s · 2x spd 1.5s · shield 3s</span><span class="pr '+(tower?'ok':c<3200?'bad':'')+'">'+(tower?'Built':'3200 coins')+'</span></button>';
h+='<button class="cd'+(hasDash?' eq':(c<1500?' no':''))+'" data-i="11" style="--rc:'+SHC[10]+'"><span class="tg">Skill</span><div class="ic">'+SHI[10]+'</div><span class="nm">Dash (E)</span><span class="st">Leap forward · no cooldown</span><span class="pr '+(hasDash?'ok':c<1500?'bad':'')+'">'+(hasDash?'Owned':'1500 coins')+'</span></button>';
h+='<button class="cd'+(blood?' eq':(c<1500?' no':''))+'" data-i="12" style="--rc:'+SHC[11]+'"><span class="tg">Skill</span><div class="ic">'+SHI[11]+'</div><span class="nm">Bloodlust</span><span class="st">Attack speed 300% · Katana + Tai Jutsu</span><span class="pr '+(blood?'ok':c<1500?'bad':'')+'">'+(blood?'Owned':'1500 coins')+'</span></button>';
var tcost=tower&&tl<3?[0,600,1200][tl]:0;
h+='<button class="cd'+((!tower||tl>=3||c<tcost)?' no':'')+'" data-i="10" style="--rc:#8fe0ff"><span class="tg">Lv '+(tower?tl:'-')+'/3</span><div class="ic">'+SHI[12]+'</div><span class="nm">Tower Upgrade</span><span class="st">'+(!tower?'Build the tower first':tl===1?'Lv2: Buffed Knights (slow, high defense)':tl===2?'Lv3: Hero (high HP and damage)':'Max level')+'</span><span class="pr '+(!tower||tl>=3?'ok':c<tcost?'bad':'')+'">'+(!tower?'Locked':tl>=3?'Maxed':tcost+' coins')+'</span></button>';
h+='<button class="cd'+(c<40?' no':'')+'" data-i="9" style="--rc:'+SHC[6]+'"><span class="tg">Heal</span><div class="ic">'+SHI[6]+'</div><span class="nm">Medkit</span><span class="st">+500 HP</span><span class="pr '+(c<40?'bad':'')+'">40 coins</span></button>';
h+='<button class="cd'+(taiOwned?' eq':(c<1400?' no':''))+'" data-i="15" style="--rc:#e8b84a"><span class="tg">Martial</span><div class="ic">🥋</div><span class="nm">Tai Jutsu</span><span class="st">5x Golden Sword damage · ground stun / 5 hits</span><span class="pr '+(taiOwned?'ok':c<1400?'bad':'')+'">'+(taiOwned?'Owned':'1400 coins')+'</span></button></div>';
shopEl.innerHTML=h;
 var shopGrid=shopEl.querySelector('.gr'),shopCards=Array.prototype.slice.call(shopGrid.children),shopPriceMap=[0,120,300,700,1200,2400,2300,2600,3200,40,tower&&tl<3?[0,600,1200][tl]:0,1500,1500,5000,0,1400];shopCards.sort(function(a,b){return shopPriceMap[+a.dataset.i]-shopPriceMap[+b.dataset.i]});shopCards.forEach(function(card){shopGrid.appendChild(card)});shopStyleCards(shopGrid,shopPriceMap);
}
shopEl.addEventListener('pointerdown',function(e){e.stopPropagation()});
shopEl.addEventListener('click',function(e){var bt=e.target.closest&&e.target.closest('[data-i]'),i=bt&&bt.dataset.i;if(i===undefined)return;i=+i;
if(i===7){if(katUp)say('Already owned.');else if(coins>=2600){coins-=2600;katUp=true;slN=0;say('Upgraded Katana! Every 5th slash unleashes Getsuga Tenshou!')}else say('Not enough coins.')}
else if(i===13){if(goldKat)say('Already owned.');else if(!katUp)say('Buy the Upgraded Red Katana first!');else if(coins>=5000){coins-=5000;goldKat=true;slN=0;goldSlashCd=0;kat=true;say('Mythical Golden Sword! Gold flying slashes + Golden Final Slash every 5 slashes!')}else say('Not enough coins.')}
else if(i===14){if(coins>=5000){coins-=5000;goldenAppleT=30;goldenShield=3000;goldenShieldT=30;fx.push({x:p.x,y:p.y,t:.7,c:'255,215,70'})}else say('Not enough coins.')}
else if(i===15){if(taiOwned)say('Already owned.');else if(coins>=1400){coins-=1400;taiOwned=true;taiActive=false;taiHits=0}else say('Not enough coins.')}
else if(i===8){if(tower)say('The tower is already built.');else if(coins>=3200){coins-=3200;buildTower()}else say('Not enough coins.')}
else if(i===11){if(hasDash)say('Already owned.');else if(coins>=1500){coins-=1500;hasDash=true;say('Dash unlocked! Press E to leap forward.')}else say('Not enough coins.')}
else if(i===12){if(blood)say('Already owned.');else if(coins>=1500){coins-=1500;blood=true;say('Bloodlust! Katana and Tai Jutsu attack speed are now 300%.')}else say('Not enough coins.')}
else if(i===10){var tc=tower&&tl<3?[0,600,1200][tl]:0;if(!tower)say('Build the Summoning Tower first.');else if(tl>=3)say('Tower is at max level.');else if(coins>=tc){coins-=tc;tl++;summonSfx(tl);fx.push({x:tower.x,y:tower.y,t:.6,c:tl===3?'255,200,80':'170,210,255'});say(tl===2?'Tower Lv2: Buffed Knights will now be summoned.':'Tower Lv3: the Hero will now be summoned!')}else say('Not enough coins.')}
else if(i===9){if(coins>=40){coins-=40;hpv=Math.min(1000,hpv+500)}else say('Not enough coins.')}
else if(own[i])wcur=i;else if(coins>=WP[i].c){coins-=WP[i].c;own[i]=true;wcur=i;say(WP[i].n+' purchased!')}else say('Not enough coins.');
saveGame();renderShop()});
fireBtn.addEventListener('pointerdown',function(e){e.stopPropagation();firing=true;fire()});
$('mapb').addEventListener('pointerdown',function(e){e.stopPropagation();mapBig=!mapBig});
function clearInputs(){for(var k in keys)keys[k]=false;mouse.down=false;firing=false}
function keyId(e){return e.key&&e.key.length===1?e.key.toLowerCase():e.key}
addEventListener('blur',clearInputs);
document.addEventListener('visibilitychange',function(){if(document.hidden)clearInputs()});
addEventListener('keydown',function(e){if(e.key==='Escape'){clearInputs();togglePause();return}if(e.key==='m'||e.key==='M'){mapBig=!mapBig;return}if(phase===2&&(e.key==='x'||e.key==='X'||e.key==='c'||e.key==='C')){if(inBed||sleepT>0||wife.inBed){cancelBed();return}}if(phase===2&&(e.key==='r'||e.key==='R'))rebuild();if(phase===2&&(e.key==='e'||e.key==='E'))dash();if(phase===2&&(e.key==='q'||e.key==='Q')){if(!kat&&!taiActive)kat=true;else if(kat&&taiOwned){kat=false;taiActive=true}else{kat=false;taiActive=false}}if(phase===2&&(e.key==='l'||e.key==='L')){toggleAllies();return}if(phase===2&&(e.key==='g'||e.key==='G')){if(inBed||sleepT>0||Math.hypot(p.x-wife.x,p.y-wife.y)<76)hugWife()}if(phase===2&&(e.key==='h'||e.key==='H')){if(inBed||sleepT>0||Math.hypot(p.x-wife.x,p.y-wife.y)<76)kissWife()}if(phase===2&&(e.key==='b'||e.key==='B'||e.key==='k'||e.key==='K')){if(inBed||sleepT>0||Math.hypot(p.x-BED.x,p.y-BED.y)<78||Math.hypot(p.x-wife.x,p.y-wife.y)<76)sleepBed()}if(phase===2&&(e.key==='f'||e.key==='F')){if(inBed||sleepT>0)sleepBed();else if(Math.hypot(p.x-wife.x,p.y-wife.y)<76)talkWife();else if(Math.hypot(p.x-BED.x,p.y-BED.y)<78)sleepBed();else slash()}if(phase===2&&e.key>='1'&&e.key<='7'&&own[+e.key-1]){wcur=+e.key-1;kat=false}if(e.key===' '){firing=true;fire();e.preventDefault();return}if(e.key==='ArrowUp'||e.key==='ArrowDown'||e.key==='ArrowLeft'||e.key==='ArrowRight')e.preventDefault();keys[keyId(e)]=true;if(e.code)keys[e.code]=true});
addEventListener('keyup',function(e){if(e.key===' '){firing=false;e.preventDefault()}keys[keyId(e)]=false;if(e.code)keys[e.code]=false});
addEventListener('pointermove',function(e){mouse.x=e.clientX;mouse.y=e.clientY});
addEventListener('pointerdown',function(e){mouse.x=e.clientX;mouse.y=e.clientY;if(e.pointerType==='touch')mouse.down=true});
addEventListener('pointerup',function(e){mouse.down=false;if(e.pointerType!=='mouse')firing=false});
addEventListener('pointercancel',function(){mouse.down=false;firing=false});
var orpEl=$('orp');
orpEl.addEventListener('pointerdown',function(e){e.stopPropagation()});
orpEl.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-t]');if(!b)return;var pi=+b.dataset.p,tt=+b.dataset.t,cur=ores[pi],cost=ORE[tt].c-(cur>=0?ORE[cur].c:0);
if(coins>=cost){coins-=cost;ores[pi]=tt;say(ORE[tt].n+' ore built (+'+ORE[tt].r+'/s)');zap(4);saveGame()}else say('Not enough coins.');orKey=''});
$('cont').addEventListener('click',contGame);
$('res').addEventListener('click',resume);
$('opt').addEventListener('click',function(){$('mm').classList.add('hide');$('op').classList.remove('hide')});
$('ob').addEventListener('click',function(){$('op').classList.add('hide');$('mm').classList.remove('hide')});
$('exit').addEventListener('click',function(){$('mm').classList.add('hide');$('bye').classList.remove('hide');try{window.close()}catch(e){}});
$('bb').addEventListener('click',function(){$('bye').classList.add('hide');$('mm').classList.remove('hide')});
$('snd').addEventListener('click',function(){snd=!snd;applyVol();saveOpts();refreshMenu();if(snd){audio();zap(4)}});
$('vol').addEventListener('input',function(e){vol=(+e.target.value)/100;$('vv').textContent=e.target.value+'%';applyVol();saveOpts()});
$('vol').addEventListener('change',function(){if(snd){audio();zap(4)}});
refreshMenu();mbStart();
reset();draw();requestAnimationFrame(loop);