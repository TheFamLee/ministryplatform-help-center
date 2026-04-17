---
title: "Create Record Facts"
description: "Record Facts have two components: a Facts View and View Rules."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/record-facts/create-record-facts"
section: "help-topics"
slug: "help-topics/platform/customizations/record-facts/create-record-facts"
topic_type: "topicref"
topic_id: "concept-4657"
uuid: "de833820-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:18.365Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Customizations"
  - "Record Facts"
  - "Create Record Facts"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Customizations"
  - "Record Facts"
  - "Record Facts have two components: a Facts View and View Rules."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Create Record Facts

> Record Facts have two components: a Facts View and View Rules.

## Facts View

Record Facts come from a page or sub-page's Facts View. This view is identified in the Facts View field on the page's record under System Setup > Pages.

Note: Sub-pages do not inherit from their Target Page, but each sub-page can have its own Facts View.

-   A page's Facts View determines which Records Facts display on that page and in an open record. While the records that display when a user selects a different view will change, the Records Facts determined by the Facts View always display.
-   Facts display left to right in the order columns are listed in the Facts View.
-   Facts are dynamic and display or hide based on whether each record has a value in the specified field. If you specify a condition, the fact displays when it has a value and meets the condition.
    
    Tip: If you use a field in a Facts View, that field must be visible for a user to access that page. If you use [Field Management](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/field-management) to hide a field used in a Facts View, all users receive an error message. If you use [Field Level Restrictions](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/security-roles/field-level-restrictions) to hide a field used in a Facts View, users without access to that field receive an error message.
    
    ![](../../../../../assets/de8a15f0-c3e6-11ee-be8e-02421039f189.png)
    

## View Rules

Use [View Rules](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/record-facts/view-rules) to style Record Facts. View Rules determine background color, font color, icon presence, and more.

-   To format View Rules, users must have at least edit rights to System Setup > Page View Rules and System Setup > Sub Page View Rules.
-   Advanced users can format (background color, font color, and so on) Record Facts without any JavaScript knowledge.
-   Power users with edit rights to Page View Rules and JavaScript knowledge (or a willingness to learn JavaScript) can create conditional View Rules.
-   Each View Rule can influence only a single outcome (for example, Engagement Level is "Partially Engaged"). But you can define multiple View Rules for a single field to address different outcomes.

Related concepts  

-   [Advanced Record Facts](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/record-facts/advanced-record-facts)
-   [View Rules](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/record-facts/view-rules)
-   [Pages](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/pages)
-   [Views](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views)
-   [Record Facts](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/record-facts)

Related tasks  

-   [Record Facts Examples](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/record-facts/record-facts-examples)
