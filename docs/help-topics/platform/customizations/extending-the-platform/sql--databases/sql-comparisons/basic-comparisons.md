---
title: "Basic Comparisons"
description: "This section discusses basic SQL comparisons you can use in MinistryPlatform."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/sql-comparisons/basic-comparisons"
section: "help-topics"
slug: "help-topics/platform/customizations/extending-the-platform/sql--databases/sql-comparisons/basic-comparisons"
topic_type: "topicref"
topic_id: "concept-7658"
uuid: "f8fbccd0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:12.391Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Customizations"
  - "Extending the Platform"
  - "SQL & Databases"
  - "SQL Comparisons"
  - "Basic Comparisons"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Customizations"
  - "Build additional pages, sub-pages, views, reports, and more within MinistryPlatform."
  - "This section houses what you need to know about SQL and databases to use the Platform, including, relationships, beginner, intermediate, and advanced SQL, tokens, and more."
  - "SQL Comparisons"
  - "This section discusses basic SQL comparisons you can use in MinistryPlatform."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Basic Comparisons

> This section discusses basic SQL comparisons you can use in MinistryPlatform.

## Comparisons Without Search Terms

Some comparisons check for values or missing values using the NULL keyword. NULL represents a missing value and NOT NULL represents an existing value.

The valid operators when comparing NULL are "IS" and "IS NOT."

Note: Values are never equal to NULL - not even NULL is equal to NULL. This means you can't use equality operators for comparisons to NULL, and comparisons that use equality operators always drop the NULL values. The [ISNULL Function](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/sql-functions) is a helpful SQL function often used to deal with this NULL limitation.

The following query returns records with birth date:

![The New/Copy View dialog box. Contact ID, Display Name, and Date of Birth are in the Form Layout tab, and Date of Birth is set to NOT NULL.](../../../../../../../assets/fec8d619-ed31-44c9-9f6b-3af7f2bdcfc7.png)

The comparison in the resulting SQL looks like this:

```
Date_of_Birth IS NOT NULL
```

The following query returns records without birth dates:

![The New/Copy View dialog box. Contact ID, Display Name, and Date of Birth are in the Form Layout tab, and Date of Birth is set to NULL.](../../../../../../../assets/804b7145-5d1e-4efc-a4d2-63b7020e6fb8.png)

The comparison in the resulting SQL looks like this:

```
Date_of_Birth IS NULL
```

## Single Value Comparisons

The majority of filter types are single-value comparisons. Each of these requires a single Search Term.

![The Search Term drop-down list expanded to display the operators users can use for single value comparisons, including =, >=, <=, >, <, BETWEEN, IN, and NULL](../../../../../../../assets/e671f587-94ca-49c0-9261-b83868ed2ad2.png)

Think of these as mathematical comparisons, even for text and dates. You can compare any piece of text to another using these comparisons because the text acts like a string of numbers in which A < B < C and so on. Dates are also treated as numbers internally.

## Text Comparisons

Text values are expressed in single quotes. If you leave out the quotes, the Advanced Search Tool adds them for you.

Text comparisons support exact matches or wildcards so you can match when text is "like" a search term or only when it is exact.

![The Search Term drop-down list expanded to display the operators users can use for text comparisons, including =, LIKE, CONTAINS, STARTS WITH, ENDS WITH, BETWEEN, IN, and NULL](../../../../../../../assets/cb7eb86b-9654-4855-bcf9-b6aae770e5e4.png)

## Exact Match

The exact match comparison uses equals:

```
Display_Name = 'Smith, John'
```

Related concepts  

-   [Beginner SQL](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/beginner-sql)
