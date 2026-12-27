/* Keeps two devices the same. Every small fact in S has its own key and time stamp, and the newest one wins,
   so both devices can add things at once. Records are encrypted here with the family code before they are sent.
   Online there is one "core" piece plus one piece a month. The store (STORE) only ever sees scrambled text. */
var SK='strongtogether.sync',Y=null,yHash={},yBusy=false,yAgain=false,yTimer=null,yErr='',yWait=false;
var STORE=null; /* set in store.js */
function yLoad(){try{Y=JSON.parse(localStorage.getItem(SK));}catch(e){}if(!Y||!Y.code||!Y.m)Y=null;}
function ySave(){try{if(Y)localStorage.setItem(SK,JSON.stringify(Y));else localStorage.removeItem(SK);}catch(e){yErr='This iPad is out of space.';}}

/* ids for list items; the same old entry gets the same id on every device */
function yIds(){var seen={};function fix(list,pre){list.forEach(function(e){if(e.i)return;var b=pre+JSON.stringify([e.d,e.t,e.w,e.m,e.n,e.k,e.p]),h,n=0;do{h='L'+yStr(b+'#'+n);n++;}while(seen[pre+h]);seen[pre+h]=1;e.i=h;});}
  fix(S.wo,'w');for(var d in S.log)[0,1].forEach(function(p){fix(S.log[d][p].x,d+p);});}
function newId(){return Date.now().toString(36)+Math.floor(Math.random()*1e9).toString(36);}
function yStr(s){var a=0xdeadbeef,b=0x41c6ce57,i,c;function mul(x,y){var h=(x>>>16)&65535,l=x&65535;return (l*y+(((h*y)&65535)<<16))|0;}
  function im(x,y){return (mul(x,y&65535)+((mul(x,y>>>16)&65535)<<16))|0;}
  for(i=0;i<s.length;i++){c=s.charCodeAt(i);a=im(a^c,2654435761);b=im(b^c,1597334677);}
  a=im(a^(a>>>16),2246822507)^im(b^(b>>>13),3266489909);b=im(b^(b>>>16),2246822507)^im(a^(a>>>13),3266489909);return (b>>>0).toString(36)+(a>>>0).toString(36);}

var PK=['n','sex','age','ft','inch','wt','act','exp','goal','gw','flag','vol','prot'],BK=['wt','neck','waist','hip','chest','arm','thigh'];
function flat(){yIds();var o={},k,d,t;function put(key,v){if(v!==undefined&&v!==null)o[key]=v;}
  function all(pre,x){for(var j in x)put(pre+j,x[j]);}
  put('ready',S.ready);['start','weeks','days','mins','why','prep','style','big'].forEach(function(j){put('plan|'+j,S.plan[j]);});all('equip|',S.plan.equip);[0,1,2].forEach(function(i){put('rew|'+i,S.plan.rew[i]);});
  all('avoid|',S.avoid);all('shop|',S.shop);
  [0,1].forEach(function(p){PK.forEach(function(j){put('p|'+p+'|'+j,S.p[p][j]);});all('pro|'+p+'|',S.p[p].pro);all('adj|'+p+'|',S.p[p].adj);all('load|'+p+'|',S.load[p]);all('load0|'+p+'|',S.load0[p]);});
  for(d in S.swap)for(t in S.swap[d])put('swap|'+d+'|'+t,S.swap[d][t]);
  for(d in S.log)[0,1].forEach(function(p){var l=S.log[d][p];all('log|'+d+'|'+p+'|h|',l.h);all('log|'+d+'|'+p+'|m|',l.m);l.x.forEach(function(e){put('log|'+d+'|'+p+'|x|'+e.i,{n:e.n,k:e.k,p:e.p});});});
  S.wo.forEach(function(e){put('wo|'+e.d+'|'+e.i,{t:e.t,w:e.w,m:e.m});});
  S.body.forEach(function(b){BK.forEach(function(j){if(b[j])put('body|'+b.d+'|'+b.p+'|'+j,b[j]);});});return o;}
function unflat(m){var s=fresh(),B={},k,a,v;s.play=S.play;s.ready=0;
  function log(d){return s.log[d]||(s.log[d]=[{h:{},m:{},x:[]},{h:{},m:{},x:[]}]);}
  Object.keys(m).sort().forEach(function(k){v=m[k][0];if(v===null)return;v=JSON.parse(JSON.stringify(v));a=k.split('|');
    switch(a[0]){case 'ready':s.ready=v;break;case 'plan':s.plan[a[1]]=v;break;case 'equip':s.plan.equip[a[1]]=v;break;case 'rew':s.plan.rew[+a[1]]=v;break;
      case 'avoid':s.avoid[a[1]]=v;break;case 'shop':s.shop[a[1]]=v;break;case 'p':s.p[+a[1]][a[2]]=v;break;case 'pro':s.p[+a[1]].pro[a[2]]=v;break;case 'adj':s.p[+a[1]].adj[a[2]]=v;break;
      case 'load':s.load[+a[1]][a[2]]=v;break;case 'load0':s.load0[+a[1]][a[2]]=v;break;case 'swap':(s.swap[a[1]]=s.swap[a[1]]||{})[a[2]]=v;break;
      case 'log':if(a[3]==='x'){v.i=a[4];log(a[1])[+a[2]].x.push(v);}else log(a[1])[+a[2]][a[3]][a[4]]=v;break;
      case 'wo':v.d=a[1];v.i=a[2];s.wo.push(v);break;case 'body':k=a[1]+a[2];if(!B[k]){B[k]={d:a[1],p:+a[2]};s.body.push(B[k]);}B[k][a[3]]=v;break;}});
  return s;}
function shard(k){var a=k.split('|');return /^(log|wo|body|swap)$/.test(a[0])?a[1].slice(0,7):'core';}

/* note what changed on this device since the last look */
function yStamp(){if(!Y)return;var f=flat(),k,t=Math.max(Date.now(),(Y.t||0)+1),ch=false;
  for(k in f)if(!Y.m[k]||JSON.stringify(Y.m[k][0])!==JSON.stringify(f[k])){Y.m[k]=[f[k],t];delete yHash[shard(k)];ch=true;}
  for(k in Y.m)if(Y.m[k][0]!==null&&!(k in f)){Y.m[k]=[null,t];delete yHash[shard(k)];ch=true;}
  if(ch){Y.t=t;yKeep();}}
/* S and the stamped copy must always match on disk, so S goes first and the copy follows only if that worked */
function yKeep(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){yErr='This iPad is out of space.';return;}ySave();}
function newer(a,b){return a[1]!==b[1]?a[1]>b[1]:JSON.stringify(a[0])>JSON.stringify(b[0]);}
/* take in the other side's facts and rebuild S in the same step, so nothing typed meanwhile is lost */
function yMerge(r){var ch=false,k;yStamp();for(k in r){if(!Y.m[k]||newer(r[k],Y.m[k])){Y.m[k]=r[k];delete yHash[shard(k)];ch=true;}if(r[k][1]>(Y.t||0))Y.t=r[k][1];}if(ch){S=unflat(Y.m);yKeep();}return ch;}
function yPart(s){var o={};Object.keys(Y.m).sort().forEach(function(k){if(shard(k)===s)o[k]=Y.m[k];});return o;}
function yH(s){return yHash[s]||(yHash[s]=yStr(JSON.stringify(yPart(s))));}
function yShards(){var o={};for(var k in Y.m)o[shard(k)]=1;delete o.core;return o;}

/* family code: 20 letters and digits, about 100 bits, without look-alikes */
var CH='0123456789ABCDEFGHJKMNPQRSTVWXYZ';
function yNewCode(){var b=nacl.randomBytes(20),s='',i;for(i=0;i<20;i++)s+=CH.charAt(b[i]&31);return s;}
function yClean(c){return String(c||'').toUpperCase().replace(/O/g,'0').replace(/[IL]/g,'1').replace(/[^0-9A-Z]/g,'');}
function yShow(c){return c.match(/.{5}/g).join(' - ');}
function u8(s){s=unescape(encodeURIComponent(s));var a=new Uint8Array(s.length),i;for(i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a;}
function un8(a){var s='',i;for(i=0;i<a.length;i+=4096)s+=String.fromCharCode.apply(null,a.subarray(i,i+4096));return s;}
function yKey(){return nacl.hash(u8('strongtogether key '+Y.code)).subarray(0,32);}
function yRoom(){var h=nacl.hash(u8('strongtogether room '+Y.code)),s='',i;for(i=0;i<16;i++)s+=(h[i]<16?'0':'')+h[i].toString(16);return s;}
function seal(name,o){var n=nacl.randomBytes(24),c=nacl.secretbox(u8(JSON.stringify({s:name,d:o})),n,yKey());return btoa(un8(n)+un8(c));}
function unseal(name,t){var b=atob(t),a=new Uint8Array(b.length),i,p,o;for(i=0;i<b.length;i++)a[i]=b.charCodeAt(i);p=nacl.secretbox.open(a.subarray(24),a.subarray(0,24),yKey());if(!p)throw new Error('sealed');o=JSON.parse(decodeURIComponent(escape(un8(p))));if(o.s!==name)throw new Error('sealed');return o.d;}

/* one round: read core, fetch the months that differ, write back what is newer here */
function ySync(done){if(!Y||!STORE)return;if(!done&&yBusyUI()){yWait=true;return;}if(yBusy){yAgain=true;return;}yBusy=true;yStamp();var room=yRoom(),me=Y,tries=0,changed=false;
  function end(err){yBusy=false;if(Y!==me){if(done)done('off');return;}if(!err){Y.ok=Date.now();yErr='';ySave();}else yErr=err;if(changed||yWait)yApply();else yStatus();if(done)done(err);if(yAgain){yAgain=false;ySoon(500);}}
  function bad(e){end(e==='sealed'?'The online copy could not be read.':e==='full'?'The free storage is used up for today. It will try again later.':e==='denied'?'The online storage refused the request.':'No connection right now. It will try again.');}
  function open(name,g){try{return unseal(name,g.b);}catch(e){return null;}}
  function round(){if(++tries>5)return end('Both iPads are saving at once. It will try again.');
    STORE.get(room,'core',function(e,g){if(Y!==me)return end();if(e)return bad(e);var rc=g?open('core',g):{m:{},i:{}};if(!rc)return bad('sealed');
      if(Y.join){if(!g){Y.join=0;return bad('sealed');}yYield(rc.m);changed=true;}
      if(yMerge(rc.m))changed=true;
      var idx={},todo,k,all=yShards();for(k in rc.i){all[k]=1;idx[k]=rc.i[k];}
      todo=Object.keys(all).filter(function(s){return rc.i[s]!==yH(s);});
      function next(){if(!todo.length)return core();var s=todo.pop();
        STORE.get(room,s,function(e,g2){if(Y!==me)return end();if(e)return bad(e);var r=g2?open(s,g2):{};if(!r)return bad('sealed');if(yMerge(r))changed=true;
          if(JSON.stringify(yPart(s))===yCanon(r)){idx[s]=yH(s);return next();}
          var h=yH(s);STORE.put(room,s,seal(s,yPart(s)),g2?g2.v:null,function(e){if(Y!==me)return end();if(e==='conflict')return round();if(e)return bad(e);idx[s]=h;next();});});}
      function core(){var mine=yPart('core');if(g&&JSON.stringify(mine)===yCanon(rc.m)&&yCanon(idx)===yCanon(rc.i))return end();
        STORE.put(room,'core',seal('core',{m:mine,i:idx}),g?g.v:null,function(e){if(Y!==me)return end();if(e==='conflict')return round();if(e)return bad(e);end();});}
      next();});}
  round();}
function yCanon(o){var r={};Object.keys(o).sort().forEach(function(k){r[k]=o[k];});return JSON.stringify(r);}
/* a joining device takes the other one's settings and check-ins for the same day, and both keep all their logs */
function yYield(r){for(var k in Y.m)if(shard(k)==='core'||/^swap/.test(k))delete Y.m[k];else if(/^body/.test(k))Y.m[k][1]=1;for(k in r)Y.m[k]=r[k];yHash={};Y.join=0;S=unflat(Y.m);yKeep();}

/* never redraw under someone's fingers */
function yBusyUI(){var e=document.activeElement,i,a;if(e&&/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName)&&e.id!=='jc')return true;if(S.ready&&view==='set'&&(sel.tab||0)<3)return true;if(sel.food!=null||sel.walk)return S.ready;
  a=document.querySelectorAll('#main input');for(i=0;i<a.length;i++)if(a[i].id!=='jc'&&a[i].value!==a[i].defaultValue)return true;return false;}
function yApply(force){if(!Y)return;if(!force&&yBusyUI()){yWait=true;return;}yWait=false; if($('play').className!=='open'){var y=window.pageYOffset;render();window.scrollTo(0,y);}}
function yStatus(){var e=$('ys');if(e)e.innerHTML=yLine();}
function yLine(){if(!Y)return '';var m=Y.ok?Math.floor((Date.now()-Y.ok)/60000):-1,w=m<0?'Not synced yet.':m<1?'Synced just now.':m<60?'Synced '+m+' min ago.':m<2880?'Synced '+Math.round(m/60)+' hours ago.':'Synced '+Math.round(m/1440)+' days ago.';return w+(yErr?' '+esc(yErr):'');}
function ySoon(ms){if(!Y)return;clearTimeout(yTimer);yTimer=setTimeout(function(){if(yWait&&!yBusyUI())yApply();ySync();},ms||2000);}
function yStart(code,join){Y={code:code,m:{},t:0,ok:0,join:join?1:0};yHash={};yErr='';}
setInterval(function(){if(!Y||document.hidden)return;if(yWait&&!yBusyUI())yApply();ySync();},20000);
window.addEventListener('pageshow',function(){ySoon(300);});window.addEventListener('online',function(){ySoon(300);});document.addEventListener('visibilitychange',function(){if(!document.hidden)ySoon(300);});

function syncHtml(){if(!STORE)return '';
  if(!Y)return '<h2>Sync two iPads</h2><p style="margin-top:8px">Anything either of you logs shows up on both. Your records are scrambled on this iPad before they are sent, and only your family code can unscramble them.</p>'+btn('ystart','Start syncing from this iPad','lime xl')+'<h3 style="margin:26px 0 8px">Already started on the other iPad?</h3>'+joinHtml();
  return '<h2>Sync is on</h2><p id="ys" style="margin-top:8px">'+yLine()+'</p>'+btn('ynow','Sync now','go')+'<p class="lab" style="margin:22px 0 4px">Family code</p><p class="big" style="font-size:28px">'+yShow(Y.code)+'</p><p class="mut">Type this on the other iPad: Settings, Sync, Join. Anyone with this code can see your records, so keep it private. Write it down somewhere safe.</p><div class="wrap">'+
    (sel.yoff?btn('yoff','Yes, stop on this iPad','bad')+btn('ydel','Stop and delete the online copy','bad')+btn('ykeep','Keep syncing','ghost'):btn('yask','Turn off sync'))+'</div>';}
function joinHtml(){return '<label class="f">Family code from the other iPad<input id="jc" autocapitalize="characters" autocorrect="off" autocomplete="off" spellcheck="false" maxlength="40"></label><p class="mut">This iPad takes the other one’s names, plan and settings. Days logged on either one are kept.</p>'+btn('yjoin','Join','go xl');}
ACT.ystart=function(){yStart(yNewCode());yStamp();save();render();ySync(function(e){render();toast(e?'Sync is on, but the first try did not finish. '+e:'Sync is on. Now join from the other iPad.');});};
ACT.yjoin=function(){var c=yClean(val('jc'));if(c.length!==20){toast('The code has 20 letters and numbers. You typed '+c.length+'.');return;}var b=$('jc');if(b)b.blur();
  var old=JSON.stringify(S);yStart(c,1);toast('Looking for your records.');ySync(function(e){if(e){Y=null;S=JSON.parse(old);ySave();save();toast(e.indexOf('could not be read')>=0?'No records match that code. Check it and try again.':e);return;}sel={};view='today';yApply(true);window.scrollTo(0,0);toast('Joined. Both iPads now share your records.');});};
ACT.ynow=function(){ySync(function(e){if(!$('ys'))return;render();toast(e||'Up to date.');});};
ACT.yask=function(){sel.yoff=1;render();};ACT.ykeep=function(){sel.yoff=0;render();};
ACT.yoff=function(){Y=null;ySave();sel.yoff=0;render();toast('Sync is off here. Your records are still on this iPad.');};
ACT.ydel=function(){var r=yRoom(),l=Object.keys(yShards()).concat('core'),me=Y;Y=null;function n(){if(!l.length){ySave();sel.yoff=0;render();toast('Online copy deleted. Turn off sync on the other iPad too, or it will upload again.');return;}STORE.del(r,l[0],function(e){if(e){Y=me;render();toast('Could not delete it. Check the connection and try again.');return;}l.shift();n();});}n();};
yLoad();if(Y)ySoon(500);
