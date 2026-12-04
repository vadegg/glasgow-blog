---
title: "How to Write Unbiased Survey Questions"
description: "Learn to spot and rewrite biased survey questions with practical examples, a review worksheet and a pre-fielding checklist."
pubDate: 2026-12-04
updatedDate: 2026-12-04
readingTime: 8
slug: "how-to-write-unbiased-survey-questions"
author: "Vadim Glazkov"
authorSlug: "vadim"
category: "Research"
hub: "ux-research-methods"
draft: false
heroImageAlt: "Researcher reviewing biased and unbiased survey question rewrites on a questionnaire worksheet"
tags:
  - "surveys & questionnaire design"
  - "biased survey questions examples"
  - "leading questions survey"
  - "loaded questions survey"
  - "double-barreled questions"
---
## What makes a survey question unbiased?

To learn how to write unbiased survey questions, remove wording that signals a preferred answer or assumes something respondents may not believe or have done. People should be able to understand the same question, answer honestly and choose an option that reflects their view.

> Biased: “How satisfied were you with our excellent new dashboard?”  
> Neutral: “How satisfied or dissatisfied were you with the dashboard?”

“Excellent” supplies praise before the judgement. The neutral version asks about the dashboard without declaring it successful.

Neutral wording cannot remove every source of survey error, but it is a useful pre-fielding control. Question wording, answer options and question order can affect responses, so review all three ([Pew Research Center](https://www.pewresearch.org/writing-survey-questions/)). This is part of sound [UX research methods](/blog/ux-research-methods/).

## Start with the decision, not the sentence

Name the decision the result must inform before drafting an item. A question should help a team choose a direction, prioritise work or understand a defined experience. If nobody can explain how they will use the answer, remove the item rather than polishing it.

Define these fields first:

- **Decision to inform:** What will the result help the team decide?
- **Intended construct:** What behaviour, attitude or experience are you measuring?
- **Eligible respondent:** Who can answer from experience?
- **Timeframe:** Which period should they consider?
- **Draft item:** What is the shortest clear question that measures the construct?

“Do you use the service regularly?” leaves both “use” and “regularly” open to interpretation. “In the past 30 days, how many times have you submitted an order?” identifies an observable behaviour and a reference period.

This step also exposes eligibility assumptions. Someone who has not attempted account setup cannot reliably evaluate that experience. Route them elsewhere or screen for the relevant experience first.

A structured template can document the research question, question universe, wording and response options ([U.S. Census Bureau](https://www.census.gov/library/working-papers/2025/adrm/rsm2025-07.html)). Include these fields in your [survey design best practices](https://blog.glasgow.works/blog/survey-design-best-practices-ux/) process.

## Find and rewrite five common forms of bias

Use the same diagnostic for every item: does the wording make one answer easier, more socially acceptable or more likely to be selected?

### Leading questions

**Diagnostic cue:** Praise, an expected benefit or wording that invites agreement.

> Biased: “How helpful was the improved search experience?”  
> Why it is hard to interpret: “Improved” tells respondents that search should be better.  
> Neutral rewrite: “How helpful, if at all, was search when you last looked for an item?”

Avoid claims followed by “Do you agree?” Ask directly about the attribute instead. Poorly worded or leading questions can skew results ([Pew Research Center](https://www.pewresearch.org/methods/2018/03/21/methods-101-video-question-wording/)).

### Loaded or assumptive questions

**Diagnostic cue:** The item treats an uncertain premise as true.

> Biased: “What was frustrating about cancelling your subscription?”  
> Why it is hard to interpret: It assumes the respondent cancelled and found the process frustrating.  
> Neutral rewrite: “Have you tried to cancel a subscription in the past 12 months?”  
> Follow-up: “How easy or difficult was the cancellation process?”

Use a screening item where the premise may be false. A legitimate route such as “I did not use this feature” can also be appropriate.

### Double-barrelled questions

**Diagnostic cue:** One answer must cover two distinct attributes.

> Biased: “How satisfied were you with the speed and clarity of account setup?”  
> Why it is hard to interpret: Setup may have been quick but confusing. One score cannot identify which issue needs attention.  
> Neutral rewrite: “How easy or difficult was it to understand the account-setup steps?”  
> Separate item: “How long did account setup take?”

Split items when the answers could lead to separate decisions. Questions should ask one thing at a time to support answerability and analysis ([U.S. Department of State](https://eca.state.gov/files/bureau/eca_survey_best_practices_final_formatted.pdf#page=8)).

### Vague or absolute questions

**Diagnostic cue:** Terms such as “regularly”, “often”, “always” or “recently” lack a shared definition.

> Vague: “Do you always receive updates on time?”  
> Why it is hard to interpret: Respondents may define “always” and “on time” differently.  
> Neutral rewrite: “In the past four weeks, how often did you receive updates by the promised date?”

Use a meaningful timeframe and observable behaviour. Do not add a level of precision respondents cannot reasonably recall.

### Emotionally charged labels

**Diagnostic cue:** A feature, policy or group is described with approval or disapproval built into the label.

> Biased: “Should we remove the confusing security checks?”  
> Why it is hard to interpret: “Confusing” frames removal as the sensible answer.  
> Neutral rewrite: “What effect, if any, do the security checks have on completing sign-in?”

Keep factual context respondents need, but remove persuasive framing. Survey questions should not appear to advocate a particular answer ([U.S. Department of State](https://eca.state.gov/files/bureau/eca_survey_best_practices_final_formatted.pdf#page=8)).

## Use the Question Neutrality Review Worksheet

Use this worksheet to turn a draft item into a documented design decision. It is particularly useful for high-stakes or new questions. Like a [MaxDiff decision worksheet](https://blog.glasgow.works/blog/maxdiff-analysis-product-team-worksheet/), it connects the method to the decision before data collection.

### Filled hypothetical example: account setup

- **Decision to inform:** Whether to prioritise improvements to account setup.
- **Intended construct:** Perceived ease of completing account setup.
- **Eligible respondent:** People who attempted account setup in the past 30 days.
- **Timeframe:** The respondent’s most recent account-setup attempt in the past 30 days.
- **Draft question:** “How much did you enjoy our quick and intuitive account setup?”
- **Bias flags:** “Quick” and “intuitive” are leading adjectives; “enjoy” adds positive framing; the item assumes completion.
- **Neutral rewrite:** “In the past 30 days, did you attempt to set up an account?”
- **Follow-up for people who completed setup:** “How easy or difficult was it to complete account setup?”
- **Response-option check:** Use a balanced scale: Very difficult, Somewhat difficult, Neither easy nor difficult, Somewhat easy, Very easy. Include “Not applicable” only where it is a valid routed response.
- **Question-order check:** Ask about setup before detailed setup features, so feature prompts do not shape the overall evaluation.
- **Pretest note:** Ask eligible people what “account setup” means to them and whether they can identify the relevant attempt.

### Copyable worksheet

- **Decision to inform:**
- **Intended construct:**
- **Eligible respondent:**
- **Timeframe:**
- **Draft question:**
- **Bias flags:**
- **Neutral rewrite:**
- **Response-option check:**
- **Question-order check:**
- **Pretest note:**

## Check answer options and question order too

A neutral question stem can still produce unusable data if answer options overlap, omit common responses or favour one direction.

For closed questions, make options mutually exclusive and exhaustive for the eligible audience. “1–3 times”, “3–5 times” and “5–7 times” overlaps at 3 and 5. Rewrite the ranges so each answer belongs in one category. Include “none” where it is a plausible answer.

For evaluative scales, balance negative and positive labels. Include a midpoint when a genuine middle position answers the question. “Don’t know” and “not applicable” mean different things and should not be added by default.

Earlier questions can affect how respondents interpret later ones ([Pew Research Center](https://www.pewresearch.org/writing-survey-questions/)). Put broad, unaided questions before detailed feature prompts when you need an unprompted view. For unordered lists, varying option order can distribute position effects across respondents; it does not remove them.

Use [cognitive interviewing for survey pretesting](https://blog.glasgow.works/blog/cognitive-interviewing-survey-pretesting/) to examine how respondents interpret wording and response options.

## Run a final pre-fielding review

Review each high-stakes item before launch:

- Is it linked to a specific decision?
- Does it measure one construct?
- Is the language neutral and plain?
- Does it avoid unsupported premises?
- Are the audience and timeframe clear?
- Can respondents select a viable answer?
- Are answer options balanced, exclusive and complete?
- Is the item placed so earlier questions will not distort its meaning?

Ask an independent reviewer who did not draft the survey to complete the worksheet. They can more easily spot internal language, assumed knowledge and preferred outcomes embedded in an item.

Move unresolved comprehension or interpretation concerns into pilot work or cognitive interviewing before production fieldwork. This is especially relevant for new questions, consequential decisions and translated surveys. The [TRAPD survey translation method](https://blog.glasgow.works/blog/trapd-survey-translation-method/) provides a structured approach to reviewing wording across languages.

For one live survey item, complete the worksheet, retain the original beside the rewrite and document the decision it supports. If you share the review internally, remove client names, respondent data and unverified outcome claims.

## Frequently asked questions

### What is an example of a biased survey question?

“How satisfied were you with our excellent new dashboard?” is biased because “excellent” signals the preferred evaluation. A neutral version is: “How satisfied or dissatisfied were you with the dashboard?”

### How do you avoid leading questions in a survey?

Remove praise, presumed benefits and agreement prompts. Name the attribute directly, use a clear timeframe where needed and provide balanced response options.

### What is a double-barrelled survey question?

It is one question asking for a judgement about two distinct things with one answer. “How satisfied were you with the speed and clarity of setup?” is double-barrelled because speed and clarity can produce different evaluations. Split it into separate items.

### Should every survey question include a neutral option?

No. Include a midpoint when a genuine middle position answers the measurement question. Use “not applicable” or “don’t know” only when each is a legitimate response for the eligible audience.

### How should you test survey wording before launch?

Start with structured independent review. For new, consequential or unclear items, follow with pretesting or [cognitive interviewing for survey pretesting](https://blog.glasgow.works/blog/cognitive-interviewing-survey-pretesting/) to learn how respondents understand the question and choose an answer.
<!-- gr:footer -->
---

**About Glasgow Research** — Glasgow Research helps B2B SaaS teams turn customer and market research into product decisions. [Work with us](https://blog.glasgow.works/services/).
