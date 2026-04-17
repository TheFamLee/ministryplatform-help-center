---
title: "Care Connect Details"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/connect-suite/care-connect/care-connect-details"
section: "help-topics"
slug: "help-topics/connect-suite/care-connect/care-connect-details"
topic_type: "topicref"
topic_id: "concept-3923"
uuid: "c7590b20-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:11.546Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Connect Suite"
  - "Care Connect"
  - "Care Connect Details"
keywords:
  - "carelife"
  - "care life"
  - "care connect"
  - "careconnect"
  - "care connect details"
  - "portal"
  - "MinistryPlatform Connect_Suite"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Care Connect Details

The Care Case Details window provides a deep-dive into the selected care case, including visibility to Care Log entries and Prayer Requests. You can also update or create new Care Case entries or open a new care case. Need to go back to full list? Just click the X at the top right or click Care Connect in the navigation menu.

Care Case Details

Everything you need to know about the current care case.

-   Header/Title: Shows the Household Name, Care Type, and Start Date.
-   Care Case Type: Select from your church's Care Case Types.
-   Start Date: The date the Care Case was opened.
-   End Date: The date the Care Case was closed.
-   Status:
    -   New: Indicates the Care Case Start Date is no more than 14 days old.
    -   Open:
        -   Active: Has current, incomplete Household Care Log entries (Action Date is in the future and Completed set to No) and End Date is blank or in the future.
        -   Lapsed: Has overdue, incomplete Household Care entries (Action Date is in the past and Completed set to No) and End Date is blank or in the future.
        -   Needs Review: All Household Care Log entries are marked complete (Completed set to Yes) and End Date is blank or in the future.
            
            Note: Only Care Case Administrators can review and close a Care Case.
            
    -   Closed: Indicates the Care Case End Date is in the past.
-   Description: A description of the care that needs to be provided.
-   Case Manager: The default image attached to the Case Manager's Contact Record displays, if available.

Household Care Log

The associated Household's Care Log. Defaults to show incomplete and overdue Care Log entries. Select Show Completed to include completed Care Log entries.

Prayer Requests

A read-only list of [prayer requests](https://help.acst.com/en/ministryplatform/help-topics/platform/care) associated with the Care Case, displayed newest to oldest. Prayer requests with visibility "1-Private" do not display.

Needs

A read-only list of any [Needs](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect) associated with the Care Case, displayed newest to oldest.

Contact Information

An overview of the demographic information available for the Contact assigned to the Care Case. Tap the Contact's name under the image to see available information, including email address, phone number, Congregation, Participant Type, and more.

-   Image:
    -   If available, the default image attached to Care Case's Contact displays.
    -   If there is no image attached to the Care Case's Contact, the default image attached to the Care Case's Household displays.
    -   If there is no image attached to the Care Case's Household and there is a map available, the map displays the full width of the panel.
-   Map:
    
    -   If the Latitude or Longitude are available, the Care Case's location map displays.
    -   If the Care Case's Latitude or Longitude are not available, the Household's address displays.
    
    Note: Maps are part of CloudServices [Geocoding Utility.](https://help.acst.com/en/ministryplatform/help-topics/cloudservices/geocode-utility)
    

Household Information

An overview of the demographic information available for the Household associated with the Care Case.

## Actions

From Care Case Details

-   Close the Care Case: From the Menu, select Close Case and confirm this selection. This sets the End Date on the Care Case record.
-   Edit the Care Case: From the Menu, select Edit Case.
-   Add a Care Log Entry: From the Menu, select Add Care Log. Select the type of care and action date, and optionally include the time and any notes. The action time is stored in the database as Eastern time.
-   Open a New Care Case: From the Menu, select Add New Care Case, then provide the necessary details.
    -   Household: Household of the currently open Care Case that should receive care.
    -   Contact: Contact of the currently open Care Case who should be contacted.
    -   Care Case Type: A drop-down list sourced from Care Cases > Care Case Types.
    -   Start Date: Approximate date this Care Case began. Added by the user.
    -   End Date: Approximate date this Care Case was resolved. (Not available when adding a new Care Case.)
    -   Case manager: A list of Users who have either the [Care Case Manager or Care Case Administrator](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/care-connect) security role available in the drop-down menu. Added by the user.
    -   Description: An explanation of the Care Case. Added by the user.
    -   Location: A drop-down list sourced from Facilities > Locations, from which to select where the in-person care should occur. If you don't select a location, care will occur in the Contact's home.
    -   Program: Set based on the value in the CLOUDAPPS, DefaultCareProgramID configuration setting. (Not available when adding a new Care Case.)
-   Send a Message: From the Menu, select Send Message to send an email or text message to anyone in the Household associated with the Care Case (if they have an email address or mobile phone number on their Contact record).
    -   See [Get Started with Care Connect](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/care-connect/get-started-with-care-connect) to make sure your church is set up for texting.
    -   Messages are outbound only and are logged in the Platform.
    -   You'll see a confirmation message after the email or text is sent.
-   Call the Location: If you're on a mobile device and the location has a phone number listed, you can tap the phone number to call the location.

From Care Log Entries

-   Edit a Care Log Entry: Tap the pencil to edit a current Care Log entry.

From Contact Info

-   Send a Message: Tap the phone number to send a text message to an individual in the Household associated with the Care Case (if they have a mobile phone number listed on their Contact record).
    -   See [Get Started with Care Connect](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/care-connect/get-started-with-care-connect) to make sure your church is set up for texting.
    -   Messages are outbound only and are logged in the Platform.
    -   You'll see a confirmation message after the text is sent.

Related concepts  

-   [Care Connect Dashboard](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/care-connect/care-connect-dashboard)
-   [Care Connect](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/care-connect)

Related tasks  

-   [Get Started with Care Connect](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/care-connect/get-started-with-care-connect)
-   [Accessing Care Connect](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/care-connect/accessing-care-connect)
