---
title: "Configure Item Notifications"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/communications/notifications-for-views-selections--records/configure-item-notifications"
section: "help-topics"
slug: "help-topics/platform/communications/notifications-for-views-selections--records/configure-item-notifications"
topic_type: "topicref"
topic_id: "reference-4884"
uuid: "ec153010-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:34.977Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Communications"
  - "Notifications for Views, Selections, & Records"
  - "Configure Item Notifications"
keywords:
  - "item notification"
  - "record notification"
  - "view notification"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Configure Item Notifications

## Items to Watch

-   Current Record: Facilitates the Notification as it relates to a single record. You must launch this option from an open record.
-   Selected Records: Facilitates the Notification based on a saved selection. The drop-down list displays all selections the current user can access for the current page.
-   Contents of view: Facilitates the Notification based on a view. The drop-down list displays all views that the current user can access for the current page.

## Deliver To

You can send Notifications to yourself or a User Group to regularly review any shortlist of records. This may help identify newly active contacts, stay on top of problems, reminder you of missing information, or review records you want to see regularly (for example, First Gift This Month or Open Care Cases).

You can send View Notifications using a Template to email people who meet a set of criteria. This may help to welcome new participants who checked in for the first time in the last week, thank donors who gave for the first time in the last month, or congratulate a participant for a new milestone assigned in the last month. Most of the time you want to use a view that looks at a dynamic date (the last seven days, last month, and more) and match your Item Notification Schedule accordingly. This ensures that you don't email the same people multiple times when the notification runs.

-   My User Record: Sends to the currently authenticated user. To set up a Notification for others, you need rights to [impersonate](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/impersonate-users) the Platform user.
-   User Group Members: Sends to all members of the selected [User Group](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/user-groups). A SPoC can go to Administration > User Groups to create or edit User Groups.
-   Results Using Template: Delivers the selected Message (Template) to the Contact associated with each row.
    
    Note: This option is only available for View Notifications and only when records are clearly associated with a Contact (the Contact_ID_Field is defined on the Page).
    

## Schedule

-   Subject: The user's custom subject line included when the notification is delivered.
-   Immediately (When Updated): Sends any time someone changes one of the specified records. Available for Current Record and Selected Records only.
-   Using Existing Schedule: Reuse and share schedules among Notifications. The drop-down list displays all schedules the current user previously created.
-   Using New Schedule: Define a new schedule to include a recurring pattern of when the notification should repeat (for example, daily, weekly, monthly).
-   Send Empty Views: When selected, an email sends even if the view returns no records. When cleared, emails don't send. This is only available for View Notifications.

When an individual creates a new schedule, that new schedule is available to that individual for future Notifications. All Notifications that use the same schedule arrive in one email.

Note: We strongly recommend you do not schedule your Item Notifications to send between 2 AM and 3 AM. First, we hope that's not when you catch up on emails! More importantly, if scheduled to send between 2 AM and 3 AM, Daylight Savings will throw off the notification schedule, get stuck in a loop, and send repeatedly. To avoid this excitement, schedule your notification for a different time.

## Notification Emails & Texts

In addition to configuring the recipient and schedule, you must understand the email contents delivered in each case.

-   Single Record: The email displays a grid of all fields and their value.
-   Selection: The email contains the first ten selected records arranged according to the page's All Records view. It also provides a link to the Selection.
-   View sent to a User Record or User Group: The email contains the first ten records in the view.
    
    Note: The Notification email includes the first six columns of the view. It also provides a link to the view.
    
    -   Use the Send Empty Views setting to determine whether to include views containing zero records in the Notification email.
    -   All members of the User Group must have access to the view to receive the Notification.
-   View sent to Results Using Template: One email or text sends to the Contact related to each row. The Message contains the Message body of the specified Template.
-   Before you schedule your Results Using Template Item Notification:
    -   Create your Template and set the Communication Type field to Email or SMS text.
    -   Set Active to Yes.
    -   If you selected SMS text, [configure texting](https://help.acst.com/en/ministryplatform/guides/twilio) for your system using Twilio.
        
        ![](../../../../../assets/ec1e7ee0-c3e6-11ee-be8e-02421039f189.gif)
        
-   When you schedule your Results Using Template Item Notification, select the appropriate Template from the drop-down list.
-   If a Contact does not have an Email Address in the database, they will not receive a Notification sent by email.
-   If a Contact does not have a Mobile Phone Number in the database, they will not receive a Notification sent by text.
-   Want to use merge fields in your Template? Ensure the fields merge correctly:
    1.  When you create your Template, add the Page the item Notification sends from in the Pertains to Page.
    2.  You can use Contact merge fields and merge fields from the Page you identify in your Template.
    3.  When you build your Notification view, include the same columns, named the same way that you used them as merge fields.

## Additional Considerations

-   To make a Template available for a View Notification, set Template to Yes and Active to Yes.
-   If there are two Display Names in the View, open a record to determine which Contact the email will send to.
-   View Notification Emails use the From and Reply To Contacts set on the Message Template. View Notification Texts use the SMS Number on the default Outbound SMS Numbers record.
-   You must have one Outbound SMS Number with Default set to Yes. Otherwise, the text will not send and the system won't create a Message record, even though the User Notification record indicates that the Message sent (through the Last Execution field).

Important: View Notifications delivered to Results Using Template take into account the authenticated user's [Global Filter](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/global-filters) access. For example, a View showing birthdays next month may return 1,000 Records. If the authenticated user is limited to South Campus, they may see only 200 Records for this view. When configured, their Notification only sends to those 200 recipients. Another user setting up a View Notification from the same view may reach a different number of Recipients.

Related concepts  

-   [Notifications for Views, Selections, & Records](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/notifications-for-views-selections--records)

Related tasks  

-   [Create a Notification for the Current Record](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/notifications-for-views-selections--records/create-a-notification-for-the-current-record)
-   [Create a Notification for a View](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/notifications-for-views-selections--records/create-a-notification-for-a-view)

Related reference  

-   [Notification Troubleshooting Tips](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/notifications-for-views-selections--records/notification-troubleshooting-tips)

## Update an Item Notification

1.  From your Home page, click the My Notifications tab.
2.  Click the Notification you want to edit.
3.  Make any necessary changes.
    
    Note: Any Item Notifications that share this schedule also update.
    
4.  Click Save.

## Delete an Item Notification

1.  From your Home page, click the My Notifications tab.
2.  Click the Notification you want to delete.
3.  Click Delete.
4.  Click Delete again to confirm your action.
