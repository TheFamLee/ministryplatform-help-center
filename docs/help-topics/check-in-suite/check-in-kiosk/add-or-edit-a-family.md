---
title: "Add or Edit a Family"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-kiosk/add-or-edit-a-family"
section: "help-topics"
slug: "help-topics/check-in-suite/check-in-kiosk/add-or-edit-a-family"
topic_type: "topicref"
topic_id: "concept-4846"
uuid: "0a323bb0-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:42:25.281Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Check-In Suite"
  - "Check-In Kiosk"
  - "Add or Edit a Family"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "The Check-In Suite uses the newest technology to add valuable functionality to Events. This standalone application includes three sections: Check-In Kiosk, Classroom Manager, and Admin Console."
  - "Check-In Kiosk"
  - "Add or Edit a Family"
  - "portal"
  - "MinistryPlatform Check-In_Suite"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Add or Edit a Family

## Initial Setup

A SPoC must complete one-time initial setup to ensure the Add Family process goes smoothly. In the navigation menu, click Administration > Configuration Settings. Update the following [settings](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-system-wide-setup/check-in-suite-settings) as needed:

-   COMMON, defaultParticipantType: This is the Participant Type given to any new individual added.
-   COMMON, State: This determines the state abbreviation defaults for any address entered in the system.

If you selected a Group, the Group Role assigned is the Group Role defined in that Groups' Group Type record.

Related concepts  

-   [Check-In Kiosk](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-kiosk)
-   [Kiosk Settings](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-kiosk/kiosk-settings)
-   [Check-In Options](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-kiosk/check-in-options)
-   [Family & Care Notes](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-kiosk/family--care-notes)
-   [Event Participants](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/search--check-in/event-participants)

Related tasks  

-   [Check in a Guest](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-kiosk/check-in-a-guest)

## Add a Family During Check-In

Quickly add new people and families to or edit people and families in MinistryPlatform using the Check-In Kiosk. This process automatically adds the information to MinistryPlatform and allows them to check into your event.

-   SPoC must complete a one-time initial setup.

1.  At a workstation in Attended Mode (or Unattended Mode using the Attendant Password), click Add Family.
2.  Add the basic family information. This populates the Household record of MinistryPlatform. Only active congregations display in the drop-down menus. The Household record's Audit Log displays the date you created the record in the Check-In Suite.
    
    ![Image displaying the Add Family screen on the Check-In Suite.](../../../../assets/0a3e49a0-c3e7-11ee-be8e-02421039f189.png)
    
3.  Click Add Member and enter information about one of the family members. This populates the Contact record of MinistryPlatform. The Contact record's Audit Log displays the date you created the record in Check-In Suite.
    1.  For the family members that should be able to check in (for example, the child for a Children's Ministry event), select an Event in the Add Event drop-down list. For an Event to display in the list, you must select it on the [Check-In Suite Homepage](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-suite-home).
    2.  For the family members that should be in a Group (for example, the child to be in a secure Children's Ministry Group), indicate the appropriate Group. This creates a Group Participant record.
    3.  For Attributes, select the Attribute from the drop-down list, add a note, and click Add. Repeat as needed.
        
        ![Image displaying the Add/Edit Member screen.](../../../../assets/0a4a3080-c3e7-11ee-be8e-02421039f189.png)
        
4.  Click Save.
5.  Once you've added all family members, click Save on the Add Family screen.

## Edit a Family During Check-In

Quickly edit a family using the Check-In Kiosk. This process automatically updates MinistryPlatform and allows the newly-updated information to be used in Check-In Suite immediately.

Note: Children's ages display in months in Check-In Suite until the child reaches two years old or 24 months.

1.  At a workstation in Attended Mode (or Unattended Mode using the Attendant Password), search for the family.
2.  Click Edit Family.
3.  Make the changes to the contact information, Congregation, or Source. The Household record's Audit Log shows these changes.
4.  To edit a specific family member, click the family member and edit as necessary. To add a new family member, click Add New Member.
    1.  For the family members that should be able to check-in (for example, the child for a Children's Ministry event), select an Event in the Add Event drop-down menu. For an Event to appear in the drop-down menu, you must select it on the [Check-In Suite Homepage](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-suite-home).
    2.  For the family members that should be in a Group (for example, the child to be in a secure Children's Ministry group), indicate the appropriate Group. This creates a Group Participant record.
    3.  For Attributes, edit an existing Attribute. Select the Add Attribute drop-down list and making any changes to the Attribute Notes. You are not required to save. To remove an Attribute, click the trash icon. To add a new Attribute, click the Add Attribute and complete the Attribute Type and Notes. You are not required to save. Repeat as necessary.
5.  Click Save.

## Add to Group

You can use Check-In Kiosk to add someone to a group through the Add Family or Edit Family tools in Attended Mode. You must add any new child to a group to ensure Security Name Tags print for them. When you add someone to a group, keep in mind the following:

-   First, select the event to return the list of groups available to that event.
-   You'll create a Group Participant record with the Default Group Role set on the [Group Type](https://help.acst.com/en/ministryplatform/help-topics/platform/groups/initial-setup-for-groups) record in the Platform.
-   If you added a Date of Birth before you add someone to a group, Check-In Suite prioritizes group options and sorts the best match to the top and compares the Date of Birth with the [Age in Months to Promote](https://help.acst.com/en/ministryplatform/help-topics/platform/routines/promotion-routine) on the Group record.
-   When you add a person to the group, the Group Participant Start Date is today's date, and they receive the Group Role indicated in the initial setup.
-   You can't remove someone from a group or edit their group participation through Check-In Suite. You can only complete this in MinistryPlatform or [Group Connect](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect). As an alternate option, you could indicate a need to update the group through a [Family Care Note](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-kiosk/family--care-notes).
