---
title: "Kano Model for Feature Prioritisation: Practical Guide"
description: "Use the Kano model to assess customer satisfaction, compare competing features and make roadmap decisions that also account for strategy, cost and confidence."
pubDate: 2026-11-30
updatedDate: 2026-11-30
readingTime: 8
slug: "kano-model-feature-prioritisation"
author: "Vadim Glazkov"
authorSlug: "vadim"
category: "Research"
hub: "insight-to-impact"
draft: false
heroImageAlt: "Kano feature prioritisation matrix combining customer satisfaction categories with strategy, effort, confidence and roadmap decisions"
tags:
  - "opportunity prioritisation"
  - "Kano model example"
  - "Kano survey questions"
  - "Kano analysis"
  - "feature prioritisation methods"
---
## What the Kano model contributes to feature prioritisation

The **Kano model for feature prioritisation** identifies how a feature’s presence and absence may affect customer satisfaction. It does not calculate business priority or generate a roadmap on its own.

Use it when you have several understandable, customer-facing concepts and need to distinguish basics that prevent dissatisfaction from improvements that raise satisfaction or create unexpected value. The original Kano work proposed a two-dimensional view of quality rather than treating every improvement as equally valuable on one scale ([The Japanese Society for Quality Control](https://www.jstage.jst.go.jp/article/quality/14/2/14_KJ00002952366/_article)).

The output should be a defensible shortlist: what to protect, build, validate, defer or reject. Kano is one input in [turning insight into impact](/blog/insight-to-impact/). Teams still need to weigh strategy, cost, risk, compliance and dependencies.

## Kano model categories and what they mean

Kano model categories describe different satisfaction patterns.

| Category | Meaning |
|---|---|
| Must-be (M) | An expected basic. Its absence causes dissatisfaction; providing it may only prevent complaints. |
| One-dimensional or Performance (O) | Satisfaction rises as performance improves and falls as it worsens. |
| Attractive (A) | Unexpected value. Its presence can delight, while its absence is usually tolerated. |
| Indifferent (I) | The feature makes little difference to reported satisfaction. |
| Reverse (R) | Some respondents would prefer the feature not to exist. |
| Questionable (Q) | An inconsistent response, often indicating misunderstanding, unclear wording or poor response quality. |

This asymmetry matters. A reliable export may be a Must-be: people expect it to work but rarely celebrate it. A useful automation may be Attractive until it becomes familiar.

Categories can differ by segment and change as expectations evolve. Do not treat every Must-be as an automatic predecessor to every Performance or Attractive feature. A credible unmet basic needs attention, but regulation, current performance, segment relevance and delivery constraints still affect the decision.

## Start with the roadmap decision, features and audience

Write the decision before drafting the survey. For example: “Select which account-administration improvements enter the next discovery and delivery tranche.”

Include only concepts respondents can understand and assess independently. Split bundles such as “better permissions, reporting and automation” into separate concepts. Exclude internal technical work unless users can assess its direct effect. A database migration may be essential, but Kano is not the evidence source for prioritising it.

Define whose views could change the decision: daily administrators, occasional users, procurement stakeholders, prospects or accounts with complex permissions. Predefine meaningful segments before fieldwork, rather than searching for a convenient explanation after analysis.

Describe each feature using consistent context, behaviour and user value. Use neutral language. GitLab’s published procedure also recommends simple, neutral descriptions to reduce bias ([GitLab Handbook](https://handbook.gitlab.com/handbook/upstream-studios/experience-research/kano-model/)).

Before analysis, agree which evidence will sit alongside the Kano results:

- Strategic objective and target segment
- Capacity and delivery effort
- Compliance or commercial requirements
- Technical dependencies and sequencing constraints
- Confidence in the underlying research

This is part of a sound [product discovery process](/blog/product-discovery/), not a substitute for it.

## Design the paired Kano survey questions

For each feature, ask a functional and dysfunctional question:

- Functional: “How would you feel if this feature were present?”
- Dysfunctional: “How would you feel if this feature were absent?”

Use the same five answers for both: Like, Expect, Neutral, Can tolerate and Dislike. The established method uses paired questions, a five-response set and an evaluation table ([Technovation](https://hinterhuber.com/wp-content/uploads/2021/04/New_product_development_Kano_cust_satisfaction_HH_TN_1998.pdf)).

**Good paired example**

Feature: “Administrators can assign a time-limited role that expires on a selected date.”

- How would you feel if administrators could assign time-limited roles?
- How would you feel if administrators could not assign time-limited roles?

**Leading, double-barrelled version**

“Would you like an intelligent, time-saving permissions system that assigns secure roles and prevents costly mistakes?”

This combines several capabilities and assumes benefits. Rewrite it as one observable capability.

Keep each pair together, randomise feature blocks where practical, and pilot comprehension with people similar to the intended audience. For fieldwork, cleaning and feature-level interpretation, see [run and analyse a Kano survey](https://blog.glasgow.works/blog/kano-survey-feature-prioritisation/).

## Classify responses and calculate Kano evidence

Map each functional–dysfunctional pair through the standard evaluation matrix.

| Functional \ Dysfunctional | Like | Expect | Neutral | Can tolerate | Dislike |
|---|---:|---:|---:|---:|---:|
| Like | Q | A | A | A | O |
| Expect | R | I | I | I | M |
| Neutral | R | I | I | I | M |
| Can tolerate | R | I | I | I | M |
| Dislike | R | R | R | R | Q |

For every feature, report the full distribution of Attractive, Performance, Must-be, Indifferent, Reverse and Questionable responses. Report the modal category and runner-up category. The category-strength gap is the percentage-point difference between them. A result of 34% Performance and 32% Attractive is ambiguous, not a confident Performance finding.

Calculate these satisfaction coefficients using valid A, O, M and I responses:

- Better = `(A + O) / (A + O + M + I)`
- Worse = `-(O + M) / (A + O + M + I)`

Better describes the direction and relative strength of satisfaction when the feature is present. Worse describes relative dissatisfaction when it is absent. Keep Reverse and Questionable responses visible but exclude them from these denominators.

Neither coefficient is demand probability, revenue, willingness to pay or implementation priority. Repeat the analysis for predefined segments when the bases support useful interpretation.

## Interpret mixed results without false precision

A narrow category-strength gap signals ambiguity. Do not force a crisp label because a spreadsheet requires one.

Inspect Reverse and Questionable rates before acting. A high Reverse rate may identify a polarising feature or a feature that suits only one role. Questionable responses can point to unclear wording, a difficult concept or poor-quality completion.

A blended result can conceal conflicting segment reactions. For example, administrators may regard an approval workflow as Performance, while occasional contributors may find it Indifferent or Reverse because it adds friction. Report bases, exclusions and distributions before treating such a difference as actionable.

A 2022 empirical review raised concerns about Kano question quality, validity, scoring and category stability, including a warning that assignments may be unreliable in small samples ([Google Research](https://research.google/pubs/kano-analysis-a-critical-survey-science-review/)). The review’s reference to samples below 200 is a caution, not a universal minimum. Set the required base from decision risk, audience diversity, planned segment comparisons and expected exclusions.

If an unstable classification would determine a costly decision, clarify the concept and follow up with interviews. If you weight results to reflect a known audience profile, apply [survey weighting and raking](https://blog.glasgow.works/blog/survey-weighting-raking-market-research/) carefully and disclose the method.

## Filled example: turn six Kano results into a roadmap

The following synthetic teaching data concerns a fictional B2B SaaS administration product. It is not research evidence or a Glasgow Research engagement.

| Feature | A/O/M/I | R/Q | Modal / runner-up | Gap | Better | Worse | Segment pattern | Fit | Effort / dependency | Confidence | Decision |
|---|---|---|---|---:|---:|---:|---|---|---|---|---|
| Audit-log export | 12/28/39/17 | 2/2 | M / O | 11pp | .42 | -.70 | Stronger M in regulated accounts | High | Medium; export service | High | Protect |
| Expiring roles | 29/31/18/18 | 2/2 | O / A | 2pp | .63 | -.51 | O in large accounts; I in small teams | High | Medium; permissions model | Medium | Build |
| Bulk user import | 14/35/22/24 | 3/2 | O / I | 11pp | .52 | -.60 | Strongest for new-account administrators | Medium | Low; no blocker | High | Defer |
| Suggested role templates | 38/17/8/31 | 4/2 | A / I | 7pp | .59 | -.27 | A for new administrators; I for experts | Medium | Medium; usage-data access | Medium | Validate |
| Custom dashboard colours | 9/10/8/65 | 5/3 | I / O | 55pp | .21 | -.20 | I across segments | Low | Low; design-system work | Medium | Defer |
| Mandatory approval step | 11/19/28/24 | 15/3 | M / I | 4pp | .37 | -.57 | R among small teams; M in regulated accounts | Conditional | High; workflow engine | Low | Reject for now |

Use five gates to turn this table into a capacity-aware tranche:

1. Check evidence quality: review bases, Questionable responses, concept clarity and segment consistency.
2. Protect credible unmet basics: audit-log export has a Must-be result, high fit and no major uncertainty.
3. Compare Performance features on strategy and feasible improvement: expiring roles and bulk import both have positive evidence, but expiring roles better serves the priority enterprise segment.
4. Test selective Attractive features: suggested templates warrant a prototype or concept test because the segment split and dependency reduce confidence.
5. Defer Indifferent, unstable or dependency-blocked candidates: dashboard colours are clearly Indifferent, while mandatory approval is too polarised for a general roadmap item.

The constrained tranche is:

- Protect: audit-log export
- Build: expiring roles
- Validate: suggested role templates with new administrators
- Defer: bulk import and dashboard colours
- Reject for now: mandatory approval step

Bulk import has a clearer Kano result than expiring roles, but strategic fit for the priority segment changes the sequence. That explicit rationale is more useful than an opaque weighted score.

## When to use Kano, MaxDiff or conjoint analysis

Use Kano for asymmetric satisfaction effects: what people expect, what improves satisfaction and what may delight. Use [MaxDiff analysis for feature prioritisation](https://blog.glasgow.works/blog/maxdiff-analysis-feature-prioritisation/) when you need forced relative preference among options. Use [conjoint analysis for feature and pricing trade-offs](https://blog.glasgow.works/blog/conjoint-analysis-feature-prioritisation-pricing/) when respondents must make trade-offs across feature levels and price.

Methods can be sequenced. Kano can establish satisfaction roles before a separate relative-choice or trade-off study.

Before the roadmap review, archive the response data and formulas, record the decision owner, define the next validation step and set a reassessment trigger for changes in expectations, segments or dependencies.
<!-- gr:footer -->
---

**About Glasgow Research** — Glasgow Research helps B2B SaaS teams turn customer and market research into product decisions. [Work with us](https://blog.glasgow.works/services/).
