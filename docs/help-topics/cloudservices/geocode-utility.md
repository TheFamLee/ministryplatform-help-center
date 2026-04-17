---
title: "Geocode Utility"
description: "Requirements, setup, details, and additional resources for the Geocode utility."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/cloudservices/geocode-utility"
section: "help-topics"
slug: "help-topics/cloudservices/geocode-utility"
topic_type: "topicref"
topic_id: "concept-7680"
uuid: "c61ba920-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:10.571Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "CloudServices"
  - "Geocode Utility"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "CloudServices"
  - "Requirements, setup, details, and additional resources for the Geocode utility."
  - "portal"
  - "MinistryPlatform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Geocode Utility

> Requirements, setup, details, and additional resources for the Geocode utility.

Note: [CloudServices](https://help.acst.com/en/ministryplatform/help-topics/cloudservices) is required to leverage this functionality. Contact [Support](https://account.acst.com) to get started.

This utility geocodes addresses, and updates the Latitude, Longitude, and Last Geocode Attempt fields on the Address record.

## Initial Setup and Requirements

You must set a [Maps API Key](https://help.acst.com/en/ministryplatform/help-topics/cloudservices/get-a-maps-api-key).

Attention: Microsoft is retiring Bing Maps and no longer accepts new Bing Maps for Enterprise customers. When you're ready to switch, you can sign up with Microsoft Azure to continue using this service. For more information, see [this topic](https://help.acst.com/en/ministryplatform/help-topics/cloudservices/get-a-maps-api-key).

ACS Technologies must install and enable this utility for you. Contact [Support](https://account.acst.com) to request this.

## Details

The routine automatically runs overnight and calculates values for 5,000 records. It may take some time to geocode all addresses in your database. You can send a request to Support to manually run the utility for more records. There is a 20,000 daily limit.

The following fields are updated when you geocode an address: Latitude, Longitude, and Last GeoCode Attempt.

There is a database trigger on addresses. So, if you change Address Line 1, it will clear both the Geocoding values and [Household Distance and Drive Time](https://help.acst.com/en/ministryplatform/help-topics/cloudservices/distance--drive-time) values.

CloudServices attempts to geocode an address if ALL of the following conditions are met:

-   Latitude or Longitude is blank.
-   Last GeoCode Attempt is blank or at least 30 days prior to today.
-   Do Not Validate is set to No.
-   Address Line 1 is not blank.
-   City is not blank.
-   Postal Code is not blank.

Related concepts  

-   [CloudServices](https://help.acst.com/en/ministryplatform/help-topics/cloudservices)
-   [Distance & Drive Time](https://help.acst.com/en/ministryplatform/help-topics/cloudservices/distance--drive-time)
-   [Addresses](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/households-or-families/addresses)

Related tasks  

-   [Transfer Selection Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/transfer-selection-tool)
-   [Trim Selection Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/trim-selection-tool)
-   [Get a Maps API Key](https://help.acst.com/en/ministryplatform/help-topics/cloudservices/get-a-maps-api-key)
