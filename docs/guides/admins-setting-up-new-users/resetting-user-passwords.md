---
title: "Resetting User Passwords"
description: "Learn more about resetting people's passwords in MinistryPlatform, including password requirements and how to create a direct link for people to reset their passwords."
source_url: "https://help.acst.com/en/ministryplatform/guides/admins-setting-up-new-users/resetting-user-passwords"
section: "guides"
slug: "guides/admins-setting-up-new-users/resetting-user-passwords"
topic_type: "topicref"
topic_id: "concept-6298"
uuid: "07f24c22-06ae-4c99-a8f3-3c21ef78b978"
last_modified: "2026-03-03T22:40:54.113Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Guides"
  - "Admins: Setting Up New Users"
  - "Resetting User Passwords"
keywords:
  - "Reset Passwords"
  - "User Passwords"
  - "Password Requirements"
  - "Forgot Password"
  - "Password Complexity"
  - "Data Security"
  - "Direct Link"
  - "Reset Password"
  - "password help"
  - "password"
  - "forgot password"
  - "Getting_Started"
  - "portal"
  - "MinistryPlatform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Resetting User Passwords

> Learn more about resetting people's passwords in MinistryPlatform, including password requirements and how to create a direct link for people to reset their passwords.

Your users will forget their passwords – it happens to everyone! They can click Forgot password? on the login screen to reset their password, or you can send them a direct link so they can reset their password.

## Password Requirements

Passwords must meet the requirements listed in MinistryPlatform. This helps keep your MinistryPlatform data secure. For more information on password requirements, including best practices and how to set the password complexity requirement for your church, see [Password Requirements](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/users/password-requirements).

## Create a Direct Link to Reset a Password

Send a link that takes people directly to the reset password screen in MinistryPlatform.

You can create a link that skips the login screen and points people directly to reset their password. You might send them this link if they have trouble logging in.

1.  To direct people to reset their password, add ministryplatformapi/oauth/reset to the end of your MinistryPlatform URL.
    
    https://example-church.ministryplatform.net/ministryplatformapi/oauth/reset
    
2.  Send the link to the person who requested it.

When someone clicks the link, they go directly to the reset password screen.

Related tasks  

-   [Share Your MinistryPlatform URL](https://help.acst.com/en/ministryplatform/guides/admins-setting-up-new-users/share-your-ministryplatform-url)
-   [Set Up the User](https://help.acst.com/en/ministryplatform/guides/admins-setting-up-new-users/set-up-the-user)
-   [Impersonating Users](https://help.acst.com/en/ministryplatform/guides/admins-setting-up-new-users/impersonating-users)
