# Codebook | US buyer hesitation

The **observations.csv** file contains one adjudicated source entry per row. The eligible analytic sample is the subset with disposition `hesitation`, `evaluation` or `adoption`. The planned target applies to eligible discussions and standalone reviews. Direct buyer statements add evidence on organisational approval decisions outside that target. The stricter question uses the subset marked `strict target`. Counts and denominators are in **metrics.csv**. **supplier-evidence.csv** links public records used to check specific supplier entities.

## Observation fields

| Column | Meaning |
| --- | --- |
| item_id, source, source_type | Stable locator ID, source group and entry format. The screening record includes public discussions, standalone reviews and direct organisational statements or official notices. |
| date, source_url, thread_url | Source posting date, entry locator and enclosing page. For an undated current organisational guide, the date is when the rule was observed and the discovery field records this. A standalone review's entry URL adds an anchor to its containing page. |
| seed_route | API or direct discovery seeds that returned the entry. Shared or repeated seeds are retained on one row. |
| disposition | `hesitation` = observed alternative search due to a drawback, additional due diligence, live eligibility condition, exclusion, decision delay or commitment change. `evaluation` = current evaluation without an observed reason to pause or exclude. `adoption` = reported commitment without observed hesitation. `post_purchase_only` = existing user described friction or implementation without procurement or renewal consequence. `uncertain` = scope, authorship, service model or business context has a material gap. `excluded` = out of scope. `duplicate` would identify a repeated procurement episode. |
| buyer_location | `us` or `non-us` when the author establishes an organisational procurement location; `unknown` when the account omits it or gives only proxy indicators. Excluded and uncertain rows may retain a contextual or served-market location for screening transparency. |
| supplier_focal, named_products | First relevant commercial service mentioned by the coder for the episode and named comparisons. Multiple services are separated by a semicolon. A named alternative does not establish that it caused the decision. |
| supplier_location | `us` or `non-us` with contemporaneous evidence of the focal supplier's contracting entity or operating headquarters. `mixed` indicates multiple possible companies or market routes, `unverified` indicates a named vendor without adequate country evidence, and `unnamed` indicates no named vendor. |
| supplier_entity, supplier_evidence, supplier_source_url | Name, original paraphrase of supporting evidence and locator of legal or company source. For `mixed`, these describe the unresolved commercial route. |
| geography_affected_decision | `yes` for explicitly cited jurisdiction, hosting region, availability or other cross-border condition linked to an observed action or constraint. For current-use reports it records linked operational geography without implying hesitation. `no` when the observed friction or purchasing motivation described is non-geographic. `unclear` if link is missing or ambiguous. `na` for excluded entries. |
| primary_reason | Dominant reason stated in source. Labels are in the next table. Codes outside the eligible sample describe the screening context and are excluded from reason counts. |
| secondary_reasons | Other stated factors retained where relevant to interpretation; blanks do not imply their absence. |
| analysis_group | `strict target` requires eligible hesitation, a US buyer, a confirmed non-US focal supplier and a geographic reason tied to the same decision. `reverse direction` requires a confirmed non-US buyer, a confirmed US focal supplier and an explicit geographic condition. `geographic comparator or unresolved direction` is a geographic hesitation with missing or different direction. `non-geographic hesitation` is explained by a stated operational or product reason. Other eligible rows are `broader buyer context`. |
| duplicate_of | Canonical item ID for a repeat procurement episode. Search duplicates removed at ingestion have no second row. Duplicate checks used IDs, permalinks and case notes, and reviewed near-identical Stack Exchange requests from the same public account. |
| evidence_paraphrase | Independent coder's original paraphrase of the action, rationale or reason for excluding the entry. No author names, raw quotations or private identifiers are exported. |

| Reason | What qualifies |
| --- | --- |
| legal | Contract, governing law, regulatory or signed customer obligation |
| data | Hosting location, residency, transfers or processing territory |
| procurement | Screening, security approval, confidentiality, local availability or acceptable delivery model |
| support | Access to support, coverage or language |
| billing | Payment methods, local payroll or tax treatment, currency or invoices |
| trust | Track record, confidence or ownership concern without a more specific coded ground |
| feature | Workflow, usability, integrations or required capabilities |
| price | Price level, per-seat terms or budget |
| technical | Performance, reliability or upkeep |
| other, unclear | Other stated reason or indeterminate reason |

## Reading the numbers

The unit is the source entry. The eligible subset is the denominator for buyer-location and supplier-location counts. The reason and geography counts use the hesitation rows. The strict cases describe approval decisions about the same supplier. The counts describe the coded sample, with unknown buyer, supplier and episode properties made visible.

## Licence

Glasgow Research licenses its original classifications, data arrangement, calculations and paraphrases under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). Attribute Glasgow Research and identify modifications. Linked original texts and vendor documents retain their respective licences and terms. Stack Exchange is the source of the Stack Exchange entries. Original Stack Exchange content is available under the [applicable CC BY-SA licence](https://stackoverflow.com/help/licensing). This data licence does not cover third-party text or the Glasgow Research identity assets.
