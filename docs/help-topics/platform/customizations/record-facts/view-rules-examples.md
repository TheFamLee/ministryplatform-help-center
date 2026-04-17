---
title: "View Rules Examples"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/record-facts/view-rules-examples"
section: "help-topics"
slug: "help-topics/platform/customizations/record-facts/view-rules-examples"
topic_type: "topicref"
topic_id: "concept-290"
uuid: "df492030-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:20.155Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Customizations"
  - "Record Facts"
  - "View Rules Examples"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Customizations"
  - "Record Facts"
  - "View Rules Examples"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# View Rules Examples

You can style any field in any View using View Rules. You can see these styled Views in the Grid layout, and they help draw attention to key fields. Use View Rules to style your fields to help Ministry leaders serve their people well.

Note: You don't need to set Show Label to Yes when you use View Rules on a non-facts View. The field label is the header for the column.

## Format Background & Icon

-   You must have edit rights to Page View Rules.

You can add a background color and icon to the Last BG Check field of the Background Check Needed View on the Participants Page.

![Data in the Background Cheek Needed View on the Participants Page](../../../../../assets/df53ce90-c3e6-11ee-be8e-02421039f189.png)

1.  Complete the View and Field Name fields (in this case, Last Background Check).
2.  Add the color name or HTML hex code to the Background Color field.
3.  Add Font Awesome image name to Image Name field.
4.  Click Save.

## Format Icon & Conditions

-   You must have some JavaScript knowledge.
-   You must have edit rights to Page View Rules.

You can add an icon when the Date of Birth field is blank (null) in the Background Check Needed View on the Participant's Page.

JavaScript Condition: Null

```
{value}==null
```

![Data in the Background Check Needed View on the Participant's Page](../../../../../assets/df664520-c3e6-11ee-be8e-02421039f189.png)

1.  Complete the View and Field Name fields (in this case, Date of Birth).
2.  Add a single condition to the Conditions field.
3.  Add Font Awesome image name to Image Name field.
4.  Click Save.

## Format Background Color with Conditions

-   You must have some JavaScript knowledge.
-   You must have edit rights to Page View Rules.

You can add different color backgrounds to the Date Returned field to the BG Checks by Date Submitted View on the Background Checks Page based on how old the Background Check Date Returned is.

JavaScript Conditions:

-   Background Check is 1-4 Years Old
    
    ```
    new Date({value}) > new Date().setFullYear(new Date().getFullYear()-4)
    ```
    
-   Background Check is 4-5 Years Old
    
    ```
    new Date({value}) <= new Date().setFullYear(new Date().getFullYear()-4) && new Date({value}) >= new Date().setFullYear(new Date().getFullYear()-5)
    ```
    
-   Background Check is more than 5 Years Old
    
    ```
    new Date({value}) < new Date().setFullYear(new Date().getFullYear()-5)
    ```
    

1.  Complete the View and Field Name fields (in this case, Background Check Returned).
2.  Add a single condition to the Conditions field.
3.  Add the color name or HTML hex code to the Background Color field.
4.  Click Save.

## JavaScript Examples

We know the legacy Platform was all SQL all the time. But here's your chance to dive into a new skill and work with JavaScript. Some ideas to get you started:

Integer Greater Than a Certain Value

```
+{value} > 100
```

Integer Between Two Values

```
{value} > 100 && {value} < 1000
```

Null

```
{value}==null
```

Null (Hides a Record Fact if the Value is Null).

```
{value}!=null
```

Note: {value}! = means "not equals."

Starts With

```
{value}.startsWith("a")
```

Value Greater Than or Equal To (or Less Than or Equal To)

```
{value} >= 1000
```

```
{value} <= 1000
```

Exact Match

```
{value} == 'active'
```

Date Greater Than the Current Date

```
new Date({value}) > new Date()
```

## JavaScript Tips & Tricks

JavaScript is fun, right?! Here are some tips and tricks to help you along the way.

-   JavaScript is case-sensitive. So {value}=='bobsmith' is not the same as {value}=='BobSmith'.
-   JavaScript uses quotation marks to define strings ('bobsmith' and 'BobSmith' are the strings in the example above). But if you include an apostrophe in a string defined by single quotes, the string breaks and your formatting won't work. Instead, use double quotes to define a string containing apostrophes, and with {value}=="Women's Ministry" you can apply conditional formatting to a Ministry Name field.
-   There isn't a fail-over condition, so when you work with conditions, you must define all possible conditions in advance. If you define two color change conditions and there are ten possible options, the eight options that don't get a color change are suppressed entirely. So be strategic when setting conditions or someone could get left out.
-   The {value}== must match the SQL value. For example, the record may show "Yes" or "True", but the SQL is actually "1," so the condition is {value}=='1'.

Note: Want help setting up your View Rules? Send any issues or questions to [Support](https://account.acst.com) at any point during your transition, and ask Support about how to engage a Coach.

Related concepts  

-   [Record Facts](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/record-facts)
-   [View Rules](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/record-facts/view-rules)
-   [Views](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views)
-   [Grid Layout](https://help.acst.com/en/ministryplatform/help-topics/get-started/navigating-the-platform/layout-options/grid-layout)
