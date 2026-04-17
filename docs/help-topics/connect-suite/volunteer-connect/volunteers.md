---
title: "Volunteers"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/connect-suite/volunteer-connect/volunteers"
section: "help-topics"
slug: "help-topics/connect-suite/volunteer-connect/volunteers"
topic_type: "topicref"
topic_id: "concept-rppev1xh"
uuid: "79961afb-5006-460f-8d34-6485c8de8577"
last_modified: "2026-03-04T00:16:33.677Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Connect Suite"
  - "Volunteer Connect"
  - "Volunteers"
keywords:
  - "volunteer connect"
  - "volunteer"
  - "group role"
  - "team role"
  - "role"
  - "compliance"
  - "send message"
  - "portal"
  - "MinistryPlatform Connect_Suite"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Volunteers

On the Volunteers tab for your team, you can see the full list of volunteers. Other volunteers will only see names and photos (if available), along with any contact information that is [shared with the team](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/volunteer-connect/set-my-privacy-in-volunteer-connect). Leaders see everyone's information (including what they've shared and what they've hidden), which comes from the Contact record in MinistryPlatform. When needed, leaders can [add volunteers](#task-6623) to their team from this tab.

## Roles

A volunteer's role on the team determines which assignments they can sign up for or be assigned to.

If a volunteer serves multiple roles in a team (such as a teacher and a driver), they must be added in the group with each of those roles. That way, when you're filling a role, you can select from the people who have that role on the team.

The roles to select in Volunteer Connect are sourced from the active participants of a group in MinistryPlatform.

| Selecting Roles in Volunteer Connect | Roles on Group Record in MinistryPlatform |
| --- | --- |
| ![Example showing the roles available for selection when creating a schedule in Volunteer Connect](../../../../assets/55b0de33-1c19-44e4-a0eb-6e5415ed2201.png) | ![Example of a Group record showing the Role Titles on the Participants tab](../../../../assets/c0926a87-a1e8-4a32-863f-2069ddca5714.png) |

## Compliance

Compliance alerts let administrators and leaders know what is missing for volunteers' background checks, certifications, milestones, and custom forms. These are defined on the [Requirements](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/compliance/requirements) tab of the Group Role record in the Platform. Requirements are considered to be "expiring soon" based on the Expiring Soon Days field on the Background Check Type, Certification Type, or Form record.

![Example of a Group Role record for Children's Teacher showing Requirements for Background Check and Teacher Certification](../../../../assets/f3245ff4-5735-4d68-b861-0b16c7d8ab20.png)

![Example of Nursery Volunteers team showing an alert at the top of the Volunteers tab that says there are 4 people out of compliance](../../../../assets/69caab7b-5be2-4a7c-ba82-2f3ea685777c.png)

In addition to the alert that displays at the top of the Volunteers tab, an alert displays beside each applicable volunteer to show their expiring or out-of-compliance items. A leader can copy this information and send it to an administrator who can then update or add the necessary information.

![Example of a volunteer's alerts showing the requirements that the individual is missing](../../../../assets/fb437aa6-d1c8-48fb-9ffe-cee4a1cd1145.png)

When you add a volunteer to a schedule, the Available drop-down list shows volunteers who are in compliance (meaning they meet all the requirements for the role). If needed, you can select from volunteers who may be out of compliance. The Potential Conflicts drop-down list shows the volunteers and what they are missing. The Strictly Enforced field on the Requirement record determines whether a volunteer can still be added to the schedule if they are out of compliance. Strictly enforced requirements display in red, while those that are not display in yellow. If a requirement is expiring soon, the volunteer can be added (as long as the event date is before the expiration) but you'll see a warning.

![Example of adding a volunteer from the list of Potential Conflicts where you can only select volunteers with requirements that are not strictly enforced](../../../../assets/745c45c0-f9b1-435c-b85c-903d5950519a.png)

Here are some examples to explain when you can and can't select volunteers with requirements.

-   Scenario 1: Anne is scheduling volunteers and doesn't have enough people in the Available list. So she clicks Search from unavailable and sees John Smith in the Potential Conflicts list. Anne sees that John is missing a form but isn't concerned about that. She adds John to the schedule and makes a note to have him complete his form before the schedule date.
-   Scenario 2: Henry is scheduling nursery workers and doesn't have enough people in the Available list. So he clicks Search from unavailable and sees Susan Brown in the Potential Conflicts list. However, Susan's background check is expired. Henry is not able to select Susan since background checks are a strictly enforced requirement. He makes a note to speak to the person who runs background checks.

You can see all the details in the [Compliance](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/compliance) section of MinistryPlatform.

Related concepts  

-   [Teams](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/volunteer-connect/teams)
-   [Schedules & Events](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/volunteer-connect/schedules--events)
-   [Attendance](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/volunteer-connect/attendance)
-   [Assignments & Opportunities](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/volunteer-connect/assignments--opportunities)

Related tasks  

-   [Add Volunteers to a Schedule](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/volunteer-connect/schedules--events#task-ku0cimjg)
-   [Respond to an Assignment Request](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/volunteer-connect/assignments--opportunities/respond-to-an-assignment-request)
-   [Sign Up for an Opportunity](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/volunteer-connect/assignments--opportunities/sign-up-for-an-opportunity)
-   [Set My Privacy in Volunteer Connect](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/volunteer-connect/set-my-privacy-in-volunteer-connect)

## Add a Volunteer to a Team

-   You must be a volunteer coordinator or leader to do this.
-   CLOUDAPPS, VCShowAddVolunteerButton must be set to 1 in order to show the Add Volunteer button.

You can add new volunteers to your team within Volunteer Connect.

1.  In Volunteer Connect, open the team you're adding to.
2.  On the Volunteers tab, click Add Volunteer.
3.  Enter the volunteer's information.
    
    Note:
    
    -   The Group Role drop-down list only displays roles that someone in the group currently has.
    -   If you select a Group Role that has compliance requirements, a Platform administrator must approve the volunteer before they can be added to a schedule.
    
4.  Click Save.

Once you add the volunteer, MinistryPlatform attempts to match them to someone in the database using their first name or nickname, last name, and email address or phone number. If no match is found, new Contact and Household records are created for them. The household's congregation is assigned as the one associated with the group. The Participant Type is set as the type defined in the COMMON, defaultParticipantType configuration setting.

The Contact record displays "Created by Volunteer Connect App" in the Notes field.

## Send a Message to Volunteers

-   You must be a volunteer coordinator or leader to do this.

You can send a message to one or more volunteers on your team within Volunteer Connect.

1.  In Volunteer Connect, open the team whose volunteers you want to message.
2.  There are two ways to send a message. Pick the one that works best for your situation.
    
    -   From the Volunteers tab, select the volunteer(s). From the Select Action drop-down list, select Send message.
    -   From the Schedules tab, open the volunteer schedule and click Send message.
    
    The [New Message tool](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/send-an-email) displays.
    
3.  In the Recipients drop-down list, you can modify your selection of volunteers if needed.
4.  Complete and send your message.

Message records are created in the Platform.
