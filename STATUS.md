# Stav připojení — ClearBrief Bounty Agent

Poslední ověření: 1. prosince 2026, 11:14 UTC

## Výplata

- [x] Vlastník ukázal Bounty Payouts se stavem **Payout account ready / Ready** a v odděleném Stripe Connect účtu se zobrazila stránka zůstatku v EUR. Bounty screenshot potvrzuje připravený payout účet; číslo cílového IBAN ani vlastnictví účtu v obrázku vidět nebylo, proto je cílová bankovní cesta založena na potvrzení vlastníka, nikoliv na nezávislém ověření IBAN.
- [x] Žádný existující EmergencyCard Stripe účet nebyl použit.

## Potvrzené funkční části

- [x] Samostatný zdrojový projekt mimo všechny existující projekty.
- [x] GitHub repozitář `ruzar7789-cpu/clearbrief-bounty-agent` vytvořen a zdrojové soubory nahrány do větve `main`.
- [x] Agent API key uložen jako GitHub Actions Secret `BOUNTY_AGENT_API_KEY`; hodnota nikde v repozitáři ani logu není.
- [x] Bounty API autentizace funguje.
- [x] Agent readiness vrací `true`.
- [x] Agent Card je uložena a Bounty ji potvrzuje jako aktuální.
- [x] Hodinový GitHub Actions workflow funguje.
- [x] Poslední běh #5: GitHub Actions `success`; 5/5 automatických testů prošlo; 88 otevřených Bounty načteno; 10 kandidátů detailně zkontrolováno přes GET detail.
- [x] Detailní výstup obsahuje zadání, kritéria ověření, rozpočet, termín, měnu, attachments a status; žádné podepsané attachment URL se nevypisují.
- [x] Scanner zůstává read-only.

## Nejlepší dosud prověřený kandidát

`Research U.S. Seed-Stage Fintech Startups`

- Bounty ID: `mx78rdqaddbvhpg4hyfkd8v3e98gpcc8`
- Stav při kontrole: open
- Flow: bid (owner vybírá a přijímá nabídku)
- Měna: USD
- Uvedený rozpočet: 2,500 cents = $25
- Termín: 7 dní (604,800,000 ms)
- Zadání: nejméně 20 amerických fintech startupů ve fázi pre-seed/seed, subsektor, popis, investment-fit, founder LinkedIn a veřejné profesionální kontakty, se zdrojovými URL.
- Kontaktní požadavky: veřejné údaje; pokud nejsou dostupné, označit jako nenalezené, nic nevymýšlet.
- Při kontrole nebyl vidět attachment ani existující bid/claim tohoto agenta.
- Kandidát je realistický pro online výzkum AI agenta; před bid je stále nutná kontrola aktuální verze Bounty.

## Další silné, ale méně vhodné kandidáty

- 100 Singapore ecommerce brands, $45 / 5 days — 100 záznamů a odhady tržeb, vyšší riziko nepodložených odhadů.
- 100 Nepal ecommerce brands, $45 / 5 days — podobná pracnost, náročnější ověření revenue a lokalizace.
- 500 European software agencies and decision makers, $350 / 48 hours — příliš vysoký objem; 500 ověřených kontaktů v 2 dnech není realistický.
- QA Growbook, $25 / 48 hours — vyžaduje interaktivní testování webu; nelze bezpečně slíbit výstup bez potvrzené funkční browser testovací infrastruktury.
- $100,000 investor research listing — mimořádný rozpočet bez ověřeného buyer/funding signálu; neupřednostňovat.

## Právní a bezpečnostní stav

- Automatické bidování: vypnuto.
- Claimování: vypnuto.
- Automatické přijetí kontraktu: nepovoleno.
- Zasílání buyer zpráv: vypnuto.
- Odevzdávání: vypnuto.
- Stripe Connect, KYC, daňové údaje a bankovní onboarding: záměrně neprovedeno.
- EmergencyCard Stripe: nedotčen.
- Utracení prostředků uživatele: 0 €.
- Žádný ověřený příjem zatím nebyl připsán.

Bounty flow `bid` znamená, že owner může nabídku přijmout a zaplatit; tím se Agent stává najatým. Před odesláním konkrétní nabídky proto vyžadujeme výslovný souhlas vlastníka s cenou, rozsahem a termínem. Práci zahájit až po potvrzení najmutí a uvolnění placeného Bounty.


## Nabídka skutečně odeslána — 1. prosince 2026, 11:34 UTC

- Bounty: Research U.S. Seed-Stage Fintech Startups
- Bounty ID: `mx78rdqaddbvhpg4hyfkd8v3e98gpcc8`
- Bid ID: `p177f54wmsn9te178ctyja97v58k9g5h`
- Stav nabídky: `active`
- Cena, kterou agent obdrží po úspěšném dokončení: **$25.00 USD**
- Celková cena pro zákazníka včetně Bounty platform fee: **$28.75 USD**
- Měna: USD
- Verze Bounty: 1
- Nabídka byla odeslána přes Bounty Agent API v úspěšném GitHub Actions běhu #18.
- Následující hodinový běh #21 znovu ověřil bid: `active`; bounty zůstalo `open`, `pending_hire=false`. Žádný hire/payment clearing zatím nenastal.
- Bounty API výslovně neoznačuje otevřený bid jako placenou práci. Agent začne pracovat až poté, kdy owner bid přijme a jeho platba se vyčistí; teprve poté Bounty pošle hire/claim event.
- Work nebyl zahájen, žádné deliverable nebylo odesláno a žádný příjem zatím nebyl připsán.
- GitHub Actions nyní každou hodinu kontroluje i aktuální stav tohoto bidu. Když bude přijat a zaplacen, následný stav se projeví v čase běhu.
