---
title: "Distance & Drive Time"
description: "Review requirements, setup, details, and additional resources for CloudService Distance and Drive Time utilities."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/cloudservices/distance--drive-time"
section: "help-topics"
slug: "help-topics/cloudservices/distance--drive-time"
topic_type: "topicref"
topic_id: "concept-1546"
uuid: "c62baeb0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:10.643Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "CloudServices"
  - "Distance & Drive Time"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "CloudServices"
  - "Review requirements, setup, details, and additional resources for CloudService Distance and Drive Time utilities."
  - "portal"
  - "MinistryPlatform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Distance & Drive Time

> Review requirements, setup, details, and additional resources for CloudService Distance and Drive Time utilities.

Note: [CloudServices](https://help.acst.com/en/ministryplatform/help-topics/cloudservices) is required to leverage this functionality. Contact [Support](https://account.acst.com) to get started.

This utility calculates the number of miles and minutes from a household's address to their congregation's address. Two fields in the Household record (Driving Distance and Driving Time) are populated automatically. You can also use these to pull a list of households within a certain number of miles of their campus or a certain number of minutes of drive time.

## Initial Setup and Requirements

You must set a [Maps API Key](https://help.acst.com/en/ministryplatform/help-topics/cloudservices/get-a-maps-api-key).

Attention: Microsoft is retiring Bing Maps and no longer accepts new Bing Maps for Enterprise customers. When you're ready to switch, you can sign up with Microsoft Azure to continue using this service. For more information, see [this topic](https://help.acst.com/en/ministryplatform/help-topics/cloudservices/get-a-maps-api-key).

ACS Technologies must install and enable this utility. Contact [Support](https://account.acst.com) to request this.

Congregations must have a specified Location (with an address) in order for the routine to compare them with household addresses. It is beneficial to [geocode](https://help.acst.com/en/ministryplatform/help-topics/cloudservices/geocode-utility) these manually at the outset.

## Details

The routine automatically runs overnight and calculate values for up to 5,000 records. This only applies to geocoded addresses, meaning they were processed via the [Geocode utility](https://help.acst.com/en/ministryplatform/help-topics/cloudservices/geocode-utility) or someone manually entered the Latitude and Longitude values on the Address record. It may take a few days to calculate values for all records in the database.

The following fields update in Households: Driving Distance and Driving Time. These will be cleared out if you edit the Address Line 1 value in the corresponding Address record.

Related concepts  

-   [CloudServices](https://help.acst.com/en/ministryplatform/help-topics/cloudservices)
-   [Geocode Utility](https://help.acst.com/en/ministryplatform/help-topics/cloudservices/geocode-utility)
-   [Addresses](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/households-or-families/addresses)
-   [Locations](https://help.acst.com/en/ministryplatform/help-topics/platform/events/facility-management/locations)

Related tasks  

-   [Get a Maps API Key](https://help.acst.com/en/ministryplatform/help-topics/cloudservices/get-a-maps-api-key)
