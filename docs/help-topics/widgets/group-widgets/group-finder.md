---
title: "Group Finder"
description: "Learn more about the Group Finder widget, including its sections and what it does."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/group-finder"
section: "help-topics"
slug: "help-topics/widgets/group-widgets/group-finder"
topic_type: "topicref"
topic_id: "concept-6893"
uuid: "c40b3fb0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:00.841Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Widgets"
  - "Group Widgets"
  - "Group Finder"
keywords:
  - "group finder"
  - "find groups"
  - "suggest group"
  - "Group setup"
  - "Group details"
  - "Meeting schedule"
  - "Group configuration"
  - "Suggest a group"
  - "Group capacity"
  - "Keyword search"
  - "Congregation sharing"
  - "Group filters"
  - "Group sorting"
  - "Group inquiries"
  - "Group sign-ups"
  - "Online groups"
  - "Group Finder widget"
  - "portal"
  - "MinistryPlatform Widgets"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Group Finder

> Learn more about the Group Finder widget, including its sections and what it does.

![Image of a laptop and mobile device displaying the Group Finder widget](../../../../assets/c42927f0-c3e6-11ee-be8e-02421039f189.png)

The Group Finder widget displays [groups](https://help.acst.com/en/ministryplatform/help-topics/platform/groups) that are available online and currently accepting new [participants](https://help.acst.com/en/ministryplatform/help-topics/platform/groups/group-participants) through sign-ups or inquiries. Groups are sorted alphabetically by group name, and the widget only displays the first 100 groups that are not full. Check out the [Group Finder at Widget Church](https://mp.widgetchurch.com/Get-Connected) to explore the possibilities!

-   Groups must [meet certain criteria](https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/group-finder/configuring-group-finder) to display in the Group Finder widget.
-   You can [pre-filter](https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/group-finder/filtering-group-finder) the Group Finder widget by search criteria when it is embedded in a page. Available group filters include:
    -   Congregation or parish
    -   Keyword
    -   Neighborhood
        
        Note: Groups must meet all of the following criteria to display for this filter:
        
        -   Be assigned as a parent group of another group, not only classified by group type.
        -   Have Available Online set to Yes.
        -   The end date is blank or in the future.
        
    -   City or postal code
    -   Group focus
    -   Life stage
    -   Meeting day
    -   Meeting time
    -   Meets online
-   The Group Finder widget uses the COMMON, GlobalCongregationID configuration setting, so you can set up a church-wide congregation to share groups between campuses or parishes.
-   Keyword search looks for a match in the group name, group description, program name, and/or ministry name.
-   You can [pre-filter](https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/group-finder/filtering-group-finder) the widget URL by specific search criteria. For example, you only want to show groups that meet on Tuesday or have a certain group type.
-   If the group has a target size, congregants can see the capacity for the group in the widget.
-   If there is an image attached to the group record, it displays in the widget. If not, a stock image is used. See more information about in [Configuring Group Finder](https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/group-finder/configuring-group-finder).
-   People who are logged in can suggest a group. Just set the Show Suggest A Group Button option to Yes when [configuring the widget](https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/group-finder/configuring-group-finder). By default, the Suggest a Group button does not display.

## Sections

Name

The name of the group.

Location

The group's congregation or parish (if selected) or the city or state of the group's offsite meeting address.

Day/Time

The day and time the group meets.

Capacity

The number of current group participants compared to the group's target size. For example, "Capacity: 7 of 10" means that there are seven claimed spots and three available spots left for that group.

Note: Pending inquiries are not included in the group's current size unless your [configuration code](https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/group-finder/configuring-group-finder) includes you set the countgroupinquiries attribute to true. If the target size is blank on the group record, this row does not display in the Group Finder widget.

Starts

If the group's start date is in the future, the date displays. If it has passed, the group shows as Already Meeting.

Note: You can change the text that displays by editing the "alreadyMeeting" [Application Labels](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/application-labels#task-6969).

Description

Some additional information about the group.

## Actions

See Details

This launches the [Group Detail](https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/group-details) widget, where there is additional information and both sign-up and inquiry forms.

Suggest a Group

This displays only to those who are logged in and only if you select to display the button in the [finder configuration settings](https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/group-finder/configuring-group-finder). If someone doesn't find a group based on their interests, they can suggest that your church start a group. When they click the button, a form displays where they can enter a suggested group name, description, and campus, plus an optional group focus, life stage, meeting day, and meeting time. Once they submit the information, a new group is created for approval, and someone at your church is notified through the [Group Suggested default process](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/processes/default-processes).

## Setup

Want the Group Finder widget for your website? See [Configuring Group Finder](https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/group-finder/configuring-group-finder) for details. Also see [Filtering Group Finder](https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/group-finder/filtering-group-finder) if you want to pre-filter the widget or widget URL by certain search criteria.

Related concepts  

-   [Group Widgets](https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets)
-   [Groups](https://help.acst.com/en/ministryplatform/help-topics/platform/groups)

## Pages in this section

- [Configuring Group Finder](https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/group-finder/configuring-group-finder) — Set up the Group Finder widget.
- [Filtering Group Finder](https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/group-finder/filtering-group-finder) — Learn more about attribute filters, URL filters, and advanced filters for the Group Finder widget.
