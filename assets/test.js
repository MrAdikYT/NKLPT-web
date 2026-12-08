/* Cvičný test: náhodný výběr z banky OTAZKY, neviděné otázky mají přednost. */
(function(){
  const NAZVY={zaklady:"Ideální OZ a základy",zapojeni:"Zapojení a vzorce",filtry:"Filtry a frekvence",inamp:"Přístrojový zesilovač",ekg:"Zdravotnická zapojení"};
  const KLIC='nklpt-videne';
  const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
  const nacti=()=>{try{return new Set(JSON.parse(localStorage.getItem(KLIC)||'[]'));}catch(e){return new Set();}};
  const uloz=s=>{try{localStorage.setItem(KLIC,JSON.stringify([...s]));}catch(e){}};
  function sada(n,temata){
    const vse=[];Object.keys(OTAZKY).filter(k=>!temata||temata.includes(k)).forEach(k=>OTAZKY[k].forEach(it=>vse.push({k,it})));
    let videne=nacti();
    let nove=mix(vse.filter(x=>!videne.has(x.it.q)));
    if(nove.length<Math.min(n,vse.length)){nove=nove.concat(mix(vse.filter(x=>videne.has(x.it.q))));videne=new Set();}
    const vyber=nove.slice(0,n);vyber.forEach(x=>videne.add(x.it.q));uloz(videne);
    const stav=document.getElementById('stav');
    if(stav){const zbyva=vse.filter(x=>!videne.has(x.it.q)).length;
      stav.textContent=`V bance je ${vse.length} otázek. Neviděných ti zbývá ${zbyva}, pak se začne znovu.`;}
    return vyber.map(({k,it})=>{const idx=mix(it.a.map((_,i)=>i));
      return{q:`<span style="font-weight:400;color:var(--muted);font-size:.85rem">${NAZVY[k]}</span><br>${it.q}`,
        a:idx.map(i=>it.a[i]),ok:idx.indexOf(it.ok),why:it.why};});
  }
  function start(){const sel=document.getElementById('pocet');const n=sel?parseInt(sel.value,10):20;Quiz.mount('test',sada(n));}
  window.NklptTest={start,sada};
  document.addEventListener('DOMContentLoaded',()=>{start();
    const b=document.getElementById('nova');if(b)b.addEventListener('click',start);
    const rr=document.getElementById('reset');if(rr)rr.addEventListener('click',()=>{uloz(new Set());start();});});
})();
