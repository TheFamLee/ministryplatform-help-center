---
title: "Label Design"
description: "Create, edit, and manage name tags for your Check-In Kiosk with the Admin Console of Check-In Suite. Each Label Set contains at least one label and can contain multiple labels. See the various ways to customize label formats."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/admin-console/label-sets-name-tags/label-design"
section: "help-topics"
slug: "help-topics/check-in-suite/admin-console/label-sets-name-tags/label-design"
topic_type: "topicref"
topic_id: "concept-9498"
uuid: "bf6ead20-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:08.897Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Check-In Suite"
  - "Admin Console"
  - "Label Sets (Name Tags)"
  - "Label Design"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "The Check-In Suite uses the newest technology to add valuable functionality to Events. This standalone application includes three sections: Check-In Kiosk, Classroom Manager, and Admin Console."
  - "Admin Console"
  - "Learn about the Label Types area of Check-In Suite Admin Console."
  - "Create, edit, and manage name tags for your Check-In Kiosk with the Admin Console of Check-In Suite. Each Label Set contains at least one label and can contain multiple labels. See the various ways to customize label formats."
  - "portal"
  - "MinistryPlatform Check-In_Suite"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Label Design

> Create, edit, and manage name tags for your Check-In Kiosk with the Admin Console of Check-In Suite. Each Label Set contains at least one label and can contain multiple labels. See the various ways to customize label formats.

Note: You can only upload and edit Label Sets originally created in the Check-In Suite Admin Console. Label sets created outside of Check-In Suite can lead to an error with the Label Set drop-down menu.

## Dimensions

There are four basic label dimensions available:

-   4 x 2 Zebra
-   3 x 2 Zebra
-   4 x 2 Dymo
-   3 x 2 Dymo

Choose the largest size that is smaller than your physical label. Otherwise, the labels overflow your physical labels and extras will print.

## Work with Labels

Labels are grouped according to the current view. When grouped by Group Role Type, labels sort into Group Participant, Leader, Servant, and RSVP categories. From this view, click the i icon to display Group Mapping information. When grouped by Group Mapping, labels sort into Group categories that show which labels print for which Groups. From this view, click a ticket or person icon to display Group Role Type information.

The system records a history of changes beneath the label preview. If you change the label name or group mappings, the previous values store in the entry. If you change the label design, entries display the username of the person who's logged in and today's date. It doesn't store specific values. History is not included during export.

## Logos & Images

See [Image Optimization](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/admin-console/label-sets-name-tags/image-optimization).

## Format

You can use HTML to further format your labels. Click the HTML Source View button to switch the label editor into HTML editor so you can edit the HTML directly. When finished, click the HTML Source View button again to switch back to the WYSIWYG (what you see is what you get) editor view.

## Absolute Positioning

You can use absolute positioning for items within a label if the label has a relative position.

If you use absolute position on an item, the position calculates from its container. The body is the default container. This means if you just use an absolute position for a stack of three labels, the labels will have all of the absolutely positioned items in the same place for the stack, not in the same place for the individual labels.

If you style a container element as position:relative, then all child elements position relative to the container element. You can use this in conjunction with position:absolute to control the position absolutely within the container. This is how you should use absolute position for items within a label.

## Attributes

For an Attribute to print on a label, you must:

-   [Assign the Attribute to the Participant](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/contacts/contact-attributes).
-   Set the Attribute Type used for identifying personal characteristics in the CIM, PersonalAttributeTypeID [configuration setting](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-system-wide-setup/check-in-suite-settings).

Each Attribute can have an icon that can print on the label to visually represent that Attribute. You can use icons from the Ico-Moon Free icon library or Font Awesome icon library. If you use Font Awesome, note that you can only use v. 5.14.0 in Solid (fas) or Regular (far). For steps, see [Set an Attribute Icon](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/admin-console/label-sets-name-tags/label-design/set-an-attribute-icon).

To spread Attributes horizontally:

-   Enter the attribute name and note on the same line. For example, [Attribute_Name] [Attribute_Note]
-   Adjust the repeat class max height. For example, style="height:165px; max-height:165px;"

You can include any combination of the Attribute tokens on a label. For example, you could include Attribute Icon and Attribute Note to print an icon of a hospital symbol and a list of all medications. Or you could include the Attribute Icon to print just an icon of a puzzle piece to represent Autism without additional words or descriptions. However, the tokens you choose apply to all applicable Attributes.

## Tips & Tricks

-   Remember that the preview is a content preview, not a format preview. Print labels to test formatting. You can Print to PDF or send to a label printer.
-   Tables are helpful and we recommend you use them to help you to use all the available space.
-   Be exact in your height and width. The printers all use 96 dpi so you can see how many pixels you have to use (one inch is 96 px). We recommended an 8 px buffer for the edges.
-   Images must be black and white, small, and in base64.
-   If you can't see the full content of your label in the Editor, you may have an image with too much white space or that isn't in base 64.
-   Be mindful of wrapping pushing other content to another line. We recommend you use set heights and widths and set overflow to hidden.
-   Test, test, test! There are a lot of different scenarios with Check-In Kiosk. Make sure to test them all!

Related concepts  

-   [Label Sets (Name Tags)](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/admin-console/label-sets-name-tags)
-   [Image Optimization](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/admin-console/label-sets-name-tags/image-optimization)

Related tasks  

-   [Set an Attribute Icon](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/admin-console/label-sets-name-tags/label-design/set-an-attribute-icon)
-   [Configure the Security Summary Label](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/admin-console/label-sets-name-tags/label-design/configure-the-security-summary-label)

Related reference  

-   [Tokens for Label Design](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/admin-console/label-sets-name-tags/label-design/tokens-for-label-design)

## Pages in this section

- [Tokens for Label Design](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/admin-console/label-sets-name-tags/label-design/tokens-for-label-design)
- [Set an Attribute Icon](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/admin-console/label-sets-name-tags/label-design/set-an-attribute-icon)
- [Configure the Security Summary Label](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/admin-console/label-sets-name-tags/label-design/configure-the-security-summary-label)
