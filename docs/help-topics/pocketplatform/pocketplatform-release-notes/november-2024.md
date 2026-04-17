---
title: "November 2024"
description: "We have a few new features for you, like a way to schedule future push notifications and a new dashboard recipe for your latest sermon series!"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/pocketplatform-release-notes/november-2024"
section: "help-topics"
slug: "help-topics/pocketplatform/pocketplatform-release-notes/november-2024"
topic_type: "topichead"
topic_id: "concept-njo18q65"
uuid: "b0fd1aea-b11c-400f-b45e-349406ed9452"
last_modified: "2026-03-03T22:42:51.545Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "PocketPlatform"
  - "PocketPlatform Release Notes"
  - "November 2024"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "The PocketPlatform app is a mobile app that enhances MinistryPlatform congregations' experience with features like content management, user login, dynamic content, engagement tools, and impartial giving."
  - "PocketPlatform Release Notes"
  - "We have a few new features for you, like a way to schedule future push notifications and a new dashboard recipe for your latest sermon series!"
  - "Release_Notes 2024"
  - "portal"
  - "MinistryPlatform PocketPlatform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# November 2024

> We have a few new features for you, like a way to schedule future push notifications and a new dashboard recipe for your latest sermon series!

## ![star icon indicating a featured enhancement](../../../../assets/250d1571-b4fe-4a2e-9f16-c34d97121193.png) Push Notifications

-   Schedule push notifications for later delivery! Have you ever wanted to send a push notification, but you look at the time and realize it's really early or late? Now, using the [Send Push Notification tool](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/push-notifications/send-push-notifications), you can set the date and time you want the notification to be delivered.
    
    Note: The push notifications network is not instantaneous. It may take up to 15 minutes after the scheduled time for notifications to be delivered to devices. Take this into consideration when scheduling.
    
    ![The Send Push Notification tool showing options to send to selected users or all users with a title and message, along with an option to schedule the notification for a later date and time](../../../../assets/1a968d80-c3e7-11ee-be8e-02421039f189.png)
    
    Tip: This functionality was applied automatically via API Service updates, so you can take advantage of this feature right now. Go take a look!
    

## Events

-   Fixed an issue where the Register button was displaying for events with a Registration Start date in the future and no Registration End date. Now, the button only displays for events that have a Registration Start date in the past and are not currently happening.

## FastPass

-   FastPass in PocketPlatform now works exactly like Check-In Suite in MinistryPlatform when it comes to other households. Contacts with an Other Household relationship that has been end dated will no longer display for check-in via FastPass. Only the Household Type that you've set for CIM, ShowsInCheckinHHTypeID will display.

## Giving

-   We improved the experience for a rare scenario related to the OnlineGiving.Org integration for PocketPlatform. Let's say you manually created a user in MinistryPlatform, and you didn't enter an email address on their Contact record. If that user then logged in to the app and clicked the Giving link, they were seeing an error. The app was not able to pass their information to OnlineGiving.Org because an email address is required. Now, instead of seeing an error, the user is sent to the giving website as a guest donor.
    
    Tip: We recommend every user have an email address listed on their Contact record. To find users who don't have an email address, go to Administration > Users and select the Fix: No Contact Email (Excludes Deceased) view.
    

## Passwords

-   In the Platform, you can [set password complexity](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/users/password-requirements#task-2172). Now, PocketPlatform matches those rules!
-   We enhanced the My Profile screen to show the password requirements. If app users create or update their password but don't meet the requirements, a message displays so they know what they need to do. You can customize this message using the application label for oauth.passwordComplexity.

## Sermons

-   There's a new dashboard recipe that shows your latest sermon series, with plenty of customization options! Check out [Latest Sermon Series Recipe](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/sermons/latest-sermon-series-recipe) for all the details.
    
    ![Example showing a dashboard card with the title "Latest Series" along with an image, series title, sermon dates, and buttons for "Current Series" and "All Series"](../../../../assets/c5e65b86-6d16-4e47-b6e3-148a6902094e.png)
    
-   We're doing spring cleaning... in November! There were some fields on the Sermons and Sermon Link pages that PocketPlatform has never —and will never— use. So, we've deprecated those fields and hidden them via [field management](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/field-management). Those include Service Type, Use In Audio Podcast, Use In Video Podcast, File Size, and File Units.
    
    Note: If you are using any of these fields, you can continue to do so! Go to System Setup > Field Management, locate the field, and edit the record to set Hidden to No.
