---
title: "Contact Relationships"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/contacts/contact-relationships"
section: "help-topics"
slug: "help-topics/platform/contacts--related-records/contacts/contact-relationships"
topic_type: "topicref"
topic_id: "concept-255"
uuid: "e3053dd0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:22.642Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Contacts & Related Records"
  - "Contacts"
  - "Contact Relationships"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Contacts & Related Records"
  - "Contacts"
  - "Contact Relationships"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Contact Relationships

-   You can use relationships to indicate people's connections with one another – from marital and parental to mentoring and any other connections you want to track.
-   When you create a relationship on one Contact record, the [database trigger](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/database-triggers) automatically creates the reciprocal relationship on the related Contact record if a reciprocal relationship exists.

## Available Relationships

You have control over available relationships. A SPoC can add new relationship options in System Lookups > Relationships. When you add relationships, it's best to make them gender-neutral (for example, "Sibling Of" is better than "Brother Of/Sister Of"); you can infer the gender based on the Contact.

## Add a Relationship

When adding Relationships, you should be able to "read down" the fields. For example, Jane Dow (Contact) is the Parent Of (Relationship) Jimmy Dow (Related).

Note: As an alternate option, you can edit or end Relationships in People Lists > Contact Relationships.

1.  In the navigation menu, click Contacts.
2.  Open one of the Contact records.
3.  Click the Relationships tab.
4.  Click New Relationship, and complete the appropriate fields:
    1.  Relationship: The type of relationship the two contacts have in common.
    2.  Related: The second contact in the relationship.
    3.  Start Date: The date the relationship began or someone entered it into the system.
    4.  End Date: Leave blank if the relationship is current, or enter a date here if the relationship ended.
    5.  Optional: Notes: Enter any notes about the relationship.
    6.  Triggered By: This is a read-only field that the system uses to trigger updates on the reciprocal record when someone makes changes.
5.  Click Save.

If you need a reciprocal Relationship for this Relationship, a [trigger](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/database-triggers) automatically creates one on the related Contact's record.

## End a Relationship

You can end a Relationship between Contact records.

Note: As an alternate option, you can edit or end Relationships in People Lists > Contact Relationships.

1.  In the navigation menu, click Contacts.
2.  Open one of the Contact records.
3.  Click the Relationships tab.
4.  Click the appropriate relationship.
5.  Click Edit, and add a date in the End Date field.
6.  Click Save.
7.  Repeat these steps for the other contacts in the relationship.

## View Relationships

To view an individual's relationships, open their Contact record and click the Relationships tab.

To view all relationships, go to People Lists > Contact Relationships.

Related concepts  

-   [Contact Tracking](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/contacts/contact-tracking)
-   [Contact Attributes](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/contacts/contact-attributes)

Related tasks  

-   [Creating Contacts](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/contacts/creating-contacts)
-   [Managing Contacts](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/contacts/managing-contacts)
