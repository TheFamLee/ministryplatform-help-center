---
title: "Search Results Appearance"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/search--check-in/search-results-appearance"
section: "help-topics"
slug: "help-topics/check-in-suite/search--check-in/search-results-appearance"
topic_type: "topicref"
topic_id: "reference-5335"
uuid: "0a74ea00-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:42:25.700Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Check-In Suite"
  - "Search & Check In"
  - "Search Results Appearance"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "The Check-In Suite uses the newest technology to add valuable functionality to Events. This standalone application includes three sections: Check-In Kiosk, Classroom Manager, and Admin Console."
  - "Search & Check In"
  - "Search Results Appearance"
  - "portal"
  - "MinistryPlatform Check-In_Suite"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Search Results Appearance

[Expected participants](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/search--check-in/event-participants) and guests display in search results based on the Search Results option selected on the [Event record](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-system-wide-setup/configure-events#reference-4665). If the option includes all household members, they display in order by Household Position, then age (based on Date of Birth), then Display Name alphabetically.

Note: Search Results and Events, Groups, and Rooms:

When using Check-In Kiosk, a participant displays differently in search results based on how the Event, Group, and Room records are set up in the Platform. See [Event Participants](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/search--check-in/event-participants) for details.

Results can display in several ways.

## Allow Guests (Show Everyone)

In both attended and unattended mode, this option displays all members of a household and allows you to check them all in for an event regardless of whether they are expected or a guest.

![Image displaying search results in the Allow Guests (Show Everyone) view. All three guests are shown.](../../../../assets/0a87fcd0-c3e7-11ee-be8e-02421039f189.png)

## Allow Expected Only (Show Everyone)

In both attended and unattended mode, this option displays all members of a household but allows only those expected to check in for the event.

![Image displaying the Allow Expected Only (Show Everyone) view. Only the one expected guest is shown, with other guests still shown but grayed out.](../../../../assets/0a95b870-c3e7-11ee-be8e-02421039f189.png)

## Allow Expected Only (Show Expected)

In unattended mode, this option displays only those expected and allows them to check in for the event. In attended mode, this option looks and functions like the Allow Expected Only (Show Everyone) option.

![Image displaying the Allow Expected Only (Show Expected) view. Only the one expected guest is shown. No other guests are shown.](../../../../assets/0aa91960-c3e7-11ee-be8e-02421039f189.png)

Related concepts  

-   [Event Participants](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/search--check-in/event-participants)
-   [Pre-Check Check-In](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/search--check-in/pre-check-check-in)

Related tasks  

-   [Search & Check In](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/search--check-in)

Related reference  

-   [Troubleshooting Pre-Check Check-In](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/search--check-in/troubleshooting-pre-check-check-in)

## Unattended Mode

Search results are listed by family. If multiple families meet the search criteria, a Next Family button displays. Use the Next and Previous buttons to navigate between families.

Participants qualified to check in (in other words, they have an Event Participant or Group Participant record related to the event) can check in. Other participants in the search results who are not registered or expected may appear grayed out in their household based on the Search Results field of the Event record. If grayed out, the "See Attendant To Check In" message displays. Also, unexpected participants may be hidden altogether, depending on the Search Results field.

To limit results, search by phone number or ID. The Check-In Kiosk returns results much faster with these search options because it limits possible matches.

![Image displaying Unattended Mode with search results for the Tallon family. The family member has a checkbox next to each event.](../../../../assets/5c64269f-0c27-44b0-ad34-d8a5a5d34c02.png)

To check in, select the rows for each family member/event that you want to check in, then click either Print to print name tags or Check In if you selected "Do Not Print" during configuration.

A person can check into multiple events for different groups at the same time. For example, someone may attend the 8:00 AM Worship Service and a 9:45 AM Leader's Meeting. They can select both groups from the same check-in screen and print one tag listing both roles.

If a person registers for an event associated through Rooms & Groups, the information may condense into one row if the Event Participant has a matching Group Participant record. In this case, the search result displays Group Name - Group Role - Room (Registered).

Note: We do not recommend you explicitly add Group Participant values to Event Participant records, but you can automatically populate these (for example, during registration).

If a checked-in individual's Contact Status is Inactive, checking them in does not change their Contact Status to Active. Their Contact Status remains unchanged. Use a Fix View to review and update Contact Status.

Participants can not check in to events when the Late Check-In period comes to an end. This does not take the End Date or End Time into consideration.

## Temporary Attended Mode

To temporarily switch to attended mode for one search, enter an asterisk (\*) in the Search bar to bring up the Password Prompt. Then, enter the [attendant password](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-suite-home) and click Submit. After you make the search and any edits, the station reverts back to unattended mode functionality.

This is helpful for "floating" volunteers to add or edit a Participant without staying at one attended station. This also allows Users to get to the [Home](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-suite-home) and [Kiosk Settings](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-kiosk/kiosk-settings) in case they need to change something.

![Image displaying the Temporary Attended Mode, where the attendant has entered their password.](../../../../assets/0ad09e90-c3e7-11ee-be8e-02421039f189.png)

## Attended Mode

Search in this mode to return all members of a household regardless of whether you expect them or they are a guest. Once you've searched, search results list by family. If multiple families meet the search criteria, a Next Family button displays. Use the Next and Previous buttons to navigate between families. To limit results, search by phone number or ID. Check-In returns results much faster with these search options because this limits possible matches.

To use Attended Mode, the individual must have the [Check In Attended Mode or Check In Administrator Security role](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-system-wide-setup). If the individual does not have one of these Security Roles, the station won't enter Attended Mode even if you disable Force Unattended Mode.

If you don't see the family or individual you're looking for, use the [Add Family](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-kiosk/add-or-edit-a-family) or [Edit Family](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-kiosk/add-or-edit-a-family) buttons available at the bottom of the screen.

To check in, select the rows for each family member/event that you want to check in, then click either Print to print name tags or Check In if you selected "Do Not Print" during configuration.

You can check a person into multiple events for different groups at the same time. For example, someone may attend the 8:00 AM Worship Service and a 9:45 AM Leader's Meeting. You can select both groups from the same check-in screen and print one tag listing both roles.

Attended Mode permits check-in for the duration of the event and does not consider the Late Check-In Period. You can't check in participants to events once the End Date or End Time passes.

If the individual you check in has a Contact Status of Inactive, checking in changes their Contact Status to Active. However, if you check them in as a guest, their Contact Status remains unchanged.

To re-print labels, search for the Event Participant and check them in again. A new set of labels prints. You should discard the original labels.

Important: Attended Mode is an "open door" to your database. Never leave an attended station un-monitored. Stations should always be manned by trained staff or volunteers.
