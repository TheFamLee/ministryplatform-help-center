---
title: "Transfer Responsibilities Tool"
description: "Learn more about the Transfer Responsibilities tool, including different types of responsibilities and instructions to use the tool."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/tools/transfer-responsibilities-tool"
section: "help-topics"
slug: "help-topics/tools/transfer-responsibilities-tool"
topic_type: "topicref"
topic_id: "c_mp_tools_transfer_responsibilities"
uuid: "d7092820-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:55.382Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Tools"
  - "Transfer Responsibilities Tool"
keywords:
  - "tool"
  - "tools"
  - "transfer responsibilities"
  - "responsibility"
  - "responsibilities"
  - "role"
  - "security role"
  - "user"
  - "permission"
  - "security"
  - "portal"
  - "MinistryPlatform Tools"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Transfer Responsibilities Tool

> Learn more about the Transfer Responsibilities tool, including different types of responsibilities and instructions to use the tool.

The Transfer Responsibilities tool provides a way to transfer selected responsibilities from one user to another. This is especially useful if a staff member retires and another staff member takes over their job duties.

-   The tool is available on the Administration > Users page or any pages that display users. You do not need to select users first.
-   You'll select two users: one "From User" and one "To User". You can't divide responsibilities among multiple people. However, you can use the tool to print the information without processing the removal or transfer. Review the departing person's responsibilities and strategically plan how to assign their work.
-   The tool identifies all the rights and records that currently belong to the person leaving their role, and you can select which ones to remove or reassign to the other person.
-   Certain responsibilities are static and you can't configure them using a parameter. You must assign these to the To User. See more information under [Configurable & Static Responsibilities](#r_mp_tools_configurable-static_responsibilities).
-   Once you complete the transfer, the tool removes responsibilities from the departing person. Depending on your selections, the tool either deletes them or transfers them to the other person.
-   Consider the appropriate timing for using this tool! Remember that the departing person will no longer have rights to MinistryPlatform, and the other person will immediately have these rights.

![Gif showing an example of selecting which responsibilities to transfer between the From User and the To User](../../../assets/d7fd2510-c3e6-11ee-be8e-02421039f189.gif)

Note: To use this tool, you must have access through your security role. SPoCs can [grant user access](https://help.acst.com/en/ministryplatform/help-topics/tools/configuring-tools#task-ykxc5o8j) to this tool.

Related concepts  

-   [Tools](https://help.acst.com/en/ministryplatform/help-topics/tools)
-   [Configuring Tools](https://help.acst.com/en/ministryplatform/help-topics/tools/configuring-tools)

## Configurable & Static Responsibilities

Here's a complete list of records and fields that may be affected by the Transfer Responsibilities tool.

Note: This information assumes that the records and fields currently apply to the From User. SPoCs should review this before taking action.

### Configurable Responsibilities

The following are the responsibilities you can delete (by default) or reassign to the To User. Changes will not occur until you click Remove/Transfer Rights & Records.

Important: Be sure to review these responsibilities before you transfer them to the receiving person. It may create a security issue if you accidentally grant the receiving person access to high security areas.

Security Roles

-   Reassign: [Security roles](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/security-roles) transfer from the departing person to the receiving person.
-   Delete: Security roles will be removed from the departing person.

Charts

-   Reassign: [Dashboard charts](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/charts) transfer from the departing person to the receiving person.
-   Delete: Dashboard charts will be removed from the departing person.

Delegates

-   Reassign: Contacts for which the departing person is a [delegate](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/change-the-from-or-reply-to) transfer to the receiving person.
-   Delete: Contacts for which the departing person is a delegate will be removed.

Global Filters

-   Reassign: [Global filters](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/global-filters) transfer from the departing person to the receiving person.
-   Delete: Global Filters will be removed from the departing person.

User Groups

-   Reassign: [User groups](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/user-groups) transfer from the departing person to the receiving person.
-   Delete: User groups will be removed from the departing person.

Page Views

-   Reassign: [Page views](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views) explicitly associated with the departing person transfer to the receiving person.
-   Delete: Page views explicitly associated with the departing person will be left alone and remain associated with that person.

Sub-page Views

-   Reassign: [Sub-page views](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/sub-page-views) explicitly associated with the departing person transfer to the receiving User.
-   Delete: Sub-page views explicitly associated with the departing person will be left alone and remain associated with that person.

Notifications (Page View, Sub-page View, Record, and Selection)

-   Reassign: [Notifications](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications) transfer from the departing person to the receiving person.
-   Delete: Notifications will be removed from the departing person unless those notifications have an associated template or user group. You can't remove notifications with templates or user groups; they will always transfer to the receiving person.

### Static Responsibilities

If the following responsibilities exist for the From User, the action indicated below occurs.

Important: Be sure to review these responsibilities before you transfer them to the receiving person. It may create a security issue if you accidentally grant the receiving person access to high security areas.

| Responsibility | Action |
| --- | --- |
| Incomplete Tasks to Transfer | Incomplete [tasks](https://help.acst.com/en/ministryplatform/help-topics/platform/tasks) transfer from the departing person to the receiving person. |
| Group Primary Contact | Active [groups](https://help.acst.com/en/ministryplatform/help-topics/platform/groups) for which the departing person is a primary contact transfer to the receiving person. |
| Event Primary Contact | Current and future [events](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management) for which the departing person is a primary contact transfer to the receiving person. |
| Opportunity Primary Contact | Current and future or ongoing [opportunities](https://help.acst.com/en/ministryplatform/help-topics/platform/opportunities) for which the departing person is a primary contact transfer to the receiving person. |
| Program Primary Contact | Current [programs](https://help.acst.com/en/ministryplatform/help-topics/platform/church-structure/programs-ministry-efforts) for which the departing person is a primary contact transfer to the receiving person. |
| Ministry Primary Contact | Current [ministries](https://help.acst.com/en/ministryplatform/help-topics/platform/church-structure/ministries-departments) for which the departing person is a primary contact transfer to the receiving person. |
| Form Primary Contact | Current [forms](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/custom-forms) for which the departing person is a primary contact transfer to the receiving person. |
| Process Manager | Any process for which the departing person is a process manager transfers to the receiving person. |
| Process Steps Task Owner | Any [process](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/processes) for which the departing person is identified in a process step as "Task Owner" transfers to the receiving person. |
| Process Steps to Specific Contact | Any process for which the departing person is identified in a [process step](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/processes/process-steps) as "To Specific Contact" transfers to the receiving person. |
| Congregation Contact | Current [congregations](https://help.acst.com/en/ministryplatform/help-topics/platform/church-structure/congregations-or-parishes) for which the departing person is a congregation contact transfer to the receiving person. |
| Congregation Pastor | Current congregations for which the departing person is a pastor transfer to the receiving person. |
| Congregation Plan a Visit User | Current congregations for which the departing person is a [Plan A Visit](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/plan-your-visit) User transfer to the receiving person. |
| Template User | Any [template](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/templates) for which the departing person is a template user transfers to the receiving person. |
| Template From Contact | Any template for which the departing person is a From Contact transfers to the receiving person. |
| Template Reply to Contact | Any template for which the departing person is a Reply To Contact transfers to the receiving person. |
| Planned Contact Manager | Any [planned contact](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/planned-contacts#reference-8273) for which the departing person is a manager transfers to the receiving person. |
| Planned Contact Next Contact By | Any planned contact for which the departing person is identified as "Next Contact By" transfers to the receiving person. |
| Building Coordinator | Any [building](https://help.acst.com/en/ministryplatform/help-topics/platform/events/facility-management/buildings) for which the departing person is the building coordinator transfers to the receiving person. |
| Household Care Person | Any [household](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/households-or-families) for which the departing person is the care person transfers to the receiving person. |
| Care Cases | Current [Care Cases](https://help.acst.com/en/ministryplatform/help-topics/platform/care/care-cases--household-care-log) for which the departing person is the case manager transfer to the receiving person. |
| Servicing | Any [event service](https://help.acst.com/en/ministryplatform/help-topics/platform/events/facility-management/services--service-types) for which the departing person is the contact transfers to the receiving person. |
| Procedures | Active [procedures](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/procedures) for which the departing person is the designated User transfer to the receiving person. |
| Publications Moderator | Any [publication](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/publications) for which the departing person is the moderator transfers to the receiving person. |
| Admin | If the departing person has Admin set to Yes on their [user record](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/users/the-user-record), this field sets to Yes on the receiving person's user record. |
| Setup Admin | If the departing person has Setup Admin set to Yes on their user record, this sets to Yes on the receiving person's user record. |
| Can Impersonate | If the departing person has [Can Impersonate](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/impersonate-users) set to Yes on their user record, this sets to Yes on the receiving person's user record. |
| Supervisor | Any [user](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/users/the-user-record) which lists the departing person as their supervisor transfers under the supervision of the receiving person. |

## Transfer Responsibilities from One User to Another

CAUTION: This tool affects many areas of MinistryPlatform and should be used with caution.

1.  Go to the Administration > Users page or a page that display users.
2.  Click Tools, then click Transfer Responsibilities.
3.  In the From User field, select a user from the drop-down list. This is the person whose responsibilities you are copying from. In the To User field, select a user from the drop-down list. This is the person you're transferring responsibilities to. These must be two different people.
4.  Optional: To review all user responsibilities before taking action, click Print at the bottom. You can print it out on paper or save a digital copy. All information displayed in the tool will be printed.
    
    Note: "Delete" is the default action and will display on the printout until you make a selection in the tool.
    
5.  Under the Configurable Responsibilities section, click to expand each category to see the related responsibilities. For each item, select the option under the Reassign column if you want to transfer it to the user. Otherwise, it will be deleted.
    
    Tip: Some helpful tips to keep in mind:
    
    -   Click Delete or Reassign in the header to select the option for all categories.
    -   To view more details about an item, click the hyperlinked record ID. This opens a new tab in your browser (so you don't lose your place in the tool) and displays that record in MinistryPlatform.
    -   If the From User does not have one of the responsibilities listed, it displays in gray, italicized text with "(0)" beside it. This indicates that no action is needed on your part.
    
    ![In the Security Roles section expanded to show several security roles. The Batch Manager Administrators and Batch Manager Operators security roles have been selected in the Reassign column.](../../../assets/c05877e4-d2b3-4b59-bda2-c8412f9701d2.png)
    
6.  Under the Static Responsibilities section, you'll see the items that automatically reassign to the To User. You don't need to do anything for these, but be sure to review them.
7.  When you're ready, click Remove/Transfer Rights & Records.
8.  Review the warning before proceeding, then click Remove/Transfer Rights & Records.

The From User's responsibilities are removed, and they no longer have rights to MinistryPlatform. The To User immediately assumes the selected rights, and any responsibilities you selected for deletion are deleted.

Related concepts  

-   [Users](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/users)

Related tasks  

-   [Reset User Security Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/reset-user-security-tool)
-   [Combine Security Roles Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/combine-security-roles-tool)
