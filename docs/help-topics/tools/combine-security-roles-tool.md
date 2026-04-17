---
title: "Combine Security Roles Tool"
description: "Learn more about the Combine Security Roles tool in MinistryPlatform, including instructions to combine security roles using the tool."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/tools/combine-security-roles-tool"
section: "help-topics"
slug: "help-topics/tools/combine-security-roles-tool"
topic_type: "topicref"
topic_id: "c_mp_tools_combine_security_roles"
uuid: "b9593630-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:17:05.194Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Tools"
  - "Combine Security Roles Tool"
keywords:
  - "tools"
  - "tool"
  - "combine security roles"
  - "security role"
  - "permission"
  - "right"
  - "access"
  - "restriction"
  - "role"
  - "portal"
  - "MinistryPlatform Tools"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Combine Security Roles Tool

> Learn more about the Combine Security Roles tool in MinistryPlatform, including instructions to combine security roles using the tool.

With the Combine Security Roles tool, administrators can compare the permissions, rights, and restrictions for two security roles. If needed, you can then merge those permissions, rights, and restrictions under one security role. This is useful if you've set up different roles over time that perform the same or similar tasks. Using the tool, you can delete unnecessary security roles while ensuring people still have the access they need to do their jobs.

-   SPoCs should regularly use the Combine Security Roles tool to keep data clean.
-   The tool is available on the Security Roles page or any page that uses the dp_Roles table.
-   You can launch the tool from the data grid or from an open record. However, you must select the two security role records to work with once you're in the tool: one role to combine and one role to keep.
-   When you merge security roles, all users who have either role will gain all the permissions, rights, and restrictions of both roles. The tool only displays items that either role can access. This ensures that users will only gain access to the areas you allow - no more, no less!
-   You can't select any of the [default roles](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/security-roles/default-roles) as the role to combine. These are integral to the way MinistryPlatform functions and should never be deleted. However, you can select one as the role to keep, and the permissions, rights, and restrictions would merge into that default role.

![Combine Security Roles tool example showing the role to combine as stewardship oversight and the role to keep as stewardship manager](../../../assets/b965b950-c3e6-11ee-be8e-02421039f189.png)

Note: To use this tool, you must have access through your security role. SPoCs can [grant user access](https://help.acst.com/en/ministryplatform/help-topics/tools/configuring-tools#task-ykxc5o8j) to this tool.

Related concepts  

-   [Tools](https://help.acst.com/en/ministryplatform/help-topics/tools)
-   [Configuring Tools](https://help.acst.com/en/ministryplatform/help-topics/tools/configuring-tools)

## Combine Two Security Roles

1.  In the navigation menu, click Administration > Security Roles.
2.  Click Tools, then click Combine Security Roles.
3.  Read the note at the top to ensure you understand what will occur when you merge security roles.
4.  In the Role to Combine drop-down list, select the role you want to eliminate. It will be deleted after the merge.
5.  In the Role to Keep drop-down list, select the role you want to keep. This is the one you still want to see and use in MinistryPlatform.
6.  Review the security role records to combine.
    1.  In the Basics section, review the following:
        
        -   How many texts each role can send - The combined role allows users to send the higher of the two numbers.
        -   How many emails each role can send - The combine role allows users to send the higher of the two numbers.
        -   How many users are currently assigned in both roles.
        -   How many users are only assigned the role to keep.
        -   How many users are only assigned the role to combine - Expand this list and ensure that these users should gain the permissions, rights, and restrictions of the merged role. If any of these users should NOT gain this access, close the tool and change their security role to something more appropriate before merging any roles.
        
    2.  In the Compare Rights & Restrictions section, expand each section to compare the specific rights and restrictions for that area. Ensure that the highest level of access is appropriate for each area.
        
        If the role to combine has full access to background checks and the role to keep has no access, then the merged role will have full access to background checks.
        
7.  When you're ready to merge the roles, click Combine.
8.  When you're finished, close the tool.

The role to keep remains, along with all of its previous permissions, rights, and restrictions. If the role to combine had any permissions, rights, and restrictions that the role to keep did not have, or if it had any higher levels of access, the role to keep inherits them. The role to combine is then deleted from your security roles.

Related concepts  

-   [Security Roles](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/security-roles)
