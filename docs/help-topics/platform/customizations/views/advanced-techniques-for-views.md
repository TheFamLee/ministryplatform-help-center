---
title: "Advanced Techniques for Views"
description: "Explore advanced techniques for managing and customizing views in MinistryPlatform, including the use of custom SQL, tokens, and specific SQL functionalities to enhance user interaction and data handling."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/advanced-techniques-for-views"
section: "help-topics"
slug: "help-topics/platform/customizations/views/advanced-techniques-for-views"
topic_type: "topicref"
topic_id: "concept-7231"
uuid: "bab6ca60-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:17:07.007Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Customizations"
  - "Views"
  - "Advanced Techniques for Views"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Customizations"
  - "A general overview of views in MinistryPlatform."
  - "Explore advanced techniques for managing and customizing views in MinistryPlatform, including the use of custom SQL, tokens, and specific SQL functionalities to enhance user interaction and data handling."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Advanced Techniques for Views

> Explore advanced techniques for managing and customizing views in MinistryPlatform, including the use of custom SQL, tokens, and specific SQL functionalities to enhance user interaction and data handling.

When you need to add custom SQL using the Page Views page, it is often helpful to begin on the page where the view exists. Then save the view, and go to System Setup > Page Views to edit the view.

Note: Once you enter custom SQL into the setup page, you can't edit that SQL in Form Layout mode.

## Tokens

-   dp_UserID: Represents the ID for the user currently logged in to the Platform.
-   dp_ParentID: Represents the ID for the parent record of any sub-page record.
-   dp_DomainTime: Represents the current time according to the time zone set in the domain record.

For example, you could create a filtered page called "My Opportunities" where users with access to that page would only see the opportunities for which they are the contact person. The filter clause for such a page is:

```
Contact_Person_Table.User_Account = dp_UserID
```

## Sort Order

The view automatically sorts by the first column unless you specify a sort order. To specify a sort order, list the field names in a comma delimited list. If you are using a subquery, use the alias assigned in the field list.

## Filter Only Fields

In SQL, you can use fields for filters without them displaying in the results. To do this, omit the field from the SELECT clause. In the following example, notice the date of birth is in the WHERE clause but not in the SELECT clause:

```
SELECT Contact_ID, Display_Name
	FROM Contacts
	WHERE Date_of_Birth IS NOT NULL
```

In the Advanced Search Tool, delete the field from the Field List field in the SQL Layout tab:

![Image displaying SQL Layout tab of the Advanced Search Tool. In the Field List section is the SQL code to retrieve the contact ID, display name, and date of birth. The date of birth code is highlighted, indicating it is being deleted. The Filter Clause section has the SQL code to retrieve contacts where the date of birth value is not null.](../../../../../assets/46bb7da4-d8ad-47a2-a38c-8924f413cac7.png)

As a result, the field's checkbox is deselected with a comparison in the Form Layout tab:

![Image displaying the Form Layout tab of the Advanced Search Tool. The contact ID and display name fields have blue checkboxes that are selected. The date of birth field checkbox is not selected, with the NOT NULL in the comparison column.](../../../../../assets/dc2e3877-48a3-4d18-a1e2-6a104bd09a91.png)

## Default Field List (Filter Only View)

To use the same field list as the page (All Record view), you can clear the Field List field in the SQL Layout tab:

![Image displaying the Active Status vs. Activity view open to the SQL Layout tab. The fields in the Field List section are highlighted, indicating they are being deleted. There are still fields in the Filter Clause section.](../../../../../assets/add5c397-418f-4582-afcb-c34b0641ae80.png)

Related concepts  

-   [Views](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views)
-   [Best Practices for Views](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/best-practices-for-views)
-   [Intermediate SQL](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/intermediate-sql)
-   [Advanced SQL](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/advanced-sql)
-   [SQL Functions](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sql--databases/sql-functions)

Related reference  

-   [Views FAQ](r_mp_views_faq.dita)
