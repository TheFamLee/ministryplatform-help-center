---
title: "Ministry Answers"
description: "A data analytics add-on that uses custom T-SQL questions to track key ministry metrics—such as attendance, donations, and baptisms—on a weekly basis."
section: "help-topics"
path: "docs/help-topics/platform/ministry-answers"
type: "section-index"
page_count: 3
source: MinistryPlatform Help Center (ACS Technologies)
---

# Ministry Answers

Ministry Answers is an optional, professionally installed analytics feature that enables churches to define custom data questions and collect weekly answers from the MinistryPlatform database. Each question is backed by a Transact-SQL (T-SQL) stored procedure that runs nightly, producing a data point per ministry week. Results aggregate into weekly, monthly, and annual summary views broken down by Congregation, Ministry, or Program. Because this feature requires direct database server access and knowledge of T-SQL (which differs from MinistryPlatform's standard SQL-like conventions), Professional Services installs and initially configures the system and can assist with question authoring on an hourly basis.

## Pages

- [ministry-answers-webinar.md](ministry-answers-webinar.md) — Reference page linking to the Ministry Answers webinar resource and related articles.
- [understanding-the-t-sql.md](understanding-the-t-sql.md) — Technical deep-dive into the required structure of a Ministry Answers T-SQL query, explaining the SELECT tokens (MinistryWeekID, MinistryQuestionID, DomainID), FROM/JOIN patterns, WHERE clause date tokens, and GROUP BY requirements, with a worked attendance example.
- [write-your-own-questions.md](write-your-own-questions.md) — Step-by-step instructions for creating a Ministry Question record, configuring automation settings, setting value aggregation, and manually triggering the stored procedure to test new questions without waiting for the nightly run.

## Related sections

- Platform > Reports — for surfacing Ministry Answers data in standard report views
- Professional Services (ACS Technologies) — required for initial installation and available for ongoing question authoring support
