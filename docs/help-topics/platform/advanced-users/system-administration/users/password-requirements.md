---
title: "Password Requirements"
description: "You can determine password requirements for your users, including the complexity of the password they create."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/users/password-requirements"
section: "help-topics"
slug: "help-topics/platform/advanced-users/system-administration/users/password-requirements"
topic_type: "topicref"
topic_id: "concept-1183"
uuid: "5c17c4e0-e304-11ee-9c0e-02421039f189"
last_modified: "2026-03-04T00:16:25.872Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Advanced Users"
  - "System Administration"
  - "Users"
  - "Password Requirements"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "While we designed MinistryPlatform with the casual user in mind, there's still plenty for the advanced user. It's what empowers you to do your church your way! If you have access to the Administration, System Setup, and System Lookup pages, you're an advanced user! The articles in this section tell you what you need to know to keep everything in good shape for all your users."
  - "System Administration"
  - "Users"
  - "You can determine password requirements for your users, including the complexity of the password they create."
  - "Requirements Best_Practice"
  - "administrator"
  - "portal"
  - "MinistryPlatform PocketPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Password Requirements

> You can determine password requirements for your users, including the complexity of the password they create.

The required standard complex password has at least:

-   Eight characters.
-   One number.
-   One lowercase character.
-   One uppercase character.
-   One special character.

## Best Practices

We recommend the following for password expiration, length, and complexity:

-   User account passwords should change at least every 180 days and be a minimum of eight alphanumeric characters.
-   Administrator account passwords should change at least every 90 days and be a minimum of ten alphanumeric characters.
-   Passwords should not be any of the previous four passwords.
-   Passwords should also contain three of the four following characteristics:
    -   An uppercase character
    -   A lowercase character
    -   A number
    -   A special character or symbol

## Set Password Complexity

-   You must be a SPoC to set the password complexity for all applications.

CAUTION: Password requirements are system-wide, meaning this impacts users of the Platform, PocketPlatform, Check-In Suite, widgets, and all other applications. If needed, you can work with [Support](https://account.acst.com) to change password requirements and complexity.

1.  In the navigation menu, click System Setup > Domains/Accounts.
2.  Click Edit Record.
3.  Make sure Password Authentication Enabled is set to Yes.
4.  For Password Complexity Expression, enter the JSON format for the complexity you want.
    
    The standard complex password JSON is: `{"length":8,"digit":1,"lower":1,"upper":1,"special":1}`
    
    Tip: JSON formatting is important. All rule names should be in double quotes, such as `"length"`. All values should be numbers; no letters are accepted. Otherwise, an error occurs when you attempt to set a password.
    
    Note: While we recommend using JSON, we do support Regular Expression (RegEx) format. If you use RegEx, then the oauth.passwordComplexity application label still applies.
    
5.  Click Save.
6.  In the navigation menu, click System Setup > Application Labels. Update the application label for oauth.passwordComplexity to match your requirements. That way, people will know what is required when they create new passwords.

Password complexity requirements display to the user when they create or reset their password.

![Example showing the process of updating a password, with the Old Password and the New Password not matching, so it shows the application label that lets the person know what needs to be changed](../../../../../../assets/81ccad40-e56b-11ee-9c0e-02421039f189.png)
