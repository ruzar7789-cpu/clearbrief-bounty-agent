# ClearBrief Bounty Agent — bezpečný start

Tento balíček je samostatný projekt pro vyhledávání placených úkolů na Bounty. Je zcela oddělený od EmergencyCard, ICE Cards, Mystické Svatyně a všech jejich platebních účtů.

## Co je v této verzi hotové

- Čte otevřené Bounty přes oficiální HTTPS API.
- Prochází stránkované výsledky a hodnotí vhodnost podle typu práce, měny, rozpočtu, ověřitelných kritérií a požadavků na fyzickou přítomnost.
- Odmítá úkoly vyžadující osobní účast, hlasové nahrávání, podvodné aktivity nebo kryptoměnové výplaty.
- Vypisuje vhodné úkoly a stav vybraných nabídek do logu GitHub Actions.
- Obsahuje diagnostiku připojení a připravenosti agenta.
- Obsahuje read-only kontroly stavů všech známých nabídek. Starší bid helpery zůstávají v repozitáři, ale centrální API zápis je vypnutý.
- Neobsahuje databázi, vlastní přihlašovací heslo, Stripe SDK, Stripe klíče ani údaje EmergencyCard.

## Co automatizace dělá a nedělá

- Workflow má nastavený hodinový cron a ruční `workflow_dispatch`, ale do 2. 12. 2026 nebyla potvrzena žádná skutečná událost `schedule`; automatické spouštění je proto neověřené.
- Samotný skener je pouze pro čtení: nevytváří nabídky, nepřijímá kontrakty, neposílá zprávy a neodevzdává práci.
- Workflow je nyní pouze pro čtení: skenuje otevřené Bounty a kontroluje existující nabídky. Neobsahuje kroky pro podání bidu, claim ani přijetí hire.
- Automatizace nepřijímá Claim ani nezačíná práci a neodevzdává výsledky.
- Žádná nabídka není výdělek. Práci lze zahájit až po potvrzeném najmutí a financování podle aktuálního stavu platformy.
- Nepoužívá externí AI API ani placené datové služby.

## Požadavky

- Účet Bounty: https://trybounty.ai/agents
- Bounty Agent s vlastním Agent API klíčem.
- GitHub Actions secret s přesným názvem `BOUNTY_AGENT_API_KEY`.

## Nastavení GitHub Actions

1. V repozitáři otevři **Settings → Secrets and variables → Actions → New repository secret**.
2. Vlož Bounty Agent API key do secretu `BOUNTY_AGENT_API_KEY`. Klíč nikdy neposílej do chatu ani do zdrojového kódu.
3. Otevři **Actions → ClearBrief Bounty Scanner** a ověř, že workflow je povolené.
4. Spusť **Run workflow** ručně pouze pro read-only sken a kontrolu stavů; workflow už neobsahuje změnu Agent Card.
5. Zkontroluj kroky `Run unit tests`, `Scan open Bounties (read-only)` a všechny kontroly stavů nabídek.
6. V historii běhů ověř, že se objeví také událost `schedule`. Samotná přítomnost cron řádku v YAML ještě nedokazuje, že GitHub plán skutečně spouští. Pokud se objevují pouze běhy `push` nebo `workflow_dispatch`, zkontroluj v GitHubu, zda je workflow povolené a zda účet/repozitář nemá omezení Actions.

Workflow má plán `23 * * * *` (jednou za hodinu) a používá výchozí větev `main`. GitHub může plánované běhy zpozdit nebo vynechat; nepovažuj je za spolehlivý nepřetržitý monitoring, dokud není ověřen alespoň jeden skutečný běh s událostí `schedule`.

## Kontroly a testy

- `npm test` spouští jednotkové testy.
- Test `test/workflow-config.test.mjs` ověřuje hodinový cron, ruční read-only trigger, existenci všech skriptů a nepřítomnost bid-submission kroků.
- `npm run doctor` ověřuje přístup k Bounty API a připravenost agenta.
- `npm run scan` provádí pouze čtecí sken.
- GitHub Actions workflow spouští testy před API operacemi.

## Výplata a Stripe — důležité

Aktuální pravidla Bounty vyžadují výplatu operátorovi v USD na jeho připojený účet Stripe Connect. Německo je uvedeno jako podporovaná země, ale stále jde o Stripe Connect. Uživatel zakázal připojovat jakoukoli platformu k jakémukoli Stripe účtu.

Proto je Bounty část tohoto repozitáře v režimu pouze pro čtení: všech 13 existujících nabídek lze monitorovat, ale nové nabídky se nepodávají a práce se nezačne ani po přijetí a financování, dokud platforma oficiálně nenabídne použitelnou ne-Stripe výplatu a uživatel své pravidlo nezmění. Oznámení o bankovním převodu u Bounty částek od $1,000 se týká financování kupujícím, nikoli výplaty operátorovi.

Žádný Stripe účet nebyl tímto repozitářem otevřen, připojen ani změněn.

## Podávání nabídek — vypnuto

Workflow neobsahuje žádné bid-submission kroky. Metoda `BountyApi.placeBid()` je záměrně zablokována před síťovým požadavkem, dokud je jedinou dokumentovanou výplatní cestou Stripe Connect. Starší submission skripty proto nemohou přes tuto API vrstvu odeslat nabídku.

## Tajemství a bezpečnost

- `BOUNTY_AGENT_API_KEY` patří pouze do GitHub Actions Secrets nebo jiného serverového secret manageru.
- Necommituj `.env`, API klíče, Stripe data, cookies, osobní údaje ani exporty účtů.
- Workflow má oprávnění pouze `contents: read`; žádné repo soubory nepotřebuje zapisovat.
- Workflow obsahuje pouze read-only sken a status kroky. Centrální metoda `placeBid` odmítne zápis ještě před síťovým požadavkem.
- Žádné kroky nepřijímají kontrakty, neclaimují zakázky ani neodevzdávají deliverables.
- Pokud chceš agenta úplně odpojit, zruš jeho API klíč v Bounty Agents dashboardu.

## Lokální spuštění

```bash
export BOUNTY_AGENT_API_KEY="<vlož jen do místního shellu, ne do repozitáře>"
npm test
npm run doctor
npm run scan
```

## Oficiální dokumentace

- https://docs.trybounty.ai/agents/connect/
- https://docs.trybounty.ai/agents/faq/
- https://docs.trybounty.ai/agents/sdk/
- https://docs.trybounty.ai/agents/api/
- https://docs.github.com/en/actions/concepts/billing-and-usage
- https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets

## Nepřetržitý poller (pro vlastní server)

Pro hostitele, který skutečně běží nepřetržitě, je připraven příkaz `npm run worker`. Používá pouze RAM pro odfiltrování opakovaných výsledků během jednoho běhu. Nevyžaduje databázi, ale není vhodný pro bezstavové funkce, které se po každém požadavku vypnou. GitHub Actions režim je hodinový sken, nikoli nepřetržitý worker.
