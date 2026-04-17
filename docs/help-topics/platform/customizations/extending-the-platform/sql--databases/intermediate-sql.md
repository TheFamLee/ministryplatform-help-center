---
title: "Intermediate SQL"
description: "Learn about some intermediate SQL techniques you can use in the Platform, including ORDER BY, AND, OR, and more."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/intermediate-sql"
section: "help-topics"
slug: "help-topics/platform/customizations/extending-the-platform/sql--databases/intermediate-sql"
topic_type: "topicref"
topic_id: "concept-5959"
uuid: "ba63c860-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:15:53.959Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Customizations"
  - "Extending the Platform"
  - "SQL & Databases"
  - "Intermediate SQL"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Customizations"
  - "Build additional pages, sub-pages, views, reports, and more within MinistryPlatform."
  - "This section houses what you need to know about SQL and databases to use the Platform, including, relationships, beginner, intermediate, and advanced SQL, tokens, and more."
  - "Learn about some intermediate SQL techniques you can use in the Platform, including ORDER BY, AND, OR, and more."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Intermediate SQL

> Learn about some intermediate SQL techniques you can use in the Platform, including ORDER BY, AND, OR, and more.

Before digging into intermediate topics, review the [Beginner SQL](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/beginner-sql) article.

## ORDER BY

The ORDER BY clause is a list of field names or aliases. Each field in the list sorts ascending from low-to-high or alphabetical unless you specify the sort order.

To sort reverse-alphabetical or high-to-low, use ORDER BY with the DESC keyword after the field alias or name. This sorts the results in descending order.

Note: You do not need to include the ASC (ascending) keyword with an ORDER BY clause to sort results in ascending order because results automatically sort in ascending order unless otherwise specified.

The sort is the last thing applied by the database engine after making all calculations, so you only need a comma-delimited list of field aliases to efficiently sort the results. To sort by a calculated field in your field list, use the field alias.

```
ORDER BY Display_Name, Date_of_Birth DESC
```

The [Advanced Search Tool](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/personal-views-advanced-search) omits ORDER BY keywords because the Platform includes this for you. You only have to enter the list of fields.

The ORDER BY clause has special relevance when used with the TOP N clause. See [SELECT TOP N](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/advanced-sql).

## NULL

A NULL is never equal to anything. This can result in various errors and unexpected behavior if not handled properly. Here are several properties to this rule:

-   A value is never equal to NULL.
-   A value is never unequal to NULL.
-   A standard join will omit NULL.
-   NULL is not equal to NULL.

This is why NULL has a special operator for comparison:

-   IS NULL
-   IS NOT NULL

Consider the following filter: Contacts with Marital Status not equal to Married (ID 2). Here it is illustrated in the Advance Search Tool:

![The Advanced Search Tool dialog box. The Marital Status ID has NOT selected from the Comparison column, and two entered into the Search Term column](../../../../../../assets/8c3f0ca0-0bc3-4a7c-ac6f-8122134e991d.png)

The filter clause looks like this:

```
Marital_Status_ID_Table.[Marital_Status_ID] <> 2
```

Because the "not equal" comparison is a comparison of equality, the results omit any Contacts without a Marital Status. This is because NULL is never equal (or unequal) to anything else!

To include Contacts without a Marital Status, you must convert NULL to a value using the [ISNULL function](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/sql-functions):

```
ISNULL( Marital_Status_ID_Table.[Marital_Status_ID] ,0) <> 2
```

See Also: [Advanced SQL - Joins](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/advanced-sql).

## AND vs. OR

The Advanced Search Tool adds each filter field with an AND operator. Think of AND as exclusive, not inclusive. For example, the search "male AND married AND over 40" returns a smaller set of records than "male OR married OR over 40." The second example returns nearly everyone. For this reason, OR is almost always used in a set of parentheses to group it with other criteria.

![Two Venn diagrams demonstrating the difference between using AND and using OR. In the AND diagram, only the center is orange. In the OR diagram, both circles and the center are orange.](../../../../../../assets/ba8903a0-c3e6-11ee-be8e-02421039f189.png)

The OR operator is best used when you want to include two different field values and can't combine them with BETWEEN or IN.

For example, here is a query which returns anyone who is under 18 or has a Household Position of Minor. To include Contacts without a birthday, use ISNULL to return zero for age when Date_of_Birth IS NULL:

```
(ISNULL(Contacts.[__Age],0) < 18 OR Contacts.Household_Position_ID = 2)
```

Another example returns the results for more than one wildcard using LIKE:

```
(Ministries.Ministry_Name LIKE 'Care%' OR Ministries.Ministry_Name LIKE '%Groups')
```

When you want to include a series of unique values for a single field, use the IN clause. See [Beginner SQL: IN](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/beginner-sql).

When you need a range, to use the BETWEEN clause. See [Beginner SQL: BETWEEN](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/beginner-sql).

## Dynamic Dates

Although you can enter dates in the Advanced Search Tool, it almost always makes sense to use dynamic dates rather than specific dates. A dynamic date uses built-in date functions to base the dates on the current time on the database server.

Here is an example of Contacts created after a date:

![The Date Created field with > February 28, 2018](../../../../../../assets/a6749c58-e645-46c3-a99e-9d0ba2ea8955.png)

The original date can be replaced with a [GETDATE function](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/sql-functions) (in this case, we're using seven days in the past):

![The Filter Clause field in the SQL Layout tab. In the field is [dp_Created.[Date_Time > GETDATE() - 7](../../../../../../assets/ecd06904-12fd-4c1f-ab69-886e3fb43797.png)

For more date functions, see [SQL Functions](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/sql-functions).

## See Also

-   [Views: Advanced Techniques](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/advanced-techniques-for-views)
-   [View Examples](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/view-examples)

Related concepts  

-   [Database Relationships](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/database-relationships)
-   [SQL Terminology](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/sql-terminology)
-   [Primary & Foreign Keys](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/primary--foreign-keys)
-   [SQL Comparisons](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/sql-comparisons)
-   [SQL Functions](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/sql-functions)
-   [Tokens for Views](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/tokens-for-views)
