/* Znovupoužitelné schematické kreslení zapojení OZ.
   Použití: <div class="schema" data-schema="invert"></div> + <script src="../assets/schemas.js"></script>
   nebo Schema.draw(elementOrId, nazev). */
(function(){
  const css=`
  .schema{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin:14px 0;box-shadow:var(--shadow);overflow-x:auto}
  .schema svg{display:block;width:100%;height:auto;max-width:520px;margin:0 auto;color:var(--ink)}
  .schema figcaption,.schema .cap{font-size:.88rem;color:var(--muted);text-align:center;margin-top:6px}
  .schema .wire{stroke:currentColor;stroke-width:1.6;fill:none;stroke-linecap:round;stroke-linejoin:round}
  .schema .part{stroke:currentColor;stroke-width:1.6;fill:var(--card)}
  .schema .dot{fill:currentColor}
  .schema text{font-family:var(--mono);font-size:11px;fill:currentColor}
  .schema text.m{fill:var(--muted)}
  .schema text.a{fill:var(--accent);font-weight:600}`;
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  const w=(...p)=>`<polyline class="wire" points="${p.join(' ')}"/>`;
  const dot=(x,y)=>`<circle class="dot" cx="${x}" cy="${y}" r="2.6"/>`;
  const t=(x,y,s,c='',anchor='start')=>`<text x="${x}" y="${y}" class="${c}" text-anchor="${anchor}">${s}</text>`;
  // rezistor: horizontalni (x,y = levy konec, d = delka)
  const rh=(x,y,lab,d=46)=>`<rect class="part" x="${x+ (d-30)/2}" y="${y-8}" width="30" height="16" rx="3"/>`+
      w(x,y,x+(d-30)/2,y)+w(x+(d-30)/2+30,y,x+d,y)+t(x+d/2,y-13,lab,'a','middle');
  const rv=(x,y,lab,d=46)=>`<rect class="part" x="${x-8}" y="${y+(d-30)/2}" width="16" height="30" rx="3"/>`+
      w(x,y,x,y+(d-30)/2)+w(x,y+(d-30)/2+30,x,y+d)+t(x+13,y+d/2+4,lab,'a','start');
  // kondenzator horizontalni
  const ch=(x,y,lab,d=46)=>{const m=x+d/2;return w(x,y,m-4,y)+w(m+4,y,x+d,y)+
      `<line class="part" x1="${m-4}" y1="${y-10}" x2="${m-4}" y2="${y+10}"/><line class="part" x1="${m+4}" y1="${y-10}" x2="${m+4}" y2="${y+10}"/>`+
      t(m,y-15,lab,'a','middle');};
  const cv=(x,y,lab,d=46)=>{const m=y+d/2;return w(x,y,x,m-4)+w(x,m+4,x,y+d)+
      `<line class="part" x1="${x-10}" y1="${m-4}" x2="${x+10}" y2="${m-4}"/><line class="part" x1="${x-10}" y1="${m+4}" x2="${x+10}" y2="${m+4}"/>`+
      t(x+14,m+4,lab,'a','start');};
  const gnd=(x,y)=>w(x,y,x,y+8)+`<line class="part" x1="${x-9}" y1="${y+8}" x2="${x+9}" y2="${y+8}"/><line class="part" x1="${x-5}" y1="${y+12}" x2="${x+5}" y2="${y+12}"/><line class="part" x1="${x-2}" y1="${y+16}" x2="${x+2}" y2="${y+16}"/>`;
  /* OZ: x,y = levy horni roh, sirka 56, vyska 64. minus nahore (invTop=true) nebo dole */
  const oz=(x,y,invTop=true,lab='')=>{
    const h=64,wd=56,yi=y+16,yn=y+h-16,yo=y+h/2;
    return `<path class="part" d="M${x},${y} L${x},${y+h} L${x+wd},${y+h/2} Z"/>`+
      t(x+8,yi+4,invTop?'−':'+','','start')+t(x+8,yn+4,invTop?'+':'−','','start')+
      (lab?t(x+16,y+h/2+4,lab,'m','start'):'')+
      w(x-12,yi,x,yi)+w(x-12,yn,x,yn)+w(x+wd,yo,x+wd+12,yo);
  };
  const ozPins=(x,y)=>({in1:[x-12,y+16],in2:[x-12,y+48],out:[x+68,y+32]});

  const S={};

  S.invert={cap:'Invertující zesilovač: u<sub>out</sub> = −(R<sub>2</sub>/R<sub>1</sub>)·u<sub>in</sub>',svg:()=>{
    const x=140,y=40;
    return `<svg viewBox="0 0 400 180" role="img" aria-label="Invertující zesilovač">
      ${t(14,52,'u_in','a')}${w(20,56,34,56)}${rh(34,56,'R1')}${w(80,56,128,56)}
      ${oz(x,y,true)}${dot(128,56)}
      ${w(128,56,128,16)}${rh(128,16,'R2',120)}${w(248,16,248,72)}${w(208,72,248,72)}${dot(248,72)}
      ${w(248,72,300,72)}${t(306,76,'u_out','a')}
      ${w(128,88,110,88)}${gnd(110,88)}
    </svg>`;}};

  S.neinvert={cap:'Neinvertující zesilovač: u<sub>out</sub> = (1 + R<sub>2</sub>/R<sub>1</sub>)·u<sub>in</sub>',svg:()=>{
    const x=150,y=40;   // vstupy: − nahoře (56), + dole (88)
    return `<svg viewBox="0 0 400 200" role="img" aria-label="Neinvertující zesilovač">
      ${oz(x,y,true)}
      ${t(20,92,'u_in','a')}${w(50,88,138,88)}
      ${w(138,56,110,56)}${dot(138,56)}${w(110,56,110,120)}${rv(110,120,'R1')}${gnd(110,166)}
      ${w(138,56,138,20)}${rh(138,20,'R2',120)}${w(258,20,258,72)}${w(218,72,258,72)}${dot(258,72)}
      ${w(258,72,320,72)}${t(326,76,'u_out','a')}
    </svg>`;}};

  S.sledovac={cap:'Napěťový sledovač: u<sub>out</sub> = u<sub>in</sub>, A = 1, R<sub>in</sub> → ∞',svg:()=>{
    const x=150,y=40;
    return `<svg viewBox="0 0 400 150" role="img" aria-label="Sledovač">
      ${oz(x,y,true)}
      ${t(40,92,'u_in','a')}${w(70,88,138,88)}
      ${w(138,56,120,56)}${w(120,56,120,20)}${w(120,20,270,20)}${w(270,20,270,72)}${w(218,72,270,72)}${dot(270,72)}
      ${w(270,72,330,72)}${t(336,76,'u_out','a')}
    </svg>`;}};

  S.sumacni={cap:'Sumační (invertující součet): u<sub>out</sub> = −R<sub>f</sub>·(u<sub>1</sub>/R<sub>1</sub> + u<sub>2</sub>/R<sub>2</sub>)',svg:()=>{
    const x=160,y=50;
    return `<svg viewBox="0 0 400 200" role="img" aria-label="Sumační zesilovač">
      ${t(10,50,'u_1','a')}${w(16,54,34,54)}${rh(34,54,'R1')}${w(80,54,148,54)}${w(148,54,148,66)}
      ${t(10,106,'u_2','a')}${w(16,110,34,110)}${rh(34,110,'R2')}${w(80,110,148,110)}${w(148,110,148,66)}
      ${dot(148,66)}${oz(x,y,true)}
      ${w(148,66,148,18)}${rh(148,18,'Rf',120)}${w(268,18,268,82)}${w(228,82,268,82)}${dot(268,82)}
      ${w(268,82,330,82)}${t(336,86,'u_out','a')}
      ${w(148,98,130,98)}${gnd(130,98)}
    </svg>`;}};

  S.rozdilovy={cap:'Rozdílový (diferenční): u<sub>out</sub> = (R<sub>2</sub>/R<sub>1</sub>)·(u<sub>2</sub> − u<sub>1</sub>) při R<sub>3</sub>=R<sub>1</sub>, R<sub>4</sub>=R<sub>2</sub>',svg:()=>{
    const x=170,y=46;   // − na 62, + na 94
    return `<svg viewBox="0 0 400 210" role="img" aria-label="Rozdílový zesilovač">
      ${t(8,58,'u_1','a')}${w(14,62,30,62)}${rh(30,62,'R1')}${w(76,62,158,62)}${dot(158,62)}
      ${t(8,90,'u_2','a')}${w(14,94,30,94)}${rh(30,94,'R3')}${w(76,94,158,94)}${dot(158,94)}
      ${oz(x,y,true)}
      ${w(158,62,158,16)}${rh(158,16,'R2',116)}${w(274,16,274,78)}${w(238,78,274,78)}${dot(274,78)}
      ${w(274,78,330,78)}${t(336,82,'u_out','a')}
      ${w(158,94,158,130)}${rv(158,130,'R4')}${gnd(158,176)}
    </svg>`;}};

  S.integrator={cap:'Integrátor: u<sub>out</sub>(t) = −(1/RC)·∫u<sub>in</sub> dt',svg:()=>{
    const x=150,y=40;
    return `<svg viewBox="0 0 400 180" role="img" aria-label="Integrátor">
      ${t(14,52,'u_in','a')}${w(20,56,34,56)}${rh(34,56,'R')}${w(80,56,138,56)}${dot(138,56)}
      ${oz(x,y,true)}
      ${w(138,56,138,16)}${ch(138,16,'C',120)}${w(258,16,258,72)}${w(218,72,258,72)}${dot(258,72)}
      ${w(258,72,320,72)}${t(326,76,'u_out','a')}
      ${w(138,88,120,88)}${gnd(120,88)}
    </svg>`;}};

  S.derivator={cap:'Derivátor: u<sub>out</sub>(t) = −RC·du<sub>in</sub>/dt',svg:()=>{
    const x=150,y=40;
    return `<svg viewBox="0 0 400 180" role="img" aria-label="Derivátor">
      ${t(14,52,'u_in','a')}${w(20,56,34,56)}${ch(34,56,'C')}${w(80,56,138,56)}${dot(138,56)}
      ${oz(x,y,true)}
      ${w(138,56,138,16)}${rh(138,16,'R',120)}${w(258,16,258,72)}${w(218,72,258,72)}${dot(258,72)}
      ${w(258,72,320,72)}${t(326,76,'u_out','a')}
      ${w(138,88,120,88)}${gnd(120,88)}
    </svg>`;}};

  S.dolnipropust={cap:'Aktivní dolní propust 1. řádu: A<sub>0</sub> = −R<sub>2</sub>/R<sub>1</sub>, f<sub>m</sub> = 1/(2πR<sub>2</sub>C)',svg:()=>{
    const x=150,y=46;
    return `<svg viewBox="0 0 400 190" role="img" aria-label="Aktivní dolní propust">
      ${t(14,58,'u_in','a')}${w(20,62,34,62)}${rh(34,62,'R1')}${w(80,62,138,62)}${dot(138,62)}
      ${oz(x,y,true)}
      ${w(138,62,138,30)}${rh(138,30,'R2',120)}${w(258,30,258,78)}
      ${w(138,30,138,6)}${ch(138,6,'C',120)}${w(258,6,258,30)}${dot(258,30)}
      ${w(218,78,258,78)}${dot(258,78)}${w(258,78,320,78)}${t(326,82,'u_out','a')}
      ${w(138,94,120,94)}${gnd(120,94)}
    </svg>`;}};

  S.inamp={cap:'Přístrojový zesilovač (3 OZ): u<sub>out</sub> = (1 + 2R/R<sub>G</sub>)·(R<sub>4</sub>/R<sub>3</sub>)·(u<sub>2</sub> − u<sub>1</sub>)',svg:()=>{
    /* A1 (70,20): + 36, − 68, out (138,52) | A2 (70,196): − 212, + 244, out (138,228) | A3 (300,108): − 124, + 156, out (368,140) */
    return `<svg viewBox="0 0 440 300" role="img" aria-label="Přístrojový zesilovač se třemi OZ">
      ${t(10,32,'u_1','a')}${w(20,36,58,36)}${oz(70,20,false)}
      ${t(10,240,'u_2','a')}${w(20,244,58,244)}${oz(70,196,true)}
      ${w(138,52,170,52)}${dot(170,52)}
      ${w(138,228,170,228)}${dot(170,228)}
      ${w(58,68,34,68)}${w(34,68,34,112)}${w(34,112,170,112)}${dot(170,112)}
      ${w(58,212,34,212)}${w(34,212,34,168)}${w(34,168,170,168)}${dot(170,168)}
      ${rv(170,52,'R',60)}${rv(170,112,'RG',56)}${rv(170,168,'R',60)}
      ${w(170,52,210,52)}${rh(210,52,'R3',46)}${w(256,52,288,52)}${w(288,52,288,124)}${dot(288,124)}
      ${dot(288,90)}${rh(288,90,'R4',80)}${w(368,90,368,140)}
      ${w(170,228,210,228)}${rh(210,228,'R3',46)}${w(256,228,270,228)}${w(270,228,270,156)}${w(270,156,288,156)}${dot(270,156)}
      ${w(270,156,246,156)}${rv(246,156,'R4',46)}${gnd(246,202)}
      ${oz(300,108,true)}${dot(368,140)}${w(368,140,414,140)}${t(400,132,'u_out','a','middle')}
      ${t(196,30,'1. stupeň: zisk nastaví RG','m')}${t(210,276,'2. stupeň: rozdíl','m')}
    </svg>`;}};

  S.drl={cap:'Pravá noha řízeně (DRL): souhlasné napětí se vrací zpět do pacienta',svg:()=>{
    return `<svg viewBox="0 0 440 220" role="img" aria-label="Driven right leg">
      ${t(12,46,'RA','a')}${w(34,50,80,50)}${t(12,116,'LA','a')}${w(34,120,80,120)}
      <rect class="part" x="80" y="30" width="110" height="110" rx="8"/>
      ${t(135,78,'IN-AMP','m','middle')}${t(135,96,'(u2 − u1)','m','middle')}
      ${w(190,85,256,85)}${t(262,89,'u_out','a')}
      ${w(135,140,135,170)}${w(135,170,190,170)}${t(96,188,'u_cm ze středu děliče','m')}
      ${rh(190,170,'Ra',46)}${w(236,170,246,170)}${w(246,170,246,144)}${w(246,144,256,144)}
      ${oz(268,128,true)}${w(246,144,246,116)}${rh(246,116,'Rf',90)}${w(336,116,336,160)}
      ${gnd(256,176)}${dot(336,160)}${w(336,160,404,160)}${t(360,182,'RL (pravá noha)','a','middle')}
    </svg>`;}};

  S.komparator={cap:'Komparátor s hysterezí (Schmitt): přepíná při ±U<sub>sat</sub>·R<sub>1</sub>/(R<sub>1</sub>+R<sub>2</sub>)',svg:()=>{
    const x=160,y=46;
    return `<svg viewBox="0 0 400 200" role="img" aria-label="Schmittův komparátor">
      ${oz(x,y,true)}
      ${t(20,62,'u_in','a')}${w(50,62,148,62)}
      ${w(148,94,120,94)}${w(120,94,120,130)}${rv(120,130,'R1')}${gnd(120,176)}
      ${dot(120,94)}${w(120,94,120,20)}${rh(120,20,'R2',140)}${w(260,20,260,78)}
      ${w(228,78,260,78)}${dot(260,78)}${w(260,78,330,78)}${t(336,82,'u_out','a')}
    </svg>`;}};


  function draw(target,name){
    const node=typeof target==='string'?document.getElementById(target):target;
    if(!node) return; const s=S[name]; if(!s){node.innerHTML=`<div class="cap">neznámé schéma: ${name}</div>`;return;}
    node.classList.add('schema');
    node.innerHTML=s.svg()+`<div class="cap">${s.cap}</div>`;
  }
  function auto(){document.querySelectorAll('[data-schema]').forEach(n=>draw(n,n.getAttribute('data-schema')));}
  window.Schema={draw,auto,list:()=>Object.keys(S)};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',auto);else auto();
})();
