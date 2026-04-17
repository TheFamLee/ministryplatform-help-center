---
title: "SendGrid Troubleshooting"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/communications/sendgrid/sendgrid-troubleshooting"
section: "help-topics"
slug: "help-topics/platform/communications/sendgrid/sendgrid-troubleshooting"
topic_type: "topicref"
topic_id: "concept-2521"
uuid: "ecefd8a0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:35.548Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Communications"
  - "SendGrid"
  - "SendGrid Troubleshooting"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "There are lots of ways to communicate within and outside of MinistryPlatform. Check out this section to learn more about different types of communication and how to handle certain situations."
  - "SendGrid"
  - "SendGrid Troubleshooting"
  - "Troubleshooting"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# SendGrid Troubleshooting

## Missing Emails

If you sent an email but it doesn't display in the recipient inbox, the email may have been bounced, blocked, flagged as spam, or subject to some other form of suppression. You can find details for these suppressions in SendGrid.

For more details, see [Suppressions Overview](https://sendgrid.com/docs/User_Guide/Suppressions/index.html) from SendGrid. Also see our information on [how to avoid Spam filters](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/avoid-spam-filters).

## Bounced Emails

SendGrid has a reporting feature to manage bounces, spam reports, blocks, and invalid emails.

Tip: You should regularly review bounces to remove or update undeliverable email addresses.

## SendGrid Notifications

Leverage SendGrid notification options to alert the sender when you can't deliver an email. There may be another email address on file that you can use.

## Opt-Outs

We strongly recommend you manage your mailing lists using the [Subscribe to Publication](https://help.acst.com/en/ministryplatform/help-topics/widgets/communication-widgets/subscribe-to-publication) and [My Subscriptions](https://help.acst.com/en/ministryplatform/help-topics/widgets/communication-widgets/my-subscriptions) Widgets and [Publications](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/publications) in the Platform.

CAUTION: If you configured Unsubscribe Groups or Unsubscribe Links in SendGrid (commonly in a custom footer), the system blocks anyone who clicks those links from MinistryPlatform emails.

## Google Warning Messages

Gmail has its own email filters and security that can trigger warning messages when a User's email address receives Item Notifications ("Platform Notifications" in the subject) from the User's email address. Review your SPF/DKIM records in DNS and ensure they are correct. See [Google Help resources](https://support.google.com/a/topic/9061731?hl=en&ref_topic=9202&sjid=9606959462369730659-NA) for more information.

![Examples of the message Gmail displays in an email if it looks like Spam or Phishing](../../../../../assets/ecf6dd80-c3e6-11ee-be8e-02421039f189.png)

Related concepts  

-   [SendGrid](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/sendgrid)
-   [Platform Integration for SendGrid](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/sendgrid/platform-integration-for-sendgrid)
-   [Domain Authentication in SendGrid](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/sendgrid/domain-authentication-in-sendgrid)

Related tasks  

-   [Create an API Key for SendGrid](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/sendgrid/create-an-api-key-for-sendgrid)
