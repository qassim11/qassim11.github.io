new MutationObserver(()=>{for(const c of document.querySelectorAll(".stack td:not([data-l])")){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest("table").rows[0].cells[i]?.textContent||""}}).observe(document.getElementById("tbl"),{childList:true,subtree:true});
{
// FEAS: one row per whole demand (MMSCFD): [D, lowest purity, highest purity, 1 if SMR alone (50-125) also gives exactly 99.50 %, optional list of separate ranges].
// Generated offline from solver.js: purities 99.501-99.950 in 0.001 steps where minSMR(D,T) finds a split. Regenerate it whenever the model in solver.js changes.
const FEAS=[[7,99.659,99.934,0],[8,99.659,99.934,0],[9,99.659,99.934,0],[10,99.659,99.934,0],[11,99.643,99.945,0],[12,99.643,99.945,0],[13,99.643,99.945,0],[14,99.643,99.945,0],[15,99.643,99.945,0],[16,99.643,99.945,0],[17,99.643,99.945,0],[18,99.643,99.945,0],[19,99.643,99.945,0],[20,99.643,99.945,0],[21,99.643,99.945,0],[22,99.643,99.945,0],[23,99.643,99.945,0],[24,99.643,99.945,0],[25,99.643,99.945,0],[26,99.643,99.945,0],[27,99.643,99.943,0],[28,99.647,99.943,0],[29,99.646,99.943,0],[30,99.646,99.943,0],[31,99.646,99.943,0],[32,99.646,99.943,0],[33,99.646,99.943,0],[34,99.646,99.943,0],[35,99.647,99.943,0],[36,99.647,99.942,0],[37,99.647,99.942,0],[38,99.647,99.942,0],[39,99.648,99.942,0],[40,99.648,99.942,0],[41,99.648,99.941,0],[42,99.649,99.941,0],[43,99.662,99.941,0],[44,99.662,99.941,0],[45,99.662,99.94,0],[46,99.662,99.94,0],[47,99.662,99.94,0],[48,99.662,99.94,0],[49,99.661,99.94,0],[50,99.663,99.94,1],[51,99.665,99.94,1],[52,99.666,99.939,1],[53,99.668,99.939,1],[54,99.67,99.939,1],[55,99.671,99.939,1],[56,99.672,99.939,1],[57,99.518,99.939,1,[99.518,99.553,99.674,99.939]],[58,99.518,99.939,1,[99.518,99.559,99.675,99.939]],[59,99.518,99.566,1],[60,99.517,99.572,1],[61,99.517,99.58,1],[62,99.517,99.586,1],[63,99.516,99.591,1],[64,99.516,99.597,1],[65,99.516,99.602,1],[66,99.516,99.608,1],[67,99.516,99.613,1],[68,99.515,99.617,1],[69,99.515,99.622,1],[70,99.515,99.627,1],[71,99.515,99.631,1],[72,99.514,99.636,1],[73,99.514,99.64,1],[74,99.514,99.644,1],[75,99.514,99.648,1],[76,99.514,99.652,1],[77,99.514,99.656,1],[78,99.513,99.659,1],[79,99.513,99.662,1],[80,99.513,99.666,1],[81,99.513,99.669,1],[82,99.513,99.673,1],[83,99.513,99.676,1],[84,99.512,99.679,1],[85,99.512,99.682,1],[86,99.512,99.685,1],[87,99.512,99.688,1],[88,99.512,99.691,1],[89,99.512,99.693,1],[90,99.512,99.696,1],[91,99.512,99.699,1],[92,99.511,99.701,1],[93,99.511,99.703,1],[94,99.511,99.706,1],[95,99.511,99.708,1],[96,99.511,99.711,1],[97,99.511,99.713,1],[98,99.511,99.715,1],[99,99.511,99.717,1],[100,99.511,99.72,1],[101,99.51,99.722,1],[102,99.51,99.724,1],[103,99.51,99.726,1],[104,99.51,99.728,1],[105,99.51,99.73,1],[106,99.51,99.732,1],[107,99.51,99.733,1],[108,99.51,99.735,1],[109,99.51,99.734,1],[110,99.51,99.731,1],[111,99.51,99.729,1],[112,99.509,99.727,1],[113,99.509,99.725,1],[114,99.509,99.723,1],[115,99.509,99.721,1],[116,99.509,99.719,1],[117,99.509,99.718,1],[118,99.509,99.716,1],[119,99.509,99.714,1],[120,99.509,99.712,1],[121,99.509,99.71,1],[122,99.509,99.709,1],[123,99.509,99.707,1],[124,99.509,99.705,1],[125,99.509,99.704,1],[126,99.508,99.702,0],[127,99.508,99.7,0],[128,99.508,99.699,0],[129,99.508,99.697,0],[130,99.508,99.696,0],[131,99.508,99.694,0],[132,99.509,99.693,0],[133,99.51,99.691,0],[134,99.511,99.69,0],[135,99.512,99.689,0],[136,99.512,99.687,0],[137,99.513,99.686,0],[138,99.514,99.684,0],[139,99.515,99.683,0],[140,99.516,99.682,0],[141,99.517,99.68,0],[142,99.518,99.679,0],[143,99.518,99.678,0],[144,99.519,99.677,0],[145,99.52,99.675,0],[146,99.521,99.674,0],[147,99.522,99.673,0],[148,99.523,99.672,0],[149,99.523,99.671,0],[150,99.524,99.67,0],[151,99.525,99.669,0],[152,99.526,99.667,0],[153,99.527,99.666,0],[154,99.528,99.665,0],[155,99.529,99.664,0],[156,99.529,99.663,0],[157,99.53,99.662,0],[158,99.531,99.661,0],[159,99.532,99.66,0],[160,99.532,99.659,0],[161,99.533,99.658,0],[162,99.534,99.657,0],[163,99.535,99.656,0],[164,99.536,99.655,0],[165,99.536,99.654,0],[166,99.537,99.653,0],[167,99.538,99.652,0],[168,99.542,99.651,0],[169,99.542,99.651,0],[170,99.543,99.65,0],[171,99.544,99.649,0],[172,99.545,99.648,0],[173,99.545,99.647,0],[174,99.546,99.646,0],[175,99.547,99.645,0],[176,99.548,99.644,0],[177,99.549,99.644,0],[178,99.55,99.643,0],[179,99.552,99.642,0],[180,99.553,99.641,0],[181,99.554,99.64,0],[182,99.555,99.64,0],[183,99.556,99.639,0]];
const NAME=[...PLANTS,"SMR"],VAR={"S-I":"--si","Cu-Cl":"--cu","Biomass":"--bio","SMR":"--smr"};
const $=id=>document.getElementById(id);
const css=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const f=(x,d)=>x.toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d});
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
// Workers: worker 1 runs the chosen split, then part 1 of the other options; worker 2 runs the higher-purity search;
// a pool of two more (made on first need) shares part 2 of the other options, the held-load options.
// If a worker cannot be created or fails to load, its jobs run on the page instead (solver.js is also loaded there).
const runSteps=g=>{let s;while(!(s=g.next()).done);return s.value;};
function runLocal(m){let r=null,error=null;const pri=m.pri!==false;
 try{r=m.kind==="alt"?{picks:alternatives(m.D,m.T,m.opt,pri),cands:[],tasks:[]}:m.kind==="force"?runSteps(altForcedSteps(m.D,m.T,m.opt,pri,m.tasks))
  :m.kind==="hi"?higherPurity(m.D,m.T,m.opt,m.hi,pri):optimize(m.D,m.T,24,pri);}catch(err){error=String(err&&err.message||err);}
 return{...m,r,error};}
let worker=null,w2=null;try{worker=new Worker("../js/solver.js");}catch(e){}try{w2=new Worker("../js/solver.js");}catch(e){}
let busy=false,pending=null,reqId=0,cur=null,alts=null,sug=undefined,shown=[0,0,0,0],last1=null;
// The suggestion search starts with the main job (same id), so its result can arrive before or after the chosen split: kept in hiRes.
let busy2=false,pend2=null,last2=null,hiRes=null;
function post2(m){last2=m;if(w2)w2.postMessage(m);else setTimeout(()=>done2({data:runLocal(m)}),0);}
// worker 2 drops a running search when a newer one arrives, so post at once; the page fallback runs one at a time
function send2(m){if(!w2&&busy2){pend2=m;return;}busy2=true;post2(m);}
function done2(e){const d=e.data;if(!hiRes||d.id>=hiRes.id)hiRes={id:d.id,v:d.error?{error:d.error}:(d.r||null)};if(cur&&d.id===cur.id){sug=hiRes.v;renderSug();}
 if(pend2){const m=pend2;pend2=null;post2(m);}else if(!last2||d.id===last2.id)busy2=false;}
if(w2){w2.onmessage=done2;w2.onerror=e=>{e.preventDefault();w2.terminate();w2=null;if(busy2&&last2)post2(last2);};}
function post(m){last1=m;if(worker)worker.postMessage(m);else setTimeout(()=>done({data:runLocal(m)}),0);}
// part 2 of the other options: the held-load tasks are split over the pool; fjob collects the replies for the current split
let pool=null,fjob=null;
function getPool(){if(pool)return pool;pool=[];if(!worker)return pool;
 for(let i=0;i<2;i++){try{const w=new Worker("../js/solver.js");w.onmessage=e=>e.data.kind==="cmp"?cmpDone(e.data):forceDone(e.data);w.onerror=e=>{e.preventDefault();dropPool();};pool.push(w);}catch(e){}}
 return pool;}
function dropPool(){for(const w of pool||[])w.terminate();pool=[]; // a pool worker failed: redo the held-load work on worker 1
 if(fjob){fjob.got=[];fjob.left=1;post({...fjob.base,kind:"force",tasks:fjob.tasks});}
 if(lastCmp&&(!cmpRes||cmpRes.id!==lastCmp.id))postCmp(lastCmp);}
// SMR priority trade-off: the same demand and purity solved in the other mode, on an idle pool worker (it is quick and
// finishes before any held-load work for this position reaches that worker)
let cmpRes=null,lastCmp=null;
function postCmp(m){lastCmp=m;const w=pool&&(pool[1]||pool[0]);if(w)w.postMessage(m);else if(worker)worker.postMessage(m);else setTimeout(()=>cmpDone(runLocal(m)),0);}
function cmpDone(d){if(!cmpRes||d.id>=cmpRes.id)cmpRes={id:d.id,r:d.r,error:d.error};if(cur&&cur.id===d.id)renderTrade();}
function startForced(d,cands,tasks){const ws=getPool(),base={D:d.D,T:d.T,pri:d.pri,id:d.id,opt:cur.r};
 const parts=ws.length?ws.map((_,i)=>tasks.filter((_,j)=>j%ws.length===i)).filter(p=>p.length):[tasks];
 fjob={id:d.id,base,cands,tasks,got:[],left:parts.length};
 if(ws.length)parts.forEach((p,i)=>ws[i].postMessage({...base,kind:"force",tasks:p}));else post({...base,kind:"force",tasks});}
function forceDone(d){if(!fjob||d.id!==fjob.id||!cur||cur.id!==d.id)return;
 if(d.error){fjob=null;alts={error:d.error};renderOpts();return;}
 fjob.got.push(...(d.r||[]));if(--fjob.left)return;
 const at=c=>fjob.tasks.findIndex(t=>t[0]===c.force[0]&&t[1]===c.force[1]); // back in task order, as a single worker would give them
 alts=chooseAlts([...fjob.cands,...fjob.got.sort((x,y)=>at(x)-at(y))],cur.r);fjob=null;renderOpts();}
function send(D,T,pri){fjob=null;if(pool)for(const w of pool)w.postMessage({kind:"stop"}); // held-load work for an older position is dropped
 const m={D,T,pri,id:++reqId,kind:"opt"},fr=feasRange(D);send2({D,T,pri,id:m.id,kind:"hi",hi:fr&&fr[2]});postCmp({D,T,pri:!pri,id:m.id,kind:"cmp"});if(busy){pending=m;return;}busy=true;$("status").textContent="Updating…";post(m);}
// busy: a chosen-split job is in flight (only the newest waiting one is kept). The other-options job that follows it
// does not block: worker 1 drops it as soon as a newer chosen-split job arrives.
function done(e){const d=e.data;
 if(d.kind==="force")return forceDone(d);
 if(d.kind==="cmp")return cmpDone(d);
 if(d.kind!=="opt"){if(!cur||d.id!==cur.id)return;if(d.error){alts={error:d.error};renderOpts();return;}
  const{picks,cands,tasks}=d.r||{picks:[],cands:[],tasks:[]}; // part 1 done: show it; empty slots wait for part 2
  if(tasks.length)startForced(d,cands,tasks);
  if(tasks.length&&!picks.length)return; // nothing to show yet: the last cards stay, dimmed, until part 2 is done
  alts=tasks.length?Object.assign(picks.slice(),{more:true}):picks;renderOpts();return;}
 busy=false;cur=d;alts=null;sug=hiRes&&hiRes.id===d.id?hiRes.v:undefined;render();renderOpts();renderSug();renderTrade();
 if(pending){const m=pending;pending=null;busy=true;post(m);return;}
 $("status").textContent="";if(d.r)post({D:d.D,T:d.T,pri:d.pri,id:d.id,kind:"alt",opt:d.r});}
getPool(); // made now, so the first held-load job does not wait for two workers to start
if(worker){worker.onmessage=done;worker.onerror=e=>{e.preventDefault();worker.terminate();worker=null;if(last1)post(last1);};}
function feasRange(D){let best=null;for(const r of FEAS)if(Math.abs(r[0]-D)<=0.5&&(!best||Math.abs(r[0]-D)<Math.abs(best[0]-D)))best=r;return best;}
const dR=$("dR"),dN=$("dN"),pR=$("pR"),pN=$("pN");
for(const el of[dR,dN]){el.min=FEAS[0][0];el.max=FEAS[FEAS.length-1][0];}for(const el of[pR,pN]){el.min=SMR_PUR;el.max=PUR_MAX;}
const priEl=$("pri");
function inputs(){return{D:+dR.value,T:+pR.value,pri:priEl.checked};}
// SMR priority switch: on = use the SMR as little as possible (saves natural gas), then the lowest cost; off = lowest cost only
function showPri(){$("priState").textContent=priEl.checked?"ON":"OFF";
 $("priHint").textContent=priEl.checked?"Uses the SMR as little as possible (saves natural gas), then the lowest cost.":"Lowest cost only: the SMR may run more when that is cheaper.";}
priEl.addEventListener("change",()=>{showPri();update();});showPri();
function update(){const{D,T,pri}=inputs();const fr=feasRange(D);
 $("range").innerHTML=fr&&fr[1]!=null?`Possible at ${f(D,1)} MMSCFD: ${fr[4]?fr[4].reduce((a,v,i)=>i%2?a:[...a,`${f(v,3)}–${f(fr[4][i+1],3)} %`],[]).join(" and "):`${f(fr[1],3)}–${f(fr[2],3)} %`}`+(fr[3]?" (or exactly 99.50 % with SMR alone)":""):`<span class="warn">No purity is possible at ${f(D,1)} MMSCFD</span>`;
 send(D,T,pri);}
function link(r,n){const sync=(a,b)=>{b.value=a.value;update();};r.addEventListener("input",()=>sync(r,n));
 n.addEventListener("change",()=>{ // clamp and snap to the slider step, so the box shows exactly what is solved
  const lo=+n.min,hi=+n.max,st=+n.step||1,dp=(String(st).split(".")[1]||"").length;
  let v=Math.min(hi,Math.max(lo,+n.value||lo));v=+Math.min(hi,lo+Math.round((v-lo)/st)*st).toFixed(dp);
  n.value=v;r.value=v;update();});}
link(dR,dN);link(pR,pN);
const PRE=[[70,99.55,"Base: 70 MMSCFD, 99.55 %"],[70,99.6,"70 MMSCFD, 99.6 %"],[104,99.6,"104 MMSCFD, 99.6 %"],[150,99.55,"150 MMSCFD, 99.55 %"]];
$("presets").innerHTML=PRE.map((p,i)=>`<button type="button" data-i="${i}">${p[2]}</button>`).join("");
$("presets").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const p=PRE[+b.dataset.i];dR.value=dN.value=p[0];pR.value=pN.value=p[1];update();});
$("legend").innerHTML=NAME.map(n=>`<span><i style="background:var(${VAR[n]})"></i>${n}</span>`).join("");
// ---------- results ----------
function rows(){if(!cur||!cur.r)return null;const{D}=cur,s=cur.r.split;
 return NAME.map(n=>{const v=s[n];if(!v)return{n,on:false};const F=v.F,p=v.p;
  const load=n==="SMR"?F/SMR_CAP*100:F*p/100/(U[n].cap(p)*K)*100;/* SMR on total gas, plants on H2 */return{n,on:true,F,p,share:F/D*100,load,c:v.c};});}
// the table box keeps its tallest height so far (as the sections below do), so a shorter table moves nothing below it
function hold(b){b.style.minHeight="";b._max=Math.max(b._max||0,b.offsetHeight);b.style.minHeight=b._max+"px";}
function render(){draw1();queueMicrotask(()=>hold($("tblBox")));} // after the phone layout's cell labels are added
function draw1(){const R=rows(),{D,T}=cur;
 // no answer: the KPIs and the table keep their rows, with dashes, so nothing below moves; the reason goes in the total row
 if(!R){
  $("kpis").innerHTML=[["–","$/kg H₂, blended cost"],["–","MMSCFD from S-I, Cu-Cl, Biomass"],["–",`MMSCFD from SMR (min ${f(SMR_MIN,0)} when on)`]]
   .map(k=>`<div class="kpi"><b>${k[0]}</b><span>${k[1]}</span></div>`).join("");
  $("tbl").tBodies[0].innerHTML=NAME.map(n=>`<tr class="off"><td><span class="sw" style="background:var(${VAR[n]})"></span>${n}</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td></tr>`).join("");
  $("tbl").tFoot.innerHTML=`<tr><td colspan="6" class="warn">${cur.error?`The optimizer stopped with an error: ${esc(cur.error)}`:"No split meets this demand at this purity. Pick a purity inside the possible range shown under the slider."}</td></tr>`;
  animate([0,0,0,0],true);return;}
 const smr=R[3].on?R[3].F:0,three=D-smr;
 $("kpis").innerHTML=[[`${f(cur.r.cost,3)}`,"$/kg H₂, blended cost"],[`${f(three,2)}`,`MMSCFD from S-I, Cu-Cl, Biomass (${f(three/D*100,1)} %)`],[`${f(smr,2)}`,`MMSCFD from SMR (min ${f(SMR_MIN,0)} when on)`]]
  .map(k=>`<div class="kpi"><b>${k[0]}</b><span>${k[1]}</span></div>`).join("");
 $("tbl").tBodies[0].innerHTML=R.map(r=>r.on?`<tr><td><span class="sw" style="background:var(${VAR[r.n]})"></span>${r.n}</td><td>${f(r.F,2)}</td><td>${f(r.p,3)}</td><td>${f(r.share,1)}</td><td>${f(r.load,1)}</td><td>${f(r.c,3)}</td></tr>`
  :`<tr class="off"><td><span class="sw" style="background:var(${VAR[r.n]})"></span>${r.n}</td><td>off</td><td></td><td>0.0</td><td></td><td></td></tr>`).join("");
 $("tbl").tFoot.innerHTML=`<tr><td>Total</td><td>${f(D,2)}</td><td>${f(T,3)}</td><td>100.0</td><td></td><td>${f(cur.r.cost,3)}</td></tr>`;
 animate(R.map(r=>r.on?r.F:0));}
// ---------- donut ----------
const svg=$("pie"),tip=$("tip");let anim=null;
function animate(target,empty){const from=shown.slice(),t0=performance.now(),dur=matchMedia("(prefers-reduced-motion: reduce)").matches?0:260;cancelAnimationFrame(anim);
 const step=t=>{const k=dur?Math.min(1,(t-t0)/dur):1,e=1-(1-k)**3;shown=from.map((v,i)=>v+(target[i]-v)*e);draw(empty);if(k<1)anim=requestAnimationFrame(step);};anim=requestAnimationFrame(step);}
function draw(empty){const W=svg.clientWidth||600,H=svg.clientHeight||480;svg.setAttribute("viewBox",`0 0 ${W} ${H}`);
 // wide: callout labels need ~150 px each side; narrow: bigger ring, shares written inside it (names in the legend)
 const wide=W>=460,cx=W/2,cy=H/2,R=Math.max(20,wide?Math.min(H/2-26,W/2-150,230):Math.min(H/2-10,W/2-10,230)),r0=R*0.6,tot=shown.reduce((a,b)=>a+b,0);let out="";
 if(empty||tot<1e-9){out=`<circle cx="${cx}" cy="${cy}" r="${(R+r0)/2}" fill="none" stroke="${css("--line")}" stroke-width="${R-r0}"/><text x="${cx}" y="${cy+6}" text-anchor="middle" font-size="16" class="sub">No answer</text>`;svg.innerHTML=out;return;}
 let a=-Math.PI/2;const labs=[];
 shown.forEach((v,i)=>{if(v<=1e-6)return;const da=v/tot*Math.PI*2,a1=a+da,large=da>Math.PI?1:0;
  const P=(rr,t)=>[cx+rr*Math.cos(t),cy+rr*Math.sin(t)];const[x0,y0]=P(R,a),[x1,y1]=P(R,a1-(da>=Math.PI*2-1e-6?1e-4:0)),[x2,y2]=P(r0,a1-(da>=Math.PI*2-1e-6?1e-4:0)),[x3,y3]=P(r0,a);
  out+=`<path class="seg" data-i="${i}" fill="var(${VAR[NAME[i]]})" d="M${x0},${y0}A${R},${R} 0 ${large} 1 ${x1},${y1}L${x2},${y2}A${r0},${r0} 0 ${large} 0 ${x3},${y3}Z"/>`;
  const m=a+da/2;labs.push({i,m,v,share:v/tot*100,side:Math.cos(m)>=0?1:-1,y:cy+(R+18)*Math.sin(m)});a=a1;});
 if(wide){for(const side of[1,-1]){const L=labs.filter(l=>l.side===side).sort((p,q)=>p.y-q.y);for(let k=1;k<L.length;k++)if(L[k].y-L[k-1].y<40)L[k].y=L[k-1].y+40;
  const over=L.length?L[L.length-1].y-(H-18):0;if(over>0)L.forEach(l=>l.y-=over);}
 labs.forEach(l=>{const ex=cx+(R+4)*Math.cos(l.m),ey=cy+(R+4)*Math.sin(l.m),kx=cx+(R+16)*Math.cos(l.m),tx=cx+l.side*(R+30);
  out+=`<polyline points="${ex},${ey} ${kx},${l.y} ${tx-l.side*4},${l.y}" fill="none" stroke="${css("--mut")}" stroke-width="1"/>`;
  out+=`<text x="${tx}" y="${l.y-3}" text-anchor="${l.side>0?"start":"end"}" font-size="15" font-weight="600">${NAME[l.i]} · ${f(l.share,1)} %</text><text x="${tx}" y="${l.y+15}" text-anchor="${l.side>0?"start":"end"}" font-size="13" class="sub">${f(l.v,2)} MMSCFD</text>`;});}
 else labs.forEach(l=>{if(l.share<6)return;const rr=(R+r0)/2;
  out+=`<text x="${cx+rr*Math.cos(l.m)}" y="${cy+rr*Math.sin(l.m)}" text-anchor="middle" dominant-baseline="central" font-size="12" font-weight="600" style="fill:#111">${f(l.share,1)} %</text>`;});
 const D=cur?cur.D:0;out+=`<text x="${cx}" y="${cy-4}" text-anchor="middle" font-size="30" font-weight="700" style="font-family:'Sofia Sans Condensed',sans-serif">${f(D,1)}</text><text x="${cx}" y="${cy+18}" text-anchor="middle" font-size="13" class="sub">MMSCFD total</text>`;
 svg.innerHTML=out;}
svg.addEventListener("pointermove",e=>{const p=e.target.closest("path.seg");if(!p||!cur||!cur.r){tip.style.opacity=0;return;}const R=rows()[+p.dataset.i],b=svg.parentElement.getBoundingClientRect();
 tip.textContent=`${R.n}: ${f(R.F,2)} MMSCFD, ${f(R.share,1)} %, ${f(R.p,3)} % H₂, ${f(R.load,0)} % load`;tip.style.left=Math.min(e.clientX-b.left+12,b.width-tip.offsetWidth-4)+"px";tip.style.top=(e.clientY-b.top+12)+"px";tip.style.opacity=1;});
svg.addEventListener("pointerleave",()=>tip.style.opacity=0);
const ro=new ResizeObserver(()=>draw(!cur||!cur.r));ro.observe(svg);
function mini(vals,cost){const W=200,c=W/2,R=92,r0=58,tot=vals.reduce((a,b)=>a+b,0);let a=-Math.PI/2,o="";
 vals.forEach((v,i)=>{if(v<=1e-6)return;const da=v/tot*Math.PI*2,full=da>=Math.PI*2-1e-6,a1=a+da-(full?1e-4:0),L=da>Math.PI?1:0,P=(rr,t)=>`${c+rr*Math.cos(t)},${c+rr*Math.sin(t)}`;
  o+=`<path fill="var(${VAR[NAME[i]]})" d="M${P(R,a)}A${R},${R} 0 ${L} 1 ${P(R,a1)}L${P(r0,a1)}A${r0},${r0} 0 ${L} 0 ${P(r0,a)}Z"><title>${NAME[i]}: ${f(v,2)} MMSCFD, ${f(v/tot*100,1)} %</title></path>`;a+=da;});
 return `<svg viewBox="0 0 ${W} ${W}" role="img" aria-label="Option split">${o}<text x="${c}" y="${c-2}" text-anchor="middle" font-size="22" font-weight="700" style="font-family:'Sofia Sans Condensed',sans-serif">${f(cost,3)}</text><text x="${c}" y="${c+16}" text-anchor="middle" font-size="11" style="fill:var(--mut)">$/kg H₂</text></svg>`;}
function describe(o){const on=NAME.filter(n=>o.split[n]);
 if(o.force){const[n,s]=o.force;return `${n} held at its ${s==="hi"?"maximum":"minimum"} load (${on.join(", ")} running)`;}
 const off=NAME.filter(n=>!o.split[n]);return `Runs ${on.join(" + ")}`+(off.length?`; ${off.join(", ")} off`:"");}
// While new results are computed, the last ones stay on screen, dimmed (wait). When they arrive they fade in (show).
// Each section keeps its tallest height so far (reset when its width changes), and its messages are panels that fill
// that height, so nothing below moves when the content changes; it only eases when a section grows.
const calm=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
function wait(box,html){if(box._html){box.classList.add("stale");box.setAttribute("aria-busy","true");}else if(box.innerHTML!==html)box.innerHTML=html;}
function show(box,html){box.classList.remove("stale");box.removeAttribute("aria-busy");if(box._html===html)return;box._html=html;
 const h0=box.offsetHeight;clearTimeout(box._t);box.style.transition="none";box.style.height="";box.style.overflow="";box.style.minHeight="";box.innerHTML=html;
 const h1=Math.max(box.offsetHeight,box._max||0);box._max=h1;
 const fin=()=>{box.style.height=box.style.overflow=box.style.transition="";box.style.minHeight=h1+"px";}; // min-height only after the ease, or it would cut it short
 if(calm())return fin();box.classList.remove("in");void box.offsetWidth;box.classList.add("in");
 if(Math.abs(h1-h0)<2)return fin();
 box.style.overflow="hidden";box.style.height=h0+"px";void box.offsetHeight;box.style.transition="height .28s ease";box.style.height=h1+"px";
 box._t=setTimeout(fin,300);}
const keep=new ResizeObserver(es=>{for(const e of es){const b=e.target,w=Math.round(e.contentRect.width);if(b._w&&b._w!==w){b._max=0;b.style.minHeight="";}b._w=w;}});
keep.observe($("sug"));keep.observe($("opts"));keep.observe($("tblBox"));keep.observe($("trade"));
// ON vs OFF at the current demand and purity: cost and SMR flow of each, and what priority costs and saves
function renderTrade(){const box=$("trade");if(!cur)return;const priOn=cur.pri!==false;
 const panel=(on,off,msg)=>{const row=(lab,r,now)=>`<li${now?' class="now"':""}><span>${lab}${now?" · now":""}</span><span>${r?`${f(r.cost,3)} $/kg · SMR ${f(r.split.SMR?r.split.SMR.F:0,2)} MMSCFD`:"–"}</span></li>`;
  return `<div class="trade"><h3>SMR priority: ON vs OFF</h3><ul>${row("ON: least SMR",on,priOn)}${row("OFF: lowest cost",off,!priOn)}</ul><p>${msg}</p></div>`;};
 if(!cur.r)return show(box,panel(null,null,"No split at this demand and purity."));
 if(!cmpRes||cmpRes.id!==cur.id)return wait(box,panel(priOn?cur.r:null,priOn?null:cur.r,"Comparing the two modes…"));
 if(cmpRes.error)return show(box,panel(null,null,`<span class="warn">Could not compare: ${esc(cmpRes.error)}</span>`));
 const on=priOn?cur.r:cmpRes.r,off=priOn?cmpRes.r:cur.r;if(!on||!off)return show(box,panel(on,off,"Only one mode finds a split here."));
 const smr=r=>r.split.SMR?r.split.SMR.F:0,dc=on.cost-off.cost,ds=smr(off)-smr(on);
 show(box,panel(on,off,Math.abs(dc)<5e-4&&Math.abs(ds)<0.005?"Same split either way: priority costs nothing here."
  :`Priority costs <b>${dc>=0?"+":"−"}${f(Math.abs(dc),3)} $/kg</b> (${f(Math.abs(dc)/off.cost*100,1)} %) and runs the SMR <b>${f(Math.abs(ds),2)} MMSCFD ${ds>=0?"less":"more"}</b>.`));}
const note=(t,c="")=>`<div class="sug none"><p class="hint ${c}">${t}</p></div>`; // a suggestion-sized panel with a message
function renderSug(){const box=$("sug");
 if(!cur||!cur.r)return show(box,note("No answer at the target, so no suggestion."));
 if(sug===undefined)return wait(box,note(`Checking higher purities at ${f(cur.D,1)} MMSCFD…`));
 if(sug&&sug.error)return show(box,note(`Could not check higher purities: ${esc(sug.error)}`,"warn"));
 if(!sug)return show(box,note(`No higher purity costs less at ${f(cur.D,1)} MMSCFD. The target ${f(cur.T,2)} % is already the cheapest from here up.`));
 const D=cur.D,o=sug.r,vals=NAME.map(n=>o.split[n]?o.split[n].F:0),dc=cur.r.cost-o.cost;
 show(box,`<div class="sug">${mini(vals,o.cost)}<div><p><b>${f(sug.T,2)} %</b> purity costs <b>${f(o.cost,dc<0.001?4:3)} $/kg</b>, which is <span class="save">${f(dc,dc<0.001?4:3)} $/kg less (−${f(dc/cur.r.cost*100,dc/cur.r.cost<0.001?2:1)} %)</span> than the target ${f(cur.T,2)} %.</p>
  <ul>${NAME.map(n=>`<li><span><span class="sw" style="background:var(${VAR[n]})"></span>${n}</span><span>${o.split[n]?`${f(o.split[n].F,2)} MMSCFD · ${f(o.split[n].F/D*100,1)} % · ${f(o.split[n].p,3)} % H₂`:"off"}</span></li>`).join("")}</ul>
  <button type="button" id="useSug">Use ${f(sug.T,2)} %</button></div></div>`);
 $("useSug").onclick=()=>{pR.value=pN.value=sug.T;update();};}
function renderOpts(){const box=$("opts");
 if(!cur||!cur.r)return show(box,`<div class="opt none">No split can meet this demand and purity.</div>`);
 if(alts===null)return wait(box,[0,1,2].map(()=>`<div class="opt none">Finding other splits…</div>`).join(""));
 if(alts.error)return show(box,`<div class="opt none warn">Could not find other splits: ${esc(alts.error)}</div>`);
 const D=cur.D,base=cur.r.cost;
 show(box,[0,1,2].map(i=>{const o=alts[i];if(!o)return alts.more?`<div class="opt none">Finding more splits…</div>`:`<div class="opt none">${i===0?"No other split that costs more was found.":"No more splits that cost more were found."}</div>`;
  const vals=NAME.map(n=>o.split[n]?o.split[n].F:0);
  return `<div class="opt"><h3>Option ${i+1}</h3><p class="d">${describe(o)}</p>${mini(vals,o.cost)}
   <ul>${NAME.filter(n=>o.split[n]).map(n=>`<li><span><span class="sw" style="background:var(${VAR[n]})"></span>${n}</span><span>${f(o.split[n].F,2)} MMSCFD · ${f(o.split[n].F/D*100,1)} %</span></li>`).join("")}
   <li><span>Cost vs minimum</span><span class="more">+${f(o.cost-base,3)} $/kg (+${f((o.cost/base-1)*100,1)} %)</span></li></ul></div>`;}).join(""));}
$("copy").addEventListener("click",async()=>{const R=rows();if(!R)return;const t=["Unit\tFlow (MMSCFD)\tPurity (mol %)\tShare (%)\tLoad (%)\tCost ($/kg H2)",...R.map(r=>r.on?[r.n,f(r.F,2),f(r.p,3),f(r.share,1),f(r.load,1),f(r.c,3)].join("\t"):`${r.n}\toff`),`Total\t${f(cur.D,2)}\t${f(cur.T,3)}\t100.0\t\t${f(cur.r.cost,3)}`].join("\n");
 try{await navigator.clipboard.writeText(t);$("copy").textContent="Copied";}catch(e){$("copy").textContent="Copy failed";}setTimeout(()=>$("copy").textContent="Copy table",1500);});
update();
}
