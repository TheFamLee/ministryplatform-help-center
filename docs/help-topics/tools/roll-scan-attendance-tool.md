---
title: "Roll Scan Attendance Tool"
description: "Record group attendance using a barcode reader."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/tools/roll-scan-attendance-tool"
section: "help-topics"
slug: "help-topics/tools/roll-scan-attendance-tool"
topic_type: "topicref"
topic_id: "concept-3173"
uuid: "d065f020-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:52.618Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Tools"
  - "Roll Scan Attendance Tool"
keywords:
  - "tool"
  - "tools"
  - "rollscan attendance"
  - "roll scan attendance"
  - "rollscan"
  - "roll scan"
  - "barcode"
  - "attendance"
  - "group attendance"
  - "event attendance"
  - "roster"
  - "portal"
  - "MinistryPlatform Tools"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Roll Scan Attendance Tool

> Record group attendance using a barcode reader.

-   You can launch this tool from an open event record or from the Events page. On the Events page, you can search for the event.
-   Group participants populate alphabetically by last name. The panel displays name, group member ID, and group name.
-   After you post attendance, the tool creates participant records for the group.
-   Attendance records won't duplicate even if you scan the barcode multiple times.
-   To remove all participants, select Remove All in the group.

Note: The Roll Scan Attendance tool records group attendance. It does not update attendance for an event with pre-registered participants.

![An example Roll Scan Attendance tool screen.](../../../assets/d06e2d80-c3e6-11ee-be8e-02421039f189.png)

Note: To use this tool, you must have access through your security role. SPoCs can [grant user access](https://help.acst.com/en/ministryplatform/help-topics/tools/configuring-tools#task-ykxc5o8j) to this tool.

Related concepts  

-   [Tools](https://help.acst.com/en/ministryplatform/help-topics/tools)
-   [Configuring Tools](https://help.acst.com/en/ministryplatform/help-topics/tools/configuring-tools)

## Set Up the Roll Scan Attendance Tool

1.  Purchase a standard Code 3of9 Barcode Reader (USB) and install it on the SQL server.
    
    Note: If your scanner isn't functioning as expected, try to configure a hard return within your scanner once the code is read. This forces the scanner to "press enter" after reading the code. The setting and steps to configure this are specific to each scanner.
    
2.  Install the [barcode fonts (.zip)](https://acstech.deploy.heretto.com/v4/deployments/UylwlRta7vevowZCXFzZ/object/5e96f5b0-e304-11ee-9c0e-02421039f189?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJodHRwczovL2pvcnNlay5jb20vZXpkX29yZ2FuaXphdGlvbiI6ImFjc3RlY2giLCJodHRwczovL2pvcnNlay5jb20vZXpkL29iamVjdF91dWlkIjoiNWU5NmY1YjAtZTMwNC0xMWVlLTljMGUtMDI0MjEwMzlmMTg5IiwiZXhwIjoxNzc2NDU2MjU1LCJqdGkiOiIyOTU4ZTdkZWM4NTQ0MGRiODM0ZjBkZGE1MDk4MzUyMiIsImh0dHBzOi8vam9yc2VrLmNvbS9lemRfZmlsZXNldCI6IlV5bHdsUnRhN3Zldm93WkNYRnpaIn0.O4twA2tzkb2USNVoVwGUJ5gD8EPBl5l4mpgoj9_YM6I&response-content-disposition=attachment%3B+filename%3D%22barcode_fonts.zip%22) on the SQL server and workstation.
3.  Restart the server and refresh the cache on the workstation.
4.  Grant user access to the tool using the [Configure Tool Settings](https://help.acst.com/en/ministryplatform/help-topics/tools/configuring-tools#task-ykxc5o8j) process.

You must associate an event to use the Roll Scan Attendance tool.

-   When you create an event or if an event already exists, add the group to the [Rooms & Groups](https://help.acst.com/en/ministryplatform/help-topics/platform/events/facility-management/rooms--groups) tab.
-   Use the [Rooms & Groups tool](https://help.acst.com/en/ministryplatform/help-topics/tools/event-rooms--groups-tool#task-3525) to add the group to a series of events.

## Prepare a Group Roster Barcode

1.  In the navigation menu, click Groups.
2.  Select the appropriate groups.
3.  Click Reports, and click Selected Group Roll Scan Roster.
4.  Set the report parameters.
    
    Note: You must select a service date in the Service Date field and a program from the Program field.
    
5.  Click View Report.
6.  Export the report to PDF and print.

Use this roster to mark attendance during your event.

## Roll Scan Attendance

1.  In the navigation menu, click Events.
2.  Click to open an event record.
3.  Click Tools, then click Roll Scan Attendance.
4.  In the Mark As field, select the participation status you want to mark for the attendees.
    
    Note: The default is 03 Attended.
    
5.  Use your barcode reader to scan the barcode for each person at the event.
    
    Note: The barcode reader uses the group participant IDs.
    
6.  Click Post Attendance.
7.  Close the tool.

To view attendees, refresh the event record and view the Participants tab.

Related concepts  

-   [Group Attendance](https://help.acst.com/en/ministryplatform/help-topics/platform/groups/group-attendance)

Related tasks  

-   [Group Attendance Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/group-attendance-tool)
