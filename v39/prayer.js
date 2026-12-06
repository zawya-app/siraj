// Prayer times: standard solar-position method (published equations, as used by praytimes.org)
(function(){
var R=Math.PI/180;
function sin(d){return Math.sin(d*R)}function cos(d){return Math.cos(d*R)}function tan(d){return Math.tan(d*R)}
function asin(x){return Math.asin(x)/R}function acos(x){return Math.acos(Math.max(-1,Math.min(1,x)))/R}function atan2(y,x){return Math.atan2(y,x)/R}
function acot(x){return Math.atan(1/x)/R}
function fa(a){return a-360*Math.floor(a/360)}function fh(h){return h-24*Math.floor(h/24)}
function julian(y,m,d){if(m<=2){y-=1;m+=12}var A=Math.floor(y/100),B=2-A+Math.floor(A/4);return Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+B-1524.5}
function sunPos(jd){var D=jd-2451545.0,g=fa(357.529+0.98560028*D),q=fa(280.459+0.98564736*D),L=fa(q+1.915*sin(g)+0.020*sin(2*g)),e=23.439-0.00000036*D;
 var RA=atan2(cos(e)*sin(L),cos(L))/15;return{decl:asin(sin(e)*sin(L)),eqt:q/15-fh(RA)}}
var METHODS={egypt:{n:'الهيئة المصرية العامة للمساحة',f:19.5,i:17.5},mwl:{n:'رابطة العالم الإسلامي',f:18,i:17},karachi:{n:'جامعة العلوم الإسلامية - كراتشي',f:18,i:18},isna:{n:'أمريكا الشمالية (ISNA)',f:15,i:15},makkah:{n:'أم القرى (مكة)',f:18.5,imin:90,iram:120},
 gulf:{n:'منطقة الخليج',f:19.5,imin:90},kuwait:{n:'الكويت',f:18,i:17.5},qatar:{n:'قطر',f:18,imin:90},sea:{n:'سنغافورة وماليزيا وإندونيسيا',f:20,i:18},turkey:{n:'ديانت - تركيا',f:18,i:17,tune:{sunrise:-7,dhuhr:5,asr:4,maghrib:7}},tunisia:{n:'تونس',f:18,i:18},algeria:{n:'الجزائر',f:18,i:17},morocco:{n:'المغرب',f:19,i:17,tune:{dhuhr:5,maghrib:5}},jordan:{n:'الأردن (وزارة الأوقاف)',f:18,i:18,mdel:5},tehran:{n:'جامعة طهران',f:17.7,i:14,mang:4.5}};
var CCM={EG:'egypt',LY:'egypt',SD:'egypt',SS:'egypt',SA:'makkah',AE:'gulf',BH:'gulf',OM:'gulf',KW:'kuwait',QA:'qatar',JO:'jordan',PK:'karachi',IN:'karachi',BD:'karachi',AF:'karachi',ID:'sea',MY:'sea',SG:'sea',BN:'sea',TR:'turkey',TN:'tunisia',DZ:'algeria',MA:'morocco',IR:'tehran',US:'isna',CA:'isna',MX:'isna'};
function defMethod(cc){return CCM[cc]||'mwl'}
function ramadan(date){try{return +new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{month:'numeric'}).formatToParts(new Date(date.getFullYear(),date.getMonth(),date.getDate(),12)).filter(function(p){return p.type==='month'})[0].value===9}catch(e){return false}}
function compute(date,lat,lng,tz,method,hanafi){
 var m=METHODS[method]||METHODS.egypt,jdBase=julian(date.getFullYear(),date.getMonth()+1,date.getDate())-lng/(15*24);
 function mid(t){return fh(12-sunPos(jdBase+t/24).eqt)}
 function at(angle,t,ccw){var d=sunPos(jdBase+t/24).decl,c=(-sin(angle)-sin(d)*sin(lat))/(cos(d)*cos(lat));if(c<-1||c>1)return NaN;var v=acos(c)/15;return mid(t)+(ccw?-v:v)}
 function asrT(f,t){var d=sunPos(jdBase+t/24).decl,ang=-acot(f+tan(Math.abs(lat-d)));return at(ang,t,false)}
 var t={fajr:5,sunrise:6,dhuhr:12,asr:13,maghrib:18,isha:18};
 for(var k=0;k<2;k++){
  t.fajr=at(m.f,t.fajr,true);t.sunrise=at(0.833,t.sunrise,true);t.dhuhr=mid(t.dhuhr);t.asr=asrT(hanafi?2:1,t.asr);t.maghrib=m.mang?at(m.mang,t.maghrib,false):at(0.833,t.maghrib,false);
  var sset=at(0.833,t.maghrib,false);if(m.mang&&isNaN(t.maghrib))t.maghrib=sset;
  if(m.mdel)t.maghrib=sset+m.mdel/60;
  var im=m.imin?(m.iram&&ramadan(date)?m.iram:m.imin):0;
  t.isha=im?t.maghrib+im/60:at(m.i,t.isha,false);
  t.sset=sset;
 }
 // high latitudes: angle-based night portion (praytimes.org AngleBased)
 var night=fh(t.sunrise-t.sset);if(isNaN(night))night=NaN;
 if(!isNaN(night)){
  var pf=m.f/60*night,df=fh(t.sunrise-t.fajr);if(isNaN(t.fajr)||df>pf)t.fajr=t.sunrise-pf;
  if(!m.imin){var pi=m.i/60*night,di=fh(t.isha-t.sset);if(isNaN(t.isha)||di>pi)t.isha=t.sset+pi}}
 var adj=tz-lng/15,out={};
 ['fajr','sunrise','dhuhr','asr','maghrib','isha'].forEach(function(k){out[k]=fh(t[k]+adj+0.5/60+((m.tune&&m.tune[k])||0)/60)});
 return out}
var TZC={};
function tzOffset(tz,d){var y=d.getFullYear(),mo=d.getMonth(),da=d.getDate(),key=tz+y+'-'+mo+'-'+da;if(key in TZC)return TZC[key];var r=NaN;
 try{var u=Date.UTC(y,mo,da,12),p={};new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'}).formatToParts(new Date(u)).forEach(function(x){p[x.type]=+x.value});
 r=(Date.UTC(p.year,p.month-1,p.day,p.hour%24,p.minute,p.second)-u)/36e5}catch(e){}
 TZC[key]=r;return r}
function toDate(date,h){var mins=Math.floor(h*60);return new Date(date.getFullYear(),date.getMonth(),date.getDate(),0,mins,0,0)}
function fmt(h){if(isNaN(h))return '--:--';var m=Math.floor(h*60),H=Math.floor(m/60)%24,M=m%60;return (H<10?'0':'')+H+':'+(M<10?'0':'')+M}
window.Prayer={CCM:CCM,tzOffset:tzOffset,METHODS:METHODS,defMethod:defMethod,compute:compute,toDate:toDate,fmt:fmt};
})();
