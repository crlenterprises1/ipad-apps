var KEY='strongtogether.v1',S,view='today',mealDay=0,progP=0,metric='wt',setupStep=0,P=null,anim=null,sel={},saveBad=false;
function $(i){return document.getElementById(i);}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function iso(d){function z(n){return (n<10?'0':'')+n;}return d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate());}
function dte(s){var a=s.split('-');return new Date(+a[0],a[1]-1,+a[2],12);}
function add(s,n){var d=dte(s);d.setDate(d.getDate()+n);return iso(d);}
function diff(a,b){return Math.round((dte(b)-dte(a))/864e5);}
function today(){return iso(new Date());}
var MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],DAY=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
function nice(s){var d=dte(s);return MON[d.getMonth()]+' '+d.getDate();}
function person(n){return {n:n,sex:'',age:'',ft:'',inch:'',wt:'',act:1,exp:0,goal:'lean',gw:'',pro:{},flag:0,adj:{},vol:0};}
function fresh(){return {v:1,ready:0,plan:{start:today(),weeks:12,days:3,mins:30,equip:{},why:'',rew:['','','']},p:[person(''),person('')],avoid:{},log:{},wo:[],body:[],swap:{},load:[{},{}],load0:[{},{}],shop:{},play:null};}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY));if(s&&s.v===1){S=s;return;}}catch(e){}S=fresh();}
function save(){plateC={};try{localStorage.setItem(KEY,JSON.stringify(S));saveBad=false;ySoon();}catch(e){saveBad=true;toast('This iPad could not save that. Turn off Private Browsing, or free up some space.');}}
var tt;function toast(m){var t=$('toast');t.innerHTML=esc(m);t.style.display='block';clearTimeout(tt);tt=setTimeout(function(){t.style.display='none';},3500);}
function name(p){return S.p[p].n||('Partner '+(p+1));}
function dot(p){return '<i class="dot d'+p+'"></i>';}
function r1(n){return Math.round(n*10)/10;}
function fr(n){var w=Math.floor(n+.001),f=Math.round((n-w)*4),t=['','¼','½','¾'];if(f===4){w++;f=0;}return (w||!f?w:'')+t[f];}
function commas(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,',');}

/* ---- numbers ---- */
function hgt(p){var x=S.p[p];return (+x.ft)*12+(+x.inch||0);}
function bodies(p){return S.body.filter(function(b){return b.p===p;}).sort(function(a,b){return a.d<b.d?-1:1;});}
function lastWith(p,k){var b=bodies(p),i;for(i=b.length-1;i>=0;i--)if(b[i][k])return b[i];return null;}
function curWt(p){var b=lastWith(p,'wt');return b?b.wt:+S.p[p].wt;}
function bmi(w,h){return w*703/(h*h);}
function bmiName(b){return b<18.5?'Underweight range':b<25?'Healthy range':b<30?'Overweight range':'Obesity range';}
function fat(p,b){var h=hgt(p),v,L=function(x){return Math.log(x)/Math.LN10;};if(!b.waist||!b.neck||!h)return null;
  if(S.p[p].sex==='m'){if(b.waist<=b.neck)return null;v=86.010*L(b.waist-b.neck)-70.041*L(h)+36.76;}
  else{if(!b.hip||b.waist+b.hip<=b.neck)return null;v=163.205*L(b.waist+b.hip-b.neck)-97.684*L(h)-78.387;}
  return v>=4&&v<=60?v:null;}
function target(p){var x=S.p[p],w=curWt(p),h=hgt(p);if(x.flag||!w||!h||!x.age||x.age<18||!x.sex)return null;
  var kg=w*.4536,bmr=10*kg+6.25*h*2.54-5*x.age+(x.sex==='m'?5:-161),t=bmr*[1.2,1.375,1.55][x.act],b=bmi(w,h),d=0;
  if(x.goal==='lean'&&b>=21&&!(x.gw&&w<=+x.gw))d=Math.min(500,t*.2);
  var fl=x.sex==='m'?1500:1200,k=Math.max(fl,t-d),ref=b>25?(25*h*h/703+.25*(w-25*h*h/703))*.4536:kg;
  k=Math.round(k/50)*50;return {k:k,p:Math.round(Math.min(ref*(x.prot?2:1.6),k*.35/4)/5)*5,d:Math.max(0,t-k),t:t};}
function outlook(p){var t=target(p),x=S.p[p],w=curWt(p),n=S.plan.weeks,s;if(!t||x.goal!=='lean'||t.d<100)return '';
  var hi=Math.min(t.d*7/3500,2)*n,lo=hi*.5;
  s='Following the plan most days, about '+Math.max(1,Math.round(lo))+' to '+Math.round(hi)+' lb down in '+n+' weeks is realistic.';
  if(x.gw&&w>+x.gw){var need=w-x.gw,r=t.d*7/3500;s+=' Your goal is '+r1(need)+' lb away, roughly '+Math.max(1,Math.round(need/r))+' to '+Math.round(need/(r*.5))+' weeks.';}
  return s;}

/* ---- plan ---- */
function week(d){var n=Math.floor(diff(S.plan.start,d||today())/7)+1;return Math.max(1,n);}
function phase(w){var r=w/S.plan.weeks;return r<=.34?0:r<=.67?1:2;}
var PH=['Foundation','Build','Strong'];
function light(w){return w%4===0&&w<S.plan.weeks;}
var LIFT={2:[1,4],3:[1,3,5],4:[1,2,4,5]};
function kind(d){var k=dte(d).getDay();return k===0?'rest':LIFT[S.plan.days].indexOf(k)>=0?'lift':'walk';}
function isLift(e){return e.t!=='walk';}
function lifts(p,from,to){return S.wo.filter(function(e){return isLift(e)&&e.w.indexOf(p)>=0&&e.d>=from&&(!to||e.d<=to);}).length;}
function nextWo(){return 'ABC'.charAt(Math.min(lifts(0,S.plan.start),lifts(1,S.plan.start))%3);}
function slots(t){var n=S.plan.mins<=20?4:S.plan.mins<=30?6:7;return WORKOUTS[t].s.slice(0,n);}
function sets(){var w=week();return light(w)||phase(w)===0?(S.plan.mins>30&&!light(w)?3:2):(S.plan.mins>30&&phase(w)===2?4:3);}
function mins(t){return Math.round(5+slots(t).length*sets()*1.5);}
function moveFor(p,pt){var c=choices(pt,S.plan.equip,S.p[p].pro),i=(+S.p[p].exp||0)+(S.p[p].adj[pt]||0);i=Math.max(0,Math.min(c.length-1,i));return {id:c[i],i:i,n:c.length};}
function dose(p,id){var x=S.p[p],r=[0,1,2,0][(week()-1)%4],m=MOVES[id];
  if(m.u==='s')return Math.max(15,20+5*(+x.exp)+5*r+5*(x.vol||0));
  return Math.max(5,8+(x.exp>0?2:0)+2*r+2*(x.vol||0)-(m.side?2:0));}
function doseTxt(p,id){var m=MOVES[id],d=dose(p,id);return d+(m.u==='s'?' seconds':' reps')+(m.side?' each side':'');}

/* ---- daily log ---- */
function lg(d,p,make){var l=S.log[d];if(!l){l=[{h:{},m:{},x:[]},{h:{},m:{},x:[]}];if(make)S.log[d]=l;}return l[p];}
function pts(d,p){var l=lg(d,p),n=0,k;for(k in l.h)if(l.h[k])n++;for(k in l.m)if(l.m[k])n++;
  S.wo.forEach(function(e){if(e.d===d&&e.w.indexOf(p)>=0)n+=isLift(e)?3:2;});return n;}
function good(d,p){return pts(d,p)>=5;}
function streak(p){var d=today(),n=0,miss=0;if(good(d,p))n++;d=add(d,-1);while(n<2000){if(good(d,p)){n++;miss=0;}else if(++miss>1)break;d=add(d,-1);}return n;}
function weekStart(d){return add(d,-((dte(d).getDay()+6)%7));}
function active(p){var a=weekStart(today()),n=0;S.wo.forEach(function(e){if(e.d>=a&&e.w.indexOf(p)>=0)n+=e.m;});return n;}

/* ---- meals ---- */
function allowed(t){return Object.keys(MEALS).filter(function(k){var m=MEALS[k],i;if(m[0].indexOf(t)<0)return false;
  for(i in m[3]){var g=ING[i][5].split(' ');for(var j=0;j<g.length;j++)if(g[j]&&S.avoid[g[j]])return false;}return true;});}
/* step by 5 only visits every dinner when the list length is not a multiple of 5 */
function dinnerFix(a,n){return a.length%5?n*5:n;}
function quick(k){var m=MEALS[k];return m[2]<=12&&m[4].length<=3&&Object.keys(m[3]).length<=(k.charAt(0)==='v'?8:6);}
/* these are best made fresh */
function keeps(k){return !/^(b2|b4|b5|b10|b12|l6|l11|l12|l13|l17|v11|v19|d2|e2|e5|e6|e12)$/.test(k);}
/* eating style. Lower carb is off for the household when anyone answered yes to the health question */
function flagged(){return !!(+S.p[0].flag||+S.p[1].flag);}
function style(){var s=S.plan.style||'bal';return s==='lc'&&flagged()?'bal':s;}
function macro(g){var f=0,c=0,w=0,i;for(i in g){f+=FC[i][0]*g[i];c+=FC[i][1]*g[i];w+=GR[i]*g[i];}return {f:f,c:c,w:w};}
function fits(k,t){var m=macro(MEALS[k][3]),s=style(),n=nutOf(MEALS[k][3]);if(s==='lc')return m.c<={b:22,l:32,d:32,s:16}[t];if(s==='lf')return m.f<=(t==='s'?3:9)&&m.f*9<=n.k*.25;return true;}
function menu(t){var a=allowed(t),q,L=[];if(t==='l'||t==='d'){if(S.plan.big)L.push(function(k){return k.charAt(0)==='v';});else if(style()==='bal')L.push(function(k){return k.charAt(0)!=='v';});}
  L.unshift(function(k){return fits(k,t);});L.push(S.plan.prep?keeps:quick);L.forEach(function(f){q=a.filter(f);if(q.length)a=q;});return a;}
function mealAt(d,t){var k=mealRaw(d,t),a;if(t==='d'&&k&&k===mealRaw(d,'l')){a=menu('d');k=a[(a.indexOf(k)+1)%a.length];}return k;}
function mealRaw(d,t){var a=menu(t),n=Math.abs(diff('2026-01-01',d)),o=(S.swap[d]||{})[t]||0,q;if(!a.length)return null;
  if(S.plan.prep&&(t==='b'||t==='l')){q=diff('2026-01-04',d);n=Math.floor(q/7)*2+((q%7+7)%7>3?1:0);n=((n%a.length)+a.length)%a.length;}else if(t==='b'&&!S.plan.prep)n=Math.floor(n/2);if(t==='d')n=S.plan.prep?((Math.floor(diff('2026-01-04',d)/2)*3%a.length)+a.length)%a.length:dinnerFix(a,n);return a[(n+o)%a.length];}
function nutOf(g){var k=0,p=0,i;for(i in g){k+=ING[i][2]*g[i];p+=ING[i][3]*g[i];}return {k:k,p:p};}
/* round to something you can measure */
function stepOf(i){var u=ING[i][1];return i==='egg'?1:/^(bread|tort|corn_t|oz|tbsp)$/.test(i)||u==='oz'||u==='tbsp'||u==='slices'?.5:.25;}
function rnd(q,i){var s=stepOf(i);return Math.max(s,Math.round(q/s)*s);}
function isE(i){return EF.indexOf(i)>=0||(i==='oil'&&style()==='lc');}
/* amounts that bring one meal to P grams of protein and K calories */
function fit(id,P,K,n){var g=MEALS[id][3],o={},v={k:0,p:0},a={k:0,p:0},e={k:0,p:0},i,x,y,D,c;
  for(i in g){c=PF.indexOf(i)>=0?a:isE(i)?e:v;c.k+=ING[i][2]*g[i]*n;c.p+=ING[i][3]*g[i]*n;}
  function cl(z,lo,hi){return Math.max(lo,Math.min(hi,z));}
  D=a.p*e.k-a.k*e.p;if(a.p&&e.k&&D>1){x=cl(((P-v.p)*e.k-(K-v.k)*e.p)/D,.5,2.2);y=cl((K-v.k-x*a.k)/e.k,.25,2.5);}
  else if(a.p){x=cl((P-v.p)/a.p,.5,2.2);y=1;}else{x=1;y=cl((K-v.k)/(e.k||1),.4,2);}
  for(i in g)o[i]=rnd(g[i]*n*(PF.indexOf(i)>=0?x:isE(i)?y:1),i);if(o.egg)o.egg=Math.min(o.egg,3*n);return o;}
var SHARE={b:[.25,.25],l:[.3,.3],d:[.32,.33],s:[.13,.12]},TOPS=[['yog',1.5],['cot',1.5],['edam',1],['rot',5],['egg',3],['tofu',9],['tuna',1.5]],plateC={};
/* the whole day for both people: what to cook, what goes on each plate, and small extras when the meals fall short */
var SIDES={bal:[['ban',2],['alm',1.5],['apple',2],['pb',3],['bread',3],['rice',1.5],['sweet',2]],lc:[['alm',2],['avo',1],['pb',3],['ched',2],['hum',5]],lf:[['ban',2],['apple',2],['berry',2],['rice',1.5],['sweet',2],['pot',1.5]]};
function plates(d){if(plateC[d])return plateC[d];var T=[target(0),target(1)],R={m:{},mac:[],top:[[],[]],sum:[{k:0,p:0},{k:0,p:0}]},tn=Math.abs(diff('2026-01-01',d));
  /* each meal takes its share of what is still open, so one light meal is made up by the next */
  function goal(p,t){if(!T[p])return null;var o='bld'.indexOf(t),a=0,b=0;'blds'.split('').slice(o).forEach(function(x){a+=SHARE[x][0];b+=SHARE[x][1];});return {p:(T[p].p-R.sum[p].p)*SHARE[t][0]/a,k:(T[p].k-R.sum[p].k)*SHARE[t][1]/b};}
  ['b','l','d'].forEach(function(t){meal(t,goal(0,t),goal(1,t));});var id=mealAt(d,'s'),low=id?nutOf(MEALS[id][3]):{k:0,p:0};
  function pick(L,p){return L.filter(function(x){return ING[x[0]][5].split(' ').every(function(g){return !g||!S.avoid[g];})&&!(id&&MEALS[id][3][x[0]])&&!R.top[p].some(function(u){return u.i===x[0];});});}
  function extra(p,x,q){q=Math.min(x[1],rnd(q,x[0]));R.top[p].push({i:x[0],q:q,k:q*ING[x[0]][2],p:q*ING[x[0]][3]});}
  function got(p){var k=0,g=0;R.top[p].forEach(function(u){k+=u.k;g+=u.p;});return {k:k,p:g};}
  [0,1].forEach(function(p){if(!T[p])return;var n,sh,c;for(n=0;n<2;n++){sh=T[p].p-R.sum[p].p-low.p*.7-got(p).p;if(sh<(n?9:6))return;c=pick(style()==='lf'?TOPS.filter(function(x){return x[0]!=='egg'&&x[0]!=='tofu'&&x[0]!=='edam';}):TOPS,p);if(!c.length)c=pick(TOPS,p);if(!c.length&&!n)c=pick([['len',1.25]],p);if(!c.length)return;c=c[tn%c.length];extra(p,c,sh/ING[c[0]][3]);}});
  meal('s',left(0),left(1));[0,1].forEach(function(p){if(T[p])for(var z=0,sh,c;z<4;z++){sh=T[p].k-R.sum[p].k-got(p).k;c=pick(SIDES[style()],p);if(sh<(z?130:90)||!c.length)break;c=c[(tn+z)%c.length];extra(p,c,sh/ING[c[0]][2]);}
    var g=got(p);R.sum[p].k+=g.k;R.sum[p].p+=g.p;
    var w={f:0,c:0,w:0};function plus(z){w.f+=z.f;w.c+=z.c;w.w+=z.w;}for(var t in R.m)plus(macro(R.m[t].who[p]));R.top[p].forEach(function(u){var z={};z[u.i]=u.q;plus(macro(z));});R.mac[p]=w;});
  function left(p){if(!T[p])return null;var x=got(p);return {p:T[p].p-R.sum[p].p-x.p,k:T[p].k-R.sum[p].k-x.k};}
  function meal(t,A,B){var id=mealAt(d,t);if(!id)return;var g=MEALS[id][3],o={id:id,mix:!!MIX[id],who:[null,null],n:[null,null],share:null,all:{}},G=[A,B],i,b=nutOf(g);
    if(o.mix){var a=[0,1].map(function(p){return G[p]?{p:Math.max(3,G[p].p),k:Math.max(b.k*.5,Math.min(b.k*2,G[p].k))}:b;}),K=a[0].k+a[1].k,f=Math.max(.2,Math.min(.8,Math.round(a[0].k/K*20)/20));
      o.all=fit(id,a[0].p+a[1].p,K,2);o.share=[f,1-f];[0,1].forEach(function(p){o.who[p]={};for(i in o.all)o.who[p][i]=o.all[i]*o.share[p];});}
    else{[0,1].forEach(function(p){if(G[p])o.who[p]=fit(id,G[p].p,G[p].k,1);else{o.who[p]={};for(i in g)o.who[p][i]=rnd(g[i],i);}for(i in o.who[p])o.all[i]=(o.all[i]||0)+o.who[p][i];});}
    [0,1].forEach(function(p){o.n[p]=nutOf(o.who[p]);R.sum[p].k+=o.n[p].k;R.sum[p].p+=o.n[p].p;});R.m[t]=o;}
  return plateC[d]=R;}
/* k and p are stored when a meal is ticked; older entries only have a serving size */
function eaten(d,p){var l=lg(d,p),R=plates(d),k=0,r=0,t,v,n;for(t in l.m)if(l.m[t]){v=l.m[t];if(v===1){v=meal1(R,t,p);if(!v)continue;}if(v.k!==undefined){k+=v.k;r+=v.p;}else if(MEALS[v.id]){n=nutOf(MEALS[v.id][3]);k+=n.k*v.q;r+=n.p*v.q;}}
  l.x.forEach(function(e){k+=+e.k||0;r+=+e.p||0;});return {k:k,p:r};}
function meal1(R,t,p){var o=R.m[t],u=t==='s'?R.top[p]:[],k,g;if(!o&&!u.length)return null;k=o?o.n[p].k:0;g=o?o.n[p].p:0;u.forEach(function(x){k+=x.k;g+=x.p;});return {id:o?o.id:'',k:Math.round(k),p:Math.round(g)};}

/* ---- screens ---- */
function btn(a,t,c,x){return '<button data-a="'+a+'" class="'+(c||'')+'" '+(x||'')+'>'+t+'</button>';}
function render(){
  plateC={};
  var m=$('main'),n=$('nav'),t=$('top');
  if(!S.ready){n.style.display='none';t.innerHTML='<h1>Strong Together</h1><p class="sub">A plan for two. Step '+(setupStep+1)+' of 4</p>';m.innerHTML=setupHtml(setupStep);return;}
  n.style.display='flex';
  n.innerHTML=[['today','Today'],['work','Workouts'],['meals','Meals'],['prog','Progress'],['team','Rewards']].map(function(v){return btn('go',v[1],view===v[0]?'on':'','data-v="'+v[0]+'"');}).join('');
  var w=week(),i,tr='';for(i=1;i<=S.plan.weeks;i++)tr+='<i class="'+(i<w?'done':i===w?'now':'')+'"></i>';
  var early=diff(today(),S.plan.start);
  t.innerHTML='<div class="row"><div><h1>'+(early>0?'Starts '+nice(S.plan.start):w>S.plan.weeks?'Plan complete':'Week '+w+' of '+S.plan.weeks)+'</h1><p class="sub">'+(w>S.plan.weeks?'Start your next block in Settings':PH[phase(w)]+' phase'+(light(w)?', lighter recovery week':''))+'</p></div>'+btn('go','Settings','','data-v="set"')+'</div><div class="track">'+tr+'</div>';
  m.innerHTML=({today:vToday,work:vWork,meals:vMeals,prog:vProg,team:vTeam,set:vSet,rec:vRecipe,shop:vShop,prep:vPrep})[view]();
  if(view==='prog')chart();if(view==='work')stills();
}
function tick(on,a,t,s,x){return '<button class="tick'+(on?' on':'')+'" data-a="'+a+'" aria-pressed="'+!!on+'" '+x+'><b>&#10003;</b><span>'+t+(s?'<small>'+s+'</small>':'')+'</span></button>';}
function vToday(){
  var d=today(),k=kind(d),t=nextWo(),h='',did=S.wo.filter(function(e){return e.d===d;});
  h+='<div class="note">'+esc(S.plan.why&&dte(d).getDate()%3===0?'Your why: '+S.plan.why:NOTES[Math.abs(diff('2026-01-01',d))%NOTES.length])+'</div>';
  h+='<div class="card">';
  if(S.play)h+='<h2>Workout in progress</h2><p>You left off part way through.</p>'+btn('resume','Pick up where you left off','lime xl')+' '+btn('dropplay','Discard it','ghost');
  else if(did.length&&did.some(isLift))h+='<h2>Workout done today</h2><p>Nice work. Eat well, drink water and let your muscles recover.</p>'+btn('walk','Log a walk or other activity');
  else if(k==='lift')h+='<h2>Today: '+WORKOUTS[t].n+'</h2><p>'+slots(t).length+' moves, '+sets()+' sets each, about '+mins(t)+' minutes with warm-up.</p><div class="wrap">'+btn('start','Start together','lime xl','data-t="'+t+'" data-w="2"')+btn('start',dot(0)+'Just '+esc(name(0)),'','data-t="'+t+'" data-w="0"')+btn('start',dot(1)+'Just '+esc(name(1)),'','data-t="'+t+'" data-w="1"')+btn('walk','Log a walk instead')+'</div>';
  else if(k==='walk')h+='<h2>Today: walk '+walkMin()+' minutes</h2><p>Brisk enough to warm up, easy enough to talk. Bikes, swims and playground chases count too.</p><div class="wrap">'+btn('walk','Log it','lime xl')+btn('go','Do a workout instead','','data-v="work"')+'</div>';
  else h+='<h2>Today: rest and check in</h2><p>Stretch, plan the week and shop. Weigh in once a week, and tape-measure every two weeks.</p><div class="wrap">'+btn('go','Log weight','lime xl','data-v="prog"')+btn('go','See the grocery list','','data-v="shop"')+btn('walk','Log an activity')+'</div>';
  h+='</div>'+(sel.walk?walkForm():'')+'<div class="cols">';
  [0,1].forEach(function(p){var l=lg(d,p),n=pts(d,p),R=plates(d),tg=target(p);
    h+='<div class="card p'+p+'"><div class="row"><h2>'+esc(name(p))+'</h2><span class="big" style="font-size:26px">'+n+' pts</span></div><p class="mut">'+(n>=5?'Good day reached':(5-n)+' more for a good day')+'. Good days in a row: '+streak(p)+'</p>';
    HABITS.forEach(function(x){h+=tick(l.h[x[0]],'habit',x[1],x[2],'data-p="'+p+'" data-k="'+x[0]+'"');});
    h+='<h3 style="margin-top:18px">Meals</h3>';
    ['b','l','d','s'].forEach(function(x){var id=mealAt(d,x);h+=tick(l.m[x],'ate',MEAL_T[x],id?esc(MEALS[id][1])+(x==='s'?R.top[p].map(function(u){return ' + '+short(u);}).join(''):'')+(tg?', '+meal1(R,x,p).p+' g protein':''):'Your own choice','data-p="'+p+'" data-k="'+x+'"');});
    h+='</div>';});
  h+='</div>'+teamWeek();return h;
}
function walkMin(){return Math.min(40,15+5*Math.ceil(week()/2));}
function walkForm(){var w=sel.walk;return '<div class="card"><h2>Log activity</h2><div class="step">'+btn('wm','&minus;','','data-n="-5" aria-label="Less time"')+'<b>'+w.m+' min</b>'+btn('wm','+','','data-n="5" aria-label="More time"')+'</div><div class="wrap">'+btn('wsave','Both of us','go','data-w="2"')+btn('wsave',dot(0)+esc(name(0)),'','data-w="0"')+btn('wsave',dot(1)+esc(name(1)),'','data-w="1"')+btn('wcancel','Cancel','ghost')+'</div></div>';}
function teamWeek(){var a=weekStart(today()),h='<div class="card"><h2>This week</h2><div class="cols" style="margin-top:12px">';
  [0,1].forEach(function(p){var s='',i;for(i=0;i<7;i++){var d=add(a,i);s+='<i class="'+(good(d,p)?'g':'')+'">'+(good(d,p)?'&#10003;':'MTWTFSS'.charAt(i))+'</i>';}
    h+='<div style="margin-bottom:0"><p class="lab">'+dot(p)+esc(name(p))+'</p><p class="dots">'+s+'</p><p class="sm">'+lifts(p,a)+' of '+S.plan.days+' workouts, '+active(p)+' of 150 active minutes</p></div>';});
  return h+'</div></div>';}

function vWork(){var h='',nx=nextWo();
  h+='<h2 style="margin-bottom:12px">Your three workouts</h2><p>They rotate, so if you miss a day just do the next one. Your moves adjust to what each of you chose in Settings.</p>';
  'ABC'.split('').forEach(function(t){h+='<div class="card"><div class="row"><h2>'+WORKOUTS[t].n+(t===nx?' <span class="mut">up next</span>':'')+'</h2>'+btn('start','Start together',t===nx?'lime':'go','data-t="'+t+'" data-w="2"')+'</div><p class="mut">'+sets()+' sets each, about '+mins(t)+' minutes</p><table><tr><th></th><th>'+dot(0)+esc(name(0))+'</th><th>'+dot(1)+esc(name(1))+'</th></tr>';
    slots(t).forEach(function(s){var a=moveFor(0,s).id,b=moveFor(1,s).id;h+='<tr><td style="width:76px"><canvas class="still" data-id="'+a+'" width="140" height="140" style="width:70px;height:70px"></canvas>'+(a===b?'':'<canvas class="still" data-id="'+b+'" width="140" height="140" style="width:70px;height:70px"></canvas>')+'</td><td><b>'+MOVES[a].n+'</b><br>'+doseTxt(0,a)+'</td><td><b>'+MOVES[b].n+'</b><br>'+doseTxt(1,b)+'</td></tr>';});
    h+='</table></div>';});
  return h+'<div class="warn">Stop if you feel chest pain, dizziness, or sharp joint pain. Get medical help for chest pain or trouble breathing.</div>';}
function stills(){var a=document.querySelectorAll('canvas.still');for(var i=0;i<a.length;i++)drawMove(a[i],a[i].getAttribute('data-id'),1,'#5f7a6d');}

function vMeals(){var d=add(today(),mealDay),h='<div class="row" style="margin-bottom:14px">'+btn('mday','&lsaquo; Day before','','data-n="-1"')+'<h2>'+(mealDay===0?'Today':DAY[dte(d).getDay()]+', '+nice(d))+'</h2>'+btn('mday','Next day &rsaquo;','','data-n="1"')+'</div><div class="cols">';
  [0,1].forEach(function(p){var t=target(p),e=eaten(d,p);h+='<div class="card p'+p+'"><h3>'+esc(name(p))+'</h3>';
    if(t)h+='<p style="margin:6px 0"><span class="big" style="font-size:30px">'+commas(e.k)+'</span> of about '+commas(t.k)+' calories</p><div class="bar"><i style="width:'+Math.min(100,e.k/t.k*100)+'%"></i></div><p style="margin:6px 0"><span class="big" style="font-size:30px">'+Math.round(e.p)+'</span> of '+t.p+' g protein</p><div class="bar"><i style="width:'+Math.min(100,e.p/t.p*100)+'%"></i></div><p class="sm">The plates below add up to '+Math.round(plates(d).sum[p].p)+' g protein, '+Math.round(plates(d).mac[p].c)+' g carbs, '+Math.round(plates(d).mac[p].f)+' g fat and '+commas(Math.round(plates(d).sum[p].k/10)*10)+' calories. That is '+r1(plates(d).mac[p].w/453.6)+' lb of food.'+(t.p-plates(d).sum[p].p>12?' That is short on protein, because of the foods you leave out. A protein powder that suits your diet can fill the gap.':'')+'</p>';
    else h+='<p class="sm">'+(S.p[p].flag?'No calorie or protein target, because you noted a health condition. Ask your doctor or a dietitian what is right for you.':'Add age, height and weight in Settings to see a target.')+'</p>';
    lg(d,p).x.forEach(function(x,i){h+='<p class="sm">'+esc(x.n||'Extra')+', '+(+x.k||0)+' cal '+btn('xdel','Remove','ghost','data-p="'+p+'" data-i="'+i+'"')+'</p>';});
    h+=sel.food===p?'<label class="f">What was it?<input id="fn"></label><div class="half"><label class="f">Calories<input id="fk" type="number" min="0"></label><label class="f">Protein, g<input id="fp" type="number" min="0"></label></div>'+btn('xsave','Add','go','data-p="'+p+'"')+btn('xcancel','Cancel','ghost'):btn('xadd','Add something else','','data-p="'+p+'"');
    h+='</div>';});
  var R=plates(d);h+='</div><div class="chips" style="margin-top:0">'+btn('cook','Quick, no prep',S.plan.prep?'':'on','data-n="0"')+btn('cook','Prep for the week',S.plan.prep?'on':'','data-n="1"')+'</div><div class="chips" style="margin-top:-8px">'+[['bal','Balanced'],['lc','Lower carb'],['lf','Lower fat']].map(function(x){return btn('style',x[1],style()===x[0]?'on':'','data-s="'+x[0]+'"');}).join('')+btn('big',(S.plan.big?'&#10003; ':'')+'Big bowls',S.plan.big?'on':'','aria-pressed="'+!!S.plan.big+'"')+'</div>'+styleNote()+'<div class="row" style="margin-bottom:14px"><h2>Your plates</h2>'+'<div>'+(S.plan.prep?btn('go','Prep list','lime','data-v="prep"')+' ':'')+btn('go','Grocery list','go','data-v="shop"')+'</div></div>';
  ['b','l','d','s'].forEach(function(t){var o=R.m[t];h+='<div class="card">';
    if(!o)h+='<b>'+MEAL_T[t]+'</b><br>None of the built-in meals fit everything you avoid. Use your own and add it above.';
    else{h+='<div class="row"><div><span class="mut">'+MEAL_T[t]+', '+MEALS[o.id][2]+' min</span><h3>'+MEALS[o.id][1]+'</h3></div><div style="flex:none">'+btn('rec','How to make it','go','data-id="'+o.id+'" data-t="'+t+'"')+' '+btn('swap','Swap','','data-t="'+t+'"')+'</div></div>'+plateHtml(R,t);}
    h+='</div>';});
  return h+'<p class="mut">A kitchen scale makes this easy: go by the grams. Meat and fish marked raw are weighed before cooking and lose about a quarter of their weight in the pan. Rice, quinoa, beans and lentils are weighed cooked. Protein and calories are estimates from typical values. Check labels if either of you has an allergy.</p>';}
function styleNote(){var s=style(),o='';if(s==='lc')o='Lower carb: more protein and vegetables, with little bread, rice or pasta. ';if(s==='lf')o='Lower fat: lean protein, fruit, potatoes and grains, with little oil or cheese. ';
  if(S.plan.big)o+='Big bowls: lunch and dinner are huge bowls or egg white wraps, packed with low calorie vegetables and lean protein. Season freely with vinegar, lemon, herbs and hot sauce. If this is a lot more fiber than usual, start with half and drink plenty of water. ';
  return o?'<p class="sm">'+o+'</p>':'';}
function gm(q,i){var g=q*GR[i];return g<20?Math.round(g):Math.round(g/5)*5;}
function near(q){return q<.25?'under \u00bc':fr(Math.round(q*4)/4);}
function line(i,q){var u=ING[i][1];return '<b>'+near(q)+unit(Math.round(q*4)/4,u)+(RAW[i]?' raw':'')+'</b> <span class="mut" style="white-space:nowrap">('+gm(q,i)+' g)</span>';}
function short(u){return near(u.q)+unit(u.q,ING[u.i][1])+' '+ING[u.i][0].split(',')[0].toLowerCase().replace('greek','Greek');}
function sorted(g){return Object.keys(g).sort(function(a,b){function k(i){return PF.indexOf(i)>=0?0:EF.indexOf(i)>=0?1:2;}return k(a)-k(b)||g[b]*ING[b][2]-g[a]*ING[a][2];});}
function plateHtml(R,t){var o=R.m[t],h='<div class="cols plates">';
  [0,1].forEach(function(p){var u=t==='s'?R.top[p]:[],T=target(p),N=meal1(R,t,p);h+='<div><p class="lab" style="margin:12px 0 4px">'+dot(p)+esc(name(p))+(T?': '+N.p+' g protein, '+Math.round(N.k/10)*10+' cal':'')+'</p>'+(o.mix?'<p class="sm" style="margin:0 0 4px">'+Math.round(o.share[p]*100)+'% of the pan, which holds:</p>':'')+'<table>';
    sorted(o.who[p]).forEach(function(i){h+='<tr><td>'+ING[i][0]+'</td><td>'+line(i,o.who[p][i])+'</td></tr>';});
    u.forEach(function(x){h+='<tr class="top"><td>Plus '+ING[x.i][0].toLowerCase().replace('greek','Greek')+'</td><td>'+line(x.i,x.q)+'</td></tr>';});h+='</table></div>';});return h+'</div>';}
function unit(q,u){return u?' '+(u==='cup'&&q>1?'cups':q<=1&&/^(cups|cans|slices)$/.test(u)?u.slice(0,-1):u):'';}
function amt(q,i){return fr(q)+unit(q,ING[i][1]);}
function vRecipe(){var d=add(today(),mealDay),R=plates(d),t=sel.t,o=R.m[t],id=o.id,m=MEALS[id],h='<div class="card">'+btn('go','&lsaquo; Back to meals','','data-v="meals"')+'<h1 style="margin:16px 0 6px">'+m[1]+'</h1><p class="mut">'+m[2]+' minutes, for both of you.</p><div class="cols"><div><h3>Get out</h3><table>';
  sorted(o.all).forEach(function(i){h+='<tr><td>'+ING[i][0]+'</td><td>'+line(i,o.all[i])+'</td></tr>';});
  h+='</table></div><div><h3>Do this</h3><ol style="font-size:20px;padding-left:26px">';m[4].forEach(function(s){h+='<li style="margin-bottom:12px">'+s+'</li>';});
  if(o.mix)h+='<li>Weigh the finished pan of food. Give '+esc(name(0))+' '+Math.round(o.share[0]*100)+'% and '+esc(name(1))+' '+Math.round(o.share[1]*100)+'%.</li>';
  return h+'</ol></div></div><h3>On each plate</h3>'+plateHtml(R,t)+'</div>';}
/* prep view: runs of the same meal become one cooking job with filled containers */
function vPrep(){var a=today(),J=[],i,h='<div class="card">'+btn('go','&lsaquo; Back to meals','','data-v="meals"')+'<h1 style="margin:16px 0 6px">Prep list</h1><p>Big cook on Sunday, a small one on Thursday, and dinners cooked once for two nights. This list starts today.</p><p class="mut">Chill food within 2 hours. Eat it within 4 days, and freeze anything you will not get to. Reheat until steaming, 165&deg;F. Cut fruit and avocado on the day.</p></div>';
  ['b','l','d'].forEach(function(t){var c=null;for(i=0;i<7;i++){var d=add(a,i),o=plates(d).m[t];if(!o){c=null;continue;}if(c&&c.o.id===o.id&&c.n<4&&!(t!=='d'&&dte(d).getDay()===0)){c.n++;c.to=d;}else{c={t:t,o:o,n:1,d:d,to:d};J.push(c);}}});
  J.sort(function(x,y){return x.d<y.d?-1:x.d>y.d?1:'bld'.indexOf(x.t)-'bld'.indexOf(y.t);});var last='';
  J.forEach(function(c){var z={},j,m=MEALS[c.o.id];for(j in c.o.all)z[j]=c.o.all[j]*c.n;if(c.d!==last){last=c.d;h+='<h2 style="margin:6px 0 12px">Cook '+(c.d===a?'today':'on '+DAY[dte(c.d).getDay()]+', '+nice(c.d))+'</h2>';}
    h+='<div class="card"><span class="mut">'+MEAL_T[c.t]+' for '+(c.n===1?'one day':c.n+' days, '+nice(c.d)+' to '+nice(c.to))+'</span><h3>'+m[1]+'</h3><div class="cols"><div style="margin-bottom:0"><p class="lab" style="margin:12px 0 4px">Get out, in total</p><table class="get">'+sorted(z).map(function(j){return '<tr><td>'+ING[j][0]+'</td><td>'+line(j,z[j])+'</td></tr>';}).join('')+'</table></div><div style="margin-bottom:0"><p class="lab" style="margin:12px 0 4px">Do this</p><ol style="margin:0;padding-left:24px">'+m[4].map(function(s){return '<li>'+s+'</li>';}).join('')+'</ol></div></div><p class="lab" style="margin:16px 0 0">'+(c.n>1?'Fill '+c.n*2+' containers, '+c.n+' of each':'On each plate')+'</p>'+plateHtml({m:(function(q){q[c.t]=c.o;return q;})({}),top:[[],[]]},c.t)+'</div>';});
  return h;}
function vShop(){var a=today(),sum={},i,j,h='<div class="card">'+btn('go','&lsaquo; Back to meals','','data-v="meals"')+'<h1 style="margin:16px 0 6px">Groceries for 7 days</h1><p>'+nice(a)+' to '+nice(add(a,6))+', both portions included. Tap an item when it is in the cart or already at home.</p>',by={};
  for(i=0;i<7;i++){var d=add(a,i),R=plates(d);['b','l','d','s'].forEach(function(t){var o=R.m[t];if(!o)return;for(j in o.all)sum[j]=(sum[j]||0)+o.all[j];});
    R.top.forEach(function(L){L.forEach(function(u){sum[u.i]=(sum[u.i]||0)+u.q;});});}
  for(j in sum){(by[ING[j][4]]=by[ING[j][4]]||[]).push(j);}
  ['Fruit and vegetables','Meat and fish','Dairy and eggs','Frozen','Pantry'].forEach(function(c){if(!by[c])return;h+='<h3 style="margin-top:20px">'+c+'</h3><div class="half">';
    by[c].sort().forEach(function(j){var q=sum[j],g=ING[j],s=g[1]==='oz'?(q>=16?r1(q/16)+' lb':Math.ceil(q)+' oz'):Math.ceil(q)+unit(Math.ceil(q),g[1]);h+=tick(S.shop[j],'shop',g[0],s,'data-k="'+j+'"');});h+='</div>';});
  return h+'<p style="margin-top:18px">'+btn('shopclear','Clear all ticks')+'</p></div>';}

function vProg(){var p=progP,b=bodies(p),L=lastWith(p,'wt'),h='<div class="chips">'+[0,1].map(function(i){return btn('pp',dot(i)+esc(name(i)),i===p?'on':'','data-p="'+i+'"');}).join('')+'</div>',w=curWt(p),H=hgt(p),f=null,fb=null,i;
  for(i=b.length-1;i>=0&&f===null;i--){f=fat(p,b[i]);fb=b[i];}
  var first=b.filter(function(x){return x.wt;})[0],wa=lastWith(p,'waist');
  function tile(t,v,s){return '<div class="tile"><span class="mut">'+t+'</span><span class="big">'+v+'</span><span class="sm">'+s+'</span></div>';}
  h+='<div class="tiles">';
  h+=tile('Weight',L?r1(L.wt)+' lb':'None yet',first&&L&&first!==L?(L.wt===first.wt?'Same as the start':r1(Math.abs(L.wt-first.wt))+' lb '+(L.wt<first.wt?'down':'up')+' since the start'):'Log it once a week');
  h+=tile('BMI',w&&H?r1(bmi(w,H)).toFixed(1):'–',w&&H?bmiName(bmi(w,H)):'Needs height and weight');
  var fw=fb&&f!==null?(fb.wt||w):0;
  h+=tile('Body fat, estimate',f!==null?Math.round(f)+'%':'–',f!==null?'Give or take 3 to 4 points':'Needs neck, waist'+(S.p[p].sex==='m'?'':' and hips'));
  h+=tile('Lean mass, estimate',f!==null?Math.round(fw*(1-f/100))+' lb':'–',f!==null?Math.round(fw*f/100)+' lb is fat':'Muscle, bone and water');
  h+=tile('Waist to height',wa&&H?(wa.waist/H).toFixed(2):'–',wa&&H?(wa.waist/H<.5?'Under 0.50, in the healthy zone':'Aim for under 0.50 over time'):'Needs waist');
  h+='</div>';if(outlook(p))h+='<p>'+outlook(p)+'</p>';
  h+='<div class="card"><h2>Trend</h2><div class="chips" style="margin-top:10px">'+[['wt','Weight'],['waist','Waist'],['hip','Hips'],['fat','Body fat'],['bmi','BMI']].map(function(m){return btn('met',m[1],metric===m[0]?'on':'','data-m="'+m[0]+'"');}).join('')+'</div><div id="tip" class="sm" style="min-height:26px"></div><canvas id="ch" class="cv"></canvas></div>';
  h+='<div class="card"><h2>Add numbers for '+esc(name(p))+'</h2><p class="mut">Weight in pounds, tape in inches. Leave anything blank that you did not measure.</p><div class="half"><label class="f">Date<input type="date" id="bd" value="'+today()+'" max="'+today()+'"></label>'+
    [['wt','Weight'],['neck','Neck'],['waist','Waist'],['hip','Hips'],['chest','Chest'],['arm','Upper arm'],['thigh','Thigh']].map(function(x){return '<label class="f">'+x[1]+'<input type="number" step="0.1" id="b_'+x[0]+'"></label>';}).join('')+'</div>'+btn('bsave','Save numbers','go xl')+
    '<p class="mut" style="margin-top:12px">Measure in the morning, relaxed, tape snug but not tight. Neck: just below the voice box. Waist: '+(S.p[p].sex==='m'?'level with the belly button':'the narrowest point')+'. Hips: the widest point.</p></div>';
  if(b.length){h+='<div class="card"><h2>History</h2><div class="scroll"><table><tr><th>Date</th><th>Weight</th><th>Neck</th><th>Waist</th><th>Hips</th><th>Chest</th><th>Arm</th><th>Thigh</th><th>Body fat</th><th></th></tr>';
    b.slice().reverse().forEach(function(x){var g=fat(p,x);h+='<tr><td>'+nice(x.d)+'</td>'+['wt','neck','waist','hip','chest','arm','thigh'].map(function(k){return '<td>'+(x[k]||'')+'</td>';}).join('')+'<td>'+(g!==null?Math.round(g)+'%':'')+'</td><td>'+(sel.del===x.d?btn('bdel','Really delete','bad','data-d="'+x.d+'"'):btn('bask','Delete','','data-d="'+x.d+'"'))+'</td></tr>';});h+='</table></div></div>';}
  return h;}
function series(){var p=progP;return bodies(p).map(function(b){var v=metric==='fat'?fat(p,b):metric==='bmi'?(b.wt&&hgt(p)?bmi(b.wt,hgt(p)):null):b[metric];return {d:b.d,v:v};}).filter(function(x){return x.v;});}
function chart(pick){var c=$('ch');if(!c)return;var D=series(),W=c.parentNode.clientWidth-40,H=280,R=Math.min(2,window.devicePixelRatio||1),g=c.getContext('2d'),u={wt:' lb',waist:' in',hip:' in',fat:'%',bmi:''}[metric],col=['#2456c9','#d9541e'][progP];
  if(D.length<2)H=120;c.width=W*R;c.height=H*R;c.style.height=H+'px';c.style.width=W+'px';g.scale(R,R);g.font='15px "Avenir Next",Arial';g.fillStyle='#53645b';
  if(D.length<2){$('tip').innerHTML='';g.fillText(D.length?'One entry so far. Your trend line starts with the next one.':'Nothing here yet. Add your first numbers below.',0,50);return;}
  var lo=1e9,hi=-1e9;D.forEach(function(x){lo=Math.min(lo,x.v);hi=Math.max(hi,x.v);});var sp=Math.max(hi-lo,metric==='wt'?6:2),raw=sp/3,st=[.5,1,2,5,10,20,50].filter(function(s){return s>=raw;})[0]||100;
  lo=Math.floor((lo-.1*sp)/st)*st;hi=Math.ceil((hi+.1*sp)/st)*st;var x0=52,x1=W-16,y0=H-34,y1=14,n=Math.max(1,diff(D[0].d,D[D.length-1].d));
  function X(d){return x0+(x1-x0)*diff(D[0].d,d)/n;}function Y(v){return y0-(y0-y1)*(v-lo)/(hi-lo);}
  g.lineWidth=1;g.strokeStyle='#dfe6df';g.textAlign='right';for(var v=lo;v<=hi+.01;v+=st){g.beginPath();g.moveTo(x0,Y(v));g.lineTo(x1,Y(v));g.stroke();g.fillText(r1(v),x0-8,Y(v)+5);}
  g.textAlign='left';g.fillText(nice(D[0].d),x0,H-8);g.textAlign='right';g.fillText(nice(D[D.length-1].d),x1,H-8);
  g.strokeStyle=col;g.lineWidth=2;g.lineJoin='round';g.beginPath();D.forEach(function(x,i){g[i?'lineTo':'moveTo'](X(x.d),Y(x.v));});g.stroke();
  if(pick===undefined)pick=D.length-1;D.forEach(function(x,i){if(D.length>30&&i!==pick)return;g.beginPath();g.arc(X(x.d),Y(x.v),i===pick?8:5,0,7);g.fillStyle='#fff';g.fill();g.beginPath();g.arc(X(x.d),Y(x.v),i===pick?6:4,0,7);g.fillStyle=col;g.fill();});
  $('tip').innerHTML='<b>'+r1(D[pick].v)+u+'</b> on '+nice(D[pick].d)+'. Tap a point to see others.';
  c.onclick=function(e){var r=c.getBoundingClientRect(),m=e.clientX-r.left,b=0,q=1e9;D.forEach(function(x,i){var k=Math.abs(X(x.d)-m);if(k<q){q=k;b=i;}});chart(b);};}

function rewards(){var need=S.plan.weeks*S.plan.days*2*.8,n=lifts(0,S.plan.start)+lifts(1,S.plan.start);return [1,2,3].map(function(i){var k=Math.ceil(need*i/3);return {k:k,n:Math.min(n,k),on:n>=k,t:S.plan.rew[i-1]};});}
function vTeam(){var h='<div class="card"><h2>Rewards you earn together</h2><p>Every workout either of you finishes counts. Pick treats you will both look forward to.</p>';
  rewards().forEach(function(r,i){h+='<div style="margin-top:16px"><div class="row"><b>'+(r.on?'&#10003; Earned: ':'')+esc(r.t||['First reward','Second reward','Big finish'][i])+'</b><span class="sm">'+r.n+' of '+r.k+' workouts</span></div><div class="bar"><i style="width:'+r.n/r.k*100+'%"></i></div></div>';});
  h+=btn('go','Choose your rewards','','data-v="set"')+'</div><div class="cols">';
  [0,1].forEach(function(p){var w=lifts(p,'0'),a=S.wo.reduce(function(n,e){return n+(e.w.indexOf(p)>=0?e.m:0);},0),b=bodies(p).length,hv=false,k,g=0,tog=S.wo.filter(function(e){return e.w.length===2;}).length;for(k in S.load[p])if(S.load[p][k]>S.load0[p][k])hv=true;for(k in S.log)if(good(k,p))g++;
    h+='<div class="card p'+p+'"><h2>'+esc(name(p))+'</h2><p class="mut">'+w+(w===1?' workout, ':' workouts, ')+a+' active minutes, '+g+(g===1?' good day':' good days')+'</p><div class="wrap">';
    [['First workout',w>=1,'Showed up'],['Regular',w>=10,'10 workouts'],['Solid',w>=25,'25 workouts'],['Unstoppable',w>=50,'50 workouts'],['Better together',tog>=5,'5 sessions as a pair'],['Heavier',hv,'Beat your first weight'],['Good week',streak(p)>=7,'7 good days in a row'],['Good month',g>=30,'30 good days'],['300 club',a>=300,'300 active minutes'],['Tracker',b>=4,'4 check-ins']].forEach(function(x){h+='<div class="badge'+(x[1]?' on':'')+'"><b>'+(x[1]?'&#10003; ':'')+x[0]+'</b><span class="sm">'+x[2]+'</span></div>';});
    h+='</div></div>';});
  return h+'</div>'+teamWeek();}

/* ---- setup and settings ---- */
function inp(id,l,v,t,s){return '<label class="f">'+l+(s?'<small>'+s+'</small>':'')+'<input id="'+id+'" type="'+(t||'text')+'" value="'+esc(v)+'"'+(t==='number'?' step="any"':'')+'></label>';}
function chips(l,path,opts,cur,multi){return '<div class="lab">'+l+'</div><div class="chips">'+opts.map(function(o){var on=multi?cur[o[0]]:String(cur)===String(o[0]);return btn('chip',o[1],on?'on':'','data-path="'+path+'" data-v="'+o[0]+'" data-multi="'+(multi?1:'')+'" aria-pressed="'+!!on+'"');}).join('')+'</div>';}
function pForm(p){var x=S.p[p],q='p.'+p+'.';
  return inp('n','Name',x.n)+chips('Sex, for the calorie and body fat formulas',q+'sex',[['f','Female'],['m','Male']],x.sex)+
  '<div class="half">'+inp('age','Age',x.age,'number')+inp('ft','Height, feet',x.ft,'number')+inp('inch','Height, inches',x.inch,'number')+(S.ready?'':inp('wt','Weight today, lb',x.wt,'number'))+'</div>'+
  chips('Main goal',q+'goal',[['lean','Get leaner and stronger'],['strong','Get stronger, same weight'],['fit','Feel fitter']],x.goal)+(x.goal==='lean'?inp('gw','Goal weight, lb',x.gw,'number','Optional. Losing 5% of your weight is a great first goal.'):'')+
  chips('Your normal day, not counting workouts',q+'act',[[0,'Mostly sitting'],[1,'Some walking'],[2,'On my feet']],x.act)+chips('Strength training',q+'exp',[[0,'New to it'],[1,'Getting back to it'],[2,'Already active']],x.exp)+
  chips('Protect any sore spots',q+'pro',[['knees','Knees'],['back','Lower back'],['shoulders','Shoulders'],['wrists','Wrists']],x.pro,1)+
  chips('Do any of these apply? Pregnant or breastfeeding, heart or kidney disease, diabetes medicine, or a past eating disorder',q+'flag',[[0,'No'],[1,'Yes']],x.flag)+chips('Protein goal',q+'prot',[[0,'Build and keep muscle'],[1,'Higher, for hard training']],x.prot||0)+(+x.flag?'<div class="warn">Talk with your doctor before you start. The app will leave out calorie and protein targets for you and keep everything else.</div>':'');}
function planForm(){var x=S.plan;return chips('How long?','plan.weeks',[[8,'8 weeks'],[12,'12 weeks'],[16,'16 weeks'],[20,'20 weeks']],x.weeks)+chips('Workouts a week','plan.days',[[2,'2'],[3,'3'],[4,'4']],x.days)+chips('Time for each one','plan.mins',[[20,'20 min'],[30,'30 min'],[45,'45 min']],x.mins)+
  chips('How do you like to cook?','plan.prep',[[0,'Quick, no prep'],[1,'Prep for the week']],x.prep||0)+chips('Equipment you have. Leave blank for none.','plan.equip',[['d','Dumbbells or a gym'],['b','Resistance band']],x.equip,1)+'<label class="f">Start date<input id="start" type="date" value="'+x.start+'"></label>'+
  chips('Foods to leave out','avoid',Object.keys(AVOID).map(function(k){return [k,AVOID[k]];}),S.avoid,1)+
  inp('why','Why are you doing this?',x.why,'text','You will see it on tough days.')+inp('r0','First reward',x.rew[0],'text','For example, a date night')+inp('r1','Second reward',x.rew[1])+inp('r2','Big finish',x.rew[2]);}
function setupHtml(i){
  if(i===0)return '<div class="card"><h2>Lean, fit and strong, as a team</h2><p style="margin-top:10px">You get short workouts with moving pictures, meals you cook once for two, and one place to track it all.</p><p>Everything you type stays on this device'+(STORE?' unless you turn on sync':'')+'. If you want this on your home screen, add it there first, then set it up from that icon. Safari and the icon keep separate records.</p><p>This is general fitness guidance for healthy adults, not medical advice.</p>'+btn('next','Set up our plan','lime xl')+'</div>'+'<div class="card"><h3>Have a backup from before?</h3>'+btn('showrest','Restore it')+(sel.rest?restHtml():'')+'</div>'+(STORE?'<div class="card"><h3 style="margin-bottom:10px">Already using this on another iPad?</h3>'+joinHtml()+'</div>':'');
  if(i===3)return '<div class="card"><h2 style="margin-bottom:16px">Your plan together</h2>'+planForm()+btn('back','Back')+' '+btn('next','Start the plan','lime xl')+'</div>';
  return '<div class="card p'+(i-1)+'"><h2 style="margin-bottom:16px">'+(i===1?'First person':'Second person')+'</h2>'+pForm(i-1)+'<p id="err" class="warn" style="display:none"></p>'+btn('back','Back')+' '+btn('next','Next','lime xl')+'</div>';}
function restHtml(){return '<label class="f" style="margin-top:14px">Paste the backup text<textarea id="rt" rows="4"></textarea></label>'+btn('restore','Replace everything with this backup','bad');}
function vSet(){var t=sel.tab||0;var h='<div class="chips">'+[esc(name(0)),esc(name(1)),'Plan and food','Backup'].concat(STORE?['Sync']:[]).map(function(n,i){return btn('stab',n,t===i?'on':'','data-i="'+i+'"');}).join('')+'</div><div class="card">';
  if(t<2)h+=pForm(t)+'<p id="err" class="warn" style="display:none"></p>'+btn('sets','Save','go xl');
  else if(t===2)h+=planForm()+btn('sets','Save','go xl')+'<div class="warn" style="margin-top:20px"><b>Ready for a new block?</b><p>This sets the start date to today and restarts the weeks and rewards. Your history stays.</p>'+btn('block','Start a new block today')+'</div>';
  else if(t===4)h+=syncHtml();
  else h+='<h2>Backup</h2><p>'+(Y?'Your records are on this device and, scrambled, in your online copy.':'Your records live only on this device.')+' Once a month, copy this text into an email or note to yourself. It includes your weights and measurements, so keep it private.</p><a class="mailbtn go" href="mailto:?subject='+encodeURIComponent('Strong Together backup')+'&body='+encodeURIComponent(JSON.stringify(S))+'">Email the backup to yourself</a><p style="margin-top:14px">Or copy it by hand: tap Select all, then press and hold the text and tap Copy.</p><label class="f">Backup text<textarea id="bk" rows="5">'+esc(JSON.stringify(S))+'</textarea></label>'+btn('selbk','Select all of it')+'<h2 style="margin-top:28px">Restore</h2>'+restHtml()+'<h2 style="margin-top:28px">Erase</h2>'+(sel.wipe?(Y?'<p>This erases this iPad only and turns off its sync. The other iPad keeps everything.</p>':'')+btn('wipe','Yes, erase everything','bad')+btn('nowipe','Keep it','ghost'):btn('askwipe','Erase all records','bad'));
  return h+'</div>';}
function val(i){var e=$(i);return e?e.value.replace(/^\s+|\s+$/g,''):undefined;}
/* keep typed text when the form redraws */
function grab(){var p=!S.ready?setupStep-1:(view==='set'?(sel.tab||0):-1),x;
  if((p===0||p===1)&&$('n')){x=S.p[p];['n','age','ft','inch','wt','gw'].forEach(function(k){var v=val(k);if(v!==undefined)x[k]=k==='n'||v===''?v:(parseFloat(v)||'');});}
  if($('why')){S.plan.why=val('why');S.plan.rew=[val('r0'),val('r1'),val('r2')];if(/^\d{4}-\d\d-\d\d$/.test(val('start')))S.plan.start=val('start');}}
function check(p){var x=S.p[p],h=hgt(p),w=S.ready?curWt(p):+x.wt,e='';
  if(!x.sex)e='Choose which formula to use, female or male.';else if(!x.age||x.age<18||x.age>100)e='This plan is for adults. Enter an age from 18 to 100.';else if(!(h>=48&&h<=90)||x.inch>=12)e='Check the height. For 5 foot 6, enter 5 feet and 6 inches.';else if(!S.ready&&!(w>=70&&w<=700))e='Enter today’s weight in pounds.';
  else if(x.goal==='lean'&&x.gw&&bmi(x.gw,h)<18.5)e='That goal weight is below the healthy range for this height. Choose '+Math.ceil(18.5*h*h/703)+' lb or more.';
  if(e){var b=$('err');b.innerHTML=e;b.style.display='block';b.scrollIntoView(false);return false;}return true;}

/* ---- workout player ---- */
var warm=['March in place','Big arm circles, both ways','Slow hip hinges','Easy half squats','Shoulder rolls and side bends','March with high knees'],cool=['Calf stretch at a wall, each side','Stand and hold one foot behind you, each side','Reach for your toes with soft knees','Open your chest, hands behind you'];
function startPlay(t,w){P={t:t,w:w===2?[0,1]:[w],i:-1,set:1,at:Date.now(),rest:0,hold:0,ms:0};S.play=P;save();openPlay();}
function openPlay(){$('play').className='open';$('play').scrollTop=0;drawPlay();}
function closePlay(){$('play').className='';if(anim)clearInterval(anim);anim=null;render();}
function drawPlay(){if(anim)clearInterval(anim);anim=null;
  var sl=slots(P.t),n=sl.length,h='<div class="in"><div class="row"><div><span class="mut">'+WORKOUTS[P.t].n+'</span><h2>'+(P.i<0?'Warm-up':P.i<n?'Move '+(P.i+1)+' of '+n:P.i===n?'Cool down':'Finished')+'</h2></div>'+btn('pclose','Pause and exit')+'</div>',cv=[];
  if(P.i<0||P.i===n){var a=P.i<0?warm:cool;h+='<div class="card" style="margin-top:14px"><div class="clock big" id="clk">'+(P.i<0?'3:00':'2:00')+'</div><p class="center">'+(P.i<0?'30 seconds of each. Keep it easy.':'30 seconds of each. Breathe slowly.')+'</p><ol id="wl" style="font-size:22px">'+a.map(function(x){return '<li style="padding:4px 8px;border-radius:8px">'+x+'</li>';}).join('')+'</ol><div class="center">'+(P.hold?'':btn('timer','Start the clock','lime xl','data-s="'+a.length*30+'"'))+' '+btn('pnext',P.i<0?'Go to the first move':'Finish','go xl')+'</div></div>';}
  else if(P.i>n){h+='<div class="card center" style="margin-top:14px"><h1>You did it</h1><p style="font-size:20px;margin-top:8px">How did that feel? The app uses this to set your next workout.</p>';
    P.w.forEach(function(p){h+='<p class="lab" style="margin-top:18px">'+dot(p)+esc(name(p))+'</p><div class="chips" style="justify-content:center">'+[[1,'Too easy'],[0,'Just right'],[-1,'Too hard']].map(function(o){return btn('feel',o[1],(P.f||{})[p]===o[0]?'on':'','data-p="'+p+'" data-v="'+o[0]+'"');}).join('')+'</div>';});
    h+=btn('pdone','Save workout','lime xl')+'</div>';}
  else if(P.rest)h+='<div class="card center" style="margin-top:14px"><h2>Rest</h2><div class="clock big" id="clk"></div><p style="font-size:20px">Next: '+(P.set<=sets()?'set '+P.set+' of '+sets():'')+' '+P.w.map(function(p){return MOVES[moveFor(p,sl[P.i]).id].n;}).filter(function(x,i,a){return a.indexOf(x)===i;}).join(' and ')+'</p>'+btn('skiprest','Skip the rest','lime xl')+'</div>';
  else{var sec=0;h+='<div class="cols" style="margin-top:14px">';
    P.w.forEach(function(p){var m=moveFor(p,sl[P.i]),M=MOVES[m.id];if(M.u==='s')sec=Math.max(sec,dose(p,m.id));cv.push([p,m.id]);
      h+='<div class="card p'+p+'"><div class="row"><b>'+dot(p)+esc(name(p))+'</b><span class="big reps">'+doseTxt(p,m.id)+'</span></div><canvas class="fig" id="fig'+p+'" width="460" height="460"></canvas><h2>'+M.n+'</h2><p style="margin-top:6px">'+M.cue+'</p>';
      if(M.load)h+='<p class="lab" style="margin-bottom:0">Dumbbell weight, each</p><div class="step">'+btn('lb','&minus;','','data-p="'+p+'" data-id="'+m.id+'" data-n="-2.5" aria-label="Lighter"')+'<b>'+(S.load[p][m.id]?S.load[p][m.id]+' lb':'Choose')+'</b>'+btn('lb','+','','data-p="'+p+'" data-id="'+m.id+'" data-n="2.5" aria-label="Heavier"')+'</div>';
      h+='<div class="wrap">'+(m.i>0?btn('adj','Easier move','','data-p="'+p+'" data-s="'+sl[P.i]+'" data-n="-1"'):'')+(m.i<m.n-1?btn('adj','Harder move','','data-p="'+p+'" data-s="'+sl[P.i]+'" data-n="1"'):'')+'</div></div>';});
    h+='</div><div class="card center"><h2>Set '+P.set+' of '+sets()+'</h2>'+(sec?'<div class="clock big" id="clk">'+(P.hold?'':sec)+'</div>':'')+'<div class="wrap" style="justify-content:center;margin-top:12px">'+(sec&&!P.hold?btn('timer','Start '+sec+' seconds','lime xl','data-s="'+sec+'"'):'')+btn('setdone','Set done',(sec?'go':'lime')+' xl')+btn('pskip','Skip this move','ghost')+'</div></div>';}
  $('play').innerHTML=h+'</div>';
  var t0=Date.now(),lastBeep=-1;function frame(){var now=Date.now();
    cv.forEach(function(c){var e=$('fig'+c[0]),m=MOVES[c[1]],per=m.fast?1100:c[1]==='slowsquat'?5200:3400,x=((now-t0)%per)/per,t=(1-Math.cos(x*2*Math.PI))/2;t=t<.5?2*t*t:1-2*(1-t)*(1-t);if(e)drawMove(e,c[1],t,['#2456c9','#d9541e'][c[0]]);});
    var end=P&&(P.rest||P.hold);if(end&&$('clk')){var s=Math.max(0,Math.ceil((end-now)/1000));$('clk').innerHTML=s>90||P.i<0||P.i>=n?Math.floor(s/60)+':'+(s%60<10?'0':'')+s%60:s;
      if($('wl')&&P.hold){var L=$('wl').children,k=L.length-Math.ceil(s/30);for(var q=0;q<L.length;q++)L[q].style.background=q===k?'#c9ea3a':'';if(s%30===0&&s!==lastBeep){lastBeep=s;beep(660,.15);}}
      else if(s<=3&&s>0&&s!==lastBeep){lastBeep=s;beep(520,.1);}
      if(s<=0){beep(880,.4);if(P.rest){P.rest=0;save();drawPlay();}else{P.hold=0;if(P.i<0||P.i===n)advance();else drawPlay();toast(P.i>=0&&P.i<n?'Time. Switch sides if the move calls for it, or tap Set done.':'Time to move on.');}}}}
  frame();if(cv.length||P.rest||P.hold)anim=setInterval(frame,60);}
function advance(){P.i++;P.set=1;P.rest=0;P.hold=0;save();$('play').scrollTop=0;drawPlay();}
var AC;function beep(f,l){if(!AC)return;try{var o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f;o.connect(g);g.connect(AC.destination);g.gain.setValueAtTime(.25,AC.currentTime);g.gain.linearRampToValueAtTime(0,AC.currentTime+l);o.start(0);o.stop(AC.currentTime+l);}catch(e){}}
function unlock(){if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(C){try{AC=new C();}catch(e){return;}}}if(AC){beep(30,.01);if(AC.resume)try{AC.resume();}catch(e){}}document.removeEventListener('touchend',unlock);document.removeEventListener('click',unlock);}
document.addEventListener('touchend',unlock);document.addEventListener('click',unlock);

/* ---- actions ---- */
function who(v){v=+v;return v===2?[0,1]:[v];}
var ACT={
 go:function(a){view=a('v');sel={};if(view==='meals'||view==='today')mealDay=view==='meals'?mealDay:0;render();window.scrollTo(0,0);},
 habit:function(a){var h=lg(today(),+a('p'),1).h,k=a('k');cheer(+a('p'),function(){h[k]=h[k]?0:1;});},
 ate:function(a){var d=today(),p=+a('p'),k=a('k'),m=lg(d,p,1).m;cheer(p,function(){m[k]=m[k]?0:(meal1(plates(d),k,p)||1);});},
 walk:function(){sel.walk={m:walkMin()};render();},wcancel:function(){sel.walk=null;render();},wm:function(a){sel.walk.m=Math.max(5,Math.min(240,sel.walk.m+(+a('n'))));render();},
 wsave:function(a){S.wo.push({i:newId(),d:today(),t:'walk',w:who(a('w')),m:sel.walk.m});sel.walk=null;save();render();toast('Logged. Every minute counts.');},
 start:function(a){if(S.play){view='today';render();window.scrollTo(0,0);toast('You have a workout in progress. Finish or discard it first.');return;}startPlay(a('t'),+a('w'));},
 resume:function(){P=S.play;if(P.rest&&P.rest<Date.now())P.rest=0;P.hold=0;P.at=Date.now()-(P.ms||0);openPlay();},dropplay:function(){S.play=null;P=null;save();render();},
 pclose:function(){P.ms=Date.now()-P.at;P.hold=0;save();closePlay();},pnext:function(){advance();},pskip:function(){advance();},
 timer:function(a){P.hold=Date.now()+a('s')*1000;drawPlay();},skiprest:function(){P.rest=0;save();drawPlay();},
 setdone:function(){P.hold=0;P.any=1;if(P.set>=sets()){P.i++;P.set=1;}else P.set++;P.rest=P.i<slots(P.t).length?Date.now()+45000:0;save();$('play').scrollTop=0;drawPlay();},
 adj:function(a){var x=S.p[+a('p')],s=a('s'),m=moveFor(+a('p'),s);x.adj[s]=m.i+(+a('n'))-(+x.exp||0);P.hold=0;save();drawPlay();},
 lb:function(a){var p=+a('p'),i=a('id'),v=Math.max(0,(S.load[p][i]||0)+(+a('n')));S.load[p][i]=v;save();drawPlay();},
 feel:function(a){P.f=P.f||{};P.f[+a('p')]=+a('v');drawPlay();},
 pdone:function(){if(!P.any){S.play=null;P=null;save();closePlay();toast('No sets were done, so nothing was saved.');return;}
   P.w.forEach(function(p){var x=S.p[p],f=(P.f||{})[p]||0,k;x.vol=Math.max(-2,Math.min(3,(x.vol||0)+f));for(k in S.load[p])if(S.load[p][k]&&!S.load0[p][k])S.load0[p][k]=S.load[p][k];});
   var before=rewards(),m=Math.max(5,Math.min(Math.round((Date.now()-P.at)/60000),mins(P.t)+25));S.wo.push({i:newId(),d:today(),t:P.t,w:P.w,m:m});S.play=null;P=null;save();view='today';closePlay();window.scrollTo(0,0);
   var g=rewards().filter(function(r,i){return r.on&&!before[i].on;})[0];toast(g?'Reward earned: '+(g.t||'time to celebrate'):'Workout saved. That is 3 points each.');},
 mday:function(a){mealDay=Math.max(-7,Math.min(13,mealDay+(+a('n'))));sel.food=null;render();},
 swap:function(a){var d=add(today(),mealDay),t=a('t');S.swap[d]=S.swap[d]||{};S.swap[d][t]=(S.swap[d][t]||0)+1;save();render();},
 rec:function(a){view='rec';sel.t=a('t');render();window.scrollTo(0,0);},style:function(a){if(a('s')==='lc'&&flagged()){toast('Lower carb is off, because one of you noted a health condition. Ask your doctor about it first.');return;}S.plan.style=a('s');save();render();},big:function(){S.plan.big=S.plan.big?0:1;save();render();},cook:function(a){S.plan.prep=+a('n');save();render();},shop:function(a){S.shop[a('k')]=S.shop[a('k')]?0:1;save();render();},shopclear:function(){S.shop={};save();render();},
 xadd:function(a){sel.food=+a('p');render();$('fn').focus();},xcancel:function(){sel.food=null;render();},
 xsave:function(a){var k=parseFloat(val('fk'))||0,p=parseFloat(val('fp'))||0,n=val('fn');if(!n&&!k){toast('Type what it was, or the calories.');return;}lg(add(today(),mealDay),+a('p'),1).x.push({i:newId(),n:n,k:Math.max(0,Math.min(5000,k)),p:Math.max(0,Math.min(400,p))});sel.food=null;save();render();},
 xdel:function(a){lg(add(today(),mealDay),+a('p'),1).x.splice(+a('i'),1);save();render();},
 pp:function(a){progP=+a('p');render();},met:function(a){metric=a('m');render();},
 bsave:function(){var e={d:val('bd'),p:progP},n=0,R={wt:[70,700],neck:[9,30],waist:[18,90],hip:[24,100],chest:[24,90],arm:[6,35],thigh:[10,50]},k,v,L={wt:'weight',hip:'hips',arm:'upper arm'};
   if(!/^\d{4}-\d\d-\d\d$/.test(e.d)||e.d>today()){toast('Pick today or an earlier date.');return;}
   for(k in R){v=val('b_'+k);if(v==='')continue;v=parseFloat(v);if(!(v>=R[k][0]&&v<=R[k][1])){toast('Check the '+(L[k]||k)+' number. It should be between '+R[k][0]+' and '+R[k][1]+'.');return;}e[k]=v;n++;}
   if(!n){toast('Type at least one number first.');return;}
   var o=S.body.filter(function(b){return b.p===progP&&b.d===e.d;})[0];if(o){for(k in e)o[k]=e[k];}else S.body.push(e);save();render();window.scrollTo(0,0);toast('Saved.');},
 bask:function(a){sel.del=a('d');render();},bdel:function(a){var d=a('d');S.body=S.body.filter(function(b){return !(b.p===progP&&b.d===d);});sel.del=null;save();render();},
 chip:function(a){grab();var q=a('path').split('.'),o=S,i,v=a('v');if(a('multi')){for(i=0;i<q.length;i++)o=o[q[i]];o[v]=o[v]?0:1;}else{for(i=0;i<q.length-1;i++)o=o[q[i]];o[q[i]]=/^\d+$/.test(v)?+v:v;}save();render();},
 next:function(){grab();var i=setupStep;if((i===1||i===2)&&!check(i-1))return;if(i===3){[0,1].forEach(function(p){if(S.p[p].wt)S.body.push({d:today(),p:p,wt:+S.p[p].wt});});S.ready=1;view='today';}else setupStep++;sel={};save();render();window.scrollTo(0,0);},
 back:function(){grab();setupStep--;render();window.scrollTo(0,0);},
 stab:function(a){grab();sel={tab:+a('i')};save();render();},sets:function(){grab();var t=sel.tab||0;if(t<2&&!check(t))return;save();render();toast('Saved.');},
 block:function(){grab();S.plan.start=today();save();render();window.scrollTo(0,0);toast('New block started.');},
 showrest:function(){sel.rest=1;render();},selbk:function(){var b=$('bk');b.focus();b.setSelectionRange(0,b.value.length);toast('Now press and hold the text, then tap Copy.');},
 restore:function(){try{var s=JSON.parse(val('rt'));if(!s||s.v!==1||!s.p||!s.plan||!s.body||!s.log)throw 0;var f=fresh(),k;for(k in f)if(s[k]===undefined)s[k]=f[k];S=s;S.play=null;save();sel={};view='today';render();toast('Backup restored.');}catch(e){toast('That text is not a complete backup. Copy all of it and try again.');}},
 askwipe:function(){sel.wipe=1;render();},nowipe:function(){sel.wipe=0;render();},wipe:function(){Y=null;ySave();S=fresh();save();setupStep=0;sel={};render();window.scrollTo(0,0);}
};
function cheer(p,f){var b=good(today(),p);f();save();render();if(!b&&good(today(),p))toast(name(p)+' has a good day on the board.');}
document.body.addEventListener('click',function(e){var t=e.target;while(t&&t!==document.body&&!(t.getAttribute&&t.getAttribute('data-a')))t=t.parentNode;if(!t||t===document.body||!t.getAttribute)return;var a=ACT[t.getAttribute('data-a')];if(a)a(function(k){return t.getAttribute('data-'+k);});});
var seen=today();function roll(){if(today()!==seen){seen=today();mealDay=0;if(!P||$('play').className!=='open')if(S.ready&&view!=='set')render();}}
setInterval(roll,60000);window.addEventListener('pageshow',roll);window.addEventListener('resize',function(){if(view==='prog'&&S.ready)chart();});

