---
title: "January 2025"
description: "Learn more about the Bing-to-Azure migration and other improvements to CloudServices."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/cloudservices/cloudservices-release-notes/january-2025"
section: "help-topics"
slug: "help-topics/cloudservices/cloudservices-release-notes/january-2025"
topic_type: "topichead"
topic_id: "concept-c9r5woeh"
uuid: "d0acc5a1-1e14-469e-9fb5-1b35c989e6b5"
last_modified: "2026-03-03T22:42:55.244Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "CloudServices"
  - "CloudServices Release Notes"
  - "January 2025"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "CloudServices"
  - "CloudServices Release Notes"
  - "Learn more about the Bing-to-Azure migration and other improvements to CloudServices."
  - "Release_Notes 2025"
  - "portal"
  - "MinistryPlatform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# January 2025

> Learn more about the Bing-to-Azure migration and other improvements to CloudServices.

## ![star icon indicating a featured enhancement](../../../../assets/250d1571-b4fe-4a2e-9f16-c34d97121193.png) Bing Maps Replacement

-   If you integrate with Bing Maps to use features like [geocoding](https://help.acst.com/en/ministryplatform/help-topics/cloudservices/geocode-utility) and [distance/drive time](https://help.acst.com/en/ministryplatform/help-topics/cloudservices/distance--drive-time), you may have heard Microsoft is retiring the service on June 30, 2028 for enterprise licenses or June 30, 2025 for free/basic licenses. To continue using certain CloudServices features, you'll want to migrate to [Azure Maps](https://azure.microsoft.com/en-us/products/azure-maps).
    
    Note: Azure Maps is a transactions-based usage offering. Review their [Pricing page](https://azure.microsoft.com/en-us/pricing/details/azure-maps/), and check out their [Nonprofit offers](https://nonprofit.microsoft.com/en-us/getting-started) to see if your organization is eligible.
    
-   Here's what you need to do:
    -   If you're a current Bing customer, you can still use CloudServices without interruption. We added configuration settings to handle this, and you can switch to Azure when you're ready by [updating your Maps API Key](https://help.acst.com/en/ministryplatform/help-topics/cloudservices/get-a-maps-api-key).
    -   If you want to *start* using CloudServices that require an integration, you must set up an Azure account. You'll then need to set your provider in MinistryPlatform after this release. See [Get a Maps API Key](https://help.acst.com/en/ministryplatform/help-topics/cloudservices/get-a-maps-api-key) for steps on how to do this.

## Geocoding Addresses

-   Addresses are now submitted for geocoding only when they meet certain additional criteria, both in a single record (via the webhook) and in the overnight routine. See the details on [Geocode Utility](https://help.acst.com/en/ministryplatform/help-topics/cloudservices/geocode-utility).

## Contact Statuses

-   Fixed an issue where contacts were being reactivated after they had been intentionally inactivated using the Inactivate tool. To avoid this, [Contact Status Management](https://help.acst.com/en/ministryplatform/help-topics/cloudservices/contact-status-management) now ensures a Participant End Date is more than 24 hours before the qualifying activity.
