---
title: "Inactivate Tool"
description: "Learn how to activate contact, participant, and household records, and how to reverse an inactivation."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/tools/inactivate-tool"
section: "help-topics"
slug: "help-topics/tools/inactivate-tool"
topic_type: "topicref"
topic_id: "c_mp_tools_inactivate"
uuid: "d6b98180-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:15:57.966Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Tools"
  - "Inactivate Tool"
keywords:
  - "tool"
  - "tools"
  - "inactivate"
  - "deactivate"
  - "audit log"
  - "contact record"
  - "participant record"
  - "member record"
  - "inactivate tool"
  - "household record"
  - "donor record"
  - "user record"
  - "portal"
  - "MinistryPlatform Tools"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Inactivate Tool

> Learn how to activate contact, participant, and household records, and how to reverse an inactivation.

Warning: There is no way to automatically undo the changes made with this tool. You must manually undo any changes by referencing the audit logs of each affected record. Be careful using this tool.

With the Inactivate tool, you can mark the records of people or companies that no longer participate in your church.

-   The tool is available on the Contacts or Participants or Members page. You can launch the tool on its own, from a selection of records, or from an open record.
-   Using this tool, you can update multiple areas of a person's record, including:
    -   Contact status
    -   Participant type
    -   End dates for the participant and current groups
    -   Publications the contact subscribes to
    -   Current donor pledges
    -   Current donor envelopes
    -   Participant notes
-   When you save, the tool updates multiple records, and the [audit log](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/audit-log) notes these changes.

![Screenshot of the Inactivate tool showing a contact and the options to inactivate](../../../assets/d6d2aed0-c3e6-11ee-be8e-02421039f189.png)

Note: To use this tool, you must have access through your security role. SPoCs can [grant user access](https://help.acst.com/en/ministryplatform/help-topics/tools/configuring-tools#task-ykxc5o8j) to this tool.

Related concepts  

-   [Tools](https://help.acst.com/en/ministryplatform/help-topics/tools)
-   [Configuring Tools](https://help.acst.com/en/ministryplatform/help-topics/tools/configuring-tools)

## Inactivate Contact or Participant Records

1.  Go to Contacts or Participants or Members.
2.  Open the record or select records, if needed.
3.  Click Tools, then click Inactivate Tool.
4.  In the Contact Status field, select a new status for the contact record from the drop-down list. "Inactive" is the default.
5.  In the Participant Type field, select a new type for the participant record.
6.  In the Participant/Group End Date field, enter or select the end date for participant and group records.
7.  Use the Unsubscribe Publications toggle to select whether to unsubscribe the contact from any publications.
8.  If applicable, use the Discontinue Donor Pledges toggle to select whether to discontinue the donor pledges.
9.  If applicable, use the Cancel Donor Envelopes toggle to select whether to cancel the donor envelopes.
10.  If needed, use the Notes field to add any relevant notes for the participant record.
     
     You could note why you're inactivating the record. MinistryPlatform adds this note to any existing notes.
     
11.  Click Save.
12.  Click Yes to confirm that you want to inactive the selected record(s).
     
     A success message displays.
     
13.  If needed, repeat these steps for another contact or participant.
14.  When you're finished, close the tool.

The tool updates the relevant records.

-   For the contact record, it does the following:
    -   Changes the contact status on the General tab.
    -   Changes the unsubscribed status of any publications on the Subscriptions tab.
-   For the participant record, it does the following:
    -   Changes the participant type on the General tab.
    -   Adds a participant end date on the General tab.
    -   Appends any additional notes on the General tab.
    -   Adds an end date for any current groups on the Groups tab.
    -   Changes current and future registrations to "Canceled" on the Events tab.
    -   Sets Closed to Yes for any open responses on the Responses tab.
-   For the donor record, it does the following:
    -   Sets Cancel Envelopes to Yes on the General tab.
    -   Changes pledge status to Discontinued for any open pledges on the Pledges tab.
-   For the user record, it does the following:
    -   Removes any [security roles](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/security-roles) from the Roles tab.

The [audit log](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/audit-log) notes all changes.

## Inactivate a Household

To inactivate an entire household, include each household member in your selection when you use the Inactivate tool. You can inactivate each household member individually or as a group of household members.

Inactivate Household Members Individually

1.  Go to the Contacts or Participants or Members page.
2.  Select each household or family member.
3.  Use the [Inactivate tool](https://help.acst.com/en/ministryplatform/help-topics/tools/inactivate-tool) accordingly.

Inactivate a Group of Household Members

4.  In the navigation menu, click Households or Families.
5.  Click to open a household or family.
6.  Click the Household Members tab.
7.  Select all the household or family members.
8.  Click the![two stacked arrows, with the top arrow pointing right and the bottom arrow pointing left](../../../assets/ba2056c0-c3e6-11ee-be8e-02421039f189.png)button.
9.  Select the Contacts page.
10.  Click Transfer.
11.  Use the [Inactivate tool](https://help.acst.com/en/ministryplatform/help-topics/tools/inactivate-tool) accordingly.

## Reverse an Inactivation

Forget to clear your selection? Include the wrong "Bob Smith"? It happens to the best of us! If you accidentally inactivated a record, use the audit log to reverse the changes.

Reverse an Inactive Contact Record

1.  In the navigation menu, click Contacts.
2.  Open the contact record.
3.  Click the audit log to expand it.
4.  On the General tab, click Edit Record.
5.  In the Contact Status field, select the contact status that was previously listed in the audit log.
6.  Click Save.
7.  Click the Subscriptions tab.
8.  Click to open the relevant publication(s), and click Edit Record.
9.  In the Unsubscribed field, select No.
10.  Click Save.

Reverse an Inactive Participant Record

11.  In the navigation menu, click Participants or Members.Open the Participant record.
12.  Open the participant record.
13.  Click to expand the audit log.
14.  On the General tab, click Edit Record.
15.  In the Participant Type field, select the participant type previously listed in the audit log.
16.  In the Participant End Date field, click the X to clear the field.
17.  In the Notes field, include the information previously listed in the audit log.
18.  Click Save.
19.  Click the Groups tab.
20.  Click to open the relevant group(s), and click Edit Record.
21.  In the End Date field, click the X to clear the field.
22.  Click Save.
23.  Click the Event tab.
24.  Click to open the relevant event(s), and click Edit Record.
25.  In the Participation Status field, select to appropriate status.
26.  Click Save.
27.  Click the Responses tab.
28.  Click to open the relevant response(s), and click Edit Record.
29.  In the Closed field, select No.
30.  Click Save.

Reverse an Inactive Donor Record

31.  In the navigation menu, click Contributions > Donors.
32.  Open the donor record.
33.  Click to expand the audit log.
34.  Verify whether there was a change to the Cancel Envelopes field before the inactivation. If so:
     1.  In the General tab, click Edit Record.
     2.  In the Cancel Envelopes field, select No.
     3.  Click Save.
35.  Click the Pledges tab.
36.  Open the relevant pledge(s), and click Edit Record.
37.  In the Pledge Status field, change the status to the appropriate status.
38.  Click Save.

Reverse an Inactive User Record

39.  In the navigation menu, click Administration > Users.
40.  Open the user record.
41.  Click the Roles tab.
42.  Click New User Security Role.
43.  In the Security Role field, select the security role the person should have.
44.  Click Save.

Related concepts  

-   [Contacts](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/contacts)
-   [Participants or Members](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/participants-or-members)

Related tasks  

-   [Deceased Person Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/deceased-person-tool)
