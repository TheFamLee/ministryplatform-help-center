---
title: "Set Up Facilities"
description: "A step-by-step guide on how to set up facilities in your MinistryPlatform database."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/events/facility-management/set-up-facilities"
section: "help-topics"
slug: "help-topics/platform/events/facility-management/set-up-facilities"
topic_type: "topicref"
topic_id: "task-9312"
uuid: "e65bbbd0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:27.906Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Events"
  - "Facility Management"
  - "Set Up Facilities"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Events"
  - "This section provides in-depth information on facility management within MinistryPlatform, including setting up facilities, buildings, rooms, equipment, reservations, and more."
  - "A step-by-step guide on how to set up facilities in your MinistryPlatform database."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Set Up Facilities

> A step-by-step guide on how to set up facilities in your MinistryPlatform database.

-   A SPoC should work with the appropriate facilities staff to complete the following tasks before using MinistryPlatform to reserve rooms and manage your facilities.

1.  Create [Locations](https://help.acst.com/en/ministryplatform/help-topics/platform/events/facility-management/locations) records.
2.  Create [Buildings](https://help.acst.com/en/ministryplatform/help-topics/platform/events/facility-management/buildings) records.
3.  Create [Rooms](https://help.acst.com/en/ministryplatform/help-topics/platform/events/facility-management/rooms) records, and set Bookable to Yes.
    
    Tip: Set as many as possible with Auto Approve set to Yes.
    
4.  If needed, create [Room Layouts](https://help.acst.com/en/ministryplatform/help-topics/platform/events/facility-management/room-layouts) records.
5.  Create [Equipment](https://help.acst.com/en/ministryplatform/help-topics/platform/events/facility-management/equipment) records, and set Bookable to Yes.
6.  Create or update Event Type records in the [Lookup Values](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/lookup-values) area.
7.  Create [Service Type](https://help.acst.com/en/ministryplatform/help-topics/platform/events/facility-management/services--service-types#reference-3895) records.
8.  Create [Event Services](https://help.acst.com/en/ministryplatform/help-topics/platform/events/facility-management/services--service-types#reference-7469).
9.  Assign appropriate Security Roles:
    1.  Ensure the correct Users display under the Event Management Team security role.
    2.  Ensure the correct Users display under the Facilities Full Rights security role.
    3.  Ensure that all Users who should be able to add an Event have this right from one of their security roles.
    4.  Use the [Impersonate Platform User tool](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/impersonate-users) to ensure specific people can see the pages, tabs, and reports they need.
10.  Create or edit any necessary [Processes](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/processes) under Administration > Processes. Set Active to Yes, and ensure that you assigned all steps to the correct people. The processes that already exist in your system are:
     
     -   Equipment Reservations
     -   Event Approval (this should already be active)
     -   Event Service Requests
     -   Room Reservations
     
11.  Create a few test events that represent normal event scenarios at your church.

Related concepts  

-   [Locations](https://help.acst.com/en/ministryplatform/help-topics/platform/events/facility-management/locations)
-   [Buildings](https://help.acst.com/en/ministryplatform/help-topics/platform/events/facility-management/buildings)
-   [Rooms](https://help.acst.com/en/ministryplatform/help-topics/platform/events/facility-management/rooms)
-   [Event Room Approval](https://help.acst.com/en/ministryplatform/help-topics/platform/events/facility-management/event-room-approval)
-   [Room Layouts](https://help.acst.com/en/ministryplatform/help-topics/platform/events/facility-management/room-layouts)
-   [Equipment](https://help.acst.com/en/ministryplatform/help-topics/platform/events/facility-management/equipment)
-   [Services & Service Types](https://help.acst.com/en/ministryplatform/help-topics/platform/events/facility-management/services--service-types)
-   [Reservations](https://help.acst.com/en/ministryplatform/help-topics/platform/events/facility-management/reservations)
-   [Maintenance Requests](https://help.acst.com/en/ministryplatform/help-topics/platform/events/facility-management/maintenance-requests)
-   [Rooms & Groups](https://help.acst.com/en/ministryplatform/help-topics/platform/events/facility-management/rooms--groups)
-   [Double-Booked Rooms](https://help.acst.com/en/ministryplatform/help-topics/platform/events/facility-management/double-booked-rooms)
