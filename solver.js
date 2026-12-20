// ===== network optimizer (port of network_optimizer.py) =====
const K=0.020079, MIN_LOAD=0.40, SMR_CAP=125, SMR_MIN=MIN_LOAD*SMR_CAP, SMR_COST=2.5, SMR_PUR=99.5;
const PLANTS=["S-I","Cu-Cl","Biomass"];
const BIO_P=[99.6583,99.7113,99.8122,99.8523,99.9024,99.9321], BIO_H=[789.53,789.53,790.5,790.5,790.5,789.53];
const CU_P=[99.7499,99.9348], CU_C=[5.50941,5.50944], CU_H=[760.8,760.79];
function interp(x,xs,ys){if(x<=xs[0])return ys[0];for(let i=1;i<xs.length;i++)if(x<=xs[i])return ys[i-1]+(ys[i]-ys[i-1])*(x-xs[i-1])/(xs[i]-xs[i-1]);return ys[ys.length-1];}
const U={
 "S-I":{lo:99.6424,hi:99.9456,cost:p=>5.550963426244001+0.0018755174750583303*Math.exp(4.7523922111468355*(p-99.9456)),cap:p=>1342.57},
 "Cu-Cl":{lo:99.7499,hi:99.9348,cost:p=>interp(p,CU_P,CU_C),cap:p=>interp(p,CU_P,CU_H)},
 "Biomass":{lo:99.6583,hi:99.9321,cost:p=>0.7900909830735202+0.002321393255170918*Math.exp(3.480602350160457*(p-99.9321)),cap:p=>interp(p,BIO_P,BIO_H)}
};
// best flows for fixed units & purities: lexicographic (SMR, cost). units: [{n,p,lo,hi,c}]
function lp(units,D,T,cmp){
 const n=units.length;let best=null;
 const consider=F=>{let smr=0,num=0,den=0;for(let i=0;i<n;i++){const u=units[i];if(F[i]<u.lo-1e-6||F[i]>u.hi+1e-6)return;den+=F[i]*u.p;num+=F[i]*u.p*u.c;if(u.n==="SMR")smr=F[i];}
  const r={F:F.slice(),smr,cost:num/den};if(!best||cmp(r,best))best=r;};
 if(n===1){const u=units[0];if(Math.abs(u.p-T)<1e-9&&D>=u.lo-1e-9&&D<=u.hi+1e-9)consider([D]);return best;}
 const F=new Array(n);
 for(let j=0;j<n;j++)for(let k=j+1;k<n;k++){
  const rest=[];for(let i=0;i<n;i++)if(i!==j&&i!==k)rest.push(i);
  const m=1<<rest.length;
  for(let mask=0;mask<m;mask++){let sF=0,sP=0;
   rest.forEach((i,b)=>{F[i]=(mask>>b)&1?units[i].hi:units[i].lo;sF+=F[i];sP+=F[i]*units[i].p;});
   const a=D-sF,b=T*D-sP,pj=units[j].p,pk=units[k].p;if(Math.abs(pj-pk)<1e-12)continue;
   F[k]=(b-a*pj)/(pk-pj);F[j]=a-F[k];consider(F);}
 }
 return best;
}
const bySmr=(a,b)=>a.smr<b.smr-1e-12||(Math.abs(a.smr-b.smr)<=1e-12&&a.cost<b.cost);
const byCost=(a,b)=>a.cost<b.cost-1e-14;
let FORCE={};
function mkUnit(n,p,D,smrMax){const u0=mkUnit0(n,p,D,smrMax);if(FORCE[n]==="hi")u0.lo=u0.hi;else if(FORCE[n]==="lo")u0.hi=u0.lo;return u0;}
function mkUnit0(n,p,D,smrMax){
 if(n==="SMR")return{n,p:SMR_PUR,lo:SMR_MIN,hi:Math.min(D,SMR_CAP,smrMax),c:SMR_COST};
 const u=U[n],cap=u.cap(p)*K;return{n,p,lo:MIN_LOAD*cap*100/p,hi:cap*100/p,c:u.cost(p)};
}
function evalCombo(on,ps,D,T,cmp,smrMax){const units=on.map((n,i)=>mkUnit(n,n==="SMR"?SMR_PUR:ps[i],D,smrMax));
 if(units.some(u=>u.lo>u.hi+1e-9))return null;const r=lp(units,D,T,cmp);if(r){r.units=units;}return r;}
function phase(D,T,N,cmp,smrMax,noSmr){
 const combos=[];const all=[...PLANTS,"SMR"];
 for(let m=1;m<16;m++){combos.push(all.filter((_,i)=>(m>>i)&1));}
 let best=null;
 for(const on of combos){
  const pl=on.filter(n=>n!=="SMR");
  if(on.includes("SMR")&&(noSmr||Math.min(D,SMR_CAP,smrMax)<SMR_MIN))continue;
  // single plant alone: purity must equal T
  if(on.length===1&&pl.length===1){const u=U[pl[0]];if(T<u.lo||T>u.hi)continue;const r=evalCombo(on,[T],D,T,cmp,smrMax);if(r&&(!best||cmp(r,best)))best=r;continue;}
  const grids=on.map(n=>{if(n==="SMR")return[SMR_PUR];const u=U[n],g=[];for(let i=0;i<=N;i++)g.push(u.lo+(u.hi-u.lo)*i/N);if(n==="Biomass")g.push(...BIO_P.filter(p=>p>=u.lo&&p<=u.hi));return g;});
  let cb=null,cps=null;const ps=new Array(on.length);
  const rec=d=>{if(d===on.length){const r=evalCombo(on,ps,D,T,cmp,smrMax);if(r&&(!cb||cmp(r,cb))){cb=r;cps=ps.slice();}return;}
   for(const p of grids[d]){ps[d]=p;rec(d+1);}};
  rec(0);
  if(!cb)continue;
  // refinement: random search around the best grid point, radius shrinks
  let rng=12345;const rnd=()=>{rng=(rng*1103515245+12345)&0x7fffffff;return rng/0x7fffffff;};
  let rad=on.map(n=>n==="SMR"?0:2*(U[n].hi-U[n].lo)/N);const free=on.map((n,d)=>n!=="SMR");
  const clampP=(d,v)=>Math.min(U[on[d]].hi,Math.max(U[on[d]].lo,v));
  let fails=0;
  for(let it=0;it<2500;it++){const mode=rnd(),pick=Math.floor(rnd()*on.length);const dir=on.map((n,d)=>free[d]&&(mode<0.4||(mode<0.7?d===pick:d!==pick))?(rnd()*2-1)*rad[d]:0);
   let ok=false;
   for(let t=1,b=0;b<6;b++,t/=2){const q=cps.map((v,d)=>free[d]?clampP(d,v+t*dir[d]):v);
    const r=evalCombo(on,q,D,T,cmp,smrMax);if(r){if(cmp(r,cb)){cb=r;cps=q;ok=true;}break;}}
   if(ok)fails=0;else if(++fails>40){rad=rad.map(x=>x*0.6);fails=0;if(Math.max(...rad)<1e-7)break;}}
  if(!best||cmp(cb,best))best=cb;
 }
  return best;
}
// phase 2: impurity price lambda gives each plant's purity (argmin of c(p) - lambda*(100/p-1)), then the flow LP
const DC={"S-I":p=>0.0018755174750583303*4.7523922111468355*Math.exp(4.7523922111468355*(p-99.9456)),
 "Cu-Cl":p=>(CU_C[1]-CU_C[0])/(CU_P[1]-CU_P[0]),
 "Biomass":p=>0.002321393255170918*3.480602350160457*Math.exp(3.480602350160457*(p-99.9321))};
function argminP(n,lam){const u=U[n],g=p=>DC[n](p)+100*lam/(p*p); // derivative of c(p) - lam*(100/p-1), rising in p
 if(g(u.lo)>=0)return u.lo;if(g(u.hi)<=0)return u.hi;let a=u.lo,b=u.hi;for(let i=0;i<50;i++){const m=(a+b)/2;if(g(m)>0)b=m;else a=m;}return (a+b)/2;}
// signed distance of the needed point (H2, impurity) to the set the units can reach at fixed purities (<0 inside)
function sdist(on,ps,D,T,smrMax){
 const H=T*D/100,G=D-H;const segs=on.map((n,i)=>{const u=mkUnit(n,ps[i],D,smrMax);const r=u.p/100;return u.lo>u.hi?null:[[u.lo*r,u.lo*(1-r)],[u.hi*r,u.hi*(1-r)]];});
 if(segs.includes(null))return Infinity;const P=minkowski(segs),x=H,y=G;
 const sd=(a,b)=>{const ex=b[0]-a[0],ey=b[1]-a[1],L=ex*ex+ey*ey;let t=L?((x-a[0])*ex+(y-a[1])*ey)/L:0;t=Math.max(0,Math.min(1,t));return Math.hypot(x-a[0]-t*ex,y-a[1]-t*ey);};
 let d=Infinity,inside=P.length>2;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];d=Math.min(d,sd(a,b));
  if(P.length>2&&(b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0])<0)inside=false;}
 return inside?-d:d;}
// phase 2 for one ON set: plant purities come from an impurity price lambda; Biomass purity from lambda or fixed (pb)
const MEMO=new Map();
function argminMemo(n,s){const k=n+s;let v=MEMO.get(k);if(v===undefined){v=argminP(n,s===null?0:-Math.pow(10,s));MEMO.set(k,v);}return v;}
const SGRID=[];for(let s=-16;s<=5.0001;s+=0.1)SGRID.push(+s.toFixed(4));
function phase2combo(on,D,T,smrMax,pb){
 const psAt=(s,memo)=>on.map(n=>n==="SMR"?SMR_PUR:(n==="Biomass"&&pb!=null)?pb:memo?argminMemo(n,s):argminP(n,s===null?0:-Math.pow(10,s)));
 const at=(s,memo)=>evalCombo(on,psAt(s,memo),D,T,byCost,smrMax);
 const dist=s=>sdist(on,psAt(s),D,T,smrMax);
 let best=at(null,true);const take=r=>{if(r&&(!best||byCost(r,best)))best=r;};
 const S=SGRID,R=S.map(s=>at(s,true));let bs=null;
 R.forEach((r,i)=>{if(r&&(!best||byCost(r,best))){best=r;bs=i;}});
 let anyEdge=false;
 for(let i=1;i<S.length;i++)if((R[i]===null)!==(R[i-1]===null)){anyEdge=true;let lo=S[i-1],hi=S[i],lf=R[i-1]!==null;
  for(let it=0;it<30;it++){const m=(lo+hi)/2,r=at(m);take(r);if((r!==null)===lf)lo=m;else hi=m;}}
 if(!best){ // feasible set narrower than the scan step: minimise the distance to it
  const Dd=S.map(dist);const mins=[];
  for(let i=1;i<S.length-1;i++)if(Dd[i]<=Dd[i-1]&&Dd[i]<=Dd[i+1]&&Dd[i]<0.5)mins.push(i);
  mins.sort((x,y)=>Dd[x]-Dd[y]);
  for(const i of mins.slice(0,2)){let a=S[i-1],b=S[i+1];
   for(let it=0;it<32;it++){const m1=a+(b-a)/3,m2=b-(b-a)/3;if(dist(m1)<=dist(m2))b=m2;else a=m1;}take(at((a+b)/2));}}
 if(bs!==null){let a=S[Math.max(0,bs-1)],b=S[Math.min(S.length-1,bs+1)];
  for(let it=0;it<35;it++){const m1=a+(b-a)/3,m2=b-(b-a)/3,r1=at(m1),r2=at(m2);take(r1);take(r2);
   const c1=r1?r1.cost:Infinity,c2=r2?r2.cost:Infinity;if(c1<=c2)b=m2;else a=m1;}}
 return best;
}
// Biomass purity as an outer 1-D search (its capacity changes with purity)
// all units but one plant held at a flow bound: that plant's flow comes from the demand and its purity from the target
function pinned(on,D,T,smrMax){let best=null;const pl=on.filter(n=>n!=="SMR");
 for(const j of pl){const others=on.filter(n=>n!==j);
  const opts=others.map(n=>{if(n==="SMR")return[SMR_PUR];const u=U[n],ps=[u.lo,u.hi];if(n==="Biomass")ps.push(...BIO_P.filter(p=>p>u.lo&&p<u.hi));return ps;});
  const rec=(k,ps)=>{if(k===others.length){const us=others.map((n,i)=>mkUnit(n,ps[i],D,smrMax));if(us.some(u=>u.lo>u.hi+1e-9))return;
    for(let m=0;m<(1<<us.length);m++){let sF=0,sP=0,num=0;us.forEach((u,b)=>{const F=(m>>b)&1?u.hi:u.lo;sF+=F;sP+=F*u.p;num+=F*u.p*u.c;});
     const Fj=D-sF;if(Fj<=1e-9)continue;const pj=(T*D-sP)/Fj,uj=U[j];if(pj<uj.lo-1e-9||pj>uj.hi+1e-9)continue;
     const u=mkUnit(j,Math.min(uj.hi,Math.max(uj.lo,pj)),D,smrMax);if(Fj<u.lo-1e-6||Fj>u.hi+1e-6)continue;
     const cost=(num+Fj*u.p*u.c)/(T*D);if(!best||cost<best.cost){const units=[...us,u],F=[];us.forEach((x,b)=>F.push((m>>b)&1?x.hi:x.lo));F.push(Fj);
      const sm=units.findIndex(x=>x.n==="SMR");best={units,F,cost,smr:sm<0?0:F[sm]};}}return;}
   for(const p of opts[k])rec(k+1,[...ps,p]);};
  rec(0,[]);}
 return best;}
function phase2bio(on,D,T,smrMax){
 let best=phase2combo(on,D,T,smrMax,null);{const pn=pinned(on,D,T,smrMax);if(pn&&(!best||pn.cost<best.cost))best=pn;}const take=r=>{if(r&&(!best||byCost(r,best)))best=r;};
 if(!on.includes("Biomass"))return best;
 const u=U.Biomass,P=[];for(let i=0;i<=6;i++)P.push(u.lo+(u.hi-u.lo)*i/6);P.push(...BIO_P.filter(p=>p>u.lo&&p<u.hi));P.sort((a,b)=>a-b);
 const R=P.map(p=>phase2combo(on,D,T,smrMax,p));R.forEach(take);
 const f=p=>{const r=phase2combo(on,D,T,smrMax,p);take(r);return r;};
 for(let i=1;i<P.length;i++)if((R[i]===null)!==(R[i-1]===null)){let lo=P[i-1],hi=P[i],lf=R[i-1]!==null;
  for(let it=0;it<12;it++){const m=(lo+hi)/2,r=f(m);if((r!==null)===lf)lo=m;else hi=m;}}
 let bi=-1,bc=Infinity;R.forEach((r,i)=>{if(r&&r.cost<bc){bc=r.cost;bi=i;}});
 if(bi>=0){let a=P[Math.max(0,bi-1)],b=P[Math.min(P.length-1,bi+1)];
  for(let it=0;it<9;it++){const m1=a+(b-a)/3,m2=b-(b-a)/3,r1=f(m1),r2=f(m2);const c1=r1?r1.cost:Infinity,c2=r2?r2.cost:Infinity;if(c1<=c2)b=m2;else a=m1;}}
 return best;
}
function optimize(D,T,N=24){
 MEMO.clear();if(Math.abs(T-SMR_PUR)<1e-9)return D>=SMR_MIN-1e-9&&D<=SMR_CAP+1e-9?{split:{SMR:{F:D,p:SMR_PUR,c:SMR_COST}},cost:SMR_COST,smr:D}:null;const s1=minSMR(D,T);if(s1===null)return null;
 const noSmr=s1<1e-4,smrMax=s1+1e-4;
 const all=[...PLANTS,"SMR"];let best=null;
 for(let m=1;m<16;m++){const on=all.filter((_,i)=>(m>>i)&1);
  if(on.includes("SMR")&&(noSmr||Math.min(D,SMR_CAP,smrMax)<SMR_MIN))continue;
  if(!noSmr&&!on.includes("SMR"))continue;
  const r=phase2bio(on,D,T,smrMax);if(r&&(!best||byCost(r,best)))best=r;}
 if(!best)best=phase(D,T,N,bySmr,Infinity,false);if(!best)return null;
 const split={};best.units.forEach((u,i)=>{if(best.F[i]>1e-6)split[u.n]={F:best.F[i],p:u.p,c:u.c};});
 return{split,cost:best.cost,smr:best.smr};
}
// phase 1 (least SMR), exact: each plant's reachable (H2, impurity) set is a convex polygon;
// their Minkowski sum must hold the point the SMR leaves; Biomass purity is scanned (its capacity changes with purity)
function hull(P){P=P.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);
 const lo=[],up=[];for(const p of P){while(lo.length>1&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p);}
 for(let i=P.length-1;i>=0;i--){const p=P[i];while(up.length>1&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p);}
 up.pop();lo.pop();return lo.concat(up);}
function plantPoly(n,pb){ // vertices (h, g) in MMSCFD
 if(n==="Biomass"){const cap=U[n].cap(pb)*K,r=100/pb-1;return[[0.4*cap,0.4*cap*r],[cap,cap*r]];}
 const u=U[n],cap=u.cap(u.lo)*K,r1=100/u.hi-1,r2=100/u.lo-1;return[[0.4*cap,0.4*cap*r1],[cap,cap*r1],[cap,cap*r2],[0.4*cap,0.4*cap*r2]];}
function minkowski(polys){let S=[[0,0]];for(const P of polys){const N=[];for(const a of S)for(const b of P)N.push([a[0]+b[0],a[1]+b[1]]);S=hull(N);}return S;}
// smallest t in [t0,t1] with point P0+t*dP inside convex polygon (ccw); null if none
function clipLine(poly,P0,dP,t0,t1){const eps=1e-9;
 if(poly.length<3){ // segment or point: solve directly
  const pts=poly;if(pts.length===1){/*point*/return null;}
  const [a,b]=pts,ex=b[0]-a[0],ey=b[1]-a[1];const den=dP[0]*ey-dP[1]*ex;
  if(Math.abs(den)<1e-14)return null;const t=((a[0]-P0[0])*ey-(a[1]-P0[1])*ex)/den;
  const sx=Math.abs(ex)>Math.abs(ey)?(P0[0]+t*dP[0]-a[0])/ex:(P0[1]+t*dP[1]-a[1])/ey;
  return t>=t0-eps&&t<=t1+eps&&sx>=-1e-9&&sx<=1+1e-9?Math.max(t0,Math.min(t1,t)):null;}
 for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length];
  const nx=-(b[1]-a[1]),ny=b[0]-a[0];const f0=nx*(P0[0]-a[0])+ny*(P0[1]-a[1]),fd=nx*dP[0]+ny*dP[1];
  const scale=Math.hypot(nx,ny)*1e-9;
  if(Math.abs(fd)<1e-15){if(f0<-scale)return null;continue;}
  const t=(-f0-scale)/fd;if(fd>0)t0=Math.max(t0,t);else t1=Math.min(t1,t);if(t0>t1)return null;}
 return t0;}
function minSMR(D,T){
 const H=T*D/100,G=D-H,all=[...PLANTS];let best=null;
 const bioGrid=[];for(let i=0;i<=400;i++)bioGrid.push(U.Biomass.lo+(U.Biomass.hi-U.Biomass.lo)*i/400);bioGrid.push(...BIO_P);
 for(let m=1;m<8;m++){const pl=all.filter((_,i)=>(m>>i)&1);
  for(const pb of(pl.includes("Biomass")?bioGrid:[null])){
   const poly=minkowski(pl.map(n=>plantPoly(n,pb)));
   // no SMR: (H,G) inside?
   if(clipLine(poly,[H,G],[0,0],0,0)!==null){return 0;}
   const hi=Math.min(D,SMR_CAP);if(hi<SMR_MIN)continue;
   const t=clipLine(poly,[H,G],[-SMR_PUR/100,-(1-SMR_PUR/100)],SMR_MIN,hi);
   if(t!==null&&(best===null||t<best))best=t;}}
 return best;}


// other ways to meet the same demand and purity that cost more than the answer
function alternatives(D,T,opt){
 MEMO.clear();const s1=minSMR(D,T);if(s1===null||!opt)return[];
 const all=[...PLANTS,"SMR"],cands=[];const key=r=>r.units.map(u=>u.n).join("+");
 const pack=(r,kind)=>{const split={};r.units.forEach((u,i)=>{if(r.F[i]>1e-6)split[u.n]={F:r.F[i],p:u.p,c:u.c};});return{split,cost:r.cost,kind};};
 const optOn=Object.keys(opt.split);
 for(let m=1;m<16;m++){const on=all.filter((_,i)=>(m>>i)&1);if(on.join("+")===optOn.join("+"))continue;
  for(const smrMax of[s1+1e-4,Infinity]){if(!on.includes("SMR")&&smrMax===Infinity)continue;
   const r=phase2bio(on,D,T,smrMax);if(r&&r.cost>opt.cost+1e-6){cands.push(pack(r,"set"));break;}}}
 for(const n of optOn)for(const side of["hi","lo"]){FORCE={[n]:side};
  try{const r=phase2bio(optOn,D,T,Infinity);if(r&&r.cost>opt.cost+1e-6){const c=pack(r,"force");c.force=[n,side];cands.push(c);}}finally{FORCE={};}}
 const same=(a,b)=>{const ks=new Set([...Object.keys(a.split),...Object.keys(b.split)]);for(const k of ks){const x=a.split[k]?a.split[k].F:0,y=b.split[k]?b.split[k].F:0;if(Math.abs(x-y)>0.05)return false;}return true;};
 const pick=[];
 for(const c of[...cands.filter(c=>c.kind==="set").sort((a,b)=>a.cost-b.cost),...cands.filter(c=>c.kind==="force").sort((a,b)=>a.cost-b.cost)])
  if(pick.length<3&&!same(c,opt)&&!pick.some(p=>same(p,c)))pick.push(c);
 return pick.sort((a,b)=>a.cost-b.cost);
}

// a higher purity, same demand, that costs less than the target (same rule: least SMR, then least cost)
function higherPurity(D,T,base,hiGuess){
 if(!base)return null;let hi=T;for(let t=Math.min(99.9,(hiGuess||99.9)+0.05);t>T;t-=0.01)if(minSMR(D,+t.toFixed(2))!==null){hi=+t.toFixed(2);break;}
 if(hi<=T+1e-9)return null;
 const run=t=>{const r=optimize(D,t);return r?{T:t,r}:null;};
 let best=null;const take=x=>{if(x&&x.r.cost<base.cost-1e-6&&(!best||x.r.cost<best.r.cost-1e-9))best=x;};
 const coarse=[];for(let t=Math.ceil((T+0.01)/0.05)*0.05;t<=hi+1e-9;t+=0.05)coarse.push(+t.toFixed(2));if(!coarse.includes(hi))coarse.push(hi);
 let cg=null;coarse.forEach(t=>{const x=run(t);take(x);if(x&&(!cg||x.r.cost<cg.r.cost))cg=x;});
 const near=c=>{for(let t=Math.max(T+0.01,c-0.04);t<=Math.min(hi,c+0.04)+1e-9;t+=0.01)take(run(+t.toFixed(2)));};
 const topGrid=coarse.filter(t=>t<=hi+1e-9).pop();if(cg)near(cg.T);if(best&&(!cg||best.T!==cg.T))near(best.T);if(topGrid!=null)near(topGrid);
 return best;
}

self.onmessage = e => {
 const {D,T,id,kind,opt,hi} = e.data;
 let r = null;
 try { r = kind === 'alt' ? alternatives(D,T,opt) : kind === 'hi' ? higherPurity(D,T,opt,hi) : optimize(D,T); } catch (err) {}
 self.postMessage({D,T,id,kind,r});
};