"use strict";
// ---------- save ----------
const SAVE=Object.assign({money:0,tmoney:0,cur:'coupe',owned:{coupe:{}},gear:{},wins:0,deliveries:0},(()=>{try{return JSON.parse(localStorage.getItem('amman-save'))}catch(e){return null}})());
const keep=()=>{try{localStorage.setItem('amman-save',JSON.stringify(SAVE))}catch(e){}};
const L2=(ar,en)=>S.lang==='ar'?ar:en, jd=v=>Math.round(v)+' '+L2('د','JD');
const CARS={coupe:{n:'Porsche 911',price:0,acc:11,max:58,brk:20,grip:1},
 evo:{n:'Mitsubishi Lancer Evo',price:800,acc:12,max:62,brk:22,grip:1.1},
 murci:{n:'Lamborghini Murciélago',price:2000,acc:13.5,max:72,brk:23,grip:1.08},
 sls:{n:'Mercedes SLS',price:3000,acc:14.5,max:78,brk:26,grip:1.12},
 lancer:{n:'Lancer 2006',acc:7,max:44,brk:16,grip:.95}};
const PAINT=[[.72,.03,.04],[.93,.94,.95],[.05,.05,.06],[.05,.2,.6],[.98,.72,.02],[.1,.45,.2],[.95,.35,.02],[.45,.47,.5]];
const RIMS=[[.72,.74,.78],[.08,.08,.09],[.85,.66,.22]];
const UPS={eng:['المحرك','Engine'],brk:['البريكات','Brakes'],grip:['التحكم','Handling']},UPC=[150,300,500];
const GEAR={phone:{p:30,n:['تلفون أحسن','Better phone'],d:['بيرسم الطريق على الخريطة','Draws the route on the map']},
 cups:{p:20,n:['حمّالة كاسات','Cup holders'],d:['القهوة والكولا ما بتنكبّ بسرعة','Drinks spill less']},
 bag:{p:25,n:['شنطة حرارية','Thermal bag'],d:['وقت توصيل أطول','More delivery time']},
 crate:{p:30,n:['صندوق للأغراض','Cargo crate'],d:['الخضرة والزيت والرز بيتأذوا أقل','Groceries take less damage']},
 rack:{p:40,n:['حمّالة جرة الغاز','Gas cylinder rack'],d:['الجرة بتضل ثابتة','Keeps the gas cylinder steady']}};
// name, english, shop, gear that protects it, how fragile
const ITEMS=[['قهوة بن العميد','Al Ameed coffee','محمصة العميد','cups',1.6],['شاورما الموصلي','Al Mousli shawarma','شاورما الموصلي','bag',1],['شاورما سجق','Sujuk shawarma','محل الشاورما','bag',1],['ماتركس كولا','Matrix Cola','السوبرماركت','cups',.8],['زيت عافية','Afia oil','السوبرماركت','crate',.8],['خيار بلدي','Local cucumbers','الخضرجي','crate',.9],['بندورة بلدية','Local tomatoes','الخضرجي','crate',1.4],['بطاطا بلدية','Local potatoes','الخضرجي','crate',.5],['رز منسف','Mansaf rice','الدكانة','crate',.6],['جرة غاز','Gas cylinder','وكالة الغاز','rack',1.2]];
const SHOPEN=['Al Ameed roastery','Al Mousli shawarma','Shawarma shop','Supermarket','Supermarket','Greengrocer','Greengrocer','Greengrocer','Corner shop','Gas agency'];
const MODE={kind:'free'};
function applyCar(){const id=MODE.kind==='tafran'?'lancer':SAVE.cur,c=CARS[id],o=SAVE.owned[id]||{};
 PERF={acc:c.acc*(1+.1*(o.eng||0)),max:c.max*(1+.05*(o.eng||0)),brk:c.brk*(1+.12*(o.brk||0)),grip:c.grip*(1+.07*(o.grip||0))};
 gl.deleteBuffer(car.b);car=carMesh(id,id==='lancer'?[.62,.64,.66]:PAINT[o.paint||0],RIMS[o.rim||0],o.wing)}

// ---------- routes ----------
function nearestSeg(x,z,ok){let best,bd=1e18;for(let r=0;r<6&&!best;r++){const n=(r+1)*3;for(let i=Math.floor(x/CELL)-n;i<=Math.floor(x/CELL)+n;i++)for(let j=Math.floor(z/CELL)-n;j<=Math.floor(z/CELL)+n;j++)for(const s of segHash.get(i+','+j)||[]){if(ok&&!ok(s))continue;const d=Math.hypot((s.x1+s.x2)/2-x,(s.z1+s.z2)/2-z);if(d<bd){bd=d;best=s}}}return best}
// shortest drive between two points on the road graph
function findPath(a,b){const A=ROADS[a.r].p[a.i],B=ROADS[b.r].p[b.i],ka=nkey(A),kb=nkey(B),cost=new Map([[ka,0]]),from=new Map(),heap=[[0,ka,A]];
 const push=e=>{heap.push(e);let i=heap.length-1;while(i){const p=(i-1)>>1;if(heap[p][0]<=e[0])break;heap[i]=heap[p];i=p}heap[i]=e};
 const pop=()=>{const top=heap[0],e=heap.pop();if(heap.length){let i=0;for(;;){let c=i*2+1;if(c>=heap.length)break;if(c+1<heap.length&&heap[c+1][0]<heap[c][0])c++;if(heap[c][0]>=e[0])break;heap[i]=heap[c];i=c}heap[i]=e}return top};
 let n=0;while(heap.length&&n++<200000){const[,k,pt]=pop();if(k===kb){const path=[pt];let c=k;while(from.has(c)){const[pk,pp]=from.get(c);path.push(pp);c=pk}return{path:path.reverse(),len:cost.get(kb)}}
  for(const[r,i]of nodes.get(k)){const R=ROADS[r];for(const d of[1,-1]){if(d<0&&R.one)continue;const q=R.p[i+d];if(!q)continue;const qk=nkey(q),c=cost.get(k)+Math.hypot(q[0]-pt[0],q[1]-pt[1]);if(c<(cost.get(qk)??1e18)){cost.set(qk,c);from.set(qk,[k,pt]);push([c+Math.hypot(q[0]-B[0],q[1]-B[1]),qk,q])}}}}
 return null}
// follow the road straight ahead for a race
function ahead(s,d,len){const c={r:s.r,i:d>0?s.i:s.i+1,d,off:0,fx:0,fz:0},R0=ROADS[s.r],a=R0.p[c.i],b=R0.p[c.i+d];const l=Math.hypot(b[0]-a[0],b[1]-a[1]);c.fx=(b[0]-a[0])/l;c.fz=(b[1]-a[1])/l;
 const path=[a];let total=0,guard=0;while(total<len&&guard++<900){const R=ROADS[c.r],from=R.p[c.i],to=R.p[c.i+c.d],dx=to[0]-from[0],dz=to[1]-from[1],L=Math.hypot(dx,dz)||1;c.fx=dx/L;c.fz=dz/L;total+=L;path.push(to);
  let best=null,score=-9;for(const[r,i]of nodes.get(nkey(to))){const T=ROADS[r];for(const dd of[1,-1]){if(dd<0&&T.one)continue;const q=T.p[i+dd];if(!q)continue;const ex=q[0]-to[0],ez=q[1]-to[1],cos=(ex*c.fx+ez*c.fz)/(Math.hypot(ex,ez)||1),sc=cos+T.w*.012;if(cos>.3&&sc>score){score=sc;best=[r,i,dd]}}}
  if(!best)break;[c.r,c.i,c.d]=best}
 return{path,len:total}}
const cum=path=>{const o=[0];for(let i=1;i<path.length;i++)o.push(o[i-1]+Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]));return o};
function along(path,c,d){let i=1;while(i<path.length-1&&c[i]<d)i++;const a=path[i-1],b=path[i],L=c[i]-c[i-1]||1,k=(d-c[i-1])/L;return{x:a[0]+(b[0]-a[0])*k,z:a[1]+(b[1]-a[1])*k,fx:(b[0]-a[0])/L,fz:(b[1]-a[1])/L}}
function progress(path,c,x,z){let best=0,bd=1e18;for(let i=1;i<path.length;i++){const a=path[i-1],b=path[i],dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1))),d=Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t);if(d<bd){bd=d;best=c[i-1]+t*(c[i]-c[i-1])}}return{d:best,off:bd}}

// ---------- shared ----------
function reset(){EXTRA=[];MARK=null;ROUTE=null;MODE.kind='free';MODE.job=null;MODE.race=null;$('info').textContent=''}
let hitAt=0;
function onHit(speed){const now=performance.now();if(speed<2||now-hitAt<900)return;hitAt=now;
 if(MODE.race&&MODE.race.count<=0)MODE.race.hits++;
 const j=MODE.job;if(j&&j.carrying){const it=ITEMS[j.item];j.hp=Math.max(0,j.hp-(6+speed*1.6)*it[4]*(SAVE.gear[it[3]]?.45:1))}}
function panel(html){const b=$('hbox');b.dir=S.lang==='ar'?'rtl':'ltr';b.innerHTML=html;$('hub').style.display='flex';for(const k in K)K[k]=0;
 b.querySelectorAll('[data-a]').forEach(e=>e.onclick=()=>ACT[e.dataset.a](e.dataset.v))}
const hide=()=>{$('hub').style.display='none';hud()};
const btn=(a,label,v='',dis=false,sel=false)=>`<button data-a="${a}" data-v="${v}" ${dis?'disabled':''} class="${sel?'sel':''}">${label}</button>`;
const rows=(list,per=1)=>{let o='';for(let i=0;i<list.length;i+=per)o+=`<div class="row">${list.slice(i,i+per).join('')}</div>`;return o};
const wallet=()=>`<div style="margin:4px 0 10px">${L2('مصاري السباق','Race money')}: <b>${jd(SAVE.money)}</b> · ${L2('مصاري طفران','Delivery money')}: <b>${jd(SAVE.tmoney)}</b></div>`;
let shown='cur';
const ACT={
 hub(){reset();applyCar();panel(`<h2 style="margin:0">${L2('شوارع عمّان','Amman Drive')}</h2>${wallet()}`+rows([btn('free','🗺️ '+L2('لف بعمّان','Explore Amman')),btn('race','🏁 '+L2('سباق طريق المطار','Airport Road race')),btn('tafran','🛵 طفران'),btn('garage','🔧 '+L2('الكراج','Garage')),btn('gear','📦 '+L2('عدة التوصيل','Delivery gear')),btn('settings','⚙ '+L2('الإعدادات','Settings'))],2))},
 settings(){open()},
 free(){reset();applyCar();hide()},
 // ----- garage -----
 garage(v){const id=v&&CARS[v]?v:SAVE.cur,c=CARS[id],o=SAVE.owned[id];shown=id;
  let h=`<h3 style="margin:0">${L2('الكراج','Garage')}</h3>${wallet()}`+rows(Object.keys(CARS).filter(k=>k!=='lancer').map(k=>btn('garage',CARS[k].n+(SAVE.owned[k]?'':' · '+jd(CARS[k].price)),k,false,k===id)),2);
  if(!o)h+=rows([btn('buy',L2('اشتري','Buy')+' · '+jd(c.price),id,SAVE.money<c.price)]);
  else{h+=rows([btn('use',SAVE.cur===id?L2('سيارتك الحالية ✓','Current car ✓'):L2('سوق هاي','Drive this one'),id,SAVE.cur===id)]);
   h+=rows(Object.entries(UPS).map(([k,n])=>{const l=o[k]||0;return btn('up',`${L2(...n)} ${l}/3<br>${l<3?jd(UPC[l]):'✓'}`,id+':'+k,l>=3||SAVE.money<UPC[l])}),3);
   h+=`<div>${L2('اللون','Paint')} (${jd(50)})</div>`+rows(PAINT.map((col,i)=>`<button data-a="paint" data-v="${id}:${i}" aria-label="paint ${i+1}" style="height:34px;background:rgb(${col.map(x=>x*255|0)});border:${(o.paint||0)===i?'3px solid #ffbe1a':'1px solid #fff6'}"></button>`),8);
   h+=`<div>${L2('الجنطات','Rims')} (${jd(80)})</div>`+rows([L2('فضي','Silver'),L2('أسود','Black'),L2('ذهبي','Gold')].map((n,i)=>btn('rim',n,id+':'+i,false,(o.rim||0)===i)),3);
   h+=rows([btn('wing',o.wing?L2('شيل الجناح','Remove spoiler'):L2('جناح خلفي','Rear spoiler')+' · '+jd(100),id,!o.wing&&!o.hadWing&&SAVE.money<100)])}
  panel(h+rows([btn('hub',L2('رجوع','Back'))]))},
 buy(id){if(SAVE.money<CARS[id].price)return;SAVE.money-=CARS[id].price;SAVE.owned[id]={};SAVE.cur=id;keep();applyCar();ACT.garage(id)},
 use(id){SAVE.cur=id;keep();applyCar();ACT.garage(id)},
 up(v){const[id,k]=v.split(':'),o=SAVE.owned[id],l=o[k]||0;if(l<3&&SAVE.money>=UPC[l]){SAVE.money-=UPC[l];o[k]=l+1;keep();applyCar()}ACT.garage(id)},
 paint(v){const[id,i]=v.split(':');pay(id,'paint',+i,50)},
 rim(v){const[id,i]=v.split(':');pay(id,'rim',+i,80)},
 wing(id){const o=SAVE.owned[id];if(!o.wing&&!o.hadWing){if(SAVE.money<100)return;SAVE.money-=100;o.hadWing=true}o.wing=!o.wing;keep();applyCar();ACT.garage(id)},
 gear(){panel(`<h3 style="margin:0">${L2('عدة التوصيل','Delivery gear')}</h3>${wallet()}`+rows(Object.entries(GEAR).map(([k,g])=>btn('getgear',`<b>${L2(...g.n)}</b> · ${SAVE.gear[k]?'✓':jd(g.p)}<br><small>${L2(...g.d)}</small>`,k,SAVE.gear[k]||SAVE.tmoney<g.p)),1)+rows([btn('hub',L2('رجوع','Back'))]))},
 getgear(k){if(!SAVE.gear[k]&&SAVE.tmoney>=GEAR[k].p){SAVE.tmoney-=GEAR[k].p;SAVE.gear[k]=true;keep()}ACT.gear()},
 // ----- racing -----
 race(){panel(`<h3 style="margin:0">🏁 ${L2('سباق طريق المطار','Airport Road race')}</h3>${wallet()}<p>${L2('الفوز 70 لـ150 دينار حسب فرقك عن الخصم، وكل خبطة بتنقص. الخسارة 50 دينار.','Win 70 to 150 JD based on your lead; each hit lowers it. Losing costs 50 JD.')}<br>${L2('سيارتك','Your car')}: ${CARS[SAVE.cur].n}</p>`+rows([btn('startrace','2 '+L2('كم','km'),2000),btn('startrace','4 '+L2('كم','km'),4000)],2)+rows([btn('hub',L2('رجوع','Back'))]))},
 startrace(len){len=+len;reset();MODE.kind='race';applyCar();
  // the longest straight run found from a few points on Airport Road
  let best=null;for(const lat of[31.91,31.89,31.87,31.80,31.76]){const at=spot(lat,35.88,'مطار'),s=nearestSeg(at.x,at.z,s=>ROADS[s.r].w>=13&&String(MAP.n[s.n]).includes('مطار'));if(!s)continue;
   for(const d of[1,-1]){if(d<0&&ROADS[s.r].one)continue;const run=ahead(s,d,len+120);if(!best||run.len>best.len)best={...run,w:ROADS[s.r].w}}if(best&&best.len>=len+100&&Math.random()<.5)break}
  const path=best.path,c=cum(path),total=Math.min(len,best.len-60),lane=3.6;
  const ids=['evo','murci','sls','coupe'],rid=ids[Math.floor(Math.random()*ids.length)],q=along(path,c,25);
  go({x:q.x-q.fz*lane*.5,z:q.z+q.fx*lane*.5,h:Math.atan2(q.fx,-q.fz)});
  const rival={x:q.x+q.fz*lane*.5,z:q.z-q.fx*lane*.5,fx:q.fx,fz:q.fz,v:0,s:25,off:-lane*.5,want:-lane*.5,m:carMesh(rid,PAINT[[3,4,6,2][Math.floor(Math.random()*4)]])};
  EXTRA=[rival];MARK=along(path,c,25+total);ROUTE=path;
  MODE.race={path,c,total,rival,name:CARS[rid].n,count:3.5,hits:0,top:PERF.max*(.84+Math.random()*.1),acc:PERF.acc*.92};
  for(let k=0;k<300&&traffic.length<Q[S.gfx].cars;k++)spawn(true);hide()},
 // ----- delivery -----
 tafran(){panel(`<h3 style="margin:0">🛵 طفران</h3>${wallet()}<p>${L2('استلم الطلب ووصّله قبل ما يخلص الوقت وبدون خبطات. الأجرة 5 لـ15 دينار، والطلب الفاشل بخصم 3.','Pick up the order and deliver it in time without crashing. Pay is 5 to 15 JD; a failed order costs 3 JD.')}</p>`+rows([btn('startshift',L2('ابدأ الشفت','Start shift'))])+rows([btn('gear',L2('عدة التوصيل','Delivery gear')),btn('hub',L2('رجوع','Back'))],2))},
 startshift(){reset();MODE.kind='tafran';applyCar();go(start);newJob();hide()},
 next(){newJob();hide()}};
function pay(id,k,v,price){const o=SAVE.owned[id];if((o[k]||0)!==v){if(SAVE.money<price){ACT.garage(id);return}SAVE.money-=price;o[k]=v;keep();applyCar()}ACT.garage(id)}
function finishRace(won,gap){const R=MODE.race;let amount;
 if(won){amount=Math.round(Math.max(70,Math.min(150,90+gap*.2-R.hits*6)));SAVE.money+=amount;SAVE.wins++}else{amount=-Math.min(50,SAVE.money);SAVE.money+=amount}keep();
 const hits=R.hits;reset();panel(`<h2 style="margin:0">${won?'🏆 '+L2('فزت!','You won!'):L2('خسرت','You lost')}</h2><p>${won?L2(`سبقته بـ ${Math.round(gap)} متر · خبطات: ${hits}`,`Ahead by ${Math.round(gap)} m · hits: ${hits}`):L2('الخصم وصل قبلك','Your rival finished first')}</p><h2>${amount>=0?'+':'−'}${jd(Math.abs(amount))}</h2>`+wallet()+rows([btn('race',L2('سباق جديد','Race again')),btn('hub',L2('القائمة','Menu'))],2))}
function randomStop(from,min,max){for(let k=0;k<60;k++){const a=Math.random()*6.283,r=min+Math.random()*(max-min),x=(from?from.x:0)+Math.cos(a)*r,z=(from?from.z:0)+Math.sin(a)*r,s=nearestSeg(x,z,s=>ROADS[s.r].w>=6&&ROADS[s.r].w<=11);if(!s||Math.hypot(s.x1-x,s.z1-z)>150)continue;
 const here=nearestSeg(from?from.x:P.x,from?from.z:P.z,s=>ROADS[s.r].w>=6),way=findPath(here,s);if(way&&way.len>min&&way.len<max*2.2)return{x:s.x1,z:s.z1,seg:s,len:way.len}}return null}
// each shop keeps the same place between shifts
const shops={};
function newJob(){const item=Math.floor(Math.random()*ITEMS.length),key=ITEMS[item][2];
 const here={x:P.x,z:P.z};let pick=shops[key];if(!pick){const s=nearestSeg(...(()=>{const i=ITEMS.findIndex(x=>x[2]===key),a=i*2.4;return[Math.cos(a)*(250+i*35),Math.sin(a)*(250+i*35)]})(),s=>ROADS[s.r].w>=7);pick=shops[key]={x:s.x1,z:s.z1,seg:s}}
 const drop=randomStop(pick,350,900)||randomStop(here,200,900)||{x:start.x,z:start.z,seg:nearestSeg(start.x,start.z),len:500};
 const toShop=findPath(nearestSeg(P.x,P.z,s=>ROADS[s.r].w>=6),pick.seg);
 const limit=(35+((toShop?toShop.len:600)+(drop.len||600))/8)*(SAVE.gear.bag?1.25:1);
 MODE.job={item,pick,drop,carrying:false,hp:100,t:limit,limit,re:0};MARK=pick}
function endJob(ok){const j=MODE.job,it=ITEMS[j.item];let amount;MODE.job=null;MARK=null;ROUTE=null;
 if(ok){amount=Math.round(5+10*(Math.min(1,j.t/j.limit/.4)*.5+j.hp/100*.5));SAVE.tmoney+=amount;SAVE.deliveries++}else{amount=-Math.min(3,SAVE.tmoney);SAVE.tmoney+=amount}keep();
 panel(`<h2 style="margin:0">${ok?'✅ '+L2('وصل الطلب','Delivered'):'❌ '+L2('الطلب فشل','Order failed')}</h2><p>${L2(it[0],it[1])} · ${L2('الحالة','condition')} ${Math.round(j.hp)}%</p><h2>${amount>=0?'+':'−'}${jd(Math.abs(amount))}</h2>`+wallet()+rows([btn('next',L2('طلب جديد','Next order')),btn('gear',L2('العدة','Gear')),btn('hub',L2('خلص الشفت','End shift'))],3))}
function tick(dt){const R=MODE.race,j=MODE.job;
 if(R){const b=R.rival;if(R.count>0){R.count-=dt;P.v=0;$('info').textContent=(R.count>.5?Math.ceil(R.count-.5):L2('انطلق!','GO!'))+'\n'+L2('ضد','vs')+' '+R.name;return}
  // the rival picks a free lane to get around traffic
  let block=0;const free=off=>!traffic.some(c=>{const dx=c.x-b.x,dz=c.z-b.z,a=dx*b.fx+dz*b.fz,side=-dx*b.fz+dz*b.fx+b.off;return a>-4&&a<12+b.v*.7&&Math.abs(side-off)<2.4});
  if(!free(b.want)){const o=[-5.4,-1.8,1.8,5.4].find(free);if(o!==undefined)b.want=o;else block=1}
  b.v+=Math.max(-14*dt,Math.min(R.acc*Math.max(.05,1-b.v/R.top)*dt,(block?16:R.top)-b.v));b.s+=b.v*dt;b.off+=Math.max(-7*dt,Math.min(7*dt,b.want-b.off));
  const q=along(R.path,R.c,b.s);b.x=q.x-q.fz*b.off;b.z=q.z+q.fx*b.off;b.fx=q.fx;b.fz=q.fz;
  const dx=P.x-b.x,dz=P.z-b.z,d=Math.hypot(dx,dz);if(d<2.2&&d>.01){P.x+=dx/d*(2.2-d);P.z+=dz/d*(2.2-d);onHit(Math.abs(P.v-b.v)+3);P.v*=.95}
  const me=progress(R.path,R.c,P.x,P.z),mine=me.d-25,his=b.s-25;
  $('info').textContent=`${L2('باقي','Left')} ${Math.max(0,(R.total-mine)/1000).toFixed(1)} ${L2('كم','km')} · ${mine>=his?L2('إنت الأول','1st'):L2('إنت الثاني','2nd')} (${Math.round(Math.abs(mine-his))} ${L2('م','m')})\n${L2('خبطات','Hits')}: ${R.hits}${me.off>30?'\n'+L2('ارجع على الطريق!','Get back on the road!'):''}`;
  if(mine>=R.total&&me.off<30)finishRace(true,R.total-his);else if(his>=R.total)finishRace(false)}
 if(j){j.t-=dt;const it=ITEMS[j.item],goal=j.carrying?j.drop:j.pick,d=Math.hypot(goal.x-P.x,goal.z-P.z),i=ITEMS.indexOf(it);
  j.re-=dt;if(SAVE.gear.phone&&j.re<=0){j.re=3;const w=findPath(nearestSeg(P.x,P.z,s=>ROADS[s.r].w>=6),goal.seg);ROUTE=w&&w.path}
  const arrow='↑↗→↘↓↙←↖'[((Math.round((Math.atan2(goal.x-P.x,-(goal.z-P.z))-P.h)/(Math.PI/4))%8)+8)%8];
  $('info').textContent=`${j.carrying?L2('وصّل للزبون','Deliver to customer'):L2('استلم من ','Pick up at ')+L2(it[2],SHOPEN[i])}: ${L2(it[0],it[1])}\n${arrow} ${Math.round(d)} ${L2('م','m')} · ⏱ ${Math.ceil(j.t)}${L2('ث','s')} · 📦 ${Math.round(j.hp)}%${d<15&&Math.abs(P.v)>=3?'\n'+L2('وقّف!','Stop here!'):''}`;
  if(d<15&&Math.abs(P.v)<3){if(!j.carrying){j.carrying=true;MARK=j.drop;j.re=0}else endJob(true)}
  else if(j.t<=0||j.hp<=0)endJob(false)}}
$('home').onclick=()=>{if(MODE.race)return panel(`<h3>${L2('تنسحب من السباق؟ بتخسر 50 دينار','Quit the race? It costs 50 JD')}</h3>`+rows([btn('quit',L2('انسحب','Quit')),btn('resume',L2('كمّل','Keep racing'))],2));
 if(MODE.job)return panel(`<h3>${L2('تلغي الطلب؟ بينخصم 3 دنانير','Cancel the order? It costs 3 JD')}</h3>`+rows([btn('drop',L2('الغي','Cancel order')),btn('resume',L2('كمّل','Keep going'))],2));ACT.hub()};
Object.assign(ACT,{resume:hide,quit(){finishRace(false)},drop(){endJob(false)}});
Object.assign(window.G,{MODE,SAVE,ACT,findPath,nearestSeg,get rival(){return MODE.race&&MODE.race.rival}});
applyCar();ACT.hub();requestAnimationFrame(loop);
