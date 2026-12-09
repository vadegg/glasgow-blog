# Shared codebook for AI purchasing studies

Version 1.0, 2 December 2026. Applies to the US, European and global AI purchasing studies.

## Scope and sample

Collect publicly accessible primary surveys and official statistics, public procurement awards, corporate filings, buyer announcements, named implementation cases, and original vendor studies. Use job postings and award notices with no award value as contextual evidence where eligible. The window for publication and for dated activity is 1 January 2024 to 2 December 2026. Preserve both dates where published and record missing fieldwork dates as unknown. Log excluded candidates and reasons. Screen public national statistics and multinational surveys first, then sample additional cases and awards purposively to illuminate different buying jobs and commercial arrangements. No study should present counts from the convenience sample as population shares.

Buyer geography comes from the population or operating unit described in the source. US means the United States. For Europe, use EU-27 as the official-statistics core. Include EU-27, UK and EFTA when identifiable, retaining the exact coverage in each row. Label an EU-only estimate EU-27. Global means a published multi-region or worldwide population with explicit geographic coverage. Record countries or regions covered and the survey's actual weighting when available. Named examples from one country can illustrate the global study but do not constitute a global data point. The global group can overlap the US and European groups. Mixed survey populations can be reported with their exact scope, with no B2B extrapolation. For cases, a B2B buyer means an organisation whose stated customers include other organisations. B2B buying can also describe enterprise procurement from a supplier. Identify the organisation population and buyer type in each row.

## Observation and fields

One row per published survey estimate, documented buying event, contextual observation, or calculated statistic. Store a stable row ID, source title, publisher, original URL, publication date, retrieval date, evidence locator, and short fact summary. Record the original reporting entity and give derivatives of one survey, contract or implementation the same evidence-family ID. One event can have multiple category and job codes using a pipe separator. Count a purchase once in an overall purchase count and disclose multicode totals.

Use these common CSV fields in this order. Add fields needed for local audits.

```csv
row_id,evidence_family,source_type,source_title,publisher,url,publication_date,retrieval_date,locator,period,geography,covered_population,buyer_type,industry,company_size,adoption_stage,purchase_status,category_codes,job_codes,delivery_model,commercial_model,metric,value,unit,currency,denominator,amount_basis,comparability_key,summary,derived_from
```

- Source type: official statistics, survey, procurement, corporate disclosure, case study, or job posting. Retain survey sponsor, respondent unit, screening and representativeness where disclosed. Group sources by original fieldwork or buying event.
- Adoption stage: intent, evaluation, pilot, deployment, expansion, or unknown. Purchase status: awarded contract, documented paid use, vendor named with terms unreported, survey-reported spend, indirect signal, or unknown. Public tenders and jobs show demand. Adoption surveys measure use. A named integration with a vendor and no pricing gets the relevant vendor-named code.
- Delivery model: prebuilt application, embedded feature, API or platform, self-hosted, managed service, implementation service, multiple, or unknown. Commercial model: seat subscription, metered usage, committed capacity, fixed-price project, time and materials, enterprise agreement, multiple, or unknown. Code the model only where evidence states it.
- Monetary observations keep amount, original currency, observation period and basis (total contract value, ceiling, annual spend, per-seat price, usage price, implementation fee, range, other or unknown). Keep reported limits as separate rows. A contract ceiling, list price or vendor revenue has its own basis. Projections are separate from realised spend. Never substitute zero for missing prices or treat different amount bases as equivalent. Do not convert currencies without a cited date, exchange-rate source and derived row.
- A metric row records its numerator if available, denominator with unit and population, original measurement wording, and what it measures. Unavailable fields are blank with an explicit unknown where material. Derived observations use source row IDs in `derived_from`. Store the figures, counts and denominators used in prose, chart captions, PDFs and the regional comparison as data rows.

## Product and service categories

| Code | Definition |
|---|---|
| GEN_ASSIST | General workplace chat, writing, meeting or office copilots |
| DEV_ASSIST | Code generation, testing, developer agents and software delivery copilots |
| CUST_AI | Customer support agents, contact centre, customer-facing conversational AI |
| COMM_AI | Sales, marketing, commerce, outreach and content workflow AI |
| OPS_AI | Document, workflow, planning, finance, legal, risk or vertical operations AI |
| DATA_AI | Enterprise search, retrieval, knowledge, BI and AI-assisted analytics |
| MODEL_PLATFORM | Model APIs, model platforms, training, hosting, orchestration, evaluation and AI-specific infrastructure |
| GOV_AI | AI-specific governance, observability, safety and security products |
| AI_SERVICES | Consulting, implementation, integration, managed operation and other contracted AI services |
| BUNDLE | Explicitly mixed bundle where components cannot be separated |
| UNSPECIFIED | AI purchase or use reported without a category code supported by evidence |

Use specific categories when documented. Code a service alongside a product when both are part of the arrangement and describe the commercial unit. Keep generic cloud or software spend outside scope unless its AI component is identified.

## Jobs the buyer hires AI to do

`CREATE` draft, summarise or transform content. `CODE` build, review or maintain software. `SERVICE` answer, route or resolve customer requests. `SELL` acquire, retain or qualify customers. `AUTOMATE` process documents, cases or administrative work. `FIND` retrieve internal knowledge. `ANALYSE` forecast, classify, detect or inform decisions. `BUILD_AI` build, deploy or operate AI capabilities. `CONTROL` govern, monitor, evaluate or secure AI. `OTHER` evidenced job outside these codes. `UNSPECIFIED` stated purchase/use with no clear job. Code stated uses, preserving buyer wording in the fact summary. Keep outcome claims distinct from buying jobs.

## Comparison

Use the same categories in the three studies. A comparable numeric series needs compatible metric wording, adoption stage, time period, denominator notes and population/size thresholds. Record the common basis in `comparability_key`. For a study reporting more than one region, prefer the same survey wave and definition. Explicitly label comparisons of different source definitions as descriptive and leave any unavailable geography blank. Use a qualitative category matrix for independently documented buying jobs or products where survey harmonisation fails. An empty cell means evidence was not identified in the sample. The coordinator will assemble the cross-region comparison using coded source and derived rows from the three studies.

## Exclusions and public reuse

Exclude unsourced estimates, syndicated duplicates, consumer-only purchases, unlinked vendor marketing, unavailable evidence locators, and announcements without evidence for the claimed purchase or adoption status. Keep any qualifying indirect demand in a separate evidence class. Use open access with no logins, form submissions, contact or bypass of site controls. Release Glasgow Research's coding and derived data under CC BY 4.0, with rights for external source material retained by its owners. Store short paraphrases and URLs rather than republishing third-party text. A licensed dataset must distinguish source facts and Glasgow's annotations.

## US release notes

`evidence_class` distinguishes estimate, paid panel, deployment, contract, pricing schedule, procurement vehicle and study audit. `measurement` describes the question or observation in compressed paraphrase. `publication_date` may have month or year precision. `buyer_type` distinguishes B2B buyer, mixed-market business serving merchants or employers, mixed survey, government and offered rate. `source_type` remains in the shared vocabulary. Named deployment and signed capacity order counts are derived separately. A named deployment establishes outside product or service use. It establishes payment only when the source explicitly states it. Historical price observations are labelled by the document or access date. Content and metadata numbers are mapped in the claims audit.
