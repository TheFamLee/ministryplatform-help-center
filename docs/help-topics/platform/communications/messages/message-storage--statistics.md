---
title: "Message Storage & Statistics"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/message-storage--statistics"
section: "help-topics"
slug: "help-topics/platform/communications/messages/message-storage--statistics"
topic_type: "topicref"
topic_id: "reference-3824"
uuid: "eb647db0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:34.039Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Communications"
  - "Messages"
  - "Message Storage & Statistics"
keywords:
  - "message status"
  - "sent email"
  - "action status"
  - "bounced"
  - "clicked email"
  - "delivered"
  - "dropped"
  - "email error"
  - "opened email"
  - "pending email"
  - "ready to send"
  - "sent message"
  - "spam reported"
  - "unsubscribed"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Message Storage & Statistics

## See All Messages

In the navigation menu, click Communications > Messages. Each record displays the message, including the message body (with unrendered tokens).

Note: For security, we do not store a rendered copy of the message under Communications > All Recipients. This prevents staff from exceeding their access limits through resolved merge fields.

## See Who Received a Specific Message

In the navigation menu, click Communications > Messages. Open the Message record, and review the Recipients tab. If you use SendGrid, you can select the Message Stats (50 or More Recipients) view to see exactly what happened with each message.

If you know the Message Subject, you can go to Communications > All Recipients, search by Subject, and review the returned results.

## See the Messages a Specific Person Received

In the navigation menu, click Contacts. Locate and open the Contact record, and review the Message Log tab.

Or, go to Communications > All Recipients, search for the person, and review the returned results.

## See the Data and Time a Message Sent

In the navigation menu, click Contacts. Locate and open the Contact record, click the Message Log tab, and review the Action Status Time.

Or, go to Communications > All Recipients, search for the person, and review the Action Status Time.

## See the Status of a Message

If you use SendGrid, go to Communications > Messages, and select the Message Stats (50 or More Recipients) view. This view shows you exactly what happened to each message.

Otherwise, go to Contacts, locate and open the Contact record, click the Message Log tab, and review the Action Status. Or, you can go to Communications > All Recipients, search for the person, and review the Action Status.

Action Statuses:

Possible Action Statuses for churches using SendGrid include:

-   Bounced – Delivery was attempted, but the recipient didn't receive your email. [See how to handle bounces in SendGrid](https://www.twilio.com/docs/sendgrid/ui/analytics-and-reporting/email-activity#bounces). You may want to contact the person to get an updated email address.
-   Clicked – A recipient clicked a URL in your email.
-   Delivered – Your email was delivered, but the recipient hasn't opened it.
-   Dropped – Delivery was attempted, but the recipient didn't receive your email. [See how to handle drops in SendGrid](https://www.twilio.com/docs/sendgrid/ui/analytics-and-reporting/email-activity#drops).
-   [Error](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/message-errors) – Your email did not send.
-   Opened – A recipient opened your email.
-   Pending – Your email has been sent but not yet delivered.
-   Ready to Send – Your email has not been sent, but it is ready to go.
-   Sent – Your email was sent but not yet delivered.
-   Spam Reported – Your email was reported as spam. You may want to remove this email address from the person's record so you don't accidentally email them again.
-   Unsubscribed – The recipient unsubscribed from your publication (if you use a SendGrid unsubscribe link).

Note: For more on these statuses, see SendGrid [Statistics Overview](https://sendgrid.com/docs/ui/analytics-and-reporting/stats-overview/).

Possible Action Statuses for churches that don't use SendGrid include:

-   [Error](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/message-errors) – Your email did not send.
-   Ready to Send – Your email has not been sent, but it is ready to go.
-   Sent – Your email was sent but not yet delivered.

## See the Emails You've Sent, Started, or Received

In the navigation menu, click Home, then click the My Messages tab. Select the view you want: Sent, My Drafts, My Inbox, or Archived.

## Complete a Draft You Started

In the navigation menu, click Home, then click the My Messages tab. Select the My Drafts view, and open your draft.

## Archive Messages

In the navigation menu, click Home, then click the My Messages tab. Select the message(s) you want to archive, and click Archive Messages.

## See Messages Archived from Home Page

Go to Communications > All Recipients, then find and open the Message record. If someone archived it, the Deleted field is set to Yes.

Related concepts  

-   [New Message Tool](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool)
-   [Duplicate Messages](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/duplicate-messages)
-   [Email & Text Quotas](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/email--text-quotas)
-   [Service for Account Verification Texts](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/service-for-account-verification-texts)
-   [Publications](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/publications)
