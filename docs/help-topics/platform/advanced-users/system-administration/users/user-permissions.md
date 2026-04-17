---
title: "User Permissions"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/users/user-permissions"
section: "help-topics"
slug: "help-topics/platform/advanced-users/system-administration/users/user-permissions"
topic_type: "topicref"
topic_id: "concept-8233"
uuid: "d7289700-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:36.515Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Advanced Users"
  - "System Administration"
  - "Users"
  - "User Permissions"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "While we designed MinistryPlatform with the casual user in mind, there's still plenty for the advanced user. It's what empowers you to do your church your way! If you have access to the Administration, System Setup, and System Lookup pages, you're an advanced user! The articles in this section tell you what you need to know to keep everything in good shape for all your users."
  - "System Administration"
  - "Users"
  - "User Permissions"
  - "administrator"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# User Permissions

## User Security Roles

Initially, a User has no rights in MinistryPlatform.

To access the Platform, you must have a [Security Role](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/security-roles). The number of User records in your database does not impact your MinistryPlatform support fee; only Users with Security Roles impact your monthly support fee. To see who has Security Roles, change your view on the Users page to [Users with Security Roles](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/users/user-page-views).

If someone does not have access to the MinistryPlatform, they'll receive the following error when they attempt to log in to the Platform: "You are not authorized to access this application".

## Add a Role to a User

1.  In the navigation menu, click Administration > Users.
2.  Open the appropriate User record.
3.  On the Roles tab, click New.
4.  Select the appropriate Security Role.
5.  Click Save.

## Add Many Users to a Role

1.  In the navigation menu, click Administration > Security Roles.
2.  Open the Security Role record.
3.  Click the Users tab.
4.  From the Actions menu, click Add Users.
5.  Select the user(s) you want to add.
6.  Click Add.

## Assign a User the Same Roles as Another User

1.  In the navigation menu, click Administration > User Security Roles.
2.  In the list or grid, locate the user you want use as a base for the new user.
3.  Select the security roles to give the new user.
4.  Click the Transfer Selection icon ![two stacked arrows, one pointing right and one pointing left](../../../../../../assets/ba2056c0-c3e6-11ee-be8e-02421039f189.png).
5.  Name your selection, and select Security Roles (Security Role).
6.  Click Transfer.
7.  In the navigation menu, click Administration > Users.
8.  Search for the user you want to give the roles to, and open their record.
9.  Click the Roles tab. From the Actions menu, select Add Roles.
10.  Beside Security Role, click the magnifying glass icon, and choose your named selection.
11.  Click Confirm Selection, then click Add.

## Delete Security Roles From the User Record

-   You must have delete rights for User Security Roles in order to complete these steps.

1.  In the navigation menu, click Administration > Users.
2.  Open the appropriate User record.
3.  Select all in the Roles tab you want to remove.
4.  [Transfer the selection](https://help.acst.com/en/ministryplatform/help-topics/tools/transfer-selection-tool#t_mp_tools_transfer_a_selection) to the User Security Roles page.
5.  Click Delete.

## Delete Security Roles from the User Security Roles Page

CAUTION: We do not recommend you delete Security Roles that came with MinistryPlatform. The ability to delete a Security Role from the Security Roles page is hidden from all Users. Contact [Support](https://account.acst.com) for questions concerning deleting a Security Role.

1.  In the navigation menu, click Administration > User Security Roles.
2.  Clear any previously selected records.
3.  Select one or more records.
4.  View the selection and confirm visually that you want to delete all selected rows. Each row shows one role applied to one User.
5.  Click Delete.
    
    There are no dependencies in the database to the User Security Roles record so there are no options to select in the Delete dialog box.
    
6.  Click Delete and confirm.

## Assigning Roles, Tasks, and Other Records to a New User

This is a more advanced option.

If a person leaves your staff, we encourage you to delete their Security Roles. This is the simplest way to ensure they no longer have any rights in MinistryPlatform while allowing the User to continue to access things like their contribution statement online.

There is another way to transfer the User Record's attached data to another User. Every View, Task, Process or other record connected to that departing staff is now safely under the remaining staff.

The downside: First, this obscures some history because it looks like this remaining staff person performed the historical tasks of the departing User. Second, the departing User has to create a new User account online if they have donor data they need to access. There are some potentially other, more minor downsides. Keep in mind that the departing User's Donor, Participant, and Contact records stay the same if you followed these steps.

The advantage: All data formerly associated with the previous User record has a new owner.

See Also: [Security Roles](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/security-roles) and [Page Permissions](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/security-roles/page-permissions).

## Assign Roles, Tasks, and Other Records to New User

1.  Open the departing person's User record, and change the Contact it's associated with to the staff person taking over their responsibilities.
    
    Assuming the remaining staff person already has a User record, they now have two User records.
    
2.  Go the the Contacts page. Make sure you have no currently selected records.
3.  Search for and select the Contact record of that staff person taking over.
4.  Launch the [Combine Contacts Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/combine-contacts-tool). The remaining staff person should be listed in two columns. The difference is at the bottom in the User record section.
5.  Select the option for the User to keep their original username, and click Merge.
