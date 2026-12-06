(function(){'use strict';
var RK='cs2draft.roster.v1';
function cl(r){r=parseFloat(r);return isNaN(r)?5:Math.min(10,Math.max(1,Math.round(r*10)/10))}
function ld(){try{var a=JSON.parse(localStorage.getItem(RK));return Array.isArray(a)?a.filter(function(p){return p&&typeof p.n==='string'&&p.n.trim()}).map(function(p){return{n:p.n.trim().slice(0,20),r:cl(p.r),o:ro(p.o)}}):[]}catch(e){return[]}}
function sv(a){try{localStorage.setItem(RK,JSON.stringify(a.slice(-60)))}catch(e){}}
var RL=['Entry','AWPer','Support','Lurker','IGL','Rifler'],RE={Entry:'⚡',AWPer:'🎯',Support:'🛡',Lurker:'🥷',IGL:'🧠',Rifler:'🔫'};
function ro(v){return RL.indexOf(v)>=0?v:''}
function hue(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))%360;return h}
function idx(a,n){return a.findIndex(function(x){return x.n.toLowerCase()===n.toLowerCase()})}
/* vibration */
var ob=window.beep;window.beep=function(k){ob(k);try{if(S.sound&&navigator.vibrate)navigator.vibrate({click:8,pick:[15,30,15],dice:[20,40,20,40,20],win:[40,60,40,60,120],undo:20}[k]||0)}catch(e){}};
/* balance meter */
function bal(){var c=document.querySelector('.cmpn');if(!c||!S.t1.length||!S.t2.length)return;
 var a=sum(S.t1)/S.t1.length,b=sum(S.t2)/S.t2.length,m=Math.max(a,b),p=m>0?Math.round((1-Math.abs(a-b)/m)*100):100,
 col=p>=95?'#4ade80':p>=88?'#facc15':'#f87171',tx=p>=95?'Маш тэнцвэртэй':p>=88?'Боломжийн':'Зөрүү их';
 c.parentNode.insertAdjacentHTML('beforeend','<div style="margin-top:10px"><div class="mut" style="display:flex;justify-content:space-between"><span>Тэнцвэр</span><b style="color:'+col+'">'+p+'% · '+tx+'</b></div><div class="rbar"><i style="width:'+p+'%;background:'+col+'"></i></div></div>')}
/* saved players */
function roster(){if(S.phase!=='setup')return;var a=ld(),h='<section class="card"><div class="hd"><h2 class="sec">Хадгалсан тоглогчид <small>('+a.length+')</small></h2><div class="acts"><button class="btn" onclick="XT.save()">💾 Одоогийнхыг хадгалах</button></div></div>';
 h+=a.length?'<div class="acts">'+a.map(function(p,i){return '<span class="chip" style="display:inline-flex;gap:6px;align-items:center;padding:4px 6px 4px 10px"><span onclick="XT.add('+i+')" style="cursor:pointer">'+esc(p.n)+' · '+p.r+(p.o?' '+RE[p.o]:'')+'</span><button class="ic" style="width:24px;height:24px;font-size:12px" onclick="XT.del('+i+')" aria-label="Устгах">✕</button></span>'}).join('')+'</div>':'<p class="mut">Хоосон. Тоглогчдоо бичээд «Хадгалах» дарна уу.</p>';
 h+='<p class="hint" style="margin-top:8px">Нэр дээр дарж сул байранд нэмнэ. Хадгалахад нэр давхцвал рейтингийг шинэчилнэ.</p><div class="acts" style="margin-top:8px"><button class="btn" onclick="XT.exp()">Экспорт (хуулах)</button><button class="btn" onclick="XT.imp()">Импорт</button></div><textarea id="rimp" rows="2" placeholder="Экспортолсон JSON-оо энд буулгана уу" style="margin-top:8px;width:100%;background:#0d0f13;border:1px solid var(--b);border-radius:10px;padding:10px;color:inherit;font-size:16px"></textarea></section>';
 document.getElementById('app').insertAdjacentHTML('beforeend',h)}
/* avatar + role */
function people(){
 if(S.phase==='setup'){document.querySelectorAll('.row').forEach(function(r,i){var c=r.querySelector('.caps'),p=S.players[i];if(!c||!p)return;c.insertAdjacentHTML('beforeend','<select aria-label="Role" onchange="XT.role('+i+',this.value)" style="width:auto;padding:7px 8px;font-size:12px"><option value="">Role</option>'+RL.map(function(x){return '<option value="'+x+'"'+(p.role===x?' selected':'')+'>'+RE[x]+' '+x+'</option>'}).join('')+'</select>')});return}
 document.querySelectorAll('.slot:not(.empty),.pc').forEach(function(el){var b=el.querySelector('b'),av=el.querySelector('.av');if(!b||!av)return;var p=S.players.find(function(x){return x.name===b.textContent});if(!p)return;av.style.background='hsl('+hue(p.name)+',50%,32%)';av.style.color='#fff';if(p.role)b.insertAdjacentHTML('afterend','<span class="chip">'+RE[p.role]+' '+p.role+'</span>')});
 document.querySelectorAll('.team').forEach(function(el){var n=el.classList.contains('t1')?1:el.classList.contains('t2')?2:0;if(!n)return;var c={};S['t'+n].forEach(function(id){var r=T(id).role;if(r)c[r]=(c[r]||0)+1});var k=Object.keys(c);if(!k.length)return;el.insertAdjacentHTML('beforeend','<div class="mut" style="margin-top:10px">'+k.map(function(r){return RE[r]+' '+r+' '+c[r]}).join(' · ')+'</div>')})}
/* share image */
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function cut(s,n){return s.length>n?s.slice(0,n-1)+'…':s}
function card(){var W=1200,H=700,c=document.createElement('canvas');c.width=W;c.height=H;var g=c.getContext('2d'),F='"Segoe UI",system-ui,-apple-system,Roboto,sans-serif',gr=g.createLinearGradient(0,0,W,H);
 gr.addColorStop(0,'#171a22');gr.addColorStop(1,'#0a0b0e');g.fillStyle=gr;g.fillRect(0,0,W,H);g.fillStyle='#ff7a1a';g.fillRect(0,0,14,H);g.fillStyle='#2f8cff';g.fillRect(W-14,0,14,H);
 g.fillStyle='#fff';g.textAlign='center';g.font='900 54px '+F;g.fillText('CS DRAFT PRO',W/2,80);
 [1,2].forEach(function(n){var x=n===1?60:640,t=S['t'+n];g.fillStyle=n===1?'#ff7a1a':'#2f8cff';g.textAlign='left';g.font='800 30px '+F;g.fillText('БАГ '+n,x,150);g.textAlign='right';g.fillText(f1(sum(t)),x+500,150);
  t.forEach(function(id,i){var y=210+i*58,p=T(id);g.fillStyle='#1b1e26';rr(g,x,y-34,500,46,10);g.fill();g.fillStyle='#eceef3';g.textAlign='left';g.font='700 26px '+F;g.fillText((i?'':'★ ')+cut(p.name,16),x+14,y);g.textAlign='right';g.fillStyle=rc(p.rating);g.fillText(f1(p.rating),x+486,y);if(p.role){g.fillStyle='#8a92a3';g.font='600 20px '+F;g.fillText(p.role,x+420,y)}})});
 var a=sum(S.t1)/S.t1.length,b=sum(S.t2)/S.t2.length,m=Math.max(a,b),p=m>0?Math.round((1-Math.abs(a-b)/m)*100):100;
 g.textAlign='center';g.fillStyle='#8a92a3';g.font='600 26px '+F;g.fillText('Тэнцвэр: '+p+'%  ·  Рейтингийн зөрүү: '+f1(Math.abs(sum(S.t1)-sum(S.t2))),W/2,540);
 if(S.veto&&S.veto.length>=6){var pk=S.veto.filter(function(v){return v.k==='pick'});g.fillStyle='#eceef3';g.font='700 28px '+F;g.fillText('Map 1: '+pk[0].m+'  ·  Map 2: '+pk[1].m+'  ·  Decider: '+vLeft()[0],W/2,600)}
 g.fillStyle='#4d5362';g.font='600 20px '+F;g.fillText('cs2-lan-statistics-es7g.vercel.app',W/2,665);return c}
function shareImg(){var c=card();c.toBlob(function(b){if(!b)return toast('Зураг үүсгэж чадсангүй');var f=new File([b],'cs-draft-pro.png',{type:'image/png'});
 if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:'CS Draft PRO'}).catch(function(){})}
 else{var u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download='cs-draft-pro.png';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000);toast('Зураг татагдлаа ✔')}},'image/png')}
function btns(){var el;
 if(S.phase==='done'||(S.phase==='maps'&&S.veto.length>=6)){el=document.querySelector('.final .acts');if(el)el.insertAdjacentHTML('beforeend','<button class="btn" onclick="XT.img()">🖼 Зураг</button>')}
 if(S.phase==='maps'&&S.saved&&S.saved===S.rid&&S.rated!==S.rid){var s=document.querySelector('.sers');el=s&&s.parentNode.querySelector('.acts');if(el)el.insertAdjacentHTML('beforeend','<button class="btn o" onclick="XT.rate()">⚖ Рейтинг шинэчлэх (±0.1)</button>')}}
window.XT={
 role:function(i,v){var p=S.players[i];if(!p)return;p.role=ro(v);save()},
 save:function(){var a=ld(),n=0;S.players.forEach(function(p){var t=(p.name||'').trim();if(!t)return;var i=idx(a,t),r=cl(p.rating);if(i<0)a.push({n:t.slice(0,20),r:r,o:ro(p.role)});else{a[i].r=r;a[i].o=ro(p.role)}n++});if(!n)return toast('Эхлээд тоглогчийн нэр бичнэ үү');sv(a);toast(n+' тоглогч хадгалагдлаа ✔');render()},
 add:function(i){var p=ld()[i];if(!p)return;if(S.players.some(function(x){return x.name.trim().toLowerCase()===p.n.toLowerCase()}))return toast('Энэ тоглогч бүртгэлд байна');var s=S.players.find(function(x){return !x.name.trim()});if(!s)return toast('Сул байр алга. Нэг нэрийг арилгана уу');s.name=p.n;s.rating=p.r;s.role=p.o||'';save();render();beep('click')},
 del:function(i){var a=ld();a.splice(i,1);sv(a);render()},
 exp:function(){cp(JSON.stringify(ld()))},
 imp:function(){var t=document.getElementById('rimp').value.trim();if(!t)return toast('Хайрцагт JSON буулгана уу');try{var j=JSON.parse(t);if(!Array.isArray(j))throw 0;var a=ld(),n=0;j.forEach(function(p){if(!p||typeof p.n!=='string'||!p.n.trim())return;var nm=p.n.trim().slice(0,20),i=idx(a,nm);if(i<0)a.push({n:nm,r:cl(p.r),o:ro(p.o)});else{a[i].r=cl(p.r);a[i].o=ro(p.o)}n++});if(!n)throw 0;sv(a);toast(n+' тоглогч импорт хийгдлээ ✔');render()}catch(e){toast('JSON буруу байна')}},
 img:shareImg,
 rate:function(){var r=M.find(function(x){return x.id===S.rid});if(!r)return;commit(function(){[1,2].forEach(function(n){S['t'+n].forEach(function(id){var p=T(id);p.rating=cl(p.rating+(r.win===n?0.1:-0.1))})});S.rated=S.rid;log('⚖ Рейтинг шинэчлэгдлээ: Баг '+r.win+' +0.1, нөгөө баг −0.1')});beep('win')}};
var or=window.render;window.render=function(){or();if(view==='hist')return;try{bal();roster();btns();people()}catch(e){console.error(e)}};
if('serviceWorker' in navigator&&location.protocol.indexOf('http')===0)window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})});
window.render();
})();
