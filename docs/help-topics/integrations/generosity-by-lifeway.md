---
title: "Generosity By Lifeway"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/integrations/generosity-by-lifeway"
section: "help-topics"
slug: "help-topics/integrations/generosity-by-lifeway"
topic_type: "topicref"
topic_id: "concept-3853"
uuid: "cd0e87c0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:17:00.133Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Integrations"
  - "Generosity By Lifeway"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "MinistryPlatform can be integrated with a variety of software and services to create solutions for the real challenges your church faces."
  - "Generosity By Lifeway"
  - "Integration"
  - "portal"
  - "MinistryPlatform Integrations"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Generosity By Lifeway

Generosity by LifeWay is an online giving solution designed to nurture generous hearts using all six channels of digital giving available to today's giver (Online, Text, App, Crowdfunding, Non-cash, and Events) while leveraging and updating your MinistryPlatform data!

## Cost

There is no charge from ACS Technologies for configuring the integration.

Fees from Generosity by LifeWay are assessed as per each church's individual contract agreement.

## Giving Through Generosity

Church Members make a gift through a donation page embedded on their website, the mobile app, and text giving.

## Generosity Backoffice

Gifts are listed under the Donations Tab in the Digital Giving Platform Back Office.

## Support

Support is provided by Generosity by Lifeway. Their Support team can be reached by phone at 1-844-647-4413.

## See Also

-   [Generosity by Lifeway Website](https://lifewaygenerosity.com/)

## Integration Configuration

-   You must have an account with Generosity by LifeWay first.

Tip: Best Practice is to create a NEW company contact using the Add/Edit Company tool, then create a NEW user for each integration. Set up your [API Client](https://help.acst.com/en/ministryplatform/developer-resources/developer-resources/giving-developers-access) before configuring this integration. Be sure to grant Administrative rights to the new API user!

1.  In the navigation menu, click Administration > API Clients.
2.  Click New.
3.  Enter Generosity for Display Name and Client ID.
4.  Enter a Client Secret. This is the "password" used by Generosity by LifeWay to access your MinistryPlatform database.
    
    Tip: We recommend using the Password Generator to generate a secure value. Click the magic wand icon ![wand with surrounding stars](../../../assets/0ede910f-9044-4743-b28a-1716294230f6.png) beside the field to open the Password Generator and select the options you want.
    
5.  Select the appropriate Client User.
    
    Note: The Client User you choose or create must have a Security Role with Administrator rights.
    
6.  For Authentication Flow, select Authorization Code, Implicit, Hybrid, Client Credentials, or Resource Owner. All other settings can remain the same.
7.  Click Save.

## Integration into MinistryPlatform

Donations automatically transfer into MinistryPlatform. However, you must assign the donors using the [Assign Donor Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/assign-donor-tool).

Note: If the Designated Fund Name in Generosity does not match a Statement Header in MinistryPlatform, the iDonate Fund name is listed in the Notes section of the Donation Distribution.

1.  In the navigation menu, click Contributions > Donations.
2.  Change the view to 0\. Reassign Donor to find unassigned donors.
3.  Run the [Assign Donor Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/assign-donor-tool).
