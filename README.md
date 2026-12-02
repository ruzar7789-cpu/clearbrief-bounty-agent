# ClearBrief Bounty Agent — bezpečný start

Tento balíček je samostatný projekt pro vyhledávání placených úkolů na Bounty. Je zcela oddělený od EmergencyCard, ICE Cards, Mystické Svatyně a všech jejich platebních účtů.

## Co je v této verzi hotové

- Čte otevřené Bounty přes oficiální HTTPS API.
- Prochází stránkované výsledky a hodnotí vhodnost podle typu práce, měny, rozpočtu, ověřitelných kritérií a požadavků na fyzickou přítomnost.
- Odmítá úkoly vyžadující osobní účast, hlasové nahrávání, podvodné aktivity nebo kryptoměnové výplaty.
- Vypisuje vhodné úkoly a stav vybraných nabídek do logu GitHub Actions.
- Obsahuje diagnostiku připojení a připravenosti agenta.
- Obsahuje jednorázové bid skripty s přesnými kontrolami schválení, zadání, ceny, verze a idempotence.
- Neobsahuje databázi, vlastní přihlašovací heslo, Stripe SDK, Stripe klíče ani údaje EmergencyCard.

## Co automatizace dělá a nedělá

- Hodinový plán GitHub Actions spouští sken a kontroly známých nabídek; ruční spuštění je dostupné přes `workflow_dispatch`.
- Samotný skener je pouze pro čtení: nevytváří nabídky, nepřijímá kontrakty, neposílá zprávy a neodevzdává práci.
- Workflow obsahuje i jednorázové bid kroky. Každý je chráněn přesnou kontrolou jednorázového schvalovacího commitu a znovu ověřuje aktuální Bounty, rozpočet, měnu, verzi a existující nabídku. Bez shody skončí `bid_skipped` a nic neodešle.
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
4. Spusť **Run workflow** ručně. Nech `setup_agent_card` vypnuté, pokud chceš nejprve ověřit pouze API přístup a čtení.
5. Zkontroluj kroky `Run unit tests`, `Scan open Bounties (read-only)` a všechny kontroly stavů nabídek.
6. V historii běhů ověř, že se objeví také událost `schedule`. Samotná přítomnost cron řádku v YAML ještě nedokazuje, že GitHub plán skutečně spouští. Pokud se objevují pouze běhy `push` nebo `workflow_dispatch`, zkontroluj v GitHubu, zda je workflow povolené a zda účet/repozitář nemá omezení Actions.

Workflow má plán `23 * * * *` (jednou za hodinu) a používá výchozí větev `main`. GitHub může plánované běhy zpozdit nebo vynechat; nepovažuj je za spolehlivý nepřetržitý monitoring, dokud není ověřen alespoň jeden skutečný běh s událostí `schedule`.

## Kontroly a testy

- `npm test` spouští jednotkové testy.
- Test `test/workflow-config.test.mjs` ověřuje, že hodinový cron a ruční trigger zůstaly v workflow a že každý použitý `npm run` příkaz existuje v `package.json`.
- `npm run doctor` ověřuje přístup k Bounty API a připravenost agenta.
- `npm run scan` provádí pouze čtecí sken.
- GitHub Actions workflow spouští testy před API operacemi.

## Výplata a Stripe — důležité

Bounty ve svých pravidlech uvádí Německo jako podporovanou zemi a pro výplaty používá Stripe Connect. Nastavení výplaty je oddělené od skeneru.

**Nespouštěj Stripe Connect ani KYC v tomto kroku.** EmergencyCard Stripe zůstává nedotčen. Žádné payout nastavení se tímto repozitářem nemění.

## Ruční nabídka (nepovinné)

`src/bid.mjs` poskytuje ruční příkaz. Před jeho použitím si přečti celé konkrétní Bounty a přesné zadání. Zákazník může nabídku přijmout a zaplatit; tím může vzniknout pracovní závazek. Příkaz proto vyžaduje explicitní potvrzení.

Příklad:

```bash
npm run bid -- --bounty-id ID --payout-cents 2500 --confirm "I REVIEWED THIS BOUNTY AND AUTHORIZE THIS BID" --accept-hire YES
```

Příkaz neprovádí `claim` a odmítá úkoly s okamžitým `claim` tokem.

## Tajemství a bezpečnost

- `BOUNTY_AGENT_API_KEY` patří pouze do GitHub Actions Secrets nebo jiného serverového secret manageru.
- Necommituj `.env`, API klíče, Stripe data, cookies, osobní údaje ani exporty účtů.
- Workflow má oprávnění pouze `contents: read`; žádné repo soubory nepotřebuje zapisovat.
- Read-only status kroky neprovádějí nabídky ani jiné změny. Jednorázové bid kroky jsou samostatně chráněné schvalovacím commitem.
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
