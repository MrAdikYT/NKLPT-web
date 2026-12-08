# Mise

**Naučit se zapojení operačních zesilovačů natolik, abych u zkoušky z NKLPT spolehlivě spočítal zesílení a výstupní napětí jakéhokoli zadaného zapojení — a rozuměl tomu, proč to v EKG a pacientských monitorech vypadá právě takhle.**

## Kontext

- Předmět NKLPT, VŠB, 5. semestr biomedicína (osnova: elektrosoučásti, napájecí obvody, elektronické bloky, kardiotachometr, fotopletysmoskop, elektromanometr, fetální dopler, respirotachometr, biotermometr, detektor mikrospánku, kardiostimulátor, defibrilátor, pacientská signalizace).
- Cvičící chce **umět vypočítat zesílení a výstup** — ne jen popsat princip. Výpočet je hlavní hodnocená dovednost.
- Látka má dvě vrstvy: základní zapojení OZ (invertující, neinvertující, sumační, rozdílový, integrátor) a mírně pokročilá (přístrojový zesilovač, aktivní filtry, komparátor s hysterezí, transimpedanční zesilovač).
- Podklady: vlastní sešit ze cvičení (nafocený, přepsaný v `reference/sesit.html`) + osnova předmětu.

## Úspěch vypadá takhle

1. Z obrázku zapojení poznám typ a napíšu vzorec pro u_out bez taháku.
2. Spočítám zesílení, výstupní napětí, mezní frekvenci, CMRR chybu a prahy hystereze.
3. Vysvětlím, proč má EKG kanál to pořadí bloků, jaké má, a co by se stalo při jejich prohození.

## Co není cílem (zatím)

Návrh desek, simulace v SPICE, číslicové zpracování signálu. Tyhle věci přijdou na řadu, jen pokud se objeví v zadání cvičení.
