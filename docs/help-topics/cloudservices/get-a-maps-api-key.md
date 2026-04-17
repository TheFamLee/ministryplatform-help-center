---
title: "Get a Maps API Key"
description: "You must have a map provider API key for CloudServices geocoding and distance and drive time calculations. If you're ready to use these powerful tools, set your maps API key to get started!"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/cloudservices/get-a-maps-api-key"
section: "help-topics"
slug: "help-topics/cloudservices/get-a-maps-api-key"
topic_type: "topicref"
topic_id: "task-7875"
uuid: "c6239860-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:10.607Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "CloudServices"
  - "Get a Maps API Key"
keywords:
  - "bing"
  - "azure"
  - "map api"
  - "geocoding provider"
  - "portal"
  - "MinistryPlatform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Get a Maps API Key

> You must have a map provider API key for CloudServices geocoding and distance and drive time calculations. If you're ready to use these powerful tools, set your maps API key to get started!

Currently, there are two options for map provider: Microsoft Azure or Bing. If you are an existing Bing customer and already have an account, you can continue to use Bing until your [license expires](https://www.microsoft.com/en-us/maps/bing-maps/discontinued-services). If you do not have a Bing account and or want to use these features without interruption, you'll need to create an account with Azure.

Warning: Bing retired their Free Basic Enterprise accounts. If you have the paid service, you can still use your Bing account until your license expires. When you're ready to switch, you can sign up with Microsoft Azure to continue using this service. For more information, see [this topic](https://help.acst.com/en/ministryplatform/help-topics/cloudservices/get-a-maps-api-key).

Here's how to get an Azure API account and key. If you already have a Bing API key, skip to [Add Your Maps API Key](#task-9100) and set your maps provider.

1.  Create an account with [Microsoft Azure](https://azure.microsoft.com/en-us/products/app-service/api/).
    
    Note: Azure Maps is a pay-as-you-go service and requires a credit card. That said, Microsoft offers the Azure Maps service for free up to certain monthly amounts. Check out their [Purchase Options](https://azure.microsoft.com/en-us/pricing/purchase-options/azure-account?icid=azurefreeaccount#free-services) for details. You can start for free but will eventually need to move to the pay-as-you-go account in case you exceed the monthly allowances.
    
2.  Once you create an account, go to the [Azure Portal](https://portal.azure.com/#home).
3.  Log in, and following any necessary prompts to finish setting up your account.
4.  Search for "Azure Maps". You may need to [create an Azure Maps account resource](https://learn.microsoft.com/en-us/azure/azure-maps/how-to-manage-account-keys).
5.  Go to your account settings, and locate your [authentication details](https://learn.microsoft.com/en-us/azure/azure-maps/how-to-manage-authentication). Copy the Primary Key value to your clipboard. This will function as your map API key in MinistryPlatform.

## Add Your Maps API Key

After you copy your maps API Key, add it to the Platform.

1.  In the navigation menu, click Administration > Configuration Settings.
2.  If you're using Azure, set your maps API key. (If you're using Bing, you've already completed this step.)
    1.  Find COMMON, AzureMapsAPIkey.
    2.  Click Edit Record.
    3.  Paste your API Key into the Value field.
        
        Tip: Be sure there are no spaces before or after your API Key.
        
    4.  Click Save.
3.  Set your maps provider.
    1.  Find COMMON, GeocodingProvider.
    2.  Click Edit Record.
    3.  If you're using Azure, enter azure for the Value. If you're a current Bing customer, enter bing.
    4.  Click Save.

Related concepts  

-   [CloudServices](https://help.acst.com/en/ministryplatform/help-topics/cloudservices)
-   [Geocode Utility](https://help.acst.com/en/ministryplatform/help-topics/cloudservices/geocode-utility)
-   [Distance & Drive Time](https://help.acst.com/en/ministryplatform/help-topics/cloudservices/distance--drive-time)
