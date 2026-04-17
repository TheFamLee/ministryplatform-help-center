---
title: "Wildcard Searches"
description: "This section discusses using wildcard searches in your SQL comparisons in the Platform, including CONTAINS, STARTS WITH, ENDS WITH, and LIKE."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/sql-comparisons/wildcard-searches"
section: "help-topics"
slug: "help-topics/platform/customizations/extending-the-platform/sql--databases/sql-comparisons/wildcard-searches"
topic_type: "topicref"
topic_id: "concept-5745"
uuid: "f937eb70-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:12.839Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Customizations"
  - "Extending the Platform"
  - "SQL & Databases"
  - "SQL Comparisons"
  - "Wildcard Searches"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Customizations"
  - "Build additional pages, sub-pages, views, reports, and more within MinistryPlatform."
  - "This section houses what you need to know about SQL and databases to use the Platform, including, relationships, beginner, intermediate, and advanced SQL, tokens, and more."
  - "SQL Comparisons"
  - "This section discusses using wildcard searches in your SQL comparisons in the Platform, including CONTAINS, STARTS WITH, ENDS WITH, and LIKE."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Wildcard Searches

> This section discusses using wildcard searches in your SQL comparisons in the Platform, including CONTAINS, STARTS WITH, ENDS WITH, and LIKE.

Wildcards use the LIKE keyword with a wildcard (%) because they are not exact matches.

Note: If you use equals (=) rather than LIKE, you only get exact matches. The system matches the percent symbol (%) rather than uses it as a wildcard.

## CONTAINS

The CONTAINS Wildcard search uses wildcards at the beginning and end. This example would return "Johnson, Kate" and "Smith, John."

```
Display_Name LIKE '%John%'
```

## STARTS WITH & ENDS WITH

STARTS WITH uses a wildcard at the end. The name "Johnson, Kate" would be returned, but not "Smith, John"

```
Display_Name LIKE 'John%'
```

ENDS WITH uses a wildcard at the beginning:

```
Display_Name LIKE '%John'
```

It would return "Smith, John" but not "Smith, Johnny"

## LIKE

Use the LIKE comparison to enter your own wildcard combination. It is useful for more complex comparisons, such as:

```
Email_Address LIKE john%@%.com
```
