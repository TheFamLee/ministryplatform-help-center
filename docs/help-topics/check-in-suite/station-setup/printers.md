---
title: "Printers"
description: "A non-exhaustive list of printers and print drivers that are compatible with the Check-In Suite."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/station-setup/printers"
section: "help-topics"
slug: "help-topics/check-in-suite/station-setup/printers"
topic_type: "topicref"
topic_id: "reference-5247"
uuid: "08cbf4f0-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:17:38.830Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Check-In Suite"
  - "Station Setup"
  - "Printers"
keywords:
  - "supported"
  - "print drivers"
  - "zebra"
  - "dymo"
  - "brother"
  - "Equipment"
  - "portal"
  - "MinistryPlatform Check-In_Suite"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Printers

> A non-exhaustive list of printers and print drivers that are compatible with the Check-In Suite.

## Non-Exhaustive List of Supported Printers

Zebra Drivers and Models:

-   ZDesigner v. 8 Driver for Windows (Driver Version: 8.6.4.23827)
-   ZDesigner v. 5 Driver for Windows (Driver Version: 5.1.16.7398)

-   ZD200 Series (ZD220d/ZD230d, ZD220t/ZD230t)
-   ZD410 (Zebra Support discontinued)
-   ZD420d (Zebra Support discontinued)
-   ZD421
-   GK420d (Zebra Support discontinued)
-   GX420d (Zebra Support discontinued)

Dymo Drivers and Models:

-   DCD macOS v1.4.2
-   DCD Windows v1.4.2

-   Label Writer 400 (discontinued, but still supported by Dymo)
-   Label Writer 450
-   Label Writer 450 Turbo
-   Label Writer 450 Twin Turbo
-   Label Writer 500 (replaces Label Writer 400)
-   Label Writer 550 (replaces Label Writer 450; requires Dymo brand labels)

If you were using a Brother printer before March 2025, our Support team can assist with questions as long as you're using a previously supported driver and model. These include:

-   Windows - 1.10.0a Brother Driver
-   Windows - 1.7.0b Brother Driver

-   QL-1100
-   QL-1110NWB
-   QL-800
-   QL-800W
-   QL-810W
-   QL-820NWB

Note: We strongly encourage hard-wiring your label printers to your network and/or the local machine. WiFi Printing is not reliable. The label printers' drivers and firmware were not designed or tested by the manufacturers with the load created by a weekend service check-in event. You'll have much more reliable print experiences when printers are hard-wired.

If you use one of those brands but a different model and have printed labels via Check-In Suite successfully, please let us know using the feedback form at the bottom of this help topic. We can review that specific model and, if possible, add it to the supported list.

If you have another label printer brand that you would like to see supported, please email [Support](https://account.acst.com) with your suggestion.

## Printer Setup Notes

-   Zebra brand label printers with cutters are supported; however, due to Zebra driver limitations, in order to cut, these printers require that the Print Service run on a machine with Windows 11 (print server or local machine). Also, they require additional configuration in [Printer Defaults](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/station-setup/configure-a-printer) and [Label Sets](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/admin-console/label-sets-name-tags). The cutter will cut the labels at the end of the print job (not after every label).
-   Minimum label size for Check-In Kiosk is 3x2. Default label sizes are 3x2 and 4x2. If the label size is substantially different, the labels will likely need to be adjusted to fit properly.
    
-   You can run Check-In Suite on an iPad or tablet. If you need to print name tags, printing requires a remote printer on a Windows machine. Bluetooth printing is not supported.
    
-   Printers should be physically plugged into a Windows 11 system using USB or Ethernet for best performance/results. Children's check-in is a high-volume operation and it's important to have fast and stable bandwidth for printing.
    

Related concepts  

-   [Printer Mappings](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/admin-console/printer-mappings)

Related tasks  

-   [Configure a Printer](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/station-setup/configure-a-printer)
-   [Configure Print Service](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/station-setup/configure-print-service)

Related reference  

-   [Station Setup](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/station-setup)
-   [Kiosk Setup](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/station-setup/kiosk-setup)
-   [Check-In Setup Troubleshooting](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/station-setup/check-in-setup-troubleshooting)
