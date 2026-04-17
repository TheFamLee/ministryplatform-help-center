---
title: "Search & Check In"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/search--check-in"
section: "help-topics"
slug: "help-topics/check-in-suite/search--check-in"
topic_type: "topicref"
topic_id: "reference-3926"
uuid: "bed4b710-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:08.346Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Check-In Suite"
  - "Search & Check In"
keywords:
  - "Check-In Suite"
  - " Check-In Search"
  - "Check-In Kiosk"
  - "pre-check"
  - "search options"
  - "portal"
  - "MinistryPlatform Check-In_Suite"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Search & Check In

## Search Options

In the Check-In Kiosk, you can search by the following fields:

-   Name – Enables users to search by First Name, Nickname, and/or Last Name.
    -   You can use commas (for example, Last Name, First Name or Last Name, Nickname).
    -   You can use spaces (for example, First Name Last Name or Nickname Last Name).
    -   You can enter partial names (for example, "Smi, Za" for Zane Smith).
-   Phone – Enables users to search by Phone Number (Mobile or Home).
    -   You can use dashes, but they aren't required.
-   ID – Enables users to search by Household_ID or Card_ID, located in the Contact record. This search method only returns exact matches or the entire Household depending on the ID Card Behavior set in the [Check In Kiosk Settings](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-kiosk/kiosk-settings) dialog box.
-   Pre-Check (QR Code) – This option works with apps from PocketPlatform, Online Giving, or Points North and assumes the use of barcode scanners. These apps show the Events a Household registered for or they're expected to attend through Group Participation (limited by the current date). Once they select which family members check into which Events, a Pre-Check generates. Scan this at any kiosk to complete all selected check-ins (Event Participants with a 02 Registered Status) and, if applicable, print labels.
    
    Note: All Pre-Check Codes use a unique syntax starting with "pre" (for example, PRE | YYYY-MM-DD | Household ID) so they don't interfere with the ID Card method.
    
    Note: When you scan the QR Code, you may need to click Search to get labels to print. To bypass the need to click Search, you may configure a hard return within your scanner once it reads the code, so that the scanner presses enter after it reads the code. The setting or steps to configure this are specific to the scanner.
    

You must enter a minimum of three characters into the Search box to return search results (for example, "Chr" or "C,M"). If your Household ID is less than three numbers, add preceding zeros.

![Image displaying the Check-In Suite's Search Header, with "Re, Mel" in the search bar.](../../../assets/bedb94e0-c3e6-11ee-be8e-02421039f189.png)

The search results return to the Search screen if you don't take action within 30 seconds.

Note: There is no longer a Configuration Setting for "CHECKIN, SearchInstructions" because of internationalization. If needed, you can change it in the [Kiosk Theme](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/admin-console/kiosk-themes/add-a-kiosk-theme).

Related concepts  

-   [Search Results Appearance](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/search--check-in/search-results-appearance)
-   [Event Participants](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/search--check-in/event-participants)
-   [Pre-Check Check-In](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/search--check-in/pre-check-check-in)

Related reference  

-   [Troubleshooting Pre-Check Check-In](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/search--check-in/troubleshooting-pre-check-check-in)

## Pages in this section

- [Search Results Appearance](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/search--check-in/search-results-appearance)
- [Event Participants](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/search--check-in/event-participants)
- [Pre-Check Check-In](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/search--check-in/pre-check-check-in)
- [Troubleshooting Pre-Check Check-In](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/search--check-in/troubleshooting-pre-check-check-in)
