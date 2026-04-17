---
title: "Kiosk Setup"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/station-setup/kiosk-setup"
section: "help-topics"
slug: "help-topics/check-in-suite/station-setup/kiosk-setup"
topic_type: "topicref"
topic_id: "reference-9529"
uuid: "08dc6fb0-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:42:23.110Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Check-In Suite"
  - "Station Setup"
  - "Kiosk Setup"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "The Check-In Suite uses the newest technology to add valuable functionality to Events. This standalone application includes three sections: Check-In Kiosk, Classroom Manager, and Admin Console."
  - "Station Setup"
  - "Kiosk Setup"
  - "Equipment"
  - "portal"
  - "MinistryPlatform Check-In_Suite"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Kiosk Setup

Once the station is ready to be used, you can configure the events, themes, and label sets for each specific station using the [Check-In Kiosk](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-kiosk/kiosk-settings) Settings.

Tip: If you're using a Windows touchscreen device, you might want to disable the "pinch to zoom" feature. To do that, open your Windows Settings, click Bluetooth & devices then Touchpad, expand Scroll & zoom, and clear the Pinch to zoom option.

## Auto URL

To simplify the steps needed to use a station for Check-In Kiosk each week, take advantage of the Auto URL feature. This creates a link that can be put on the station desktop that launches Check-In Kiosk with all the necessary settings preset. See [Kiosk Settings](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-kiosk/kiosk-settings) for details.

Tip: If you're using a Check-In Suite Auto URL as your Homepage in a Firefox browser, each pipe '|' character in the contents of the Auto URL will cause a new Firefox tab to open. Replacing the '|' character with '%7c' has proven as a viable workaround solution to correctly launch the Auto URL for any churches who want to save Check-In Suite as their Homepage in this browser. For more information related to this, visit [Firefox Support](https://support.mozilla.org/en-US/kb/home-page-pipe-character-opens-extra-tabs-firefox).

## Barcode Scanner

You can optionally use a barcode scanner in conjunction with Check-In Kiosk or the Roll Scan Attendance Tool. This barcode scanner can read the barcode from an ID card given to each family or participant or from the Selected Group Roll Scan Roster report.

Tip: Using barcodes requires additional setup and ongoing maintenance. All ID card values should be numerical values only. Many churches find it simpler to use the standard search by phone number approach that comes standard with Check-In Suite.

If you choose to use a barcode scanner, a SPoC must complete a one-time initial setup:

-   A standard Code 39 Barcode Reader (USB) and install it on the SQL server.
-   Install the barcode font on the SQL server and workstation. The font either comes with your barcode scanner, or you can download it by searching online for IDAutomationHC39M Free Version.
-   Additionally, you must set up the participant's Contact records appropriately by adding an appropriate value to the ID Card field with the value of the barcode. This must be done on an ongoing basis to ensure the appropriate people are able to check in using a barcode. Once a Contact record has an ID Card value, that value may be entered into check-in, either via the keyboard or a barcode scanner. Whether the individual or the Household for that Contact will be returned, depends on the ID Card Behavior selected in the [Check-In Kiosk Settings](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-kiosk/kiosk-settings).

## QR Code Scanner

If you are using Online Giving's Church App or the PocketPlatform App to generate a pre-check / fast pass QR Code for Check-In Kiosk, you need a 2D scanner to decode the QR Code connected to the Check-In station to read the QR Code and convert it to a specially formatted search string on the Search page of Check-In Kiosk.

No specific brand/model is required. No special font is required. No additional Contact or Participant configuration is required as the QR Code uses Household, Event, and Participant information already in the Platform as part of setting up Events for check-in.

Check-In Kiosk Examples:

![Image displaying a kiosk with two check-in screens, keypads, and printers..](../../../../assets/08e5e590-c3e7-11ee-be8e-02421039f189.png)![Image displaying the kiosk from the side.](../../../../assets/08f28fc0-c3e7-11ee-be8e-02421039f189.png)

![Image displaying the kiosk router plugged in inside the kiosk's cabinet.](../../../../assets/08ff6100-c3e7-11ee-be8e-02421039f189.png)![Image showing the kiosk with one screen, scanner, printer, and keypad.](../../../../assets/090bbd10-c3e7-11ee-be8e-02421039f189.png)

![Image displaying the kiosk mounted on a wall.](../../../../assets/09181920-c3e7-11ee-be8e-02421039f189.png)

Related tasks  

-   [Configure a Printer](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/station-setup/configure-a-printer)
-   [Configure Print Service](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/station-setup/configure-print-service)

Related reference  

-   [Station Setup](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/station-setup)
-   [Printers](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/station-setup/printers)
-   [Check-In Setup Troubleshooting](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/station-setup/check-in-setup-troubleshooting)
