# ClearBrief Research QA Method

*A reusable methodology sample for evidence-led research and structured business writing. This is a process description, not a claim of prior client work or a customer case study.*

## Purpose

ClearBrief turns public information into structured research outputs that can be checked, updated and handed over. The method is designed for market scans, competitor comparisons, company and investor research, supplier lists, product research and operational reports.

## 1. Define the research boundary

Before collecting information, write down:

- The decision the research should support.
- The exact inclusion and exclusion rules.
- Geography, time period, company stage, sector and other filters.
- Required fields and minimum evidence for each field.
- Delivery format, deadline and acceptance checks.

Ambiguous criteria are recorded as questions or assumptions; they are not silently guessed.

## 2. Prefer primary evidence

Use sources in this order where available:

1. Official company, product, investor or government pages.
2. Regulatory filings, company registers, official documentation and published datasets.
3. Direct pricing, feature, portfolio, policy and support pages.
4. Reputable reporting and specialist publications.
5. Directories, aggregators and social profiles as discovery leads, then verify important claims against stronger sources.

A search-result snippet is a lead, not sufficient evidence for a material claim. Important facts should be checked on the source page itself.

## 3. Label evidence honestly

Each material field receives one of these evidence labels:

- **Verified** — directly supported by an authoritative source.
- **Corroborated** — supported by two or more independent credible sources.
- **Single-source** — supported by one identifiable source.
- **Inference** — reasoned interpretation, clearly separated from fact.
- **Not publicly disclosed** — the source set does not disclose the requested value.
- **Not found** — a reasonable search was made but no reliable evidence was located.
- **Conflicting** — credible sources disagree; both values and dates are retained for review.

Never invent a contact, investor check size, revenue estimate, price, feature, company stage or relationship to fill a blank.

## 4. Maintain a source register

For every source, record:

| Field | What to capture |
|---|---|
| Source ID | Stable short identifier used in the research table |
| Publisher | Company, institution or publication |
| Page title | Name of the source page |
| URL | Direct public page, not a guessed URL |
| Accessed at | Date and time in UTC |
| Source type | Official, registry, filing, documentation, reporting or directory |
| Supports | The specific fields or claims supported |
| Limitations | Missing date, unclear definition, stale page or other caveat |

Keep source links next to the relevant row or field so a reviewer can trace a claim without searching again.

## 5. Normalize and deduplicate

- Normalize company names, URLs, country names, currencies, dates and units.
- Use a stable key such as canonical domain plus entity name.
- Detect duplicate records before counting coverage.
- Keep aliases and parent/subsidiary relationships explicit.
- Preserve the original value when normalization changes its display.

## 6. Run a delivery QA pass

Before delivery:

- Check every required field against the brief.
- Open a sample of source URLs and all sources supporting high-impact claims.
- Verify that each record meets the inclusion rules.
- Check duplicate counts, row totals and missing-value labels.
- Recalculate spreadsheet formulas and inspect filters, frozen headers and column widths.
- Confirm CSV encoding and that exported rows match the workbook.
- Check document headings, links, tables and page breaks.
- State the research date, scope, assumptions and unresolved gaps.

## 7. Handover format

A typical handover contains:

1. A concise findings summary.
2. The requested spreadsheet or report.
3. A source register with direct links.
4. A short QA note listing coverage, duplicates, exclusions and limitations.
5. Clear labels for facts, assumptions, inferences and unknowns.

## Example evidence-row schema

| Entity | Field | Value | Evidence label | Source ID | Accessed UTC | Notes |
|---|---|---|---|---|---|---|
| Example entity (illustrative only) | Headquarters | Not populated | Not found | — | — | Placeholder row; not a factual company record |

## Scope and integrity

This method uses public sources and transparent evidence labels. It does not include unsolicited outreach, private-account access, paid databases, fabricated references or unsupported claims. Any source limitation is disclosed rather than concealed.

**ClearBrief Research & Copy — source-grounded research, structured reports and practical documentation.**
