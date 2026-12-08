# 0001 — Start: operační zesilovače pro NKLPT

**Datum:** 2026-12-08
**Stav:** výchozí bod, zatím bez měření

## Kontext

Uživatel potřebuje na NKLPT (5. semestr biomedicína) umět zapojení OZ — základní i mírně pokročilá — a hlavně **počítat zesílení a výstupní napětí**. Doložil fotky sešitu ze cvičení a osnovu předmětu.

## Co jsem z podkladů zjistil

- V sešitě už jsou zapsaná: invertující a neinvertující zapojení, komparátor, přístrojový zesilovač s výpočtem CMRR (100 dB, A = 1000, u_cm = 0,5 V → chyba 5 mV), Wheatstoneův můstek, výpočet R pro mezní frekvenci (C = 100 nF → R = 3,183 MΩ), Pt100, termistor, piezo.
- Těžiště cvičení je početní, ne popisné. Zadání jsou typu „dané odpory → spočítej".
- Látka navazuje na zbytek osnovy přes konkrétní přístroje (kardiotachometr, fotopletysmoskop, elektromanometr, biotermometr).

## Rozhodnutí

1. Postavit učení jako **web ve stejném stylu jako ostatní `*-web`** — uživatel ho tak používá a vrací se k němu.
2. Zóna nejbližšího vývoje: začít od **zlatých pravidel** a odvozování, ne od seznamu vzorců. Vzorce se dají zapomenout, odvození ne.
3. Procvičování dělat **generátorem s náhodnými hodnotami** (fluency) a **promíchaným tréninkem** (storage strength — nutí nejdřív poznat typ zapojení).
4. Fotky sešitu nechat v repozitáři a doplnit je přepisem; nejisté části explicitně označit, aby se neučil chybu.

## Otevřené otázky pro příště

- Jaký tvar zadání má písemka: výpočet z hodnot, nebo i kreslení schématu?
- Chce cvičící u Pt100 lineární vzorec, nebo s kvadratickým členem? (V sešitě je výsledek 146,74 Ω, kdežto plný Callendar–Van Dusen dává 146,07 Ω.)
- Nepokryté bloky osnovy — kdy budou potřeba.
