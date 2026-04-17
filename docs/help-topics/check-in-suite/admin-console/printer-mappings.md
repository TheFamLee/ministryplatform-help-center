---
title: "Printer Mappings"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/admin-console/printer-mappings"
section: "help-topics"
slug: "help-topics/check-in-suite/admin-console/printer-mappings"
topic_type: "topichead"
topic_id: "concept-432"
uuid: "bee9ecc0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:08.508Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Check-In Suite"
  - "Admin Console"
  - "Printer Mappings"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "The Check-In Suite uses the newest technology to add valuable functionality to Events. This standalone application includes three sections: Check-In Kiosk, Classroom Manager, and Admin Console."
  - "Admin Console"
  - "Printer Mappings"
  - "Equipment"
  - "portal"
  - "MinistryPlatform Check-In_Suite"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Printer Mappings

In the Printer Mappings area of the Admin Console in Check-In Suite, you can view and change printer mappings for name tag printing with the [Check-In Kiosk](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-kiosk). Based on the rooms in scope of the [Check-In Suite Home](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-suite-home) settings, the list displays:

-   Building - Room
-   Group
-   Print Server
-   Printer Name

![Image displaying the Printer Mappings tab of the Admin Console. In a grid layout, the Room column is listed on the left, the Print Server column is second from the right, and the Printer Name column is at the far right.](../../../../assets/bef1dc00-c3e6-11ee-be8e-02421039f189.png)

To filter the list to see only mappings related to one specific event, select the event in the Select active event to see group mapping drop-down list. To sort the grid by Room, Print Server, or Printer Name, click the corresponding column header.

Note: If you print to rooms through mapped printers but your event allows RSVP-only participants that aren't associated with a group (thus, have no room mapped), make sure to select and set a Default Printer in the [Kiosk Settings](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-kiosk/kiosk-settings) dialog box.

## Initial Setup

Printer Server records in the Platform determine the list of available Print Servers (Lookup Values > Print Servers). You create these when you install and verify the [Print Service](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/station-setup/configure-print-service) on a machine. In this context, a "Print Server" is a machine with the Kiosk Print Service installed, verified, and running.

![Image displaying the Printer Mappings tab of the Admin Console. The Print Server drop-down list displays three different print servers.](../../../../assets/bf595060-c3e6-11ee-be8e-02421039f189.png)

-   The list of available Print Servers is based on the Print Servers set up.
-   The list of available Printer Names update dynamically based on the Print Server you chose and the printers available on that machine.
-   You can see these mappings in the Platform on the related Room and Room Reservation records. See [Room Fields Related to Check-In Suite](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-system-wide-setup/configure-rooms#reference-7616) for details.

## Unassign a Mapping

1.  From the Check-In Suite Admin Console, click Printer Mappings.
2.  Click the X icon.
3.  Unassign the printer from the Room and Group.

## Edit a Mapping

1.  From the Check-In Suite Admin Console, click Printer Mappings.
2.  Click the pencil icon.
3.  Change the Print Server and/or Print Name.

Related tasks  

-   [Configure a Printer](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/station-setup/configure-a-printer)

Related reference  

-   [Printers](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/station-setup/printers)
-   [Check-In Setup Troubleshooting](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/station-setup/check-in-setup-troubleshooting)
