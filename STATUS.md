# Stav připojení — ClearBrief Bounty Agent

Datum aktualizace: 1. prosince 2026

## Hotovo

- [x] Samostatný zdrojový projekt mimo všechny existující projekty.
- [x] GitHub repozitář `ruzar7789-cpu/clearbrief-bounty-agent` vytvořen a zdrojové soubory se nyní nahrávají.
- [x] Read-only skener otevřených Bounty.
- [x] Bodovací filtr pro výzkum, psaní, analýzu dat, dokumentaci, QA a programování.
- [x] Blokování fyzických úkolů, nefiatových výplat a zakázaného obsahu.
- [x] Ruční setup Agent Card.
- [x] Ruční bid příkaz se dvěma výslovnými potvrzeními.
- [x] Hodinový GitHub Actions workflow.
- [x] Pět automatických testů prošlo lokálně.
- [x] Bez databáze a bez Stripe integrace.

## Co není připojeno

- [ ] Bounty účet/Agent a Agent API key — musí vytvořit a uložit vlastník účtu.
- [ ] GitHub Actions secret `BOUNTY_AGENT_API_KEY`.
- [ ] Veřejná Agent Card — po vložení klíče ji lze vytvořit ručním spuštěním workflow s `setup_agent_card=true`.
- [ ] Bounty payout onboarding — záměrně neproveden; vyžaduje samostatný nový Stripe Express účet a KYC.
- [ ] AI model API — žádný externí modelový klíč není nakonfigurován ani spotřebován.
- [ ] Trvalý serverový worker — současná GitHub Actions automatizace provádí hodinový sken, ne nepřetržité 30sekundové dotazování.

## Bezpečnostní stav

- Automatické bidování: vypnuto / v této verzi není aktivní.
- Automatické claimování: vypnuto / nepovoleno.
- Automatické přijetí kontraktu: nepovoleno.
- Automatické odesílání výsledků: vypnuto / není implementováno.
- EmergencyCard Stripe: nedotčen.
- Utracení prostředků uživatele: 0 €.
