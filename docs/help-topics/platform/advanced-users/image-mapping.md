---
title: "Image Mapping"
description: "Engaging and casual-user focused, MinistryPlatform is filled with images so you can visualize the Contact, Participant, Event, Event Participant, Group, Group Participant, and more at a glance."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/image-mapping"
section: "help-topics"
slug: "help-topics/platform/advanced-users/image-mapping"
topic_type: "topicref"
topic_id: "concept-2713"
uuid: "dc75b4e0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:56.110Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Advanced Users"
  - "Image Mapping"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "While we designed MinistryPlatform with the casual user in mind, there's still plenty for the advanced user. It's what empowers you to do your church your way! If you have access to the Administration, System Setup, and System Lookup pages, you're an advanced user! The articles in this section tell you what you need to know to keep everything in good shape for all your users."
  - "Engaging and casual-user focused, MinistryPlatform is filled with images so you can visualize the Contact, Participant, Event, Event Participant, Group, Group Participant, and more at a glance."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Image Mapping

> Engaging and casual-user focused, MinistryPlatform is filled with images so you can visualize the Contact, Participant, Event, Event Participant, Group, Group Participant, and more at a glance.

You can see images in an open record. They're also visible in the list layout—perfect for the causal user to see what they need to know at a glance.

Images are attached to a record as a file. It displays on both pages and tabs based on that table.

Images can be sourced from other records and do not require direct attachment to a record. That means that a Participant record or a Group Participant record could display the image attached to a Contact record.

Attached images display in the page's Files panel. But if it is mapped to the record, it does not display there.

![](../../../../assets/dc7b8140-c3e6-11ee-be8e-02421039f189.png)

Images can be mapped to both pages and tabs.

## Image Configuration

Images are everywhere! But how do they get there? We put some there for you at deployment. But we also know you love doing your church your way, so here are some custom mapping tips and tricks.

### Custom Mapping

Images are mapped from a Page or Sub-Page's Image Reference field on System Setup > Pages.

Note: Sub-pages do not inherit from their Target Page, but each sub-page has its own Image Reference Field. To customize Image Mapping on sub-pages, you must have edit rights to System Setup > Pages and edit rights to System Setup > Sub Pages.

![Sub-page record showing the Image Reference Field](../../../../assets/df9bd410-c3e6-11ee-be8e-02421039f189.png)

Important: Enter the actual, proper field name here. So, if you want to manage the Group Name field, enter "Group_Name." See [Table Lookup Convention](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/table-lookup-convention) for additional information.

### Default Mapping

At deployment, here are some examples of how images will be mapped.

| Page | Image | Image Reference |
| --- | --- | --- |
| Background Checks | Contact Image | Contact_ID |
| Care Cases | Contact Image | Contact_ID |
| Event Metrics | Event Image | Event_ID |
| Group Participants | Contact Image | Participant_ID_Table.Contact_ID |
| Invoices | Contact Image | Purchaser_Contact_ID |
| Messages | To Contact | To_Contact |
| Needs | Requester Image | Requester_Contact |
| Templates | From Image | From_Contact |
| User Tasks | Contact Image | Assigned_User_ID_Table.Contact_ID |
