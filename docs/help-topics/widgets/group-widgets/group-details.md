---
title: "Group Details"
description: "Explore the Group Details widget, including information about its sections and what it does."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/group-details"
section: "help-topics"
slug: "help-topics/widgets/group-widgets/group-details"
topic_type: "topicref"
topic_id: "concept-185"
uuid: "c7132880-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:10.049Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Widgets"
  - "Group Widgets"
  - "Group Details"
keywords:
  - "group details"
  - "contact group"
  - "sign up for group"
  - "group signup"
  - "Configuration setup"
  - "My Groups widget"
  - "Group participant record"
  - "Group inquiry"
  - "Personal record selection"
  - "Offsite meeting address"
  - "Group leaders"
  - "Group capacity"
  - "Application labels"
  - "Email notifications"
  - "Mobile device navigation"
  - "Embedded map"
  - "Dynamic fields"
  - "Group Detail widget"
  - "Group Finder"
  - "portal"
  - "MinistryPlatform Widgets"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Group Details

> Explore the Group Details widget, including information about its sections and what it does.

![Image of a laptop and mobile device both displaying the Group Details wigdget](../../../../assets/c71b65e0-c3e6-11ee-be8e-02421039f189.png)

When someone selects a group from the Group Finder widget, the Group Detail widget opens and displays additional information.

-   Fields display in Group Detail widget dynamically based on which fields were populated when the group was created.
-   When a group has a location, the widget displays the address and an embedded map. If the location is left blank, the widget displays the address and an embedded map of the group's congregation or parish.
    
    Note: Maps only display when latitude and longitude are included.
    
-   If using a mobile device, an additional Open in Maps option displays, allowing step-by-step directions to the location. This option launches directions in the device's default map application.
-   If someone signs up or inquires about a group, a [process](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/processes) sends an email to the group's primary contact. You can also include an optional attribute that notifies both the group's primary contact and anyone in the group with the leader group role type.
-   If someone signs up or inquires about a group, you can configure an email response to send them from the widget. The email response is determined by the message ID set up during [configuration](https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/group-details/configuring-group-details).
-   You can customize buttons, labels, and more with application labels. See [Configuring Group Details](https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/group-details/configuring-group-details) to learn how.

## Sections

Name

The name of the group.

Description

Information about the group.

Capacity

The number of current group participants compared to the group's target size. For example, "Capacity: 7 of 10" means that there are seven claimed spots and three available spots left for this group.

Note: Pending inquiries are not included in the group's current size unless your configuration code includes the attribute countgroupinquiries="true". If the target size is blank on the group's record, this row does not display in the Group Detail widget.

Group Leader(s)

This displays the photos and full names of any group leaders and primary contacts. If no photo is attached to their contact record, a stock image displays instead.

Location

The group's Offsite Meeting Address field.

Sign Up As

This allows the person logged in to select their personal record or the record of a family member. The information of the selected record autofills when they make contact or sign up for a group.

## Actions

Contact This Group

This creates a group inquiry record. Group leaders and primary contacts can then see and manage the pending group inquiries in the My Groups widget.

Note: An inquiry does not require the participant to log in.

Sign Up For This Group

This creates a group participant record with the group role indicated in MinistryPlatform configuration. (See [Configuring Group Details](https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/group-details/configuring-group-details) for details.) Group leaders and primary contacts can then see and manage these new additions in My Groups.

Note: The participant must be logged in to sign up.

## Setup

For setup details, see [Configuring Group Details](https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/group-details/configuring-group-details).

Related concepts  

-   [Group Widgets](https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets)
-   [Groups](https://help.acst.com/en/ministryplatform/help-topics/platform/groups)

## Pages in this section

- [Configuring Group Details](https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/group-details/configuring-group-details) — Set up the Group Details widget.
