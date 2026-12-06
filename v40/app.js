(function(){
'use strict';
var $=function(s){return document.querySelector(s)};
var N=window.Native||null;var TF_SRC='التفسير الميسر، إعداد مجمع الملك فهد لطباعة المصحف الشريف. النص منقول حرفياً دون تغيير من مشروع تنزيل (tanzil.net/trans/ar.muyassar).';
var DAYN=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
var PN={fajr:'الفجر',sunrise:'الشروق',dhuhr:'الظهر',asr:'العصر',maghrib:'المغرب',isha:'العشاء'};
var CITIES=[['القاهرة',30.0444,31.2357],['الجيزة',30.0131,31.2089],['الإسكندرية',31.2001,29.9187],['طنطا',30.7865,31.0004],['المحلة الكبرى',30.9706,31.1669],['المنصورة',31.0409,31.3785],['الزقازيق',30.5877,31.5021],['بورسعيد',31.2653,32.3019],['السويس',29.9668,32.5498],['الإسماعيلية',30.5965,32.2715],['دمنهور',31.0341,30.4682],['شبين الكوم',30.5972,31.0042],['بنها',30.4660,31.1848],['كفر الشيخ',31.1107,30.9388],['دمياط',31.4165,31.8133],['الفيوم',29.3084,30.8428],['بني سويف',29.0661,31.0994],['المنيا',28.1099,30.7503],['أسيوط',27.1809,31.1837],['سوهاج',26.5591,31.6957],['قنا',26.1551,32.7160],['الأقصر',25.6872,32.6396],['أسوان',24.0889,32.8998],['الغردقة',27.2579,33.8116],['شرم الشيخ',27.9158,34.3300],['مرسى مطروح',31.3543,27.2373],['العريش',31.1316,33.7984],['الخارجة',25.4513,30.5464],['مكة المكرمة',21.4225,39.8262],['المدينة المنورة',24.4672,39.6111],['الرياض',24.7136,46.6753],['جدة',21.4858,39.1925],['دبي',25.2048,55.2708],['الكويت',29.3759,47.9774],['الدوحة',25.2854,51.5310],['عمّان',31.9454,35.9284],['بيروت',33.8938,35.5018],['دمشق',33.5138,36.2765],['بغداد',33.3152,44.3661],['الخرطوم',15.5007,32.5599],['طرابلس',32.8872,13.1913],['تونس',36.8065,10.1815],['الجزائر',36.7538,3.0588],['الرباط',34.0209,-6.8416]];
var TITLES=['مبتدئ','ساعٍ','محافظ','مداوم','ذاكر','تالٍ','قانت','سابق','نور','سراج'];
var DEF={city:{n:'طنطا',lat:30.7865,lon:31.0004},method:'egypt',hanafi:0,alerts:{fajr:1,dhuhr:1,asr:1,maghrib:1,isha:1,sunrise:0},fs:26,reciter:'123',bm:null,ptr:0,khatmas:0,target:20,days:{},pts:0,tasTotal:0,tasKind:0,tasGoal:33,tasCount:0};
var S;
try{S=JSON.parse(localStorage.getItem('siraj')||'null')}catch(e){S=null}
S=Object.assign({},DEF,S||{});if(S.adhan===undefined)S.adhan=1;
function save(){try{localStorage.setItem('siraj',JSON.stringify(S))}catch(e){}}
function key(d){d=d||new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function day(){var k=key();if(!S.days[k])S.days[k]={read:0,tas:0,pr:{},ch:{},ad:{},adc:{},hd:0};
 // keep only last 60 days
 var ks=Object.keys(S.days);if(ks.length>60){ks.slice(0,ks.length-60).forEach(function(x){delete S.days[x]})}
 return S.days[k]}
var OFF=[0];(function(){var t=0;SURAHS.forEach(function(s){OFF.push(t+=s.cnt)})})();
var TOTAL=OFF[114];
function toast(m){var t=$('#toast');t.textContent=m;t.className='on';clearTimeout(toast.t);toast.t=setTimeout(function(){t.className=''},2200)}
function lvl(){var p=S.pts,L=1;while(p>=20*L*L)L++;var lo=20*(L-1)*(L-1),hi=20*L*L;return{L:L,t:TITLES[Math.min(L-1,TITLES.length-1)],lo:lo,hi:hi,f:(p-lo)/(hi-lo)}}
function addPts(n,why){S.pts+=n;save();updPts();}
function updPts(){var e=$('#pts');if(e)e.textContent=''}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function ar(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}

// ---------- prayer helpers
function loadWorld(cb){if(window.WORLD)return cb();var s=document.createElement('script');s.src='world.js';s.onload=cb;s.onerror=function(){toast('تعذّر تحميل قائمة المدن')};document.head.appendChild(s)}
function timesFor(d){var tz=tzFor(d);return Prayer.compute(d,S.city.lat,S.city.lon,tz,S.method,S.hanafi)}
function nextPrayer(){var now=new Date(),keys=['fajr','dhuhr','asr','maghrib','isha'];
 for(var off=0;off<2;off++){var d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+off),t=timesFor(d);
  for(var i=0;i<5;i++){var dt=pDate(d,t[keys[i]]);if(dt>now)return{k:keys[i],dt:dt}}}
 return null}
function scheduleAlarms(){if(!N||!N.setAlarms)return;var out=[],now=Date.now();
 for(var off=0;off<14;off++){var d=new Date();d=new Date(d.getFullYear(),d.getMonth(),d.getDate()+off);var t=timesFor(d);
  Object.keys(S.alerts).forEach(function(k){if(!S.alerts[k])return;var dt=pDate(d,t[k]).getTime();if(dt>now)out.push({t:dt,title:'سِراج',body:k=='sunrise'?'وقت الشروق':'حان الآن موعد صلاة '+PN[k]+' · '+S.city.n,ch:k==='sunrise'?'prayer':sndCh(k)});if(S.pre&&k!=='sunrise'){var pt=dt-S.pre*6e4;if(pt>now)out.push({t:pt,title:'سِراج',body:'بقي '+ar(S.pre)+' دقيقة على صلاة '+PN[k]+' · '+S.city.n,ch:'prayer'})}})}
 out=out.concat(remAlarms(now));
 out.sort(function(a,b){return a.t-b.t});out=out.slice(0,440);
 try{N.setAlarms(JSON.stringify(out))}catch(e){}
 try{if(N.salChain)N.salChain(S.sal&&S.sal.on?1:0,0,24)}catch(e){}}

// ---------- router
var stack=[],cur=null,timer=null;
function go(name,arg,noPush){if(timer){clearInterval(timer);timer=null}
 if(cur&&!noPush)stack.push(cur);cur={n:name,a:arg};render()}
function tab(name){stack=[];cur=null;go(name)}
window.onBack=function(){if(stack.length){cur=stack.pop();render();return 'true'}if(cur&&cur.n!=='home'){cur=null;go('home');return 'true'}return 'false'};
var TABS=[['quran','❖','القرآن'],['audio','♪','التلاوة'],['adhkar','✦','الأذكار'],['prayer','◐','الصلاة'],['more','☰','المزيد']];
function renderTabs(){var t='';TABS.forEach(function(x){var on=cur.n===x[0]||(x[0]==='more'&&['tasbih','hadith','about','rate','settings','prophets','prophet','names','search','hifz','ramadan','hijri','goals','hajj','hsearch','backup','notif','sharer'].indexOf(cur.n)>=0)||(x[0]==='quran'&&cur.n==='reader')||(x[0]==='adhkar'&&cur.n==='adlist');
 t+='<button data-t="'+x[0]+'" class="'+(on?'on':'')+'"><b>'+x[1]+'</b>'+x[2]+'</button>'});$('#tabs').innerHTML=t;
 Array.prototype.forEach.call($('#tabs').children,function(b){b.onclick=function(){tab(b.dataset.t)}})}
var TT={rate:'قيّم التطبيق',ramadan:'إمساكية رمضان',hifz:'الحفظ',htest:'اختبار الحفظ',seasons:'أعمال وأدعية المواسم',home:'سِراج',quran:'القرآن الكريم',audio:'التلاوة الصوتية',adhkar:'الأذكار',prayer:'مواقيت الصلاة',more:'المزيد',tasbih:'المسبحة',hadith:'الأحاديث',wird:'الورد والختمة',chal:'التحديات والنقاط',about:'المصادر والتراخيص',prophets:'الأنبياء',names:'أسماء الله الحسنى',search:'البحث في القرآن',memo:'وضع الحفظ',hijri:'التقويم الهجري',zakat:'حاسبة الزكاة',prophet:'الأنبياء',settings:'الإعدادات'};
function render(){if(timer){clearInterval(timer);timer=null}if(window.__micStop){try{window.__micStop()}catch(e){}window.__micStop=null}var v=$('#view');renderTabs();var n=cur.n;$('#title').textContent=TT[n]||'';$('#title').style.fontFamily='';$('#back').style.visibility=(stack.length||n!=='home')?'visible':'hidden';
 var f=VIEWS[n];v.scrollTop=0;f(v,cur.a);updPts();applyAwake(!!S.awake&&n==='reader')}
$('#back').onclick=function(){window.onBack()};

var RT=S.rt||{n:0,d0:Date.now(),ask:0,st:''};RT.n=(RT.n||0)+1;S.rt=RT;save();
function rateDue(){if(RT.st==='done'||RT.st==='no')return false;var days=(Date.now()-RT.d0)/864e5;
 if(!RT.ask)return RT.n>=7&&days>=3;return RT.ask===1&&RT.st==='later'&&RT.n-(RT.last||0)>=30}
var RATE_KEY='11f29083-cee9-464c-8449-53dab3729b30',rateStars=0,rateBusy=0;
function rateStarsHtml(){var h='<div style="font-size:38px;text-align:center;letter-spacing:6px;color:var(--gold,#d4af37)" id="stars">';for(var i=1;i<=5;i++)h+='<span data-s="'+i+'" style="cursor:pointer">'+(i<=rateStars?'\u2605':'\u2606')+'</span>';return h+'</div>'}

// anonymous counter (abacus): sends only a counter name such as apk-new or apk-20261203. No id, no text.
var CNT='https://abacus.jasoncameron.dev/hit/siraj-a5b07621300a/';
function cntHit(k,done){try{fetch(CNT+k,{method:'GET'}).then(function(r){if(r.ok)done()}).catch(function(){})}catch(e){}}
function cntRun(){if(S.nocnt)return;var p=N?'apk':'web',d=new Date(),ds=''+d.getFullYear()+('0'+(d.getMonth()+1)).slice(-2)+('0'+d.getDate()).slice(-2);
 if(!S.cnN)cntHit(p+'-new',function(){S.cnN=1;save()});
 if(S.cnD!==ds)cntHit(p+'-'+ds,function(){S.cnD=ds;save()})}
setTimeout(cntRun,6000);
var VIEWS={};
// ---------- home
VIEWS.home=function(v){var d=day(),np=nextPrayer(),l=lvl(),now=new Date(),hij='';
 try{hij=now.toLocaleDateString('ar-EG-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric'})}catch(e){}
 var h='<div class="card"><div class="row"><div class="sp"><div style="font-size:16px">'+DAYN[now.getDay()]+' '+ar(now.getDate())+'/'+ar(now.getMonth()+1)+'/'+ar(now.getFullYear())+'</div><div class="lvl">'+esc(hij)+'</div></div><div class="gold">'+esc(S.city.n)+'</div></div></div>';
 h+='<div class="card"><h3>الصلاة القادمة</h3><div class="row"><div class="gold" style="font-size:26px">'+(np?PN[np.k]:'')+'</div><div class="sp"></div><div style="font-size:22px;direction:ltr" id="cd"></div></div><div class="lvl" id="ct"></div></div>';
 h+='<div id="wh"></div>';
 h+=seasonCard();var hi=hadithToday();h+='<div class="card" data-go="hadith"><h3>حديث اليوم</h3><div class="lvl">الأربعون النووية، الحديث '+ar(HADITH[hi].n)+' · اضغط للقراءة</div></div>';
 if(rateDue()){h+='<div class="card" id="rcard"><h3>ما رأيك في سِراج؟</h3><div class="lvl" style="line-height:1.8">إن نفعك التطبيق فقيّمه، فرأيك يساعد على تحسينه.</div><div class="row" style="flex-wrap:wrap;gap:8px;margin-top:8px"><button class="btn sp" data-go="rate">قيّم الآن</button><button class="btn alt sm" id="rlater">لاحقاً</button><button class="btn alt sm" id="rno">لا شكراً</button></div></div>'}
 h+='<div class="row" style="flex-wrap:wrap;gap:8px"><button class="btn alt sp" data-go="tasbih"> المسبحة</button>'+(S.bm?'<button class="btn sp" id="cont">متابعة القراءة</button>':'')+'</div>';
 v.innerHTML=h;
 Array.prototype.forEach.call(v.querySelectorAll('[data-go]'),function(e){e.onclick=function(){go(e.dataset.go)}});
 if($('#rlater'))$('#rlater').onclick=function(){if(RT.ask)RT.st='no';else{RT.ask=1;RT.st='later';RT.last=RT.n}S.rt=RT;save();render()};
 if($('#rno'))$('#rno').onclick=function(){RT.st='no';S.rt=RT;save();render()};
 VIEWS.wird($('#wh'));
 if($('#cont'))$('#cont').onclick=function(){go('reader',{s:S.bm.s,a:S.bm.a})};
 function tick(){if(!np)return;var ms=np.dt-new Date();if(ms<0){render();return}var s=Math.floor(ms/1000),H=Math.floor(s/3600),M=Math.floor(s%3600/60),Sx=s%60;
  $('#cd').textContent=(H<10?'0':'')+H+':'+(M<10?'0':'')+M+':'+(Sx<10?'0':'')+Sx;$('#ct').textContent='الساعة '+Prayer.fmt(np.dt.getHours()+np.dt.getMinutes()/60)}
 tick();timer=setInterval(tick,1000)};
function hadithToday(){var n=new Date(),doy=Math.floor((n-new Date(n.getFullYear(),0,0))/864e5);return doy%HADITH.length}

// ---------- challenges
function chList(){var d=day();return[
 {id:'morning',t:'أذكار الصباح',p:10,done:!!d.ad.morning},{id:'evening',t:'أذكار المساء',p:10,done:!!d.ad.evening},
 {id:'wird',t:'إتمام الورد اليومي ('+ar(S.target)+' آية)',p:15,done:d.read>=S.target},
 {id:'tasbih',t:'١٠٠ تسبيحة',p:10,done:d.tas>=100},
 {id:'prayers',t:'تسجيل الصلوات الخمس',p:10,done:['fajr','dhuhr','asr','maghrib','isha'].every(function(k){return d.pr[k]})},
 {id:'hadith',t:'قراءة حديث اليوم',p:5,done:!!d.hd}]}
function chCheck(){var d=day(),l=chList(),all=true;l.forEach(function(c){if(c.done&&!d.ch[c.id]){d.ch[c.id]=1;addPts(c.p,c.t)}if(!c.done)all=false});
 if(all&&!d.ch.all){d.ch.all=1;addPts(20,'أكملت كل تحديات اليوم')}save()}
function streak(){var n=0,dd=new Date();for(var i=0;i<60;i++){var x=S.days[key(new Date(dd.getFullYear(),dd.getMonth(),dd.getDate()-i))];var c=x?Object.keys(x.ch).filter(function(k){return k!=='all'}).length:0;if(c>=3)n++;else if(i>0)break;else if(i===0)continue}return n}

// ---------- quran
VIEWS.quran=function(v,a){a=a||{m:'s'};var h='<div class="row" style="margin-bottom:8px"><span class="chip '+(a.m==='s'?'on':'')+'" data-m="s">السور</span><span class="chip '+(a.m==='j'?'on':'')+'" data-m="j">الأجزاء</span><span class="chip '+(a.m==='h'?'on':'')+'" data-m="h">الأحزاب</span><span class="chip '+(a.m==='p'?'on':'')+'" data-m="p">الصفحات</span><div class="sp"></div>'+(S.bm?'<button class="btn sm" id="cont">متابعة: '+SURAHS[S.bm.s-1].name+' '+ar(S.bm.a)+'</button>':'')+'</div><div class="list">';
 if(a.m==='s')SURAHS.forEach(function(s){h+='<div class="it" data-s="'+s.n+'"><div class="num">'+ar(s.n)+'</div><div class="nm" style="font-family:QF,serif;font-size:21px">'+s.name+' <span class="rv '+(s.type==='Meccan'?'mk':'md')+'">'+(s.type==='Meccan'?'مكية':'مدنية')+'</span><small>'+ar(s.cnt)+' آية</small></div></div>'});
 else if(a.m==='h')QUARTERS.forEach(function(q,i){var hz=Math.floor(i/4)+1,k=i%4;h+='<div class="it" data-s="'+q[0]+'" data-a="'+q[1]+'"><div class="num">'+ar(hz)+'</div><div class="nm">'+(k?'الربع '+ar(k+1)+' من الحزب '+ar(hz):'الحزب '+ar(hz))+'<small>يبدأ من '+SURAHS[q[0]-1].name+' آية '+ar(q[1])+'</small></div></div>'});
 else if(a.m==='p'){h+='<div class="row" style="margin-bottom:8px;gap:8px"><input type="number" id="pgn" inputmode="numeric" min="1" max="604" placeholder="رقم الصفحة (١ إلى ٦٠٤)" style="flex:1"><button class="btn sm" id="pgo">اذهب</button></div>';PAGES.forEach(function(q,i){h+='<div class="it" data-s="'+q[0]+'" data-a="'+q[1]+'"><div class="num" style="font-size:12px">'+ar(i+1)+'</div><div class="nm">صفحة '+ar(i+1)+'<small>تبدأ من '+SURAHS[q[0]-1].name+' آية '+ar(q[1])+'</small></div></div>'})}
 else JUZ.forEach(function(j){h+='<div class="it" data-s="'+j[1]+'" data-a="'+j[2]+'"><div class="num">'+ar(j[0])+'</div><div class="nm">الجزء '+ar(j[0])+'<small>يبدأ من '+SURAHS[j[1]-1].name+' آية '+ar(j[2])+'</small></div></div>'});
 v.innerHTML=h+'</div>';
 Array.prototype.forEach.call(v.querySelectorAll('[data-m]'),function(e){e.onclick=function(){cur.a={m:e.dataset.m};render()}});
 Array.prototype.forEach.call(v.querySelectorAll('.it'),function(e){e.onclick=function(){go('reader',{s:+e.dataset.s,a:+e.dataset.a||1})}});
 if($('#pgo'))$('#pgo').onclick=function(){var n=+$('#pgn').value;if(!(n>=1&&n<=604)){toast('اكتب رقما من ١ إلى ٦٠٤');return}var q=PAGES[n-1];go('reader',{s:q[0],a:q[1]})};
 if($('#cont'))$('#cont').onclick=function(){go('reader',{s:S.bm.s,a:S.bm.a})}};
function vh(s,i){return VERSES[s-1][i]}
VIEWS.reader=function(v,a){var s=SURAHS[a.s-1],vs=VERSES[a.s-1],sel=a.a||1;$('#title').textContent='سورة '+s.name;$('#title').style.fontFamily='QF,serif';
 var h='<div class="row" style="margin-bottom:6px"><button class="btn alt sm" id="fm">أ-</button><button class="btn alt sm" id="fp">أ+</button><div class="sp"></div>';
 h+=(a.s>1?'<button class="btn alt sm" id="ps">السابقة</button>':'')+(a.s<114?'<button class="btn alt sm" id="ns">التالية</button>':'')+'</div>';
 if(a.s!==1&&a.s!==9)h+='<div class="bas">'+QURAN_BAS+'</div>';
 h+='<div class="q" id="qt" style="font-size:'+S.fs+'px">';
 // chunked build to keep weak phones responsive
 var parts=[];for(var i=0;i<vs.length;i++)parts.push('<span class="v'+(S.hl&&S.hl[a.s+':'+(i+1)]?' hl':'')+'" data-a="'+(i+1)+'">'+vh(a.s,i)+' <span class="n">﴿'+ar(i+1)+'﴾</span>'+(SAJ[a.s+':'+(i+1)]?' <span class="sj">۩ موضع سجدة</span>':'')+'</span> ');
 h+=parts.join('')+'</div><div class="sbar hide" id="sb"></div>';
 v.innerHTML=h;
 $('#fm').onclick=function(){S.fs=Math.max(18,S.fs-2);save();$('#qt').style.fontSize=S.fs+'px'};$('#fp').onclick=function(){S.fs=Math.min(48,S.fs+2);save();$('#qt').style.fontSize=S.fs+'px'};
 if($('#ps'))$('#ps').onclick=function(){cur.a={s:a.s-1,a:1};render()};if($('#ns'))$('#ns').onclick=function(){cur.a={s:a.s+1,a:1};render()};
 var chosen=0;
 function pick(n){var old=v.querySelector('.v.sel');if(old)old.classList.remove('sel');var el=v.querySelector('.v[data-a="'+n+'"]');if(!el)return;el.classList.add('sel');chosen=n;
  var g=OFF[a.s-1]+n,sb=$('#sb'),vt='﴿'+vs[n-1]+'﴾\n['+s.name+': '+ar(n)+']\nنص القرآن: مشروع تنزيل (tanzil.net)';sb.classList.remove('hide');
  sb.innerHTML='<div class="sabrow">'+
   '<button class="sab" id="ba1"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" style="fill:currentColor;stroke:none"/></svg><span id="ba1l">استماع</span></button>'+
   '<button class="sab" id="ba2"><svg viewBox="0 0 24 24"><path d="M12 6.6C10.4 5.2 8.4 4.6 6 4.6v12.8c2.4 0 4.4.6 6 2 1.6-1.4 3.6-2 6-2V4.6c-2.4 0-4.4.6-6 2z"/><path d="M12 6.6v12.8"/></svg><span>شرح</span></button>'+
   '<button class="sab" id="ba3"><svg viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M15 5.5H6.5A2 2 0 0 0 4.5 7.5V16"/></svg><span>نسخ</span></button>'+
   '<button class="sab" id="ba4"><svg viewBox="0 0 24 24"><circle cx="18" cy="5.5" r="2.3"/><circle cx="6" cy="12" r="2.3"/><circle cx="18" cy="18.5" r="2.3"/><path d="M8.1 10.9 15.9 6.6M8.1 13.1l7.8 4.3"/></svg><span>مشاركة</span></button>'+
   '<button class="sab'+(S.bm&&S.bm.s===a.s&&S.bm.a===n?' on':'')+'" id="ba5"><svg viewBox="0 0 24 24"><path d="M6.5 4.5h11v16l-5.5-3.8-5.5 3.8z"/></svg><span>علامة</span></button>'+
   '<button class="sab sabm" id="bam"><svg viewBox="0 0 24 24"><circle cx="12" cy="5.5" r="1.5" style="fill:currentColor;stroke:none"/><circle cx="12" cy="12" r="1.5" style="fill:currentColor;stroke:none"/><circle cx="12" cy="18.5" r="1.5" style="fill:currentColor;stroke:none"/></svg><span>المزيد</span></button>'+
   '<span class="sablbl">الآية '+ar(n)+'</span></div>'+
   '<div class="sabmenu hide" id="bmenu">'+
   '<button class="sab" id="bm1"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><span>قرأت حتى هنا</span></button>'+
   '<button class="sab'+(S.hl&&S.hl[a.s+':'+n]?' on':'')+'" id="bm2"><svg viewBox="0 0 24 24"><path d="M4.5 20h15"/><path d="M15.2 4.4l4.4 4.4-8.6 8.6H6.6v-4.4z"/></svg><span>تظليل</span></button>'+
   '</div>';
  var bm=$('#bmenu');$('#bam').onclick=function(){bm.classList.toggle('hide')};
  $('#ba1').onclick=function(){var lb=$('#ba1l');
    if(ayahPlay&&ayahPlay.s===a.s&&ayahPlay.n===n&&!AU.paused){AU.pause();if(lb)lb.textContent='استماع';$('#ba1').classList.remove('on');return}
    playAyah(a.s,n,function(st){var l=$('#ba1l'),b=$('#ba1');if(l)l.textContent=st?'إيقاف':'استماع';if(b){if(st)b.classList.add('on');else b.classList.remove('on')}})};
  $('#ba2').onclick=function(){showTf(a.s,n,pick)};
  $('#ba3').onclick=function(){copyText(vt)};
  $('#ba4').onclick=function(){shareText(vt)};
  $('#ba5').onclick=function(){S.bm={s:a.s,a:n};save();toast('تم حفظ العلامة');$('#ba5').classList.add('on')};
  $('#bm1').onclick=function(){markRead(g);S.bm={s:a.s,a:n};save();$('#ba5').classList.add('on');bm.classList.add('hide')};
  $('#bm2').onclick=function(){S.hl=S.hl||{};var k=a.s+':'+n;if(S.hl[k]){delete S.hl[k];el.classList.remove('hl');$('#bm2').classList.remove('on')}else{S.hl[k]=1;el.classList.add('hl');$('#bm2').classList.add('on')}save();bm.classList.add('hide')}}
 v.querySelector('#qt').onclick=function(e){var t=e.target;while(t&&t!==this&&!t.dataset.a)t=t.parentNode;if(t&&t.dataset&&t.dataset.a)pick(+t.dataset.a)};
 if(sel>1){pick(sel);var el=v.querySelector('.v.sel');if(el)setTimeout(function(){v.scrollTop=el.offsetTop-80},50)}};
var SAJ={};try{SAJDA.forEach(function(x){SAJ[x[0]+':'+x[1]]=1})}catch(e){}
function copyText(t){try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){toast('تم نسخ الآية')},function(){legacyCopy(t)});return}}catch(e){}legacyCopy(t)}
function legacyCopy(t){try{var ta=document.createElement('textarea');ta.value=t;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();document.execCommand('copy');document.body.removeChild(ta);toast('تم نسخ الآية')}catch(e){toast('تعذّر النسخ')}}
function shareText(t){if(N&&N.share){N.share(t);return}if(navigator.share){navigator.share({text:t}).catch(function(){});return}
 try{var ta=document.createElement('textarea');ta.value=t;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();document.execCommand('copy');document.body.removeChild(ta);toast('تم نسخ الآية')}catch(e){toast('تعذّر النسخ')}}
var wl=null;function applyAwake(on){try{if(N&&N.keepAwake){N.keepAwake(on?1:0);return}if(navigator.wakeLock){if(on&&!wl)navigator.wakeLock.request('screen').then(function(l){wl=l;l.addEventListener('release',function(){wl=null})}).catch(function(){});else if(!on&&wl){wl.release();wl=null}}}catch(e){}}

// ---- image card for sharing a hadith / dhikr (text is drawn exactly as stored, split only at word boundaries)
function makeCards(text,src,cb){
 var W=1080,PAD=72,MAXH=1920,FS=40,LH=84,SFS=34,SLH=58;
 var go=function(){
  var cv=document.createElement('canvas');cv.width=W;cv.height=200;cv.style.display='none';document.body.appendChild(cv);var x=cv.getContext('2d');
  function setF(f){x.font=f;try{x.direction='rtl'}catch(e){}x.textAlign='right'}
  function wrap(t,f,mw){setF(f);var ws=t.split(/\s+/).filter(Boolean),ls=[],l='';ws.forEach(function(w){var n=l?l+' '+w:w;if(l&&x.measureText(n).width>mw){ls.push(l);l=w}else l=n});if(l)ls.push(l);return ls}
  var QFf=FS+'px QF, serif',UIf='34px QF, serif',mw=W-2*PAD-60;
  var lines=wrap(text,QFf,mw),sl=[];
  var headH=210,footH=130,srcH=0,per=Math.max(4,Math.floor((MAXH-headH-footH-srcH-60)/LH)),pages=[];
  var np=Math.ceil(lines.length/per);per=Math.ceil(lines.length/np);for(var i=0;i<lines.length;i+=per)pages.push(lines.slice(i,i+per));
  var out=[];
  pages.forEach(function(pl,pi){
   var H=headH+pl.length*LH+60+srcH+footH;cv.height=H;x=cv.getContext('2d');
   x.fillStyle='#070b08';x.fillRect(0,0,W,H);
   x.fillStyle='#101a13';rr(x,30,30,W-60,H-60,36);x.fill();x.strokeStyle='#1f9d55';x.lineWidth=3;rr(x,30,30,W-60,H-60,36);x.stroke();
   setF('700 64px UI, sans-serif');x.fillStyle='#d9b44a';x.fillText('سِراج',W-PAD,140);
   if(pages.length>1){setF('500 28px UI, sans-serif');x.fillStyle='#8aa093';x.textAlign='left';x.fillText(ar(pi+1)+' / '+ar(pages.length),PAD,132);x.textAlign='right'}
   x.fillStyle='#1f9d55';x.fillRect(PAD,168,W-2*PAD,3);
   setF(QFf);x.fillStyle='#e8efe9';var y=headH+30;pl.forEach(function(l){y+=LH;x.fillText(l,W-PAD-30,y-18)});
   y+=0;setF(UIf);x.fillStyle='#2fbf71';sl.forEach(function(l){y+=SLH;x.fillText(l,W-PAD-30,y-10)});
   x.fillStyle='#1f9d55';x.fillRect(PAD,H-footH-6,W-2*PAD,2);
   setF('500 28px UI, sans-serif');x.fillStyle='#8aa093';x.fillText('تطبيق سِراج للقرآن والأذكار، مجاني ويعمل بدون إنترنت',W-PAD,H-footH+42);
   x.textAlign='left';x.direction='ltr';x.font='500 28px UI, sans-serif';x.fillStyle='#2fbf71';x.fillText('siraj-ali-app.surge.sh',PAD,H-footH+88);
   out.push(cv.toDataURL('image/png').split(',')[1]);
  });
  document.body.removeChild(cv);cb(out)};
 function rr(c,a,b,w,h,r){c.beginPath();c.moveTo(a+r,b);c.arcTo(a+w,b,a+w,b+h,r);c.arcTo(a+w,b+h,a,b+h,r);c.arcTo(a,b+h,a,b,r);c.arcTo(a,b,a+w,b,r);c.closePath()}
 var fl=document.fonts&&document.fonts.load?Promise.all([document.fonts.load('40px QF'),document.fonts.load('500 30px UI'),document.fonts.load('700 30px UI')]):Promise.resolve();
 fl.then(go,go)}
function shareCard(text,src){toast('جارٍ تجهيز البطاقة');
 makeCards(text,src,function(imgs){
  if(N&&N.shareImg){try{N.shareImg(imgs.join('|'));return}catch(e){}}
  var fs=imgs.map(function(b,i){var bin=atob(b),u=new Uint8Array(bin.length);for(var k=0;k<bin.length;k++)u[k]=bin.charCodeAt(k);return new File([u],'siraj-'+(i+1)+'.png',{type:'image/png'})});
  if(navigator.canShare&&navigator.canShare({files:fs})){navigator.share({files:fs}).catch(function(){});return}
  imgs.forEach(function(b,i){var a=document.createElement('a');a.href='data:image/png;base64,'+b;a.download='siraj-'+(i+1)+'.png';document.body.appendChild(a);a.click();document.body.removeChild(a)});toast('تم تنزيل البطاقة')})}
function loadTf(s,cb){if(window.TF&&TF[s])return cb();var sc=document.createElement('script');sc.src='tf/'+s+'.js';sc.onload=cb;sc.onerror=function(){toast('تعذّر تحميل التفسير')};document.head.appendChild(sc)}
function showTf(s,n,pick){loadTf(s,function(){var T=TF[s],t=$('#tf');if(!t){t=document.createElement('div');t.id='tf';document.getElementById('app').appendChild(t)}
 $('#view').style.paddingBottom='60%';t.className='';t.innerHTML='<div class="th"><button class="btn alt sm" id="tfn">التالية</button><button class="btn alt sm" id="tfp">السابقة</button><b>تفسير الآية '+ar(n)+' · سورة '+SURAHS[s-1].name+'</b><button class="ic" id="tfx">✕</button></div><div class="tb" id="tfb">'+esc(T[n-1])+'</div><div class="ts">'+TF_SRC+'</div>';
 var se=document.querySelector('.v.sel');if(se)$('#view').scrollTop=Math.max(0,se.offsetTop-30);
 $('#tfx').onclick=function(){t.className='hide';$('#view').style.paddingBottom=''};
 $('#tfn').onclick=function(){if(n<T.length){pick(n+1);showTf(s,n+1,pick)}};$('#tfp').onclick=function(){if(n>1){pick(n-1);showTf(s,n-1,pick)}}})}
window.hideTf=function(){var t=$('#tf');if(t&&t.className!=='hide'){t.className='hide';$('#view').style.paddingBottom='';return true}return false};
function markRead(g){var d=day();if(g+1<=S.ptr){toast('هذا الموضع ضمن ما قرأته في الختمة');return}
 var nw=g+1-S.ptr,prev=d.read;S.ptr=g+1;d.read+=nw;var p=Math.floor(d.read/5)-Math.floor(prev/5);
 if(S.ptr>=TOTAL){S.khatmas++;S.ptr=0;S.pts+=100;toast('ما شاء الله، أتممت ختمة كاملة!')}
 else toast('سُجّلت '+ar(nw)+' آية في ختمتك');
 if(p>0)S.pts+=p;save();chCheck();updPts()}
VIEWS.wird=function(v){var d=day(),h='<div class="card"><h3>وردك اليوم</h3><div class="big-n">'+ar(d.read)+' / '+ar(S.target)+'</div><div class="bar"><i style="width:'+Math.min(100,d.read/S.target*100)+'%"></i></div></div>';
 var pc=S.ptr/TOTAL*100,left=TOTAL-S.ptr,days=Math.ceil(left/Math.max(1,S.target));
 var g=0;for(var i=0;i<114;i++){if(OFF[i+1]>S.ptr){g=i;break}}var ps=SURAHS[g];
 h+='<div class="card"><h3>الختمة الحالية</h3><div class="bar"><i style="width:'+pc+'%"></i></div><div class="lvl" style="margin-top:6px">'+pc.toFixed(1)+'٪ · وصلت إلى سورة '+ps.name+' آية '+ar(S.ptr-OFF[g])+' · المتبقي '+ar(left)+' آية، نحو '+ar(days)+' يوم بوردك الحالي · ختمات مكتملة: '+ar(S.khatmas)+'</div><button class="btn" style="margin-top:8px" id="cn">متابعة من آخر موضع</button></div>';
 h+='<div class="card"><h3>حدد وردك اليومي</h3><div class="lvl">عدد الآيات في اليوم:</div><div>';
 [10,20,50,100].forEach(function(n){h+='<span class="chip '+(S.target===n?'on':'')+'" data-t="'+n+'">'+ar(n)+'</span>'});
 h+='</div><div class="lvl" style="margin-top:8px">أو اختم القرآن خلال:</div><div>';
 [[7,'أسبوع'],[15,'١٥ يوماً'],[30,'شهر'],[60,'شهرين'],[90,'٣ أشهر']].forEach(function(x){h+='<span class="chip" data-k="'+x[0]+'">'+x[1]+'</span>'});
 h+='</div></div><button class="btn alt" id="rs">بدء ختمة جديدة من أول القرآن</button>';
 v.innerHTML=h;
 $('#cn').onclick=function(){var s=1,a=1;for(var i=0;i<114;i++){if(OFF[i+1]>S.ptr){s=i+1;a=S.ptr-OFF[i]+1;break}}go('reader',{s:s,a:Math.min(a,SURAHS[s-1].cnt)})};
 Array.prototype.forEach.call(v.querySelectorAll('[data-t]'),function(e){e.onclick=function(){S.target=+e.dataset.t;save();render()}});
 Array.prototype.forEach.call(v.querySelectorAll('[data-k]'),function(e){e.onclick=function(){S.target=Math.ceil(TOTAL/+e.dataset.k);save();render();toast('وردك '+ar(S.target)+' آية يومياً')}});
 $('#rs').onclick=function(){if(confirm('بدء ختمة جديدة؟ سيصفّر تقدم الختمة الحالية.')){S.ptr=0;save();render()}}};

// duas merged into the adhkar list (categories already present in adhkar are skipped; their entries were checked to be identical)
(function(){var have={};ADHKAR.forEach(function(c){have[c.name]=1});DUAS.forEach(function(c,i){if(!have[c.name])ADHKAR.push({id:'d'+i,name:c.name,items:c.items.map(function(it){return {t:it.t,src:it.src,c:it.c||1}})})})})();
// ---------- adhkar
VIEWS.adhkar=function(v){var h='',dd=0;ADHKAR.forEach(function(c,i){if(!dd&&/^d\d+$/.test(c.id||'')){dd=1;h+='<h3 style="margin:14px 0 8px;color:var(--g2)">أدعية مأثورة أخرى</h3>'}h+='<div class="card" data-i="'+i+'"><h3>'+esc(c.name)+'</h3><div class="lvl">'+ar(c.items.length)+' ذكراً</div></div>'});
 v.innerHTML=h+'<div class="lvl">كل نص مرجعه مذكور تحته. المصادر في المزيد ← المصادر والتراخيص.</div>';
 Array.prototype.forEach.call(v.querySelectorAll('.card'),function(e){e.onclick=function(){go('adlist',{i:+e.dataset.i,p:(new Date().getHours()>=15||new Date().getHours()<3)?'evening':'morning'})}})};
VIEWS.adlist=function(v,a){var c=ADHKAR[a.i],d=day(),id=c.id==='morning'?a.p:c.id;$('#title').textContent=c.name;
 if(!d.adc[id])d.adc[id]={};var st=d.adc[id],h='';
 if(c.id==='morning')h+='<div class="row" style="margin-bottom:8px"><span class="chip '+(a.p==='morning'?'on':'')+'" data-p="morning">الصباح</span><span class="chip '+(a.p==='evening'?'on':'')+'" data-p="evening">المساء</span></div>';
 c.items.forEach(function(it,i){var left=st[i]===undefined?it.c:st[i];
  h+='<div class="card" data-i="'+i+'"><div class="dk">'+esc(it.t)+'</div><div class="src">المصدر: '+esc(it.src)+'</div>'+(it.c>1?'<div class="lvl">التكرار: '+ar(it.c)+'</div>':'')+'<button class="btn cnt '+(left?'':'alt')+'" data-i="'+i+'">'+(left?'المتبقي '+ar(left)+' (اضغط)':'✓ تم')+'</button><button class="btn sm alt" data-sh="'+i+'" style="margin-top:6px">مشاركة</button></div>'});
 v.innerHTML=h;
 Array.prototype.forEach.call(v.querySelectorAll('[data-sh]'),function(b){b.onclick=function(e){e.stopPropagation();var it=c.items[+b.dataset.sh];shareCard(it.t,it.src)}});
 Array.prototype.forEach.call(v.querySelectorAll('[data-p]'),function(e){e.onclick=function(){cur.a={i:a.i,p:e.dataset.p};render()}});
 Array.prototype.forEach.call(v.querySelectorAll('button.cnt'),function(b){b.onclick=function(){var i=+b.dataset.i,it=c.items[i],left=st[i]===undefined?it.c:st[i];if(!left)return;left--;st[i]=left;save();
  b.textContent=left?'المتبقي '+ar(left)+' (اضغط)':'✓ تم';if(!left)b.className='btn cnt alt';
  var all=c.items.every(function(x,j){return (st[j]===undefined?x.c:st[j])===0});
  if(all&&!d.ad[id]){d.ad[id]=1;save();addPts(10,c.name);chCheck()}}})};

// ---------- prayer
VIEWS.prayer=function(v){var d=day(),now=new Date(),t=timesFor(now),np=nextPrayer(),h='<div class="card"><div class="row"><div class="sp">'+DAYN[now.getDay()]+' '+ar(now.getDate())+'/'+ar(now.getMonth()+1)+'</div><div class="gold">'+esc(S.city.n)+'</div></div>';
 ['fajr','sunrise','dhuhr','asr','maghrib','isha'].forEach(function(k){var nx=np&&np.k===k&&np.dt.getDate()===now.getDate();
  h+='<div class="pt '+(nx?'nx':'')+'"><span>'+PN[k]+'</span><span>'+ar(Prayer.fmt(t[k]))+'</span></div>'});
 h+='<div class="lvl" style="margin-top:6px">الطريقة: '+Prayer.METHODS[S.method].n+' · العصر: '+(S.hanafi?'حنفي':'جمهور')+'</div></div>';
 var PRK=['fajr','dhuhr','asr','maghrib','isha'],prn=PRK.filter(function(k){return d.pr[k]}).length;
 h+='<div class="card"><h3>تسجيل الصلوات <span class="gold" id="prc">'+ar(prn)+' / ٥</span></h3>';
 PRK.forEach(function(k){h+='<div class="row" style="padding:7px 0"><div class="chk '+(d.pr[k]?'on':'')+'" data-p="'+k+'">'+(d.pr[k]?'✓':'')+'</div><div class="sp">'+PN[k]+'</div></div>'});
 h+='<button class="btn alt sm" id="pall" style="margin-top:8px">'+(prn>=5?'إلغاء تسجيل الكل':'تسجيل الكل')+'</button><div class="lvl" style="margin-top:6px">اضغط المربع بعد أن تصلّي الفرض. يُحفظ على جهازك فقط.</div></div>';
 var PALL=PRK;
 h+='<div class="card"><h3>تنبيه عند دخول الوقت</h3>';
 ['fajr','sunrise','dhuhr','asr','maghrib','isha'].forEach(function(k){h+='<div class="row" style="padding:7px 0"><div class="sp">'+PN[k]+'</div><div class="chk '+(S.alerts[k]?'on':'')+'" data-a="'+k+'">'+(S.alerts[k]?'✓':'')+'</div></div>'});
 h+='<div class="lvl">يعمل في تطبيق الأندرويد فقط. التذكير قبل الصلاة يُضبط من الإعدادات.</div></div>';
 h+='<div class="card"><h3>الموقع والطريقة</h3><select id="city">';CITIES.forEach(function(c,i){h+='<option value="'+i+'"'+(c[0]===S.city.n?' selected':'')+'>'+c[0]+'</option>'});h+='</select><button class="btn alt" id="gps" style="margin:8px 0;width:100%"> استخدم موقعي (GPS)</button><select id="meth">';
 Object.keys(Prayer.METHODS).forEach(function(k){h+='<option value="'+k+'"'+(S.method===k?' selected':'')+'>'+Prayer.METHODS[k].n+'</option>'});h+='</select><select id="asr" style="margin-top:8px"><option value="0"'+(S.hanafi?'':' selected')+'>العصر: الجمهور (ظل المثل)</option><option value="1"'+(S.hanafi?' selected':'')+'>العصر: الحنفي (ظل المثلين)</option></select></div>';
 h+='<div class="card"><h3>مدن العالم (بدون إنترنت)</h3><input type="text" id="wq" placeholder="ابحث باسم المدينة أو الدولة" style="width:100%;box-sizing:border-box"><div id="wr"></div><div class="lvl" style="margin-top:6px">الأوقات تُعرض بتوقيت المدينة المختارة. الموقع الحالي: '+esc(S.city.n)+(S.city.tz?' · '+esc(S.city.tz):'')+'</div></div>';
 v.innerHTML=h;
 Array.prototype.forEach.call(v.querySelectorAll('[data-p]'),function(e){e.onclick=function(){var k=e.dataset.p;if(d.pr[k]){delete d.pr[k]}else{d.pr[k]=1;S.pts+=5}save();chCheck();updPts();render()}});
 $('#pall').onclick=function(){var all=PALL.every(function(k){return d.pr[k]});PALL.forEach(function(k){if(all){delete d.pr[k]}else{d.pr[k]=1}});save();chCheck();updPts();render();toast(all?'أُلغي تسجيل صلوات اليوم':'تم تسجيل الصلوات الخمس')};
 Array.prototype.forEach.call(v.querySelectorAll('[data-a]'),function(e){e.onclick=function(){var k=e.dataset.a;S.alerts[k]=S.alerts[k]?0:1;save();scheduleAlarms();render();if(S.alerts[k]&&!N)toast('التنبيهات تعمل داخل تطبيق الأندرويد فقط')}});
 var wq=$('#wq');wq.oninput=function(){var q=nrm(wq.value.trim()).toLowerCase(),box=$('#wr');if(q.length<2){box.innerHTML='';return}
  loadWorld(function(){var W=window.WORLD,r=[];for(var i=0;i<W.W.length&&r.length<25;i++){var c=W.W[i];if(nrm(c[0]).toLowerCase().indexOf(q)>=0||c[5].toLowerCase().indexOf(q)>=0||nrm(W.C[c[4]]).toLowerCase().indexOf(q)>=0)r.push(i)}
   box.innerHTML=r.length?r.map(function(i){var c=W.W[i];return '<div class="it" data-w="'+i+'" style="padding:9px 4px;border-bottom:1px solid #1b2c20"><div class="sp">'+esc(c[0])+'<span class="mu"> · '+esc(W.C[c[4]])+(c[5]!==c[0]?' · '+esc(c[5]):'')+'</span></div></div>'}).join(''):'<div class="lvl">لا توجد نتائج</div>';
   Array.prototype.forEach.call(box.querySelectorAll('[data-w]'),function(e){e.onclick=function(){var c=W.W[+e.dataset.w];S.city={n:c[0]+'، '+W.C[c[4]],lat:c[1],lon:c[2],tz:c[3],cc:c[4]};S.method=Prayer.defMethod(c[4]);save();scheduleAlarms();toast('طريقة الحساب المختارة: '+Prayer.METHODS[S.method].n+' (يمكنك تغييرها)');render()}})})};
 $('#city').onchange=function(){var c=CITIES[+this.value];S.city={n:c[0],lat:c[1],lon:c[2]};save();scheduleAlarms();render()};
 $('#meth').onchange=function(){S.method=this.value;save();scheduleAlarms();render()};$('#asr').onchange=function(){S.hanafi=+this.value;save();scheduleAlarms();render()};
 $('#gps').onclick=function(){if(!N||!N.getLocation){toast('GPS متاح داخل التطبيق فقط');return}toast('جارٍ تحديد الموقع…');N.getLocation()}};
window.onLocation=function(lat,lon,ok){if(!ok){toast('تعذّر تحديد الموقع. تأكد من تشغيل GPS والسماح بالإذن.');return}S.city={n:'موقعي الحالي',lat:lat,lon:lon};save();scheduleAlarms();toast('تم تحديد موقعك');if(cur&&cur.n==='prayer')render()};


// ---------- tasbih
var TK=['سبحان الله','الحمد لله','الله أكبر','لا إله إلا الله','أستغفر الله','اللهم صل وسلم على نبينا محمد'];
VIEWS.tasbih=function(v){var d=day(),h='<div>';TK.forEach(function(t,i){h+='<span class="chip '+(S.tasKind===i?'on':'')+'" data-k="'+i+'">'+t+'</span>'});
 h+='</div><div class="card" style="text-align:center;margin-top:8px"><div class="gold" style="font-size:22px">'+TK[S.tasKind]+'</div><button class="tas" id="tb">'+ar(S.tasCount)+'</button><div class="lvl">الهدف: '+ar(S.tasGoal)+' · اليوم: '+ar(d.tas)+' · الإجمالي: '+ar(S.tasTotal)+'</div><div style="margin-top:8px">';
 [33,100,1000].forEach(function(n){h+='<span class="chip '+(S.tasGoal===n?'on':'')+'" data-g="'+n+'">'+ar(n)+'</span>'});
 h+='</div><button class="btn alt sm" id="tr" style="margin-top:8px">تصفير العدّاد</button></div>';
 v.innerHTML=h;
 Array.prototype.forEach.call(v.querySelectorAll('[data-k]'),function(e){e.onclick=function(){S.tasKind=+e.dataset.k;S.tasCount=0;save();render()}});
 Array.prototype.forEach.call(v.querySelectorAll('[data-g]'),function(e){e.onclick=function(){S.tasGoal=+e.dataset.g;save();render()}});
 $('#tr').onclick=function(){S.tasCount=0;save();render()};
 $('#tb').onclick=function(){S.tasCount++;S.tasTotal++;var dd=day(),p=dd.tas;dd.tas++;this.textContent=ar(S.tasCount);
  if(Math.floor(dd.tas/33)>Math.floor(p/33))S.pts+=1;
  if(S.tasCount===S.tasGoal){toast('ما شاء الله، أتممت '+ar(S.tasGoal));if(N&&N.vibrate)N.vibrate(300)}else if(N&&N.vibrate&&window.__hap!==0)N.vibrate(15);
  save();chCheck();updPts();v.querySelector('.lvl').textContent='الهدف: '+ar(S.tasGoal)+' · اليوم: '+ar(dd.tas)+' · الإجمالي: '+ar(S.tasTotal)}};

// ---------- hadith
VIEWS.hadith=function(v,a){var i=a&&a.i!==undefined?a.i:hadithToday(),H=HADITH[i],d=day(),h='';
 h+='<div class="card"><h3>'+(i===hadithToday()?'حديث اليوم · ':'')+'الحديث '+ar(H.n)+'</h3><div class="hd">'+esc(H.t)+'</div><div class="src">المصدر: الأربعون النووية للإمام النووي، الحديث '+ar(H.n)+' (النص مطابق لما في موقع sunnah.com/nawawi40:'+H.n+'). الحكم على الحديث غير مذكور هنا.</div><button class="btn sm alt" id="hsh" style="margin:6px 0">مشاركة</button>';
 if(i===hadithToday())h+='<button class="btn cnt '+(d.hd?'alt':'')+'" id="hr">'+(d.hd?'✓ قرأته':'قرأته')+'</button>';
 h+='</div><div class="card"><h3>كل الأحاديث</h3><div class="list">';HADITH.forEach(function(x,j){h+='<div class="it" data-j="'+j+'"><div class="num">'+ar(x.n)+'</div><div class="nm" style="font-size:14px">'+esc(x.t.replace(/^عَنْ[^:]*:\s*/,'').slice(0,60))+'…</div></div>'});
 v.innerHTML=h+'</div></div>';
 $('#hsh').onclick=function(){shareCard(H.t,'الأربعون النووية للإمام النووي، الحديث '+ar(H.n)+' (sunnah.com/nawawi40:'+H.n+')')};
 if($('#hr'))$('#hr').onclick=function(){if(!d.hd){d.hd=1;save();chCheck();render()}};
 Array.prototype.forEach.call(v.querySelectorAll('[data-j]'),function(e){e.onclick=function(){cur.a={i:+e.dataset.j};render();v.scrollTop=0}})};

// ---------- audio
var AU=new Audio(),dl={},have={},aq=null;
var WC='siraj-audio',ctl={};
function loadHave(){if(N&&N.listAudio){have={};try{have=JSON.parse(N.listAudio())}catch(e){}return}
 if(!window.caches)return;caches.open(WC).then(function(c){return c.keys()}).then(function(ks){var h={};ks.forEach(function(q){RECITERS.forEach(function(rc){if(q.url.indexOf(rc.server)===0){(h[rc.id]=h[rc.id]||[]).push(parseInt(q.url.slice(-7,-4),10))}})});have=h;if(cur&&cur.n==='audio'){SURAHS.forEach(function(s){btn(s.n)});updRcc()}}).catch(function(){})}
function webDl(r,n,k){if(!window.caches||!window.fetch){toast('المتصفح لا يدعم الحفظ للاستخدام بدون إنترنت');return}
 var url=surl(r,n),ac=window.AbortController?new AbortController():null;ctl[k]=ac;dl[k]={p:0,state:'prog'};btn(n);
 fetch(url,ac?{signal:ac.signal}:{}).then(function(res){if(!res.ok)throw 0;var len=+res.headers.get('content-length')||0,got=0,chunks=[];
  if(!res.body||!res.body.getReader)return res.blob();var rd=res.body.getReader();
  return(function pump(){return rd.read().then(function(x){if(x.done)return new Blob(chunks,{type:'audio/mpeg'});chunks.push(x.value);got+=x.value.length;if(len){var p=Math.floor(got*100/len);if(p!==dl[k].p){dl[k].p=p;if(r===S.reciter&&cur&&cur.n==='audio')btn(n)}}return pump()})})()})
 .then(function(b){return caches.open(WC).then(function(c){return c.put(url,new Response(b,{headers:{'content-type':'audio/mpeg'}}))})})
 .then(function(){delete dl[k];loadHave();toast('تم حفظ سورة '+SURAHS[n-1].name+' للاستخدام بدون إنترنت');setTimeout(function(){btn(n)},50)})
 .catch(function(){delete dl[k];if(r===S.reciter&&cur&&cur.n==='audio')btn(n);toast('فشل التحميل أو أُلغي')})}
function webPlay(r,n){caches.open(WC).then(function(c){return c.match(surl(r,n))}).then(function(res){if(!res){toast('الملف غير موجود، حمّله أولاً');return}return res.blob()}).then(function(b){if(!b)return;if(AU._u)URL.revokeObjectURL(AU._u);AU._u=URL.createObjectURL(b);startPlay(r,n,AU._u)})}
function hv(r,s){return have[r]&&have[r].indexOf(s)>=0}
function rcLine(){return 'المحمّل من هذا القارئ: '+ar((have[S.reciter]||[]).length)+' من '+ar(114)+' سورة'}
function updRcc(){var e=$('#rcc');if(e)e.textContent=rcLine()}
function surl(r,s){var rc=RECITERS.filter(function(x){return x.id===r})[0];return rc.server+('00'+s).slice(-3)+'.mp3'}
function rec(){return RECITERS.filter(function(x){return x.id===S.reciter})[0]}
// ---- قسم الحفظ: استماع آية بآية بصوت الشيخ محمود خليل الحصري (everyayah.com)
function hzUrl(s,n){return 'https://everyayah.com/data/Husary_128kbps/'+('00'+s).slice(-3)+('00'+n).slice(-3)+'.mp3'}
function hzKey(s,n){return s*1000+n}
var ayahPlay=null;
function playAyah(s,n,cb){
 var src=hzLocal(s,n)||hzUrl(s,n);
 try{AU.pause();AU.currentTime=0}catch(e){}
 ayahPlay={s:s,n:n};
 try{$('#player').classList.add('hide');document.body.classList.remove('has-player')}catch(e){}
 AU.src=src;
 AU.play().then(function(){if(cb)cb(true)}).catch(function(){ayahPlay=null;if(cb)cb(false);toast('تعذّر تشغيل الآية')});
}
AU.addEventListener('ended',function(){if(ayahPlay){ayahPlay=null;var b=$('#ba1'),l=$('#ba1l');if(l)l.textContent='استماع';if(b)b.classList.remove('on')}});
var hzSt={},hzCb={},hzPlayN=null;
function hzLocal(s,n){try{if(N&&N.audioPath){var p=N.audioPath('hifz',hzKey(s,n));return p||''}}catch(e){}return ''}
function hzHave(s,n,cb){if(hzLocal(s,n))return cb(true);if(!window.caches||!caches.match)return cb(false);
 caches.match(hzUrl(s,n)).then(function(r){cb(!!r)},function(){cb(false)})}
function hzDown(s,n,cb){var k=s+'_'+n,u=hzUrl(s,n);hzSt[k]=1;
 if(N&&N.download){hzCb[k]=cb;N.download('hifz',hzKey(s,n),u);return}
 if(!window.fetch||!window.caches){delete hzSt[k];if(cb)cb(false);return}
 fetch(u).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){return caches.open(WC).then(function(c){return c.put(u,new Response(b,{headers:{'content-type':'audio/mpeg'}}))})})
 .then(function(){delete hzSt[k];if(cb)cb(true)}).catch(function(){delete hzSt[k];if(cb)cb(false)})}
function hzBtn(txt){var b=$('#hzp');if(b)b.textContent=txt}
function hzPlay(s,n){var u=hzUrl(s,n);
 if(hzPlayN&&hzPlayN.s===s&&hzPlayN.n===n){try{AU.pause()}catch(e){}hzPlayN=null;hzBtn('استمع للآية');return}
 var start=function(src){hzPlayN={s:s,n:n};try{AU.pause()}catch(e){}AU.src=src;AU.play().catch(function(){toast('تعذّر التشغيل')});hzBtn('إيقاف')};
 var l=hzLocal(s,n);if(l)return start(l);
 if(window.caches&&caches.match){caches.match(u).then(function(r){return r?r.blob():null}).then(function(b){
   if(b){if(AU._u)URL.revokeObjectURL(AU._u);AU._u=URL.createObjectURL(b);start(AU._u)}else start(u)})}else start(u)}
AU.addEventListener('ended',function(){if(hzPlayN){hzPlayN=null;hzBtn('استمع للآية')}});

VIEWS.audio=function(v,a){loadHave();var r=rec(),h='<div class="card"><h3>القارئ</h3><select id="rc">';RECITERS.forEach(function(x){h+='<option value="'+x.id+'"'+(x.id===S.reciter?' selected':'')+'>'+x.ar+'</option>'});
 h+='</select><div class="lvl" id="rcc" style="margin-top:6px;color:var(--gold)">'+rcLine()+'</div><div class="lvl" style="margin-top:6px">الرواية: '+esc(r.riwaya)+'. التسجيلات من mp3quran.net. حمّل السورة مرة واحدة (يلزم إنترنت للتحميل فقط) ثم تُشغَّل بدون إنترنت. حجم السورة من ٠٫٥ إلى ٦٠ ميجا تقريباً حسب طولها.</div></div><div class="list" id="al">';
 SURAHS.forEach(function(s){h+='<div class="it"><div class="num">'+ar(s.n)+'</div><div class="nm" style="font-family:QF,serif;font-size:20px">'+s.name+'</div><div id="ab'+s.n+'"></div></div>'});
 v.innerHTML=h+'</div>';
 $('#rc').onchange=function(){S.reciter=this.value;save();render()};
 SURAHS.forEach(function(s){btn(s.n)});updRcc();
 if(a&&a.s){var e=$('#ab'+a.s);if(e){e.parentNode.style.background='#1b3a27';setTimeout(function(){v.scrollTop=e.parentNode.offsetTop-60},50)}}};
function btn(n){var e=$('#ab'+n);if(!e)return;var r=S.reciter,k=r+'_'+n,st=dl[k],h='';
 if(st&&st.state==='prog')h='<button class="btn alt sm" data-x="'+n+'">'+ar(st.p)+'٪ ✕</button>';
 else if(hv(r,n))h='<button class="btn sm" data-pl="'+n+'">▶</button> <button class="btn alt sm" data-del="'+n+'">حذف</button>';
 else h='<button class="btn alt sm" data-dl="'+n+'">↓ تحميل</button>';
 e.innerHTML=h;
 var b;if(b=e.querySelector('[data-dl]'))b.onclick=function(){if(!N||!N.download){webDl(r,n,k);return}dl[k]={p:0,state:'prog'};btn(n);N.download(r,n,surl(r,n))};
 if(b=e.querySelector('[data-x]'))b.onclick=function(){if(N&&N.cancelDl)N.cancelDl(r,n);else if(ctl[k])ctl[k].abort();delete dl[k];btn(n)};
 if(b=e.querySelector('[data-del]'))b.onclick=function(){if(confirm('حذف الملف من الجهاز؟')){if(N&&N.deleteAudio){N.deleteAudio(r,n);loadHave();btn(n)}else caches.open(WC).then(function(c){return c.delete(surl(r,n))}).then(function(){loadHave()})}};
 if(b=e.querySelector('[data-pl]'))b.onclick=function(){play(r,n)}}
window.onDl=function(r,n,p,state){if(r==='hifz'){var hs=Math.floor(n/1000),ha=n%1000,hk=hs+'_'+ha;if(state==='prog'){hzSt[hk]=p;return}delete hzSt[hk];if(hzCb[hk]){hzCb[hk](state==='done');delete hzCb[hk]}if(state==='err')toast('فشل تحميل إحدى الآيات');return}
 var k=r+'_'+n;if(state==='prog'){dl[k]={p:p,state:'prog'}}else if(state==='done'){delete dl[k];loadHave();toast('تم تحميل سورة '+SURAHS[n-1].name)}else{delete dl[k];toast('فشل التحميل. تأكد من الإنترنت وحاول مرة أخرى.')}
 if(r===S.reciter&&cur&&cur.n==='audio')btn(n)};
function play(r,n){if(!(N&&N.audioPath)){webPlay(r,n);return}var p=N.audioPath(r,n);if(!p){toast('الملف غير موجود، حمّله أولاً');return}startPlay(r,n,p)}
function startPlay(r,n,p){
 aq={r:r,n:n};AU.src=p;AU.play().catch(function(){toast('تعذّر التشغيل')});$('#player').classList.remove('hide');document.body.classList.add('has-player');$('#pl-name').textContent='سورة '+SURAHS[n-1].name+' · '+RECITERS.filter(function(x){return x.id===r})[0].ar;$('#pl-play').textContent='⏸'}
function nextDl(d){if(!aq)return;var n=aq.n+d;while(n>=1&&n<=114){if(hv(aq.r,n)){play(aq.r,n);return}n+=d}toast(d>0?'لا توجد سورة محمّلة بعدها':'لا توجد سورة محمّلة قبلها')}
$('#pl-play').onclick=function(){if(AU.paused){AU.play();this.textContent='⏸'}else{AU.pause();this.textContent='▶'}};
$('#pl-next').onclick=function(){nextDl(1)};$('#pl-prev').onclick=function(){nextDl(-1)};
function stopPlay(){try{AU.pause();AU.currentTime=0}catch(e){}aq=null;var pb=$('#pl-play');if(pb)pb.textContent='▶';$('#player').classList.add('hide');document.body.classList.remove('has-player')}
$('#pl-stop').onclick=stopPlay;
$('#pl-seek').oninput=function(){if(AU.duration)AU.currentTime=AU.duration*this.value/1000};
AU.ontimeupdate=function(){if(AU.duration){$('#pl-seek').value=AU.currentTime/AU.duration*1000;var s=Math.floor(AU.currentTime),m=Math.floor(s/60);$('#pl-time').textContent=m+':'+('0'+s%60).slice(-2)}};
AU.onended=function(){nextDl(1)};

// ---------- prophets
var PSUF={'محمد':' ﷺ'};
function pname(n){return n+(PSUF[n]||' عليه السلام')}
VIEWS.prophets=function(v){var h='<div class="lvl" style="margin-bottom:8px;line-height:1.9">أنبياء ورد ذكرهم بالاسم في القرآن الكريم. اضغط على اسم النبي لترى الآيات التي ورد فيها اسمه.</div><div class="list">';
 PROPHETS.forEach(function(p,i){h+='<div class="it" data-i="'+i+'"><div class="nm pn">'+pname(p.n)+'</div><span>›</span></div>'});
 v.innerHTML=h+'</div>';Array.prototype.forEach.call(v.querySelectorAll('[data-i]'),function(e){e.onclick=function(){go('prophet',{i:+e.dataset.i})}})};
VIEWS.prophet=function(v,a){var p=PROPHETS[a.i],shown=0,STEP=15;
 var h='<div class="card"><h3 class="pn" style="color:#fff;font-size:24px;margin:0">'+pname(p.n)+'</h3><div class="lvl" style="margin-top:6px;line-height:1.9">الآيات التي ورد فيها اسمه في القرآن الكريم ('+ar(p.r.length)+' آية). النص حرفي من نص القرآن، والشرح من التفسير الميسر دون تعديل.</div></div><div id="pl"></div><button class="btn alt" id="pm" style="width:100%;margin-top:8px">عرض المزيد</button>';
 v.innerHTML=h;
 function more(){var box=$('#pl'),end=Math.min(p.r.length,shown+STEP),o='';
  for(var k=shown;k<end;k++){var s=p.r[k][0],n=p.r[k][1];o+='<div class="card pv"><div class="gq">'+VERSES[s-1][n-1]+' <span class="gn">﴿'+ar(n)+'﴾</span></div><div class="row" style="margin-top:6px"><span class="lvl sp">سورة '+SURAHS[s-1].name+'، الآية '+ar(n)+'</span><button class="btn sm alt" data-rd="'+s+':'+n+'">اقرأ في المصحف</button><button class="btn sm" style="background:#8a6d1c" data-tf="'+s+':'+n+'">شرح</button></div><div class="gt hide" id="gt'+s+'_'+n+'"></div></div>'}
  box.insertAdjacentHTML('beforeend',o);shown=end;if(shown>=p.r.length)$('#pm').style.display='none';
  Array.prototype.forEach.call(box.querySelectorAll('[data-tf]:not([data-b])'),function(b){b.dataset.b=1;b.onclick=function(){var q=b.dataset.tf.split(':'),s=+q[0],n=+q[1],t=$('#gt'+s+'_'+n);
   if(!t.classList.contains('hide')){t.classList.add('hide');return}
   loadTf(s,function(){t.textContent=TF[s][n-1];t.insertAdjacentHTML('beforeend','<div class="ts">'+TF_SRC+'</div>');t.classList.remove('hide')})}});
  Array.prototype.forEach.call(box.querySelectorAll('[data-rd]:not([data-b])'),function(b){b.dataset.b=1;b.onclick=function(){var q=b.dataset.rd.split(':');go('reader',{s:+q[0],a:+q[1]})}})}
 $('#pm').onclick=more;more()};
// ---------- more / about / settings
VIEWS.more=function(v){var items=[['home','','الرئيسية'],['tasbih','','المسبحة'],['hadith','','الأحاديث'],['prophets','','الأنبياء'],['names','','أسماء الله الحسنى'],['search','','البحث في القرآن'],['hifz','','الحفظ'],['hijri','','التقويم الهجري والمناسبات وأعمال المواسم'],['ramadan','','إمساكية رمضان'],['settings','','الإعدادات والمظهر'],['rate','','قيّم التطبيق'],['about','','المصادر والتراخيص']],h='';
 items.forEach(function(x){h+='<div class="card row" data-go="'+x[0]+'"><span style="font-size:24px">'+x[1]+'</span><span class="sp" style="font-size:17px">'+x[2]+'</span><span>›</span></div>'});
 v.innerHTML=h;Array.prototype.forEach.call(v.querySelectorAll('[data-go]'),function(e){e.onclick=function(){go(e.dataset.go)}})};
VIEWS.about=function(v){v.innerHTML='<div class="card"><h3>سِراج | Siraj</h3><div class="lvl" style="line-height:2">تطبيق يعمل بدون إنترنت. الإنترنت يُستخدم فقط عند تحميل سور التلاوة.</div></div>'+
 '<div class="card"><h3>الخصوصية والبيانات</h3><div class="lvl" style="line-height:2">لا حساب ولا اسم ولا رقم هاتف. ما يخرج من جهازك عبر الإنترنت هو فقط: (١) تحميل سور التلاوة من mp3quran.net عندما تختارها، وتحميل تسجيلات آيات الحفظ من everyayah.com عندما تطلبها. (٢) تقييمك، فقط إن ضغطت «أرسل»: النجوم وملاحظتك ورقم الإصدار ونوعه. (٣) عدّاد مجهول لعدد المستخدمين عبر خدمة abacus: اسم عدّاد يحوي نوع النسخة وتاريخ اليوم فقط، مرة عند أول تشغيل ومرة في كل يوم تستخدم فيه التطبيق، ويمكنك إيقافه من الإعدادات. أي خادم يستقبل طلباً يرى عنوان الإنترنت للاتصال كما في أي موقع. (٤) الميكروفون اختياري، وقد يُرسل الصوت إلى خدمة التعرف على الكلام في جوجل. موقعك لا يرسله التطبيق إلى أي جهة.</div></div>'+
 '<div class="card"><h3>مصادر الإضافات الأخيرة</h3><div class="lvl" style="line-height:2">• الأذان: تسجيل «The Adhan» بصوت Atcovi، رخصة CC BY-SA 4.0، من ويكيميديا كومنز.<br>• أسماء الله الحسنى: rn0x/Names_Of_Allah_Json (رخصة MIT للبيانات)، والنص من كتاب «شرح أسماء الله الحسنى» للدكتور سعيد القحطاني. حقوق الكتاب نفسه لا تغطيها رخصة البيانات.<br>• الأدعية المأثورة: Hisn al-Muslim عبر rn0x/Adhkar-json، وكل نص مطابق لنص حديث في hadith-api مع رقمه.<br>• المناسبات الهجرية: ويكيبيديا، «List of observances set by the Islamic calendar» (CC BY-SA). التواريخ تُحسب بتقويم أم القرى وقد تختلف يوما عن إعلان دار الإفتاء.<br>• أعمال وأدعية المواسم: آيات من Tanzil وأحاديث بنصها في hadith-api، بأرقامها.<br>• مدن العالم: GeoNames (cities15000 والأسماء العربية)، رخصة CC BY 4.0. ليس لكل مدينة اسم عربي في GeoNames، فتظهر بعضها بالإنجليزية.<br>• مواقيت الصلاة: حساب محلي بمعادلات الشمس المنشورة، وزوايا كل جهة كما تعلنها (وهي نفسها المنشورة في aladhan.com). قورنت بخدمة aladhan فقط، ولم تُقارن بجداول الجهات الرسمية نفسها. في المدن الشمالية قد يختلف العصر شتاء بضع دقائق.<br>• اختبار الحفظ بالصوت: يستخدم خدمة التعرف على الصوت في الهاتف أو المتصفح، وقد ترسل الصوت إلى خارج الجهاز. لا يصحّح تجويدا ولا نطقا.<br>• صوت تذكير الصلاة على النبي: تسجيل صوتي من علي ياسر.</div></div>'+
 '<div class="card"><h3>ترجمات القرآن (الإصدار ١٫١)</h3><div class="lvl" style="line-height:2">ترجمتان إنجليزيتان اختياريتان، والعربية هي الأصل دائماً: «The Meaning of the Glorious Koran» لمارماديوك بكتهول (Pickthall، ١٩٣٠) و«The Holy Qur\'an» لعبد الله يوسف علي (Yusuf Ali). المترجمان من أهل القرن العشرين وتوفيا عام ١٩٣٦ و١٩٥٣، ونصّاهما في الملك العام حسب مشروع غوتنبرغ. النصان منقولان دون تعديل من كتاب «Three translations of the Koran (Al-Qur\'an) side by side» في مشروع غوتنبرغ (gutenberg.org/ebooks/16955، الإصدار ١٦٩٥٥)، وقد راجعه إيرفان علي على النسخ الورقية، وهو متاح بلا شروط تقريباً حسب رخصة المشروع. لم نستخدم ترجمات تنزيل لأن شروطها «غير تجارية» دون إذن صريح بإعادة التوزيع.</div></div>'+
 '<div class="card"><h3>أدعية الحج والعمرة</h3><div class="lvl" style="line-height:2">النصوص منقولة حرفياً من «البخاري» و«سنن أبي داود» و«سنن الترمذي» عبر hadith-api (fawazahmed0، رخصة Unlicense)، ومع كل نص رقم الحديث وكتابه. لم نضف أي صياغة من عندنا ولا شرحاً للمناسك.</div></div>'+
 '<div class="card"><h3>نص القرآن الكريم</h3><div class="lvl" style="line-height:2">مشروع تنزيل (Tanzil Project) · tanzil.net · الرسم العثماني · رخصة Creative Commons Attribution 3.0 · النص منقول حرفياً دون أي تغيير. تصنيف السورة (مكية أو مدنية) من الملف الوصفي لتنزيل (quran-data.xml) بنفس الرخصة. خط «أميري قرآن» (Amiri Quran) برخصة SIL OFL.</div></div>'+
 '<div class="card"><h3>التفسير</h3><div class="lvl" style="line-height:2">«التفسير الميسر»، إعداد نخبة من العلماء بإشراف مجمع الملك فهد لطباعة المصحف الشريف (المملكة العربية السعودية). النص منقول حرفياً دون أي تعديل أو صياغة منا، من ملف الترجمات العربية في مشروع تنزيل (tanzil.net/trans/ar.muyassar، آخر تحديث للملف ٧ يناير ٢٠١١). شروط تنزيل: الاستخدام لأغراض غير تجارية، وهذا التطبيق مجاني بالكامل. لم نجد لدى المجمع نصاً صريحاً برخصة للتفسير نفسه، فاعتمدنا شروط تنزيل وجهة الإصدار المذكورة. يظهر التفسير بزر «شرح» تحت الآية المحددة.</div></div>'+
 '<div class="card"><h3>قسم الأنبياء</h3><div class="lvl" style="line-height:2">لم نجد نبذات نصية مرخصة بالنشر المجاني ومنقولة حرفياً من مصدر موثق تصلح للتطبيق، فلم نكتب أي نبذة من عندنا. يعرض كل نبي الآيات التي ورد فيها اسمه، منقولة حرفياً من نص تنزيل (رخصة CC BY 3.0) ومعها شرح كل آية من التفسير الميسر (مجمع الملك فهد، عبر تنزيل بشروطه المذكورة في قسم التفسير). اختيار الآيات آلي: كل آية يرد فيها اسم النبي في نص تنزيل (بالرسم القرآني وبصيغ الرفع والنصب والجر والنداء)، دون إضافة. قد تفوت آيات ذُكر فيها النبي بلقب أو بضمير فقط، وأُسقطت الآيات التي جاءت فيها الكلمة بمعنى آخر («بني آدم»، «عملاً صالحاً»، «لا يحيى»). ترتيب الأنبياء ترتيب عرض فقط.</div></div>'+
 '<div class="card"><h3>خط الواجهة</h3><div class="lvl" style="line-height:2">خط «طجوّل» (Tajawal) من تصميم Boutros International، برخصة SIL Open Font License 1.1.</div></div>'+
 '<div class="card"><h3>التلاوات الصوتية</h3><div class="lvl" style="line-height:2">من مكتبة mp3quran.net (رواية حفص عن عاصم، مرتّل). الموقع ينص في سياسته على أن المواد متاحة للنسخ والاستخدام لأي زائر أو مطوّر. لا يتضمن التطبيق أي ملف صوتي، بل يحمّله المستخدم مباشرة من خوادم الموقع. والاستماع داخل قسم الحفظ بصوت الشيخ محمود خليل الحصري، آية بآية، من everyayah.com (أرشيف تسجيلات القرآن آية بآية، ملفات Husary_128kbps). لم نجد في الموقع نصاً صريحاً برخصة لهذه الملفات، فذكرنا المصدر كما هو، ويحمّلها المستخدم من خوادمهم أيضاً.</div></div>'+
 '<div class="card"><h3>الأحاديث</h3><div class="lvl" style="line-height:2">الأربعون النووية للإمام النووي، النص من قاعدة بيانات hadith-api (fawazahmed0، رخصة Unlicense) وراجعناه حرفياً على sunnah.com/nawawi40 للأحاديث الاثنين والأربعين.</div></div>'+
 '<div class="card"><h3>الأذكار</h3><div class="lvl" style="line-height:2">من حصن المسلم للشيخ سعيد بن علي القحطاني (قاعدة بيانات rn0x/Adhkar-json). لم نُبقِ إلا الأذكار التي وجدنا نصّها مطابقاً (النص فقط، أما عدد التكرار والتوقيت فكما في حصن المسلم ولم نتحقق منهما بشكل مستقل) في كتب الحديث (صحيح البخاري، مسلم، سنن أبي داود، الترمذي، ابن ماجه) عبر hadith-api، وآيات القرآن مأخوذة مباشرة من نص تنزيل. لا يتضمن التطبيق أي حكم على الأسانيد.</div></div>'+
 '<div class="card"><h3>مواقيت الصلاة</h3><div class="lvl" style="line-height:2">تُحسب داخل الهاتف بالمعادلات الفلكية المعيارية بدون إنترنت. قد يختلف التقويم الرسمي بدقائق قليلة. الأوقات بتوقيت الهاتف.</div></div>';
 };
function checkUpd(manual){if(N)return;
 if(!navigator.serviceWorker||!navigator.onLine){if(manual)toast('يلزم إنترنت للتحقق');return}
 navigator.serviceWorker.getRegistration().then(function(r){if(!r)return;return r.update().then(function(){if(manual)setTimeout(function(){toast('تم التحقق. إن وُجد تحديث فسيُطبَّق تلقائياً')},800)})}).catch(function(){})}
setTimeout(function(){checkUpd(false)},4000);
if('serviceWorker' in navigator&&!N){var hadC=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',function(){if(hadC)toast('تم تحديث التطبيق. أعد تحميل الصفحة لرؤية الجديد')})}

// ---------- v5: seasons, memorization test
var SEA_RULES=[[9,1,30,'ram','رمضان'],[9,21,30,'last10','العشر الأواخر من رمضان'],[12,1,10,'ten','العشر الأوائل من ذي الحجة'],[12,9,9,'arafa','يوم عرفة']];
function seaActive(d){var t=hij(d);if(!t)return[];return SEA_RULES.filter(function(r){return t.month===r[0]&&t.day>=r[1]&&t.day<=r[2]})}
function seaNext(){var now=new Date();for(var i=1;i<=400;i++){var d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+i),a=seaActive(d),p=seaActive(new Date(d.getFullYear(),d.getMonth(),d.getDate()-1));
 for(var k=0;k<a.length;k++){if(!p.some(function(x){return x[3]===a[k][3]}))return{r:a[k],days:i}}}return null}
function seasonCard(){var a=seaActive(new Date());if(a.length)return '<div class="card" data-go="hijri"><h3>الآن: '+esc(a.map(function(x){return x[4]}).join(' و'))+'</h3><div class="lvl">أحاديث وأدعية هذا الموسم من مصادرها. اضغط للقراءة</div></div>';
 var n=seaNext();if(n&&n.days<=10)return '<div class="card" data-go="hijri"><h3>يقترب: '+esc(n.r[4])+'</h3><div class="lvl">بعد '+ar(n.days)+' يوم تقريبا (حسب تقويم أم القرى). اضغط للقراءة</div></div>';return ''}
function loadScript(f,k,cb){if(window[k])return cb();var s=document.createElement('script');s.src=f;s.onload=cb;s.onerror=function(){toast('تعذّر تحميل البيانات')};document.head.appendChild(s)}
VIEWS.seasons=function(v){loadScript('seasons.js','SEASONS',function(){var act=seaActive(new Date()).map(function(x){return x[3]}),nx=seaNext(),h='<div class="card"><div class="lvl" style="line-height:1.9">نصوص القرآن من Tanzil، والأحاديث بنصها الحرفي كما في طبعة hadith-api (مع السند كما وردت). الدرجات المذكورة هي ما جاء في تلك الطبعة بأسماء أصحابها، وليست من عندنا. لم أجد حديثا مسندا للتكبير في العشر لذلك لم أضفه.</div></div>';
 var list=window.SEASONS.slice().sort(function(a,b){return (act.indexOf(b.id)>=0)-(act.indexOf(a.id)>=0)});
 list.forEach(function(s){var on=act.indexOf(s.id)>=0;h+='<div class="card"><h3>'+esc(s.t)+(on?'  (الآن)':'')+'</h3>';if(!on&&nx&&nx.r[3]===s.id)h+='<div class="lvl">يبدأ بعد '+ar(nx.days)+' يوم تقريبا</div>';
  s.items.forEach(function(it){h+='<div style="margin:10px 0;padding-top:8px;border-top:1px solid #1b2c20">';
   if(it.k==='q')h+='<div class="q" style="font-size:'+S.fs+'px">'+esc(it.t)+'</div>';else h+='<div style="line-height:2;'+(it.k==='d'?'font-family:QF,serif;font-size:'+S.fs+'px':'')+'">'+esc(it.t)+'</div>';
   h+='<div class="lvl">'+esc(it.src)+'</div>'+(it.g?'<div class="lvl">الحكم كما في الطبعة: '+esc(it.g)+'</div>':'')+'</div>'});
  h+='</div>'});v.innerHTML=h})};
// memorization test
function lev(a,b){var m=a.length,n=b.length,p=[],i,j;for(j=0;j<=n;j++)p[j]=j;for(i=1;i<=m;i++){var c=[i];for(j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
function wok(a,b){return a===b||(a.length>=5&&b.length>=5&&lev(a,b)<=1)}
function htWords(s){var out=[];VERSES[s-1].forEach(function(t,ai){var pre='';t.split(' ').forEach(function(w){var n=nrm(w).replace(/[^\u0621-\u064A]/g,'');if(!n){if(out.length&&out[out.length-1].a===ai)out[out.length-1].w+=' '+w;else pre+=w+' ';return}out.push({a:ai,w:pre+w,n:n,n2:nrm(w.replace(/\u0670/g,'\u0627')).replace(/[^\u0621-\u064A]/g,'')});pre=''})});return out}
// feed recognized words; returns new pointer (pure, testable)
function wk2(e,r,loose){if(!e)return false;if(e.n===r||e.n2===r||wok(e.n,r)||wok(e.n2||'',r))return true;return !!loose&&r.length>=3&&e.n.length>=3&&(lev(e.n,r)<=1||lev(e.n2||'',r)<=1)}
function htMatch(exp,p,rec,loose){var q=p;for(var i=0;i<rec.length;i++){var r=rec[i];if(!r)continue;if(q<exp.length&&wk2(exp[q],r,loose))q++;else if(q+1<exp.length&&wok(exp[q].n+exp[q+1].n,r))q+=2}return q}
window.__dbg=function(f){return f(go,S,function(){return cur})};
window.__ht={htMatch:htMatch,htWords:htWords,wok:wok};
VIEWS.htest=function(v,a){var st=S.ht||(S.ht={s:1});a=a||{};
 if(!a.on){var h='<div class="card"><h3>اختبار الحفظ</h3><div class="lvl" style="line-height:1.9">اختر السورة التي تحفظها. تظهر فارغة، وتكتب الكلمات بالترتيب، وكل كلمة صحيحة تظهر مكانها. الكتابة تعمل دائما بدون إنترنت. المايك اختياري، وهو يطابق الكلمات فقط ولا يصحّح التجويد ولا النطق.</div></div><div class="card"><select id="hs">';
  SURAHS.forEach(function(s){h+='<option value="'+s.n+'"'+(s.n===st.s?' selected':'')+'>'+ar(s.n)+' · '+s.name+'</option>'});h+='</select><button class="btn" id="hgo" style="margin-top:10px;width:100%">ابدأ الاختبار</button></div>';v.innerHTML=h;
  $('#hgo').onclick=function(){st.s=+$('#hs').value;save();cur.a={on:1};render()};return}
 var s=st.s,W=htWords(s),p=0,miss=0,hints=0,shown=0,cons=0,vbase=0,listening=false,webr=null,doneAy=-1;
 var h='<div class="card"><div class="row"><span class="sp">سورة '+esc(SURAHS[s-1].name)+'</span><span class="gold" id="hp"></span></div><div class="bar" style="margin-top:6px"><i id="hb" style="width:0"></i></div></div><div class="card"><div class="q" id="hq" style="font-size:'+S.fs+'px;min-height:120px"></div></div>'+
 '<div class="card"><input type="text" id="ti" dir="rtl" autocomplete="off" autocapitalize="off" placeholder="اكتب الكلمة التالية ثم مسافة" style="width:100%;box-sizing:border-box;font-size:18px"><div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap"><button class="btn alt sp" id="hh">تلميح</button><button class="btn alt sp" id="hr">أظهرها</button><button class="btn alt sp" id="hls">استماع للآية</button><button class="btn alt sp" id="hm">المايك (اختياري)</button><button class="btn alt" id="hx">إنهاء</button></div><div id="hst" style="margin-top:8px;line-height:1.8;padding:8px;border:1px solid #28402f;border-radius:8px;font-size:14px"></div></div><div id="hmodal"></div>';
 v.innerHTML=h;var Q=$('#hq'),spans=[],ayEl=[];
 function ensure(ai){while(ayEl.length<=ai&&ayEl.length<SURAHS[s-1].cnt){var k=ayEl.length,d=document.createElement('span');d.className='hay';d.innerHTML='';Q.appendChild(d);var n=document.createElement('span');n.className='n';n.textContent=' ﴿'+ar(k+1)+'﴾ ';ayEl.push(d);d._n=n;
  W.forEach(function(x,i){if(x.a===k){var sp=document.createElement('span');sp.className='mh';sp.textContent='▁▁';spans[i]=sp;d.appendChild(sp);d.appendChild(document.createTextNode(' '))}});d.appendChild(n)}}
 function status(t){var e=$('#hst');if(e){e.textContent=t;try{e.scrollIntoView({block:'nearest'})}catch(x){}}}
 function upd(){$('#hp').textContent=ar(p)+' / '+ar(W.length)+' كلمة';$('#hb').style.width=(p/W.length*100)+'%'}
 function reveal(to,assist){for(;p<to&&p<W.length;p++){var sp=spans[p];sp.textContent=W[p].w;sp.className=assist?'hs2':'';
   if(W[p+1]===undefined||W[p+1].a!==W[p].a){doneAy=W[p].a;ensure(W[p].a+1)}}
  if(p>=W.length)finish();upd()}
 function finish(){stopMic();$('#ti').disabled=true;S.pts+=0;status('أتممت السورة. الأخطاء: '+ar(miss)+' · التلميحات: '+ar(hints)+' · الكلمات المكشوفة: '+ar(shown));toast('بارك الله فيك')}
 ensure(0);upd();status('اكتب أول كلمة.');
 function feedTyped(final){var el=$('#ti'),parts=el.value.split(/\s+/),keep=final?'':parts.pop();var any=false;
  parts.forEach(function(t){var n=nrm(t).replace(/[^\u0621-\u064A]/g,'');if(!n||p>=W.length)return;if(wk2(W[p],n,false)){reveal(p+1);cons=0;any=true}else if(htMatch(W,p,[n])>p){reveal(htMatch(W,p,[n]));cons=0}else{miss++;cons++;el.classList.add('shake');setTimeout(function(){el.classList.remove('shake')},300);status('الكلمة غير صحيحة. جرّب مرة أخرى أو اضغط تلميح.')}});
  el.value=keep||''}
 $('#ti').addEventListener('input',function(){feedTyped(false)});$('#ti').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();feedTyped(true)}});
 $('#hh').onclick=function(){if(p<W.length){hints++;status('الكلمة التالية تبدأ بحرف: '+W[p].n.charAt(0)+' وعدد حروفها '+ar(W[p].n.length))}};
 $('#hr').onclick=function(){if(p<W.length){shown++;reveal(p+1,true)}};
 $('#hls').onclick=function(){var ai=(p<W.length?W[p].a:doneAy);var e=$('#hls');if(ai<0){status('لم تبدأ آية بعد.');return}var ay=ai+1;
  if(hzPlayN&&hzPlayN.s===s&&hzPlayN.n===ay){hzPlay(s,ay);e.textContent='استماع للآية';return}
  e.textContent='جارٍ…';
  hzHave(s,ay,function(y){if(y){hzPlay(s,ay);e.textContent='إيقاف';return}
   status('جارٍ تحميل الآية بصوت الحصري…');
   hzDown(s,ay,function(ok){if(ok){hzPlay(s,ay);e.textContent='إيقاف';status('الآية صارت على الجهاز وتعمل بدون إنترنت.')}else{e.textContent='استماع للآية';status('تعذّر تحميل الآية. تأكد من الإنترنت.')}})})};
 $('#hx').onclick=function(){stopMic();cur.a={};render()};
 // ---- voice (optional)
 window.__micStop=function(){stopMic()};
 function stopMic(){listening=false;try{if(N&&N.stopVoice)N.stopVoice()}catch(e){}try{if(webr){webr.onend=null;webr.stop()}}catch(e){}webr=null;if($('#hm'))$('#hm').textContent='المايك (اختياري)'}
 function feedVoice(text){var rec=nrm(text).split(/\s+/).map(function(x){return x.replace(/[^\u0621-\u064A]/g,'')}),np=htMatch(W,vbase,rec,true);if(np>p){reveal(np);cons=0}else if(rec.join('').length>2){cons++;if(cons>=3)status('لم أطابق ما سمعته مع الكلمة التالية. الكلمة تبدأ بحرف: '+(W[p]?W[p].n.charAt(0):'')+'. يمكنك الكتابة بدلا من المايك.')}}
 var wd=null,dialogMode=false;
 function diag(){try{return N&&N.voiceInfo?' ('+N.voiceInfo()+')':''}catch(e){return ''}}
 function clearWd(){if(wd){clearTimeout(wd);wd=null}}
 window.onVoice=function(t,x){if(!$('#hm'))return;
  if(t!=='stopped')clearWd();
  if(t==='partial'){feedVoice(x)}else if(t==='final'){feedVoice(x);vbase=p}
  else if(t==='mode'){dialogMode=true;vbase=p;listening=true;status('سيظهر مربع تسجيل الصوت من خدمة هاتفك. انطق الآية ثم اضغط المايك مرة أخرى للجملة التالية.')}
  else if(t==='dialogdone'){listening=false;dialogMode=false;$('#hm').textContent='المايك (اختياري)';status('اضغط المايك للجملة التالية، أو اكتب الكلمة التالية. '+ar(p)+' / '+ar(W.length)+' كلمة')}
  else if(t==='ready'){listening=true;vbase=p;$('#hm').textContent='إيقاف المايك';status('المايك يعمل. انطق الآية بصوتك. تذكّر أن الصوت قد يُرسل إلى خدمة خارج الجهاز.')}
  else if(t==='denied'){stopMic();status('رُفض إذن المايك. تستطيع المتابعة بالكتابة، أو السماح بالمايك من إعدادات الهاتف ثم المحاولة.')}
  else if(t==='unavailable'){stopMic();status('خدمة التعرف على الصوت غير متاحة على هذا الجهاز. استخدم الكتابة.'+diag())}
  else if(t==='network'){stopMic();status('خدمة الصوت لم تستجب (غالبا تحتاج إنترنت أو حزمة لغة عربية). رمز الخطأ: '+(x||'-')+'. استخدم الكتابة.'+diag())}
  else if(t==='audio'){stopMic();status('تعذّر الوصول إلى الميكروفون. استخدم الكتابة.')}
  else if(t==='stopped'){stopMic()}
  else{stopMic();status('تعذّر تشغيل المايك. رمز الخطأ: '+(x||'-')+'. استخدم الكتابة.'+diag())}};
 function startMic(){
  if(N&&N.startVoice){if(dialogMode){}status('جارٍ تشغيل المايك…');clearWd();wd=setTimeout(function(){if(!listening){stopMic();status('المايك لم يستجب خلال ثوان. غالبا لا توجد خدمة تعرف صوت تعمل على هذا الهاتف. استخدم الكتابة.'+diag())}},9000);N.startVoice();return}
  if(N){status('المايك يحتاج النسخة الأحدث من التطبيق (APK جديد). استخدم الكتابة.');return}
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){window.onVoice('unavailable','');return}
  var rb=0,retries=0,lastRes=Date.now();
  function mk(){var r=new SR();r.lang='ar-SA';r.continuous=true;r.interimResults=true;rb=0;
   r.onstart=function(){if(!listening)window.onVoice('ready','')};
   r.onresult=function(e){if(retries)status('المايك يعمل.');retries=0;lastRes=Date.now();var t='';for(var i=rb;i<e.results.length;i++)t+=e.results[i][0].transcript+' ';var fin=e.results[e.results.length-1].isFinal;window.onVoice(fin?'final':'partial',t);if(fin)rb=e.results.length};
   r.onerror=function(e){var c=e.error;if(c==='no-speech'||c==='aborted')return;
    if(c==='not-allowed'||c==='service-not-allowed'){window.onVoice('denied','');return}
    if(c==='audio-capture'){window.onVoice('audio','');return}
    if(c==='network'&&retries<4){retries++;status('انقطع الاتصال بخدمة الصوت لحظة. أعيد المحاولة تلقائيا ('+ar(retries)+')…');return}
    webr&&(webr.onend=null);window.onVoice(c==='network'?'network':'error',c)};
   r.onend=function(){if(!listening||webr!==r)return;vbase=p;setTimeout(function(){if(!listening||webr!==r)return;try{webr=mk();webr.start()}catch(e){stopMic();status('توقف المايك. موضعك محفوظ عند الكلمة '+ar(p+1)+'. اضغط المايك لاستئناف التسجيل، أو اكتب.')}},retries?800:150)};
   return r}
  try{webr=mk();vbase=p;webr.start()}catch(e){window.onVoice('error','')}}
 $('#hm').onclick=function(){if(listening&&!dialogMode){stopMic();status('تم إيقاف المايك.');return}
  function go2(){startMic()}
  if(S.micOk){go2();return}
  $('#hmodal').innerHTML='<div class="ovl"><div class="card" style="border-color:#d9b44a;width:88%"><h3>قبل تشغيل المايك</h3><div class="lvl" style="line-height:1.9">خدمة التعرف على الصوت في هاتفك (عادة خدمة جوجل) قد ترسل الصوت إلى خارج الجهاز، وقد لا تعمل بدون إنترنت. هي تحوّل كلامك إلى كلمات فقط، ولا تصحّح التجويد ولا النطق، وقد تخطئ في بعض الكلمات. الكتابة تبقى متاحة دائما.</div><div class="row" style="gap:8px;margin-top:8px"><button class="btn sp" id="mok">موافق، شغّل المايك</button><button class="btn alt sp" id="mno">لا، سأكتب</button></div></div></div>';
  $('#mok').onclick=function(){S.micOk=1;save();$('#hmodal').innerHTML='';go2()};$('#mno').onclick=function(){$('#hmodal').innerHTML=''}}};

// ---------- v3 features
function phoneOff(d){return -new Date(d.getFullYear(),d.getMonth(),d.getDate(),12).getTimezoneOffset()/60}
function lastDow(y,m,dow){var d=new Date(Date.UTC(y,m+1,0));while(d.getUTCDay()!==dow)d.setUTCDate(d.getUTCDate()-1);return d.getUTCDate()}
function egDst(d){var y=d.getFullYear(),s=new Date(y,3,lastDow(y,3,5)),e=new Date(y,9,lastDow(y,9,4),23,59,59);return d>=s&&d<=e}
function inEgypt(){return S.city.lat>22&&S.city.lat<31.7&&S.city.lon>24.6&&S.city.lon<36}
function tzFor(d){if(S.city.tz){var o=Prayer.tzOffset(S.city.tz,d);if(!isNaN(o))return o}if(S.dst!=='phone'&&inEgypt())return 2+(egDst(d)?1:0);return phoneOff(d)}
function pDate(d,h){return new Date(Prayer.toDate(d,h).getTime()+(phoneOff(d)-tzFor(d))*36e5)}
window.__eg={egDst:egDst,lastDow:lastDow};
function nrm(s){return String(s).replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,'').replace(/[إأآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي')}
function applyTheme(){if(S.theme==='black')S.theme='dark';document.documentElement.className=S.theme&&S.theme!=='dark'?'th-'+S.theme:'';document.documentElement.style.setProperty('--qlh',S.lh||2.3)}
function loadJs(src,cb,eb){var sc=document.createElement('script');sc.src=src;sc.onload=cb;sc.onerror=function(){if(eb)eb();else toast('تعذّر تحميل البيانات')};document.head.appendChild(sc)}
// search
var NV=null;
VIEWS.search=function(v){v.innerHTML='<input type="text" id="sq" placeholder="اكتب كلمة أو أكثر من القرآن الكريم" autocomplete="off"><div class="lvl" id="sc" style="margin:6px 0">البحث بدون تشكيل، ولا يشترط تطابق الهمزات والتاء المربوطة.</div><div id="sr"></div>';
 var t=null;
 function run(){var q=nrm($('#sq').value).trim().split(/\s+/).filter(Boolean),out=$('#sr');if(!q.length){out.innerHTML='';$('#sc').textContent='';return}
  if(!NV){NV=VERSES.map(function(vs){return vs.map(nrm)})}
  var res=[],tot=0;for(var s=0;s<114;s++){var a=NV[s];for(var i=0;i<a.length;i++){var ok=true;for(var k=0;k<q.length;k++){if(a[i].indexOf(q[k])<0){ok=false;break}}if(ok){tot++;if(res.length<60)res.push([s+1,i+1])}}}
  $('#sc').textContent=tot?('عدد النتائج: '+ar(tot)+(tot>60?' (يعرض أول ٦٠)':'')):'لا نتائج';
  var h='';res.forEach(function(r){h+='<div class="card sres" data-s="'+r[0]+'" data-a="'+r[1]+'"><div class="dk" style="font-size:21px;line-height:2.1">'+VERSES[r[0]-1][r[1]-1]+'</div><div class="lvl">سورة '+SURAHS[r[0]-1].name+'، الآية '+ar(r[1])+'</div></div>'});
  out.innerHTML=h;Array.prototype.forEach.call(out.querySelectorAll('.sres'),function(e){e.onclick=function(){go('reader',{s:+e.dataset.s,a:+e.dataset.a})}})}
 $('#sq').oninput=function(){clearTimeout(t);t=setTimeout(run,350)}};
// memorization
VIEWS.memo=function(v,a){a=a||{};var st=S.memo||(S.memo={s:1,f:1,t:7,rep:5,lv:1});
 if(!a.on){var h='<div class="card"><h3>وضع الحفظ بالتكرار</h3><div class="lvl" style="line-height:1.9">اختر السورة والآيات وعدد التكرار. تُكرَّر كل آية العدد المحدد ثم تنتقل للتالية. يمكنك إخفاء بعض الكلمات لاختبار حفظك.</div></div><div class="card"><select id="ms">';
  SURAHS.forEach(function(s){h+='<option value="'+s.n+'"'+(s.n===st.s?' selected':'')+'>'+ar(s.n)+' · '+s.name+'</option>'});
  h+='</select><div class="row" style="margin-top:8px"><span class="lvl">من آية</span><input type="number" id="mf" min="1" value="'+st.f+'" style="width:80px"><span class="lvl">إلى</span><input type="number" id="mt" min="1" value="'+st.t+'" style="width:80px"></div><div class="lvl" style="margin-top:8px">عدد التكرار لكل آية</div><div>';
  [3,5,10,20].forEach(function(n){h+='<span class="chip '+(st.rep===n?'on':'')+'" data-r="'+n+'">'+ar(n)+'</span>'});
  h+='</div><div class="lvl" style="margin-top:8px">إخفاء الكلمات</div><div>';[[0,'بدون'],[1,'بعضها'],[2,'أغلبها'],[3,'كلها']].forEach(function(x){h+='<span class="chip '+(st.lv===x[0]?'on':'')+'" data-l="'+x[0]+'">'+x[1]+'</span>'});
  h+='</div><div class="lvl" style="margin-top:12px;line-height:1.8">الاستماع بصوت الشيخ محمود خليل الحصري، آية بآية (تسجيلات everyayah.com). حمّل المقطع مرة واحدة فيعمل بدون إنترنت، وحجم الآية نحو ٠٫١ إلى ٠٫٥ ميجا.</div><div class="row" style="gap:8px;margin-top:6px"><button class="btn alt sm" id="hzd">حمّل المقطع</button><button class="btn alt sm" id="hzx">حذف المقطع</button></div><div class="lvl" id="hzs" style="margin-top:6px"></div><button class="btn" id="mgo" style="margin-top:10px;width:100%">ابدأ</button></div>';v.innerHTML=h;
  function rd(){st.s=+$('#ms').value;var c=SURAHS[st.s-1].cnt;st.f=Math.max(1,Math.min(c,+$('#mf').value||1));st.t=Math.max(st.f,Math.min(c,+$('#mt').value||st.f));save()}
  $('#ms').onchange=function(){st.f=1;st.t=Math.min(7,SURAHS[+this.value-1].cnt);rd();render()};
  Array.prototype.forEach.call(v.querySelectorAll('[data-r]'),function(e){e.onclick=function(){rd();st.rep=+e.dataset.r;save();render()}});
  Array.prototype.forEach.call(v.querySelectorAll('[data-l]'),function(e){e.onclick=function(){rd();st.lv=+e.dataset.l;save();render()}});
  function hzStatus(){var e=$('#hzs');if(!e)return;var tot=st.t-st.f+1,got=0,left=tot;if(tot<1){e.textContent='';return}for(var i=st.f;i<=st.t;i++){(function(i){hzHave(st.s,i,function(y){if(y)got++;left--;if(left===0&&$('#hzs'))$('#hzs').textContent='المحمّل من المقطع: '+ar(got)+' من '+ar(tot)+' آية'})})(i)}}
 $('#hzd').onclick=function(){rd();var s=st.s,ok=0,bad=0,left=st.t-st.f+1;if(left<1)return;toast('جارٍ تحميل المقطع');for(var i=st.f;i<=st.t;i++){(function(i){hzDown(s,i,function(y){if(y)ok++;else bad++;left--;if(left===0){toast(bad?'تم تحميل '+ar(ok)+' وتعذّر '+ar(bad):'تم تحميل المقطع');hzStatus()}})})(i)}};
 $('#hzx').onclick=function(){rd();if(!confirm('حذف تسجيلات المقطع من الجهاز؟'))return;var s=st.s;for(var i=st.f;i<=st.t;i++){(function(i){try{if(N&&N.deleteAudio)N.deleteAudio('hifz',hzKey(s,i));else if(window.caches)caches.open(WC).then(function(c){return c.delete(hzUrl(s,i))})}catch(e){}})(i)}setTimeout(hzStatus,400);toast('تم حذف تسجيلات المقطع')};
 hzStatus();
$('#mgo').onclick=function(){rd();cur.a={on:1,i:st.f,c:0};render()};return}
 var n=a.i,c=a.c,txt=VERSES[st.s-1][n-1],ws=txt.split(' '),hid={};
 if(st.lv){ws.forEach(function(w,k){var m=st.lv===1?3:st.lv===2?3:1;var hide=st.lv===3||(st.lv===1?(k%3===1):(k%3!==0));if(hide)hid[k]=1})}
 var h='<div class="card"><div class="row"><span class="lvl sp">سورة '+SURAHS[st.s-1].name+' · الآية '+ar(n)+' من '+ar(st.t)+'</span><span class="gold">'+ar(c)+' / '+ar(st.rep)+'</span></div><div class="bar" style="margin-top:6px"><i style="width:'+((n-st.f)/(st.t-st.f+1)*100)+'%"></i></div></div><div class="card"><div class="q" id="mq" style="font-size:'+S.fs+'px">';
 ws.forEach(function(w,k){h+=hid[k]?'<span class="mh" data-k="'+k+'" data-w="'+esc(w)+'">▁▁▁</span> ':w+' '});
 h+=' <span class="n">﴿'+ar(n)+'﴾</span></div></div><div class="row" style="gap:8px"><button class="btn sp" id="mc">كرّرتها</button><button class="btn alt" id="hzp">استمع للآية</button><button class="btn alt" id="mx">إنهاء</button></div><div class="lvl" style="margin-top:8px">اضغط على ▁▁▁ لإظهار الكلمة.</div>';
 v.innerHTML=h;
 Array.prototype.forEach.call(v.querySelectorAll('.mh'),function(e){e.onclick=function(){e.textContent=e.dataset.w;e.className=''}});
 $('#hzp').onclick=function(){hzPlay(st.s,n)};
 $('#mx').onclick=function(){hzPlayN=null;try{AU.pause()}catch(e){}cur.a={};render()};
 $('#mc').onclick=function(){hzPlayN=null;try{AU.pause()}catch(e){}c++;if(c>=st.rep){if(n>=st.t){toast('أتممت المقطع، بارك الله فيك');day().read+=0;cur.a={};render();return}cur.a={on:1,i:n+1,c:0}}else cur.a={on:1,i:n,c:c};render()}};
// names of Allah
VIEWS.names=function(v,a){if(!window.NAMES){loadJs('names.js',function(){render()});v.innerHTML='<div class="lvl">جارٍ التحميل…</div>';return}
 if(a&&a.i!=null){var x=NAMES[a.i];$('#title').textContent=x.n;v.innerHTML='<div class="card"><h3 style="color:var(--gold);font-size:24px;font-family:QF,serif">'+esc(x.n)+'</h3></div><div class="card"><div class="lvl" style="color:#fff;font-size:16px;line-height:2">'+esc(x.m)+'</div></div><div class="card"><div class="gt" style="margin:0;border:0;padding:0;white-space:pre-line">'+esc(x.e)+'</div><div class="ts">'+NSRC+'</div></div>';return}
 var h='<div class="lvl" style="margin-bottom:8px;line-height:1.9">أسماء الله الحسنى مع شرحها كما وردت في كتاب «شرح أسماء الله الحسنى في ضوء الكتاب والسنة» للدكتور سعيد بن علي القحطاني، منقولة حرفياً دون تغيير.</div><div class="list">';
 NAMES.forEach(function(x,i){h+='<div class="it" data-i="'+i+'"><div class="num">'+ar(i+1)+'</div><div class="nm"><span style="font-family:QF,serif;font-size:22px;color:var(--gold)">'+esc(x.n)+'</span><small>'+esc(x.m).slice(0,70)+'</small></div></div>'});
 v.innerHTML=h+'</div>';Array.prototype.forEach.call(v.querySelectorAll('.it'),function(e){e.onclick=function(){go('names',{i:+e.dataset.i})}})};
var NSRC='المصدر: «شرح أسماء الله الحسنى في ضوء الكتاب والسنة»، د. سعيد بن علي بن وهف القحطاني، عبر قاعدة بيانات rn0x/Names_Of_Allah_Json (رخصة MIT على قاعدة البيانات).';
// duas
// hijri
function hij(d){try{var p=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'numeric',year:'numeric'}).formatToParts(d),o={};p.forEach(function(x){o[x.type]=+x.value});if(o.day&&o.month)return o}catch(e){}return null}
var HM=['محرم','صفر','ربيع الأول','ربيع الآخر','جمادى الأولى','جمادى الآخرة','رجب','شعبان','رمضان','شوال','ذو القعدة','ذو الحجة'];
var OCC=[[1,1,'رأس السنة الهجرية'],[1,10,'يوم عاشوراء'],[3,12,'المولد النبوي (التاريخ عند أهل السنة)'],[8,15,'ليلة النصف من شعبان'],[9,1,'أول رمضان'],[9,27,'ليلة القدر (التاريخ المذكور عند أهل السنة)'],[10,1,'عيد الفطر'],[12,9,'يوم عرفة'],[12,10,'عيد الأضحى']];
VIEWS.hijri=function(v){var now=new Date(),t=hij(now);if(!t){v.innerHTML='<div class="card"><div class="lvl">هذا الجهاز لا يدعم حساب التقويم الهجري.</div></div>';return}
 var h='<div class="card"><h3>اليوم</h3><div class="big-n" style="font-size:30px">'+ar(t.day)+' '+HM[t.month-1]+' '+ar(t.year)+'</div><div class="lvl" style="text-align:center">'+DAYN[now.getDay()]+' '+ar(now.getDate())+'/'+ar(now.getMonth()+1)+'/'+ar(now.getFullYear())+' م</div></div><div class="card"><h3>المناسبات القادمة</h3>';
 var list=[];for(var i=0;i<420;i++){var d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+i),x=hij(d);OCC.forEach(function(o){if(x.month===o[0]&&x.day===o[1])list.push([d,o[2],i,x.year])})}
 list.forEach(function(e){h+='<div class="pt"><span>'+e[1]+'<small class="lvl" style="display:block">'+ar(e[3])+' هـ</small></span><span style="direction:rtl;text-align:left">'+DAYN[e[0].getDay()]+' '+ar(e[0].getDate())+'/'+ar(e[0].getMonth()+1)+'<small class="lvl" style="display:block">'+(e[2]===0?'اليوم':'بعد '+ar(e[2])+' يوم')+'</small></span></div>'});
 h+='</div><div class="lvl" style="line-height:1.9">التاريخ الهجري محسوب بتقويم أم القرى (Umm al-Qura) داخل الجهاز. الأوائل في مصر تعلنها دار الإفتاء بالرؤية، وقد تختلف بيوم. قائمة المناسبات ودلالاتها من «List of observances set by the Islamic calendar» (ويكيبيديا، رخصة CC BY-SA 4.0). لم نضف مناسبات غير مذكورة فيها.</div>';
 v.innerHTML=h+'<h3 style="margin:16px 0 8px;color:var(--g2)">أعمال وأدعية المواسم</h3><div id="sea"></div>';VIEWS.seasons($('#sea'))};
// Ramadan imsakiyah (computed locally from the app's prayer times)
VIEWS.ramadan=function(v){var d=new Date();d=new Date(d.getFullYear(),d.getMonth(),d.getDate());var x=hij(d),n=0;
 if(!x){v.innerHTML='<div class="card">تعذّر حساب التقويم الهجري على هذا الجهاز.</div>';return}
 if(x.month===9){while(x&&x.month===9&&n<31){d=new Date(d.getFullYear(),d.getMonth(),d.getDate()-1);x=hij(d);n++}d=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1)}
 else{n=0;while(n<420){d=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1);x=hij(d);n++;if(x&&x.month===9)break}}
 var hy=hij(d).year,h='<div class="card"><h3>إمساكية رمضان '+ar(hy)+' هـ</h3><div class="lvl" style="line-height:1.9">المدينة: '+esc(S.city.n)+' · طريقة الحساب: كما في إعدادات الصلاة. المواقيت محسوبة داخل التطبيق دون إنترنت. قد يختلف بدء الشهر يوما عن إعلان دار الإفتاء أو الرؤية في بلدك، فتأكد منه.</div></div><div class="card"><div class="row" style="font-weight:700;border-bottom:1px solid #1b2c20;padding-bottom:6px"><span style="width:34px">يوم</span><span class="sp">التاريخ</span><span style="width:70px">الفجر</span><span style="width:70px">المغرب</span></div>';
 var today=new Date();today=new Date(today.getFullYear(),today.getMonth(),today.getDate()).getTime();
 for(var i=0;i<30;i++){var dd=new Date(d.getFullYear(),d.getMonth(),d.getDate()+i),hh=hij(dd);if(!hh||hh.month!==9)break;var t=timesFor(dd);
  h+='<div class="row ramrow" style="padding:6px 0;border-bottom:1px solid #14201a'+(dd.getTime()===today?';color:var(--g2);font-weight:700':'')+'"><span style="width:34px">'+ar(hh.day)+'</span><span class="sp">'+ar(dd.getDate())+'/'+ar(dd.getMonth()+1)+'/'+ar(dd.getFullYear())+'</span><span style="width:70px">'+Prayer.fmt(t.fajr)+'</span><span style="width:70px">'+Prayer.fmt(t.maghrib)+'</span></div>'}
 v.innerHTML=h+'</div>'};

// rating: sent through Web3Forms to the developer's inbox. Sends only stars, comment, app version, platform.
VIEWS.rate=function(v){var done=RT.st==='done';
 if(done){v.innerHTML='<div class="card"><h3>قيّم سِراج</h3><div class="lvl gold" style="line-height:1.9">شكراً لك، سبق أن أرسلت تقييمك. جزاك الله خيراً.</div></div>';return}
 var h='<div class="card"><h3>قيّم سِراج</h3><div class="lvl" style="line-height:1.9">اختر عدد النجوم، وإن شئت اكتب ملاحظة. يُرسل فقط: عدد النجوم، وملاحظتك إن كتبتها، ورقم إصدار التطبيق ونوعه (أندرويد أو ويب). لا يُرسل رقم هاتفك ولا اسمك ولا أي بيانات أخرى. يلزم اتصال بالإنترنت للإرسال.</div>';
 h+=rateStarsHtml()+'<textarea id="rc" rows="4" maxlength="1000" placeholder="ملاحظتك (اختياري)"></textarea><div class="lvl" id="rmsg" style="margin-top:8px;line-height:1.8"></div><button class="btn" id="rsend" style="width:100%;margin-top:10px">أرسل التقييم</button></div>';
 v.innerHTML=h;
 Array.prototype.forEach.call(v.querySelectorAll('[data-s]'),function(e){e.onclick=function(){rateStars=+e.dataset.s;var c=$('#rc').value;render();$('#rc').value=c}});
 $('#rsend').onclick=function(){if(rateBusy)return;if(!rateStars){$('#rmsg').textContent='اختر عدد النجوم أولاً.';return}
  var b=$('#rsend'),m=$('#rmsg');rateBusy=1;b.disabled=true;b.textContent='جارٍ الإرسال...';m.textContent='';
  var ctl=window.AbortController?new AbortController():null,tm=setTimeout(function(){if(ctl)ctl.abort()},15000);
  var body={access_key:RATE_KEY,subject:'تقييم سِراج: '+rateStars+'/5',from_name:'تطبيق سِراج',stars:rateStars+'/5',comment:$('#rc').value.trim()||'(بدون ملاحظة)',app_version:String(window.APP_V||''),platform:N?'Android APK':'Web'};
  function fail(t){clearTimeout(tm);rateBusy=0;b.disabled=false;b.textContent='أرسل التقييم';m.style.color='#ff8a80';m.textContent=t}
  fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(body),signal:ctl?ctl.signal:undefined})
  .then(function(r){return r.json().then(function(j){return{ok:r.ok,j:j}})})
  .then(function(x){if(x.ok&&x.j&&x.j.success){clearTimeout(tm);rateBusy=0;RT.st='done';S.rt=RT;save();rateStars=0;
    v.innerHTML='<div class="card"><h3>تم الإرسال</h3><div class="lvl gold" style="line-height:1.9">وصل تقييمك. جزاك الله خيراً.</div></div>'}
   else fail('تعذّر الإرسال: '+((x.j&&x.j.message)||'خطأ من الخدمة')+'. حاول لاحقاً.')})
  .catch(function(){fail('تعذّر الإرسال. تأكد من اتصالك بالإنترنت وأعد المحاولة. لم يُرسل شيء.')})}};
// settings
VIEWS.settings=function(v){var h='<div class="card"><h3>المظهر</h3><div>';[['dark','داكن'],['sepia','ورقي فاتح']].forEach(function(x){h+='<span class="chip '+((S.theme||'dark')===x[0]?'on':'')+'" data-th="'+x[0]+'">'+x[1]+'</span>'});
 h+='</div><div class="lvl" style="margin-top:8px">حجم خط القرآن: '+ar(S.fs)+'</div><div class="row"><button class="btn alt sm" id="f1">أصغر</button><button class="btn alt sm" id="f2">أكبر</button></div><div class="row" style="margin-top:10px"><div class="sp">إبقاء الشاشة مضاءة أثناء القراءة</div><div class="chk '+(S.awake?'on':'')+'" id="aw">'+(S.awake?'✓':'')+'</div></div></div>';
 var pre=S.pre||0;h+='<div class="card"><h3>التذكيرات</h3><h4 class="sub">الأذان</h4><div class="row"><div class="sp">صوت الأذان عند التنبيه</div><div class="chk '+(S.adhan?'on':'')+'" id="ad">'+(S.adhan?'✓':'')+'</div></div><div class="lvl" style="margin-top:6px;line-height:1.8">يعمل داخل التطبيق بعد تثبيت الإصدار الجديد من الـAPK. التسجيل: «The Adhan» بصوت Atcovi، رخصة CC BY-SA 4.0 (commons.wikimedia.org). أذان الفجر فيه ما هو مسجّل فقط.</div><h4 class="sub">قبل الصلاة</h4><div class="row"><span class="lvl sp">تذكير قبل كل صلاة مفعّلة بـ</span><select id="pre" style="width:140px"><option value="0"'+(pre?'':' selected')+'>بدون</option><option value="10"'+(pre==10?' selected':'')+'>١٠ دقائق</option><option value="15"'+(pre==15?' selected':'')+'>١٥ دقيقة</option><option value="30"'+(pre==30?' selected':'')+'>٣٠ دقيقة</option></select></div><div class="lvl" style="margin-top:6px;line-height:1.8">يُرسل لكل صلاة فعّلتها في صفحة الصلاة. يعمل في تطبيق الأندرويد فقط.</div>';
 var r=S.remind||{on:0,h:8,m:0};
 h+='<h4 class="sub">تذكير يومي بآية أو حديث أو دعاء</h4><div class="row"><div class="sp">تفعيل التذكير</div><div class="chk '+(r.on?'on':'')+'" id="rm">'+(r.on?'✓':'')+'</div></div><div class="row" style="margin-top:8px"><span class="lvl">الوقت</span><input type="time" id="rt" value="'+(r.h<10?'0':'')+r.h+':'+(r.m<10?'0':'')+r.m+'" style="width:130px"></div><div class="lvl" style="margin-top:6px;line-height:1.8">النص حرفي من القرآن (نص تنزيل) أو الأربعين النووية أو الأدعية الموثقة في التطبيق. يظهر مصدره مع الإشعار.</div>';
 h+=salCard()+'</div>';
 h+='<div class="card"><h3>التوقيت الصيفي</h3><select id="dst"><option value="auto"'+(S.dst==='phone'?'':' selected')+'>تلقائي (قاعدة مصر الحالية داخل التطبيق)</option><option value="phone"'+(S.dst==='phone'?' selected':'')+'>حسب ساعة الهاتف فقط</option></select><div class="lvl" style="margin-top:6px;line-height:1.8">مصر تطبّق التوقيت الصيفي من آخر جمعة في أبريل حتى آخر خميس في أكتوبر. بعض الهواتف القديمة لا تعرف هذه القاعدة، لذلك التطبيق يطبقها بنفسه داخل مصر ولا يعتمد على بيانات الهاتف.</div></div>';
 h+='<div class="card"><h3>إحصاء مجهول</h3><div class="row"><div class="sp">المساعدة في عدّ المستخدمين دون أي بيانات شخصية</div><div class="chk '+(S.nocnt?'':'on')+'" id="cn">'+(S.nocnt?'':'\u2713')+'</div></div><div class="lvl" style="margin-top:6px;line-height:1.8">يُرسل اسم عدّاد فقط (نوع النسخة والتاريخ)، دون اسم ولا رقم ولا معرّف. التفاصيل في صفحة المصادر والتراخيص.</div></div>';
 v.innerHTML=h;
 Array.prototype.forEach.call(v.querySelectorAll('[data-th]'),function(e){e.onclick=function(){S.theme=e.dataset.th;save();applyTheme();render()}});
 $('#f1').onclick=function(){S.fs=Math.max(18,S.fs-2);save();render()};$('#f2').onclick=function(){S.fs=Math.min(48,S.fs+2);save();render()};
 $('#cn').onclick=function(){S.nocnt=S.nocnt?0:1;save();render()};
 $('#aw').onclick=function(){S.awake=S.awake?0:1;save();render()};
 $('#pre').onchange=function(){S.pre=+this.value;save();scheduleAlarms();if(S.pre&&!N)toast('التنبيهات تعمل داخل تطبيق الأندرويد فقط')};
 $('#ad').onclick=function(){S.adhan=S.adhan?0:1;save();scheduleAlarms();render()};
 $('#rm').onclick=function(){S.remind=S.remind||{on:0,h:8,m:0};S.remind.on=S.remind.on?0:1;save();scheduleAlarms();render();if(S.remind.on&&!N)toast('التنبيهات تعمل داخل تطبيق الأندرويد فقط')};
 $('#rt').onchange=function(){var p=this.value.split(':');S.remind=S.remind||{on:0};S.remind.h=+p[0];S.remind.m=+p[1];save();scheduleAlarms()};
 salBind();
 $('#dst').onchange=function(){S.dst=this.value;save();scheduleAlarms();toast('تم الحفظ')}};
// reminder pool: only verbatim texts already verified in the app
function remPool(){var p=[];HADITH.forEach(function(h){if(h.t.length<=300)p.push({k:'حديث',t:h.t,s:'الأربعون النووية، الحديث '+h.n})});
 ADHKAR.forEach(function(c){c.items.forEach(function(it){if(it.quran&&it.t.length<=260)p.push({k:'آية',t:it.t,s:it.src})})});
 DUAS.forEach(function(c){c.items.forEach(function(it){if(it.t.length<=220)p.push({k:'دعاء',t:it.t,s:c.name})})});return p}
function remAlarms(now){var r=S.remind;if(!r||!r.on)return[];var P=remPool(),out=[],doy=Math.floor((now-new Date(new Date(now).getFullYear(),0,0))/864e5);
 for(var off=0;off<14;off++){var d=new Date(),t=new Date(d.getFullYear(),d.getMonth(),d.getDate()+off,r.h,r.m,0).getTime();if(t<=now)continue;var it=P[(doy+off*7)%P.length];out.push({t:t,title:'سِراج · '+it.k,body:it.t+'\n'+it.s,ch:'rem'})}return out}

// salawat periodic reminder (verbatim texts only: Tanzil 33:56 and the verified hadith in the adhkar data)
function salPool(){var p=[];try{var q=VERSES[32][55];if(q)p.push({t:q,s:'سورة الأحزاب، الآية 56 (نص تنزيل)'})}catch(e){}
 ADHKAR.forEach(function(c){if(c.id==='k106')c.items.forEach(function(it){var m=/ورد في (.+?) \(رقم (\d+)/.exec(it.src||'');if(it.t.length<=300)p.push({t:it.t,s:m?m[1]+'، رقم '+m[2]:c.name})})});return p}
function salCard(){var q=S.sal||{on:0};
 return '<h4 class="sub">تذكير بالصلاة على النبي</h4><div class="row"><div class="sp">تفعيل التذكير</div><div class="chk '+(q.on?'on':'')+'" id="sl">'+(q.on?'✓':'')+'</div></div><div class="lvl" style="margin-top:6px;line-height:1.8">صوت الصلاة على النبي (تسجيل صوتي من علي ياسر) كل ١٠ دقائق على مدار الساعة، ليلاً ونهاراً، دون نص، وإشعار صغير يختفي وحده. المدة ثابتة ولا تُغيَّر. سيرنّ ليلاً أيضاً، فأوقفه من هنا أو اجعل الهاتف صامتاً أو على «عدم الإزعاج» إن أردت الهدوء. يعمل في تطبيق الأندرويد فقط ويتجدد تلقائياً بعد إعادة تشغيل الهاتف. يستهلك قليلاً من البطارية لأنه منبّه واحد كل ١٠ دقائق، وقد يتأخر قليلاً في وضع توفير الطاقة. إن أوقفت التطبيق بالقوة أو منعت الإشعارات أو كان الهاتف صامتاً فلن يُسمع.</div><div class="row" style="margin-top:8px;gap:8px"><button class="btn sp" id="slt">جرّب الصوت الآن</button><button class="btn alt sp" id="sls">إعدادات صوت الإشعار</button></div><div class="lvl" id="sli" style="margin-top:6px;line-height:1.8"></div>'}
function salDiag(fire){var o=$('#sli');if(!N||!N.salTest||!N.salInfo){o.textContent=N?'هذه الميزة تحتاج النسخة الأحدث من التطبيق (APK).':'الاختبار متاح في تطبيق الأندرويد فقط.';return}
 try{if(fire)N.salTest()}catch(e){}var r={};String(N.salInfo()).split(';').forEach(function(x){var k=x.split('=');r[k[0]]=k[1]});var m=[];
 if(r.enabled==='no')m.push('الإشعارات مغلقة لتطبيق سِراج. فعّلها من إعدادات الهاتف.');
 if(r.ringer&&r.ringer!=='normal')m.push('الهاتف على وضع '+(r.ringer==='vibrate'?'الاهتزاز':'الصامت')+'، لذلك لن يُسمع صوت. ارفع الجرس من زر الصوت.');
 if(r.dnd&&r.dnd!=='1'&&r.dnd!=='0')m.push('وضع عدم الإزعاج يعمل وقد يمنع الصوت.');
 var v=(r.vol||'').split('/');if(v[0]==='0')m.push('صوت الإشعارات في الهاتف صفر.');
 if(r.sound==='no')m.push('صوت قناة التذكير مغلق في إعدادات الإشعارات. اضغط «إعدادات صوت الإشعار» واختر صوتا.');
 if(r.chan&&r.chan!=='-'&&+r.chan<3)m.push('أهمية القناة منخفضة في إعدادات الإشعارات وقد تُكتم.');
 o.textContent=(fire?'أُرسل إشعار تجريبي الآن. ':'')+(m.length?m.join(' '):'لا أرى ما يمنع الصوت في إعدادات الهاتف. إن لم تسمعه فافتح «إعدادات صوت الإشعار».')+' ['+r.ringer+' · '+r.dnd+' · '+r.vol+' · '+r.chan+' · '+r.sound+']'}
function salBind(){var q=function(){S.sal=S.sal||{on:0,e:60,a:8,b:22};return S.sal};
 $('#slt').onclick=function(){salDiag(1)};$('#sls').onclick=function(){if(N&&N.salSettings)N.salSettings();else toast('يحتاج تطبيق الأندرويد الأحدث')};
 $('#sl').onclick=function(){q().on=q().on?0:1;save();scheduleAlarms();render();if(S.sal.on&&!N)toast('التنبيهات تعمل داخل تطبيق الأندرويد فقط')};
}
function salAlarms(now){var q=S.sal;if(!q||!q.on)return[];var P=salPool();if(!P.length)return[];var out=[],n=0,a=q.a*60,b=q.b*60;if(b<=a)b+=1440;
 for(var off=0;off<7;off++){for(var m=a;m<=b;m+=q.e){var d=new Date(),t=new Date(d.getFullYear(),d.getMonth(),d.getDate()+off,0,m,17).getTime();if(t<=now)continue;var it=P[n++%P.length];out.push({t:t,title:'صلِّ على النبي ﷺ',body:it.t+'\n'+it.s,ch:'sal'})}}return out}

// merged memorization entry: repeat mode + test mode
VIEWS.hifz=function(v,a){var m=S.hz==='htest'?'htest':'memo';
 v.innerHTML='<div class="row" style="gap:8px;margin-bottom:8px"><button class="btn sp '+(m==='memo'?'':'alt')+'" data-m="memo">التكرار</button><button class="btn sp '+(m==='htest'?'':'alt')+'" data-m="htest">الاختبار</button></div><div id="hz"></div>';
 Array.prototype.forEach.call(v.querySelectorAll('[data-m]'),function(e){e.onclick=function(){S.hz=e.dataset.m;save();cur.a={};render()}});
 VIEWS[m]($('#hz'),a);$('#title').textContent='الحفظ'};
// ---------- v34 additions
function hzN(){return day().hz||0}
function gOk(kind,x){return kind==='read'?(x.read||0)>=S.target:(x.hz||0)>=(S.hzg||5)}
function gStreak(kind){var n=0,dd=new Date();for(var i=0;i<60;i++){var x=S.days[key(new Date(dd.getFullYear(),dd.getMonth(),dd.getDate()-i))];if(x&&gOk(kind,x))n++;else if(i>0)break}
 var b=S['best_'+kind]||0;if(n>b){S['best_'+kind]=n;save()}return n}
VIEWS.goals=function(v){var d=day(),h='';
 [['read','القراءة','آية اليوم',d.read||0,S.target,[10,20,50,100,200]],['hz','الحفظ','جولة تكرار اليوم',d.hz||0,S.hzg||5,[3,5,10,20,40]]].forEach(function(g){
  var cnt=g[3],goal=g[4],pc=Math.min(100,Math.round(cnt*100/goal));
  h+='<div class="card"><h3>هدف '+g[1]+'</h3><div class="big-n">'+ar(cnt)+' / '+ar(goal)+'</div><div class="bar"><i style="width:'+pc+'%"></i></div>'+
  '<div class="row" style="margin-top:8px"><div class="sp gold">السلسلة الحالية: '+ar(gStreak(g[0]))+' يوم</div><div class="lvl">أفضل سلسلة: '+ar(S['best_'+g[0]]||0)+'</div></div><div style="margin-top:6px">';
  g[5].forEach(function(x){h+='<span class="chip '+(goal===x?'on':'')+'" data-g="'+g[0]+'" data-v="'+x+'">'+ar(x)+'</span>'});
  h+='</div></div>'});
 var left=Math.max(0,TOTAL-S.ptr),dl=S.khd||30,per=Math.ceil(left/dl);
 h+='<div class="card"><h3>خطة الختمة</h3><div class="lvl">ختمات مكتملة: '+ar(S.khatmas)+' · المتبقي من الختمة الحالية: '+ar(left)+' آية</div><div style="margin-top:6px">';
 [[7,'أسبوع'],[15,'١٥ يوماً'],[30,'شهر'],[60,'شهران'],[90,'ثلاثة أشهر']].forEach(function(x){h+='<span class="chip '+(dl===x[0]?'on':'')+'" data-k="'+x[0]+'">'+x[1]+'</span>'});
 h+='</div><div class="gold" style="margin-top:8px">لتختم في المدة المختارة اقرأ كل يوم نحو '+ar(per)+' آية.</div><button class="btn alt sm" id="gt" style="margin-top:8px">اجعل هدف القراءة اليومي بهذا العدد</button></div>'+
 '<div class="lvl" style="line-height:1.9">الأهداف والسلاسل محفوظة على جهازك فقط، دون حساب ودون إنترنت. تُحتسب آيات القراءة من القارئ، وجولات الحفظ من زر «كرّرتها» في قسم الحفظ.</div>';
 v.innerHTML=h;
 Array.prototype.forEach.call(v.querySelectorAll('[data-g]'),function(e){e.onclick=function(){if(e.dataset.g==='read')S.target=+e.dataset.v;else S.hzg=+e.dataset.v;save();render()}});
 Array.prototype.forEach.call(v.querySelectorAll('[data-k]'),function(e){e.onclick=function(){S.khd=+e.dataset.k;save();render()}});
 $('#gt').onclick=function(){S.target=Math.min(500,per);save();toast('تم ضبط الهدف');render()}};
VIEWS.hajj=function(v){v.innerHTML='<div class="card"><div class="lvl" style="line-height:1.9">أدعية وأذكار المناسك في الحج والعمرة، منقولة حرفياً من كتب الحديث المذكورة تحت كل نص. لا يتضمن التطبيق شرحاً لخطوات المناسك.</div></div><div id="hj"><div class="lvl">جارٍ التحميل…</div></div>';
 function draw(){var h='';window.HAJJ.forEach(function(x){h+='<div class="card"><h3>'+x.h+'</h3><div class="dk">'+esc(x.t.replace(/\{/g,'﴿').replace(/\}/g,'﴾')).replace(/\n/g,'<br>')+'</div><div class="src" style="margin-top:6px">المصدر: '+x.s+'</div></div>'});$('#hj').innerHTML=h}
 if(window.HAJJ)return draw();var s=document.createElement('script');s.src='hajj.js';s.onload=draw;s.onerror=function(){$('#hj').innerHTML='<div class="lvl">تعذّر التحميل</div>'};document.head.appendChild(s)};
VIEWS.hsearch=function(v){v.innerHTML='<div class="card"><input type="text" id="hq2" placeholder="ابحث في الأربعين النووية" style="width:100%;box-sizing:border-box"></div><div id="hr2"></div>';
 var q=$('#hq2');q.oninput=function(){var w=nrm(q.value.trim());if(w.length<2){$('#hr2').innerHTML='';return}var r=[];
  for(var i=0;i<HADITH.length&&r.length<30;i++)if(nrm(HADITH[i].t).indexOf(w)>=0)r.push(i);
  $('#hr2').innerHTML=r.length?'<div class="list">'+r.map(function(i){var t=HADITH[i].t;return '<div class="it" data-j="'+i+'"><div class="num">'+ar(HADITH[i].n)+'</div><div class="nm" style="font-size:14px">'+esc(t.slice(0,90))+'…</div></div>'}).join('')+'</div>':'<div class="lvl">لا توجد نتائج</div>';
  Array.prototype.forEach.call($('#hr2').querySelectorAll('[data-j]'),function(e){e.onclick=function(){go('hadith',{i:+e.dataset.j})}})}};
VIEWS.backup=function(v){v.innerHTML='<div class="card"><h3>نسخة احتياطية</h3><div class="lvl" style="line-height:1.9">انسخ النص الظاهر واحفظه في مكان آمن (رسالة لنفسك مثلاً). عند تغيير الهاتف الصقه في الخانة الثانية.</div><textarea id="bk" readonly style="width:100%;height:110px;margin-top:8px;box-sizing:border-box;background:var(--card2);color:var(--tx);border:1px solid #28402f;border-radius:8px;font-size:11px;direction:ltr"></textarea><div class="row" style="gap:8px;margin-top:8px"><button class="btn sp" id="bc">نسخ</button><button class="btn alt sp" id="bs">مشاركة</button></div></div><div class="card"><h3>استعادة</h3><textarea id="bi" placeholder="الصق النسخة هنا" style="width:100%;height:90px;box-sizing:border-box;background:var(--card2);color:var(--tx);border:1px solid #28402f;border-radius:8px;font-size:11px;direction:ltr"></textarea><button class="btn sp" id="br" style="margin-top:8px;width:100%">استعادة</button><div class="lvl" style="margin-top:6px;line-height:1.8">تستبدل الاستعادة التقدم الحالي على هذا الجهاز. لا يُحفظ شيء خارج جهازك.</div></div>';
 var txt='SIRAJ1:'+JSON.stringify(S);$('#bk').value=txt;
 $('#bc').onclick=function(){var t=$('#bk');t.removeAttribute('readonly');t.select();try{document.execCommand('copy');toast('تم النسخ')}catch(e){toast('حدّد النص وانسخه يدوياً')}t.setAttribute('readonly','')};
 $('#bs').onclick=function(){if(N&&N.share)N.share(txt);else toast('المشاركة داخل تطبيق الأندرويد')};
 $('#br').onclick=function(){var t=$('#bi').value.trim();if(t.indexOf('SIRAJ1:')!==0){toast('النص ليس نسخة سِراج');return}
  try{var o=JSON.parse(t.slice(7));if(!o||typeof o.days!=='object'||!o.city)throw 0;if(!confirm('استبدال التقدم الحالي بالنسخة؟'))return;S=Object.assign({},DEF,o);save();applyTheme();scheduleAlarms();toast('تمت الاستعادة');go('home')}catch(e){toast('النسخة تالفة أو غير مكتملة')}}};
Object.assign(TT,{goals:'الأهداف والسلاسل',hajj:'الحج والعمرة',hsearch:'البحث في الأحاديث',backup:'نسخ احتياطي'});
// more menu
(function(){var m=VIEWS.more;VIEWS.more=function(v){m(v);var add=[['goals','الأهداف والسلاسل والختمة'],['hajj','أدعية الحج والعمرة'],['hsearch','البحث في الأحاديث'],['backup','نسخ احتياطي واستعادة']],h='';
 add.forEach(function(x){h+='<div class="card row" data-go="'+x[0]+'"><span class="sp" style="font-size:17px">'+x[1]+'</span><span>›</span></div>'});
 var d=document.createElement('div');d.innerHTML=h;var f=v.querySelector('[data-go="settings"]');Array.prototype.slice.call(d.children).forEach(function(c){v.insertBefore(c,f);c.onclick=function(){go(c.dataset.go)}})}})();
// hijri correction
(function(){var o=hij;hij=function(d){if(S.hj)d=new Date(d.getTime()+S.hj*864e5);return o(d)}})();
// memorisation counter
(function(){var o=VIEWS.memo;if(!o)return;VIEWS.memo=function(v,a){o(v,a);var b=$('#mc');if(b){var f=b.onclick;b.onclick=function(){var d=day();d.hz=(d.hz||0)+1;save();f.call(this)}}}})();
// reader translation
(function(){var o=VIEWS.reader;VIEWS.reader=function(v,a){o(v,a);var fm=$('#fm');if(!fm)return;var tr=S.tr||'';
 var b=document.createElement('button');b.className='btn alt sm';b.id='trb';b.textContent=tr==='P'?'Pickthall':tr==='Y'?'Yusuf Ali':'ترجمة';b.style.margin='0 4px';fm.parentNode.insertBefore(b,fm);
 b.onclick=function(){S.tr=tr===''?'P':tr==='P'?'Y':'';save();render()};
 if(!tr)return;var q=$('#qt');q.classList.add('trm');var s=a.s;
 function fill(){var T=window.TR[tr+s];if(!T)return;Array.prototype.forEach.call(q.querySelectorAll('.v'),function(e){var i=+e.dataset.a-1;if(T[i]){var t=document.createElement('div');t.className='tr';t.dir='ltr';t.textContent=T[i];e.appendChild(t)}})}
 window.TR=window.TR||{};if(window.TR[tr+s])return fill();var sc=document.createElement('script');sc.src='tr'+tr+'/'+s+'.js';sc.onload=fill;document.head.appendChild(sc)}})();
// audio: bulk download, delete all, sleep timer
var bq=[];function bnext(){var r=S.reciter;while(bq.length){var n=bq.shift();if(hv(r,n)||dl[r+'_'+n])continue;dl[r+'_'+n]={p:0,state:'prog'};if(cur&&cur.n==='audio')btn(n);N.download(r,n,surl(r,n));return}}
(function(){var od=window.onDl;window.onDl=function(r,n,p,st){od(r,n,p,st);if(r!=='hifz'&&st!=='prog'&&bq.length)bnext()}})();
var slpT=null,slpEnd=0;
function slpSet(min){clearTimeout(slpT);slpT=null;slpEnd=0;if(!min)return;slpEnd=Date.now()+min*6e4;
 slpT=setTimeout(function(){var vol=1,iv=setInterval(function(){vol-=0.1;if(vol<=0){clearInterval(iv);try{AU.pause();AU.volume=1}catch(e){}slpT=null;slpEnd=0;return}try{AU.volume=vol}catch(e){}},800)},min*6e4)}
(function(){var o=VIEWS.audio;VIEWS.audio=function(v,a){o(v,a);var r=S.reciter,cnt=0;for(var n=1;n<=114;n++)if(hv(r,n))cnt++;
 var h='<div class="card" id="v34a"><h3>تحميل ومؤقّت النوم</h3><div class="lvl">المحمّل لهذا القارئ: '+ar(cnt)+' سورة. حجم السورة من نصف ميجا إلى ستين تقريباً، فاختر ما تحتاجه فقط.</div>';
 if(N&&N.download)h+='<div class="row" style="gap:8px;margin-top:8px"><button class="btn alt sp" id="b1">تحميل جزء عمّ</button><button class="btn alt sp" id="b2">تحميل الكهف ويس والملك</button></div><div class="row" style="gap:8px;margin-top:8px"><button class="btn alt sp" id="b3">إيقاف قائمة التحميل</button><button class="btn alt sp" id="b4">حذف كل ما حُمّل</button></div>';
 h+='<div class="lvl" style="margin-top:10px">مؤقّت النوم للتلاوة'+(slpEnd?' · يعمل الآن':'')+'</div><div>';
 [[15,'١٥ دقيقة'],[30,'٣٠ دقيقة'],[60,'ساعة'],[0,'إلغاء']].forEach(function(x){h+='<span class="chip" data-sl="'+x[0]+'">'+x[1]+'</span>'});
 h+='</div></div>';var c=document.createElement('div');c.innerHTML=h;v.insertBefore(c.firstChild,v.firstChild.nextSibling);
 function q(list){bq=list.slice();bnext();toast('بدأ التحميل واحدة تلو الأخرى')}
 var b;if(b=$('#b1'))b.onclick=function(){var l=[];for(var i=78;i<=114;i++)l.push(i);q(l)};
 if(b=$('#b2'))b.onclick=function(){q([18,36,67])};
 if(b=$('#b3'))b.onclick=function(){bq=[];toast('أُوقفت القائمة بعد التحميل الجاري')};
 if(b=$('#b4'))b.onclick=function(){if(!confirm('حذف كل سور هذا القارئ من الجهاز؟'))return;bq=[];for(var i=1;i<=114;i++)if(hv(r,i))try{N.deleteAudio(r,i)}catch(e){}loadHave();render()};
 Array.prototype.forEach.call(v.querySelectorAll('[data-sl]'),function(e){e.onclick=function(){slpSet(+e.dataset.sl);toast(+e.dataset.sl?'سيتوقف التشغيل بعد المدة':'أُلغي المؤقّت');render()}})}})();
// adhkar reminders (morning/evening)
function adkAlarms(now){var a=S.adk;if(!a)return[];var out=[];[['m','أذكار الصباح'],['e','أذكار المساء']].forEach(function(k){var r=a[k[0]];if(!r||!r.on)return;
 for(var off=0;off<14;off++){var d=new Date(),t=new Date(d.getFullYear(),d.getMonth(),d.getDate()+off,r.h,r.m,0).getTime();if(t>now)out.push({t:t,title:'سِراج',body:'حان وقت '+k[1],ch:'rem'})}});return out}
function pushWidget(){if(!N||!N.setWidget)return;try{var keys=['fajr','dhuhr','asr','maghrib','isha'],arr=[];
 for(var off=0;off<4;off++){var d=new Date();d=new Date(d.getFullYear(),d.getMonth(),d.getDate()+off);var t=timesFor(d);keys.forEach(function(k){arr.push({t:pDate(d,t[k]).getTime(),n:PN[k],s:ar(Prayer.fmt(t[k]))})})}
 N.setWidget(JSON.stringify({city:S.city.n,t:arr}))}catch(e){}}
(function(){var o=scheduleAlarms;scheduleAlarms=function(){pushWidget();if(!N||!N.setAlarms)return;
 var rf=remAlarms;remAlarms=function(n){return rf(n).concat(adkAlarms(n))};try{o()}finally{remAlarms=rf}}})();
// settings additions
(function(){var o=VIEWS.settings;VIEWS.settings=function(v){o(v);
 var a=S.adk=S.adk||{m:{on:0,h:5,m:30},e:{on:0,h:17,m:30}},hj=S.hj||0,lh=S.lh||2.3;
 function tm(r){return (r.h<10?'0':'')+r.h+':'+(r.m<10?'0':'')+r.m}
 var h='<div class="card"><h3>المظهر الليلي والخط</h3><div class="lvl">وضع العرض</div><div>';
 [['dark','داكن'],['amoled','أسود تام'],['night','ليلي دافئ'],['sepia','ورقي فاتح']].forEach(function(x){h+='<span class="chip '+((S.theme||'dark')===x[0]?'on':'')+'" data-th2="'+x[0]+'">'+x[1]+'</span>'});
 h+='</div><div class="lvl" style="margin-top:8px">تباعد أسطر القرآن</div><div>';
 [[2,'ضيّق'],[2.3,'عادي'],[2.7,'واسع'],[3.1,'أوسع']].forEach(function(x){h+='<span class="chip '+(lh===x[0]?'on':'')+'" data-lh="'+x[0]+'">'+x[1]+'</span>'});
 h+='</div></div><div class="card"><h3>ترجمة القرآن</h3><div class="lvl" style="line-height:1.9">القراءة بالعربية دائماً. الترجمة اختيارية تظهر تحت كل آية من زر «ترجمة» في شاشة القراءة.</div><div>';
 [['','بدون'],['P','Pickthall'],['Y','Yusuf Ali']].forEach(function(x){h+='<span class="chip '+((S.tr||'')===x[0]?'on':'')+'" data-tr="'+x[0]+'">'+x[1]+'</span>'});
 h+='</div></div><div class="card"><h3>تصحيح التاريخ الهجري</h3><div class="row"><button class="btn alt sm" id="hj1">−</button><div class="sp gold" style="text-align:center">'+(hj?(hj>0?'+':'−')+ar(Math.abs(hj))+' يوم':'بدون تصحيح')+'</div><button class="btn alt sm" id="hj2">+</button></div><div class="lvl" style="margin-top:6px">يُطبّق على التاريخ والمناسبات في التقويم الهجري.</div></div>'+
 '<div class="card"><h3>تذكير الأذكار</h3>';
 [['m','أذكار الصباح'],['e','أذكار المساء']].forEach(function(k){var r=a[k[0]];h+='<div class="row" style="padding:6px 0"><div class="sp">'+k[1]+'</div><input type="time" data-at="'+k[0]+'" value="'+tm(r)+'" style="width:120px"><div class="chk '+(r.on?'on':'')+'" data-ak="'+k[0]+'" style="margin-right:8px">'+(r.on?'✓':'')+'</div></div>'});
 h+='<div class="lvl">يعمل داخل تطبيق الأندرويد دون إنترنت.</div></div>'+
 '<div class="card"><h3>أداة الشاشة الرئيسية</h3><div class="lvl" style="line-height:1.9">من الشاشة الرئيسية للهاتف: اضغط مطولاً على مكان فارغ ثم «الأدوات» (Widgets) ثم اختر «سِراج · الصلاة القادمة». تعرض الصلاة القادمة ووقتها وتتحدّث دون فتح التطبيق.</div></div>';
 var d=document.createElement('div');d.innerHTML=h;var f=v.firstChild;Array.prototype.slice.call(d.children).reverse().forEach(function(c){v.insertBefore(c,f);f=c});
 Array.prototype.forEach.call(v.querySelectorAll('[data-th]'),function(e){e.parentNode.removeChild(e)});
 Array.prototype.forEach.call(v.querySelectorAll('[data-th2]'),function(e){e.onclick=function(){S.theme=e.dataset.th2;save();applyTheme();render()}});
 Array.prototype.forEach.call(v.querySelectorAll('[data-lh]'),function(e){e.onclick=function(){S.lh=+e.dataset.lh;save();applyTheme();render()}});
 Array.prototype.forEach.call(v.querySelectorAll('[data-tr]'),function(e){e.onclick=function(){S.tr=e.dataset.tr;save();render()}});
 $('#hj1').onclick=function(){S.hj=Math.max(-3,(S.hj||0)-1);save();render()};$('#hj2').onclick=function(){S.hj=Math.min(3,(S.hj||0)+1);save();render()};
 Array.prototype.forEach.call(v.querySelectorAll('[data-ak]'),function(e){e.onclick=function(){a[e.dataset.ak].on=a[e.dataset.ak].on?0:1;save();scheduleAlarms();render();if(a[e.dataset.ak].on&&!N)toast('التنبيهات تعمل داخل تطبيق الأندرويد فقط')}});
 Array.prototype.forEach.call(v.querySelectorAll('[data-at]'),function(e){e.onchange=function(){var p=this.value.split(':');a[e.dataset.at].h=+p[0];a[e.dataset.at].m=+p[1];save();scheduleAlarms()}})}})();
// ---------- v35: notifications, sharing, search
var PK5=['fajr','dhuhr','asr','maghrib','isha'];
function sndCh(k){var m=(S.snd&&S.snd[k])||(S.adhan?'adhan':'beep');return m==='adhan'?'adhan':m==='vib'?'vib':'prayer'}
function prArr(days){var arr=[];for(var off=0;off<days;off++){var d=new Date();d=new Date(d.getFullYear(),d.getMonth(),d.getDate()+off);var t=timesFor(d);PK5.forEach(function(k){arr.push({t:pDate(d,t[k]).getTime(),k:k,n:PN[k],s:ar(Prayer.fmt(t[k]))})})}return arr}
function atT(d,h,m){return new Date(d.getFullYear(),d.getMonth(),d.getDate(),h,m,0).getTime()}
function hdIdx(d){var doy=Math.floor((d-new Date(d.getFullYear(),0,0))/864e5);return doy%HADITH.length}
function noFast(h){return !h||h.month===9||(h.month===10&&h.day===1)||(h.month===12&&h.day>=10&&h.day<=13)}
function xAlarms(now){var out=[];S.x=S.x||{};var X=S.x,DW=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
 function add(t,body,ch){if(t>now)out.push({t:t,title:'سِراج',body:body,ch:ch||'rem'})}
 var days=10;
 for(var off=0;off<days;off++){var d=new Date();d=new Date(d.getFullYear(),d.getMonth(),d.getDate()+off);var t=timesFor(d),H=hij(d);
  if(X.iq){PK5.forEach(function(k){if(S.alerts[k])add(pDate(d,t[k]).getTime()+X.iq*6e4,'مضت '+ar(X.iq)+' دقيقة على أذان '+PN[k]+'. استعد للصلاة.','prayer')})}
  if(S.dnd&&S.dnd.on){PK5.forEach(function(k){var p=pDate(d,t[k]).getTime()+S.dnd.a*6e4;add(p,'','dndon');add(p+S.dnd.d*6e4,'','dndoff')})}
  if(X.jm&&d.getDay()===5)add(atT(d,X.jmh||8,0),'اليوم الجمعة. تذكير بقراءة سورة الكهف.');
  if(X.fs){var tm=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1),th=hij(tm),dw=tm.getDay(),msg=[];
   if(!noFast(th)){if(X.fm&&(dw===1||dw===4))msg.push('غداً '+DW[dw]+'. تذكير بنية الصيام.');if(X.fw&&th&&th.day>=13&&th.day<=15)msg.push('غداً من الأيام البيض ('+ar(th.day)+' '+HM[th.month-1]+').')}
   if(msg.length)add(atT(d,X.fsh||20,0),msg.join('\n'))}
  if(X.dh)add(pDate(d,t.sunrise).getTime()+(X.dha||20)*6e4,'تذكير بصلاة الضحى.');
  if(X.wt)add(atT(d,X.wth||22,0),'تذكير بصلاة الوتر.');
  if(X.hs){var hh=HADITH[hdIdx(d)];if(hh.t.length<=300)add(atT(d,X.hsh||9,0),hh.t+'\nالأربعون النووية، الحديث '+ar(hh.n))}
  if(X.rz&&H&&H.month===9){add(pDate(d,t.fajr).getTime()-(X.rzs||30)*6e4,'السحور: بقي '+ar(X.rzs||30)+' دقيقة على الفجر.');add(pDate(d,t.maghrib).getTime(),'حان موعد الإفطار.','prayer')}
  if(X.dj&&H&&H.month===12&&H.day<=10){add(atT(d,X.djh||8,0),H.day===9?'اليوم يوم عرفة.':H.day===10?'اليوم يوم النحر. عيدكم مبارك.':'اليوم '+ar(H.day)+' من ذي الحجة.')}}
 if(S.stk){var a=prArr(days+1);for(var i=0;i<a.length-1;i++)if(a[i].t+1000>now)out.push({t:a[i].t+1000,title:'الصلاة القادمة: '+a[i+1].n,body:a[i+1].s+' · '+S.city.n,ch:'sticky'})}
 return out}
(function(){var o=adkAlarms;adkAlarms=function(n){return o(n).concat(xAlarms(n))}})();
function stickyNow(){if(!N||!N.sticky)return;try{if(!S.stk){N.sticky('','');return}var a=prArr(2),now=Date.now();for(var i=0;i<a.length;i++)if(a[i].t>now){N.sticky('الصلاة القادمة: '+a[i].n,a[i].s+' · '+S.city.n);return}}catch(e){}}
(function(){var o=scheduleAlarms;scheduleAlarms=function(){o();stickyNow()}})();
// notification settings view
VIEWS.notif=function(v){S.x=S.x||{};var X=S.x,h='',dnd=S.dnd=S.dnd||{on:0,a:3,d:15};
 function row(label,key,extra){return '<div class="row" style="padding:7px 0"><div class="sp">'+label+'</div>'+(extra||'')+'<div class="chk '+(X[key]?'on':'')+'" data-x="'+key+'" style="margin-right:8px">'+(X[key]?'✓':'')+'</div></div>'}
 function tin(id,hv){return '<input type="time" data-t="'+id+'" value="'+(hv<10?'0':'')+hv+':00" style="width:112px">'}
 function chips(key,vals,cur,fmt){var s='';vals.forEach(function(x){s+='<span class="chip '+(cur===x?'on':'')+'" data-c="'+key+'" data-v="'+x+'">'+fmt(x)+'</span>'});return s}
 h+='<div class="card"><h3>صوت التنبيه لكل صلاة</h3><div class="lvl" style="line-height:1.8">اختر لكل صلاة: الأذان أو نغمة الهاتف أو اهتزاز فقط. التفعيل والإيقاف من قسم الصلاة.</div>';
 PK5.forEach(function(k){var cur=(S.snd&&S.snd[k])||(S.adhan?'adhan':'beep');h+='<div style="padding:6px 0"><div class="gold">'+PN[k]+'</div>';[['adhan','الأذان'],['beep','نغمة'],['vib','اهتزاز']].forEach(function(x){h+='<span class="chip '+(cur===x[0]?'on':'')+'" data-s="'+k+'" data-v="'+x[0]+'">'+x[1]+'</span>'});h+='</div>'});
 h+='<div class="lvl">قد لا يتغيّر صوت قناة سبق إنشاؤها على أندرويد ٨ فما فوق إلا بعد إلغاء تثبيت التطبيق. هذه القنوات جديدة فتعمل مباشرة.</div></div>';
 h+='<div class="card"><h3>تنبيهات إضافية</h3>'+'<div class="gold" style="padding:4px 0">الإقامة: تنبيه بعد الأذان بـ</div><div>'+chips('iq',[0,10,15,20,25],X.iq||0,function(x){return x?ar(x)+' د':'بدون'})+'</div>';
 h+=row('صلاة الجمعة وسورة الكهف','jm',tin('jmh',X.jmh||8));
 h+=row('تذكير الصيام','fs',tin('fsh',X.fsh||20))+'<div class="lvl">يُرسَل مساء اليوم السابق.</div>'+row('الاثنين والخميس','fm')+row('الأيام البيض','fw');
 h+=row('صلاة الضحى','dh')+row('صلاة الوتر','wt',tin('wth',X.wth||22))+row('حديث اليوم من الأربعين النووية','hs',tin('hsh',X.hsh||9));
 h+=row('رمضان: السحور والإفطار','rz')+'<div>'+chips('rzs',[15,30,45,60],X.rzs||30,function(x){return ar(x)+' د قبل الفجر'})+'</div>';
 h+=row('العشر الأوائل من ذي الحجة ويوم عرفة','dj',tin('djh',X.djh||8))+'</div>';
 h+='<div class="card"><h3>إشعار دائم بالصلاة القادمة</h3>'+row('إظهار الصلاة القادمة في الإشعارات','stk')+'<div class="lvl" style="line-height:1.8">يتحدّث عند كل أذان. إن أغلقت الهاتف أو أعدت تشغيله فيظهر آخر تحديث حتى الأذان التالي.</div></div>';
 var ok=false;try{ok=!!(N&&N.dndOk&&N.dndOk())}catch(e){}
 h+='<div class="card"><h3>كتم الهاتف وقت الصلاة</h3><div class="lvl" style="line-height:1.9">يتطلب إذناً من إعدادات أندرويد: «الوصول إلى عدم الإزعاج». يبدأ الكتم بعد الأذان بدقائق ثم يعود الصوت تلقائياً. يبقى المنبّه يعمل.</div>';
 if(!N)h+='<div class="lvl">يعمل داخل تطبيق الأندرويد فقط.</div>';
 else{h+='<div class="row" style="margin-top:6px"><div class="sp">الإذن: '+(ok?'ممنوح':'غير ممنوح')+'</div><button class="btn alt sm" id="dg">'+(ok?'إدارة الإذن':'منح الإذن')+'</button></div>';
  h+='<div class="row" style="padding:7px 0"><div class="sp">تفعيل الكتم</div><div class="chk '+(dnd.on?'on':'')+'" id="dn">'+(dnd.on?'✓':'')+'</div></div><div class="lvl">يبدأ بعد الأذان بـ</div><div>'+chips('da',[0,3,5,10],dnd.a,function(x){return ar(x)+' د'})+'</div><div class="lvl">مدة الكتم</div><div>'+chips('dd',[10,15,20,30,45],dnd.d,function(x){return ar(x)+' د'})+'</div><button class="btn alt sm" id="dr" style="margin-top:8px">إعادة الصوت الآن</button>'}
 h+='</div><div class="lvl" style="line-height:1.9;margin-bottom:10px">زر «غفوة ١٠ دقائق» يظهر في كل إشعار. التنبيهات تُجدول لعدة أيام قادمة وتتجدّد كلما فتحت التطبيق، فافتحه مرة كل أسبوع على الأقل.</div>';
 v.innerHTML=h;
 function R(){save();scheduleAlarms();render()}
 Array.prototype.forEach.call(v.querySelectorAll('[data-x]'),function(e){e.onclick=function(){var k=e.dataset.x;X[k]=X[k]?0:1;if(k==='fs'&&X.fs&&!X.fm&&!X.fw){X.fm=1;X.fw=1}R();if(!N)toast('التنبيهات تعمل داخل تطبيق الأندرويد فقط')}});
 Array.prototype.forEach.call(v.querySelectorAll('[data-t]'),function(e){e.onchange=function(){X[e.dataset.t]=+this.value.split(':')[0];R()}});
 Array.prototype.forEach.call(v.querySelectorAll('[data-c]'),function(e){e.onclick=function(){var k=e.dataset.c,x=+e.dataset.v;if(k==='da')dnd.a=x;else if(k==='dd')dnd.d=x;else X[k]=x;R()}});
 Array.prototype.forEach.call(v.querySelectorAll('[data-s]'),function(e){e.onclick=function(){S.snd=S.snd||{};S.snd[e.dataset.s]=e.dataset.v;R()}});
 if($('#dg'))$('#dg').onclick=function(){try{N.dndSettings()}catch(e){}};
 if($('#dn'))$('#dn').onclick=function(){if(!dnd.on&&!(N.dndOk&&N.dndOk())){toast('امنح الإذن أولاً');try{N.dndSettings()}catch(e){}return}dnd.on=dnd.on?0:1;if(!dnd.on)try{N.dndRestore()}catch(e){}R()};
 if($('#dr'))$('#dr').onclick=function(){try{N.dndRestore()}catch(e){}toast('أُعيد الصوت')}};
// iqama chip highlight uses X.iq; row toggle for iqama shows state via chips
TT.notif='التنبيهات المتقدمة';TT.sharer='مشاركة آيات';
// ayah text without tashkeel when chosen (diacritics only, spelling unchanged)
function ntx(t){if(!S.nt)return t;return t.replace(/﴿([^﴾]*)﴾/g,function(m,x){return '﴿'+x.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g,'')+'﴾'})}
(function(){var c=copyText,s=shareText,sc=shareCard;copyText=function(t){c(ntx(t))};shareText=function(t){s(ntx(t))};shareCard=function(t,r){sc(S.nt?t.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g,''):t,r)}})();
// reader: ayah image card button reusing shareCard
(function(){var o=VIEWS.reader;VIEWS.reader=function(v,a){o(v,a);var sb=$('#sb');if(!sb)return;var chk=function(){var r=sb.querySelector('.sabrow'),b4=$('#ba4');if(!r||!b4||$('#ba4i'))return;
  var s=a.s,n=(v.querySelector('.v.sel')||{dataset:{}}).dataset.a;var bt=document.createElement('button');bt.className='sab';bt.id='ba4i';bt.innerHTML='<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="9" cy="10.5" r="1.6"/><path d="M4 17l5-4.5 4 3 3-2.5 4 3.5"/></svg><span>بطاقة</span>';
  b4.parentNode.insertBefore(bt,b4.nextSibling);bt.onclick=function(){var q=v.querySelector('.v.sel');if(!q)return;var i=+q.dataset.a;shareCard('﴿'+VERSES[a.s-1][i-1]+'﴾','سورة '+SURAHS[a.s-1].name+'، الآية '+ar(i)+' · نص القرآن: مشروع تنزيل (tanzil.net)')}};
 var mo=new MutationObserver(chk);mo.observe(sb,{childList:true});chk()}})();
// share a range of ayat as text
VIEWS.sharer=function(v){var st=S.sr||(S.sr={s:1,f:1,t:5});
 var h='<div class="card"><h3>مشاركة آيات كنص</h3><select id="rs">';SURAHS.forEach(function(s){h+='<option value="'+s.n+'"'+(s.n===st.s?' selected':'')+'>'+ar(s.n)+' · '+s.name+'</option>'});
 var L=VERSES[st.s-1].length;h+='</select><div class="row" style="gap:8px;margin-top:8px"><span>من</span><input type="number" id="rf" min="1" max="'+L+'" value="'+st.f+'" style="width:80px"><span>إلى</span><input type="number" id="rt2" min="1" max="'+L+'" value="'+st.t+'" style="width:80px"></div><div class="lvl" style="margin-top:6px">حتى ٣٠ آية في المرة.</div><div class="row" style="gap:8px;margin-top:8px"><button class="btn sp" id="rsh">مشاركة</button><button class="btn alt sp" id="rcp">نسخ</button></div></div>';
 v.innerHTML=h;
 function build(){var s=+$('#rs').value,L=VERSES[s-1].length,f=Math.max(1,Math.min(L,+$('#rf').value||1)),t=Math.max(f,Math.min(L,+$('#rt2').value||f));if(t-f>29)t=f+29;S.sr={s:s,f:f,t:t};save();
  var o='';for(var i=f;i<=t;i++)o+=VERSES[s-1][i-1]+' ﴿'+ar(i)+'﴾ ';return '﴿'+o.trim()+'﴾\n[سورة '+SURAHS[s-1].name+': '+ar(f)+(t>f?'-'+ar(t):'')+']\nنص القرآن: مشروع تنزيل (tanzil.net)'}
 $('#rs').onchange=function(){S.sr={s:+this.value,f:1,t:Math.min(5,VERSES[+this.value-1].length)};save();render()};
 $('#rsh').onclick=function(){shareText(build())};$('#rcp').onclick=function(){copyText(build())}};
// search: mode chips, ayah number, tafsir, adhkar/duas, history
(function(){var o=VIEWS.search;VIEWS.search=function(v){o(v);var inp=$('#sq'),base=inp.oninput,mode=S.sm||'q',out=$('#sr'),cnt=$('#sc'),tk=0;
 var bar=document.createElement('div');bar.innerHTML=[['q','القرآن'],['t','التفسير'],['a','الأذكار والأدعية']].map(function(x){return '<span class="chip '+(mode===x[0]?'on':'')+'" data-m="'+x[0]+'">'+x[1]+'</span>'}).join('')+'<div id="shh"></div>';
 v.insertBefore(bar,inp.nextSibling);
 function hist(){var hs=S.sh||[],e=$('#shh');e.innerHTML=hs.length&&!inp.value?'<div class="lvl" style="margin:4px 0">آخر ما بحثت عنه</div>'+hs.map(function(x,i){return '<span class="chip" data-h="'+i+'">'+esc(x)+'</span>'}).join('')+'<span class="chip" data-hc="1">مسح</span>':'';
  Array.prototype.forEach.call(e.querySelectorAll('[data-h]'),function(c){c.onclick=function(){inp.value=S.sh[+c.dataset.h];go2()}});var cl=e.querySelector('[data-hc]');if(cl)cl.onclick=function(){S.sh=[];save();hist()}}
 function keep(q){q=q.trim();if(q.length<2)return;S.sh=(S.sh||[]).filter(function(x){return x!==q});S.sh.unshift(q);S.sh=S.sh.slice(0,8);save()}
 function ayahNo(q){var t=q.replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)}).trim(),m=t.match(/^(\d{1,3})\s*[:\/\-،.]\s*(\d{1,3})$/);if(!m)return null;var s=+m[1],a=+m[2];if(s<1||s>114||a<1||a>VERSES[s-1].length)return null;return[s,a]}
 function go2(){var q=inp.value;hist();tk++;var my=tk;
  if(!q.trim()){out.innerHTML='';cnt.textContent='';return}
  var an=ayahNo(q);if(an){keep(q);go('reader',{s:an[0],a:an[1]});return}
  if(mode==='q'){base.call(inp);return}
  if(mode==='a'){var w=nrm(q).trim().split(/\s+/).filter(Boolean),res=[];
   ADHKAR.forEach(function(c){c.items.forEach(function(it){if(res.length<60&&w.every(function(k){return nrm(it.t).indexOf(k)>=0}))res.push([c.name||c.title||'الأذكار',it.t,it.src])})});
   DUAS.forEach(function(c){c.items.forEach(function(it){if(res.length<60&&w.every(function(k){return nrm(it.t).indexOf(k)>=0}))res.push([c.name,it.t,it.src||''])})});
   cnt.textContent=res.length?'عدد النتائج: '+ar(res.length):'لا نتائج';out.innerHTML=res.map(function(r){return '<div class="card"><div class="dk" style="font-size:20px;line-height:2">'+esc(r[1])+'</div><div class="lvl">'+esc(r[0])+'</div></div>'}).join('');keep(q);return}
  if(mode==='t'){var w2=nrm(q).trim().split(/\s+/).filter(Boolean),res2=[],s=1;cnt.textContent='جارٍ البحث في التفسير…';out.innerHTML='';
   (function step(){if(my!==tk)return;if(s>114||res2.length>=40){cnt.textContent=res2.length?'عدد النتائج: '+ar(res2.length)+(res2.length>=40?' (يعرض أول ٤٠)':''):'لا نتائج';keep(q);return}
    var cs=s++;loadTf(cs,function(){if(my!==tk)return;var T=window.TF[cs];for(var i=0;i<T.length&&res2.length<40;i++){var tx=nrm(T[i]);if(w2.every(function(k){return tx.indexOf(k)>=0})){res2.push([cs,i+1]);var p=T[i],at=nrm(p).indexOf(w2[0]),sn=p.slice(Math.max(0,at-40),at+90);
      out.insertAdjacentHTML('beforeend','<div class="card sres" data-s="'+cs+'" data-a="'+(i+1)+'"><div class="dk" style="font-size:17px;line-height:2">…'+esc(sn)+'…</div><div class="lvl">سورة '+SURAHS[cs-1].name+'، تفسير الآية '+ar(i+1)+'</div></div>')}}
     cnt.textContent='جارٍ البحث… '+ar(res2.length);setTimeout(step,0)})})();return}}
 inp.oninput=function(){clearTimeout(inp._t);inp._t=setTimeout(go2,400)};
 inp.onkeydown=function(e){if(e.key==='Enter'){keep(inp.value)}};
 out.addEventListener('click',function(e){var c=e.target;while(c&&c!==out&&!c.dataset.a)c=c.parentNode;if(c&&c.dataset&&c.dataset.a){keep(inp.value);go('reader',{s:+c.dataset.s,a:+c.dataset.a})}});
 Array.prototype.forEach.call(bar.querySelectorAll('[data-m]'),function(c){c.onclick=function(){S.sm=c.dataset.m;save();render()}});
 inp.placeholder=mode==='q'?'كلمة من القرآن أو رقم مثل ٢:٢٥٥':mode==='t'?'كلمة في التفسير':'كلمة في الأذكار والأدعية';hist()}})();
// more menu entries
(function(){var m=VIEWS.more;VIEWS.more=function(v){m(v);var add=[['notif','التنبيهات المتقدمة'],['sharer','مشاركة آيات كنص']],h='';add.forEach(function(x){h+='<div class="card row" data-go="'+x[0]+'"><span class="sp" style="font-size:17px">'+x[1]+'</span><span>›</span></div>'});
 var d=document.createElement('div');d.innerHTML=h;var f=v.querySelector('[data-go="settings"]');Array.prototype.slice.call(d.children).forEach(function(c){v.insertBefore(c,f);c.onclick=function(){go(c.dataset.go)}})}})();
// settings: tashkeel copy option
(function(){var o=VIEWS.settings;VIEWS.settings=function(v){o(v);var d=document.createElement('div');d.className='card';d.innerHTML='<h3>نسخ ومشاركة الآيات</h3><div class="row"><div class="sp">إزالة التشكيل من الآية عند النسخ والمشاركة</div><div class="chk '+(S.nt?'on':'')+'" id="ntc">'+(S.nt?'✓':'')+'</div></div><div class="lvl" style="line-height:1.8">تُحذف علامات التشكيل فقط ويبقى الرسم كما هو. النص الأصلي في القراءة لا يتغيّر.</div>';
 v.insertBefore(d,v.firstChild);$('#ntc').onclick=function(){S.nt=S.nt?0:1;save();render()}}})();
// app share card (about screen)
(function(){var o=VIEWS.about;VIEWS.about=function(v){o(v);var d=document.createElement('div');d.className='card';d.innerHTML='<h3>شارك التطبيق</h3><div class="row" style="gap:8px"><button class="btn sp" id="sat">مشاركة كنص</button><button class="btn alt sp" id="sac">مشاركة كبطاقة</button></div>';
 v.insertBefore(d,v.firstChild);var L='https://www.androidhit.de/en/app/siraj-com-siraj-app',T='سِراج | Siraj: تطبيق إسلامي مجاني بلا إعلانات ويعمل بدون إنترنت. من تطوير علي ياسر.';
 $('#sat').onclick=function(){shareText(T+'\n'+L)};$('#sac').onclick=function(){shareCard(T,L)}}})();

// update check (native only; one small request, silent when offline)
window.onUpd=function(t){if(!t)return;var j=null;try{j=JSON.parse(t)}catch(e){return}
 if(!j||!j.v||!j.u)return;var c=window.APP_V||0;if(!(j.v>c))return;
 try{if(localStorage.getItem('updSeen')==String(j.v))return}catch(e){}
 updPrompt(j.u,j.v)};
function updPrompt(u,v){
 var d=document.createElement('div');d.id='updp';
 d.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.72);z-index:9999;display:flex;align-items:flex-end;justify-content:center;padding:16px';
 d.innerHTML='<div style="background:#0d1712;border:1px solid #1f6b45;border-radius:18px;padding:18px;width:100%;max-width:430px;box-shadow:0 12px 40px rgba(0,0,0,.6)">'
  +'<div id="updT" style="font-size:17px;font-weight:700;color:#e9f7ef;margin-bottom:6px"></div>'
  +'<div id="updB" style="font-size:14px;color:#b9d8c6;line-height:1.7;margin-bottom:12px"></div>'
  +'<div id="updBar" style="display:none;height:8px;border-radius:8px;background:#163023;overflow:hidden;margin-bottom:8px"><div id="updFill" style="height:100%;width:0;background:#3fa86a"></div></div>'
  +'<div id="updPct" style="display:none;font-size:13px;color:#8fc7a6;margin-bottom:10px"></div>'
  +'<button id="updGo" class="btn sp" style="width:100%;margin-bottom:8px">تحديث</button>'
  +'<button id="updNo" class="btn alt" style="width:100%">بعدين</button></div>';
 document.body.appendChild(d);
 var st='idle',T=$('#updT'),B=$('#updB'),BAR=$('#updBar'),F=$('#updFill'),PC=$('#updPct'),g=$('#updGo'),n=$('#updNo');
 function say(t,b){T.textContent=t;B.textContent=b}
 function prog(on,p,lab){BAR.style.display=on?'block':'none';PC.style.display=on?'block':'none';if(on){p=Math.max(0,Math.min(100,p));F.style.width=p+'%';PC.textContent=lab||('بيتنزّل… '+ar(p)+'٪')}}
 function go(l,fn){g.textContent=l;g.onclick=fn}
 function openInst(){try{if(N&&N.updInstall)N.updInstall()}catch(e){}}
 function retry(){st='err';say('التحميل ما كمّلش','اتأكد من الإنترنت وجرّب تاني. لو التحميل اتقطع بيكمّل من مكانه.');prog(false);go('إعادة المحاولة',start)}
 function cancel(){try{if(N&&N.updCancel)N.updCancel()}catch(e){}st='idle';say('فيه نسخة أحدث من سِراج','تقدر تحدّث في أي وقت من هنا.');prog(false);go('تحديث',start)}
 function start(){
  st='dl';say('بيتنزّل التحديث','سيب التطبيق مفتوح لحد ما التحميل يخلص. بعدها هتفتح شاشة التثبيت.');prog(true,0);go('إلغاء',cancel);
  try{if(N&&N.updDownload){N.updDownload(u)}else{window.open(u,'_blank');d.remove()}}catch(e){retry()}}
 window.onUpdProg=function(p,s){
  if(s==='prog'||s==='start'){if(st!=='dl'){st='dl';say('بيتنزّل التحديث','سيب التطبيق مفتوح لحد ما التحميل يخلص.');go('إلغاء',cancel)}prog(true,p<0?0:p);return}
  if(s==='done'){st='inst';say('خلص التحميل','بيفتح شاشة التثبيت دلوقتي. دوس «تثبيت» جوه الشاشة.');prog(true,100,'١٠٠٪ · اكتمل التحميل');go('فتح المثبّت',openInst);return}
  if(s==='perm'){st='perm';prog(false);say('محتاج إذن التثبيت','فتحنا إعدادات التطبيق. فعّل «السماح من هذا المصدر»، وارجع، وشاشة التثبيت هتفتح لوحدها.');go('فتح الإعدادات',openInst);return}
  if(s==='install'){st='inst';prog(false);say('شاشة التثبيت اتفتحت','دوس «تثبيت» جوه الشاشة. لو قفلتها، دوس الزرار تحت.');go('فتح المثبّت',openInst);return}
  if(s==='error'){retry()}};
 st='idle';say('فيه نسخة أحدث من سِراج','التحديث هيتنزّل جوه التطبيق، وبعدها هتفتح شاشة التثبيت. دوس «تثبيت» وخلاص.');prog(false);go('تحديث',start);
 n.onclick=function(){try{localStorage.setItem('updSeen',String(v))}catch(e){}d.remove()}}
(function(){if(!(N&&N.checkUpdate))return;
 setTimeout(function(){try{N.checkUpdate('https://zawya-app.github.io/siraj/update.json')}catch(e){}},3000)})();

// init
applyTheme();loadHave();day();updPts();scheduleAlarms();
var _go=go;go=function(n,a,np){if(window.hideTf)hideTf();if(cur&&cur.cleanup){cur.cleanup();cur.cleanup=null}_go(n,a,np)};
window.onBack=(function(old){return function(){if(window.hideTf&&hideTf())return 'true';if(cur&&cur.cleanup){cur.cleanup();cur.cleanup=null}return old()}})(window.onBack);
tab('home');
(function(){var h=location.hash||'';if(h.indexOf('#go=')!==0)return;
 setTimeout(function(){try{var p=decodeURIComponent(h.slice(4)).split(',');go(p[0],p[1]?{s:+p[1],a:+p[2]||1}:undefined)}catch(e){}},700)})();

/* ================= v37 feature pack (merged into app scope) ================= */
var scheduleExtra=null;
function loadJs(src,g,ok,fail){
 if(window[g]){ok();return}
 var s=document.createElement('script');s.src=src;
 s.onload=function(){ok()};s.onerror=function(){if(fail)fail()};
 document.head.appendChild(s)}
/* سِراج — v37 additions (features 2-64 of Ali's list). Loaded after app.js. */
(function(){
var V=window;function F(){if(!S.f||typeof S.f!=='object')S.f={};return S.f}
function q(s,r){return (r||document).querySelector(s)}
function el(id){return document.getElementById(id)}
function h3(t){return '<h3>'+t+'</h3>'}
function T(n,t){TT[n]=t}
function view(n,t,fn){T(n,t);VIEWS[n]=fn}
function wrap(n,fn){var o=VIEWS[n];if(!o)return;VIEWS[n]=function(v,a){o(v,a);try{fn(v,a)}catch(e){}}}
function moreEntry(id,label){return '<div class="card row" data-go="'+id+'"><span class="sp" style="font-size:17px">'+label+'</span><span>›</span></div>'}
function nowMin(){var d=new Date();return d.getHours()*60+d.getMinutes()}
function pad(n){return (n<10?'0':'')+n}
function chime(){try{var C=window.AudioContext||window.webkitAudioContext;if(!C)return;var c=new C(),o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=660;g.gain.value=0.0001;o.connect(g);g.connect(c.destination);o.start();g.gain.exponentialRampToValueAtTime(0.25,c.currentTime+0.05);g.gain.exponentialRampToValueAtTime(0.0001,c.currentTime+1.6);o.stop(c.currentTime+1.7);setTimeout(function(){try{c.close()}catch(e){}},2200)}catch(e){}}

/* ---------- 2 study mode ---------- */
view('study','دراسة الآية',function(v,a){
 a=a||{};var s=a.s||1,n=a.n||1,vs=VERSES[s-1];
 v.innerHTML='<div class="card"><div class="row"><div class="sp gold">'+esc(SURAHS[s-1].name)+' · آية '+ar(n)+'</div><span class="lvl">'+ar(s)+':'+ar(n)+'</span></div>'
  +'<div class="q" style="font-size:'+(S.fs||26)+'px;margin-top:8px">'+vh(s,n-1)+'</div></div>'
  +'<div class="card" id="tfbox">'+h3('التفسير')+'<div class="lvl">جارٍ التحميل…</div></div>'
  +'<div class="card"><h3>ملاحظتي</h3><textarea id="sn" rows="3" style="width:100%">'+esc((F().notes||{})[s+':'+n]||'')+'</textarea><button class="btn sm" id="sv" style="margin-top:6px">حفظ الملاحظة</button></div>'
  +'<div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn alt sm" id="prev">السابقة</button><button class="btn alt sm" id="next">التالية</button><button class="btn alt sm" id="rd">اقرأ في المصحف</button></div>';
 q('#prev').onclick=function(){var p=n>1?[s,n-1]:[s-1,VERSES[s-2]?VERSES[s-2].length:1];cur.a={s:p[0],n:p[1]};render()};
 q('#next').onclick=function(){var p=n<VERSES[s-1].length?[s,n+1]:[s+1,1];cur.a={s:p[0],n:p[1]};render()};
 q('#rd').onclick=function(){go('reader',{s:s,a:n})};
 q('#sv').onclick=function(){var f=F();f.notes=f.notes||{};var t=q('#sn').value.trim();if(t)f.notes[s+':'+n]=t;else delete f.notes[s+':'+n];save();toast('تم الحفظ')};
 loadTf(s,function(){var b=el('tfbox');if(!b)return;var t=(window.TF&&TF[s]&&TF[s][n-1])||'';b.innerHTML=h3('التفسير')+'<div class="hd" style="font-size:15px;line-height:2">'+esc(t)+'</div><div class="src">التفسير الميسر، إعداد مجمع الملك فهد (عبر مشروع تنزيل).</div>'});
});

/* ---------- 3 find an ayah from a phrase ---------- */
view('phrase','بحث بجملة',function(v){
 v.innerHTML='<input type="text" id="pq" placeholder="اكتب جزءاً تتذكره من الآية" autocomplete="off"><div class="lvl" id="pc" style="margin:6px 0">يبحث عن الآيات التي تجتمع فيها كلماتك، ويرتّبها بحسب قرب الكلمات من بعضها.</div><div id="pr"></div>';
 var t=null;q('#pq').oninput=function(){clearTimeout(t);t=setTimeout(run,350)};
 function run(){
  var w=nrm(q('#pq').value).trim().split(/\s+/).filter(Boolean),out=q('#pr');
  if(w.length<2){out.innerHTML='';q('#pc').textContent='اكتب كلمتين على الأقل';return}
  var res=[];
  for(var s=0;s<114;s++){var arr=VERSES[s],nv=null;
   for(var i=0;i<arr.length;i++){var txt=(nv&&nv[i])||nrm(arr[i]);if(!nv){nv=nv||[]}
    var pos=[],ok=true,last=-99;
    for(var k=0;k<w.length;k++){var p=txt.indexOf(w[k]);if(p<0){ok=false;break}pos.push(p)}
    if(ok){var span=Math.max.apply(null,pos)-Math.min.apply(null,pos);res.push([s+1,i+1,span])}}}
  res.sort(function(x,y){return x[2]-y[2]});
  q('#pc').textContent=res.length?'عدد النتائج: '+ar(res.length)+(res.length>40?' (يعرض أول ٤٠)':'')+' — الأقرب أولاً':'لا نتائج';
  out.innerHTML=res.slice(0,40).map(function(r){return '<div class="card" data-s="'+r[0]+'" data-a="'+r[1]+'"><div class="dk" style="font-size:17px;line-height:2">'+esc(VERSES[r[0]-1][r[1]-1].slice(0,180))+'</div><div class="lvl">'+esc(SURAHS[r[0]-1].name)+' · آية '+ar(r[1])+'</div></div>'}).join('');
  Array.prototype.forEach.call(out.querySelectorAll('[data-s]'),function(e){e.onclick=function(){go('study',{s:+e.dataset.s,n:+e.dataset.a})}});
 }
});

/* ---------- 5 topics from tafsir keywords ---------- */
view('topics','الموضوعات',function(v){
 v.innerHTML='<div class="lvl" style="margin-bottom:8px">موضوعات تُجمع من كلمات التفسير الميسر: تختار الموضوع فترى الآيات التي ورد فيها.</div><div id="tg"></div><div id="tr2"></div>';
 loadJs('topics.js','TOPICS',function(){
  var g=q('#tg');g.innerHTML=Object.keys(TOPICS).map(function(k){return '<span class="chip" data-k="'+k+'">'+k+'</span>'}).join(' ');
  Array.prototype.forEach.call(g.querySelectorAll('[data-k]'),function(e){e.onclick=function(){
   var list=TOPICS[e.dataset.k]||[];
   q('#tr2').innerHTML='<div class="card">'+h3(e.dataset.k+' ('+ar(list.length)+')')+list.map(function(r){return '<div class="it" data-s="'+r[0]+'" data-a="'+r[1]+'"><div class="nm" style="font-size:14px;line-height:1.9">'+esc(VERSES[r[0]-1][r[1]-1].slice(0,110))+'…<small>'+esc(SURAHS[r[0]-1].name)+' · آية '+ar(r[1])+'</small></div></div>'}).join('')+'</div>';
   Array.prototype.forEach.call(q('#tr2').querySelectorAll('[data-s]'),function(x){x.onclick=function(){go('study',{s:+x.dataset.s,n:+x.dataset.a})}});
   window.scrollTo(0,0);
  }});
 },function(){q('#tg').innerHTML='<div class="lvl">تعذّر تحميل الموضوعات</div>'});
});

/* ---------- 6 similar ayat (mutashabihat) ---------- */
var MUT=null;
function mutIndex(){
 if(MUT)return MUT;MUT={};var map={};
 for(var s=0;s<114;s++){var arr=VERSES[s];
  for(var i=0;i<arr.length;i++){var w=nrm(arr[i]).split(/\s+/).filter(Boolean);
   if(w.length<4)continue;var seen={};
   for(var k=0;k+3<w.length;k++){var key=w[k]+' '+w[k+1]+' '+w[k+2]+' '+w[k+3];if(seen[key])continue;seen[key]=1;
    if(!map[key])map[key]=[];if(map[key].length<40)map[key].push(s+':'+(i+1))}}}
 Object.keys(map).forEach(function(key){var l=map[key];if(l.length<2)return;for(var a=0;a<l.length;a++){for(var b=a+1;b<l.length&&b<a+6;b++){var x=l[a],y=l[b];if(!MUT[x])MUT[x]={};MUT[x][y]=1}}});
 return MUT}
view('mutash','الآيات المتشابهة',function(v,a){
 a=a||{};v.innerHTML='<input type="text" id="mq" placeholder="اكتب أول كلمات الآية" autocomplete="off"><div class="lvl" style="margin:6px 0">يجد الآيات التي تشترك في أربع كلمات متتابعة، وهي التي يخطئ فيها الحفظ غالباً.</div><div id="mr"></div>';
 var t=null;q('#mq').oninput=function(){clearTimeout(t);t=setTimeout(run,400)};
 function run(){
  var txt=nrm(q('#mq').value).trim();if(txt.split(/\s+/).filter(Boolean).length<4){q('#mr').innerHTML='';return}
  var idx=mutIndex(),out=[];
  Object.keys(idx).forEach(function(ref){var arr=VERSES[+ref.split(':')[0]-1],i=+ref.split(':')[1]-1;if(nrm(arr[i]).indexOf(txt)>=0){out.push(ref)}});
  if(!out.length){q('#mr').innerHTML='<div class="lvl">لا نتائج</div>';return}
  var html='';
  out.slice(0,8).forEach(function(ref){
   var s=+ref.split(':')[0],n=+ref.split(':')[1];
   html+='<div class="card"><div class="dk" style="font-size:16px;line-height:2">'+esc(VERSES[s-1][n-1])+'</div><div class="lvl">'+esc(SURAHS[s-1].name)+' · آية '+ar(n)+'</div>';
   var sim=Object.keys(idx[ref]||{});
   sim.slice(0,6).forEach(function(o){var os=+o.split(':')[0],on=+o.split(':')[1];html+='<div class="it" data-s="'+os+'" data-a="'+on+'"><div class="nm" style="font-size:13px">'+esc(SURAHS[os-1].name)+' · آية '+ar(on)+'<small>'+esc(VERSES[os-1][on-1].slice(0,70))+'…</small></div></div>'});
   html+='</div>'});
  q('#mr').innerHTML=html;
  Array.prototype.forEach.call(q('#mr').querySelectorAll('[data-s]'),function(e){e.onclick=function(){go('study',{s:+e.dataset.s,n:+e.dataset.a})}});
 }
});

/* ---------- 7 sajda list ---------- */
view('sajda','مواضع السجدة',function(v){
 var list=Object.keys(SAJ||{}).map(function(k){var p=k.split(':');return [+p[0],+p[1]]}).sort(function(a,b){return a[0]-b[0]||a[1]-b[1]});
 v.innerHTML='<div class="lvl" style="margin-bottom:8px">مواضع السجدة في المصحف كما هي معلَّمة في هذا التطبيق.</div><div class="list">'+list.map(function(r){return '<div class="it" data-s="'+r[0]+'" data-a="'+r[1]+'"><div class="num">'+ar(r[0])+'</div><div class="nm" style="font-size:14px;line-height:1.9">'+esc(SURAHS[r[0]-1].name)+' · آية '+ar(r[1])+'<small>'+esc(VERSES[r[0]-1][r[1]-1].slice(0,70))+'…</small></div></div>'}).join('')+'</div>';
 Array.prototype.forEach.call(v.querySelectorAll('.it'),function(e){e.onclick=function(){go('reader',{s:+e.dataset.s,a:+e.dataset.a})}});
});

/* ---------- 9 surah stats ---------- */
view('sstats','إحصاءات السور',function(v){
 var rows=[];
 for(var s=0;s<114;s++){var arr=VERSES[s],words=0,longest=0;
  for(var i=0;i<arr.length;i++){var w=arr[i].split(/\s+/).length;words+=w;if(w>longest)longest=w}
  rows.push([s+1,arr.length,words,longest])}
 v.innerHTML='<div class="lvl" style="margin-bottom:8px">عدد الآيات والكلمات وأطول آية في كل سورة.</div><div class="list">'+rows.map(function(r){
  return '<div class="it" data-s="'+r[0]+'"><div class="num">'+ar(r[0])+'</div><div class="nm" style="font-size:14px">'+esc(SURAHS[r[0]-1].name)+'<small>'+ar(r[1])+' آية · '+ar(r[2])+' كلمة · أطول آية '+ar(r[3])+' كلمة</small></div></div>'}).join('')+'</div>';
 Array.prototype.forEach.call(v.querySelectorAll('.it'),function(e){e.onclick=function(){go('reader',{s:+e.dataset.s,a:1})}});
});

/* ---------- 11 daily ayah + reflection journal ---------- */
function doy(){var n=new Date();return Math.floor((n-new Date(n.getFullYear(),0,0))/864e5)}
function dayAyah(){var total=0,i;for(i=0;i<114;i++)total+=VERSES[i].length;var k=(doy()*7+new Date().getFullYear())%total;for(i=0;i<114;i++){if(k<VERSES[i].length)return[i+1,k+1];k-=VERSES[i].length}return[1,1]}
view('reflect','وقفة يومية',function(v){
 var a=dayAyah(),f=F();f.jr=f.jr||{};var d=key();
 v.innerHTML='<div class="card">'+h3('آية اليوم')+'<div class="q" style="font-size:24px;line-height:2">'+esc(VERSES[a[0]-1][a[1]-1])+'</div><div class="lvl">'+esc(SURAHS[a[0]-1].name)+' · آية '+ar(a[1])+'</div><button class="btn sm alt" id="rs" style="margin-top:8px">قراءة في المصحف</button></div>'
 +'<div class="card"><h3>وقفتي اليوم</h3><div class="lvl">سطر واحد يكفي. يبقى على جهازك.</div><textarea id="jr" rows="3" style="width:100%;margin-top:6px">'+esc(f.jr[d]||'')+'</textarea><button class="btn sm" id="js" style="margin-top:6px">حفظ</button></div>'
 +'<div class="card">'+h3('وقفاتي السابقة')+'<div id="jl">'+Object.keys(f.jr).sort().reverse().slice(0,30).map(function(k){return '<div class="it"><div class="nm" style="font-size:13px">'+esc(k)+'<small>'+esc(f.jr[k])+'</small></div></div>'}).join('')+'</div></div>';
 q('#rs').onclick=function(){go('reader',{s:a[0],a:a[1]})};
 q('#js').onclick=function(){f.jr[d]=q('#jr').value.trim();save();toast('تم الحفظ');render()};
});

/* ---------- 4 + 42 reader extras: timed session, word hiding ---------- */
wrap('reader',function(v,a){
 var box=document.createElement('div');box.className='card';
 box.innerHTML='<div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn alt sm" id="ts15">جلسة ١٥ د</button><button class="btn alt sm" id="ts30">جلسة ٣٠ د</button><button class="btn alt sm" id="whide">'+(F().whide?'إظهار الكلمات':'إخفاء الكلمات')+'</button></div><div class="lvl" id="tsl" style="margin-top:6px"></div>';
 v.appendChild(box);
 function start(min){var end=Date.now()+min*60000;F().tsEnd=end;save();
  if(window.__tsT)clearInterval(window.__tsT);
  window.__tsT=setInterval(function(){var left=end-Date.now();var e=el('tsl');if(!e){clearInterval(window.__tsT);return}
   if(left<=0){clearInterval(window.__tsT);e.textContent='انتهت الجلسة، تقبّل الله';chime();if(N&&N.vibrate)N.vibrate(400);return}
   var m=Math.floor(left/60000),s2=Math.floor(left%60000/1000);e.textContent='باقي '+ar(m)+':'+ar(pad(s2))+' — اقرأ بهدوء'},1000);
  el('tsl').textContent='بدأت الجلسة';}
 q('#ts15').onclick=function(){start(15)};q('#ts30').onclick=function(){start(30)};
 q('#whide').onclick=function(){F().whide=F().whide?0:1;save();render()};
 if(F().whide){
  var qt=el('qt');if(qt){Array.prototype.forEach.call(qt.querySelectorAll('.v'),function(sp){
   var nodes=Array.prototype.slice.call(sp.childNodes),words=0,total=0;
   nodes.forEach(function(n){if(n.nodeType===3)total+=n.nodeValue.split(/\s+/).filter(Boolean).length});
   var cut=Math.ceil(total*0.4);
   nodes.forEach(function(n){if(n.nodeType!==3)return;var parts=n.nodeValue.split(/(\s+)/);var out='';
    parts.forEach(function(p){if(!p.trim()){out+=p;return}words++;out+=(words>cut?'<span class="wh" style="filter:blur(5px);cursor:pointer">'+esc(p)+'</span>':p)});
    var d2=document.createElement('span');d2.innerHTML=out;n.parentNode.replaceChild(d2,n)});
  });qt.addEventListener('click',function(e){var t=e.target;if(t&&t.className==='wh'){t.style.filter='none';t.className=''}})}
 }
});

/* ---------- 12 audio bookmark, 13 auto next downloads, 14 fade, 15 repeat gap ---------- */
wrap('audio',function(v,a){
 var box=document.createElement('div');box.className='card';var f=F();f.bm=f.bm||{};
 var cur=(aq&&aq.n)||0;
 box.innerHTML='<h3>الاستماع</h3><div class="row" style="gap:8px;flex-wrap:wrap">'
  +'<button class="btn alt sm" id="abm">علامة في هذه السورة</button>'
  +'<button class="btn alt sm" id="agoto">العودة للعلامة</button></div>'
  +'<div class="lvl" id="abml" style="margin-top:6px">'+(f.bm[Object.keys(f.bm)[0]]?'':'لا علامة محفوظة بعد')+'</div>'
  +'<div class="row" style="margin-top:8px"><div class="sp">تنزيل السور الثلاث التالية تلقائياً</div><div class="chk '+((f.auto3)?'on':'')+'" id="a3">'+(f.auto3?'✓':'')+'</div></div>'
  +'<div class="row"><div class="sp">تلاشي الصوت في مؤقت النوم</div><div class="chk '+((f.fade===0)?'':'on')+'" id="af">'+((f.fade===0)?'':'✓')+'</div></div>';
 v.appendChild(box);
 q('#abm').onclick=function(){if(!aq||!aq.n){toast('شغّل سورة أولاً');return}
  var t=0;try{t=AU.currentTime||0}catch(e){}f.bm[aq.r+'_'+aq.n]={t:Math.floor(t),at:Date.now()};save();toast('حُفظت العلامة');render()};
 q('#agoto').onclick=function(){var ks=Object.keys(f.bm);if(!ks.length){toast('لا علامة محفوظة');return}
  ks.sort(function(x,y){return f.bm[y].at-f.bm[x].at});var bm=f.bm[ks[0]],p=ks[0].split('_');
  play(+p[0],+p[1]);setTimeout(function(){try{AU.currentTime=bm.t}catch(e){}},1200)};
 q('#a3').onclick=function(){f.auto3=f.auto3?0:1;save();render()};
 q('#af').onclick=function(){f.fade=(f.fade===0)?1:0;save();render()};
});

/* hook: remember the current surah for bookmarks and pre-download the next three */
(function(){
 var op=window.startPlay;
 if(typeof op==='function'){window.startPlay=function(r,n,p){try{aq={r:r,n:n}}catch(e){}var out=op(r,n,p);
  try{if(F().auto3&&N&&N.download){for(var k=1;k<=3;k++){var nx=n+k;if(nx<=114&&!hv(r,nx))N.download(r,nx)}}}catch(e){}
  return out}}
 var ot=window.slpT;
})();
})();
(function(){
function F(){if(!S.f||typeof S.f!=='object')S.f={};return S.f}
function q(s,r){return (r||document).querySelector(s)}
function el(id){return document.getElementById(id)}
function h3(t){return '<h3>'+t+'</h3>'}
function T(n,t){TT[n]=t}
function view(n,t,fn){T(n,t);VIEWS[n]=fn}
function wrap(n,fn){var o=VIEWS[n];if(!o)return;VIEWS[n]=function(v,a){o(v,a);try{fn(v,a)}catch(e){}}}
var P5=['fajr','dhuhr','asr','maghrib','isha'];

wrap('home',function(v){
 var np=nextPrayer();if(!np)return;
 var t=timesFor(new Date()),next=np.dt.getTime(),start=0,now=Date.now();
 for(var i=0;i<P5.length;i++){var d=Prayer.toDate(new Date(),t[P5[i]]);if(d.getTime()<=now)start=d.getTime()}
 var frac=next>start?Math.min(1,Math.max(0,(now-start)/(next-start))):0,R=26,C=2*Math.PI*R;
 var card=document.createElement('div');card.className='card';
 card.innerHTML='<div class="row"><div style="position:relative;width:64px;height:64px"><svg width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="32" r="'+R+'" fill="none" stroke="#1b3a2a" stroke-width="6"/><circle cx="32" cy="32" r="'+R+'" fill="none" stroke="#3fa86a" stroke-width="6" stroke-linecap="round" stroke-dasharray="'+C+'" stroke-dashoffset="'+(C*(1-frac))+'" transform="rotate(-90 32 32)"/></svg><div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:13px;color:#b9d8c6">'+ar(Math.round(frac*100))+'٪</div></div><div class="sp" style="padding-right:10px"><div class="gold" style="font-size:17px">'+PN[np.k]+'</div><div class="lvl">مضى من الوقت بين الصلاتين</div></div><button class="btn sm alt" id="ringgo">المواقيت</button></div>';
 var first=v.firstChild;v.insertBefore(card,first?first.nextSibling:null);
 q('#ringgo').onclick=function(){go('prayer')};
});

view('timetable','جدول الشهر',function(v){
 var d=new Date(),y=d.getFullYear(),m=d.getMonth(),rows='',cnt=new Date(y,m+1,0).getDate();
 for(var i=1;i<=cnt;i++){var dt=new Date(y,m,i),t=timesFor(dt);
  rows+='<tr><td>'+ar(i)+'</td><td>'+Prayer.fmt(t.fajr)+'</td><td>'+Prayer.fmt(t.sunrise)+'</td><td>'+Prayer.fmt(t.dhuhr)+'</td><td>'+Prayer.fmt(t.asr)+'</td><td>'+Prayer.fmt(t.maghrib)+'</td><td>'+Prayer.fmt(t.isha)+'</td></tr>'}
 v.innerHTML='<div class="card"><h3>مواقيت '+ar(m+1)+' / '+ar(y)+' — '+esc(S.city.n)+'</h3><div style="overflow:auto"><table style="width:100%;font-size:12px;text-align:center"><thead><tr><th>يوم</th><th>فجر</th><th>شروق</th><th>ظهر</th><th>عصر</th><th>مغرب</th><th>عشاء</th></tr></thead><tbody>'+rows+'</tbody></table></div><div class="lvl" style="margin-top:6px">الطريقة: '+esc(Prayer.METHODS[S.method].n)+'</div><button class="btn sm" id="tsh" style="margin-top:8px">مشاركة الجدول</button></div>';
 q('#tsh').onclick=function(){var lines=['مواقيت الصلاة — '+S.city.n];
  for(var i=1;i<=cnt;i++){var dt=new Date(y,m,i),t=timesFor(dt);lines.push(ar(i)+': '+Prayer.fmt(t.fajr)+' '+Prayer.fmt(t.dhuhr)+' '+Prayer.fmt(t.asr)+' '+Prayer.fmt(t.maghrib)+' '+Prayer.fmt(t.isha))}
  shareText(lines.join('\n')+'\n— سِراج')};
});

wrap('prayer',function(v){
 var t=timesFor(new Date());
 function mid(a,b){var x=Prayer.toDate(new Date(),a).getTime(),y2=Prayer.toDate(new Date(),b).getTime();if(y2<x)y2+=864e5;var h=new Date(x+(y2-x)/2);return Prayer.fmt(h.getHours()+h.getMinutes()/60)}
 var box=document.createElement('div');box.className='card';
 box.innerHTML=h3('الليل والنهار')+'<div class="lvl" style="line-height:2">منتصف الليل: <span class="gold">'+mid(t.maghrib,t.fajr)+'</span><br>بداية الثلث الأخير: <span class="gold">'+mid(mid(t.maghrib,t.fajr),t.fajr)+'</span></div><button class="btn sm alt" id="nightgo" style="margin-top:6px">حاسبة الليل والتهجد</button>';
 v.appendChild(box);
 q('#nightgo').onclick=function(){go('night')};
});

view('night','الثلث الأخير',function(v){
 var t=timesFor(new Date());
 var m1=Prayer.toDate(new Date(),t.maghrib).getTime(),m2=Prayer.toDate(new Date(),t.fajr).getTime();if(m2<m1)m2+=864e5;
 var midT=m1+(m2-m1)/2,last=m1+(m2-m1)*2/3;
 function f(ms){var d=new Date(ms);return Prayer.fmt(d.getHours()+d.getMinutes()/60)}
 var f2=F();
 v.innerHTML='<div class="card">'+h3('مواقيت الليل')+'<div class="lvl" style="line-height:2.2">المغرب: <span class="gold">'+f(m1)+'</span><br>منتصف الليل: <span class="gold">'+f(midT)+'</span><br>بداية الثلث الأخير: <span class="gold">'+f(last)+'</span><br>الفجر: <span class="gold">'+f(m2)+'</span></div></div>'
 +'<div class="card"><div class="row"><div class="sp">تذكير بالتهجد في الثلث الأخير</div><div class="chk '+(f2.tah?'on':'')+'" id="taht">'+(f2.tah?'✓':'')+'</div></div><div class="lvl">تنبيه عند بداية الثلث الأخير كل ليلة.</div></div>';
 q('#taht').onclick=function(){f2.tah=f2.tah?0:1;save();scheduleExtra();render()};
});

function extraAlarms(){
 var out=[],t=timesFor(new Date()),now=Date.now(),f=F();
 function push(at,title,body,ch){if(at>now&&at<now+20*3600e3)out.push({t:at,title:title,body:body,ch:ch||'rem'})}
 if(f.pre)P5.forEach(function(k){push(Prayer.toDate(new Date(),t[k]).getTime()-600000,'بعد ١٠ دقائق: '+PN[k],'استعد لصلاة '+PN[k],'rem')});
 if(f.rep)P5.forEach(function(k){var base=Prayer.toDate(new Date(),t[k]).getTime();[10,20,30].forEach(function(m){push(base+m*60000,'تذكير: '+PN[k],'سجّل صلاة '+PN[k],'rem')})});
 if(f.adhkar){var a=Prayer.toDate(new Date(),6).getTime(),b=Prayer.toDate(new Date(),17).getTime();
  push(a,'أذكار الصباح','حان وقت أذكار الصباح','rem');push(b,'أذكار المساء','حان وقت أذكار المساء','rem');
  push(a+864e5,'أذكار الصباح','حان وقت أذكار الصباح','rem');push(b+864e5,'أذكار المساء','حان وقت أذكار المساء','rem')}
 if(f.tah){var m1=Prayer.toDate(new Date(),t.maghrib).getTime(),m2=Prayer.toDate(new Date(),t.fajr).getTime();if(m2<m1)m2+=864e5;
  push(m1+(m2-m1)*2/3,'الثلث الأخير من الليل','وقت التهجد والدعاء','rem');push(m1+864e5+(m2-m1)*2/3,'الثلث الأخير من الليل','وقت التهجد والدعاء','rem')}
 return out}
function scheduleExtra(){try{if(window.N&&N.addAlarms)N.addAlarms(JSON.stringify(extraAlarms()))}catch(e){}}
window.scheduleExtra=scheduleExtra;
var _sa=scheduleAlarms;scheduleAlarms=function(){var r=_sa();scheduleExtra();return r};

view('travel','مدن السفر',function(v){
 var f=F();f.cities=f.cities||[];
 function r2(){
  var h='<div class="card">'+h3('مدينتي الآن')+'<div class="lvl">'+esc(S.city.n)+'</div><button class="btn sm alt" id="savecur" style="margin-top:6px">حفظها في القائمة</button></div>';
  h+='<div class="card">'+h3('المدن المحفوظة')+(f.cities.length?f.cities.map(function(c,i){return '<div class="row" style="padding:6px 0"><div class="sp">'+esc(c.n)+(c.n===S.city.n?' · الحالية':'')+'</div><button class="btn sm'+(c.n===S.city.n?'':' alt')+'" data-i="'+i+'">'+(c.n===S.city.n?'مختارة':'اختيار')+'</button></div>'}).join(''):'<div class="lvl">لا مدن محفوظة بعد</div>')+'</div>'
   +'<div class="card"><button class="btn sm alt" id="pick">اختيار مدينة أخرى من القائمة</button></div>';
  v.innerHTML=h;
  q('#savecur').onclick=function(){if(!f.cities.some(function(c){return c.n===S.city.n}))f.cities.push({n:S.city.n,lat:S.city.lat,lon:S.city.lon,tz:S.city.tz,cc:S.city.cc});save();toast('حُفظت');r2()};
  q('#pick').onclick=function(){go('prayer')};
  Array.prototype.forEach.call(v.querySelectorAll('[data-i]'),function(e){e.onclick=function(){var c=f.cities[+e.dataset.i];S.city={n:c.n,lat:c.lat,lon:c.lon,tz:c.tz,cc:c.cc};S.method=Prayer.defMethod(c.cc||'EG');save();scheduleAlarms();toast('تم التحويل إلى '+c.n);render()}});
 }
 r2();
});

view('mosques','مساجدي',function(v){
 var f=F();f.mos=f.mos||[];
 function r2(){
  v.innerHTML='<div class="card">'+h3('مساجدي')+(f.mos.length?f.mos.map(function(m,i){return '<div class="row" style="padding:6px 0"><div class="sp">'+esc(m.n)+'<div class="lvl">'+(m.d>=0?'+':'')+ar(m.d)+' دقيقة</div></div><button class="btn sm alt" data-del="'+i+'">حذف</button></div>'}).join(''):'<div class="lvl">لا مساجد بعد</div>')+'</div>'
   +'<div class="card"><h3>إضافة مسجد</h3><input id="mn" placeholder="اسم المسجد" style="width:100%"><input id="md" type="number" inputmode="numeric" placeholder="الفارق بالدقائق" style="width:100%;margin-top:6px"><button class="btn sm" id="madd" style="margin-top:6px">إضافة</button></div>';
  q('#madd').onclick=function(){var n=q('#mn').value.trim();if(!n){toast('اكتب الاسم');return}f.mos.push({n:n,d:+q('#md').value||0});save();r2()};
  Array.prototype.forEach.call(v.querySelectorAll('[data-del]'),function(e){e.onclick=function(){f.mos.splice(+e.dataset.del,1);save();r2()}});
 }
 r2();
});

view('hconv','محوّل التاريخ',function(v){
 var today=new Date();
 v.innerHTML='<div class="card">'+h3('ميلادي ← هجري')+'<input type="date" id="gd" value="'+today.toISOString().slice(0,10)+'" style="width:100%"><div class="gold" id="hout" style="margin-top:8px"></div></div>'
 +'<div class="card">'+h3('هجري ← ميلادي')+'<div class="row" style="gap:6px"><input id="hy" type="number" inputmode="numeric" placeholder="السنة" style="flex:1"><input id="hm" type="number" inputmode="numeric" min="1" max="12" placeholder="الشهر" style="flex:1"><input id="hd" type="number" inputmode="numeric" min="1" max="30" placeholder="اليوم" style="flex:1"></div><div class="gold" id="gout" style="margin-top:8px"></div></div>';
 function conv(){
  try{var d=new Date(q('#gd').value);q('#hout').textContent=d.toLocaleDateString('ar-EG-u-ca-islamic-umalqura',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}catch(e){q('#hout').textContent='—'}
  var y=+q('#hy').value,m=+q('#hm').value,dd=+q('#hd').value;
  if(y&&m&&dd){var g=null;
   for(var i=0;i<500;i++){var t=new Date(2020,0,1+i);var p=t.toLocaleDateString('en-u-ca-islamic-umalqura',{day:'numeric',month:'numeric',year:'numeric'}).split('/');
    if(+p[2]===y&&+p[0]===m&&+p[1]===dd){g=t;break}}
   q('#gout').textContent=g?g.toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long',year:'numeric'}):'لم أجد التاريخ، تأكد من الأرقام'}
 }
 q('#gd').onchange=conv;
 ['hy','hm','hd'].forEach(function(id){var e=q('#'+id);if(e)e.oninput=function(){clearTimeout(conv.t);conv.t=setTimeout(conv,300)}});
 conv();
});

view('methodinfo','طريقة الحساب',function(v){
 var M=Prayer.METHODS[S.method]||{};
 v.innerHTML='<div class="card">'+h3('ما نستخدمه الآن')+'<div class="lvl" style="line-height:2">الطريقة: <span class="gold">'+esc(M.n||'')+'</span><br>زاوية الفجر: <span class="gold">'+(M.f||'—')+'°</span><br>العشاء: <span class="gold">'+(M.i?M.i+'°':(M.imin?M.imin+' دقيقة بعد المغرب':'—'))+'</span><br>العصر: <span class="gold">'+(S.hanafi?'الحنفي (ظل المثلين)':'الجمهور (ظل المثل)')+'</span><br>المدينة: <span class="gold">'+esc(S.city.n)+'</span></div></div>'
 +'<div class="card">'+h3('لماذا تختلف عن تطبيق آخر؟')+'<div class="lvl" style="line-height:2">الاختلاف من زوايا الفجر والعشاء، ومن حساب العصر، ومن تعديلات دقيقة تضيفها بعض الجهات. غيّر الطريقة من مواقيت الصلاة لتطابق مسجدك.</div><button class="btn sm alt" id="mg" style="margin-top:8px">تغيير الطريقة</button></div>';
 q('#mg').onclick=function(){go('prayer')};
});

view('qada','قضاء الصلوات',function(v){
 var f=F();f.qada=f.qada||{};
 function total(){return P5.reduce(function(a,k){return a+(f.qada[k]||0)},0)}
 function r2(){
  v.innerHTML='<div class="card">'+h3('الفائتة')+P5.map(function(k){return '<div class="row" style="padding:5px 0"><div class="sp">'+PN[k]+'</div><button class="btn sm alt" data-m="'+k+'">−</button><div style="width:46px;text-align:center" class="gold">'+ar(f.qada[k]||0)+'</div><button class="btn sm" data-p="'+k+'">+</button></div>'}).join('')
   +'<div class="lvl" style="margin-top:6px">الإجمالي: '+ar(total())+'</div></div>'
   +'<div class="card">'+h3('خطة القضاء')+'<div class="row"><div class="sp">عدد الأيام</div><input id="qd" type="number" inputmode="numeric" min="1" value="'+(f.qd||30)+'" style="width:80px;text-align:center"></div><div class="lvl" id="qout" style="margin-top:6px"></div></div>';
  var t=total();q('#qout').textContent=t?'عليك '+ar(t)+' صلاة. على '+ar(f.qd||30)+' يوماً: '+ar(Math.ceil(t/(f.qd||30)))+' صلاة كل يوم':'لا فائتة مسجّلة';
  q('#qd').onchange=function(){f.qd=+this.value||30;save();r2()};
  Array.prototype.forEach.call(v.querySelectorAll('[data-p]'),function(e){e.onclick=function(){f.qada[e.dataset.p]=(f.qada[e.dataset.p]||0)+1;save();r2()}});
  Array.prototype.forEach.call(v.querySelectorAll('[data-m]'),function(e){e.onclick=function(){var k=e.dataset.m;f.qada[k]=Math.max(0,(f.qada[k]||0)-1);save();r2()}});
 }
 r2();
});
})();
(function(){
function F(){if(!S.f||typeof S.f!=='object')S.f={};return S.f}
function q(s,r){return (r||document).querySelector(s)}
function h3(t){return '<h3>'+t+'</h3>'}
function T(n,t){TT[n]=t}
function view(n,t,fn){T(n,t);VIEWS[n]=fn}
function wrap(n,fn){var o=VIEWS[n];if(!o)return;VIEWS[n]=function(v,a){o(v,a);try{fn(v,a)}catch(e){}}}
function chime(){try{var C=window.AudioContext||window.webkitAudioContext;if(!C)return;var c=new C(),o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=660;o.connect(g);g.connect(c.destination);o.start();g.gain.setValueAtTime(0.0001,c.currentTime);g.gain.exponentialRampToValueAtTime(0.25,c.currentTime+0.05);g.gain.exponentialRampToValueAtTime(0.0001,c.currentTime+1.6);o.stop(c.currentTime+1.7)}catch(e){}}

view('heat','سجلّي',function(v){
 var f=F();f.freeze=f.freeze||{};var days=S.days||{};
 function done(d){var x=days[d];if(!x)return 0;return Object.keys(x.ch||{}).filter(function(k){return k!=='all'}).length}
 var cells='',start=new Date();start.setDate(start.getDate()-181);
 for(var i=0;i<182;i++){var d=new Date(start.getFullYear(),start.getMonth(),start.getDate()+i),k=key(d),c=done(k),fr=f.freeze[k];
  var col=fr?'#2a4a6a':(c>=4?'#3fa86a':c>=2?'#2b7d4f':c>=1?'#1f5a3a':'#14261c');
  cells+='<div style="width:11px;height:11px;border-radius:2px;background:'+col+';display:inline-block;margin:1px"></div>'}
 var mins=0;Object.keys(days).forEach(function(k){mins+=(days[k].min||0)});
 var chart='';for(var i=13;i>=0;i--){var dd=new Date();dd.setDate(dd.getDate()-i);var kk=key(dd),mm=(days[kk]&&days[kk].min)||0,ht=Math.max(3,Math.min(66,mm*2));chart+='<div style="flex:1;height:'+ht+'px;background:#3fa86a;border-radius:3px"></div>'}
 v.innerHTML='<div class="card">'+h3('آخر ٦ أشهر')+'<div style="line-height:0;direction:ltr;text-align:left">'+cells+'</div><div class="lvl" style="margin-top:6px">كل مربع يوم. الأزرق: يوم مستثنى.</div></div>'
 +'<div class="card">'+h3('دقائق القراءة')+'<div class="lvl">الإجمالي: '+ar(Math.round(mins))+' دقيقة</div><div style="margin-top:8px;display:flex;align-items:flex-end;gap:3px;height:70px">'+chart+'</div></div>'
 +'<div class="card">'+h3('استثناء يوم')+'<div class="lvl">إن سافرت أو مرضت فاستثنِ اليوم حتى لا تُحسب السلسلة انقطاعاً.</div><div class="row" style="gap:8px;margin-top:6px"><button class="btn sm alt" id="fz">استثناء اليوم</button><button class="btn sm alt" id="fzu">إلغاء الاستثناء</button></div></div>';
 q('#fz').onclick=function(){f.freeze[key()]=1;save();render()};
 q('#fzu').onclick=function(){delete f.freeze[key()];save();render()};
});

view('daily','متابعة اليوم',function(v){
 var l=chList();
 v.innerHTML='<div class="card">'+h3('اليوم')+l.map(function(c){return '<div class="row" style="padding:6px 0"><div class="sp">'+esc(c.t)+'</div><div class="chk '+(c.done?'on':'')+'">'+(c.done?'✓':'')+'</div></div>'}).join('')
  +'<div class="lvl" style="margin-top:6px">أنجزت '+ar(l.filter(function(c){return c.done}).length)+' من '+ar(l.length)+'</div></div>'
  +'<div class="card">'+h3('انتقل إلى')+'<div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn sm alt" data-go="adhkar">الأذكار</button><button class="btn sm alt" data-go="wird">الورد</button><button class="btn sm alt" data-go="prayer">الصلوات</button><button class="btn sm alt" data-go="quran">القرآن</button></div></div>';
 Array.prototype.forEach.call(v.querySelectorAll('[data-go]'),function(e){e.onclick=function(){go(e.dataset.go)}});
});

view('focus','تركيز وذكر',function(v){
 var f=F();f.focus=f.focus||{work:25,brk:5};
 v.innerHTML='<div class="card">'+h3('دورة تركيز')+'<div class="row"><div class="sp">عمل</div><input id="fw" type="number" value="'+f.focus.work+'" style="width:70px;text-align:center"><div class="sp">راحة</div><input id="fb" type="number" value="'+f.focus.brk+'" style="width:70px;text-align:center"></div>'
 +'<div class="gold" id="ft" style="font-size:34px;text-align:center;margin:14px 0">٢٥:٠٠</div><button class="btn sp" id="fs" style="width:100%">ابدأ</button><div class="lvl" id="fm" style="margin-top:8px;text-align:center"></div></div>';
 var t=null,left=1500,mode='work';
 function show(){q('#ft').textContent=ar(Math.floor(left/60))+':'+ar(('0'+(left%60)).slice(-2))}
 function tick(){left--;if(left<=0){clearInterval(t);t=null;chime();if(N&&N.vibrate)N.vibrate(600);
   if(mode==='work'){mode='brk';left=(+f.focus.brk||5)*60;q('#fm').textContent='راحة: ذكر أو ماء أو مشي قصير'}else{mode='work';left=(+f.focus.work||25)*60;q('#fm').textContent='عودة إلى العمل'}
   show();start();return}show()}
 function start(){if(t)return;t=setInterval(tick,1000);q('#fs').textContent='إيقاف'}
 function stop(){clearInterval(t);t=null;q('#fs').textContent='ابدأ'}
 q('#fs').onclick=function(){if(t){stop();return}f.focus={work:+q('#fw').value||25,brk:+q('#fb').value||5};save();left=(+f.focus.work||25)*60;mode='work';show();start()};
 show();
});

wrap('home',function(v){
 var f=F(),last=f.lastOpen||0;f.lastOpen=Date.now();save();
 if(last&&Date.now()-last>3*864e5){var c=document.createElement('div');c.className='card';
  c.innerHTML=h3('نورت')+'<div class="lvl">غبت '+ar(Math.round((Date.now()-last)/864e5))+' أيام. ابدأ بورقة صغيرة: آية واحدة ووردك.</div><button class="btn sm" id="cb" style="margin-top:6px">افتح القرآن</button>';
  var first=v.firstChild;v.insertBefore(c,first?first.nextSibling:null);q('#cb').onclick=function(){go('quran')}}
});

view('quiz','سؤال اليوم',function(v){
 var seed=Math.floor((new Date()-new Date(new Date().getFullYear(),0,0))/864e5),qs=[];
 function pick(arr,i){return arr[i%arr.length]}
 var s1=pick(SURAHS,seed*7),s2=pick(SURAHS,seed*13+5),s3=pick(SURAHS,seed*3+11);
 qs.push({q:'كم عدد آيات سورة '+s1.name+'؟',a:ar(s1.cnt),opts:[ar(s1.cnt),ar(s1.cnt+3),ar(Math.max(3,s1.cnt-2))]});
 qs.push({q:'سورة '+s2.name+' مكية أم مدنية؟',a:(s2.type==='Meccan'?'مكية':'مدنية'),opts:['مكية','مدنية','لا يُعرف']});
 qs.push({q:'سورة '+s3.name+' رقم كم في ترتيب المصحف؟',a:ar(s3.n),opts:[ar(s3.n),ar((s3.n%114)+1),ar(((s3.n+20)%114)+1)]});
 qs.push({q:'أطول سورة في القرآن عدد آياتها؟',a:'٢٨٦',opts:['٢٨٦','٢٠٠','١٢٠']});
 qs.push({q:'كم جزءاً في المصحف؟',a:'٣٠',opts:['٣٠','٦٠','٢٠']});
 var h='<div class="card">'+h3('أسئلة اليوم')+'<div class="lvl">خمسة أسئلة من بيانات التطبيق نفسه.</div></div>';
 qs.forEach(function(x,i){h+='<div class="card"><div class="dk" style="font-size:15px;line-height:1.9">'+ar(i+1)+'. '+esc(x.q)+'</div><div class="row" style="flex-wrap:wrap;gap:6px;margin-top:8px">'+x.opts.map(function(o){return '<button class="btn alt sm" data-i="'+i+'" data-o="'+esc(o)+'">'+esc(o)+'</button>'}).join('')+'</div></div>'});
 v.innerHTML=h;
 var score=0,answered={};
 Array.prototype.forEach.call(v.querySelectorAll('[data-i]'),function(b){b.onclick=function(){
  var i=+b.dataset.i;if(answered[i])return;answered[i]=1;var ok=b.dataset.o===qs[i].a;if(ok)score++;
  b.className='btn sm'+(ok?'':' alt');b.textContent=(ok?'✓ ':'✗ ')+b.dataset.o;
  if(Object.keys(answered).length===qs.length)toast('نتيجتك: '+ar(score)+' من '+ar(qs.length))}});
});

view('plan','خطة الحفظ',function(v){
 v.innerHTML='<div class="card">'+h3('خطة حفظ')+'<div class="row"><div class="sp">الجزء</div><input id="pj" type="number" min="1" max="30" value="30" style="width:70px;text-align:center"><div class="sp">الأيام</div><input id="pd" type="number" min="1" value="30" style="width:70px;text-align:center"></div><div class="gold" id="po" style="margin-top:10px;line-height:2"></div><button class="btn sm" id="pgo2" style="margin-top:8px">ابدأ من أول الجزء</button></div>';
 function calc(){var j=+q('#pj').value||30,d=+q('#pd').value||30,st=JUZ[j-1]||JUZ[29],cnt=0;
  for(var s=st[1];s<=114;s++){var from=(s===st[1]?st[2]:1);cnt+=VERSES[s-1].length-from+1;if(JUZ[j]&&s>=JUZ[j][1]&&j<30)break;if(s===114)break}
  var per=Math.ceil(cnt/Math.max(1,d));
  q('#po').innerHTML='يبدأ من '+esc(SURAHS[st[1]-1].name)+' آية '+ar(st[2])+'<br>آيات الجزء: '+ar(cnt)+'<br>كل يوم: <span class="gold">'+ar(per)+' آية</span> على '+ar(d)+' يوماً';return st}
 q('#pj').oninput=calc;q('#pd').oninput=calc;
 q('#pgo2').onclick=function(){var st=calc();go('reader',{s:st[1],a:st[2]})};
 calc();
});

view('situations','مواقف وأدعية',function(v){
 var map=[['السفر','سفر'],['الامتحان والدراسة','علم'],['الهم والحزن','هم'],['المرض','مرض'],['النوم','نوم'],['الطعام','طعام'],['الاستخارة','خير'],['الوالدين','والد'],['الرزق','رزق'],['الاستغفار','استغفار']];
 v.innerHTML='<div class="card">'+h3('أنا الآن…')+'<div class="row" style="flex-wrap:wrap;gap:6px">'+map.map(function(m){return '<span class="chip" data-k="'+m[1]+'">'+m[0]+'</span>'}).join(' ')+'</div></div><div id="sr3"></div>';
 Array.prototype.forEach.call(v.querySelectorAll('[data-k]'),function(c){c.onclick=function(){
  var k=nrm(c.dataset.k),out=[];
  (window.ADHKAR||[]).forEach(function(sec){sec.items.forEach(function(it){if(nrm(sec.name+' '+it.t).indexOf(k)>=0&&out.length<25)out.push([sec.name,it.t])})});
  (window.DUAS||[]).forEach(function(sec){sec.items.forEach(function(it){if(nrm(sec.name+' '+it.t).indexOf(k)>=0&&out.length<25)out.push([sec.name,it.t])})});
  q('#sr3').innerHTML='<div class="card">'+h3(c.textContent)+(out.length?out.map(function(r){return '<div class="dk" style="font-size:16px;line-height:2;margin:8px 0">'+esc(r[1])+'<div class="lvl">'+esc(r[0])+'</div></div>'}).join(''):'<div class="lvl">لا يوجد نص مطابق في الأذكار والأدعية المحفوظة</div>')+'</div>';
 }})});

wrap('home',function(v){
 var list=[];(window.DUAS||[]).forEach(function(s){s.items.forEach(function(it){if(it.t.length<240)list.push([it.t,s.name])})});
 if(!list.length)return;var seed=Math.floor((new Date()-new Date(new Date().getFullYear(),0,0))/864e5);
 var pick=list[seed%list.length];
 var c=document.createElement('div');c.className='card';
 c.innerHTML=h3('دعاء اليوم')+'<div class="dk" style="font-size:16px;line-height:2">'+esc(pick[0])+'</div><div class="lvl">'+esc(pick[1])+'</div>';
 var host=v.querySelector('.row');if(host)v.insertBefore(c,host);else v.appendChild(c);
});

view('ruqya','الرقية من القرآن',function(v){
 var refs=[[1,1],[2,255],[2,285],[2,286],[3,18],[7,54],[12,67],[13,28],[23,115],[55,1],[59,21],[72,3],[112,1],[113,1],[114,1]];
 v.innerHTML='<div class="card">'+h3('آيات تُقرأ للرقية')+'<div class="lvl">النص من المصحف كما هو دون تعليق. اختر آية لقراءتها كاملة.</div><div class="list">'
 +refs.map(function(r){return '<div class="it" data-s="'+r[0]+'" data-a="'+r[1]+'"><div class="num">'+ar(r[0])+'</div><div class="nm" style="font-size:14px">'+esc(SURAHS[r[0]-1].name)+' · آية '+ar(r[1])+'<small>'+esc(VERSES[r[0]-1][r[1]-1].slice(0,60))+'…</small></div></div>'}).join('')+'</div></div>';
 Array.prototype.forEach.call(v.querySelectorAll('.it'),function(e){e.onclick=function(){go('reader',{s:+e.dataset.s,a:+e.dataset.a})}});
});

wrap('tasbih',function(v){
 var f=F();f.custom=f.custom||'';
 var box=document.createElement('div');box.className='card';
 box.innerHTML=h3('ذكرك الخاص')+'<input id="cdh" value="'+esc(f.custom)+'" placeholder="اكتب ذكراً أو دعاءً" style="width:100%"><div class="row" style="margin-top:6px"><div class="sp">اهتزاز مع كل تسبيحة</div><div class="chk '+((f.hap===0)?'':'on')+'" id="hap">'+((f.hap===0)?'':'✓')+'</div></div>';
 v.appendChild(box);
 q('#cdh').onchange=function(){f.custom=this.value;save();toast('حُفظ')};
 q('#hap').onclick=function(){f.hap=(f.hap===0)?1:0;save();render()};
});

wrap('notif',function(v){
 var f=F();
 var box=document.createElement('div');box.className='card';
 box.innerHTML=h3('تنبيهات إضافية')
 +'<div class="row" style="padding:6px 0"><div class="sp">تنبيه قبل الأذان بعشر دقائق</div><div class="chk '+(f.pre?'on':'')+'" id="tgPre">'+(f.pre?'✓':'')+'</div></div>'
 +'<div class="row" style="padding:6px 0"><div class="sp">تكرار التذكير كل ١٠ دقائق حتى تسجّل</div><div class="chk '+(f.rep?'on':'')+'" id="tgRep">'+(f.rep?'✓':'')+'</div></div>'
 +'<div class="row" style="padding:6px 0"><div class="sp">أذكار الصباح والمساء</div><div class="chk '+(f.adhkar?'on':'')+'" id="tgAdh">'+(f.adhkar?'✓':'')+'</div></div>'
 +'<div class="lvl">تُجدول عند فتح التطبيق وعند تغيير المواقيت.</div>';
 v.appendChild(box);
 function tog(k,id){q('#'+id).onclick=function(){f[k]=f[k]?0:1;save();if(scheduleExtra)scheduleExtra();render()}}
 tog('pre','tgPre');tog('rep','tgRep');tog('adhkar','tgAdh');
});

wrap('adlist',function(v,a){
 var f=F();f.fav=f.fav||{};
 var id=(a&&a.i!==undefined)?('a'+a.i):'x';
 var btn=document.createElement('button');btn.className='btn sm '+(f.fav[id]?'':'alt');btn.textContent=f.fav[id]?'في المفضلة':'أضف للمفضلة';
 btn.style.margin='8px 0';
 var anchor=v.firstChild&&v.firstChild.nextSibling?v.firstChild.nextSibling:v.firstChild;
 v.insertBefore(btn,anchor);
 btn.onclick=function(){f.fav[id]=f.fav[id]?0:1;save();toast(f.fav[id]?'أُضيف':'أُزيل');render()};
});
})();
/* ---------- v37 block 3: menus, settings, look and feel, lock, changelog ---------- */
(function(){
function F(){if(!S.f||typeof S.f!=='object')S.f={};return S.f}
function q(s,r){return (r||document).querySelector(s)}
function el(id){return document.getElementById(id)}
function h3(t){return '<h3>'+t+'</h3>'}
function view(n,t,fn){TT[n]=t;VIEWS[n]=fn}
function wrap(n,fn){var o=VIEWS[n];if(!o)return;VIEWS[n]=function(v,a){o(v,a);try{fn(v,a)}catch(e){}}}


var CSS=[
'@keyframes v37sl{from{opacity:.35;transform:translateX(-14px)}to{opacity:1;transform:none}}',
'body.turnslide #view{animation:v37sl .16s ease-out}',
'body.rm *,body.rm *:before,body.rm *:after{transition:none!important;animation:none!important}',
'body.oh #view{padding-bottom:110px}',
'body.tp #qt{column-gap:26px}',
'@media (orientation:landscape){body.tp #qt{column-count:2}}',
'#nightov{position:fixed;inset:0;pointer-events:none;z-index:9998;background:rgba(255,146,40,.30);mix-blend-mode:multiply;display:none}',
'#nightov.on{display:block}',
'#lock{position:fixed;inset:0;z-index:99999;background:#070d09;display:none;flex-direction:column;align-items:center;justify-content:center;gap:14px}',
'#lock.on{display:flex}',
'#lock .pin{font-size:30px;letter-spacing:14px;color:#d4af37}',
'#lock .pad{display:grid;grid-template-columns:repeat(3,74px);gap:12px}',
'#lock .pad button{height:64px;border-radius:14px;border:1px solid #28402f;background:#12241a;color:#e9f3ec;font-size:22px}'
].join('\n');
var sty=document.createElement('style');sty.id='v37css';sty.textContent=CSS;document.head.appendChild(sty);

var ov=document.createElement('div');ov.id='nightov';document.body.appendChild(ov);

function applyLook(){
 var f=F(),b=document.body;
 b.classList.toggle('turnslide',f.turn!=='none');
 b.classList.toggle('rm',!!f.rm);
 b.classList.toggle('oh',!!f.oh);
 b.classList.toggle('tp',!!f.tp);
 var n=ov;n.className=f.night?'on':'';
 var dim=(f.dim===undefined?55:f.dim);
 n.style.background='rgba(255,146,40,'+(0.10+0.36*(dim/100)).toFixed(2)+')';
 document.documentElement.style.filter=f.night&&dim<100?'brightness('+(0.55+0.45*(dim/100)).toFixed(2)+')':'';
 var extra='';
 if(f.fsQ)extra+='.q{font-size:'+f.fsQ+'px !important}';
 if(f.fsA)extra+='.dk{font-size:'+f.fsA+'px !important}';
 if(f.fsH)extra+='.hd{font-size:'+f.fsH+'px !important}';
 var e=el('v37fs');
 if(!e){e=document.createElement('style');e.id='v37fs';document.head.appendChild(e)}
 e.textContent=extra;
}
window.v37Look=applyLook;
applyLook();

/* ---------- menus ---------- */
var GROUPS=[
 ['القرآن والدراسة',[['topics','الموضوعات'],['phrase','بحث بجملة'],['mutash','الآيات المتشابهة'],['sajda','مواضع السجدة'],['sstats','إحصاءات السور'],['words','مواضع الكلمة'],['srs','بطاقات الكلمات'],['reflect','وقفة يومية']]],
 ['الصلاة والوقت',[['timetable','جدول الشهر'],['night','الثلث الأخير'],['methodinfo','طريقة الحساب'],['qada','قضاء الصلوات'],['mosques','مساجدي'],['travel','مدن السفر'],['hconv','محوّل التاريخ'],['repeat','تكرار آية']]],
 ['المتابعة',[['heat','سجلّي'],['daily','متابعة اليوم'],['focus','تركيز وذكر'],['quiz','سؤال اليوم'],['plan','خطة الحفظ'],['situations','مواقف وأدعية'],['ruqya','الرقية']]],
 ['التطبيق',[['changelog','ما الجديد في هذا الإصدار']]]
];
wrap('more',function(v){
 var h='';
 GROUPS.forEach(function(g){
  h+='<div class="card"><h3>'+g[0]+'</h3>'+g[1].map(function(x){
   return '<div class="row" style="padding:7px 0" data-go2="'+x[0]+'"><span class="sp" style="font-size:16px">'+x[1]+'</span><span>›</span></div>'}).join('')+'</div>'});
 var d=document.createElement('div');d.innerHTML=h;
 v.appendChild(d);
 Array.prototype.forEach.call(d.querySelectorAll('[data-go2]'),function(e){e.onclick=function(){go(e.dataset.go2)}});
});

/* ---------- reading minutes ---------- */
(function(){
 var since=0,_r=render;
 render=function(){
  var now=Date.now();
  if(since){
   var d=day();d.ms=(d.ms||0)+(now-since);d.min=Math.round(d.ms/60000);save();since=0;
  }
  var out=_r.apply(this,arguments);
  try{if(cur&&cur.n==='reader')since=now}catch(e){}
  return out};
})();

/* ---------- settings: look, text sizes, lock, adhan preview ---------- */
wrap('settings',function(v){
 var f=F();
 Array.prototype.forEach.call(v.querySelectorAll('[data-th2],[data-th]'),function(e){
  var t=e.dataset.th2||e.dataset.th;if(t==='sepia'){e.parentNode.removeChild(e)}});
 var d=document.createElement('div');d.className='card';
 function tg(id,on){return '<div class="row" style="padding:6px 0"><div class="sp">'+id[1]+'</div><div class="chk '+(on?'on':'')+'" id="'+id[0]+'">'+(on?'✓':'')+'</div></div>'}
 d.innerHTML=h3('القراءة والمظهر')
  +tg(['v37night','فلتر ليلي كهرماني (يقلل الأزرق ليلاً)'],!!f.night)
  +'<div class="row" style="padding:4px 0"><div class="sp lvl">شدة الفلتر</div><input id="v37dim" type="range" min="20" max="100" value="'+(f.dim===undefined?55:f.dim)+'" style="width:150px" dir="ltr"></div>'
  +tg(['v37turn','حركة تقليب الصفحة'],f.turn!=='none')
  +tg(['v37oh','وضع اليد الواحدة (مساحة أسفل الشاشة)'],!!f.oh)
  +tg(['v37rm','تقليل الحركة'],!!f.rm)
  +'<div class="lvl" style="margin-top:8px">حجم مستقل (اتركه صفراً ليتبع حجم القرآن):</div>'
  +'<div class="row" style="gap:6px;margin-top:6px"><span class="lvl">قرآن</span><input id="v37fsQ" type="number" min="0" max="48" value="'+(f.fsQ||0)+'" style="width:64px;text-align:center"><span class="lvl">أذكار</span><input id="v37fsA" type="number" min="0" max="40" value="'+(f.fsA||0)+'" style="width:64px;text-align:center"><span class="lvl">حديث</span><input id="v37fsH" type="number" min="0" max="40" value="'+(f.fsH||0)+'" style="width:64px;text-align:center"></div>';
 v.appendChild(d);
 function tog(id,key){q('#'+id).onclick=function(){f[key]=f[key]?0:1;save();applyLook();render()}}
 tog('v37night','night');tog('v37turn','turn');tog('v37oh','oh');tog('v37rm','rm');
 f.turn=f.turn===undefined?'slide':f.turn;
 q('#v37dim').oninput=function(){f.dim=+this.value;save();applyLook()};
 ['fsQ','fsA','fsH'].forEach(function(k){q('#v37'+k).onchange=function(){f[k]=+this.value||0;save();applyLook();toast('تم الحفظ')}});

 var lk=document.createElement('div');lk.className='card';
 lk.innerHTML=h3('قفل التطبيق')+'<div class="lvl">رمز من أربعة أرقام يُطلب عند كل فتح. يبقى على جهازك ولا يُرسل.</div>'
  +'<div class="row" style="gap:8px;margin-top:8px"><button class="btn sm alt" id="v37pin">'+(f.pin?'تغيير الرمز':'تعيين رمز')+'</button>'+(f.pin?'<button class="btn sm alt" id="v37pinx">إلغاء القفل</button>':'')+'</div>'
  +'<div class="row" style="padding:6px 0;margin-top:6px"><div class="sp">إخفاء محتوى التطبيق في قائمة التطبيقات الأخيرة</div><div class="chk '+(f.sec?'on':'')+'" id="v37sec">'+(f.sec?'✓':'')+'</div></div>'
  +'<div class="lvl">على أندرويد ٩ لا يوجد ضبابية، فيصبح محتوى التطبيق أسود في المعاينة.</div>';
 v.appendChild(lk);
 q('#v37pin').onclick=function(){setPin()};
 if(q('#v37pinx'))q('#v37pinx').onclick=function(){delete f.pin;save();toast('أُلغي القفل');render()};
 q('#v37sec').onclick=function(){f.sec=f.sec?0:1;save();try{if(N&&N.setSecure)N.setSecure(f.sec?1:0)}catch(e){};render()};
 if(f.sec){try{if(N&&N.setSecure)N.setSecure(1)}catch(e){}}

 var ad=document.createElement('div');ad.className='card';
 ad.innerHTML=h3('تجربة صوت الأذان')+'<div class="lvl">اسمع التسجيل قبل اختياره.</div><button class="btn sm alt" id="v37adp" style="margin-top:8px">تشغيل / إيقاف</button>';
 v.appendChild(ad);
 var playing=0;
 q('#v37adp').onclick=function(){
  playing=!playing;
  try{if(N&&N.previewAdhan)N.previewAdhan(playing?1:0);else toast('الصوت داخل تطبيق الأندرويد فقط')}catch(e){}
  this.textContent=playing?'إيقاف':'تشغيل / إيقاف';
 };
});

/* ---------- PIN lock ---------- */
function hash4(p){var h=7;for(var i=0;i<p.length;i++)h=(h*31+p.charCodeAt(i))%999983;return h}
function setPin(){
 var a=prompt('اكتب رمزاً من أربعة أرقام');if(a===null)return;
 if(!/^\d{4}$/.test(a)){toast('أربعة أرقام فقط');return}
 var b=prompt('أعد كتابة الرمز');if(b===null)return;
 if(a!==b){toast('الرمزان مختلفان');return}
 var f=F();f.pin=hash4(a);save();toast('تم تعيين القفل');render()}
window.setPin=setPin;
(function(){
 var f=F();if(!f.pin)return;
 var d=document.createElement('div');d.id='lock';
 d.innerHTML='<div style="color:#b9d8c6;font-size:16px">سِراج مقفل</div><div class="pin" id="lv"></div><div class="pad" id="lp">'
  +'123456789'.split('').map(function(x){return '<button data-d="'+x+'">'+ar(+x)+'</button>'}).join('')
  +'<button data-d="x">⌫</button><button data-d="0">٠</button><button data-d="?">؟</button></div>';
 document.body.appendChild(d);d.className='on';
 var buf='';
 function draw(){el('lv').textContent=buf.replace(/\d/g,function(x){return ar(+x)})}
 Array.prototype.forEach.call(d.querySelectorAll('[data-d]'),function(b){b.onclick=function(){
  var k=b.dataset.d;
  if(k==='x')buf=buf.slice(0,-1);
  else if(k==='?'){var h=prompt('للمساعدة اكتب رمز فتح الجهاز؟ لا يوجد استرجاع. اضغط إلغاء.');}
  else if(buf.length<4)buf+=k;
  draw();
  if(buf.length===4){setTimeout(function(){
   if(hash4(buf)===F().pin){d.className='';d.parentNode.removeChild(d);toast('أهلاً بك')}
   else{buf='';draw();toast('الرمز غير صحيح')}},120)}
 }});
 draw();
})();

/* ---------- changelog ---------- */
view('changelog','ما الجديد',function(v){
 v.innerHTML='<div class="card">'+h3('الإصدار ١٫٤ (v37)')+'<div class="lvl" style="line-height:2">'
 +'• دراسة الآية مع التفسير والملاحظات<br>'
 +'• بحث بجملة ناقصة، والآيات المتشابهة، ومواضع السجدة، وإحصاءات كل سورة<br>'
 +'• الموضوعات، ومواضع الكلمة، وبطاقات الكلمات المتكررة<br>'
 +'• آية اليوم مع وقفة يومية محفوظة على الجهاز<br>'
 +'• جلسة قراءة مؤقّتة، وإخفاء الكلمات تدريجياً، وتكرار آية بفاصل تختاره<br>'
 +'• علامة داخل السورة، وتنزيل السور التالية تلقائياً<br>'
 +'• حلقة عدّ للصلاة القادمة، وجدول الشهر، وتحذير قبل الأذان، والثلث الأخير<br>'
 +'• مدن السفر، ومساجدي بفارق دقائق، ومحوّل التاريخ، وقضاء الصلوات<br>'
 +'• سجلّ الأشهر، واستثناء الأيام، ومتابعة اليوم، ومؤقّت التركيز<br>'
 +'• سؤال اليوم، وخطة الحفظ، ومواقف وأدعية، والرقية<br>'
 +'• فلتر ليلي، وحجم خط مستقل، وتقليل الحركة، وقفل برمز<br>'
 +'</div><div class="lvl" style="margin-top:8px">مصادر النصوص الدينية كما هي في صفحة المصادر والتراخيص.</div></div>';
});
})();
/* ---------- v37 block 4a: word occurrences + spaced repetition ---------- */
(function(){
function F(){if(!S.f||typeof S.f!=='object')S.f={};return S.f}
function q(s,r){return (r||document).querySelector(s)}
function h3(t){return '<h3>'+t+'</h3>'}
function view(n,t,fn){TT[n]=t;VIEWS[n]=fn}

view('words','مواضع الكلمة',function(v){
 v.innerHTML='<input type="text" id="wq2" placeholder="اكتب كلمة من القرآن" autocomplete="off"><div class="lvl" id="wc2" style="margin:6px 0">يعرض كل آية وردت فيها الكلمة، من نص المصحف نفسه. لا معاني ولا ترجمة حرفية هنا.</div><div id="wl2"></div>';
 var t=null;
 q('#wq2').oninput=function(){clearTimeout(t);t=setTimeout(run,300)};
 function run(){
  var w=nrm(q('#wq2').value).replace(/[^\u0621-\u064A ]/g,'').trim();
  var out=q('#wl2');
  if(w.length<2){out.innerHTML='';q('#wc2').textContent='اكتب حرفين على الأقل';return}
  var res=[],needle=' '+w+' ';
  for(var s=0;s<114;s++){var arr=VERSES[s];
   for(var i=0;i<arr.length;i++){var txt=' '+nrm(arr[i]).replace(/[^\u0621-\u064A ]/g,' ').replace(/\s+/g,' ')+' ';
    if(txt.indexOf(needle)>=0)res.push([s+1,i+1])}}
  q('#wc2').textContent=res.length?('وردت في '+ar(res.length)+' آية'+(res.length>60?' — يعرض أول ٦٠':'')):'لم أجدها بهذه الصورة';
  out.innerHTML=res.slice(0,60).map(function(r){return '<div class="card" data-s="'+r[0]+'" data-a="'+r[1]+'"><div class="dk" style="font-size:16px;line-height:2">'+esc(VERSES[r[0]-1][r[1]-1].slice(0,160))+'</div><div class="lvl">'+esc(SURAHS[r[0]-1].name)+' · آية '+ar(r[1])+'</div></div>'}).join('');
  Array.prototype.forEach.call(out.querySelectorAll('[data-s]'),function(e){e.onclick=function(){go('study',{s:+e.dataset.s,n:+e.dataset.a})}});
 }
});

var DECK=null;
function deck(){
 if(DECK)return DECK;
 var cnt={},first={};
 for(var s=0;s<114;s++){var arr=VERSES[s];
  for(var i=0;i<arr.length;i++){
   var ws=nrm(arr[i]).replace(/[^\u0621-\u064A ]/g,' ').split(/\s+/);
   for(var k=0;k<ws.length;k++){var w=ws[k];if(w.length<3)continue;
    cnt[w]=(cnt[w]||0)+1;if(!first[w])first[w]=[s+1,i+1]}}}
 var list=Object.keys(cnt).filter(function(w){return cnt[w]>=12}).map(function(w){return {w:w,c:cnt[w],r:first[w]}});
 list.sort(function(a,b){return b.c-a.c});
 DECK=list.slice(0,300);return DECK}

view('srs','بطاقات الكلمات',function(v){
 var f=F();f.srs=f.srs||{};
 var today=Math.floor(Date.now()/864e5);
 var d=deck();
 var due=d.filter(function(x){var st=f.srs[x.w];return !st||st.due<=today});
 var known=d.filter(function(x){var st=f.srs[x.w];return st&&st.b>=5}).length;
 if(!due.length){
  v.innerHTML='<div class="card">'+h3('بطاقات الكلمات')+'<div class="lvl">لا بطاقات مستحقة اليوم. عُد غداً.</div><div class="lvl" style="margin-top:6px">الكلمات المحفوظة: '+ar(known)+' من '+ar(d.length)+'</div><button class="btn sm alt" id="srsr" style="margin-top:8px">مراجعة كل البطاقات</button></div>';
  q('#srsr').onclick=function(){Object.keys(f.srs).forEach(function(w){f.srs[w].due=0});save();render()};
  return}
 var card=due[0],st=f.srs[card.w]||{b:1};
 v.innerHTML='<div class="card"><div class="lvl">مستحق اليوم: '+ar(due.length)+' · المستوى '+ar(st.b||1)+'</div>'
  +'<div style="text-align:center;font-size:34px;margin:18px 0;font-family:QF,serif;color:#e9f3ec">'+esc(card.w)+'</div>'
  +'<div class="lvl" style="text-align:center">تظهر '+ar(card.c)+' مرة في المصحف</div>'
  +'<button class="btn alt sm" id="srsSh" style="margin-top:10px">أين وردت؟</button></div>'
  +'<div class="card"><div class="row" style="gap:8px"><button class="btn sm" id="srsGood" style="flex:1">أعرفها</button><button class="btn alt sm" id="srsBad" style="flex:1">أراجعها</button></div></div>';
 q('#srsSh').onclick=function(){go('study',{s:card.r[0],n:card.r[1]})};
 function grade(ok){
  var s2=f.srs[card.w]||{b:1,due:0};
  s2.b=ok?Math.min(5,(s2.b||1)+1):1;
  var iv=[0,1,3,7,16,30][s2.b]||1;
  s2.due=today+iv;f.srs[card.w]=s2;save();render()}
 q('#srsGood').onclick=function(){grade(1)};
 q('#srsBad').onclick=function(){grade(0)};
});
})();
/* ---------- v37 block 4b: repeat trainer, surah progress, adhkar times ---------- */
(function(){
function F(){if(!S.f||typeof S.f!=='object')S.f={};return S.f}
function q(s,r){return (r||document).querySelector(s)}
function h3(t){return '<h3>'+t+'</h3>'}
function view(n,t,fn){TT[n]=t;VIEWS[n]=fn}
function wrap(n,fn){var o=VIEWS[n];if(!o)return;VIEWS[n]=function(v,a){o(v,a);try{fn(v,a)}catch(e){}}}
var P5=['fajr','dhuhr','asr','maghrib','isha'];

view('repeat','تكرار آية',function(v){
 var sel='';for(var i=1;i<=114;i++)sel+='<option value="'+i+'">'+i+'</option>';
 v.innerHTML='<div class="card">'+h3('تكرار آية للحفظ')+'<div class="row" style="gap:6px;margin-top:6px"><span class="lvl">السورة</span><select id="rpS" style="flex:1">'+sel+'</select></div>'
 +'<div class="row" style="gap:6px;margin-top:6px"><span class="lvl">الآية</span><input id="rpA" type="number" min="1" value="1" style="width:70px;text-align:center"><span class="lvl">مرات</span><input id="rpN" type="number" min="1" max="30" value="5" style="width:64px;text-align:center"><span class="lvl">فاصل</span><input id="rpG" type="number" min="0" max="30" value="3" style="width:64px;text-align:center"><span class="lvl">ثانية</span></div>'
 +'<div class="gold" id="rpT" style="margin-top:10px;text-align:center">جاهز</div><button class="btn sm" id="rpGo" style="width:100%;margin-top:8px">ابدأ</button><div class="lvl" style="margin-top:8px">الصوت من تسجيل الحصري آية بآية، ويعمل بدون إنترنت إن كانت الآية محمّلة.</div></div>';
 var au=null,timer=null,left=0,total=0,run=0;
 function stop(){if(timer){clearTimeout(timer);timer=null}if(au){try{au.pause()}catch(e){}au=null}run=0;q('#rpGo').textContent='ابدأ'}
 q('#rpGo').onclick=function(){
  if(run){stop();q('#rpT').textContent='توقف';return}
  var s=+q('#rpS').value||1,a=+q('#rpA').value||1,n=+q('#rpN').value||5,g=+q('#rpG').value||0;
  if(a>VERSES[s-1].length){toast('السورة فيها '+ar(VERSES[s-1].length)+' آية');return}
  total=n;run=1;left=n;q('#rpGo').textContent='إيقاف';play();
  function play(){
   if(!run)return;
   var src=(window.hzLocal&&hzLocal(s,a))||hzUrl(s,a);
   au=new Audio(src);
   au.onended=function(){left--;q('#rpT').textContent='باقي '+ar(Math.max(0,left))+' من '+ar(total);
    if(left<=0){stop();q('#rpT').textContent='أتممت التكرار';if(N&&N.vibrate)N.vibrate(400);return}
    timer=setTimeout(play,g*1000)};
   au.onerror=function(){stop();q('#rpT').textContent='تعذّر التشغيل، حمّل الآية من الحفظ أولاً'};
   au.play().catch(function(){stop();q('#rpT').textContent='تعذّر التشغيل'});
  }
 };
});

wrap('quran',function(v){
 try{
  var rows=v.querySelectorAll('.list .it');
  if(rows.length!==114)return;
  var ptr=S.ptr||0;
  Array.prototype.forEach.call(rows,function(r,i){
   var s=i+1,start=OFF[s],end=OFF[s+1],pct=ptr<=start?0:ptr>=end?100:Math.round((ptr-start)/(end-start)*100);
   if(!pct)return;
   var nm=r.querySelector('.nm');if(!nm)return;
   var b=document.createElement('small');b.textContent=' · مقروء '+ar(pct)+'٪';nm.appendChild(b);
  });
 }catch(e){}
});

function extraAlarms2(){
 var out=[],t=timesFor(new Date()),now=Date.now(),f=F();
 function push(at,title,body){if(at>now&&at<now+20*3600e3)out.push({t:at,title:title,body:body,ch:'rem'})}
 if(f.pre)P5.forEach(function(k){push(Prayer.toDate(new Date(),t[k]).getTime()-600000,'بعد ١٠ دقائق: '+PN[k],'استعد لصلاة '+PN[k])});
 if(f.rep)P5.forEach(function(k){var base=Prayer.toDate(new Date(),t[k]).getTime();[10,20,30].forEach(function(m){push(base+m*60000,'تذكير: '+PN[k],'سجّل صلاة '+PN[k])})});
 if(f.adhkar){
  var m1=f.adhT1===undefined?360:f.adhT1,m2=f.adhT2===undefined?1020:f.adhT2;
  [0,1].forEach(function(dd){
   var d0=new Date();d0.setDate(d0.getDate()+dd);
   push(Prayer.toDate(d0,m1/60).getTime(),'أذكار الصباح','حان وقت أذكار الصباح');
   push(Prayer.toDate(d0,m2/60).getTime(),'أذكار المساء','حان وقت أذكار المساء');
  });
 }
 if(f.tah){var a1=Prayer.toDate(new Date(),t.maghrib).getTime(),a2=Prayer.toDate(new Date(),t.fajr).getTime();if(a2<a1)a2+=864e5;
  push(a1+(a2-a1)*2/3,'الثلث الأخير من الليل','وقت التهجد والدعاء');push(a1+864e5+(a2-a1)*2/3,'الثلث الأخير من الليل','وقت التهجد والدعاء')}
 return out}
scheduleExtra=function(){try{if(window.N&&N.addAlarms)N.addAlarms(JSON.stringify(extraAlarms2()))}catch(e){}};
(function(){
 var prev=scheduleAlarms;
 scheduleAlarms=function(){var r;try{r=prev&&prev()}catch(e){};try{scheduleExtra()}catch(e){};return r};
})();

wrap('notif',function(v){
 var f=F();
 function hh(m){return ('0'+Math.floor(m/60)).slice(-2)+':'+('0'+(m%60)).slice(-2)}
 var box=document.createElement('div');box.className='card';
 box.innerHTML=h3('وقت أذكار الصباح والمساء')+'<div class="row" style="gap:8px;margin-top:6px"><span class="lvl">الصباح</span><input id="v37t1" type="time" value="'+hh(f.adhT1===undefined?360:f.adhT1)+'" style="width:120px"><span class="lvl">المساء</span><input id="v37t2" type="time" value="'+hh(f.adhT2===undefined?1020:f.adhT2)+'" style="width:120px"></div><div class="lvl" style="margin-top:6px">يُجدول عند فتح التطبيق وعند تغيير المواقيت.</div>';
 v.appendChild(box);
 function set(id,key){q('#'+id).onchange=function(){var p=this.value.split(':');if(p.length<2)return;f[key]=(+p[0])*60+(+p[1]);save();scheduleExtra();toast('حُفظ')}}
 set('v37t1','adhT1');set('v37t2','adhT2');
});
})();
/* ---------- v37 block 5: custom dhikr, theme guard, first paint ---------- */
(function(){
function F(){if(!S.f||typeof S.f!=='object')S.f={};return S.f}
function syncCustom(){
 var f=F();window.__hap=(f.hap===0)?0:1;
 if(f.custom&&window.TK&&TK.indexOf(f.custom)<0)TK.push(f.custom);
 if(f.custom&&window.TK){var i=TK.indexOf(f.custom);if(i>=0){S.tasKind=i;save()}}
}
(function(){
 var o=VIEWS.tasbih;if(!o)return;
 VIEWS.tasbih=function(v,a){syncCustom();o(v,a)};
})();
(function(){
 var o=applyTheme;if(typeof o!=='function')return;
 applyTheme=function(){
  if(S.theme==='sepia'||S.theme==='light'||S.theme==='paper'){S.theme='dark';save()}
  return o.apply(this,arguments)};
 applyTheme();
})();
setTimeout(function(){try{if(cur)render()}catch(e){}},0);
})();
/* ---------- v37 block 6: apply saved privacy flag on start ---------- */
(function(){
 try{var f=(S.f&&typeof S.f==='object')?S.f:{};
  if(f.sec&&window.N&&N.setSecure)N.setSecure(1);
 }catch(e){}
})();


/* ================= v37 fonts and surah ornaments ================= */
(function(){
 var FONTS=[['Amiri','أميري'],['ScheherazadeNew','شهرزاد'],['NotoNaskhArabic','نسخ نوتو'],['Lateef','لطيف'],['Kitab','كتاب'],['Gulzar','جلزار'],['Harmattan','حرمتان'],['ArefRuqaa','رقعة'],['MarkaziText','مركزي'],['Cairo','القاهرة'],['ReemKufi','ريم كوفي'],['NotoKufiArabic','كوفي نوتو']];
 window.SIRAJ_FONTS=FONTS;
 function fqCss(){
  var fam=(S.f&&S.f.fq)||'';
  var e=document.getElementById('v37font');
  if(!e){e=document.createElement('style');e.id='v37font';document.head.appendChild(e)}
  e.textContent=fam?(".q{font-family:'"+fam+"',QF,serif !important}"):'';
 }
 fqCss();
 (function(){
  var o=VIEWS.settings;if(!o)return;
  VIEWS.settings=function(v,a){
   o(v,a);
   var f=(S.f&&typeof S.f==='object')?S.f:(S.f={});
   var d=document.createElement('div');d.className='card';
   d.innerHTML='<h3>خط المصحف</h3><div>'+FONTS.map(function(x){return '<span class="chip '+((f.fq||'')===x[0]?'on':'')+'" data-fq="'+x[0]+'">'+x[1]+'</span>'}).join(' ')+'</div><div class="lvl" style="margin-top:6px">كل الخطوط مضمّنة داخل التطبيق وتعمل بدون إنترنت، وكلها برخصة SIL OFL.</div>';
   v.appendChild(d);
   Array.prototype.forEach.call(d.querySelectorAll('[data-fq]'),function(e){e.onclick=function(){f.fq=e.dataset.fq;save();fqCss();render()}});
  };
 })();
 (function(){
  var o=VIEWS.reader;if(!o)return;
  VIEWS.reader=function(v,a){
   o(v,a);
   try{
    var qt=document.getElementById('qt');if(!qt||!a||!a.s)return;
    if(S.f&&S.f.noorn)return;
    var img=document.createElement('img');img.className='orn';img.alt='';
    img.src='orn/s'+('00'+a.s).slice(-3)+'.webp';
    qt.parentNode.insertBefore(img,qt);
   }catch(e){}
  };
 })();
})();


/* ================= v38: cream home, floating nav, open streak ================= */
(function(){
function q(s,r){return (r||document).querySelector(s)}
function el(id){return document.getElementById(id)}
var P5=['fajr','dhuhr','asr','maghrib','isha'];
function f12(h){
 if(h===undefined||isNaN(h))return '--:--';
 var m=Math.round(h*60),H=Math.floor(m/60)%24,M=m%60,ap=H<12?'ص':'م',hh=H%12;if(hh===0)hh=12;
 return ar(hh)+':'+ar(('0'+M).slice(-2))+' '+ap;
}
function hijParts(d){
 try{
  var p={};
  new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{month:'numeric',day:'numeric',year:'numeric'}).formatToParts(d).forEach(function(x){p[x.type]=+x.value});
  return {m:p.month,d:p.day,y:p.year};
 }catch(e){return null}
}
function daysToRamadan(){
 var h=hijParts(new Date());if(!h)return -1;
 if(h.m===9)return 0;
 var d=new Date();
 for(var i=1;i<=400;i++){
  var x=new Date(d.getFullYear(),d.getMonth(),d.getDate()+i),hp=hijParts(x);
  if(hp&&hp.m===9&&hp.d===1)return i;
 }
 return -1;
}
function nextFast(){
 var d=new Date(),w=d.getDay(),names=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
 for(var i=1;i<=7;i++){
  var x=new Date(d.getFullYear(),d.getMonth(),d.getDate()+i),ww=x.getDay();
  if(ww===1||ww===4)return {n:names[ww],in:i};
 }
 return null;
}

/* ---------- open streak ---------- */
function prevKey(){var d=new Date();d.setDate(d.getDate()-1);return key(d)}
function openTick(){
 if(!S.open||typeof S.open!=='object')S.open={cur:0,best:0,last:''};
 var o=S.open,today=key();
 if(o.last===today){if(!o.cur)o.cur=1;return}
 o.cur=(o.last===prevKey())?(o.cur||0)+1:1;
 o.best=Math.max(o.best||0,o.cur);
 o.last=today;save();
}
openTick();
streak=function(){return (S.open&&S.open.cur)||1};
window.openStreak=openTick;

/* ---------- cream palette + layout css ---------- */
var CSS=[
'.th-cream{--bg:#f7f0e2;--card:#fffdf8;--card2:#f2e8d4;--tx:#22302a;--mu:#6d7b72;--g:#1d7a4c;--g2:#14603a;--gold:#8f6a1c;--ln:#e6dbc2;--c-goal:#fdeef4;--c-goal2:#f8dbe7;--c-streak:#fff7d6;--c-fast:#fdeaf1;--c-ayah:#eef7f1;--heroTx:#0b3324;--heroSub:#12503a}',
'html:not(.th-cream){--ln:#1b2c20;--c-goal:#1d1620;--c-goal2:#2a1d2b;--c-streak:#241f10;--c-fast:#241318;--c-ayah:#101a13;--hero1:#0f3a29;--hero2:#0a2a1d;--heroTx:#e4f4ea;--heroSub:#9fc7ae}',
'.th-cream{--hero1:#a9d7f0;--hero2:#e9f5fd}',
'.th-cream body{background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'64\' height=\'64\'%3E%3Cpath d=\'M32 8 L56 32 L32 56 L8 32 Z\' fill=\'none\' stroke=\'%23ddcda8\' stroke-width=\'1\'/%3E%3C/svg%3E");background-size:64px 64px}',
'.th-cream .card{border-color:var(--ln)}',
'.th-cream #top{background:#fffdf8;border-color:var(--ln)}',
'.th-cream #top h1{color:#14603a}',
'.th-cream .btn.alt{background:#f2e8d4;border-color:#e0d3b6;color:#22302a}',
'.th-cream .chip{border-color:#e0d3b6;color:#5c6b60}',
'.th-cream .chk{border-color:#1d7a4c;color:#fff}',
'.th-cream .it .num{border-color:#1d7a4c;color:#14603a}',
'.th-cream .bar{background:#e9dfc8}',
'.h38-hero{position:relative;border-radius:22px;overflow:hidden;padding:14px 14px 0;margin-bottom:12px;background:linear-gradient(180deg,var(--hero1),var(--hero2));box-shadow:0 8px 20px rgba(20,60,40,.10)}',
'.h38-hero .city{font-size:12.5px;color:var(--heroSub)}',
'.h38-hero .lbl{font-size:12.5px;color:var(--heroSub);margin-top:6px}',
'.h38-hero .nm{font-size:23px;font-weight:700;color:var(--heroTx)}',
'.h38-hero .tm{font-size:27px;font-weight:700;color:var(--heroTx);letter-spacing:.5px}',
'.h38-hero .cd{font-size:12.5px;color:var(--heroSub);margin-top:2px}',
'.h38-mosque{display:block;width:calc(100% + 28px);margin:6px -14px 0;height:54px}',
'.h38-times{display:flex;gap:3px;justify-content:space-between;background:rgba(255,255,255,.55);border-radius:14px;padding:6px 4px;margin:6px 0 12px}',
'html:not(.th-cream) .h38-times{background:rgba(255,255,255,.06)}',
'.th-cream .h38-times{background:rgba(255,255,255,.6)}',
'.h38-pt{flex:1;text-align:center;border-radius:10px;padding:4px 0}',
'.h38-pt b{display:block;font-size:11.5px;font-weight:500;color:var(--heroSub)}',
'.h38-pt span{display:block;font-size:12.5px;color:var(--heroTx);font-weight:700;direction:ltr}',
'.h38-pt.on{background:rgba(20,96,58,.16)}',
'.h38-pills{display:flex;gap:7px;overflow-x:auto;padding:0 2px 10px;scrollbar-width:none}',
'.h38-pills::-webkit-scrollbar{display:none}',
'.h38-pill{flex:0 0 auto;background:var(--card);border:1px solid var(--ln);border-radius:999px;padding:8px 15px;font-size:14px;color:var(--tx);box-shadow:0 2px 6px rgba(0,0,0,.04)}',
'.h38-pill:active{background:var(--card2)}',
'.h38-card{border-radius:20px;padding:14px;margin-bottom:12px;border:1px solid var(--ln);box-shadow:0 4px 14px rgba(20,60,40,.06)}',
'.h38-goal{background:linear-gradient(135deg,var(--c-goal),var(--c-goal2))}',
'.h38-streak{background:var(--c-streak)}',
'.h38-fast{background:var(--c-fast)}',
'.h38-ayah{background:var(--c-ayah)}',
'.h38-card h4{margin:0 0 8px;font-size:14px;font-weight:700;color:var(--tx);opacity:.75}',
'.h38-ring{position:relative;width:86px;height:86px;flex:none}',
'.h38-ring .pc{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:17px;font-weight:700;color:var(--g2)}',
'.h38-big{font-size:22px;font-weight:700;color:var(--tx)}',
'.h38-chip{display:inline-block;background:rgba(255,255,255,.6);border:1px solid rgba(0,0,0,.06);border-radius:12px;padding:6px 10px;margin:4px 4px 0 0;font-size:13px;color:var(--tx)}',
'html:not(.th-cream) .h38-chip{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.08)}',
'.h38-chip b{color:var(--g2)}',
'.h38-flame{width:44px;height:44px;flex:none}',
'.h38-sh{background:none;border:0;font-size:19px;color:var(--g2);padding:4px 6px}',
'.h38-pt-row{display:flex;align-items:center;gap:10px;padding:9px 2px;border-bottom:1px solid var(--ln)}',
'.h38-pt-row:last-child{border-bottom:0}',
'.h38-pt-row .t{font-size:14px;color:var(--mu);direction:ltr;width:76px;text-align:left}',
'.h38-tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;margin-bottom:14px}',
'.h38-tile{background:var(--card);border:1px solid var(--ln);border-radius:18px;padding:12px 6px;text-align:center;box-shadow:0 3px 10px rgba(20,60,40,.05)}',
'.h38-tile i{display:flex;align-items:center;justify-content:center;width:42px;height:42px;margin:0 auto 6px;border-radius:14px;font-size:20px;font-style:normal;color:#fff;background:var(--g)}',
'.h38-tile span{font-size:12.5px;color:var(--tx)}',
'.h38-tile.t1 i{background:#2f8f5b}.h38-tile.t2 i{background:#3f7fb8}.h38-tile.t3 i{background:#b8873a}',
'.h38-tile.t4 i{background:#8a5aa8}.h38-tile.t5 i{background:#c06a8a}.h38-tile.t6 i{background:#2f8f7f}',
'#tabs{position:fixed;left:12px;right:12px;bottom:10px;background:var(--card);border:1px solid var(--ln);border-radius:26px;padding:6px;box-shadow:0 8px 24px rgba(10,40,25,.18);z-index:40;display:flex}',
'#tabs button{flex:1;border-radius:20px;padding:4px 0 3px;font-size:11.5px;color:var(--mu);display:flex;flex-direction:column;align-items:center;gap:1px}',
'#tabs button b{display:flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:50%;font-size:19px;font-weight:400}',
'#tabs button.on{color:var(--g2)}',
'#tabs button.on b{background:var(--g);color:#fff}',
'#view{padding-bottom:122px}',
'.th-cream #tabs{background:#fffdf8}'
].join('\n');
(function(){
 var s=document.createElement('style');s.id='v38css';s.textContent=CSS;document.head.appendChild(s);
})();

/* ---------- theme: cream default, keep dark themes ---------- */
(function(){
 var orig=applyTheme;
 applyTheme=function(){
  if(!S.theme)S.theme='cream';
  if(S.theme==='cream'){
   document.documentElement.className='th-sepia th-cream';
   document.documentElement.style.setProperty('--qlh',S.lh||2.3);
   return;
  }
  return orig.apply(this,arguments);
 };
 applyTheme();
})();

var MOSQUE='<svg class="h38-mosque" viewBox="0 0 340 54" preserveAspectRatio="none" aria-hidden="true">'
+'<path d="M0 54 L0 44 L30 44 L30 30 Q36 30 38 22 L42 8 L46 22 Q48 30 54 30 L54 44 L96 44 Q96 26 122 22 Q148 26 148 44 L186 44 L186 34 Q190 34 191 26 L193 14 L195 26 Q196 34 200 34 L200 44 L244 44 Q244 24 272 20 Q300 24 300 44 L340 44 L340 54 Z" fill="rgba(12,70,44,.55)"/>'
+'<path d="M30 30 L54 30" stroke="rgba(255,255,255,.35)" stroke-width="1"/>'
+'</svg>';

/* ---------- home ---------- */
try{TABS.unshift(['home','⌂','الرئيسية'])}catch(e){}
VIEWS.home=function(v){
 try{
 var now=new Date(),t=timesFor(now),np=nextPrayer(),d=day(),L=lvl(),l=chList();
 var done=0;for(var i=0;i<l.length;i++)if(l[i].done)done++;
 var tot=l.length||1,pct=Math.round(done/tot*100);
 var o=S.open||{cur:1,best:1};
 var prDone=0;P5.forEach(function(k){if(d.pr&&d.pr[k])prDone++});
 var adh=0;try{adh=Object.keys(d.ad||{}).length}catch(e){}
 var C=2*Math.PI*34,off=C*(1-pct/100);
 var h='';
 h+='<div class="h38-hero">'
  +'<div class="row" style="align-items:flex-start">'
  +'<div class="sp"><div class="city">'+esc(S.city.n)+' · '+DAYN[now.getDay()]+' '+ar(now.getDate())+'/'+ar(now.getMonth()+1)+'</div>'
  +'<div class="lbl">الصلاة القادمة</div><div class="nm">'+(np?PN[np.k]:'—')+'</div></div>'
  +'<div style="text-align:center"><div class="tm">'+(np?f12(t[np.k]):'--:--')+'</div><div class="cd" id="h38cd"></div></div>'
  +'</div>'+MOSQUE
  +'<div class="h38-times">'+P5.map(function(k){
     return '<div class="h38-pt'+((np&&np.k===k)?' on':'')+'" data-pt="'+k+'"><b>'+PN[k]+'</b><span>'+f12(t[k])+'</span></div>'}).join('')+'</div>'
  +'</div>';
 h+='<div class="h38-pills">'
  +'<span class="h38-pill" data-sc="s-goal">هدفي اليوم</span>'
  +'<span class="h38-pill" data-sc="s-streak">سلسلتي</span>'
  +'<span class="h38-pill" data-sc="s-ayah">آية اليوم</span>'
  +'<span class="h38-pill" data-sc="s-tiles">اختصارات</span>'
  +'<span class="h38-pill" data-go="prayer">تغيير المدينة</span></div>';
 h+='<div class="h38-card h38-goal" id="s-goal"><div class="row">'
  +'<div class="h38-ring"><svg width="86" height="86" viewBox="0 0 86 86"><circle cx="43" cy="43" r="34" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="9"/><circle cx="43" cy="43" r="34" fill="none" stroke="#1d7a4c" stroke-width="9" stroke-linecap="round" stroke-dasharray="'+C.toFixed(1)+'" stroke-dashoffset="'+off.toFixed(1)+'" transform="rotate(-90 43 43)"/></svg><div class="pc"><span style="unicode-bidi:isolate">'+ar(pct)+'٪</span></div></div>'
  +'<div class="sp" style="padding-right:8px"><div class="h38-big">'+esc(L.t)+'</div><div class="lvl">'+ar(S.pts)+' نقطة · المستوى '+ar(L.L)+'</div>'
  +'<div style="margin-top:4px"><span class="h38-chip"><b>'+ar(done)+'/'+ar(tot)+'</b> من مهام اليوم</span></div></div></div>'
  +'<div style="margin-top:8px">'
  +'<span class="h38-chip" data-go="prayer"><b>'+ar(prDone)+'/٥</b> صلوات</span>'
  +'<span class="h38-chip" data-go="adhkar"><b>'+ar(adh)+'</b> أذكار</span>'
  +'<span class="h38-chip" data-go="wird"><b>'+ar(d.read||0)+'</b> آية</span>'
  +'<span class="h38-chip" data-go="tasbih"><b>'+ar(d.tas||0)+'</b> تسبيح</span></div></div>';
 h+='<div class="h38-card h38-streak" id="s-streak"><div class="row">'
  +'<svg class="h38-flame" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4c3 7 9 9 9 17a9 9 0 0 1-18 0c0-4 2-6 4-9 1 3 2 4 4 4-1-4-1-8 1-12z" fill="#e2703a"/><path d="M24 22c1.6 3 4 4 4 7.6a4 4 0 0 1-8 0c0-2 1.4-3 2.6-4.6.4 1.2 1 1.6 1.4 1.6-.3-1.5-.3-3.2 0-4.6z" fill="#ffd166"/></svg>'
  +'<div class="sp" style="padding-right:8px"><div class="h38-big">'+ar(o.cur)+' يوم</div><div class="lvl">أفضل سلسلة: '+ar(o.best)+' يوم</div></div>'
  +'<div style="text-align:center"><div class="lvl">فجر اليوم</div><div class="h38-big" style="font-size:18px">'+((d.pr&&d.pr.fajr)?'✓':'—')+'</div></div></div>'
  +'<div style="margin-top:6px"><span class="h38-chip"><b>'+ar(achCount(o.best))+'/٦</b> إنجازات</span>'
  +'<span class="h38-chip" data-go="heat">سجلّي</span></div></div>';
 var nf=nextFast(),rm=daysToRamadan();
 h+='<div class="h38-card h38-fast"><h4>الصيام القادم</h4><div class="row"><div class="sp"><div class="h38-big" style="font-size:19px">'+(nf?('يوم '+nf.n):'—')+'</div>'
  +'<div class="lvl">'+(nf?('بعد '+ar(nf.in)+' يوم'):'')+'</div></div>'
  +'<div style="text-align:center"><div class="lvl">رمضان</div><div class="h38-big" style="font-size:17px">'+(rm===0?'هذا الشهر':(rm>0?('بعد '+ar(rm)+' يوم'):'—'))+'</div></div></div></div>';
 var a=(function(){var total=0,i;for(i=0;i<114;i++)total+=VERSES[i].length;var n2=new Date(),doy=Math.floor((n2-new Date(n2.getFullYear(),0,0))/864e5);var k=(doy*7+n2.getFullYear())%total;for(i=0;i<114;i++){if(k<VERSES[i].length)return[i+1,k+1];k-=VERSES[i].length}return[1,1]})();
 var H=HADITH[hadithToday()]||{},ht=H.t||H.text||H.txt||'',hs=H.src||H.source||'';
 h+='<div class="h38-card h38-ayah" id="s-ayah"><div class="row"><h4 class="sp">آية اليوم</h4><button class="h38-sh" data-sh="a">⤴</button></div>'
  +'<div class="q" style="font-size:20px;line-height:2;margin:0">'+esc(VERSES[a[0]-1][a[1]-1])+'</div>'
  +'<div class="lvl">'+esc(SURAHS[a[0]-1].name)+' · آية '+ar(a[1])+'</div>'
  +'<button class="btn alt sm" id="h38ra" style="margin-top:8px">اقرأها في المصحف</button></div>';
 if(ht){
 h+='<div class="h38-card"><div class="row"><h4 class="sp">حديث اليوم</h4><button class="h38-sh" data-sh="h">⤴</button></div>'
  +'<div class="dk" style="font-size:17px;line-height:2;margin:0">'+esc(ht.length>240?ht.slice(0,240)+'…':ht)+'</div>'
  +(hs?'<div class="lvl" style="margin-top:6px">'+esc(hs)+'</div>':'')
  +'<button class="btn alt sm" id="h38rh" style="margin-top:8px">بقية الأحاديث</button></div>';
 }
 h+='<div class="h38-tiles" id="s-tiles">'
  +[['tasbih','t1','✿','المسبحة'],['adhkar','t2','✦','الأذكار'],['quran','t3','❖','القرآن'],['hifz','t4','◉','الحفظ'],['hijri','t5','☾','التقويم'],['goals','t6','★','نقاطي']]
    .map(function(x){return '<div class="h38-tile '+x[1]+'" data-go="'+x[0]+'"><i>'+x[2]+'</i><span>'+x[3]+'</span></div>'}).join('')
  +'</div>';
 v.innerHTML=h;

 function cd(){
  var e=el('h38cd');if(!e||!np)return;
  var ms=np.dt.getTime()-Date.now();
  if(ms<=0){e.textContent='حان وقتها';return}
  var hh=Math.floor(ms/3600000),mm=Math.floor(ms%3600000/60000),ss=Math.floor(ms%60000/1000);
  e.textContent='باقي '+(hh?ar(hh)+' س ':'')+ar(mm)+' د '+ar(ss)+' ث';
 }
 cd();
 try{if(timer)clearInterval(timer);timer=setInterval(cd,1000)}catch(e){}

 Array.prototype.forEach.call(v.querySelectorAll('[data-sc]'),function(e){e.onclick=function(){
   var x=el(e.dataset.sc);if(x&&x.scrollIntoView)x.scrollIntoView({behavior:'smooth',block:'start'})}});
 Array.prototype.forEach.call(v.querySelectorAll('[data-go]'),function(e){e.onclick=function(){go(e.dataset.go)}});
 Array.prototype.forEach.call(v.querySelectorAll('[data-pt]'),function(e){e.onclick=function(){go('prayer')}});
 if(el('h38ra'))el('h38ra').onclick=function(){go('reader',{s:a[0],a:a[1]})};
 if(el('h38rh'))el('h38rh').onclick=function(){go('hadith')};
 Array.prototype.forEach.call(v.querySelectorAll('[data-sh]'),function(e){e.onclick=function(){
   if(e.dataset.sh==='a')shareText(VERSES[a[0]-1][a[1]-1]+'\n— سورة '+SURAHS[a[0]-1].name+' ('+ar(a[1])+')\nسِراج');
   else shareText(ht+'\n— '+(hs||'')+'\nسِراج')}});
 }catch(err){
  v.innerHTML='<div class="card"><h3>الرئيسية</h3><div class="lvl">تعذّر بناء الصفحة: '+esc(String(err&&err.message||err))+'</div></div>';
 }
};
function achCount(best){
 var th=[1,3,7,30,100,365],n=0;for(var i=0;i<th.length;i++)if(best>=th[i])n++;return n;
}
window.achCount=achCount;

/* ---------- settings: theme chips incl. cream ---------- */
(function(){
 var o=VIEWS.settings;if(!o)return;
 VIEWS.settings=function(v,a){
  o(v,a);
  var host=v.querySelector('[data-th2]');if(!host)return;
  var parent=host.parentNode;
  Array.prototype.forEach.call(parent.querySelectorAll('[data-th2]'),function(e){e.className='chip'});
  var c=document.createElement('span');
  c.className='chip'+((S.theme==='cream'||!S.theme)?' on':'');
  c.textContent='كريمي';c.setAttribute('data-th3','cream');
  parent.insertBefore(c,parent.firstChild);
  c.onclick=function(){S.theme='cream';save();applyTheme();render()};
  Array.prototype.forEach.call(parent.querySelectorAll('[data-th2]'),function(e){
   if(S.theme!=='cream')e.classList.add('on');
  });
 };
})();

/* ---------- about: prayer verification source ---------- */
(function(){
 var o=VIEWS.about;if(!o)return;
 VIEWS.about=function(v,a){
  o(v,a);
  var d=document.createElement('div');d.className='card';
  d.innerHTML='<h3>التحقق من مواقيت الصلاة</h3><div class="lvl" style="line-height:2">'
   +'الطريقة الافتراضية لمصر: زوايا ١٩٫٥ و١٧٫٥ والعصر بظل المثل، وهي طريقة الهيئة المصرية العامة للمساحة.<br>'
   +'قورنت مواقيت التطبيق بجدول الهيئة الرسمي يوم ٦ ديسمبر ٢٠٢٦: طنطا والقاهرة مطابقتان في الصلوات الست، وباقي محافظات الجدول بفارق دقيقة أو دقيقتين في بعض الصلوات بسبب نقطة المرجع التي تستخدمها الهيئة لكل مدينة.<br>'
   +'المصدر: esa.gov.eg/praytimes.aspx (الهيئة المصرية العامة للمساحة) و dar-alifta.org/ar/prayer (دار الإفتاء المصرية).'
   +'</div>';
  var first=v.firstChild;
  v.insertBefore(d,first||null);
 };
})();
})();


/* ================= v39: streak in the top header ================= */
(function(){
function el(id){return document.getElementById(id)}
var FLAME='<svg viewBox="0 0 48 48" width="15" height="15" aria-hidden="true"><path d="M24 4c3 7 9 9 9 17a9 9 0 0 1-18 0c0-4 2-6 4-9 1 3 2 4 4 4-1-4-1-8 1-12z" fill="#e2703a"/><path d="M24 22c1.6 3 4 4 4 7.6a4 4 0 0 1-8 0c0-2 1.4-3 2.6-4.6.4 1.2 1 1.6 1.4 1.6-.3-1.5-.3-3.2 0-4.6z" fill="#ffd166"/></svg>';
(function(){
 var s=document.createElement('style');
 s.textContent='.hdr-streak{display:flex;align-items:center;gap:4px;background:var(--card2);border:1px solid var(--ln);border-radius:999px;padding:3px 9px 3px 7px;font-size:13px;font-weight:700;color:var(--tx);flex:none}'
 +'.hdr-streak b{font-size:14px;color:var(--tx)}'
 +'.th-cream .hdr-streak{background:#fff3cf;border-color:#efdfae}'
 +'#top h1{flex:0 0 auto;margin:0 2px 0 0}';
 document.head.appendChild(s);
})();
function paint(){
 var e=el('hdrStreak');if(!e)return;
 var o=S.open||{cur:1,best:1};
 e.innerHTML=FLAME+'<b>'+ar(o.cur||1)+'</b>';
}
(function(){
 var top=el('top');if(!top)return;
 if(!el('hdrStreak')){
  var sp=document.createElement('span');sp.id='hdrStreak';sp.className='hdr-streak';
  sp.title='سلسلة الأيام';
  sp.onclick=function(){try{go('heat')}catch(e){}};
  var h1=top.querySelector('h1');
  if(h1&&h1.parentNode===top){h1.parentNode.insertBefore(sp,h1.nextSibling)}else{top.appendChild(sp)}
  if(!document.getElementById('hdrSp')){var g=document.createElement('span');g.id='hdrSp';g.style.flex='1';top.appendChild(g)}
 }
 paint();
 var r=render;
 render=function(){var out=r.apply(this,arguments);try{paint()}catch(e){}return out};
 var ot=window.openStreak;
 if(typeof ot==='function'){window.openStreak=function(){var x=ot.apply(this,arguments);try{paint()}catch(e){}return x}}
})();
})();

})();
