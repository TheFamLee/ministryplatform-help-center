---
title: "September 2024"
description: "We're continuing to expand our StudioC integration and improve other areas of the app. These changes were pushed to the app stores starting September 24."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/pocketplatform-release-notes/september-2024"
section: "help-topics"
slug: "help-topics/pocketplatform/pocketplatform-release-notes/september-2024"
topic_type: "topichead"
topic_id: "concept-qraj044z"
uuid: "ee849327-6658-49e1-8fce-527ec1c43e87"
last_modified: "2026-03-03T22:42:51.594Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "PocketPlatform"
  - "PocketPlatform Release Notes"
  - "September 2024"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "The PocketPlatform app is a mobile app that enhances MinistryPlatform congregations' experience with features like content management, user login, dynamic content, engagement tools, and impartial giving."
  - "PocketPlatform Release Notes"
  - "We're continuing to expand our StudioC integration and improve other areas of the app. These changes were pushed to the app stores starting September 24."
  - "Release_Notes 2024"
  - "portal"
  - "MinistryPlatform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# September 2024

> We're continuing to expand our StudioC integration and improve other areas of the app. These changes were pushed to the app stores starting September 24.

## Custom Forms

-   Fixed an issue where users could not submit a form if a Form Field was required and had conditional logic to show or hide the field.
-   Fixed an issue where users could not submit a form if an Instructions Form Field was required.
-   Fixed an issue where fields that had Is Hidden set to Yes were still displaying in PocketPlatform.

## Dashboard

-   PocketPlatform now supports StudioC "Interstitial" content, which is attached and linked from StudioC Messages. (This is a similar concept to the Detail screens in PocketPlatform.) Interstitial content can include a title, body, optional call-to-action button, as well as an optional photo, gif, or video at the top of the screen. This saves you from having to create a separate webpage for the information you want to share!
-   When you add two or more buttons to an announcement, they now display on the dashboard with a little more space in between them.
-   In StudioC Messages, you have the ability to poll your users. Now, our integration supports those polls and shows the results once the user submits their response.
    
    | StudioC Poll in PocketPlatform | StudioC Poll Results in PocketPlatform |
    | --- | --- |
    | ![Example of a StudioC poll on the dashboard in PocketPlatform with choices to select and a Submit button](../../../../assets/d3a43f8d-1b1c-44c4-b342-b2cfa5614938.png) | ![Example of a StudioC poll showing the results on the dashboard in PocketPlatform with percentages for each choice](../../../../assets/fed81010-eed7-46a0-b949-d8eae6dfe5ac.png) |
    

## Events

-   Fixed an issue where an Option Price was still available in the app after the maximum quantity was reached. Now, when the maximum number of registrants have selected this option, the Product Option is hidden and cannot be selected.
-   Fixed an issue where Option Prices with a negative value, such as Early Bird discounts, were not being sent over to the payment vendor.
-   Fixed a rare issue where users could submit improperly formatted forms. We've corrected our form validation.

## Filter Menus

-   We enhanced our Filter menus so the text is easier to read in dark mode. This applies to the Events List, Opportunities List, Groups List, and Groups Map screens.

## Giving

-   Fixed an issue where users were unable to scroll the giving screen to view all the instructional text and the Give button if they had set the text on their device to be very large. This only affected your users if you use MP eGiving or alternative giving screens.

## Group Chat

-   Have you ever shared a great resource (or even a funny YouTube video) with your small group, only to have them reply that they can't click the link? Now, it's easier than ever to open the link! We enhanced the text rendering in Group Chat messages to automatically detect URLs and convert them into links. We also made some improvements to help with formatting text.
    
    Note: Security in Group Chats is of utmost importance, so this enhancement is optional and disabled by default. If you'd like your app configured to automatically display links and enhanced text in Group Chats, reach out to [Support](https://account.acst.com).
    

## Push Notifications

-   Fixed an issue for Android users where push notifications did not properly display the preview text on the lock screen's notification panel.
