---
title: "Configure Print Service"
description: "The Check-In Suite Print Service must be installed on a machine that meets the following requirements."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/station-setup/configure-print-service"
section: "help-topics"
slug: "help-topics/check-in-suite/station-setup/configure-print-service"
topic_type: "topicref"
topic_id: "reference-9471"
uuid: "bf0033e0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:08.472Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Check-In Suite"
  - "Station Setup"
  - "Configure Print Service"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "The Check-In Suite uses the newest technology to add valuable functionality to Events. This standalone application includes three sections: Check-In Kiosk, Classroom Manager, and Admin Console."
  - "Station Setup"
  - "The Check-In Suite Print Service must be installed on a machine that meets the following requirements."
  - "Requirements Equipment"
  - "portal"
  - "MinistryPlatform Check-In_Suite"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Configure Print Service

> The Check-In Suite Print Service must be installed on a machine that meets the following requirements.

## System Requirements

Hardware Requirements:

-   2+ Gigs of RAM
-   2+ GHz

Software Prerequisites:

-   NET Framework 4.7.2 (or 4.8)
-   Support for SHA-256

Windows Desktop:

-   Windows 11 (Pro or Enterprise)

Windows Server:

-   Windows 2016 requires updating to v1709 to support SHA-256

Unique machine name:

-   You cannot have the same machine name with another machine also running the Check-In Suite Print Service).

Important: The Check-In Suite Print Service requires installation on a Windows machine. Check-In Suite can be used on other systems, however, for printing label sets, the local machine or the machine with the remote printer must be a Windows machine. Bluetooth printing is not supported.

Related tasks  

-   [Configure a Printer](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/station-setup/configure-a-printer)

Related reference  

-   [Station Setup](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/station-setup)
-   [Printers](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/station-setup/printers)
-   [Kiosk Setup](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/station-setup/kiosk-setup)
-   [Check-In Setup Troubleshooting](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/station-setup/check-in-setup-troubleshooting)

## Install the Print Service

1.  From the Check-In Suite Home screen, click Configure Print Service.
2.  Click Install.
3.  Open the Print Service download.
4.  Click Run to open the Setup Wizard.
5.  Click Next.
6.  Review the install location and change it if needed.
7.  Click Next.
8.  Click Install.
9.  Click Finish.

Once verified, you can click the blue Print Service is Configured button to print a test page. This provides useful data, including the current Print Service version, machine, and a list of connected printers.

## Configure a Local Printer

After you finish installing the print, be sure to configure your printers! Find printer-specific instructions [here](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/station-setup/configure-a-printer). If you don't configure your printers, they might not work as expected.

1.  From the Configure Print Service dialog, click Verify.
2.  If needed, create a URL exception in your browser settings to allow Check-In to communicate with the Print Service: https://127.0.0.1:2016/printService/Test.
    
    Note: Most browsers require this step including Chrome, Firefox, and Edge.
    

Once configured and verified:

-   You will see confirmation that the print service is configured.
-   A Print Server record is created in the Platform.

## Configure a Remote Printer

Important: For remote printing, the Print Service and the system requirements must also be installed on your local network on a server that can talk to your printers. For Dedicated and Shared Cloud churches, this means something other than your MinistryPlatform server. For Self Hosted churches, your MinistryPlatform server is okay but not recommended.

Note: The machine acting as the remote printer does not have to run Check-In Suite, but it must be a Windows machine.

1.  From the Check-In Suite Home screen, click Check-In Kiosk.
2.  Click Settings.
3.  Click Print Settings.
4.  Under Print Labels, choose specific printer or room. This may depend on how your remote printers are organized in your building/kiosks.
5.  Update [Printer Mappings](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/admin-console/printer-mappings) as needed.
