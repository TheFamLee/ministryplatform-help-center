---
title: "Values & Defaults"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/bmt-configuration/values--defaults"
section: "help-topics"
slug: "help-topics/batch-manager-tool-bmt/bmt-configuration/values--defaults"
topic_type: "topicref"
topic_id: "concept-610"
uuid: "d6a13e90-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:40:55.760Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Batch Manager Tool (BMT)"
  - "BMT Configuration"
  - "Values & Defaults"
keywords:
  - "Save Changes"
  - "Edit Record"
  - "Financial Settings"
  - "Program Record"
  - "BMT"
  - "Batch Manager Tool"
  - "Remove Program"
  - "Add Program"
  - "BMT Drop-down Lists"
  - "Accounting Information"
  - "Remove Event"
  - "Add Event"
  - "Event Management"
  - "portal"
  - "MinistryPlatform BMT"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Values & Defaults

## Available Values

To add values to the Batch Manager Tool drop-down lists:

-   [Edit the program record](#task-1058).
-   [Edit the event record](#task-2788).
-   Add a congregation record to the Platform if you add a campus, language group, or church plant.

To remove values from the Batch Manager Tool Lists:

-   [Edit the program record](#task-1058).
-   [Edit the event record](#task-2788).
-   End date a congregation.
-   Change a pledge to Completed to remove it from the drop-down menu.

## Defaults

Many of the Batch Manager Tool defaults are controlled by [configuration settings](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/bmt-configuration/bmt-settings) like batch entry type, household source, statement frequency, and so on. Also, you can define a global congregation in configuration settings. Programs and events associated with this congregation display in the Batch Manager Tool for all users, regardless of their allowed congregations.

-   COMMON, defaultParticipantType: The participant type assigned to the new donor (for example, engaged participant, participant, or guest). The default is guest.
-   COMMON, DefaultStatementMethod: The method of statement delivery (postal mail, email or online, or no statement needed) assigned to the new donor. The default is postal mail.
-   COMMON, DefaultStatementType: The type of statement (family or individual) assigned to the new donor. The default is family.
-   COMMON, DefaultStatementFrequency: The frequency at which the new donor receives their giving statement (quarterly, annually, or never). The default is quarterly.

## Columns

Show or hide the bank and branch columns based on the BMT, HideBankAndBranch [configuration setting](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/bmt-configuration/bmt-settings). The bank is an optional field that you can set on the donor account record. Some non-US-based churches are required to use this field to ensure deposits clear the respective banks.

For tips and tricks for column navigation and sorting, see [BMT Tips & Tricks](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/bmt-tips--tricks).

## Add or Remove a Program

Manage a setting in the program record to add a program to or remove the a program from the Batch Manager Tool (BMT).

1.  In the Platform, go to Church Structure > Programs.
2.  Click to open the program you want to add or remove.
3.  In the General tab, click Edit Record and scroll to the Financial Settings section.
    
    -   To add the program to the BMT, set On Batch Manager Tool to Yes.
    -   To remove the program from the BMT, set On Batch Manager Tool to No.
    
4.  Click Save.

If you added the program, it will now display in BMT drop-down lists. If you removed the program, it will no longer display in BMT drop-down lists.

## Add or Remove an Event

Manage a setting in the event record to add an event to or remove an event from the Batch Manager Tool (BMT).

1.  In the navigation menu, click Events.
2.  Click to open the event you want to add or remove.
3.  In the General tab, click Edit Record and scroll to the Accounting Information section.
    
    -   To add the event to the BMT, set On Batch Manager Tool to Yes.
    -   To remove the event from the BMT, set On Batch Manager Tool to No.
    
4.  Click Save.

If you added the event, it will now display in BMT drop-down lists. If you removed the event, it will no longer display in BMT drop-down lists.

## Restrict a User to a Congregation

Use [global filters](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/bmt-configuration) to restrict a user to a particular congregation, or programs and events associated with a particular congregation.

1.  In the navigation menu, click Administration > Users.
2.  Open the user record of the person you want to restrict.
3.  Click the Global Filters tab.
4.  Click New User Global Filter.
5.  Select the congregation(s) the person should have access to.
6.  Click Save.

Related reference  

-   [BMT Settings](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/bmt-configuration/bmt-settings)
-   [BMT Tips & Tricks](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/bmt-tips--tricks)
