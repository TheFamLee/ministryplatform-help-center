---
title: "Impersonating Users"
description: "Learn about the impersonate a user feature in MinistryPlatform."
source_url: "https://help.acst.com/en/ministryplatform/guides/admins-setting-up-new-users/impersonating-users"
section: "guides"
slug: "guides/admins-setting-up-new-users/impersonating-users"
topic_type: "topicref"
topic_id: "concept-2052"
uuid: "c194ec36-e3c2-4634-bf7f-ebeeab6ba1bc"
last_modified: "2026-03-03T22:40:54.015Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Guides"
  - "Admins: Setting Up New Users"
  - "Impersonating Users"
keywords:
  - "impersonate user"
  - "security roles"
  - "permissions"
  - "Impersonate"
  - "Can Impersonate"
  - "impersonate"
  - "impersonating"
  - "User record"
  - "Getting_Started"
  - "portal"
  - "MinistryPlatform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Impersonating Users

> Learn about the impersonate a user feature in MinistryPlatform.

Sometimes it's helpful to see exactly what another user sees so you can help them with what they need to do. To do this, you can impersonate that user! Use this feature to troubleshoot issues, provide training, set appropriate security roles, help a person complete a task, and more.

Note: When you impersonate another user, any tools you use are based on your permissions, not the permissions of the person you're impersonating. For example, if you use the Transfer Selection tool, the selection transfers to *your* page, not the page of the person you're impersonating.

CAUTION: Use care when allowing others to impersonate other users. This is typically reserved for SPoCs or other high-level users.

## Enable Impersonating a User

Turn on the impersonate a user feature for a specific user.

Allow the person you want to impersonate other users the ability to do so.

1.  In the navigation menu, click Administration > Users.
2.  Open the appropriate person's User record.
3.  In the General tab, click Edit Record.
4.  In the Can Impersonate field, select Yes.
5.  Click Save.

Now this person can impersonate other users.

## Impersonate a User

See what another user can see.

-   You must have Can Impersonate set to Yes on your User record to do this.
-   The user you want to impersonate must have at least one [security role](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/security-roles).

Use this feature to troubleshoot issues, provide training, set appropriate security roles, help the user complete a task, and more.

1.  Click your user account image at the top right of your MinistryPlatform instance.
2.  Click Impersonate.
3.  Select the user you want to impersonate. Only users with at least one security role display in this list.
4.  Click Impersonate.
5.  When you've finished helping the user and want to return to your user account, click Stop in the You're impersonating [Name] message at the top of the window.

Related tasks  

-   [Share Your MinistryPlatform URL](https://help.acst.com/en/ministryplatform/guides/admins-setting-up-new-users/share-your-ministryplatform-url)
-   [Set Up the User](https://help.acst.com/en/ministryplatform/guides/admins-setting-up-new-users/set-up-the-user)
-   [Resetting User Passwords](https://help.acst.com/en/ministryplatform/guides/admins-setting-up-new-users/resetting-user-passwords)
