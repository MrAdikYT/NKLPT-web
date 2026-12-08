/* Generátory příkladů na zapojení OZ. Vrací {q, fields, sol} pro Drill.mount / Exam.mount. */
(function(){
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  const round=(x,d=2)=>{const k=Math.pow(10,d);return Math.round(x*k)/k;};
  const f=(x,d=2)=>isFinite(x)?round(x,d).toLocaleString('cs-CZ',{maximumFractionDigits:d}):String(x);
  const N=(label,ans,o)=>Object.assign({label,type:'num',ans,show:f(ans,3)},o||{});
  const T=(label,ans)=>({label,type:'text',ans});
  const E6=[1,1.2,1.5,1.8,2.2,2.7,3.3,3.9,4.7,5.6,6.8,8.2];
  const kohm=()=>pick(E6)*pick([1,10,100]);            // kΩ
  const ohmTxt=k=>k>=1000?`${f(k/1000,1)} MΩ`:`${f(k,1)} kΩ`;
  const capF=()=>pick([1,2.2,4.7,10,22,47,100,220,470]);// nF
  const capTxt=n=>n>=1000?`${f(n/1000,2)} µF`:`${f(n,1)} nF`;
  const mV=()=>r(1,250);

  /* 1 — invertující */
  function invert(){
    const R1=kohm(),R2=R1*pick([2,3,4,5,10,20,22,47]),u=mV();
    const A=-R2/R1,uo=A*u;
    return {q:`Invertující zapojení: <span class="f">R<sub>1</sub> = ${ohmTxt(R1)}</span>, <span class="f">R<sub>2</sub> = ${ohmTxt(R2)}</span> ve zpětné vazbě, vstup <span class="f">u<sub>in</sub> = ${u} mV</span>.`,
      fields:[N('zesílení A [–]:',A,{tol:Math.abs(A)*0.01}),N('u_out [mV]:',uo,{tol:Math.abs(uo)*0.01})],
      sol:`A = −R<sub>2</sub>/R<sub>1</sub> = −${ohmTxt(R2)}/${ohmTxt(R1)} = ${f(A)}. u<sub>out</sub> = A·u<sub>in</sub> = ${f(A)}·${u} mV = ${f(uo)} mV. Záporné znaménko = otočená fáze; na invertujícím vstupu je <b>virtuální zem</b> (0 V).`};
  }
  /* 2 — neinvertující */
  function neinvert(){
    const R1=kohm(),R2=R1*pick([1,2,4,9,10,19,20,49,99]),u=mV();
    const A=1+R2/R1,uo=A*u;
    return {q:`Neinvertující zapojení: <span class="f">R<sub>1</sub> = ${ohmTxt(R1)}</span> k zemi, <span class="f">R<sub>2</sub> = ${ohmTxt(R2)}</span> ve zpětné vazbě, vstup <span class="f">u<sub>in</sub> = ${u} mV</span>.`,
      fields:[N('zesílení A [–]:',A,{tol:A*0.01}),N('u_out [mV]:',uo,{tol:uo*0.01})],
      sol:`A = 1 + R<sub>2</sub>/R<sub>1</sub> = 1 + ${f(R2/R1,3)} = ${f(A)}. u<sub>out</sub> = ${f(A)}·${u} mV = ${f(uo)} mV. Zesílení nikdy neklesne pod 1 (při R<sub>2</sub> = 0 je ze zapojení sledovač).`};
  }
  /* 3 — návrh odporu na dané zesílení */
  function navrh(){
    const inv=Math.random()<0.5,R1=kohm(),A=pick([2,5,10,20,25,50,100,200,500,1000]);
    const R2=inv?A*R1:(A-1)*R1;
    return {q:`Navrhni ${inv?'<b>invertující</b>':'<b>neinvertující</b>'} zesilovač se zesílením <span class="f">|A| = ${A}</span>, když <span class="f">R<sub>1</sub> = ${ohmTxt(R1)}</span>. Jaký musí být <span class="f">R<sub>2</sub></span>?`,
      fields:[N('R_2 [kΩ]:',R2,{tol:R2*0.01})],
      sol:inv?`|A| = R<sub>2</sub>/R<sub>1</sub> ⟹ R<sub>2</sub> = A·R<sub>1</sub> = ${A}·${ohmTxt(R1)} = ${ohmTxt(R2)}.`
             :`A = 1 + R<sub>2</sub>/R<sub>1</sub> ⟹ R<sub>2</sub> = (A − 1)·R<sub>1</sub> = ${A-1}·${ohmTxt(R1)} = ${ohmTxt(R2)}.`};
  }
  /* 4 — sumační */
  function sumacni(){
    const R1=kohm(),R2=R1*pick([1,2,5,10]),Rf=R1*pick([2,5,10]),u1=mV(),u2=mV();
    const uo=-Rf*(u1/R1+u2/R2);
    return {q:`Sumační zesilovač: <span class="f">R<sub>1</sub> = ${ohmTxt(R1)}</span> (vstup <span class="f">u<sub>1</sub> = ${u1} mV</span>), <span class="f">R<sub>2</sub> = ${ohmTxt(R2)}</span> (vstup <span class="f">u<sub>2</sub> = ${u2} mV</span>), zpětná vazba <span class="f">R<sub>f</sub> = ${ohmTxt(Rf)}</span>.`,
      fields:[N('u_out [mV]:',uo,{tol:Math.abs(uo)*0.01})],
      sol:`u<sub>out</sub> = −R<sub>f</sub>(u<sub>1</sub>/R<sub>1</sub> + u<sub>2</sub>/R<sub>2</sub>) = −${f(Rf/R1,3)}·${u1} − ${f(Rf/R2,3)}·${u2} = ${f(uo)} mV. Vstupy se nepletou, protože uzel je virtuální zem.`};
  }
  /* 5 — rozdílový */
  function rozdilovy(){
    const R1=kohm(),k=pick([1,2,5,10,20]),R2=R1*k,u1=mV(),u2=mV();
    const uo=k*(u2-u1);
    return {q:`Rozdílový zesilovač s <span class="f">R<sub>1</sub> = R<sub>3</sub> = ${ohmTxt(R1)}</span> a <span class="f">R<sub>2</sub> = R<sub>4</sub> = ${ohmTxt(R2)}</span>. Na vstupech <span class="f">u<sub>1</sub> = ${u1} mV</span> (invertující větev) a <span class="f">u<sub>2</sub> = ${u2} mV</span>.`,
      fields:[N('u_out [mV]:',uo,{tol:Math.max(0.5,Math.abs(uo)*0.01)})],
      sol:`u<sub>out</sub> = (R<sub>2</sub>/R<sub>1</sub>)(u<sub>2</sub> − u<sub>1</sub>) = ${k}·(${u2} − ${u1}) = ${f(uo)} mV. Souhlasná složka se odečte, proto se tohle zapojení používá na snímání rozdílu svodů.`};
  }
  /* 6 — přístrojový zesilovač */
  function inamp(){
    const R=kohm(),RG=pick([0.1,0.22,0.47,1,2.2])*pick([1,10]),k=pick([1,2,5,10]);
    const A1=1+2*R/RG,A=A1*k;
    return {q:`Přístrojový zesilovač: vstupní stupeň má <span class="f">R = ${ohmTxt(R)}</span> (obě zpětnovazební větve) a <span class="f">R<sub>G</sub> = ${ohmTxt(RG)}</span>, výstupní rozdílový stupeň má zesílení <span class="f">R<sub>4</sub>/R<sub>3</sub> = ${k}</span>.`,
      fields:[N('zesílení 1. stupně [–]:',A1,{tol:A1*0.01}),N('celkové zesílení A [–]:',A,{tol:A*0.01})],
      sol:`A<sub>1</sub> = 1 + 2R/R<sub>G</sub> = 1 + 2·${ohmTxt(R)}/${ohmTxt(RG)} = ${f(A1)}. A = A<sub>1</sub>·(R<sub>4</sub>/R<sub>3</sub>) = ${f(A1)}·${k} = ${f(A)}. Zesílení se nastavuje <b>jediným</b> odporem R<sub>G</sub>, takže symetrie (a tím CMRR) zůstane zachovaná.`};
  }
  /* 7 — CMRR */
  function cmrr(){
    const dB=pick([80,90,100,110,120]),A=pick([100,500,1000,2000]),ucm=pick([0.1,0.2,0.5,1,2]);
    const cm=Math.pow(10,dB/20),Acm=A/cm,ub=ucm*Acm;
    return {q:`Zesilovač má <span class="f">CMRR = ${dB} dB</span>, diferenční zesílení <span class="f">A<sub>d</sub> = ${A}</span>. Na obou vstupech je souhlasné rušení <span class="f">u<sub>cm</sub> = ${f(ucm)} V</span> (síť 50 Hz).`,
      fields:[N('CMRR [–]:',cm,{tol:cm*0.02}),N('chyba na výstupu [mV]:',ub*1000,{tol:Math.abs(ub*1000)*0.03})],
      sol:`CMRR = 10<sup>${dB}/20</sup> = ${f(cm,0)}. A<sub>cm</sub> = A<sub>d</sub>/CMRR = ${A}/${f(cm,0)} = ${f(Acm,5)}. u<sub>B</sub> = u<sub>cm</sub>·A<sub>cm</sub> = ${f(ub*1000,3)} mV. Užitečný signál EKG má jen jednotky mV, takže tohle je přímo chyba měření.`};
  }
  /* 8 — mezní frekvence RC */
  function fmez(){
    const R=kohm(),C=capF();
    const fc=1/(2*Math.PI*R*1000*C*1e-9);
    return {q:`Aktivní dolní propust 1. řádu má ve zpětné vazbě <span class="f">R<sub>2</sub> = ${ohmTxt(R)}</span> paralelně s <span class="f">C = ${capTxt(C)}</span>.`,
      fields:[N('f_m [Hz]:',fc,{tol:fc*0.02})],
      sol:`f<sub>m</sub> = 1/(2πR<sub>2</sub>C) = 1/(2π·${f(R*1000,0)} Ω·${f(C*1e-9,12)} F) = ${f(fc,2)} Hz. Nad f<sub>m</sub> klesá zesílení o 20 dB/dek.`};
  }
  /* 9 — integrátor */
  function integrator(){
    const R=kohm(),C=capF()*pick([1,10]),u=pick([10,20,50,100]),t=pick([1,2,5,10]);
    const RC=R*1000*C*1e-9,du=u*1e-3/RC*t*1e-3;
    return {q:`Integrátor <span class="f">R = ${ohmTxt(R)}</span>, <span class="f">C = ${capTxt(C)}</span>. Na vstup přivedeš stejnosměrných <span class="f">${u} mV</span> po dobu <span class="f">${t} ms</span>.`,
      fields:[N('|změna u_out| [V]:',du,{tol:Math.abs(du)*0.03})],
      sol:`u<sub>out</sub> = −(1/RC)∫u dt = −u·t/(RC). RC = ${f(RC*1000,3)} ms. |Δu<sub>out</sub>| = ${u} mV·${t} ms / ${f(RC*1000,3)} ms = ${f(du,3)} V (výstup klesá, znaménko je mínus).`};
  }
  /* 10 — Schmittův komparátor */
  function schmitt(){
    const R1=kohm(),R2=R1*pick([5,10,20,50]),Us=pick([5,9,12,15]);
    const p=Us*R1/(R1+R2);
    return {q:`Komparátor s kladnou zpětnou vazbou: <span class="f">R<sub>1</sub> = ${ohmTxt(R1)}</span> k zemi, <span class="f">R<sub>2</sub> = ${ohmTxt(R2)}</span> z výstupu na neinvertující vstup, saturace <span class="f">±${Us} V</span>.`,
      fields:[N('práh [V]:',p,{tol:p*0.02}),N('šířka hystereze [V]:',2*p,{tol:p*0.04})],
      sol:`U<sub>p</sub> = ±U<sub>sat</sub>·R<sub>1</sub>/(R<sub>1</sub>+R<sub>2</sub>) = ±${Us}·${f(R1/(R1+R2),4)} = ±${f(p,3)} V, hystereze = ${f(2*p,3)} V. Hystereze brání vícenásobnému překlopení na šumu — v kardiotachometru by jinak jeden QRS odpočítal několik tepů.`};
  }
  /* 11 — dB */
  function decibel(){
    const toDb=Math.random()<0.5,A=pick([2,5,10,20,50,100,200,500,1000]),dB=pick([20,26,40,46,60,80,100]);
    return toDb?{q:`Napěťové zesílení <span class="f">A = ${A}</span>. Kolik je to decibelů?`,
        fields:[N('A [dB]:',20*Math.log10(A),{tol:0.2})],
        sol:`A[dB] = 20·log<sub>10</sub>(A) = 20·log(${A}) = ${f(20*Math.log10(A),2)} dB. U napětí je ve vzorci 20, u výkonu 10.`}
      :{q:`Zesilovač má <span class="f">${dB} dB</span>. Jaké je napěťové zesílení?`,
        fields:[N('A [–]:',Math.pow(10,dB/20),{tol:Math.pow(10,dB/20)*0.02})],
        sol:`A = 10<sup>${dB}/20</sup> = ${f(Math.pow(10,dB/20),2)}.`};
  }
  /* 12 — kardiotachometr: tep ↔ frekvence */
  function tep(){
    const bpm=r(40,180);const fr=bpm/60;
    return {q:`Pacient má tepovou frekvenci <span class="f">${bpm} min<sup>−1</sup></span>.`,
      fields:[N('f [Hz]:',fr,{tol:0.02}),N('perioda T [ms]:',1000/fr,{tol:5})],
      sol:`f = ${bpm}/60 = ${f(fr,3)} Hz, T = 1/f = ${f(1000/fr,1)} ms. Proto se pásmo EKG monitoru začíná pod 1 Hz: 60 tepů za minutu = 1 Hz.`};
  }
  /* 13 — zisk řetězce */
  function retezec(){
    const a1=pick([5,10,20]),a2=pick([2,5,10]),a3=pick([1,2,4]),u=pick([0.5,1,1.5,2,2.5]);
    const A=a1*a2*a3,uo=u*A/1000;
    return {q:`Řetězec EKG: předzesilovač <span class="f">${a1}×</span>, filtr se zesílením <span class="f">${a2}×</span>, koncový stupeň <span class="f">${a3}×</span>. Na elektrodách je <span class="f">${f(u)} mV</span>.`,
      fields:[N('celkové A [–]:',A,{tol:0.5}),N('u_out [V]:',uo,{tol:uo*0.02})],
      sol:`A = ${a1}·${a2}·${a3} = ${A} (zesílení se v kaskádě násobí, v dB sčítá). u<sub>out</sub> = ${f(u)} mV·${A} = ${f(uo,3)} V. Cíl je dostat se na rozsah A/D převodníku, typicky jednotky voltů.`};
  }
  window.OZ={invert,neinvert,navrh,sumacni,rozdilovy,inamp,cmrr,fmez,integrator,schmitt,decibel,tep,retezec,
    mix(list){const g=list&&list.length?list:[invert,neinvert,navrh,sumacni,rozdilovy,inamp,cmrr,fmez,integrator,schmitt,decibel,tep,retezec];
      return()=>pick(g)();}};
})();
