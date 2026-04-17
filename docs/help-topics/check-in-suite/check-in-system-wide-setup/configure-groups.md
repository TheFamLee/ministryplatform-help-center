---
title: "Configure Groups"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-system-wide-setup/configure-groups"
section: "help-topics"
slug: "help-topics/check-in-suite/check-in-system-wide-setup/configure-groups"
topic_type: "topicref"
topic_id: "concept-5931"
uuid: "08902470-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:41.389Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Check-In Suite"
  - "Check-In System-Wide Setup"
  - "Configure Groups"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "The Check-In Suite uses the newest technology to add valuable functionality to Events. This standalone application includes three sections: Check-In Kiosk, Classroom Manager, and Admin Console."
  - "Check-In System-Wide Setup"
  - "Configure Groups"
  - "portal"
  - "MinistryPlatform Check-In_Suite"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Configure Groups

For a group to display in the Check-In Kiosk and/or Classroom Manager, you must:

-   Include it on the Rooms & Groups tab of an event:
    1.  In the navigation menu, click Events.
    2.  Open the event.
    3.  On the Rooms & Groups tab, click New Room Reservation.
    4.  Select the room, group, and other required fields. Set any other optional values.
    5.  Click Save.
-   Ensure the event is in scope based on the settings selected on the Check-In Suite Home page.

![Image displaying an example event's Rooms & Groups tab.](../../../../assets/0897c590-c3e7-11ee-be8e-02421039f189.png)

You can also see the group's room reservations on the Events & Rooms tab on the Group record.

Tip: Create your first event of the series and add all your rooms and groups on the Rooms & Groups tab. Then, copy your event for the appropriate recurrence. Be sure to copy the Rooms & Groups tab when you copy the event.

If you already created your event series, use the [Event Rooms & Groups Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/event-rooms--groups-tool) to update rooms and groups across the series.

## Group Fields Related to Check-In Suite

Check-In Suite uses [Groups](https://help.acst.com/en/ministryplatform/help-topics/platform/groups/create-a-group) in MinistryPlatform to enhance the check-in process and functionality Kiosk and/or Classroom Manager. Each Group has fields specific to Check-In Suite that you must set correctly for a Group to display in the Check-In Suite.

Secure Check-in

Deprecated field. *Tag security is now controlled in the Admin Console.*

Suppress Nametag

Deprecated field. *The number of tags is now controlled in the Admin Console.*

Suppress Care Note

Deprecated field. *Care Note is determined by a token on the [label set](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/admin-console/label-sets-name-tags/label-design).*

On Classroom Manager

Deprecated field. *Available Groups are determined by associated Event(s).*

## Groups & Name Tags

Groups are associated with [Label Sets (Name Tags)](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/admin-console/label-sets-name-tags) in the Admin Console. The Label Set controls the number of tags, if the tags are "secure", and so on.

Related concepts  

-   [Check-In Suite Settings](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-system-wide-setup/check-in-suite-settings)
-   [Group/Room Overview](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/admin-console/grouproom-overview)
-   [Event Rooms & Groups Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/event-rooms--groups-tool)

Related tasks  

-   [Configure Events](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-system-wide-setup/configure-events)
-   [Configure Rooms](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-system-wide-setup/configure-rooms)
