---
title: "Check-In Setup Troubleshooting"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/station-setup/check-in-setup-troubleshooting"
section: "help-topics"
slug: "help-topics/check-in-suite/station-setup/check-in-setup-troubleshooting"
topic_type: "topicref"
topic_id: "reference-39"
uuid: "09c60c60-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:42:24.608Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Check-In Suite"
  - "Station Setup"
  - "Check-In Setup Troubleshooting"
keywords:
  - "network service user"
  - "machine name"
  - "print service issue"
  - "local print service not found"
  - "print service is outdated or mismatched versions"
  - "slow printing"
  - "Troubleshooting"
  - "portal"
  - "MinistryPlatform Check-In_Suite"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Check-In Setup Troubleshooting

## Printing Service Notes

-   Once installed, you should not have to download the service on this machine for future Check-In Kiosk sessions.
-   The Check In Suite Print Service runs using the "Network Service" user, meaning it must use Printer defaults, not printer preferences.
-   If you are using Windows Home, it may be necessary to grant permissions to the "Network Service" user account to print and manage documents. This is located under the Security options in your printer properties.
-   A unique machine name is required. The service cannot be run on two machines with the same name.
-   The machine should be set to the correct current time. If the clock is too far in the future or the past, the Print Service will not be able to verify.

## Local Print Service Not Found

![Image displaying the Local Print Service Not Found dialog box.](../../../../assets/09ce70d0-c3e7-11ee-be8e-02421039f189.jpg)

The Print Service install/verification feature is not available on mobile devices. See more information in the Remote Printer section.

## Print Service Is Outdated or Mismatched Versions

Print Service may need to be stopped using the Services control panel on the server prior to updating.

For mismatched or outdated versions, download and reinstall the service by following the directions under the Configure Print Service section.

![Image displaying the Local Print Service Version Mismatched dialog box.](../../../../assets/09dbb740-c3e7-11ee-be8e-02421039f189.png)

The mismatched version dialog error will indicate the current Service Version and Required Version needed for program operation.

## Slow Printing

Here are some known causes for slow printing that you can address:

-   Downsize large images to actual size.
-   Convert color and grayscale images to Black and White bitmaps.
-   [Encode and embed](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/admin-console/label-sets-name-tags/label-design) linked images.
-   Select the “Room" or “Enable Default Printer” options in the Kiosk Print Settings, rather than “Specific Printer". You do not have to use a remote printer to use these options. You can either enable the default printer or map the printer to the appropriate room.

Related concepts  

-   [Printer Mappings](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/admin-console/printer-mappings)

Related tasks  

-   [Configure a Printer](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/station-setup/configure-a-printer)
-   [Configure Print Service](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/station-setup/configure-print-service)

Related reference  

-   [Station Setup](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/station-setup)
-   [Printers](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/station-setup/printers)
-   [Kiosk Setup](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/station-setup/kiosk-setup)
