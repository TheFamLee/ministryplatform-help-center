---
title: "Map My Selection Tool"
description: "Learn more about the Map My Selection tool, including configuration settings and how to plot records on a map."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/tools/map-my-selection-tool"
section: "help-topics"
slug: "help-topics/tools/map-my-selection-tool"
topic_type: "topicref"
topic_id: "c_mp_tools_map_my_selection"
uuid: "c7cfc1c0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:11.088Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Tools"
  - "Map My Selection Tool"
keywords:
  - "tool"
  - "tools"
  - "map my selection"
  - "location"
  - "geolocation"
  - "geography"
  - "demographic"
  - "map"
  - "latitude"
  - "longitude"
  - "address"
  - "portal"
  - "MinistryPlatform Tools"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Map My Selection Tool

> Learn more about the Map My Selection tool, including configuration settings and how to plot records on a map.

With the Map My Selection tool, you can plot and filter a selection of addresses (including those with apt/suite numbers) on an interactive map.

-   The tool is available on multiple pages, and you can launch it with a selection of records in grid Layout.
-   You can also map selections on a tab. Select the records from the tab, transfer the selection to a main page, and then launch the tool.
-   You can map up to 1,000 records at a time.
-   To display on the map, the address record for a household must include a latitude and longitude.
    
    Tip: Want to autofill the latitude and longitude based on the address? Check out the [Geocode Utility](https://help.acst.com/en/ministryplatform/help-topics/cloudservices/geocode-utility), one of our CloudService applications!
    
-   Filter addresses by engagement level, congregation or parish, participant type, or gender.
-   Color-coded map points display based on congregation or parish, participant type, gender, and last household activity.
-   Click one or more map points to save that selection back to the Contacts page. You can also hold down the Shift key then click and drag across an area to select multiple map points.
-   Zoom in to see each map point. Hover over one to see the names of people at that location.
-   If you need to print the map, you can take a screenshot of the area you want and paste it into a document or image editor.

![Gif showing the Map Selection tool with different filters applied and selected plot points](../../../assets/c7d54000-c3e6-11ee-be8e-02421039f189.gif)

Note: To use this tool, you must have access through your security role. SPoCs can [grant user access](https://help.acst.com/en/ministryplatform/help-topics/tools/configuring-tools#task-ykxc5o8j) to this tool.

Related concepts  

-   [Tools](https://help.acst.com/en/ministryplatform/help-topics/tools)
-   [Configuring Tools](https://help.acst.com/en/ministryplatform/help-topics/tools/configuring-tools)

## Map My Selection Tool Configuration Settings

This tool relies on several configuration settings:

COMMON, GoogleMapsAPIKey

Get a [Google Maps API Key](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings/google-maps-api-key). Next, add or update the key in your configuration setting. Make sure you don't have any spaces before or after the values in the configuration setting. Then, grant people access to the tool using the [security roles and tool permissions](https://help.acst.com/en/ministryplatform/help-topics/tools/configuring-tools).

## Plot Records on a Map

1.  From a relevant page, with grid layout selected, make your selection. The page you select from determines which addresses you plot:
    
    -   Households or Families: Displays the household name and address.
    -   Groups: Displays the group name and the group's offsite meeting address.
    -   Events: Displays the event name and the event's location address.
    -   All other pages: Displays the household address associated with the selected people.
    
2.  Click Tools, then click Map My Selection.
    
    The tool displays how many records to include on the map.
    
3.  If there are any records that you can't process, the number displays. Click Save Error Data to save these records to a selection to review later.
    
    Note: You may receive an error if you use the list layout when you make your selection. Click Cancel and close the tool to go back to your selection. Then, switch to grid layout, and launch the tool again.
    
4.  Click Load to view the map.
5.  Click and drag to navigate the map. To zoom in and out, use the + and \- buttons on the map or use your mouse's scroll bar. Hover over a pin to see more information about the record.
6.  To filter the map, click \>> at the top left.
    
    -   You can see all available congregations, engagement levels, participant types, or genders that make up your selection of records.
    -   The plotted addresses display with different colored pins to denote the different filters.
    -   Select None to see all records with no congregation, engagement level, participant type, or gender.
    
7.  To select all the pins in a certain area, hold the Shift key then click and drag your cursor across the area.
8.  To save a new selection with the selected pins, click Save Selection.
9.  When you're finished viewing the map, click Close.

Related concepts  

-   [Selections](https://help.acst.com/en/ministryplatform/help-topics/get-started/selections)
-   [Geocode Utility](https://help.acst.com/en/ministryplatform/help-topics/cloudservices/geocode-utility)

Related tasks  

-   [Transfer Selection Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/transfer-selection-tool)
-   [Trim Selection Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/trim-selection-tool)
