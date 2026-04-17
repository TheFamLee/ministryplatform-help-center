---
title: "Primary & Foreign Keys"
description: "Definitions for primary and foreign keys, as well as where to find them in MinistryPlatform."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/primary--foreign-keys"
section: "help-topics"
slug: "help-topics/platform/customizations/extending-the-platform/sql--databases/primary--foreign-keys"
topic_type: "topicref"
topic_id: "reference-68"
uuid: "e2b0b530-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:53.769Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Customizations"
  - "Extending the Platform"
  - "SQL & Databases"
  - "Primary & Foreign Keys"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Customizations"
  - "Build additional pages, sub-pages, views, reports, and more within MinistryPlatform."
  - "This section houses what you need to know about SQL and databases to use the Platform, including, relationships, beginner, intermediate, and advanced SQL, tokens, and more."
  - "Definitions for primary and foreign keys, as well as where to find them in MinistryPlatform."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Primary & Foreign Keys

> Definitions for primary and foreign keys, as well as where to find them in MinistryPlatform.

When records in two or more tables are related, key columns in each table represent the relationship.

Primary Keys

Each table has a special column that identifies each record with a unique value. In MinistryPlatform, primary keys are integers which automatically increment. These are the first column and are named after the table with "_ID" appended. In the example below, the primary key for Contacts is Contact_ID and the primary key for Contact_Statuses is Contact_Status_ID.

Foreign Keys

A foreign key is a column in a table which refers to the primary key in another (foreign) table.

Contact/Contact Statuses

Here is a simple example of two related records. If Contact_Statuses stores a value of 1 for "Active" status in the primary key column Contact_Status_ID, then a Contact record can store the same value in a foreign key column named Contact_Status_ID to refer to that status. These are commonly named the same in both tables.

![The Contacts table has a key icon next to the Contact_ID field, the Contact_Statuses has a key icon next to the Contact_Status_ID field. A black line connects the Contact_Status_ID field in the Contacts table to the Contact_Status_ID field in the Contact_Statuses table. There is an infinity symbol next to the black line next to the Contact_Status_ID field in the Contacts table, and there is a 1 next to the black line next to the Contact_Status_ID field in the Contact_Statuses table](../../../../../../assets/e2b6cfb0-c3e6-11ee-be8e-02421039f189.png)

Related concepts  

-   [Table Lookup Convention](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/table-lookup-convention)

Related tasks  

-   [Beginner SQL](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/beginner-sql)
-   [Intermediate SQL](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/intermediate-sql)
-   [Advanced SQL](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/advanced-sql)

## Finding Keys in MinistryPlatform

### Advanced Search

The expandable folders in Advanced Search represent foreign keys. When you select these, the Platform adds a JOIN to your query to get fields from related tables. The Advanced Search uses the Table Lookup Convention to represent table joins.

![The Advanced Search Tool dialog box. The Gender, Marital Status, Contact Status, Household, and Household Position folders are on the left side. The Marital Status folder is open to display the Marital Status ID and Marital Status fields](../../../../../../assets/cd3828bf-d584-4c71-9336-296e6eef4188.png)

### Link Navigation

The small link icons represent foreign keys and related tables. Click on these to follow the relationships to pages which represent the related tables. Click the link next to Contact Status: Active to go to the Contact Statuses page, landing on the record "Active".

![Jennifer Anderson's Contact record with blue link icons next to the Gender, Contact Status, Marital Status, and Household fields](../../../../../../assets/dbfdf61b-ac34-49c2-91df-a6f58cec8113.png)

### Drop-Down Lists & Pick-Lists

When you edit a record, drop-down lists and pick-lists represent foreign keys. When you select an item, you store the primary key value of a related table in the foreign key column of the page table.

![Jennifer Anderson's Contact record with the Gender drop-down list expanded to display the options for Female and Male](../../../../../../assets/ea64d7fa-094d-483e-8224-5ff624ed4617.png)
