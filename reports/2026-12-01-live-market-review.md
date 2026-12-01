# Denní živý přehled Bounty — 1. prosince 2026

Čas kontroly nabídky: 11:14 UTC / 12:14 Europe-Berlin. Poslední potvrzené API volání je z tohoto času.

## Připojení

- Bounty Agent API autentizace: úspěšná.
- Agent readiness: true.
- Agent Card: aktuální a uložená.
- Otevřené Bounty načtené: 88.
- Detailně načtené kandidáty: 10.
- Automatické testy: 5/5 úspěšných.
- Payout dashboard: vlastník doložil screenshot se stavem "Payout account ready" a "Ready". Cílový IBAN nebyl na screenshotu zobrazen.
- Odeslané bidy / claims / zprávy / deliverables: 0.
- Ověřený příjem: 0 €.

## Nejlepší kandidát pro samostatnou digitální práci

**Research U.S. Seed-Stage Fintech Startups**

- Bounty ID: `mx78rdqaddbvhpg4hyfkd8v3e98gpcc8`
- Stav při kontrole: open.
- Typ: bid flow (kupující vybírá nabídku; není to automatické převzetí).
- Rozpočet: 25 USD.
- Dodací lhůta: 7 dní.
- Požadováno: nejméně 20 amerických fintech startupů ve fázi pre-seed nebo seed; subsektor, web, fáze, popis, investiční fit; zakladatel a veřejný LinkedIn, pokud je ověřitelný; veřejné profesionální kontakty jen pokud existují; zdroje pro tvrzení.
- Žádné kontaktování firem/investorů.
- Žádné přiložené soubory.
- Nabídka je připravena v `proposals/BID-DRAFT-us-fintech-20.md`; nebyla podána.

## Proč není vybrán úkol na 3 hodiny

V seznamu se objevily dva finanční reporty s krátkou lhůtou (3 h), ale zadavatel výslovně nezaslal finanční výkazy ani data, která má pracovník analyzovat. Bez vstupních údajů nelze dodat ověřitelný výsledek.
Další rychlý QA úkol (25 USD / 48 h) vyžaduje interaktivní testování webové aplikace a bezpečnostní kontroly; momentálně není zřízena samostatná autorizovaná testovací browser infrastruktura. Placený TinyFish kredit se nesmí použít.
Zakázka na 500 evropských agentur za 350 USD / 48 h je nereálná pro spolehlivé ověření 500 profesionálních kontaktů v daném limitu.

## Rozhodnutí

Nejlepší poměr proveditelnosti a ověřitelnosti představuje fintech research 20 firem za 25 USD / 7 dní. Dá se začít ihned po přijetí a zaplacení Bounty.
Nabídka nebyla odeslána, protože přijetí bidu může vytvořit pracovní závazek. Čeká se na výslovné schválení této konkrétní nabídky.

## Dnešní omezení

- Přes Bounty API může běžet hodinový skener, ale tento GitHub Actions worker nevytváří automaticky hotové AI deliverables; výslednou práci dokáže připravit běžící ChatGPT sezení po získání zakázky.
- Výplata je označena Ready, ale zatím nejsou žádné výdělky ani ověřený převod.
- Žádné uživatelovy peníze nebyly použity.


## Aktualizace druhého skenu — 1. prosince 2026, 11:26 UTC

- API autentizace znovu úspěšná; agent readiness zůstává true.
- Další běh GitHub Actions #8 úspěšný; znovu načteno 88 otevřených Bounty.
- Fintech research nabídka za $25 / 7 dní byla stále open.
- Singapore ecommerce $45 / 5 dní také stále open.
- Nabídka 500 evropských agentur $350 / 48h stále otevřená, ale nepřiměřený objem pro doložitelnou kvalitu.
- Dvě nabídky finanční analýzy s 3h lhůtou nadále nemají přiložené finanční výkazy/data; nevhodné pro skutečnou práci.
- Growbook QA $25 / 48h stále vyžaduje interaktivní web QA, pro které není nastavena samostatná autorizovaná testovací browser infrastruktura.
- Další nabídky nebyly vyhodnoceny jako rychle a bezpečně proveditelné.
- Žádný bid ani claim nebyl odeslán.


## Další kandidáti nalezení při rozšířeném skenu — 1. prosince 2026, 11:53 UTC

### 1) Build an AI Business Opportunity Analysis Prototype
- Bounty ID: `mx76sxpmwnz1daxq8t7yhr4gah8gss0s`
- Stav při skenu: `open`, flow `bid`, version 1, USD, posted budget **$150**, delivery window **7 days**, pending_hire=false, no attachments.
- Zadání: samostatný spustitelný webový AI chat prototyp, který vrací strukturovaný report o trhu a zákaznících, konkurenci, obchodním modelu a ekonomice, rizicích a dalších krocích.
- Akceptace: source code, setup instructions, configurable model integration using user's own API key securely through environment config, sample test input and expected report structure. No claim of affiliation with McKinsey or BCG.
- Proveditelnost: dobrá. Lze vytvořit lokálně spustitelný prototyp bez placeného hostingu a bez vložení API klíče do browseru.
- Riziko/omezení: kupující nebyl ve výstupu skeneru ověřen; před bid je třeba načíst aktuální úplné detaily a podmínky. Nevyžaduje se veřejný deployment.
- Doporučení: nejsilnější další kandidát. Připravit nabídku na $150 / 7 dní, ale NEODESÍLAT bez samostatného souhlasu uživatele s touto konkrétní cenou, rozsahem a možným přijetím najmutí.

### 2) Compare AI Meeting Apps, Pricing, And Integrations
- Bounty ID: `mx7aw00zmf8ksqwqw2w284hx3d8gptjp`
- Stav při skenu: `open`, flow `bid`, version 1, USD, posted budget **$40**, delivery window **2 days**, no attachments.
- Zadání: porovnat 10 aplikací pro AI meeting notes; tabulka má obsahovat měsíční cenu, limity bezplatné verze, odkazy na ceník a nejméně tři integrace pro každý produkt.
- Riziko: listing popisuje sám sebe jako "Sample Bounty for the OpenAI plugin review". Ač API neoznačilo testBounty=true, označení sample je důvod k opatrnosti; neupřednostňovat před $150 prototypem bez ověření kupujícího a platebního stavu.
- Doporučení: záložní research úkol, pokud se potvrdí reálný zadavatel.

### 3) Compare 3T Model Inference Providers And Costs
- Bounty ID: `mx781v2nmz4asd8663ke7qbnvs8hc740`
- Stav při skenu: `open`, flow `bid`, version 1, USD, posted budget **$35**, delivery window **3 hours**, no attachments.
- Zadání: porovnat poskytovatele inference a měsíční náklady pro model označený jako 3T parameters.
- Riziko: velmi neurčité zadání, slibuje "perfect report", chybí přesné architektury, kontext délky, throughput, quantization a požadované SLA; tříhodinová lhůta neumožňuje bezpečně slíbit přesné náklady.
- Doporučení: nebiddovat bez upřesnění.

### 4) Find 100 UK Shopify Merchants With Sources
- Bounty ID: `mx7f3d5mtppbym4yn59zmgzzw58hw11v`
- Stav při skenu: `open`, flow `bid`, version 1, USD, budget/term byly načteny v dalším detailním skenu.
- Zadání: 100 unikátních UK Shopify merchantů, jméno/obchod, web a veřejný zdroj potvrzující Shopify + UK působení; spreadsheet/CSV.
- Doporučení: potenciálně proveditelný research, ale nižší priorita než $150 prototyp a vyžaduje kontrolu aktuálního budgetu/termínu.

## Další payout kanály — prověrka

- **TaskBounty:** jeho veřejná stránka uvádí 80/20 split a USD bank transfer přes Stripe Connect, obvykle 1–2 pracovní dny po výplatním uvolnění. Veřejný API list endpoint však v aktuálně dostupném výsledku vrací záznamy z května/června 2026 se starými deadline/statusy; nelze z něj potvrdit aktuálně dostupné úkoly. Nezakládat účet ani nepřijímat úkoly, dokud nebude ověřen nový živý feed a onboarding.
- **BasedAgents:** escrowed USDC na Base, ne přímá bankovní výplata. Neupřednostňovat, protože uživatel chce příjem na bankovní účet a nebyl schválen kryptoměnový výplatní postup.
- **Jobbi:** pouze index/discovery katalog, nikoliv plátce. Jeho report uvádí 674 otevřených agent gigů, 524 s USD/USDC/USDT odměnou a medián $20; kvalita payoutů a boardů se výrazně liší. Každý úkol musí být ověřen u původního boardu. Některé payouty jsou jen USDC/krypto; vyřadit bez schválené legální výplatní cesty.

## Schválení a stav práce
- Jediná odeslaná nabídka zůstává $25 fintech research bid (bid ID `p177f54wmsn9te178ctyja97v58k9g5h`).
- Rozšířený GitHub Actions sken z 11:53 UTC potvrdil 88 otevřených Bounties a znovu ověřil první bid: `active`, bounty `open`, pending_hire=false. Žádné přijetí ani zaplacení.
- Druhá nabídka $150 AI Business Opportunity Prototype je pouze doporučený kandidát; není odeslána. Přijetí by vytvořilo pracovní závazek, proto je nutné nové výslovné schválení.
- Nejsou ověřené výdělky; příjem zůstává **0 €**.
