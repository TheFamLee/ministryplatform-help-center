---
title: "Event Registrant Message Notification"
description: "The Registrant Message Notification sends to participants registered for an event."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/event-registrant-message-notification"
section: "help-topics"
slug: "help-topics/platform/notifications/event-registrant-message-notification"
topic_type: "topicref"
topic_id: "reference-6461"
uuid: "d76292c0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:02.500Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Notifications"
  - "Event Registrant Message Notification"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "A general overview on automated emails, or notifications, in MinistryPlatform."
  - "The Registrant Message Notification sends to participants registered for an event."
  - "portal"
  - "MinistryPlatform Notifications"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Event Registrant Message Notification

> The Registrant Message Notification sends to participants registered for an event.

-   Frequency: Every 15 minutes, depending on how you set up your individual schedule during Implementation. Some are set to run from 8 AM to 6 PM daily from Sunday to Saturday, while others may run 24 hours. To check this schedule on your server or to change the schedule, contact [Support](https://account.acst.com).
-   Recipients: Any event participant with a status of 02-Registered and with the Registrant Message Sent field set to No or left blank.
    -   For paid events, registrant messages only send if the participant has paid at least part of the invoice.
    -   The message sends to the email address that the participant used to register for the event. This email address is recorded in event participant notes.
        
        Note: It doesn't matter how the participant was added to the event. They will receive an email if there is an email address on file.
        
    -   If you select Send to Heads and the registrant is not a head of household, the message sends to the registrant and their household's head. If the registrant is a head of household, only they receive the message.
        
        Important: If you select Send to Heads, the message sends to any heads of household associated through other households with the non-custodial parents household type unless that relationship has expired.
        
-   From/Reply To: The contact(s) identified in the email template. If this contact has an invalid email address, the notification uses mpsupport@acst.com.
-   Contents: An event-specific email giving registrants additional information.
-   How to Stop: Remove the message from the registrant message field in the event record.
-   Method for Sending: Platform.
-   Logging in Messages: Daily, the email template message is copied. Recipients are logged. The Registrant Message Sent field is set to Yes in the event participant record.
-   Configuration Settings: None.
-   Merge Fields Supported:
    -   Subject & Body: [Nickname], [Event_Title].
    -   Body only: [Notes], [Email_Address], [Mobile_Phone], [Event_Title], [Meeting_Instructions], [Congregation_Name], [Location_Name], [Event_Start_Date], [Group_Name], [Domain_GUID], [Contact_GUID], [Option_Title_Qty], [Option_Title]. The Option_Title token lists all of the options chosen, separated by a comma. The Notes merge field displays notes from the invoice.
    -   If you have locations in multiple time zones: The [Event_Start_Date] merge field displays the event start date and time using the domain's time zone, not the registrant's time zone.
-   Initial Configuration: Create an [email template](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/templates) and set it as the registrant message on the event record.
-   Optional Configuration: None.
-   Other Considerations:
    -   Email snippets are only valid for registrants that match and are assigned to the default contact.
    -   Messages are sent as people register until the event's registration end date. If there is no registration end date, the messages will send until the event end date.

## Other Notes

-   Event Series: Each event is separate and each event can have its own registrant message.
    -   A registrant message is sent for each event in the series with a registrant message set on the specific Event record.
    -   If you allow registration on any event in a series, have Register into Series set to Yes, and you don't want to send multiple registrant messages, set the registration message value only on the last event in the series.
-   Message Templates: You can use the same email template for various events. Each event does not have to have its own template, although it can if you want.
    -   Event registrant messages and optional reminder messages only facilitate email templates. They don't currently support SMS templates.
    -   Attachments cannot be sent with the template, but you can send links to publicly downloadable files.
-   Default Contact: If the registrant is assigned to the default contact, the message sends to the email they provided during registration. This displays in the Notes field of the event participant record when there is information in the Email and Address1 fields.
    -   If Send to Heads is set to Yes and the event participant record is assigned to the default contact, the system can't identify a head of household so it doesn't send a head-of-household email.
    -   If the email template uses the [Nickname] merge field, the default contact nickname displays as "Friend".
    -   We recommend reviewing and cleaning up and clearing out event participants assigned to the default contact.
        -   Check the Reassign Participant view daily, or
        -   To reduce records being assigned to the default contact, require registrants to log in before registering by setting Force Login to Yes on the event record.
-   No Email: Messages do not send unless there is an email address entered on the event participant's contact record. If the registrant didn't provide an email during registration, they will not receive a message.

Related concepts  

-   [Notifications](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications)

## Event Field Requirements

The event record has a section for Notification Settings. Keep in mind that MinistryPlatform only sends the event reminder notification for current or future events. This notification routine runs every 15 minutes.

The reminder will not send if:

-   The registrant has a status other than 02-Registered.
-   The event date has passed - it will only send for current or future events.
-   You cancel the event.

Related tasks  

-   [Create an Event](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management/create-an-event)

## Resend a Notification

Send a previous notification to an individual who didn't receive it the first time around.

You may need to resend the registrant message to an individual. For example, if they used the wrong email address or reports don't receive the email.

1.  Open the event participant record for the individual (either in the Participant sub-page of the event or the Event Participant page).
    -   In the navigation menu, click Events. Click the event to open it, then click the Participants tab.
    -   In the navigation menu, click People Lists > Event Participants.
2.  Click Edit Record.
3.  Set Registrant Message Sent to No.
4.  In the Notes field, change the email to the correct email address.
5.  Click Save.

The registrant message resends when the notification runs again.
