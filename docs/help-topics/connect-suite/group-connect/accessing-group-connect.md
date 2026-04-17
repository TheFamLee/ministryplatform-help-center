---
title: "Accessing Group Connect"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/accessing-group-connect"
section: "help-topics"
slug: "help-topics/connect-suite/group-connect/accessing-group-connect"
topic_type: "topicref"
topic_id: "reference-3149"
uuid: "10d17c10-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:42:28.690Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Connect Suite"
  - "Group Connect"
  - "Accessing Group Connect"
keywords:
  - "grouplife"
  - "group life"
  - "group connect"
  - "groupconnect"
  - "direct group url"
  - "direct group link"
  - "group id url"
  - "group id link"
  - "portal"
  - "MinistryPlatform Connect_Suite"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Accessing Group Connect

There are a few ways to access Group Connect.

## Direct Link

Copy the URL below, paste it into your browser, replace "[churchname]" with your church's name in your MP base URL, and go!

`https://[churchname].cloudapps.ministryplatform.cloud/connect/group`

## Via MinistryPlatform

If you can log in to the Platform, you can use the Connect Suite bookmark. Click the Bookmarks icon ![bookmark](../../../../assets/c9073050-c3e6-11ee-be8e-02421039f189.png), and click Life Suite. Once you're in Connect Suite, click Group Connect in the navigation menu to see the dashboard.

## From My Groups Widget

Group leaders, primary contacts, and participants will see a Group Connect button in the [My Groups](https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/my-groups) widget. This takes them directly to the selected group and passes authentication from the widget.

## From PocketPlatform

Group leaders, primary contacts, and participants will see a Group Connect link in your app menu. This takes them to the in-app browser inside of [PocketPlatform](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform) and passes authentication from the app.

Note: Guests cannot see the menu link for Group Connect or any other features you have set up for groups.

## Notification Email

If leaders receive attendance reminder notification emails, that email contains a link that takes them to Group Connect Info for their group. You can navigate to each menu section directly.

Important: Update the notification path so your attendance reminder notification emails include a link to Group Connect. See [Group Attendance](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/group-attendance-notification) to learn how.

## Direct Group Link

You can access Group Connect by direct URL, but it needs to include the Group ID to take leaders directly to their group. After you get it set up, you can send leaders the link using the Group Connect Login Snippet and send the message from the Group Participants page. The correct Group ID displays automatically.

## Set Up a Group ID for Direct Group URL

1.  In the navigation menu, click System Setup > Pages.
2.  Open the Group Participants page record, and click Edit Record.
3.  In the Default Field List, add ,Group_ID_Table.[Group_ID] AS Group_ID to the end of the text.
4.  Click Save.
    
    It may take a moment to save this change.
    
5.  In the navigation menu, click Communications > Communication Snippets.
6.  Open the \*GroupConnect Login snippet record, and click Edit Record.
7.  Click the HTML icon ![forward slash between a greater than symbol and a lesser than symbol](../../../../assets/44d09796-a04c-4149-88e5-bfa0bcbdb74c.png) to switch to Source View.
8.  In the href, where it has your Group Connect URL, replace the "0" at the end of the snippet value with [Group_ID].
    
    ![Example showing the *GroupConnect Login snippet record with the Value as <a href="https://church.cloudapps.ministryplatform.cloud/connect/group/[Group_ID...](../../../../assets/2d26019f-3955-48e9-b490-c2765bf5986d.png)
    
9.  Click Save.

Here's an example of what your new Snippet should look like: `https://churchname.cloudapps.ministryplatform.cloud/connect/group/[Group_ID]`

Tip: We recommend using the snippet or navigating to Group Connect from the My Groups widget to ensure you are always taken to the latest version and a specific group.

Related concepts  

-   [Group Connect Info](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/group-connect-info)
-   [Group Connect Participants](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/group-connect-participants)
-   [Group Connect Sign-ups](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/group-connect-sign-ups)
-   [Group Connect Activities](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/group-connect-activities)
-   [Group Connect Attendance](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/group-connect-attendance)
-   [Group Connect Communication](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/group-connect-communication)
-   [Group Connect](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect)

Related tasks  

-   [Set My Privacy in Group Connect](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/set-my-privacy-in-group-connect)
-   [RSVP for an Activity](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/rsvp-for-an-activity)
