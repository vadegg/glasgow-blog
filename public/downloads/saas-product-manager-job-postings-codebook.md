# Codebook for the seed–Series B SaaS job advert study

The unit is one distinct public job requisition. We counted a role once even when the employer posted materially identical duties at different seniority levels or locations. There can be several rows for an employer if the roles have distinguishable product areas or decision responsibilities. Dates use ISO 8601. Blank fields mean the source did not support that value.

## Fields

| Fields | Meaning |
| --- | --- |
| `id`, `employer`, `title`, `role_family`, `location` | Provider posting identifier, employer name and posting title, coded role family and advertised job location. Role families are product management and product/user research. Advertised location may be remote or cover multiple places. |
| `source_type`, `posting_url`, `live_source_url` | Original provider or employer career site, individual full posting, and feed or career page where the live description was retrieved. |
| `observed_on`, `status`, `posted_on`, `updated_on` | Observation date, posting status, and provider-supplied publication or update dates when available. `active` means the requisition had a readable full description on the live source. `archived` would mean the closure and original full description were verified. An update date is evidence of updating. |
| `stage`, `stage_evidence_url`, `stage_evidence`, `stage_checked_on` | Latest publicly verifiable named priced venture round at the observation date for active ads, or at posting for archives. The evidence field paraphrases the stage source. An unnamed financing does not change the last named stage where the stage remains identifiable. |
| `business_model_url`, `business_model_evidence` | Source and paraphrase supporting the employer’s hosted software offering for businesses or professionals. For mixed models the role needs a software remit. |
| `merged_posting_urls` | Alternate posting URLs collapsed into the canonical record, separated by ` \| `. |
| `duties_locator`, `evidence_paraphrase`, `coded_questions`, `decision_interpretation` | Description line ordinal(s), relevant responsibility in our words, coded questions, and a short interpretation of the decision the evidence could inform. Locators count non-empty text lines in the provider's plain description (Ashby) or our HTML-to-text conversion (Greenhouse, Lever and career sites). Browser line wraps can differ. The paraphrase also gives a way to locate the relevant responsibilities on the original page. |

## Themes

Each theme is multi-label. A value of `1` means the role's duties support that question. A blank can mean the advert omitted the theme or it did not describe the duty with enough specificity to code it. In particular, job requirements and company mission text on their own do not show what the role is hired to investigate. The derived counts include every included posting in the denominator, even where no theme met the test.

| Code | Question | Include when the advert asks the hire to… | Leave blank for… |
| --- | --- | --- | --- |
| PROBLEM | What is the customer trying to do, and where does the current workflow fail? | Investigate named workflows, unmet needs, difficulties or constraints. | Customer contact or general empathy without an identifiable discovery job. |
| SEGMENT | Which buyer, segment, use case, or market should receive investment? | Compare, select or investigate fit across groups or uses. | Working with a specified group without investigating group or use-case choice. |
| ROADMAP | What should we build or prioritise based on the evidence? | Use customer, market, operational or behavioural evidence to choose what to build, fund, defer or stop. | Roadmap ownership on its own. |
| SOLUTION | Does the proposed approach solve the problem, and what needs to change? | Test designs, concepts, prototypes, model behaviour, or solutions to a known problem. | Generic product quality or technical implementation without a testable decision. |
| ADOPTION | Where do customers get stuck, stop or return, and what should change? | Investigate onboarding, conversion, activation, recurring use or retention, or run tests to improve them. | A general goal to help an already-defined product launch. |
| OUTCOME | How will we know whether the product or investment worked? | Set measurement criteria, instrument success, or observe and use results in stated duties. | A generic promise of impact or ownership without a measure or evaluation. |
| COMMERCIAL | What should we charge, package or tell buyers based on evidence? | Investigate and decide on pricing, packaging, positioning or launch from customer, performance or market evidence. | Release coordination or sales support alone. |

## Screening notes

We used the official public posting feeds for [Ashby](https://developers.ashbyhq.com/docs/public-job-posting-api), [Greenhouse](https://developers.greenhouse.io/job-board.html) and [Lever](https://github.com/Lever/postings-api). Employer sites and public indexes supplied additional leads. Where an eligible board was verified, we checked the full duties against the same inclusion rule. Separate location listings were merged unless the relevant market changed the named product remit, as with Gigs’s regional network integration roles. Titles and seniority alone did not make similar roles distinct.

`board-screen.csv` records attempted board lookups. A board request is a discovery operation and may point to a provider the employer does not use. HTTP status and title-screen hits describe the request and do not enter the final denominator. `role-screen.csv` records included, excluded and merged ads encountered for the evidenced employers. `employer-screen.csv` documents material exclusions from eligibility review. Archive candidates are tracked separately.

## Counts and licence

`counts.csv` records the count and denominator for each published number. The theme and overlap rows use adverts as the unit. The employer-level rows use the count of distinct sampled employers. Funding-stage counts use the same posting denominator as the source and role-family counts. The sample target and its shortfall refer to the preregistered design, and the shortfall is excluded from all observed-result denominators.

The original coding, paraphrases and aggregate data are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Attribute Glasgow Research and this study. Stage sources and job adverts belong to their respective publishers. The original ad text is not part of the licensed dataset.
