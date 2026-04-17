---
title: "SQL & Databases"
description: "This section houses what you need to know about SQL and databases to use the Platform, including, relationships, beginner, intermediate, and advanced SQL, tokens, and more."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases"
section: "help-topics"
slug: "help-topics/platform/customizations/extending-the-platform/sql--databases"
topic_type: "topicref"
topic_id: "concept-8521"
uuid: "f6af44c0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:54.028Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Customizations"
  - "Extending the Platform"
  - "SQL & Databases"
keywords:
  - "sql"
  - "Structured Query Language"
  - "microsoft sql server"
  - "mssql"
  - "relational database"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# SQL & Databases

> This section houses what you need to know about SQL and databases to use the Platform, including, relationships, beginner, intermediate, and advanced SQL, tokens, and more.

MinistryPlatform is built on Microsoft SQL Server (MSSQL), a [Relational Database](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/database-relationships). Although there are other types of databases, the Relational Database Model is a widely used and well-established method to organize and retrieve data.

## Best Practices

The following are tried and true techniques to extend MinistryPlatform. The advice here is tailored toward using the Platform and may vary from advice you find elsewhere.

## Table & Column Names

-   Avoid any names that appear on the [Reserved Keywords List for MSSQL](https://learn.microsoft.com/en-us/previous-versions/sql/sql-server-2012/ms189822\(v=sql.110\)?redirectedfrom=MSDN).
-   Name primary keys with singular name of table plus "_ID".
-   Do not use spaces in names. Use an underscore.

## Primary Keys

-   Name primary keys with singular name of table plus "_ID".
-   Use the int data type with IDENTITY specification.

## Transact SQL (TSQL)

The variant of SQL used by Microsoft SQL Server is Transact SQL, also referred to as TSQL.

-   [Shared Language Reference (2008+)](https://learn.microsoft.com/en-us/sql/t-sql/language-reference?view=sql-server-ver16&redirectedfrom=MSDN)
-   [TSQL - MSSQL 2012+](https://learn.microsoft.com/en-us/previous-versions/sql/sql-server-2012/bb510741\(v=sql.110\)?redirectedfrom=MSDN)

## SQL Server (General)

-   [SQL Server 2012 Books Online](https://learn.microsoft.com/en-us/previous-versions/sql/sql-server-2012/ms130214\(v=sql.110\)?redirectedfrom=MSDN)
-   [SQL Server 2016 Books Online](https://learn.microsoft.com/en-us/sql/sql-server/?view=sql-server-ver16&redirectedfrom=MSDN)

## Tips & Tricks

-   When searching the web for answers to your SQL questions, include the keyword "mssql" or "tsql" in your search. This helps you get results more specific to Microsoft SQL. There are many other variants (dialects) of SQL.
-   The Advanced Search Tool generates an extended form of SQL which uses the [Table Lookup Convention](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/table-lookup-convention). This is an extension to TSQL specifically used by MinistryPlatform. It can be identified by its use of "_Table" added to field names.

Tip: Does SQL feel confusing, intimidating, or like something you mostly understand but don't fully trust yourself with yet? Check out SQL the Series: From Zero to Confident, a webinar series that started January 29, 2026. For more information, see [our MP Community announcement](https://mpcommunity.ministrysmart.com/announcements/post/big-announcement-introducing-sql-the-series----from-zero-to-confident-uenLtO7CYDDls1f). (If you don't have access to the Community, ask your admin!)

Related concepts  

-   [Database Relationships](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/database-relationships)
-   [SQL Terminology](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/sql-terminology)
-   [Primary & Foreign Keys](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/primary--foreign-keys)
-   [SQL Comparisons](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/sql-comparisons)
-   [SQL Functions](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/sql-functions)
-   [Tokens for Views](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/tokens-for-views)

Related tasks  

-   [Beginner SQL](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/beginner-sql)
-   [Intermediate SQL](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/intermediate-sql)
-   [Advanced SQL](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/advanced-sql)

## Pages in this section

- [Database Relationships](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/database-relationships) — A brief overview of relationships mean in a Relational Database like MinistryPlatform.
- [SQL Terminology](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/sql-terminology) — A list of common SQL terms and definitions you'll find in the Platform.
- [Primary & Foreign Keys](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/primary--foreign-keys) — Definitions for primary and foreign keys, as well as where to find them in MinistryPlatform.
- [Beginner SQL](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/beginner-sql) — As a way of introducing beginning SQL concepts, this article focuses on the SQL produced by the Advanced Search Tool. Review these concepts before tackling intermediate and advanced sections.
- [Intermediate SQL](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/intermediate-sql) — Learn about some intermediate SQL techniques you can use in the Platform, including ORDER BY, AND, OR, and more.
- [Advanced SQL](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/advanced-sql) — This section examines advanced SQL techniques you can use in the Platform, including JOINS, SELECT TOP N, STUFF, DISTINCT, table aliases, and more.
- [SQL Comparisons](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/sql-comparisons)
- [SQL Functions](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/sql-functions) — A list of common SQL functions you can use in the Platform.
- [Tokens for Views](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/tokens-for-views) — A list of placeholder tokens that MinistryPlatform uses when it runs a view.
