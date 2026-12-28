/* throws random choices at the game and looks for anything broken */
const F=require('./load.js'); const N=+process.argv[2]||6000; const R=Math.random; const bad={}, used={}; let steps=0;
const BAD=/[{}]|undefined|NaN|null|Infinity|\[object/;
const note=(k,x)=>{ (bad[k]??=new Set()).add(String(x).slice(0,180)) };
const walk=(o,p)=>{ for(const k in o){ const v=o[k]; if(typeof v==='number'&&!Number.isFinite(v)) note('number',p+'.'+k+'='+v); else if(v===undefined) note('undefined',p+'.'+k); else if(v&&typeof v==='object') walk(v,p+'.'+(Array.isArray(o)?'n':k)); } };
for(let i=0;i<N;i++){ const pos=F.POSKEYS[i%6]; F.newGame({name:['Al O\'Neil','Jo','Bartholomew Featherstone-Haugh','Mick McDavitt'][i%4],num:i%98+1,pos,seed:(i*48271)|0}); let g=0;
 while(F.G.step!=='hall'&&g++<500){ steps++;
  for(const [ci,c] of F.G.cards.entries()){ if(c.done) continue; const v=F.view(c); const all=[v.title,v.text,...v.opts.flatMap(o=>[o.t,o.sub,o.sub2,...(o.chips||[]).map(x=>x[1])])]; for(const t of all){ if(t&&BAD.test(t)) note('text',t); } if(!v.opts.length) note('no options',c.k+c.id); if(!v.title) note('no title',c.k); c.pick=Math.floor(R()*v.opts.length); used[c.id||c.k]=(used[c.id||c.k]||0)+1;  if(i%2&&!F.waits(c)){ F.playOut(ci); if(!c.done||!c.told[0]||!c.told[1]||(c.k==='ev'&&!c.said)) note('unsettled',(c.id||c.k)+' '+c.pick); if(BAD.test(c.said+c.told)) note('said',c.said); } if(i%2&&F.endsIt(c)){ F.G.cards=F.G.cards.filter(x=>x.pick!=null); break } }
  if(F.G.step==='summer'&&F.G.proY>0&&R()<.05) { const r=F.askTrade(); for(const c of F.G.cards) if(c.pick==null) c.pick=Math.floor(R()*F.view(c).opts.length); }
  F.G.plan=Math.floor(R()*3)-1; const st=F.G.step; F.advance(); walk(F.G,'G'); for(const n of F.G.news){ const t=typeof n==='string'?n:n.t+'|'+n.c+'|'+n.r; if(BAD.test(t)) note('news',t); }
  const h=F.G.hist[F.G.hist.length-1]; if(h){ for(const t of [h.end,...h.note,...h.aw]) if(BAD.test(t)) note('hist',t); if(h.res&&h.w+h.l+h.o!==h.res.length) note('record',JSON.stringify([h.w,h.l,h.o,h.res.length,h.farm])); }
  if(R()<.02){ F.G=JSON.parse(JSON.stringify(F.G)); }
 }
 if(g>=500) note('stuck',F.G.step); const t=F.hallText()+F.epilogue(); if(BAD.test(t)) note('end',t);
}
console.log('careers',N,'steps',steps); for(const k in bad) console.log(k,[...bad[k]].slice(0,8)); if(!Object.keys(bad).length) console.log('nothing broken');
const never=F.CARDS.filter(c=>!used[c.id]).map(c=>c.id); console.log('cards never dealt:',never.join(' ')||'none','| cards:',F.CARDS.length); const rare=F.CARDS.filter(c=>used[c.id]&&used[c.id]/N<.012).map(c=>c.id+':'+(used[c.id]/N*100).toFixed(1)+'%'); console.log('rare:',rare.join(' '));
console.log('kinds:',Object.entries(used).filter(([k])=>!F.CARD[k]).map(([k,n])=>k+':'+(n/N).toFixed(2)).join(' '));
