---
title: "Reset User Security Tool"
description: "Learn about the Reset User Security tool in MinistryPlatform, including instructions to use the tool."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/tools/reset-user-security-tool"
section: "help-topics"
slug: "help-topics/tools/reset-user-security-tool"
topic_type: "topicref"
topic_id: "concept-2097"
uuid: "db363000-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:42:09.432Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Tools"
  - "Reset User Security Tool"
keywords:
  - "tool"
  - "tools"
  - "reset user security"
  - "user security"
  - "reset"
  - "security"
  - "password"
  - "personal link"
  - "personalized link"
  - "GUID"
  - "user"
  - "login"
  - "log in"
  - "portal"
  - "MinistryPlatform Tools"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Reset User Security Tool

> Learn about the Reset User Security tool in MinistryPlatform, including instructions to use the tool.

If a user shares their personal link, you can invalidate it by resetting their security.

-   With the Reset User Security tool, you can reset the user and contact GUIDs on specific records.
    
    Note: A GUID is a globally unique identifier that is specific to each record.
    
-   This tool invalidates any previously saved auto-logins to protect users if someone shares their personalized link.
-   You can launch the tool from Administration > Users or Contacts pages using a selection of records or an open record.
-   The audit log for both the user and contact records display updates made by the API on behalf of the user.

![](../../../assets/db3d5bf0-c3e6-11ee-be8e-02421039f189.png)

Note: To use this tool, you must have access through your security role. SPoCs can [grant user access](https://help.acst.com/en/ministryplatform/help-topics/tools/configuring-tools#task-ykxc5o8j) to this tool.

Related concepts  

-   [Tools](https://help.acst.com/en/ministryplatform/help-topics/tools)
-   [Configuring Tools](https://help.acst.com/en/ministryplatform/help-topics/tools/configuring-tools)

## Reset User Security

1.  In the navigation menu, click Contacts.
2.  Open the contact record whose security you want to reset.
3.  Click Tools, then click Reset User Security.
4.  Review the record(s), then click Reset.
5.  Close the tool.

The User GUID and Contact GUID fields reset, and any auto-login is invalidated. If you reset your own security, close your browser and log in to MinistryPlatform before you attempt any other actions.

Related concepts  

-   [Users](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/users)
-   [Security Roles](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/security-roles)

Related tasks  

-   [Transfer Responsibilities Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/transfer-responsibilities-tool)
-   [Combine Security Roles Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/combine-security-roles-tool)
