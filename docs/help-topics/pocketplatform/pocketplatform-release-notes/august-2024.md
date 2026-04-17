---
title: "August 2024"
description: "We're welcoming a deeper integration with The StudioC, and we're welcoming back a fan favorite: Groups Map! Check out all the other enhancements and improvements, too."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/pocketplatform-release-notes/august-2024"
section: "help-topics"
slug: "help-topics/pocketplatform/pocketplatform-release-notes/august-2024"
topic_type: "topichead"
topic_id: "concept-sd9pq2f1"
uuid: "b0d29339-64cb-46dd-b100-b3f344149ad9"
last_modified: "2026-03-03T22:42:51.678Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "PocketPlatform"
  - "PocketPlatform Release Notes"
  - "August 2024"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "The PocketPlatform app is a mobile app that enhances MinistryPlatform congregations' experience with features like content management, user login, dynamic content, engagement tools, and impartial giving."
  - "PocketPlatform Release Notes"
  - "We're welcoming a deeper integration with The StudioC, and we're welcoming back a fan favorite: Groups Map! Check out all the other enhancements and improvements, too."
  - "Release_Notes 2024"
  - "portal"
  - "MinistryPlatform PocketPlatform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# August 2024

> We're welcoming a deeper integration with The StudioC, and we're welcoming back a fan favorite: Groups Map! Check out all the other enhancements and improvements, too.

## ![star icon indicating a featured enhancement](../../../../assets/250d1571-b4fe-4a2e-9f16-c34d97121193.png) The StudioC Integration

-   Exciting news: PocketPlatform now fully integrates with The StudioC! This means you can replicate your StudioC web interface entirely within PocketPlatform. Plus, you can mix and match StudioC recipes with PocketPlatform recipes on your dashboard. Available sections include:
    
    -   User Avatar (userAvatarWelcome recipe) - Displays the logged-in user's profile photo and name.
    -   Badges (userGoals recipe) - Displays the achieved and yet-to-achieve badges that the user can tap for more information.
    -   My Messages (studioCMessages recipe) - Displays StudioC messages natively on the dashboard. (Currently, only the graphic, title, body, and button text are supported.)
    -   My Info (userInfo recipe) - Displays the user's contact information, birthday, marital status, and gender, as well as all household members with names and profile photos.
    -   My Connections (congregationOfRecord recipe) - Displays the name and contact information of the congregation associated with the user's household.
    
    ![](../../../../assets/33049a06-12c3-4568-bfb5-85f3172fe1b3.gif)
    
-   To learn more, check out [The StudioC Dashboard in PocketPlatform](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/dashboard/the-studioc-dashboard). For information on setting up the integration, see [The StudioC](https://help.acst.com/en/ministryplatform/help-topics/integrations/the-studioc).
-   We now send analytics information to The StudioC API for any StudioC content you include in your app.

## ![star icon indicating a featured enhancement](../../../../assets/250d1571-b4fe-4a2e-9f16-c34d97121193.png) Map-Based Group Finder

-   You asked, we answered! The map-based Group Finder is now available to add to your app! When you include the [Groups Map](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/groups/group-maps), users can view the location of groups on a map so they can find one that's close to their home, work, school, or other convenient location.
    
    ![](../../../../assets/796bdff2-ec11-4756-8246-8ab5d69153fc.png)
    
-   For a group to display on the Groups Map, the Group record must have an Offsite Meeting Address entered, and the address must have Latitude and Longitude values set.
-   Contact [Support](https://account.acst.com) to get the Groups Map!

## Campus/Parish Selector

-   On the [Campus/Parish Selector](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/campusparish-selector) map tab, if a campus or parish is marked as "Coming Soon", it is now plotted with a yellow pin. This color difference can help users quickly understand whether a campus/parish is active or coming soon without having to click it. If they do click it, they will see "(Coming Soon!)", and they won't see the button to set it as their active campus/parish yet.
    
    | Coming Soon Pin - Andriod | Coming Soon Pin - iOS | Coming Soon Details - iOS |
    | --- | --- | --- |
    | ![Image of an Android device showing a map with red and yellow pins that represent churches](../../../../assets/1beaa580-7d4e-47ba-b2da-5271bc732045.png) | ![Image of an iOS device showing a map with red and yellow pins that represent churches](../../../../assets/0f927e9d-c5a7-4789-849f-1157b0cc219d.png) | ![Image of an iOS device showing details for a Coming Soon church after tapping the yellow pin](../../../../assets/f20a5709-3a54-45fc-a6bc-1121af339edd.png) |
    
-   Fixed an issue where the Info window was not displaying after tapping a pin on the [Campus/Parish Selector](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/campusparish-selector) map tab.

## Custom Forms

-   When filling out a custom form in the app, after a user opens a drop-down menu, they can now click anywhere outside of that menu to close it without making a selection.
-   We updated the format of dates that are sent to the Platform from the app. Now, date fields use YYYY-MM-DD, which matches the format that widgets use. Note that this change does not affect Form Responses submitted before this release.

## Events

-   Back in [February](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/pocketplatform-release-notes/february-6-7-2024#concept-ah2qqi30__giving), we provided a way to show custom text (such as instructions or additional information) before the user was sent out to the payment vendor's website. Now, when an event registration is free ($0), this custom text will be hidden automatically, and the user will not be redirected to their device browser since they don't need to enter a payment.
-   Fixed an issue where the Register button still displayed after the Registration End Date if the event did not have a Registration Start Date.

## FastPass

-   Fixed an issue for Android users where the screen brightness was staying at 100% if you navigated away from the FastPass QR Code to a previous screen using the device's back button.

## Giving

-   If you integrate with [OnlineGiving.Org](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/giving/onlinegiving.org-integration), you can create additional types of links to their website and pass the authenticated user through. Link the user to:
    -   A list of their recurring gifts so they can make changes.
        -   For example: `(onlineGiving)https://<your OnlineGiving website>/donate/recurring`
    -   Their contribution statement (if you use those instead of MinistryPlatform statements).
        -   For example: `(onlineGiving)https://<your OnlineGiving website>/statement`
    -   A custom giving form.
        -   For example: `(onlineGiving)https://<your OnlineGiving website>/donate/form/171`
    -   Their Household Invoices page.
        -   For example: `(onlineGiving)https://<your OnlineGiving website>/donate/mp_invoices`
-   To add these links in your navigation menu, contact [Support](https://account.acst.com). If you want to add links to a [List of Lists](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/lists-of-lists#task-6211) or [Announcement](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/dashboard/in-app-announcements#task-2438), just enter the Link URL with "(onlineGiving)" directly in front of the URL.

## Sermon Series

-   We enhanced the [Apple TV and Roku apps](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/apple-tv--roku-apps) to provide greater control over the sorting of Sermon Series.

## Additional Improvements

-   Fixed an issue where the Tab navigation menu was covering content at the bottom of the screen.
-   Fixed an issue where the device's status bar (the clock, battery indicator, and so on) was not displaying when using Dark Mode.
-   Fixed a rare issue where some phone numbers were flagged as invalid when creating an account.
-   Fixed a rare issue where the app would crash when accessing Group Chat if the contact who sent the message had no first name, last name, or nickname.
