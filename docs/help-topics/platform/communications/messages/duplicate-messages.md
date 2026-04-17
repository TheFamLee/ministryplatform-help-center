---
title: "Duplicate Messages"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/duplicate-messages"
section: "help-topics"
slug: "help-topics/platform/communications/messages/duplicate-messages"
topic_type: "topicref"
topic_id: "concept-4064"
uuid: "e1c543c0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:04.380Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Communications"
  - "Messages"
  - "Duplicate Messages"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "There are lots of ways to communicate within and outside of MinistryPlatform. Check out this section to learn more about different types of communication and how to handle certain situations."
  - "Messages"
  - "Duplicate Messages"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Duplicate Messages

The count displayed in the New Message Tool is based on the number of selected records. It updates and adjusts if you select Send to Parents or Include Bulk Email Opt-Out.

There may be a difference between the count in the New Message Tool before you send a message and the total of message recipients. This occurs when multiple recipients have the same email address or you include a recipient in more than one selection. MinistryPlatform automatically removes duplicate and invalid email addresses from the list.

You can use merge fields in a message to keep duplicate email addresses. For example, if you include contact fields or data fields that merge in unique information, each unique message sends. You can use this to send multiple copies of a message to the same email address.

## Examples

Consider the following scenarios:

-   George was added to the Men's Leadership group twice. You compose a message that uses data fields to merge in the [Group_Name]. Since both potential copies merge in the same name (and neither copy is unique), one of the duplicates filters out. George will receive one message.
-   George is in both the Men's Leadership and Sunday Volunteers groups. You compose a message to the participants of both groups, and you use a data field to merge in the Group Name. When merged, the Group Name varies, which makes each copy unique. George will receive two messages.
-   George and his wife Susie have the same email address listed on their Contact records. You send a general volunteer email that contains no contact fields or data fields. George and Susie will receive one message at their shared email address.
-   You send George and Susie a second email that uses contact fields to personalize the message and greet them by name. When merged, their First Name varies, which makes each copy unique. George will receive one message and Susie will receive one message.

## Handle Duplicates Using Filters

Let's say George and his wife Susie have two children: Olivia in 4th Grade, and Jonathan in 5th Grade. The children's ministry sends an update about summer camp to all parents of current participants in those two grade groups. You can send parents messages about each child or send one message about all their children.

![New Message Tool showing the Send to Parent checkbox selected for an example email](../../../../../assets/e1cc2190-c3e6-11ee-be8e-02421039f189.png)

Send Parents a Message About Each Child

In this approach, use the Send to Parents feature and use a contact or data merge field. This doesn't remove bulk email opt-outs since the children already registered.

Personalize the email and give it a friendly greeting: "Dear parent of [Nickname]". Assuming George and Susie have unique email addresses in the database, they each receive the email twice (one for each child), for a total of four emails between the two of them.

Note: What if parents share an email address? If George and Susie share the same email address, and the message is unique per child, they will get a total of two emails (one for each child) at their shared email address.

Send Parents One Message for All Children

In this approach, use the Send to Parents feature *without* using merge fields.

Let's say the Children's Ministry decides to send a general Summer Camp update to all parents of 4th and 5th graders and don't use merge fields. This means the message is not unique for each child. If George and Susie share the same email address, they will receive just one email. The number of children displays in the To field, but the number of message that will send displays in the badge on the Send button.

Note: What if one parent opts out of bulk email? When you use the Send to Parents and Bulk Email Opt Out options in the New Message Tool, only parents who haven't opted out receive an email, unless you opt in parents that previously opted out.

Related concepts  

-   [New Message Tool](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool)
-   [Email & Text Quotas](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/email--text-quotas)
-   [Service for Account Verification Texts](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/service-for-account-verification-texts)
-   [Publications](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/publications)
-   [Message Storage & Statistics](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/message-storage--statistics)
