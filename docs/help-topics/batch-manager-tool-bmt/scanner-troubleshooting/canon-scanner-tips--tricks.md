---
title: "Canon Scanner Tips & Tricks"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/scanner-troubleshooting/canon-scanner-tips--tricks"
section: "help-topics"
slug: "help-topics/batch-manager-tool-bmt/scanner-troubleshooting/canon-scanner-tips--tricks"
topic_type: "topicref"
topic_id: "concept-35"
uuid: "214e5ef0-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:42:14.378Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Batch Manager Tool (BMT)"
  - "Scanner Troubleshooting"
  - "Canon Scanner Tips & Tricks"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "An overview of the Batch Manager Tool, what it does, and how you can use it."
  - "Troubleshoot scanning-related issues, including issues with hardware, software, scanner configuration, and more."
  - "Canon Scanner Tips & Tricks"
  - "Equipment"
  - "PDF_printable"
  - "portal"
  - "MinistryPlatform BMT"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Canon Scanner Tips & Tricks

CAUTION: The advice below is our best effort to help you with a product we do not own. These instructions may be outdated. Use at your own risk.

## Cleaning

We recommend you clean your scanner regularly using canned air or other scanner-approved cleaning products. Clean the scanner (particularly the rollers) to help prevent it from grabbing multiple checks at once.

## Adjust Thickness

Use the knob on the side of the scanner to change the allowance of document thickness in the scanner back and forth. If it's set for a thick document, it is more likely to double feed.

## Double Feed

Canon's double feed detection stops scanning for double feeds, misfeeds, and jams. However, when you use the BMT, this feature is only active for the Checks Only scan option. The BMT disables double feed detection for Checks + Envelopes and Envelopes Only scan options because envelopes, being two layers, are always read by the scanner as a double feed.

Otherwise, if you are getting invalid double feed warnings, try one of the following methods (availability might vary based on model):

-   Adjust the separation roller gap.
-   Turn off separation mode.
-   Turn off the double feed detection.

## Manuals

For more information about Canon scanner settings, see the [CR 135/190](https://acstech.deploy.heretto.com/v4/deployments/UylwlRta7vevowZCXFzZ/object/7346f190-e0ac-11ee-9c0e-02421039f189?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJodHRwczovL2pvcnNlay5jb20vZXpkX29yZ2FuaXphdGlvbiI6ImFjc3RlY2giLCJodHRwczovL2pvcnNlay5jb20vZXpkL29iamVjdF91dWlkIjoiNzM0NmYxOTAtZTBhYy0xMWVlLTljMGUtMDI0MjEwMzlmMTg5IiwiZXhwIjoxNzc2NDU2MTY0LCJqdGkiOiI5MTNjOGU1ODc0Y2M0MzIzODRlZmEyYTFlNjBjZWRjZCIsImh0dHBzOi8vam9yc2VrLmNvbS9lemRfZmlsZXNldCI6IlV5bHdsUnRhN3Zldm93WkNYRnpaIn0.WwfqwYhr501Nk6AgzAJBoGfcfHWgtifvEdiZZJPIrBI&response-content-disposition=filename%3D%22cr-135i-190i_instructions.pdf%22) Canon manual.

Note: We strongly advise you do not install the Ranger driver back on your system. Having multiple drivers installed on the same machine for the same hardware can cause issues. Please use the Canon Scanner Utility, Canon driver properties, or the scanner itself to tweak your scanner settings and preferences.

## Endorse Checks

For physical endorsement, [select supported Canon models](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/install-your-check-scanner#reference-5373) with print capabilities supported by the scanning service.

Tip: Make sure that your scanner has the appropriate ink cartridge installed.

Endorsement text precedes image capture, so you'll see the endorsement on image Check_Back.

-   Sample Endorsement Text: "Deposit Only Acct #10078076 Grace Church"

## Configure Physical Endorsement

1.  In the BMT, click a batch to open it.
2.  Click Scan then Scanner Settings.
3.  Enter the text you want to print in the Print Endorsement field.
    
    -   When the Print Endorsement field is blank, there is no endorsement.
    -   Endorsement text may contain spaces, must not exceed 30 characters, and is limited to one line of text (no carriage returns).
