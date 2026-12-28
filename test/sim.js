/* plays whole careers the way a sensible person might, and prints how they turned out: node test/sim.js 1000 sensible C */
const F=require('./load.js');
const N=+process.argv[2]||1000, bot=process.argv[3]||'sensible', only=process.argv[4];
const val=o=>{ let s=0; for(const [k,t] of (o.chips||[])){ if(/Ends your career/.test(t)) s-=99; else s+= k==='good'?1:k==='bad'?-.8:0; if(/A long/.test(t)) s-=.4 } return s };
function choose(c){ const v=F.view(c), G=F.G;
  if(bot==='random'){ const ok=v.opts.map((o,i)=>i).filter(i=>!/^Retire|^That’s enough|Switzerland|^Go$/.test(v.opts[i].t)); return ok[Math.floor(Math.random()*ok.length)] ?? 0 }
  if(c.k==='move'&&G.step==='offer') return Math.random()<.5?1:Math.random()<.6?2:0;
  if(c.k==='move'&&G.step==='junior'){ const r=o=>/first line|first pair|starter/i.test(o.sub)?3:/second/i.test(o.sub)?2:/third/i.test(o.sub)?1:0; let b=0; c.opts.forEach((o,i)=>{ if(r(o)>r(c.opts[b])) b=i }); return b }
  if(c.k==='sign'||c.k==='cut'||c.k==='trade'){ let b=0,bs=-1e9; c.opts.forEach((o,i)=>{ if(o.a==='retire') return; const w=o.sub2||'', m=/first|starter/i.test(w)?1.4:/second/i.test(w)?1.25:/third/i.test(w)?1.1:/fourth|backup|hit/i.test(w)?1:.6; const s=((o.con?o.con.aav+(o.con.farm||0)*2:3)+1)*m*(1+Math.random()*.25); if(s>bs){bs=s;b=i} }); return b }
  if(c.k==='quiet') return G.p.age>32||Math.random()<.5?2:0;
  if(c.k==='rfa') return Math.random()<.5?0:1;
  if(c.k==='traded') return 0; if(c.k==='hurt') return 1; if(c.k==='extend') return Math.random()<.6?0:1; if(c.k==='rehab') return 1; if(c.id==='head') return 0;
  if(c.id==='onemore') return G.mil>90||F.ovr()<70?2:1; if(c.id==='lake') return G.p.age>=29?0:1;
  if(c.k==='final'){ let b=0; v.opts.forEach((o,i)=>{ if(+o.sub.split(' ').pop()>+v.opts[b].sub.split(' ').pop()) b=i }); return b }
  let b=0,bs=-1e9; v.opts.forEach((o,i)=>{ const s=val(o)+Math.random()*1.4; if(s>bs){bs=s;b=i} }); return b;
}
function career(pos,seed){
  F.newGame({name:'Test Player',num:12,pos,seed}); let guard=0;
  while(F.G.step!=='hall'&&guard++<400){ F.G.cards.forEach((c,i)=>{ if(c.pick==null) c.pick=choose(c); if(process.env.PAGE&&!F.waits(c)) F.playOut(i) }); if(F.G.step==='summer'||F.G.step==='junior') F.G.plan=F.G.mil>45?-1:F.G.p.age<25?1:0; F.advance(); }
  if(guard>=400) throw new Error('stuck at '+F.G.step);
  return F.G;
}
module.exports={career,choose,F};
if(require.main===module){
  const t0=Date.now(), R={};
  for(const pos of only?[only]:F.POSKEYS) for(let i=0;i<N;i++){
    const g=career(pos,(i*7919+pos.charCodeAt(0)*131+pos.length*977)|0), h=g.hist.filter(x=>x.lvl==='P'), r=R[pos]??={n:0,draft:0,r1:0,pick:0,yrs:[],reg:[],gp:[],never:0,ring:0,rings:0,star:0,ap:0,mvp:0,hall:0,first:0,leg:[],peak:[],earn:[],age:[],jr:0,farm:0,teeth:[],fame:[],q:[],pts:[],best:[],deb:[],fin:0,scr:0};
    r.n++; if(g.pick){r.draft++; r.pick+=g.pick; if(g.pick<=32) r.r1++} r.yrs.push(h.length); r.reg.push(h.filter(x=>x.gp>=(pos==='G'?20:40)).length); r.gp.push(g.tot.gp||0); if(!(g.tot.gp>0)) r.never++; r.rings+=g.rings; if(g.rings) r.ring++;
    if(g.aw['All-Star']) r.star++; if(g.aw['First-team all-star']) r.ap++; if(g.aw['Most valuable player']) r.mvp++; if(g.hall.in) r.hall++; if(g.hall.ballot===1) r.first++; r.leg.push(g.leg); r.peak.push(g.peak); r.earn.push(g.earn); r.age.push(g.p.age); r.jr+=g.hist.length-h.length; r.farm+=h.filter(x=>x.farm).length; r.teeth.push(28-g.gaps.length); r.fame.push(g.fame); if(g.fl.debut) r.deb.push(16+g.fl.debut-2027); r.fin+=h.filter(x=>x.moment).length;
    r.pts.push(Math.max(0,...h.map(x=>pos==='G'?(x.st.w||0):pos==='DD'?(x.st.blk||0):pos==='E'?(x.st.ft||0):(x.st.g||0)+(x.st.a||0))));
  }
  const q=(a,p)=>{a=[...a].sort((x,y)=>x-y);return a[Math.floor((a.length-1)*p)]??0}, pc=(a,b)=>(100*a/b).toFixed(0)+'%', T=(a,ps,d=0)=>ps.map(x=>q(a,x).toFixed(d)).join('/');
  console.log('bot',bot,'n',N,'ms',Date.now()-t0);
  const rows=[['pos','draft','rd1','avgpk','jrs','farm','proYrs','regular','GP 50/90','never','debut','ring','rg/c','fin','Star','1st','MVP','Hall','1stB','leg 50/75/90/97','peak 10/50/90/98','age','earn50/90','fameK 50/90','teeth 10/50/90','bestStat50/90/99']];
  for(const p in R){const r=R[p]; rows.push([p,pc(r.draft,r.n),pc(r.r1,r.n),(r.pick/r.draft).toFixed(0),(r.jr/r.n).toFixed(1),(r.farm/r.n).toFixed(1),T(r.yrs,[.1,.5,.9]),T(r.reg,[.25,.5,.9]),T(r.gp,[.5,.9]),pc(r.never,r.n),T(r.deb,[.1,.5,.9]),pc(r.ring,r.n),(r.rings/r.n).toFixed(2),(r.fin/r.n).toFixed(2),pc(r.star,r.n),pc(r.ap,r.n),pc(r.mvp,r.n),pc(r.hall,r.n),pc(r.first,r.n),T(r.leg,[.5,.75,.9,.97]),T(r.peak,[.1,.5,.9,.98]),T(r.age,[.1,.5,.9]),T(r.earn,[.5,.9]),r.fame&&[.5,.9].map(x=>(q(r.fame,x)/1e3).toFixed(0)).join('/'),T(r.teeth,[.1,.5,.9]),T(r.pts,[.5,.9,.99])]);}
  const w=rows[0].map((_,i)=>Math.max(...rows.map(r=>String(r[i]).length))); rows.forEach(r=>console.log(r.map((x,i)=>String(x).padEnd(w[i])).join('  ')));
}
