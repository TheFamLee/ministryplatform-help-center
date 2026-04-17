---
title: "Install Your Check Scanner"
description: "Instructions to install the check scanner you want to use with the Batch Manager Tool, including a list of supported scanners."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/install-your-check-scanner"
section: "help-topics"
slug: "help-topics/batch-manager-tool-bmt/install-your-check-scanner"
topic_type: "topicref"
topic_id: "task-1248"
uuid: "202213f0-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:17:41.511Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Batch Manager Tool (BMT)"
  - "Install Your Check Scanner"
keywords:
  - "canon"
  - "digital check"
  - "epson"
  - "Equipment"
  - "portal"
  - "MinistryPlatform BMT"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Install Your Check Scanner

> Instructions to install the check scanner you want to use with the Batch Manager Tool, including a list of supported scanners.

-   Before you begin, make sure you have a supported scanner. See our [list of supported scanners](#reference-5373) for more information.

Important: The Batch Manager Tool requires a Windows 11 machine with Microsoft. NET 4.5.2 installed to use the Batch Manager Scanning Service. The scanning service only runs on Windows; you cannot install it on a Mac computer.

1.  Install the drivers for your supported check scanner on your Windows computer. See brand-specific directions below.
    
    -   Canon: Use the driver that came with your Canon scanner. Visit [Canon's support site](https://www.usa.canon.com/support/software-and-drivers?srsltid=AfmBOopynXaeuz2a2BN_lR-ki8eosCSUNEroBLRG-qwJ6jt33HMd6Qzu), and download the latest version of your version.
    -   Digital Check: Use the driver that came with your Digital Check scanner. The driver (required) and testing utility (optional) are two separate installation packages.
    -   Epson: Use the driver that came with your Epson scanner.
    
2.  Be sure you're running Windows 11.
3.  Connect your scanner. Your computer should recognize and install the device.

Proceed to the [BMT configuration](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/bmt-configuration).

## Supported Scanners

Digital Check

TS230, TS240, and TS500 check scanners with native driver. See the [Digital Check driver download page](http://www.digitalcheck.com/drivers/).

For the TS500, if the check scanner reseller asks if we use their API, the answer is "Yes, MinistryPlatform uses Digital Checks API version 17.02 to support the TS500 scanner."

Epson CaptureOne

TM-S1000 and TM-S2000 (30, 60, or 90 DPM) with native driver. See the [Epson driver download page](https://epson.com/Support/Point-of-Sale/Check-Scanners/Epson-CaptureOne-%28TM-S1000%29/s/SPT_A41A266111).

The Epson won't communicate with Windows 7 USB 3.0 unless the PC uses the Microsoft USB driver. Use Windows 11 or a PC that uses Microsoft USB drivers.

Note: There are two Epson TM-S1000 models - both with the same exact model number! One model is a multi-feed (scans multiple checks at once) and the other is only a single-feed (only scans one check at a time). We encourage you to do your church your way, but it seems like the multi-feed model serves you best.

Canon

CR-120, CR-120N, CR-150 with the CR-150_120_Driver.V.1.2.11709.20001SP2 driver.

CR-L1, CR-190i-II with the CR-190i_135iCanonDriverV.1.19 driver.

Canon scanners require the native Canon driver, not the Ranger driver. If needed, first uninstall the Ranger driver and then install the appropriate native Canon driver.

Tip: We can recommend [Bank Systems Marketing](https://banksystemsmarketing.com/), who specialize in selling, financing, and servicing Digital Check and Canon check scanners.

Related tasks  

-   [Install Scanning Service](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/bmt-configuration/install-scanning-service)
-   [Configure the Scanning Service](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/bmt-configuration/configure-the-scanning-service)
-   [Scanning Checks](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/scanning-checks)

Related reference  

-   [Scanner Troubleshooting](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/scanner-troubleshooting)
