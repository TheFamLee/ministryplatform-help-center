---
title: "Record Restrictions"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/record-restrictions"
section: "help-topics"
slug: "help-topics/platform/advanced-users/system-administration/record-restrictions"
topic_type: "topicref"
topic_id: "concept-4696"
uuid: "d5fbd6d0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:16.602Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Advanced Users"
  - "System Administration"
  - "Record Restrictions"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "While we designed MinistryPlatform with the casual user in mind, there's still plenty for the advanced user. It's what empowers you to do your church your way! If you have access to the Administration, System Setup, and System Lookup pages, you're an advanced user! The articles in this section tell you what you need to know to keep everything in good shape for all your users."
  - "System Administration"
  - "Record Restrictions"
  - "administrator"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Record Restrictions

Record Restrictions (also known as Record Specific Security or Row Level Security) are a flexible, customizable security feature available on every Platform Page. It empowers a trusted user to hide specific records from other users or user groups. Record Restrictions is the only security type that doesn't apply directly through Security Roles. Instead, it applies to an individual record and is based on explicitly defined users or user groups.

This means you can set up Record Restrictions that work for your church! For example, several users can have a Security Role that grants them access to the Background Checks page. But you may want to hide certain background check results (such as, failed) from most users. Or, you might want to hide a celebrity's Contact record from most folks who can see the list of Contacts.

## Things to Note

-   Record Restrictions update each time a user logs in to MinistryPlatform. They do not update throughout their session in case someone changes record security while they work.
-   Record Restrictions are on a literal record-by-record basis. So if you secure a Group, you only secure the Group record. It does not affect any related records, such as the Group's Participants.
-   A record can only have one Record Security record at a time. Adding an additional record overrides AND replaces the existing record. But you can [add additional users and/or user groups](#task-3571) to an existing Record Security record.
-   Record Restrictions only apply to access within the Platform. A restricted record still displays in Widgets and Connect Suite. So, for example, if you want to ensure a group does not display in the Group Finder Widget or Group Connect, set Available Online to No on the Group record.

## Applying Record Restrictions

The ability to secure records on a specific page is an [Explicitly Secured Action](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/security-roles/explicitly-secured-actions). So, the only users allowed to do so are those with a Security Role that grants them permission to apply Record Restrictions on a specific page.

## Secure Records

1.  Locate and open the record you'd like to secure. Or, select a group of records to secure.
2.  From the Actions menu, select Secure.
3.  Select an option:
    -   Allow EVERYBODY except...: The selected users or user groups to see the record.
    -   Allow NOBODY except...: The selected users or user groups to see the record.
4.  Select the users and/or user groups to allow or restrict. Enter the names if you know them, or click the magnifying glass to pick from the list.
5.  Click Secure.

## Remove Record Restrictions

1.  Open the secured record, or select the group of secured records.
2.  From the Actions menu, select Secure.
3.  Click Remove Security.

## Record Security

Review your current Record Security record, or add a user or user group to an existing one.

Restricted

If the record was secured to Allow Everybody Except..., then this field will be set to Yes, and the record is restricted from the selected user(s) and user group(s). If the record was secured to Allow Nobody Except..., then this field will be set to No, and the record is only visible to the selected user(s) and user group(s).

Record ID

The ID of the secured record.

Table Name

The table name where the secured record is located.

## Add Users and/or User Groups

1.  In the navigation menu, click Administration > Record Security.
2.  Open the Record Security record you want to add users to.
3.  To add additional users, go to the Users tab. To add additional user groups, go to the User Groups tab.
4.  Click New Record User or New Record User Group.
5.  Select the User or User Group.
6.  Click Save.
