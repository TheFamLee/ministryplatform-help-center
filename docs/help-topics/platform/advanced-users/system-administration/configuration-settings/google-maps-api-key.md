---
title: "Google Maps API Key"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings/google-maps-api-key"
section: "help-topics"
slug: "help-topics/platform/advanced-users/system-administration/configuration-settings/google-maps-api-key"
topic_type: "topicref"
topic_id: "concept-6321"
uuid: "c7c8e3f0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:11.055Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Advanced Users"
  - "System Administration"
  - "Configuration Settings"
  - "Google Maps API Key"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "While we designed MinistryPlatform with the casual user in mind, there's still plenty for the advanced user. It's what empowers you to do your church your way! If you have access to the Administration, System Setup, and System Lookup pages, you're an advanced user! The articles in this section tell you what you need to know to keep everything in good shape for all your users."
  - "System Administration"
  - "Configuration Settings"
  - "Google Maps API Key"
  - "administrator"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Google Maps API Key

You must have a Google Maps Javascript API key to use mapping features in the following tools and applications:

-   [Map My Selection Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/map-my-selection-tool)
-   [Add/Edit Family Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/addedit-family-tool)
-   [My Households Widget](https://help.acst.com/en/ministryplatform/help-topics/widgets/user-widgets/my-household/configuring-my-household)
-   [Care Connect](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/care-connect)
-   [Record Insights](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/record-insights)

Before you start, make sure you can access the Google Cloud console: [https://console.cloud.google.com/google/maps-apis/](https://console.cloud.google.com/google/maps-apis/)

Note: You must have a Billing Account to use API keys. There is an [Always Free Tier](https://cloud.google.com/free) and you won't be changed unless you upgrade. This tier is essentially a monthly credit from Google. You'll need to provide a credit card to cover any possible charges over the credit amount. Mapping data points does not incur a cost.

## Need Help?

Review the [Getting Started guide (devleopers.google.com)](https://developers.google.com/maps/get-started) for additional help in completing the following steps. And check out the following resources from Google:

-   [Obtain an API Key](https://developers.google.com/maps/documentation/javascript/get-api-key)
-   [Transition an old API Key](https://mapsplatform.google.com/)
-   [Manage Existing Keys](https://console.cloud.google.com/apis/dashboard)
-   [Error Messages](https://developers.google.com/maps/documentation/javascript/error-messages)

## Enable the APIs

You'll need to enable all of the following APIs in the API Library of the [Google Cloud console](https://console.cloud.google.com/google/maps-apis/). To do so, select each one and click Enable. If you don't enable these APIs, your maps won't render.

-   Maps Embed API
-   Maps Javascript API
-   Maps Static API
-   Places API or Places API (New)
    
    Note: If you see the option for Places API (New) in your list, select it. Otherwise, select Places API.
    

## Create or Copy an API Key

1.  In the API Library of the [Google Cloud console](https://console.cloud.google.com/google/maps-apis/), select Maps Embed API or Maps Javascript API.
2.  Go to the Credentials page.
3.  If an existing key is not listed, create or copy a new API Key.
4.  Remember to restrict the API key before using it in production. For help with this, see [API security best practices (developers.google.com)](https://developers.google.com/maps/api-security-best-practices#restricting-api-keys).

Once you have an API Key, you can configure it for the [Platform](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings/google-maps-api-key#task-5990), [tools and Connect Suite](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings/google-maps-api-key#task-7972), and/or [Widgets](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings/google-maps-api-key#task-7991).

## Configure Key for Platform URL

1.  Click the API Key on the Credentials page.
2.  Under Application Restrictions, click HTTP Referrers (web sites).
3.  Under Accept requests from these http referrers (web sites), enter your MinistryPlatform URL.

Your Platform URL will look like this, where "{domain-url}" is the URL for your MinistryPlatform instance: `https://{domain-url}/*`

## Configure Key for Two Cloud URLs

1.  Click the API Key on the Credentials page.
2.  Under Application Restrictions, click HTTP Referrers (web sites).
3.  Under Accept requests from these http referrers (web sites), enter your Cloud URL.
    1.  To find your Cloud URL, see [Find your Cloud URL for Cloud Tools & Batch Manager](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings/find-your-cloud-url-for-cloud-tools--batch-manager) and [Find Your Cloud URL for Connect Suite & Template Editor](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings/find-your-cloud-url-for-connect-suite--template-editor).
    2.  Add "/\*" to the end of your URL.

Your Platform & Widgets Cloud URL will look like this: `https://{churchname}.ministryplatform.cloud/*`.

Your Tools & Connect Suite Cloud URL will look like this: `https://{churchname}.cloudapps.ministryplatform.cloud/*`

## Configure Key for Widgets URL

Note: Diocesan SPoCs: You must allow domains for each of your parishes for some widgets to work correctly.

1.  Click the API Key on the Credentials page.
2.  Under Application Restrictions, click HTTP Referrers (web sites).
3.  Under Accept requests from these http referrers (web sites), enter your Widgets URL.
    1.  Your Widgets URL is the webpage (most likely on your church website) where you embedded the widgets you use.
    2.  Add "/\*" to the end of your URL.

## Add Key to the Configuration Setting

1.  Copy your Google Maps API Key from the [Google Cloud console](https://console.cloud.google.com/google/maps-apis/).

In the Platform:

2.  In the navigation menu, click Administration > Configuration Settings.
3.  Find COMMON, GoogleMapsAPIKey.
4.  Click Edit Record.
5.  Paste your Google Maps API Key into the Value field.
    
    Tip: Be sure that there are no spaces before or after your API key.
    
6.  Click Save.

## Add Key to Your Domain

1.  Copy your Google Maps API Key from the [Google Cloud console](https://console.cloud.google.com/google/maps-apis/).

In the Platform:

2.  In the navigation menu, click System Setup > Domains/Accounts.In the navigation menu, click System Setup > Domains/Accounts.
3.  Open the Domain record.
4.  Click Edit Record.
5.  Locate Google Maps API Key, and paste the value into that field.
6.  Click Save.

## Google Maps API Key Troubleshooting

After you get your Maps API key and configure the Platform, if widgets don't update based on changes to your API key, you may need to recycle your Widget application pool.

Contact [Support](https://account.acst.com) for help.
