---
title: "App Links"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/dashboard/app-links"
section: "help-topics"
slug: "help-topics/pocketplatform/dashboard/app-links"
topic_type: "topicref"
topic_id: "concept-4139"
uuid: "14a89bc0-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:29.330Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "PocketPlatform"
  - "Dashboard"
  - "App Links"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "The PocketPlatform app is a mobile app that enhances MinistryPlatform congregations' experience with features like content management, user login, dynamic content, engagement tools, and impartial giving."
  - "Dashboard"
  - "App Links"
  - "portal"
  - "PocketPlatform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# App Links

You can link to just about any screen or view in your app — right from the Dashboard! With the proper formatting of link URLs, you can direct your users to events, sermons, opportunities, General Content Engine posts, and more. Use these links anywhere in your dashboard or in "Link" type fields in the PocketPlatform pages in the Platform.

Use the examples below to format your app links.

Note: Most links end with the ID of a MinistryPlatform record. You can find this ID by opening a record in the Platform and looking in the title bar (see example screenshot). Be sure to add your specific IDs to each link as indicated by the brackets {} in the link URLs.

![Image displaying an example opportunity named "Scoop Shop Volunteers". Above the name is the ID that says "Opportunity #764".](../../../../assets/14adf2f0-c3e7-11ee-be8e-02421039f189.png)

## Sermon App Links

Sermon Series Types

```
[[APP_PREFIX]]sermon_series_types/{series_type_id}
```

Sermon Series

```
[[APP_PREFIX]]sermons
```

Sermon Series Detail

```
[[APP_PREFIX]]sermons/{sermon_id}
```

Sermon Detail

```
[[APP_PREFIX]]sermons/{series_id}/{sermon_id}
```

Sermon Notes

```
[[APP_PREFIX]]sermon_notes/{sermon_id}
```

Scripture Passages - For more details, see [Sermon Scriptures](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/sermons/sermon-scriptures).

```
[[APP_PREFIX]]passages/{scripture references}?heading={optional+Heading}&title={optional+Title}&subtitle={optional+Subtitle}
```

## Event & Opportunity App Links

Linking directly to Events and Opportunities provides a simple, customized experience for your Users. But directing users to these URLs without detailed instructions about where the links go and what to do when they get there can be confusing. So help your users out by providing detailed instructions about the destination and what to do when they get there. For example, if the link takes someone to an event for registration, it would be helpful to include language like, "Tap the link to learn more and then select Sign Up to register".

All Events

```
[[APP_PREFIX]]events
```

Individual Event Detail

```
[[APP_PREFIX]]event/{event_id}
```

All Opportunities

```
[[APP_PREFIX]]opportunities
```

Individual Opportunity Detail

```
[[APP_PREFIX]]opportunity/{opportunity_id}
```

Self Check-In

```
[[APP_PREFIX]]self-checkin/{event_id}
```

## Giving Links

Standard Giving Screen (with giving options to select from)

```
[[APP_PREFIX]]giving
```

Simple Giving Screen (with text prompts to click the button)

```
[[APP_PREFIX]]simple_giving
```

## Group App Links

All Groups

```
[[APP_PREFIX]]groups
```

Group Detail

```
[[APP_PREFIX]]group/{group_id}
```

Group Signup

```
[[APP_PREFIX]]group_signup/{group_id}
```

Group Inquiry

```
[[APP_PREFIX]]group_inquiry/{group_id}
```

## Reading Plans

Reading Plans (all available reading plans)

```
[[APP_PREFIX]]reading_plans
```

Reading Plan Screen (specific reading plan)

```
[[APP_PREFIX]]reading_plan/{plan_id}
```

Reading Plan Day Detail (specific reading plan day)

```
[[APP_PREFIX]]reading_plan_day/{plan_day_id}
```

## User Profile Screen App Link

Want to make a quick shortcut to the user's profile screen? Easy enough to do. Use the In-App URL to direct a button or link to the User's Profile Screen.

```
[[APP_PREFIX]]profile
```

## General Content Engine Link

The PocketPlatform General Content Engine is a tool that allows you to create general use text and richly formatted posts for use in Pocket Platform.

```
[[APP_PREFIX]]gce/{gce_post_id}
```

## Other App Links

Some of these links include an "id", which is the ID of a MinistryPlatform record. You can find this ID by opening a record in the Platform and looking in the title bar. Be sure to add your specific IDs to each link where indicated.

Connect Card

```
[[APP_PREFIX]]connect_card
```

Custom Form

```
[[APP_PREFIX]]custom_form/{form _ID}/{form_name}
```

Lists of Lists

```
[[APP_PREFIX]]lists/{list_id}
```

Lists of Lists for the Parent List

```
[[APP_PREFIX]]lists/{parent_list_id}
```

Related concepts  

-   [Recipes](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/dashboard/recipes)
-   [In-App Announcements](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/dashboard/in-app-announcements)
-   [The StudioC Dashboard](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/dashboard/the-studioc-dashboard)
-   [Lists of Lists](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/lists-of-lists)
-   [General Content Engine (GCE)](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/general-content-engine-gce)

Related tasks  

-   [Generate In-App Links](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/dashboard/generate-in-app-links)
-   [Deep Links](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/deep-links)
