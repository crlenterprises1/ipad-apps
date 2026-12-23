/* Exercise library and the little moving figure. Side views face right.
   A pose gives shoulder s, hip p, feet f1 f2, hands w1 w2; elbows and knees are worked out. */
var STAND={s:[95,47],p:[95,99],f1:[95,178],f2:[95,178],w1:[97,102],w2:[97,102]};
var UP_PLANK={s:[147,126],p:[99,146],f1:[25,176],f2:[25,176],w1:[142,178],w2:[142,178]};
var FRONT={s:[100,47],p:[100,99],f1:[92,178],f2:[108,178],w1:[72,98],w2:[128,98]};
function mix(base,o){var r={},k;for(k in base)r[k]=base[k];for(k in o)r[k]=o[k];return r;}
/* no: what a person asked to protect. eq: d = dumbbells, b = bands. u: r = reps, s = seconds. side: each side */
var MOVES={
 chairsit:{n:'Sit to stand',u:'r',no:[],cue:'Sit back to a chair, touch lightly, then stand tall by pushing through your heels.',prop:'chair',
  a:mix(STAND,{s:[100,47],p:[100,99],f1:[105,178],f2:[105,178],w1:[108,102],w2:[108,102]}),b:{s:[84,88],p:[66,139],f1:[105,178],f2:[105,178],w1:[134,92],w2:[134,92]}},
 squat:{n:'Squat',u:'r',no:['knees'],cue:'Feet shoulder width apart. Sit down and back, chest up, knees in line with your toes.',
  a:mix(STAND,{s:[100,47],p:[100,99],f1:[105,178],f2:[105,178],w1:[108,102],w2:[108,102]}),b:{s:[91,88],p:[70,136],f1:[105,178],f2:[105,178],w1:[141,96],w2:[141,96]}},
 slowsquat:{n:'Slow squat',u:'r',no:['knees'],cue:'Take 3 slow seconds to go down, pause for 1, then stand up strong.',
  a:mix(STAND,{s:[100,47],p:[100,99],f1:[105,178],f2:[105,178],w1:[108,102],w2:[108,102]}),b:{s:[91,92],p:[70,140],f1:[105,178],f2:[105,178],w1:[141,98],w2:[141,98]}},
 goblet:{n:'Goblet squat',u:'r',eq:'d',no:['knees'],load:1,cue:'Hug one dumbbell at your chest. Sit down between your knees and keep your chest up.',db:1,
  a:{s:[100,47],p:[100,99],f1:[105,178],f2:[105,178],w1:[121,64],w2:[121,64]},b:{s:[91,88],p:[70,136],f1:[105,178],f2:[105,178],w1:[112,104],w2:[112,104]}},
 bridge:{n:'Glute bridge',u:'r',no:[],cue:'Lie on your back with knees bent. Squeeze and lift your hips, pause, then lower slowly.',lie:1,
  a:{s:[60,168],p:[112,168],f1:[150,178],f2:[150,178],w1:[108,176],w2:[108,176]},b:{s:[60,168],p:[106,143],f1:[150,178],f2:[150,178],w1:[108,176],w2:[108,176]}},
 slbridge:{n:'One leg bridge',u:'r',side:1,no:['back'],cue:'Like a glute bridge with one leg held out straight. Keep your hips level.',lie:1,
  a:{s:[60,168],p:[112,168],f1:[150,178],f2:[188,146],w1:[108,176],w2:[108,176]},b:{s:[60,168],p:[106,143],f1:[150,178],f2:[181,112],w1:[108,176],w2:[108,176]}},
 hinge:{n:'Hip hinge',u:'r',no:['back'],cue:'Hands on hips, knees soft. Push your hips back until you feel the back of your legs, then stand.',
  a:mix(STAND,{w1:[100,92],w2:[100,92]}),b:{s:[124,75],p:[79,101],f1:[95,178],f2:[95,178],w1:[90,102],w2:[90,102]}},
 rdl:{n:'Dumbbell deadlift',u:'r',eq:'d',no:['back'],load:1,cue:'Slide the dumbbells down your thighs as your hips go back. Flat back. Stand up tall.',db:1,
  a:mix(STAND,{w1:[103,102],w2:[103,102]}),b:{s:[124,75],p:[79,101],f1:[95,178],f2:[95,178],w1:[122,130],w2:[122,130]}},
 wallpush:{n:'Wall push-up',u:'r',no:[],cue:'Hands on the wall at chest height. Body stays straight as you bend your elbows and press away.',prop:'wall',
  a:{s:[106,48],p:[95,99],f1:[80,178],f2:[80,178],w1:[160,56],w2:[160,56]},b:{s:[136,60],p:[112,106],f1:[80,178],f2:[80,178],w1:[160,56],w2:[160,56]}},
 incline:{n:'Counter push-up',u:'r',no:['wrists','shoulders'],cue:'Hands on a sturdy counter. Lower your chest to the edge in one straight line, then press.',prop:'counter',
  a:{s:[108,67],p:[81,111],f1:[40,178],f2:[40,178],w1:[142,106],w2:[142,106]},b:{s:[131,84],p:[96,122],f1:[40,178],f2:[40,178],w1:[142,106],w2:[142,106]}},
 pushup:{n:'Push-up',u:'r',no:['wrists','shoulders'],cue:'Hands under shoulders, body in one straight line. Lower with control. Drop to your knees any time.',
  a:UP_PLANK,b:{s:[154,160],p:[103,168],f1:[25,176],f2:[25,176],w1:[142,178],w2:[142,178]}},
 floorpress:{n:'Dumbbell floor press',u:'r',eq:'d',no:['shoulders'],load:1,cue:'Lie on your back. Press the dumbbells up over your chest, then lower until your arms touch the floor.',lie:1,db:1,
  a:{s:[60,168],p:[112,168],f1:[150,178],f2:[150,178],w1:[66,113],w2:[66,113]},b:{s:[60,168],p:[112,168],f1:[150,178],f2:[150,178],w1:[78,140],w2:[78,140]}},
 superman:{n:'Back raise',u:'r',no:['back','shoulders'],cue:'Lie face down, arms reaching forward. Lift your arms and chest a little, squeeze your upper back.',lie:1,
  a:{s:[140,171],p:[88,171],f1:[8,174],f2:[8,174],w1:[195,174],w2:[195,174]},b:{s:[136,152],p:[88,171],f1:[8,172],f2:[8,172],w1:[188,130],w2:[188,130]}},
 wallslide:{n:'Wall slide',u:'r',no:[],front:1,cue:'Back against a wall, arms up like a goalpost. Slide them up only as high as feels good.',
  a:mix(FRONT,{w1:[62,30],w2:[138,30]}),b:mix(FRONT,{w1:[74,-2],w2:[126,-2]})},
 row:{n:'Dumbbell row',u:'r',eq:'d',no:['back'],load:1,cue:'Lean forward with a flat back. Pull the dumbbells to your ribs and squeeze your shoulder blades.',db:1,
  a:{s:[124,75],p:[79,101],f1:[95,178],f2:[95,178],w1:[124,130],w2:[124,130]},b:{s:[124,75],p:[79,101],f1:[95,178],f2:[95,178],w1:[110,102],w2:[110,102]}},
 bandrow:{n:'Band row',u:'r',eq:'b',no:[],cue:'Fix the band at chest height. Pull your hands to your ribs, elbows close, then let go slowly.',prop:'band',
  a:mix(STAND,{w1:[148,66],w2:[148,66]}),b:mix(STAND,{w1:[108,76],w2:[108,76]})},
 press:{n:'Shoulder press',u:'r',eq:'d',no:['shoulders','back'],load:1,front:1,db:1,cue:'Start with dumbbells at your shoulders. Press up without leaning back, then lower slowly.',
  a:mix(FRONT,{w1:[70,42],w2:[130,42]}),b:mix(FRONT,{w1:[80,-6],w2:[120,-6]})},
 taps:{n:'Shoulder taps',u:'r',side:1,no:['wrists','shoulders','back'],cue:'Hold a high plank with feet wide. Tap one shoulder, then the other, without rocking.',
  a:UP_PLANK,b:mix(UP_PLANK,{w1:[166,146]})},
 splitsquat:{n:'Split squat with support',u:'r',side:1,no:['knees'],cue:'Hold a chair or wall. One foot forward, one back. Lower straight down as far as feels steady.',prop:'support',
  a:{s:[84,50],p:[84,102],f1:[106,178],f2:[62,175],w1:[134,86],w2:[92,102]},b:{s:[84,80],p:[84,132],f1:[106,178],f2:[46,174],w1:[134,86],w2:[92,130]}},
 lunge:{n:'Reverse lunge',u:'r',side:1,no:['knees'],cue:'Step one foot back and lower until both knees bend. Push through the front heel to stand.',
  a:mix(STAND,{s:[106,47],p:[106,99],f1:[110,178],f2:[106,178],w1:[108,102],w2:[108,102]}),b:{s:[92,79],p:[92,131],f1:[110,178],f2:[46,174],w1:[104,130],w2:[104,130]}},
 dblunge:{n:'Dumbbell reverse lunge',u:'r',side:1,eq:'d',no:['knees'],load:1,db:1,cue:'A dumbbell in each hand. Step back, lower with control, then drive through the front heel.',
  a:mix(STAND,{s:[106,47],p:[106,99],f1:[110,178],f2:[106,178],w1:[108,103],w2:[108,103]}),b:{s:[92,79],p:[92,131],f1:[110,178],f2:[46,174],w1:[96,135],w2:[96,135]}},
 sidelift:{n:'Side leg lift',u:'r',side:1,no:[],front:1,cue:'Stand tall and hold a wall if you like. Lift one leg out to the side without leaning.',
  a:mix(FRONT,{w1:[84,92],w2:[116,92]}),b:mix(FRONT,{f2:[154,158],w1:[84,92],w2:[116,92]})},
 deadbug:{n:'Dead bug',u:'r',side:1,no:[],cue:'Lie on your back, arms and knees up. Reach one arm and the opposite leg away. Keep your lower back down.',lie:1,
  a:{s:[70,168],p:[122,168],f1:[160,128],f2:[160,128],w1:[72,113],w2:[72,113]},b:{s:[70,168],p:[122,168],f1:[160,128],f2:[198,150],w1:[72,113],w2:[18,152]}},
 kneeplank:{n:'Knee plank',u:'s',no:['shoulders'],cue:'Forearms and knees on the floor. Make a straight line from head to knees. Keep breathing.',lie:1,elbowDown:1,
  a:{s:[147,144],p:[98,163],f1:[30,164],f2:[30,164],w1:[172,175],w2:[172,175]},b:{s:[147,142],p:[98,161],f1:[30,164],f2:[30,164],w1:[172,175],w2:[172,175]}},
 plank:{n:'Forearm plank',u:'s',no:['shoulders','back'],cue:'Elbows under shoulders. Squeeze your belly and glutes, make one long line, and breathe.',lie:1,elbowDown:1,
  a:{s:[154,149],p:[103,160],f1:[25,174],f2:[25,174],w1:[180,175],w2:[180,175]},b:{s:[154,147],p:[103,157],f1:[25,174],f2:[25,174],w1:[180,175],w2:[180,175]}},
 birddog:{n:'Bird dog',u:'r',side:1,no:['wrists'],cue:'On hands and knees. Reach one arm and the opposite leg long, pause, and switch.',
  a:{s:[137,124],p:[86,138],f1:[46,177],f2:[46,177],w1:[139,178],w2:[139,178]},b:{s:[137,124],p:[86,138],f1:[46,177],f2:[8,130],w1:[139,178],w2:[191,112]}},
 sidekneeplank:{n:'Side plank on knees',u:'s',side:1,no:['shoulders'],cue:'Lie on your side on one forearm, knees bent. Lift your hips and hold a straight line.',lie:1,elbowDown:1,
  a:{s:[147,138],p:[99,158],f1:[32,170],f2:[32,170],w1:[166,175],w2:[152,84]},b:{s:[147,136],p:[99,155],f1:[32,170],f2:[32,170],w1:[166,175],w2:[152,82]}},
 sideplank:{n:'Side plank',u:'s',side:1,no:['shoulders'],cue:'On one forearm, feet stacked. Lift your hips and reach the top arm up.',lie:1,elbowDown:1,
  a:{s:[150,137],p:[101,154],f1:[25,175],f2:[25,175],w1:[166,175],w2:[154,82]},b:{s:[150,135],p:[101,151],f1:[25,175],f2:[25,175],w1:[166,175],w2:[154,80]}},
 march:{n:'March in place',u:'s',no:[],fast:1,cue:'Lift your knees and swing your arms. Go at a pace where you can still talk.',
  a:mix(STAND,{f1:[122,140],w1:[72,92],w2:[122,74]}),b:mix(STAND,{f2:[122,140],w1:[122,74],w2:[72,92]})},
 stepjack:{n:'Step jacks',u:'s',no:['shoulders'],front:1,fast:1,cue:'Step out to the side and sweep your arms up. No jumping, so it is kind to knees and neighbors.',
  a:FRONT,b:mix(FRONT,{f1:[62,175],f2:[138,175],w1:[66,2],w2:[134,2]})},
 jacks:{n:'Jumping jacks',u:'s',no:['shoulders','knees','back'],front:1,fast:1,cue:'Land softly with bent knees. Step instead of jumping whenever you need to.',
  a:FRONT,b:mix(FRONT,{f1:[62,175],f2:[138,175],w1:[78,-6],w2:[122,-6]})},
 climber:{n:'Mountain climbers',u:'s',no:['wrists','shoulders','back','knees'],fast:1,cue:'From a high plank, bring one knee in at a time. Slow and steady counts.',
  a:mix(UP_PLANK,{f1:[104,172]}),b:mix(UP_PLANK,{f2:[104,172]})},
 calf:{n:'Calf raise',u:'r',no:[],cue:'Hold a wall for balance. Rise onto your toes, pause for a second, and lower slowly.',tip:1,
  a:STAND,b:{s:[97,37],p:[97,89],f1:[95,168],f2:[95,168],w1:[99,92],w2:[99,92]}},
 curl:{n:'Dumbbell curl',u:'r',eq:'d',no:['wrists'],load:1,db:1,cue:'Elbows stay by your sides. Curl up, then lower slowly.',
  a:mix(STAND,{w1:[106,101],w2:[106,101]}),b:mix(STAND,{w1:[117,58],w2:[117,58]})}
};
/* easy to hard */
var CHAIN={
 squat:['chairsit','squat','slowsquat','goblet'], push:['wallpush','incline','floorpress','pushup'],
 hinge:['bridge','hinge','slbridge','rdl'], pull:['superman','bandrow','row'], shoulder:['wallslide','press','taps'],
 lunge:['splitsquat','lunge','dblunge'], core:['deadbug','kneeplank','plank'], core2:['birddog','sidekneeplank','sideplank'],
 cardio:['march','stepjack','jacks','climber'], calf:['calf'], arms:['curl','calf']
};
/* used when everything in a chain is ruled out */
var FALL={squat:['bridge'],push:['wallpush'],hinge:['bridge'],pull:['wallslide'],shoulder:['wallslide'],lunge:['sidelift'],core:['deadbug'],core2:['deadbug'],cardio:['march'],calf:['calf'],arms:['calf']};
var WORKOUTS={
 A:{n:'Push and squat',s:['squat','push','hinge','core','cardio','pull','arms']},
 B:{n:'Legs and back',s:['lunge','pull','core2','cardio','shoulder','hinge','calf']},
 C:{n:'Full body',s:['squat','push','pull','core','cardio','core2','calf']}
};
function choices(pattern,equip,protect){
  function ok(id){var m=MOVES[id],i;
    if(m.eq==='d'&&!equip.d)return false; if(m.eq==='b'&&!equip.b)return false;
    for(i=0;i<m.no.length;i++)if(protect[m.no[i]])return false; return true;}
  var out=CHAIN[pattern].filter(ok); return out.length?out:FALL[pattern];
}
/* ---- drawing ---- */
function joint(a,b,l1,l2,sx,sy){
  var dx=b[0]-a[0],dy=b[1]-a[1],d=Math.sqrt(dx*dx+dy*dy)||1,m=Math.min(d,l1+l2-0.01),x=(l1*l1-l2*l2+m*m)/(2*m),
  h=Math.sqrt(Math.max(0,l1*l1-x*x)),ux=dx/d,uy=dy/d,p=[a[0]+ux*x-uy*h,a[1]+uy*x+ux*h],q=[a[0]+ux*x+uy*h,a[1]+uy*x-ux*h];
  return (p[0]*sx+p[1]*sy)>(q[0]*sx+q[1]*sy)?p:q;
}
function lerp(a,b,t){return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];}
function drawMove(cv,id,t,color){
  var c=cv.getContext('2d'),W=cv.width,k=W/210,m=MOVES[id],A=m.a,B=m.b,q={},j;
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,cv.height);c.setTransform(k,0,0,k,4*k,(cv.height-190*k));
  for(j in A)q[j]=lerp(A[j],B[j],t);
  c.lineCap='round';c.lineJoin='round';
  function L(p,w,col){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(p[0][0],p[0][1]);for(var i=1;i<p.length;i++)c.lineTo(p[i][0],p[i][1]);c.stroke();}
  var INK='#16241f',PR='#a9b7ae',BACK='#8b9a92';
  L([[-2,184],[204,184]],4,'#c6d0c8');
  if(m.prop==='chair'){L([[30,96],[36,146],[78,146]],6,PR);L([[36,146],[34,182]],6,PR);L([[74,146],[76,182]],6,PR);}
  if(m.prop==='wall')L([[168,-4],[168,182]],8,PR);
  if(m.prop==='counter'){L([[136,112],[200,112]],8,PR);L([[146,112],[146,182]],6,PR);}
  if(m.prop==='support'){L([[134,90],[134,182]],6,PR);L([[134,140],[172,140],[172,182]],6,PR);}
  if(m.prop==='band'){L([[196,0],[196,182]],8,PR);L([[q.w1[0],q.w1[1]],[194,66]],4,'#b8860b');}
  var f=m.front,o=f?14:0,ho=f?7:0;
  var s1=[q.s[0]-o,q.s[1]+(f?4:0)],s2=[q.s[0]+o,q.s[1]+(f?4:0)],p1=[q.p[0]-ho,q.p[1]],p2=[q.p[0]+ho,q.p[1]];
  /* which way the joints bend */
  var kx=1,ky=0,ex=-1,ey=0.3;
  if(m.lie||A.p[1]>125){kx=0;ky=-1;ex=0;ey=-1;}
  if(id==='kneeplank'||id==='sidekneeplank'||id==='birddog'||id==='superman'){kx=0;ky=1;}
  if(m.elbowDown){ex=-0.2;ey=1;}
  if(id==='floorpress'){ex=0.5;ey=1;} if(id==='bridge'||id==='slbridge'){ex=0;ey=1;}
  if(id==='row'){ex=-1;ey=-1;} if(id==='pushup'||id==='taps'||id==='climber'||id==='birddog'){ex=-1;ey=-0.2;}
  if(id==='pushup'||id==='taps'){kx=0;ky=1;} if(id==='climber'){kx=1;ky=1;}
  if(id==='curl'){ex=-0.6;ey=1;}
  if(id==='wallpush'||id==='incline'){ex=-0.4;ey=1;}
  var k1=f?joint(p1,q.f1,40,40,-1,0):joint(p1,q.f1,40,40,kx,ky),k2=f?joint(p2,q.f2,40,40,1,0):joint(p2,q.f2,40,40,kx,ky);
  var e1=f?joint(s1,q.w1,28,28,-1,0.8):joint(s1,q.w1,28,28,ex,ey),e2=f?joint(s2,q.w2,28,28,1,0.8):joint(s2,q.w2,28,28,ex,ey);
  function end(j,h,l){var dx=h[0]-j[0],dy=h[1]-j[1],d=Math.sqrt(dx*dx+dy*dy)||1;return d>l?[j[0]+dx/d*l,j[1]+dy/d*l]:h;}
  var F1=end(k1,q.f1,40),F2=end(k2,q.f2,40),W1=end(e1,q.w1,28),W2=end(e2,q.w2,28);
  function shoe(p,kn,col){if(m.lie&&q.p[1]>150&&p[0]<60||id==='pushup'||id==='climber'||id==='taps'||id==='birddog')return;
    if(f){L([p,[p[0]+(p[0]<100?-5:5),p[1]+1]],8,col);return;}
    if(p[1]<150&&m.lie){L([p,[p[0]+2,p[1]-9]],8,col);return;}
    L([p,[p[0]+11,p[1]+(m.tip&&t>0?10*t:1)]],8,col);}
  function bell(p){c.fillStyle='#16241f';if(f){c.fillRect(p[0]-13,p[1]-5,8,10);c.fillRect(p[0]+5,p[1]-5,8,10);c.fillRect(p[0]-8,p[1]-2,16,4);}
    else{c.beginPath();c.arc(p[0],p[1],8,0,7);c.fill();c.fillStyle='#eef2ec';c.beginPath();c.arc(p[0],p[1],3,0,7);c.fill();}}
  var far=f?INK:BACK;
  L([p2,k2,F2],11,far);shoe(F2,k2,far);L([s2,e2,W2],9,far);if(m.db&&f)bell(W2);
  L([[q.s[0],q.s[1]+(f?6:0)],q.p],f?30:20,color);
  if(f)L([s1,s2],14,color);
  var br=id==='bridge'||id==='slbridge',ux=br?-1:q.s[0]-q.p[0],uy=br?0:q.s[1]-q.p[1],ul=Math.sqrt(ux*ux+uy*uy)||1;
  c.fillStyle=INK;c.beginPath();c.arc(q.s[0]+ux/ul*24,q.s[1]+uy/ul*24,12.5,0,7);c.fill();
  L([p1,k1,F1],11,INK);shoe(F1,k1,INK);L([s1,e1,W1],9,INK);if(m.db)bell(W1);
}
