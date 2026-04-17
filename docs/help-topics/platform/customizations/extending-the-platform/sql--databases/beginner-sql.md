---
title: "Beginner SQL"
description: "As a way of introducing beginning SQL concepts, this article focuses on the SQL produced by the Advanced Search Tool. Review these concepts before tackling intermediate and advanced sections."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/beginner-sql"
section: "help-topics"
slug: "help-topics/platform/customizations/extending-the-platform/sql--databases/beginner-sql"
topic_type: "topicref"
topic_id: "concept-5589"
uuid: "ba58cbe0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:15:54.001Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Customizations"
  - "Extending the Platform"
  - "SQL & Databases"
  - "Beginner SQL"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Customizations"
  - "Build additional pages, sub-pages, views, reports, and more within MinistryPlatform."
  - "This section houses what you need to know about SQL and databases to use the Platform, including, relationships, beginner, intermediate, and advanced SQL, tokens, and more."
  - "As a way of introducing beginning SQL concepts, this article focuses on the SQL produced by the Advanced Search Tool. Review these concepts before tackling intermediate and advanced sections."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Beginner SQL

> As a way of introducing beginning SQL concepts, this article focuses on the SQL produced by the Advanced Search Tool. Review these concepts before tackling intermediate and advanced sections.

The basic structure of a SQL query has three clauses: a SELECT clause, a FROM clause, and a WHERE clause. See the following example:

```
SELECT <fields>     
FROM <tables>            
WHERE <criteria>
```

You can also include an ORDER BY clause, which is an optional clause that is only necessary in specific circumstances (see [Intermediate SQL](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/intermediate-sql)).

```
ORDER BY <sort fields>
```

The Advanced Search (and therefore Views) write SQL queries under the hood to return records:

![The Advanced Search Tool opened to the SQL Layout tab. SELECT fields and FROM tables are in the Field List dialog box, WHERE filters is in the Filter Clause dialog box, and ORDER BY sort fields is in the Sort Clause dialog box](../../../../../../assets/5430adbc-e0d2-4ac0-a9ad-8808173caca2.png)

Contacts with a Date of Birth

In this example, you want to search for Contacts that have a Date of Birth listed in their Contact record. You make the following selections:

![The Contact ID field column name with no comparison or search term, the Display Name column name with no comparison or search term, and the Date of Birth column name with the NOT comparison and NULL search term](../../../../../../assets/97390181-e58f-4bb7-9a71-ecf596d43ba0.png)

Based on these selections, you pull the Contact ID, Display Name, and Date of Birth for all Contact records that have a date entered in the Date of Birth field. The equivalent SQL query (using the simplest syntax possible):

```
SELECT Contact_ID, Display_Name, Date_of_Birth
FROM Contacts
WHERE Date_of_Birth IS NOT NULL
```

Based on this query, you pull these results:

![A list displaying five Contacts. Their Contact ID, Display Name, and Dates of Birth are listed in their own separate columns](../../../../../../assets/699ba508-9411-4305-9851-8ecebf183dd5.png)

Related concepts  

-   [Database Relationships](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/database-relationships)
-   [SQL Terminology](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/sql-terminology)
-   [Primary & Foreign Keys](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/primary--foreign-keys)
-   [SQL Comparisons](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/sql-comparisons)
-   [SQL Functions](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/sql-functions)
-   [Tokens for Views](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/tokens-for-views)
-   [Basic Comparisons](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/sql-comparisons/basic-comparisons)

## Verbose Syntax

You may notice that the syntax produced by the Advanced Search Tool is more complex than the example above. Here is the same query produced by the Advanced Search:

```
SELECT Contacts.[Contact_ID] AS [Contact ID]    
, Contacts.[Display_Name] AS [Display Name]    
, Contacts.[Date_of_Birth] AS [Date of Birth]
FROM Contacts
WHERE Contacts.[Date_of_Birth] IS NOT NULL
```

The Advanced Search Tool generates more verbose syntax because it's less error-prone when parsed by the SQL Server. Below are explanations of these extra features.

### Fully-Qualified Fields

```
Contacts.[Contact_ID]
```

When a table name followed by a dot (.) precedes a field name, the statement is more precise. In the example, "Contacts" followed by the dot means the fields refer to the Contacts table in the FROM clause. If there is only one table in the FROM clause, you don't need to include it. You can also omit it for any fields which are not ambiguous (where you select from two tables from and the field could be from either table).

### Brackets

```
Contacts.[Contact_ID] AS [Contact ID]
```

Normally, brackets are optional around field names. However, they are required if the field name has space or is the same as a reserved keyword (such as "Name"). In MinistryPlatform, no fields have spaces in the database (they have underscores where spaces might be) because spaces are poor database practice.

The Advanced Search Tool always adds brackets so it doesn't have to guess when they are required. This is a common practice when writing SQL.

### Field Aliases

```
SELECT Contacts.[Contact_ID] AS [Contact ID]
```

Use an AS clause to give a field in a query a different name in your results. The Advanced Search Tool uses this technique to display fields with spaces. The brackets are required around the alias because of space. If you omit the alias, the field displays as Contact_ID (with the underscore) in your results.

In the Advanced Search Tool, the Column Name text box controls the field alias:

![The Display Name column name](../../../../../../assets/26c1dba1-0099-4d78-b1cc-c8385d0c3c74.png)

```
SELECT Contacts.[Display_Name] AS [Display Name]
```

Change the Column Name for a new alias in the SQL:

![The Display Name column name renamed to First Name](../../../../../../assets/bed9f8cc-cb2a-4799-8686-a19b43af98ce.png)

```
SELECT Contacts.[Display_Name] AS [First Name]
```

### Comma Placement

```
SELECT Contacts.[Contact_ID] AS [Contact ID]       
, Contacts.[Display_Name] AS [Display Name]       
, Contacts.[Date_of_Birth] AS [Date of Birth]    
FROM Contacts    
WHERE Contacts.[Date_of_Birth] IS NOT NULL
```

While this is not considered verbose syntax, it does seem odd because it's different than normal punctuation. However, placing the commas at the beginning of each field makes it easier to edit the SQL without causing errors from missing or extra commas. Because the comma and field are on the same line, you may move or delete the whole line without causing an error, with the exception of the first line (which has no comma before it).

## Filters: Comparisons & Search Terms

The Advanced Search Tool provides options to create many types of filters. Each filter is a Comparison which further limits the number of resulting records. The tool includes the WHERE keyword behind the scenes and displays the <criteria> in the SQL Layout.

### Comparisons Without Search Terms

Some comparisons check for values or missing values using the NULL keyword. NULL represents a missing value and NOT NULL represents an existing value. You can't compare NULL to any value but it always uses this special syntax for comparison. For further discussion of this, see [Intermediate SQL](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/intermediate-sql).

The following query returns records with birth dates:

```
SELECT Contact_ID, Display_Name FROM Contacts WHERE Date_of_Birth IS NOT NULL
```

The following query returns records without birth dates:

```
SELECT Contact_ID, Display_Name FROM Contacts WHERE Date_of_Birth IS NULL
```

### Single Value Comparisons

The majority of filter types are single value comparisons. Each of these require a single Search Term.

![The Search Term drop-down list is open, with a red box around the single value comparisons: =, >=, <=, >, and <](../../../../../../assets/b0cf8f78-4f25-4c7e-a8d7-97bce4265566.png)

Think of these as mathematical comparisons, even for text. You can compare any piece of text to another using these comparisons because text is treated like a string of numbers in which A < B < C and so on.

```
SELECT Contact_ID, Display_Name 
FROM Contacts 
WHERE Contact_Status_ID = 1
```

### Text & Wildcard Comparisons

Text comparisons support exact matches or wildcards so you can match when text is "like" a search term:

![The Search Term drop-down list is open, with a red box around the text and wildcard comparisons: =, LIKE, CONTAINS, STARTS WITH, and ENDS WITH](../../../../../../assets/d7895c13-2b35-4ddb-ada5-a77d38adbc9a.png)

\= (EXACT MATCH)

Use the equal sign (=) to search for an exact match uses an equals sign like number and date comparisons.

```
SELECT Contact_ID, Display_Name 
FROM Contacts 
WHERE Last_Name = 'Smith'
```

Other text comparisons use the LIKE keyword with the % wildcard.

LIKE

LIKE uses the LIKE keyword but does not insert the % wildcard, allowing custom patterns.

```
SELECT Contact_ID, Display_Name 
FROM Contacts 
WHERE Email_Address LIKE '%@%.com'
```

CONTAINS

CONTAINS uses the % wildcard at the beginning and end.

```
SELECT Contact_ID, Display_Name 
FROM Contacts 
WHERE Last_Name LIKE '%Smith%'
```

STARTS WITH

STARTS WITH uses the % wildcard at the end.

```
SELECT Contact_ID, Display_Name FROM Contacts WHERE Last_Name LIKE 'Smith%'
```

ENDS WITH

ENDS WITH uses the % wildcard at the beginning.

```
SELECT Contact_ID, Display_Name 
FROM Contacts 
WHERE Last_Name LIKE '%Smith'
```

### Multiple Value Comparisons

Some comparisons are more complex and require multiple values (Search Terms).

BETWEEN

BETWEEN requires two values and matches anything between and including the two values.

![The New/Copy View dialog box. The Date of Birth field has the BETWEEN search term selected and 01/01/1994 and 01/01/1995 selected](../../../../../../assets/dfee4adb-ce57-45e5-84b4-0effff5ab8c4.png)

The resulting SQL looks like this:

```
SELECT Contact_ID, Display_Name, Date_of_Birth  FROM Contacts  WHERE Date_of_Birth BETWEEN '1994-01-01' AND '1995-01-01'
```

IN

IN requires a list of values separate by commas. Each value in the list must be an exact match.

![The New/Copy View dialog box. The Age field has the IN search term selected and 18, 19, 20 listed](../../../../../../assets/b42d531d-78bf-4f3e-b95f-25e6c707b390.png)

The resulting SQL looks like this:

```
SELECT Contact_ID, Display_Name FROM Contacts WHERE __Age IN (18, 19, 20)
```

## Search Terms

Formatting standards for text and dates in SQL in MinistryPlatform.

### Text

Text is always placed in single quotes.

```
SELECT Contact_ID, Display_Name, Date_of_Birth 
FROM Contacts 
WHERE Last_Name = 'Smith'
```

### Dates

Dates are always placed in single-quotes formatted in the following fashion:

Date only: 'yyyy-mm-dd'

Date and time: 'yyyy-mm-dd hh:mm:ss'

```
SELECT Contact_ID, Display_Name, Date_of_Birth 
FROM Contacts 
WHERE Date_of_Birth = '1994-01-01'
```

For more on comparisons and values, see [SQL Comparisons](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/sql-comparisons).

## Fields From Multiple Tables or Records

Learn how to add fields from different tables or records using the Advanced Search Tool, which employs the Table Lookup Convention for database searches.

With the Advanced Search Tool, you can add fields from multiple tables. The resulting code is specific to MinistryPlatform, so it is not covered in this article. The tool uses the Table Lookup Convention which is the JOIN clause in SQL.

See Also:

-   [Table Lookup Convention](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/table-lookup-convention)
-   [Intermediate SQL](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/intermediate-sql)
-   [Advanced SQL](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/advanced-sql)
