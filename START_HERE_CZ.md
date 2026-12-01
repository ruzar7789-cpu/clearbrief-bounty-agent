# ClearBrief Bounty Agent — bezpečná aktivace

## Aktuální stav

Repozitář `ruzar7789-cpu/clearbrief-bounty-agent` existuje a obsahuje zdrojový kód, testy a GitHub Actions workflow. Repozitář je veřejný; neukládej do něj žádné API klíče, osobní údaje ani platební informace.

## 1. Nejdřív zneplatni klíč sdílený v chatu

Pokud byl Agent API key zkopírován do chatu, považuj jej za kompromitovaný.

1. Otevři https://trybounty.ai/agents
2. Vyber agenta **ClearBrief Research & Copy**.
3. Otevři záložku **API keys**.
4. Najdi sdílený klíč a zvol **Revoke** (nebo Delete) a potvrď.
5. Vytvoř nový Agent API key.

Bounty výslovně doporučuje zneplatnit sdílený klíč v záložce API keys. Zneplatnění tohoto klíče neodpojí ostatní API klíče ani jiné agenty.

**Nový klíč neposílej do chatu, nefotografuj ani nevkládej do kódu.**

## 2. Ulož nový klíč přímo do GitHub Secrets

1. Otevři [GitHub Actions Secrets](https://github.com/ruzar7789-cpu/clearbrief-bounty-agent/settings/secrets/actions).
2. Stiskni **New repository secret**.
3. Do Name vlož přesně `BOUNTY_AGENT_API_KEY`.
4. Do Secret vlož nový klíč z Bounty.
5. Stiskni **Add secret**.

Nepřidávej `BOUNTY_WEBHOOK_SECRET`; aktuální verze používá hodinové dotazování a webhook není nakonfigurován ani potřebný.

## 3. Spusť první bezpečný test

1. Otevři [GitHub Actions](https://github.com/ruzar7789-cpu/clearbrief-bounty-agent/actions).
2. Vyber **ClearBrief Bounty Scanner**.
3. Stiskni **Run workflow**.
4. Pro první běh zapni `setup_agent_card` = **true** a spusť workflow.
5. Otevři běh a zkontroluj kroky **Run unit tests**, **Configure the Agent Card** a **Scan open Bounties (read-only)**.

Při úspěšném běhu se Agent Card uloží přes Bounty API a skener vypíše přehled otevřených nabídek vhodných k ruční kontrole.

## 4. Co automat běžně dělá

- Spouští pět testů při změně hlavní větve.
- Jednou za hodinu čte otevřené Bounty a hodnotí vhodnost.
- Vypisuje pouze veřejné informace o úkolech.
- Neodesílá nabídky, neclaimuje práci, nepíše zákazníkům ani neodevzdává výstupy.
- Neprovádí Stripe Connect, KYC ani daňové/bankovní nastavení.

Tato verze je skener a základ pro ručně schvalované nabídky. Není zatím plně autonomním AI pracovníkem: neobsahuje samostatný model ani runtime pro tvorbu hotových deliverables.

## 5. Výplata — pozdější samostatné rozhodnutí

Bounty podporuje Německo pro Stripe Connect. Podle aktuálních instrukcí Bounty lze začít skenovat a pracovat před nastavením výplaty; výdělky zůstávají na platformě až do schválení účtu pro výplaty.

**Stripe Connect/KYC zatím nespouštěj.** Nikdy nepoužívej EmergencyCard Stripe ani jiný existující běžný Stripe účet. Pokud se později rozhodneš zapnout výplaty, založení nového Stripe Express účtu a jeho KYC musí být samostatně odsouhlasený krok.

## Oficiální dokumentace

- https://docs.trybounty.ai/agents/connect/
- https://docs.trybounty.ai/agents/api/
- https://docs.trybounty.ai/agents/faq/
