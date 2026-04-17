---
title: "April 2026 API"
description: "This API release enhances system performance by moving app analytics from the Platform into the PocketPlatform App Manager."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/pocketplatform-release-notes/april-2026-api"
section: "help-topics"
slug: "help-topics/pocketplatform/pocketplatform-release-notes/april-2026-api"
topic_type: "topichead"
topic_id: "concept-akifqfum"
uuid: "f59af223-d89d-454b-bd02-8d0d6908391a"
last_modified: "2026-04-15T17:03:56.978Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "PocketPlatform"
  - "PocketPlatform Release Notes"
  - "April 2026 API"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "The PocketPlatform app is a mobile app that enhances MinistryPlatform congregations' experience with features like content management, user login, dynamic content, engagement tools, and impartial giving."
  - "PocketPlatform Release Notes"
  - "This API release enhances system performance by moving app analytics from the Platform into the PocketPlatform App Manager."
  - "Release_Notes 2026"
  - "portal"
  - "MinistryPlatform PocketPlatform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# April 2026 API

> This API release enhances system performance by moving app analytics from the Platform into the PocketPlatform App Manager.

## Analytics

-   Optimized Performance: To ensure peak performance during high traffic, like Sunday mornings and special events, we've optimized PocketPlatform by moving app analytics processing and storage away from your MinistryPlatform database. This change directly addresses performance bottlenecks during high-load scenarios by reducing the processing strain on your database. The result is a faster, more stable experience for both staff and congregants!
    
-   New Analytics Tools: While this data is no longer stored within the Platform, you can now access analytical insights through our new visualization dashboard in the [PocketPlatform App Manager](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/pocketplatform-app-manager). This provides you with clear, searchable engagement metrics without compromising your system's performance.
    
    -   The dashboard shows engagement trends over the last 90 days across multiple dimensions. You can filter the data to any date range to focus on the specifics you're looking for.
        
        ![Example of the App Analytics dashboard showing charts for Screen View, Screen Detail View, User data, and Gender data with options at the top for Aggregate Size (defaults to Week), Start Date, and End Date](../../../../assets/22e64720-c7ac-4dbd-b213-f1c31378ec54.png)
        
    -   It answers daily-basis questions like, "How many users opened the Sermon Notes last Sunday morning?" as well as weekly-basis questions like, "How many active users did we have this week versus last week?". You can hover over a date on the chart to see specific data for that day.
    -   Click into each dimension to see a larger chart and its data. You can search using keywords to dive deep into the dimension's data.
        
        | Screen View | Screen Detail View |
        | --- | --- |
        | ![Example showing the Screen View dimension with a chart of screen analytics and the table of data below it](../../../../assets/a86c64f6-3f14-4763-9245-18f19be1ba12.png) | ![Example showing the Screen Detail View dimension with a chart of detail screen analytics and the table of data below it](../../../../assets/7a67c285-3114-4f7d-ad7b-f9d9ee317ab4.png) |
        
    

-   What This Means for You: Analytics now live in our dedicated, high-speed cloud rather than your Platform tables. This does not affect your PocketPlatform Devices information, which will still display in MinistryPlatform and populate nightly. If you previously used views on the Analytics or Analytics Summaries pages, you can transition to using the Analytics page in the [App Manager](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/pocketplatform-app-manager) for these insights. This update has been applied to your system, and your app will continue to collect data without any interruption to your app users' experience.
