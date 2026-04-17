---
title: "Family & Care Notes"
description: "With Family Care Notes, you can make quick notes to follow up on an action for a specific family. Log Family Care Notes through the Check-In Kiosk and view them in the Household Care Log page in MinistryPlatform."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-kiosk/family--care-notes"
section: "help-topics"
slug: "help-topics/check-in-suite/check-in-kiosk/family--care-notes"
topic_type: "topicref"
topic_id: "concept-8854"
uuid: "e998be60-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:17:11.189Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Check-In Suite"
  - "Check-In Kiosk"
  - "Family & Care Notes"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "The Check-In Suite uses the newest technology to add valuable functionality to Events. This standalone application includes three sections: Check-In Kiosk, Classroom Manager, and Admin Console."
  - "Check-In Kiosk"
  - "With Family Care Notes, you can make quick notes to follow up on an action for a specific family. Log Family Care Notes through the Check-In Kiosk and view them in the Household Care Log page in MinistryPlatform."
  - "portal"
  - "MinistryPlatform Check-In_Suite"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Family & Care Notes

> With Family Care Notes, you can make quick notes to follow up on an action for a specific family. Log Family Care Notes through the Check-In Kiosk and view them in the Household Care Log page in MinistryPlatform.

## Initial Setup

A SPoC must complete one-time initial setup in order to utilize Family Note functionality. Go to Administration > Configuration Settings, and update the [following settings](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-kiosk/family--care-notes).

CIM, FamilyNoteCareContact

The Contact ID assigned to all Family Notes created by Check-In.

CIM, FamilyNoteCareOutcomeID

The Care Outcome given to all Family Notes created by Check-In.

CIM, FamilyNoteCareTypeID

The Care Type given to all Family Notes created by Check-In.

## Access Family Notes

You can find Family Notes entered during Check-In Kiosk in the Household Care Log page of MinistryPlatform. To follow-up on these Family Notes, you must have access to the Household Care Log page. Alternatively, a SPoC could create a [filtered page](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/pages/filtered-pages) that gathers all the Family Notes to one page and does not show the other Household Care Log entries. This helps maintain confidentiality.

## Care Notes

With Care Notes, you can gather information related to Participants checking in. If you enable a Care Note prompt, anyone that prints a label with the [Care Note token](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/admin-console/label-sets-name-tags/label-design) must enter information into a pop-up prompt before they can complete the check-in process (after you've selected Participants, but before you've printed tags).

Care Note content varies based on what the person checking in adds to the Care Note. If this token is on an applicable label, the Participant checking in can enter a Care Note before labels print.

Care Note Examples

Care Notes are great to gather information that might vary from week to week. Some examples include:

-   "Emergency text number"
-   "What campus are you worshiping at today?"
-   "Please let us know if you won't be in the Main Sanctuary"

## Edit the Care Note Prompt Text

You can edit the Care Note Prompt text in the [Themes](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/admin-console/kiosk-themes/add-a-kiosk-theme) section of the Admin Console.

## Enable the Prompt

Enable the Care Note prompt for any [Label Set](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/admin-console/label-sets-name-tags) and/or Label Type. To enable, add the [Care Note token](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/admin-console/label-sets-name-tags/label-design) to the appropriate labels.

## Disable the Prompt

DIsable the Care Note prompt for any [Label Set](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/admin-console/label-sets-name-tags) and/or Label Type. To do so, remove the [Care Note token](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/admin-console/label-sets-name-tags/label-design) from the appropriate label(s).

## Access Care Notes

Find Care Notes entered from Check-In Kiosk in the Notes field of the [Event Participant record](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/event-participants) for the Event the individual checked into.

Related concepts  

-   [Check-In Kiosk](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-kiosk)
-   [Kiosk Settings](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-kiosk/kiosk-settings)
-   [Check-In Options](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-kiosk/check-in-options)

Related tasks  

-   [Add or Edit a Family](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-kiosk/add-or-edit-a-family)
-   [Check in a Guest](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-kiosk/check-in-a-guest)

## Add a Family Note

-   A SPoC must complete one-time initial setup to use Family Notes.

1.  At a workstation in Attended Mode (or Unattended Mode using the Attendant Password), search for the family.
2.  Click Family Notes.
3.  Enter the note.
4.  Click Save.
