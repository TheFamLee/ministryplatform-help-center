---
title: "External Login Authentication"
description: "This section houses everything you need to know about how to enable external login authentication to allow your members to log in to the Platform from an outside source like Google or Facebook."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/external-login-authentication"
section: "help-topics"
slug: "help-topics/platform/customizations/extending-the-platform/external-login-authentication"
topic_type: "topicref"
topic_id: "concept-9744"
uuid: "d2fdb200-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:34.870Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Customizations"
  - "Extending the Platform"
  - "External Login Authentication"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Customizations"
  - "Build additional pages, sub-pages, views, reports, and more within MinistryPlatform."
  - "This section houses everything you need to know about how to enable external login authentication to allow your members to log in to the Platform from an outside source like Google or Facebook."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# External Login Authentication

> This section houses everything you need to know about how to enable external login authentication to allow your members to log in to the Platform from an outside source like Google or Facebook.

Note: This feature is currently available for the Platform, Widgets, and Connect Suite.

For Platform login, you can set up external login authentication using any of the applications listed below. Click the name of the application you'd like to learn more about!

Sign-up & Sign-in Supported:

-   [Facebook](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/external-login-authentication/facebook)
-   [Google](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/external-login-authentication/google#concept-2827)

Sign-in Supported:

-   [Windows](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/external-login-authentication/windows-authentication#task-1979)
-   [Microsoft Entra ID (Azure AD)](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/external-login-authentication/microsoft-entra-id-azure-ad)

![Log In screen showing options for logging in with Facebook, Google, Windows, or Microsoft](../../../../../assets/c8f7c700-c3e6-11ee-be8e-02421039f189.png)

After you configure each external login authentication, you must recycle the app pool. Don't have access to your server? No problem! If you have Setup Admin set to Yes on your User record, you have a Reset Auth App button on your User Profile. Go to your User Profile, and click Reset Auth App to make the external login authentication option available.

![User Profile showing the option to Restart Auth App](../../../../../assets/d3113a00-c3e6-11ee-be8e-02421039f189.png)

Important: We no longer support external authentication with X (formerly Twitter) or LinkedIn. If you previously configured these, they might still work. However, if you change their configurations, these may no longer work.

## Individual User Setup

Users can set up and manage their external identities (social logins) in MinistryPlatform. Click your user profile image in the top-right corner of the Platform, and select User Account. Then click Social Logins, and click a product to link your account. See [System & User Resources](https://help.acst.com/en/ministryplatform/help-topics/get-started/navigating-the-platform/system--user-resources) for additional details.

MinistryPlatform stores these identities on the Identities tab of the User record.

## Pages in this section

- [Microsoft Entra ID (Azure AD)](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/external-login-authentication/microsoft-entra-id-azure-ad) — This section covers everything you need to know to configure your instance of MinistryPlatform so your members can log in through Microsoft Entra ID (formerly Azure Active Directory).
- [Google](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/external-login-authentication/google)
- [Facebook](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/external-login-authentication/facebook) — This section covers what you need to know to configure your instance of MinistryPlatform so your members can log in through their Facebook accounts.
- [Windows Authentication](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/external-login-authentication/windows-authentication)
- [Enable Identity Provider](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/external-login-authentication/enable-identity-provider) — This section examines how to create and configure an identity provider, including provider-specific values and system information.
