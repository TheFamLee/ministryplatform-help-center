---
title: "View Rules"
description: "View Rules style Record Facts, and you can apply them to any View in the Grid layout. This is a great way to visually emphasize important information, indicate missing information, and keep staff up-to-date without requiring a deep dive into the Platform."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/record-facts/view-rules"
section: "help-topics"
slug: "help-topics/platform/customizations/record-facts/view-rules"
topic_type: "topicref"
topic_id: "concept-2871"
uuid: "bcf3c210-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:35.360Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Customizations"
  - "Record Facts"
  - "View Rules"
keywords:
  - "record facts"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# View Rules

> View Rules style Record Facts, and you can apply them to any View in the Grid layout. This is a great way to visually emphasize important information, indicate missing information, and keep staff up-to-date without requiring a deep dive into the Platform.

Record Facts are curated collections of key information pulled from around the Platform to summarize and visualize what you want your users need to see at a glance. Styling Record Facts makes the visual representation powerful.

The Platform comes loaded with a variety of compelling styled Record Facts, and you can edit them or create your own for both pages and sub-pages. You need edit rights to System Setup > Page View Rules to customize your record facts on pages, and you need edit rights to System Setup > Sub Page View Rules to customize your record facts on sub-pages.

-   Formatting: An advanced user with edit rights to Page View Rules can format Record Facts without any JavaScript knowledge.
-   Conditions: A power user with edit rights to Page View Rules and JavaScript knowledge (or a willingness to learn JavaScript) can create conditional View Rules.

## Add a Page View Rule

Ready to make those facts gorgeous? You can customize your Record Facts on Pages and edit rights.

Note: You can also create View Rules directly from the View Rules tab on the Page or Sub-Page View.

1.  Identify or create your View. You must have a View before you can have a View Rule.
2.  In the navigation menu, click System Setup > Page View Rules.
3.  Click Page View Rule.
4.  Make your selections.
5.  Click Save.

## Customize Record Facts on Sub-Pages

1.  Identify or create your View.
2.  In the navigation menu, click System Setup > Sub Page View Rules.
3.  Click Page View Rule.
4.  Make your selections.
5.  Click Save.

## View Rules Fields

Note: View Rules should always contain mutually exclusive conditions (for example, green if Member OR blue if Faithful Non-Member). If a field meets the condition of multiple View Rules, then multiple Record Facts display. To avoid this, create View Rules that do not overlap.

![Example of a blank View Rule record](../../../../../assets/dd5d6460-e796-11ee-9c0e-02421039f189.png)

View

The View that you're assigning rules to. To style Record Facts, the View is a Facts View, but any View can have View Rules.

Note: The View must have a field list for View Rules to work.

Field Name

The specific column the View Rule applies to. If the column has an alias, refer to the alias.

Condition

The conditions to apply this formatting. This must be expressed in JavaScript using {value} token and is evaluated as "true" (formatting applied) or "false" (formatting not applied).

Text Color

A hex code or color name for text color. If blank, the text is white.

Background Color

A hex code or color name for background color. If blank, the background is gray. Want to match new background colors to the provided Record Facts? Check out [our handy chart](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/record-facts/view-rules#concept-4944).

Image Name

The name of the [Font Awesome](https://fontawesome.com/v5/search?p=2) icon you want to display, using this format: "fa-[image name]".

Note: Be sure to use the version 5 Font Awesome library.

![Font Awesome website showing a drop-down menu where the version is selected](../../../../../assets/e06c8ebd-4696-40df-b3b1-0ec8ff68b81e.png)

Show Percentage

When set to Yes, this value styles as a percentage. If you also define the background color, the percentage displays with a fill bar.

Note: The percentage value itself calculates in the View. See [Record Facts](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/record-facts) for more information.

Show Label

When set to Yes, the column name displays before the column value. If the column is an alias, the alias displays as the label.

Format As

Select the applicable format type for Record Facts you want to make clickable:

-   Color – If selected, your View displays a color box for the selected hex code. You can see an example of what this looks like on System Lookups > Chart Colors.
-   Email – If selected, your email provider launches when you click email addresses from desktop or mobile devices.
-   Phone – If selected, your phone application launches when you click phone numbers from desktop or mobile devices.
-   Blank – Leave this field blank if you don't want to format your Record Facts as one of the other options.

## Background Color Hex Codes

The Platform comes pre-loaded with a variety of great Record Facts. Colors aren't to your liking? No worries! You can do your church your way and customize your own Record Facts colors. Have branded colors for your church? Add those hex codes! Don't have branded colors? The sky's the limit!

Want to use the colors that came with your pre-loaded Record Facts? Here are the hex codes:

![Seven colored rectangles containing the original hex codes](../../../../../assets/ded21b70-c3e6-11ee-be8e-02421039f189.png)

Positive

`#98C697`

Noteworthy

`#CBB145`

Neutral

`#AFC2C9`

Progression

`#ABDDF0`

`#67C5DF`

`#3398BE`

Bad/Warning

`#A94444`

Related concepts  

-   [Record Facts](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/record-facts)
-   [Views](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views)
-   [Grid Layout](https://help.acst.com/en/ministryplatform/help-topics/get-started/navigating-the-platform/layout-options/grid-layout)

Related tasks  

-   [View Rules Examples](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/record-facts/view-rules-examples)
