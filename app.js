new MutationObserver(()=>{for(const c of document.querySelectorAll(".stack td:not([data-l])")){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest("table").rows[0].cells[i]?.textContent||""}}).observe(document,{childList:true,subtree:true});
{
const FEAS=[[7,99.75,99.934,0],[8,99.75,99.934,0],[9,99.75,99.934,0],[10,99.75,99.934,0],[11,99.643,99.945,0],[12,99.643,99.945,0],[13,99.643,99.945,0],[14,99.643,99.945,0],[15,99.643,99.945,0],[16,99.643,99.945,0],[17,99.643,99.945,0],[18,99.643,99.945,0],[19,99.643,99.945,0],[20,99.643,99.945,0],[21,99.643,99.945,0],[22,99.643,99.945,0],[23,99.643,99.945,0],[24,99.643,99.945,0],[25,99.643,99.945,0],[26,99.643,99.945,0],[27,99.643,99.943,0],[28,99.647,99.943,0],[29,99.646,99.943,0],[30,99.646,99.943,0],[31,99.646,99.943,0],[32,99.646,99.943,0],[33,99.646,99.943,0],[34,99.646,99.943,0],[35,99.647,99.943,0],[36,99.647,99.942,0],[37,99.647,99.942,0],[38,99.647,99.942,0],[39,99.648,99.942,0],[40,99.648,99.942,0],[41,99.648,99.941,0],[42,99.649,99.941,0],[43,99.662,99.941,0],[44,99.662,99.941,0],[45,99.662,99.94,0],[46,99.662,99.94,0],[47,99.662,99.94,0],[48,99.662,99.94,0],[49,99.661,99.94,0],[50,99.663,99.94,1],[51,99.665,99.94,1],[52,99.666,99.939,1],[53,99.668,99.939,1],[54,99.67,99.939,1],[55,99.671,99.939,1],[56,99.672,99.939,1],[57,99.518,99.939,1,[99.518,99.553,99.674,99.939]],[58,99.518,99.939,1,[99.518,99.559,99.675,99.939]],[59,99.518,99.566,1],[60,99.517,99.572,1],[61,99.517,99.58,1],[62,99.517,99.586,1],[63,99.516,99.591,1],[64,99.516,99.597,1],[65,99.516,99.602,1],[66,99.516,99.608,1],[67,99.516,99.613,1],[68,99.515,99.617,1],[69,99.515,99.622,1],[70,99.515,99.627,1],[71,99.515,99.631,1],[72,99.514,99.636,1],[73,99.514,99.64,1],[74,99.514,99.644,1],[75,99.514,99.648,1],[76,99.514,99.652,1],[77,99.514,99.656,1],[78,99.513,99.659,1],[79,99.513,99.662,1],[80,99.513,99.666,1],[81,99.513,99.669,1],[82,99.513,99.673,1],[83,99.513,99.676,1],[84,99.512,99.679,1],[85,99.512,99.682,1],[86,99.512,99.685,1],[87,99.512,99.688,1],[88,99.512,99.691,1],[89,99.512,99.693,1],[90,99.512,99.696,1],[91,99.512,99.699,1],[92,99.511,99.701,1],[93,99.511,99.703,1],[94,99.511,99.706,1],[95,99.511,99.708,1],[96,99.511,99.711,1],[97,99.511,99.713,1],[98,99.511,99.715,1],[99,99.511,99.717,1],[100,99.511,99.72,1],[101,99.51,99.722,1],[102,99.51,99.724,1],[103,99.51,99.726,1],[104,99.51,99.728,1],[105,99.51,99.73,1],[106,99.51,99.732,1],[107,99.51,99.733,1],[108,99.51,99.735,1],[109,99.51,99.734,1],[110,99.51,99.731,1],[111,99.51,99.729,1],[112,99.509,99.727,1],[113,99.509,99.725,1],[114,99.509,99.723,1],[115,99.509,99.721,1],[116,99.509,99.719,1],[117,99.509,99.718,1],[118,99.509,99.716,1],[119,99.509,99.714,1],[120,99.509,99.712,1],[121,99.509,99.71,1],[122,99.509,99.709,1],[123,99.509,99.707,1],[124,99.509,99.705,1],[125,99.509,99.704,1],[126,99.508,99.702,0],[127,99.508,99.7,0],[128,99.508,99.699,0],[129,99.508,99.697,0],[130,99.508,99.696,0],[131,99.508,99.694,0],[132,99.509,99.693,0],[133,99.51,99.691,0],[134,99.511,99.69,0],[135,99.512,99.689,0],[136,99.512,99.687,0],[137,99.513,99.686,0],[138,99.514,99.684,0],[139,99.515,99.683,0],[140,99.516,99.682,0],[141,99.517,99.68,0],[142,99.518,99.679,0],[143,99.518,99.678,0],[144,99.519,99.677,0],[145,99.52,99.675,0],[146,99.521,99.674,0],[147,99.522,99.673,0],[148,99.523,99.672,0],[149,99.523,99.671,0],[150,99.524,99.67,0],[151,99.525,99.669,0],[152,99.526,99.667,0],[153,99.527,99.666,0],[154,99.528,99.665,0],[155,99.529,99.664,0],[156,99.529,99.663,0],[157,99.53,99.662,0],[158,99.531,99.661,0],[159,99.532,99.66,0],[160,99.532,99.659,0],[161,99.533,99.658,0],[162,99.534,99.657,0],[163,99.535,99.656,0],[164,99.536,99.655,0],[165,99.536,99.654,0],[166,99.537,99.653,0],[167,99.538,99.652,0],[168,99.542,99.651,0],[169,99.542,99.651,0],[170,99.543,99.65,0],[171,99.544,99.649,0],[172,99.545,99.648,0],[173,99.545,99.647,0],[174,99.546,99.646,0],[175,99.547,99.645,0],[176,99.548,99.644,0],[177,99.549,99.644,0],[178,99.55,99.643,0],[179,99.552,99.642,0],[180,99.553,99.641,0],[181,99.554,99.64,0],[182,99.555,99.64,0],[183,99.556,99.639,0]];
const NAME=["S-I","Cu-Cl","Biomass","SMR"],VAR={"S-I":"--si","Cu-Cl":"--cu","Biomass":"--bio","SMR":"--smr"};
const ip=(p,X,Y)=>{if(p<=X[0])return Y[0];for(let i=1;i<X.length;i++)if(p<=X[i])return Y[i-1]+(Y[i]-Y[i-1])*(p-X[i-1])/(X[i]-X[i-1]);return Y[Y.length-1];};
const CAPH={"S-I":()=>1342.57,"Cu-Cl":p=>ip(p,[99.7499,99.9348],[760.8,760.79]),"Biomass":p=>ip(p,[99.6583,99.7113,99.8122,99.8523,99.9024,99.9321],[789.53,789.53,790.5,790.5,790.5,789.53])};
const $=id=>document.getElementById(id);
const css=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const f=(x,d)=>x.toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d});
let worker=null,local=null;
try{worker=new Worker("solver.js");}catch(e){local={optimize,alternatives,higherPurity};}
let busy=false,pending=null,reqId=0,cur=null,alts=null,sug=undefined,shown=[0,0,0,0];
let w2=null;try{w2=new Worker("solver.js");}catch(e){}
let busy2=false,pend2=null;
function post2(m){if(w2)w2.postMessage(m);else{const r=(local||{}).higherPurity?local.higherPurity(m.D,m.T,m.opt,m.hi):null;setTimeout(()=>done2({data:{...m,r}}),0);}}
function send2(m){if(busy2){pend2=m;return;}busy2=true;post2(m);}
function done2(e){const d=e.data;if(cur&&d.id===cur.id){sug=d.r||null;renderSug();}if(pend2){const m=pend2;pend2=null;post2(m);}else busy2=false;}
if(w2)w2.onmessage=done2;
function post(m){if(local){const r=m.kind==="alt"?local.alternatives(m.D,m.T,m.opt):local.optimize(m.D,m.T);setTimeout(()=>done({data:{...m,r}}),0);}else worker.postMessage(m);}
function send(D,T){const m={D,T,id:++reqId,kind:"opt"};if(busy){pending=m;return;}busy=true;$("status").textContent="Updatingâ€¦";post(m);}
function done(e){const d=e.data;
 if(d.kind==="opt"){cur=d;alts=null;sug=undefined;render();renderOpts();renderSug();if(d.r){const fr=feasRange(d.D);send2({D:d.D,T:d.T,id:d.id,kind:"hi",opt:d.r,hi:fr&&fr[2]});}}
 else if(cur&&d.id===cur.id){alts=d.r||[];renderOpts();}
 if(pending){const m=pending;pending=null;post(m);return;}
 if(d.kind==="opt"&&d.r){post({D:d.D,T:d.T,id:d.id,kind:"alt",opt:d.r});return;}
 busy=false;$("status").textContent="";}
if(worker)worker.onmessage=done;
function feasRange(D){let best=null;for(const r of FEAS)if(Math.abs(r[0]-D)<=0.5&&(!best||Math.abs(r[0]-D)<Math.abs(best[0]-D)))best=r;return best;}
const dR=$("dR"),dN=$("dN"),pR=$("pR"),pN=$("pN");
function inputs(){return{D:+dR.value,T:+pR.value};}
function update(){const{D,T}=inputs();const fr=feasRange(D);
 $("range").innerHTML=fr&&fr[1]!=null?`Possible at ${f(D,1)} MMSCFD: ${fr[4]?fr[4].reduce((a,v,i)=>i%2?a:[...a,`${f(v,3)}â€“${f(fr[4][i+1],3)} %`],[]).join(" and "):`${f(fr[1],3)}â€“${f(fr[2],3)} %`}`+(fr[3]?" (or exactly 99.50 % with SMR alone)":""):`<span class="warn">No purity is possible at ${f(D,1)} MMSCFD</span>`;
 send(D,T);}
function link(r,n){const sync=(a,b)=>{b.value=a.value;update();};r.addEventListener("input",()=>sync(r,n));
 n.addEventListener("change",()=>{let v=Math.min(+n.max,Math.max(+n.min,+n.value||+n.min));n.value=v;r.value=v;update();});}
link(dR,dN);link(pR,pN);
const PRE=[[70,99.55,"Base: 70 MMSCFD, 99.55 %"],[70,99.6,"70 MMSCFD, 99.6 %"],[104,99.6,"104 MMSCFD, 99.6 %"],[150,99.55,"150 MMSCFD, 99.55 %"]];
$("presets").innerHTML=PRE.map((p,i)=>`<button type="button" data-i="${i}">${p[2]}</button>`).join("");
$("presets").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const p=PRE[+b.dataset.i];dR.value=dN.value=p[0];pR.value=pN.value=p[1];update();});
$("legend").innerHTML=NAME.map(n=>`<span><i style="background:var(${VAR[n]})"></i>${n}</span>`).join("");
// ---------- results ----------
function rows(){if(!cur||!cur.r)return null;const{D}=cur,s=cur.r.split;
 return NAME.map(n=>{const v=s[n];if(!v)return{n,on:false};const F=v.F,p=v.p;
  const load=n==="SMR"?F/125*100:F*p/100/(CAPH[n](p)*0.020079)*100;return{n,on:true,F,p,share:F/D*100,load,c:v.c};});}
function render(){const R=rows(),{D,T}=cur;
 if(!R){$("title").textContent=`No answer at ${f(D,1)} MMSCFD and ${f(T,2)} %`;$("kpis").innerHTML="";
  $("tbl").tBodies[0].innerHTML=`<tr><td colspan="6" class="warn">The plants and one SMR unit cannot meet this demand at this purity. Pick a purity inside the possible range shown under the slider.</td></tr>`;$("tbl").tFoot.innerHTML="";
  animate([0,0,0,0],true);return;}
 const smr=R[3].on?R[3].F:0,three=D-smr;
 $("title").textContent=smr>0?`SMR supplies ${f(smr/D*100,1)} % of ${f(D,1)} MMSCFD at ${f(T,2)} %`:`The three plants meet ${f(D,1)} MMSCFD at ${f(T,2)} % with no SMR`;
 $("kpis").innerHTML=[[`${f(cur.r.cost,3)}`,"$/kg Hâ‚‚, blended cost"],[`${f(three,2)}`,`MMSCFD from S-I, Cu-Cl, Biomass (${f(three/D*100,1)} %)`],[`${f(smr,2)}`,"MMSCFD from SMR (min 50 when on)"]]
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
 const cx=W/2,cy=H/2,R=Math.min(H/2-26,W/2-150,230),r0=R*0.6,tot=shown.reduce((a,b)=>a+b,0);let out="";
 if(empty||tot<1e-9){out=`<circle cx="${cx}" cy="${cy}" r="${(R+r0)/2}" fill="none" stroke="${css("--line")}" stroke-width="${R-r0}"/><text x="${cx}" y="${cy+6}" text-anchor="middle" font-size="16" class="sub">No answer</text>`;svg.innerHTML=out;return;}
 let a=-Math.PI/2;const labs=[];
 shown.forEach((v,i)=>{if(v<=1e-6)return;const da=v/tot*Math.PI*2,a1=a+da,large=da>Math.PI?1:0;
  const P=(rr,t)=>[cx+rr*Math.cos(t),cy+rr*Math.sin(t)];const[x0,y0]=P(R,a),[x1,y1]=P(R,a1-(da>=Math.PI*2-1e-6?1e-4:0)),[x2,y2]=P(r0,a1-(da>=Math.PI*2-1e-6?1e-4:0)),[x3,y3]=P(r0,a);
  out+=`<path class="seg" data-i="${i}" fill="var(${VAR[NAME[i]]})" d="M${x0},${y0}A${R},${R} 0 ${large} 1 ${x1},${y1}L${x2},${y2}A${r0},${r0} 0 ${large} 0 ${x3},${y3}Z"/>`;
  const m=a+da/2;labs.push({i,m,v,share:v/tot*100,side:Math.cos(m)>=0?1:-1,y:cy+(R+18)*Math.sin(m)});a=a1;});
 for(const side of[1,-1]){const L=labs.filter(l=>l.side===side).sort((p,q)=>p.y-q.y);for(let k=1;k<L.length;k++)if(L[k].y-L[k-1].y<40)L[k].y=L[k-1].y+40;
  const over=L.length?L[L.length-1].y-(H-18):0;if(over>0)L.forEach(l=>l.y-=over);}
 labs.forEach(l=>{const ex=cx+(R+4)*Math.cos(l.m),ey=cy+(R+4)*Math.sin(l.m),kx=cx+(R+16)*Math.cos(l.m),tx=cx+l.side*(R+30);
  out+=`<polyline points="${ex},${ey} ${kx},${l.y} ${tx-l.side*4},${l.y}" fill="none" stroke="${css("--mut")}" stroke-width="1"/>`;
  out+=`<text x="${tx}" y="${l.y-3}" text-anchor="${l.side>0?"start":"end"}" font-size="15" font-weight="600">${NAME[l.i]} آ· ${f(l.share,1)} %</text><text x="${tx}" y="${l.y+15}" text-anchor="${l.side>0?"start":"end"}" font-size="13" class="sub">${f(l.v,2)} MMSCFD</text>`;});
 const D=cur?cur.D:0;out+=`<text x="${cx}" y="${cy-4}" text-anchor="middle" font-size="30" font-weight="700" style="font-family:'Sofia Sans Condensed',sans-serif">${f(D,1)}</text><text x="${cx}" y="${cy+18}" text-anchor="middle" font-size="13" class="sub">MMSCFD total</text>`;
 svg.innerHTML=out;}
svg.addEventListener("pointermove",e=>{const p=e.target.closest("path.seg");if(!p||!cur||!cur.r){tip.style.opacity=0;return;}const R=rows()[+p.dataset.i],b=svg.parentElement.getBoundingClientRect();
 tip.textContent=`${R.n}: ${f(R.F,2)} MMSCFD, ${f(R.share,1)} %, ${f(R.p,3)} % Hâ‚‚, ${f(R.load,0)} % load`;tip.style.left=Math.min(e.clientX-b.left+12,b.width-tip.offsetWidth-4)+"px";tip.style.top=(e.clientY-b.top+12)+"px";tip.style.opacity=1;});
svg.addEventListener("pointerleave",()=>tip.style.opacity=0);
const ro=new ResizeObserver(()=>draw(!cur||!cur.r));ro.observe(svg);
function mini(vals,cost){const W=200,c=W/2,R=92,r0=58,tot=vals.reduce((a,b)=>a+b,0);let a=-Math.PI/2,o="";
 vals.forEach((v,i)=>{if(v<=1e-6)return;const da=v/tot*Math.PI*2,full=da>=Math.PI*2-1e-6,a1=a+da-(full?1e-4:0),L=da>Math.PI?1:0,P=(rr,t)=>`${c+rr*Math.cos(t)},${c+rr*Math.sin(t)}`;
  o+=`<path fill="var(${VAR[NAME[i]]})" d="M${P(R,a)}A${R},${R} 0 ${L} 1 ${P(R,a1)}L${P(r0,a1)}A${r0},${r0} 0 ${L} 0 ${P(r0,a)}Z"><title>${NAME[i]}: ${f(v,2)} MMSCFD, ${f(v/tot*100,1)} %</title></path>`;a+=da;});
 return `<svg viewBox="0 0 ${W} ${W}" role="img" aria-label="Option split">${o}<text x="${c}" y="${c-2}" text-anchor="middle" font-size="22" font-weight="700" style="font-family:'Sofia Sans Condensed',sans-serif">${f(cost,3)}</text><text x="${c}" y="${c+16}" text-anchor="middle" font-size="11" style="fill:var(--mut)">$/kg Hâ‚‚</text></svg>`;}
function describe(o){const on=NAME.filter(n=>o.split[n]);
 if(o.force){const[n,s]=o.force;return `${n} held at its ${s==="hi"?"maximum":"minimum"} load (${on.join(", ")} running)`;}
 const off=NAME.filter(n=>!o.split[n]);return `Runs ${on.join(" + ")}`+(off.length?`; ${off.join(", ")} off`:"");}
function renderSug(){const box=$("sug");
 if(!cur||!cur.r){box.innerHTML=`<p class="hint">No answer at the target, so no suggestion.</p>`;return;}
 if(sug===undefined){box.innerHTML=`<p class="hint">Checking higher purities at ${f(cur.D,1)} MMSCFDâ€¦</p>`;return;}
 if(!sug){box.innerHTML=`<p class="hint">No higher purity costs less at ${f(cur.D,1)} MMSCFD. The target ${f(cur.T,2)} % is already the cheapest from here up.</p>`;return;}
 const D=cur.D,o=sug.r,vals=NAME.map(n=>o.split[n]?o.split[n].F:0),dc=cur.r.cost-o.cost;
 box.innerHTML=`<div class="sug">${mini(vals,o.cost)}<div><p><b>${f(sug.T,2)} %</b> purity costs <b>${f(o.cost,dc<0.001?4:3)} $/kg</b>, which is <span class="save">${f(dc,dc<0.001?4:3)} $/kg less (âˆ’${f(dc/cur.r.cost*100,dc/cur.r.cost<0.001?2:1)} %)</span> than the target ${f(cur.T,2)} %.</p>
  <ul>${NAME.map(n=>`<li><span><span class="sw" style="background:var(${VAR[n]})"></span>${n}</span><span>${o.split[n]?`${f(o.split[n].F,2)} MMSCFD آ· ${f(o.split[n].F/D*100,1)} % آ· ${f(o.split[n].p,3)} % Hâ‚‚`:"off"}</span></li>`).join("")}</ul>
  <button type="button" id="useSug">Use ${f(sug.T,2)} %</button></div></div>`;
 $("useSug").onclick=()=>{pR.value=pN.value=sug.T;update();};}
function renderOpts(){const box=$("opts");
 if(!cur||!cur.r){box.innerHTML=`<div class="opt none">No split can meet this demand and purity.</div>`;return;}
 if(alts===null){box.innerHTML=[0,1,2].map(()=>`<div class="opt none">Finding other splitsâ€¦</div>`).join("");return;}
 const D=cur.D,base=cur.r.cost;
 box.innerHTML=[0,1,2].map(i=>{const o=alts[i];if(!o)return `<div class="opt none">${i===0?"No other split meets this demand and purity.":"No more splits meet this demand and purity."}</div>`;
  const vals=NAME.map(n=>o.split[n]?o.split[n].F:0);
  return `<div class="opt"><h3>Option ${i+1}</h3><p class="d">${describe(o)}</p>${mini(vals,o.cost)}
   <ul>${NAME.filter(n=>o.split[n]).map(n=>`<li><span><span class="sw" style="background:var(${VAR[n]})"></span>${n}</span><span>${f(o.split[n].F,2)} MMSCFD آ· ${f(o.split[n].F/D*100,1)} %</span></li>`).join("")}
   <li><span>Cost vs minimum</span><span class="more">+${f(o.cost-base,3)} $/kg (+${f((o.cost/base-1)*100,1)} %)</span></li></ul></div>`;}).join("");}
$("copy").addEventListener("click",async()=>{const R=rows();if(!R)return;const t=["Unit\tFlow (MMSCFD)\tPurity (mol %)\tShare (%)\tLoad (%)\tCost ($/kg H2)",...R.map(r=>r.on?[r.n,f(r.F,2),f(r.p,3),f(r.share,1),f(r.load,1),f(r.c,3)].join("\t"):`${r.n}\toff`),`Total\t${f(cur.D,2)}\t${f(cur.T,3)}\t100.0\t\t${f(cur.r.cost,3)}`].join("\n");
 try{await navigator.clipboard.writeText(t);$("copy").textContent="Copied";}catch(e){$("copy").textContent="Copy failed";}setTimeout(()=>$("copy").textContent="Copy table",1500);});
update();
}