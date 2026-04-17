---
title: "Group Maps"
description: "The Groups Map view offers a way to present community and small group offerings to your congregation."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/groups/group-maps"
section: "help-topics"
slug: "help-topics/pocketplatform/groups/group-maps"
topic_type: "topicref"
topic_id: "concept-3052"
uuid: "16f1c870-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:24.733Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "PocketPlatform"
  - "Groups"
  - "Group Maps"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "The PocketPlatform app is a mobile app that enhances MinistryPlatform congregations' experience with features like content management, user login, dynamic content, engagement tools, and impartial giving."
  - "Using the available group features in PocketPlatform, your group leaders and participants can engage, foster community, communicate, and dive deeper in their spiritual journey."
  - "The Groups Map view offers a way to present community and small group offerings to your congregation."
  - "portal"
  - "PocketPlatform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Group Maps

> The Groups Map view offers a way to present community and small group offerings to your congregation.

App users can view the location of groups on a map so they can find one that's close to their home, work, school, or other convenient location. You can configure your groups to display as pins on the Groups Map.

| Groups Map | Available Filters | Clickable Group Pin | Group Details |
| --- | --- | --- | --- |
| ![Groups map showing two pins that represent available groups](../../../../assets/821967e0-cb72-46e4-8645-e5b502b87859.png) | ![Example of a filter for Meeting Day, where you can select All, Sunday, Monday, Tuesday, and so on](../../../../assets/407c94a9-b766-4eab-b582-06a57b4c8ab8.png) | ![Example of a selected pin, showing the group's name](../../../../assets/481fe11c-e97a-4f90-941a-bf73b9e6b75f.png) | ![Example of a selected group from the map, showing the group's information and details](../../../../assets/30e47bc2-cf81-4697-bc4e-032100e86043.png) |

In order for a group to display on the map:

-   The Group record must not have an End Date.
-   The Group record must be marked with a Group Type that has Show On Group Finder set to Yes.
-   The Group record must have an Offsite Meeting Address entered.
-   The associated Address record must have Latitude and Longitude values set.

## Add an Address to Your Group

If you're group meets off-site, like at someone's house, add that address to the Offsite Meeting Address field on the Group record.

![Image displaying the Offsite Meeting Address field in the Small Group Information section.](../../../../assets/16f71fa0-c3e7-11ee-be8e-02421039f189.png)

## Add the Latitude and Longitude

To add a pin to the Group Map, you'll need to add the Latitude and Longitude to the Address record associated with your group. You can manually add the values for each address, or the [Geocode Utility](https://help.acst.com/en/ministryplatform/help-topics/cloudservices/geocode-utility) can add them for you.

1.  In your browser, go to Google Maps.
2.  Search for the address.
3.  Right-click the pinpoint for the address on the map.
4.  Click the latitude and longitude values that display in the list to copy them.
5.  In MinistryPlatform, open the appropriate Address record.
    
    Note: From the Group record, you can click the jump link beside the Address to quickly open the record.
    
6.  Click Edit Record, and add the Latitude (first number in your copied pair) and the Longitude (second number in your copied pair).
7.  Click Save.

Related concepts  

-   [Group Connect](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect)
-   [Group Detail](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/groups/group-detail)
-   [Group Chat](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/groups/group-chat)
-   [Groups](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/groups)
