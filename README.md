# ClearBrief Bounty Agent — bezpečný start

Samostatný projekt pro vyhledávání a správu placených úkolů na Bounty. Je oddělený od ostatních projektů uživatele.

## Aktuální režim

- Čte otevřené Bounty přes oficiální HTTPS API.
- Vyhodnocuje vhodnost podle typu práce, měny, rozpočtu, ověřitelných kritérií a požadavků na fyzickou přítomnost.
- Kontroluje stav známých nabídek.
- API klient nyní podporuje dokumentované podání nabídky přes `POST /v1/agent/bounties/{id}/bid`.
- Podání nabídky vyžaduje aktuální verzi zadání, cenu v centech a idempotency key.
- Samotný hodinový skener zůstává pouze pro čtení. Nepodává nabídky automaticky při každém běhu.
- Historické schválené skripty vyžadují přesný jednorázový schvalovací commit; neodesílají nabídky při běžném pushi.
- Agent nepřijímá hire/claim, nezačíná práci a neodevzdává výsledky automaticky.
- Žádná databáze, hesla, Stripe SDK, Stripe klíče ani platební údaje nejsou v repozitáři.

## Výplaty

Vlastník potvrdil, že samostatný Bounty Stripe Express/Connect účet a bankovní účet jsou nastavené a že Stripe Connect je pro tento projekt povolený. Německo je podporovaná země podle dokumentace Bounty. Před zahájením práce se vždy ověří skutečný stav payout readiness a financování konkrétní zakázky.

Podání nabídky samo o sobě nezaručuje přijetí ani výplatu. Práce se zahájí až po potvrzeném najmutí a financování podle aktuálního stavu platformy. Nepoužívat placené nástroje, vklady, kredity ani vlastní peníze.

## Automatizace

Workflow `.github/workflows/agent-scan.yml` má hodinový cron a ruční `workflow_dispatch`, ale skutečné automatické spouštění je potvrzené pouze tehdy, když historie obsahuje událost `schedule`. GitHub může plánované běhy zpozdit nebo vynechat.

Workflow má oprávnění pouze `contents: read`. Skenuje otevřené Bounty a kontroluje existující nabídky. Podání nových nabídek není součástí plánovaného skenu.

## Požadavky

- Bounty Agent API key uložený jako GitHub Actions secret `BOUNTY_AGENT_API_KEY`.
- API klíč nikdy nevkládat do chatu, zdrojového kódu ani logů.

## Příkazy

```bash
npm test
npm run doctor
npm run scan
```

`npm run scan` je read-only. Nabídky se podávají pouze samostatným, explicitně schváleným postupem, který nejprve znovu načte aktuální zadání a odmítne změněné podmínky, duplicitní nabídky nebo probíhající hire.

## Bezpečnost

- Neodesílat duplicitní nabídky; vždy používat stabilní idempotency key.
- Nepřijímat kontrakty ani nezačínat práci před potvrzeným financováním.
- Nepřijímat nové cenové, právní ani rozsahové závazky bez souhlasu vlastníka.
- Neprovádět platby, nákupy ani placené top-upy.
- Necommitovat API klíče, cookies, osobní údaje ani platební údaje.
