---
title: "Enable Identity Provider"
description: "This section examines how to create and configure an identity provider, including provider-specific values and system information."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/external-login-authentication/enable-identity-provider"
section: "help-topics"
slug: "help-topics/platform/customizations/extending-the-platform/external-login-authentication/enable-identity-provider"
topic_type: "topicref"
topic_id: "concept-8335"
uuid: "fc88eb30-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:16.186Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Customizations"
  - "Extending the Platform"
  - "External Login Authentication"
  - "Enable Identity Provider"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Customizations"
  - "Build additional pages, sub-pages, views, reports, and more within MinistryPlatform."
  - "This section houses everything you need to know about how to enable external login authentication to allow your members to log in to the Platform from an outside source like Google or Facebook."
  - "This section examines how to create and configure an identity provider, including provider-specific values and system information."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Enable Identity Provider

> This section examines how to create and configure an identity provider, including provider-specific values and system information.

To provide external authentication, you must create and properly configure an identity provider.

## Create an Identity Provider

1.  In the navigation menu, click Administration > Identity Providers.
2.  Click New Identity Provider.
3.  Enter a display name.
4.  Select a provider type.
    -   If it's listed, use your specific provider.
    -   If it's not listed, use OAuth 2.0 as your provider.
5.  Enter a temporary Client ID.
    
    Note: You must enter a temporary Client ID in order to save the record, but you will change it later.
    
6.  Click Save.
7.  Copy the Identity Provide Unique ID. You need this in a later step. Replace any lowercase characters with uppercase.

### Configure Provider-Specific Values

1.  Go to the developer site for the account.
2.  Provide your system information in the applications.
3.  Enter an App ID.
4.  Enter an App Secret.

### Developer Sites

-   Facebook: [https://developers.facebook.com/](https://developers.facebook.com/)
-   Microsoft: [https://account.live.com/developers/applications/](https://login.live.com/login.srf?wa=wsignin1.0&rpsnv=22&ct=1709926672&rver=7.1.6819.0&wp=SAPI_LONG&wreply=https%3a%2f%2fapps.dev.microsoft.com%2fLoginPostBack%3fru%3dhttps%253a%252f%252fapps.dev.microsoft.com%253a443%252f%253fmkt%253den-us%2526referrer%253dhttps%25253a%25252f%25252fkb.ministryplatform.com%25252f%2526deeplink%253d%25252fappList%2523%252fappList&lc=1033&id=293053&aadredir=1)
-   Azure AD: [https://azure.microsoft.com/en-us/develop/identity/](https://developer.microsoft.com/en-us/identity)

Important: We no longer support external authentication with X (formerly Twitter) or LinkedIn. If you previously configured these, they might still work. However, if you add or update configuration, these may no longer work.

### Recycle App Pool

You must recycle the app pool on your server immediately after you enable the identity provider. If Setup Admin is set to Yes on your User record, you will have a Restart Auth App button on your [user profile](https://help.acst.com/en/ministryplatform/help-topics/get-started/navigating-the-platform/your-user-account). Click the Restart Auth App button to make the external authentication option available.

## System Information

You may need to provide the following values if required by your identity provider.

### MinistryPlatform Installation

This is the base URL for your MinistryPlatform installation, ending in "mp" (and nothing else).

`https://[YourDomain]/mp`

### External Login Callback URL

To create this Callback URL, take the GUID from the identity provider and add it to the base Callback URL.

You must replace the [IdentityProviderUniqueID] with the ALL UPPERCASE GUID from your identity provider record.

`https://[YourDomain]/ministryplatformapi/oauth/callback/[IdentityProviderUniqueID]`
