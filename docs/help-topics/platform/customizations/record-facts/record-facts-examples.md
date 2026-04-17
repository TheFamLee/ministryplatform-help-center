---
title: "Record Facts Examples"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/record-facts/record-facts-examples"
section: "help-topics"
slug: "help-topics/platform/customizations/record-facts/record-facts-examples"
topic_type: "topicref"
topic_id: "concept-7185"
uuid: "dedf3ad0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:19.444Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Customizations"
  - "Record Facts"
  - "Record Facts Examples"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Customizations"
  - "Record Facts"
  - "Record Facts Examples"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Record Facts Examples

Use View Rules to style Record Facts and apply them to a Facts View. You can see these in the List Layout and in an open record.

## Format Background

-   You must have edit rights to Page View Rules.

You can add a background color to the Group Type field.

On the Groups page:

![A green Group Type icon beneath the group title](../../../../../assets/def42260-c3e6-11ee-be8e-02421039f189.png)

In the open record:

![A green Group Type icon beneath the open record title](../../../../../assets/df058780-c3e6-11ee-be8e-02421039f189.png)

1.  Complete the View and Field Name fields.
2.  Add the color name or HTML hex code to the Background Color field.
3.  Leave the other fields empty or at their default.
4.  Click Save.

## Format Background, Icon, & Label

-   You must have edit rights to Page View Rules.

You can add a background color and field label to the Group Type field.

On the Groups page:

![The green Group Type icon beneath the group title](../../../../../assets/df19d2d0-c3e6-11ee-be8e-02421039f189.png)

In the open record:

![The green Group Type icon beneath the open record title](../../../../../assets/df276760-c3e6-11ee-be8e-02421039f189.png)

1.  Complete the View and Field Name fields.
2.  Add the color name or HTML hex code to the Background Color field.
3.  Add Font Awesome image name to Image Name field.
4.  Set Show Label to Yes.
5.  Click Save.

## Format Background, Icon, & Condition

-   You must have some JavaScript knowledge.
-   You must have edit rights to Page View Rules.

You can add a background color that changes based on the value in the Participant Engagement field.

You must have JavaScript knowledge to add a condition. Check out the basic examples to get you started.

JavaScript Conditions:

-   Observing
    
    ```
    {value}=='Observing'
    ```
    
-   Partially Engaged
    
    ```
    {value}=='Partially Engaged'
    ```
    
-   Fully Engaged
    
    ```
    {value}=='Fully Engaged'
    ```
    

On the Participants Page:

![Three guests, one with a light blue icon with a right arrow that says "Observing", the second with a darker blue icon with an up arrow that says "Partially Engaged", and the third with a dark blue icon with a badge that says "Fully Engaged"](../../../../../assets/df3c00d0-c3e6-11ee-be8e-02421039f189.png)

Note: Add separate View Rules for each value. So, if you want to display a different color for three Participant Engagement levels, you must add three View Rules, one for each level.

1.  Complete the View and Field Name fields.
2.  Add a single condition to the Conditions field.
3.  Add the color name or HTML hex code for this single Participant Engagement level to the Background Color field.
4.  Add a Font Awesome image name to Image Name field.
5.  Click Save.
6.  Repeat for each Participant Engagement level, including a different condition, using a different color name or HTML hex code in the Background Color field, and a different Font Awesome image name.

Related concepts  

-   [Advanced Record Facts](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/record-facts/advanced-record-facts)
-   [Record Facts](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/record-facts)
-   [View Rules](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/record-facts/view-rules)

Related tasks  

-   [Create Record Facts](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/record-facts/create-record-facts)
