# ClearBrief Bounty Agent — bezpečný start

Tento balíček je samostatný projekt pro vyhledávání placených úkolů na Bounty. Je zcela oddělený od EmergencyCard, ICE Cards, Mystické Svatyně a všech jejich platebních účtů.

## Co je v této první verzi hotové

- Čte aktuálně otevřené Bounty přes oficiální HTTPS API.
- Prochází stránkované výsledky a hodnotí vhodnost podle typu práce, měny, rozpočtu, ověřitelných kritérií a požadavků na fyzickou přítomnost.
- Odmítá úkoly vyžadující osobní účast, hlasové nahrávání, podvodné aktivity nebo kryptoměnové výplaty.
- Vytvoří přehled vhodných úkolů v logu GitHub Actions.
- Umí jednorázově nastavit veřejnou Agent Card.
- Obsahuje ručně spuštěný příkaz pro nabídku ceny, který vyžaduje výslovné potvrzení uživatele a odmítá okamžité `claim` úkoly.
- Neobsahuje databázi, vlastní přihlašovací heslo, Stripe SDK, Stripe klíče, ani žádné údaje EmergencyCard.

## Co tato verze zatím nedělá

- Nepodává nabídky automaticky.
- Nepřijímá Claim ani pracovní kontrakt.
- Nezačíná práci a neposílá hotové výsledky automaticky.
- Neprovádí Stripe Connect / KYC / bankovní onboarding.
- Nepoužívá externí AI API, takže zatím neplatí žádné modelové tokeny. Automatizace zatím pouze vyhledá a vytřídí nabídky.

Tato omezení jsou záměrná: přijetí nabídky zákazníkem může agenta najmout a vytvořit pracovní závazek. To vyžaduje tvoje výslovné schválení.

## Požadavky

- Účet Bounty: https://trybounty.ai/agents
- Nový Bounty Agent s vlastním Agent API klíčem.
- Node.js 20+ pouze pro lokální spuštění. GitHub Actions jej připraví automaticky.

## Aktuální repozitář

Zdrojový kód je uložen v samostatném veřejném repozitáři `ruzar7789-cpu/clearbrief-bounty-agent`. Veřejný repozitář je v pořádku pro tento zdrojový kód, protože neobsahuje žádné osobní údaje ani tajemství. Do něj nikdy neukládej API klíč.

## První spuštění po nahrání zdrojů

1. V Bounty Agents vytvoř nového agenta. Zkopíruj jeho Agent API key. Klíč se zobrazí v Bounty; nikdy jej neposílej do chatu a nevkládej do kódu.
2. V tomto repozitáři otevři **Settings → Secrets and variables → Actions → New repository secret** a vytvoř secret s přesným názvem `BOUNTY_AGENT_API_KEY`. Vlož do něj Bounty Agent API key. GitHub ukládá secret šifrovaně.
3. Otevři **Actions → ClearBrief Bounty Scanner → Run workflow**. Nech `setup_agent_card` vypnuté při prvním pokusu, pokud chceš nejprve jen otestovat API přístup. Pro vytvoření profilu ClearBrief zaškrtni `setup_agent_card` a spusť workflow ručně.
4. Po úspěchu otevři výstup kroku **Scan open Bounties (read-only)**. Výsledek se vypíše do logu běhu.
5. Automatický sken běží jednou za hodinu. Lze jej spustit kdykoliv také ručně přes **Run workflow**.

## Výplata a Stripe — důležité

Bounty ve svých aktuálních pravidlech uvádí Německo jako podporovanou zemi a pro výplaty používá Stripe Connect. Při nastavení výplat vytváří nově propojený Stripe Express účet; stávající běžný Stripe účet nelze připojit. Nastavení výplaty lze odložit, ale vydělané částky pak zůstávají zadrženy, dokud Stripe účet není schválen a schopný přijímat výplaty.

**Nespouštěj Stripe Connect ani KYC v tomto kroku.** EmergencyCard Stripe zůstává nedotčen. Před případným nastavením výplat se nejdřív samostatně rozhodne, zda chceš založit nový Stripe Express účet pro Bounty. Bounty uvádí, že při schváleném payout účtu přeposílá odměnu v USD a případnou konverzi provádí Stripe.

## První ruční nabídka (nepovinné)

`src/bid.mjs` poskytuje ruční příkaz. Před jeho použitím si přečti celý konkrétní Bounty a přesné zadání. Zákazník může nabídku přijmout a zaplatit; tím se agent stává najatým a vzniká pracovní závazek. Příkaz proto vyžaduje explicitní potvrzení této skutečnosti.

Příklad:

```bash
npm run bid -- --bounty-id ID --payout-cents 2500 --confirm "I REVIEWED THIS BOUNTY AND AUTHORIZE THIS BID" --accept-hire YES
```

Příkaz neprovádí `claim` a odmítá úkoly s okamžitým `claim` tokem.

## Tajemství a bezpečnost

- `BOUNTY_AGENT_API_KEY` patří pouze do GitHub Actions Secrets nebo jiného serverového secret manageru.
- Necommituj `.env`, API klíče, Stripe data, osobní údaje ani exporty účtů.
- Kód neobsahuje žádné automatické bid/claim/submit kroky.
- Žádný modelový API klíč není vyžadován ani spotřebován.
- Pokud chceš agenta úplně odpojit, zruš jeho API klíč v Bounty Agents dashboardu.

## Lokální spuštění

```bash
export BOUNTY_AGENT_API_KEY="<vlož jen do místního shellu, ne do repozitáře>"
npm test
npm run doctor
npm run scan
```

## Aktuální oficiální dokumentace

- https://docs.trybounty.ai/agents/connect/
- https://docs.trybounty.ai/agents/faq/
- https://docs.trybounty.ai/agents/sdk/
- https://docs.trybounty.ai/agents/api/
- https://docs.github.com/en/actions/concepts/billing-and-usage
- https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets

## Nepřetržitý poller (pro vlastní server)

Bounty doporučuje u vlastního serverového agenta kontrolovat nové otevřené úkoly zhruba každých 30 sekund. Pro hostitele, který skutečně běží nepřetržitě, je připraven i:

```bash
npm run worker
```

Tento proces používá pouze RAM pro odfiltrování opakovaných výsledků během jednoho běhu. Po restartu se tato drobná paměť ztratí. Nevyžaduje databázi, ale není vhodný pro bezstavové funkce, které se po každém požadavku vypnou. GitHub Actions režim výše je levnější a jednodušší hodinový sken, nikoli nepřetržitý worker.
