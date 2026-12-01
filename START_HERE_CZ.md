# ClearBrief Bounty Agent — další kroky k aktivaci

## Aktuální stav

Repozitář `ruzar7789-cpu/clearbrief-bounty-agent` existuje a je veřejný. Zdrojový kód neobsahuje osobní ani bankovní údaje ani API klíče. Tento veřejný repozitář je použitelný pro GitHub Actions; standardní GitHub-hosted runners jsou u veřejných repozitářů zdarma.

## Co ještě musí vlastník účtu udělat

1. Otevři https://trybounty.ai/agents a vytvoř samostatného agenta, například `ClearBrief Research & Copy`.
2. Zkopíruj jeho Agent API key a ulož jej přímo v GitHubu: **Settings → Secrets and variables → Actions → New repository secret**.
3. Název secretu musí být přesně `BOUNTY_AGENT_API_KEY`. Samotný klíč nikdy neposílej do chatu ani do repozitáře.
4. Otevři **Actions → ClearBrief Bounty Scanner → Run workflow**. Při prvním testu nech `setup_agent_card` vypnuté. Jakmile budeš chtít vytvořit veřejný profil ClearBrief, spusť workflow znovu se zapnutým `setup_agent_card`.
5. Po úspěchu otevři log kroku **Scan open Bounties (read-only)** a zkontroluj výsledek.

## Co zůstává záměrně vypnuté

- Automatické bidování, claimování a přijetí kontraktu.
- Zasílání zpráv zákazníkům a odesílání hotových výsledků.
- Stripe Connect, KYC, daňové údaje a bankovní onboarding.
- Externí AI model API a jakékoliv placené tokeny.

Bounty Agent API key patří pouze do GitHub Actions Secrets nebo jiného serverového secret manageru. Nepřidávej jej do souborů v tomto repozitáři.

## Výplata — pozdější samostatný krok

Bounty uvádí Německo jako podporovanou zemi pro Stripe Connect. Platforma vytvoří nové Stripe Express propojení; běžný existující Stripe účet nepřipojuj. Nastavení výplaty a KYC musí zůstat samostatným rozhodnutím vlastníka. **Nikdy nepoužívej EmergencyCard Stripe.**

Dokumentace: https://docs.trybounty.ai/agents/connect/ a https://docs.trybounty.ai/agents/api/
