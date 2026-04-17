---
title: "September 2024"
description: "This release includes a new widget as well as improvements to microsites, event widgets, group widgets, giving widgets, and user widgets."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/widgets/widgets-release-notes/september-2024"
section: "help-topics"
slug: "help-topics/widgets/widgets-release-notes/september-2024"
topic_type: "topichead"
topic_id: "concept-omp77w85"
uuid: "e1262222-b7f1-42d1-9042-97dfa39b5d95"
last_modified: "2026-03-03T22:42:38.299Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Widgets"
  - "Widgets Release Notes"
  - "September 2024"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Explore customizable, mobile-friendly widgets that enhance interaction on your church website."
  - "Widgets Release Notes"
  - "This release includes a new widget as well as improvements to microsites, event widgets, group widgets, giving widgets, and user widgets."
  - "Release_Notes 2024"
  - "portal"
  - "MinistryPlatform Widgets"
source: MinistryPlatform Help Center (ACS Technologies)
---

# September 2024

> This release includes a new widget as well as improvements to microsites, event widgets, group widgets, giving widgets, and user widgets.

## ![star icon indicating a featured enhancement](../../../../assets/250d1571-b4fe-4a2e-9f16-c34d97121193.png) User Label Widget

-   \*NEW\* The [User Defined Labels widget](https://help.acst.com/en/ministryplatform/help-topics/widgets/user-widgets/user-defined-labels) provides more control over the language translations on your microsite. An administrator can create application labels in the Platform, and the appropriate text will display on your site.
    
    ![Gif showing the User Defined Labels widget in action on a microsite](../../../../assets/34585af4-f372-414d-af57-441d6f23da42.gif)
    
-   For all the details and setup steps, see [User Defined Labels](https://help.acst.com/en/ministryplatform/help-topics/widgets/user-widgets/user-defined-labels).

## Microsites

-   For the Online Directory on microsites, we updated the attribute hideaddress so it is set to false by default. This way, the Online Directory on your microsite works the same way as the corresponding widget, and addresses will display if they are allowed to be shared.

## Event Details & Registration

-   \*From the [Idea Board](https://help.acst.com/en/ministryplatform/help-topics/support--services/customer-portal/idea-boards)\*: Fixed an issue where a future date could be entered for Attendee's Date of Birth on minor registrations. Now, a message prompts the user to enter a valid date.
-   Fixed an issue where the user was able to register an adult for minor registration. Now, only children (whose household position is either Minor Child or Adult Child) can be selected in the Register As drop-down list.
-   Fixed an issue where the user was able to register more people than allowed based on the event's Participants Expected field. Now, once that number is reached, the Add Another Person button and the ability to register are hidden.
    
    Note: For paid events, the Participants Expected field is compared with registrants who have a Paid or Awaiting Payment status. If they do not pay within one hour, their registration is changed to Abandoned and their spot(s) become available for another person.
    
-   When a user registers someone using a blank form, the option to update the record on file is now hidden since there's no way to know which contact to update.
-   Fixed an issue where a promo code was being applied to another registrant if the discounted amount exceeded the event registration cost for the first registrant. Promo codes are now applied per registrant.
-   Fixed an issue where the Audit Log was not showing "(on behalf of: [User's name])" on records created by the event registration when an authenticated user registered themself or someone else. Note that the Group Participant record will still show "APIUser" only.

## Event Finder

-   Fixed an issue where public events were showing up even though they were assigned to congregations/parishes with Available Online set to No.

## Group Finder

-   Fixed an issue where full groups (when allowed in the widget configuration) were displaying at the top of the list instead of alphabetically.

## Make a Pledge Widget

-   Fixed an issue where the widget stopped responding and did not create a Pledge record if the amount included a dollar sign ($). Now, only numbers (with or without decimal points) are accepted in the Pledge Amount field.

## My Giving Widget

-   Fixed an issue where donations were not displaying if a Head of Household did not have Donor record. Now, they can see any donations made by a Head of Household whose Statement Type is set to Family.

## My Household Widget

-   \*From the [Idea Board](https://help.acst.com/en/ministryplatform/help-topics/support--services/customer-portal/idea-boards)\*: Fixed an issue where a congregation/campus was displaying as an option in the widget even though Available Online was set to No.
