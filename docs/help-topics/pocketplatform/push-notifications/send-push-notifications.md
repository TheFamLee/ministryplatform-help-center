---
title: "Send Push Notifications"
description: "Use the Send Push Notifications tool to notify all or some of your app users, now or at a later date and time."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/push-notifications/send-push-notifications"
section: "help-topics"
slug: "help-topics/pocketplatform/push-notifications/send-push-notifications"
topic_type: "topicref"
topic_id: "task-5339"
uuid: "19ef5100-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:42:42.362Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "PocketPlatform"
  - "Push Notifications"
  - "Send Push Notifications"
keywords:
  - "push notifications tool"
  - "schedule push notification"
  - "delay push notification"
  - "deliver push notification"
  - "push notification"
  - "audience"
  - "portal"
  - "PocketPlatform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Send Push Notifications

> Use the Send Push Notifications tool to notify all or some of your app users, now or at a later date and time.

![The Send Push Notification tool showing options to send to selected users or all users with a title and message, along with an option to schedule the notification for a later date and time](../../../../assets/1a968d80-c3e7-11ee-be8e-02421039f189.png)

For more tailored communication, you can target a selection of users. Or, you can send a global notification to all users who have the app installed on their device, regardless of whether they're logged in. This means your guest users are also notified, so use this option wisely!

1.  In the navigation menu, click Administration > Users.
2.  If you want to send to only certain users, make a selection.
3.  From the Tools menu, select Send Push Notifications.
    
    Note: If you don't see this option in the list, you'll need to [add the tool](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/security-roles/tools--reports) to the Tools Permitted tab for the appropriate security role.
    
4.  Enter a title for the notification and your message.
    
    Tip: Want to include a [deep link](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/deep-links) in your push notification? See [Send Deep Links in a Push Notification](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/deep-links#task-rjrj65to)!
    
5.  If you want to schedule your notification for a later delivery, select the date and time.
6.  If you want to send to all app users (or you made a selection but changed your mind), select the option to send your message as a global notification.
7.  Click Send Push Notification.
8.  If you're sending to ALL users, confirm that you're ready to send the notification.

Remember, app users must allow push notifications on their mobile device. Otherwise, neither a selection or global push will be delivered to their device.

The push notifications network is not instantaneous. It may take up to 15 minutes after you send the notification for it to be delivered to user devices.

After sending, you can find Push Notification records under PocketPlatform Lookups > Push Notifications as long as you have access to that page.

## Send Push Notifications to an Audience

You may want to limit a push notification to a certain [Audience](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/audiences) set up in the Platform.

Note: Push notification only send to the Contacts in your Audience with a User record.

1.  In the navigation menu, click Audiences > Audiences.
2.  Open the Audience you want to communicate with.
3.  Click the Members tab, and select the individuals from the Audience to send a push notification to.
4.  Click the Transfer Selection icon ![two stacked arrows, one pointing right and one pointing left](../../../../assets/ba2056c0-c3e6-11ee-be8e-02421039f189.png) and transfer your selection to the Users (User Account) page.
    
    The Contacts with an existing User record display in the list.
    
5.  Review the selection of Users to send a push notification to.
6.  From the Tools menu, select Send Push Notifications.
    
    Note: If you don't see this option in the list, you'll need to [add the tool](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/security-roles/tools--reports) to the Tools Permitted tab for the appropriate security role.
    
7.  Send your push notification as usual.

Related concepts  

-   [Push Notifications](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/push-notifications)
