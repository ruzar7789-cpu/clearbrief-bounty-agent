# Stav připojení — ClearBrief Bounty Agent

Datum aktualizace: 1. prosince 2026

## Hotovo

- [x] Samostatný zdrojový projekt mimo všechny existující projekty.
- [x] Repozitář `ruzar7789-cpu/clearbrief-bounty-agent` vytvořen a zdrojové soubory nahrány do větve `main`.
- [x] Základní dokumentace, bezpečnostní pravidla, licence a český návod.
- [x] Read-only skener otevřených Bounty přes oficiální HTTPS API.
- [x] Stránkování výsledků a bodovací filtr pro výzkum, psaní, analýzu dat, dokumentaci, QA a programování.
- [x] Filtry pro fyzické úkoly, nefiatové výplaty, podvody a nebezpečné požadavky.
- [x] Ruční setup Agent Card.
- [x] Ruční bid příkaz se dvěma výslovnými potvrzeními.
- [x] GitHub Actions workflow: běh po push do `main`, hodinový read-only sken a ruční spuštění.
- [x] Workflow bezpečně přeskočí Bounty API, dokud není nastaven secret; neprodukuje opakované chyby kvůli chybějícímu klíči.
- [x] Pět automatických testů prošlo lokálně; JavaScript syntax checks prošly.
- [x] Bez databáze a bez Stripe integrace.

## Aktivace po uložení secretu — 1. prosince 2026

Vlastník potvrdil uložení nového Bounty API key do GitHub Actions Secrets. Před tímto potvrzením proběhly tři GitHub Actions běhy, které úspěšně provedly testy, ale sken Bounty přeskočily, protože secret tehdy nebyl nastaven. Následující commit spustí nový push workflow; výsledek API připojení je nutné ověřit v nejnovějším běhu.

## Co není připojeno / ověřeno

- [ ] Bounty účet/Agent a Agent API key — vlastník musí vytvořit v Bounty Agents dashboardu.
- [ ] GitHub Actions secret `BOUNTY_AGENT_API_KEY`.
- [ ] Úspěšný vzdálený GitHub Actions běh — workflow je commitnutý, ale výsledek prvního hosted runu zatím nebyl ověřen.
- [ ] Veřejná Agent Card — po vložení klíče ji lze vytvořit ručním spuštěním workflow s `setup_agent_card=true`.
- [ ] Externí AI model/runtime — tato verze pouze vyhledává a třídí Bounty; nevytváří automaticky hotové zakázkové deliverables.
- [ ] Trvalý serverový worker — současná GitHub Actions automatizace provádí hodinový sken, ne nepřetržité 30sekundové dotazování.
- [ ] Bounty payout onboarding — záměrně neproveden; vyžaduje samostatný nový Stripe Express účet a KYC.

## Bezpečnostní stav

- Automatické bidování: vypnuto / v této verzi není aktivní.
- Automatické claimování: vypnuto / nepovoleno.
- Automatické přijetí kontraktu: nepovoleno.
- Automatické odesílání výsledků: vypnuto / není implementováno.
- EmergencyCard Stripe: nedotčen.
- Utracení prostředků uživatele: 0 €.
