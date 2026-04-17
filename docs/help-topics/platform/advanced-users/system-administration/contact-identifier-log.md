---
title: "Contact Identifier Log"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/contact-identifier-log"
section: "help-topics"
slug: "help-topics/platform/advanced-users/system-administration/contact-identifier-log"
topic_type: "topicref"
topic_id: "concept-8636"
uuid: "02e5cb60-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:54.445Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Advanced Users"
  - "System Administration"
  - "Contact Identifier Log"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "While we designed MinistryPlatform with the casual user in mind, there's still plenty for the advanced user. It's what empowers you to do your church your way! If you have access to the Administration, System Setup, and System Lookup pages, you're an advanced user! The articles in this section tell you what you need to know to keep everything in good shape for all your users."
  - "System Administration"
  - "Contact Identifier Log"
  - "administrator"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Contact Identifier Log

This table generically stores prior IDs so third parties and/or custom development can sync people data to MinistryPlatform where they must find a new Contact_ID when a previously stored Contact_ID value is no longer in the system.

You create records when you use the [Combine Contacts Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/combine-contacts-tool). Third-party integration activity and/or custom development might also create records.

Warning: You should not manually edit records on this page.

## Record Fields

All fields are required.

Contact_ID

The Contact_ID of the record.

Source System Name

The source of the record (for example, MinistryPlatform).

Source Type Name

The table name of the record of the record (for example, Contacts).

Identifier Value

The other or removed ID for the record.

Date Inserted

The date the record was inserted.

Note: If you cannot find a previous Contact_ID, you can search this table (available through REST API) and retrieve the new Contact_ID.
