---
title: "Message Errors"
description: "The following message (email/SMTP and SMS) errors have documented solutions."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/message-errors"
section: "help-topics"
slug: "help-topics/platform/communications/messages/message-errors"
topic_type: "topicref"
topic_id: "reference-7265"
uuid: "e2ffe6a0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:15:56.643Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Communications"
  - "Messages"
  - "Message Errors"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "There are lots of ways to communicate within and outside of MinistryPlatform. Check out this section to learn more about different types of communication and how to handle certain situations."
  - "Messages"
  - "The following message (email/SMTP and SMS) errors have documented solutions."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Message Errors

> The following message (email/SMTP and SMS) errors have documented solutions.

"Unable to read data from the transport connection:net_io_connectionclosed"

This error can occur for multiple reasons, including when MinistryPlatform messages send to SendGrid but you exceed the plan limit or have a bad API key. The message is in the Action Text of the Recipient record.

"Message cannot be sent: The operation has timed out."

This error can occur for various reasons when the system can't reach the mail server or is interrupted. Possibly, the firewall is blocking outgoing connections on the port.

"Message does not have "Subject." Message body is null."

This error occurs when a you manually change a Communications_Message ("Recipient" records) with an Action Status of Sent (thus with a blank subject and body) to an Action Status of Ready to Send.

"Message cannot be sent: Error in processing. The server response was: You've exceeded your messaging limits."

This error can occur for various reasons. You may have a daily or hourly limit on your account, or a limit on the number of messages that can send at one time. Check with your mail processor (usually SendGrid).

"Attempt to send to unsubscribed recipient" / ERROR: 21610 in Twilio

This error may display in the Action Text field on the Message Log tab of a Contact record. This indicates that the person you're trying to message has opted out of receiving messages. For details on the error, see [this Twilio article](https://www.twilio.com/docs/api/errors/21610). When an outbound text message responds with HTTP Status Code 400 and Error Code 21610, MinistryPlatform will look up the Contact and change the Texting Opt In Type to Opted Out.
