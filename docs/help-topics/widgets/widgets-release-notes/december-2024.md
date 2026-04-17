---
title: "December 2024"
description: "Check out how we're closing the gap so you can move from the Portal to widgets, if you haven't already."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/widgets/widgets-release-notes/december-2024"
section: "help-topics"
slug: "help-topics/widgets/widgets-release-notes/december-2024"
topic_type: "topichead"
topic_id: "concept-k2z8beuv"
uuid: "de66b547-0c95-45d7-8301-a30f0ad30b4a"
last_modified: "2026-03-03T22:42:38.047Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Widgets"
  - "Widgets Release Notes"
  - "December 2024"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Explore customizable, mobile-friendly widgets that enhance interaction on your church website."
  - "Widgets Release Notes"
  - "Check out how we're closing the gap so you can move from the Portal to widgets, if you haven't already."
  - "Release_Notes 2024"
  - "portal"
  - "MinistryPlatform Widgets"
source: MinistryPlatform Help Center (ACS Technologies)
---

# December 2024

> Check out how we're closing the gap so you can move from the Portal to widgets, if you haven't already.

## ![star icon indicating a featured enhancement](../../../../assets/250d1571-b4fe-4a2e-9f16-c34d97121193.png) My Mission Trips

-   The [My Mission Trips](https://help.acst.com/en/ministryplatform/help-topics/widgets/mission-trip-widgets/my-mission-trips) widget received a fresh coat of paint! Mission trip participants can now see even more details about their trips, including a list of donors who contributed. This makes it easier than ever for participants to track their fundraising progress and send thank you notes to their donors.
    
    ![Gif showing the My Mission Trips widget; when you expand a trip, you can see the support progress details and donors](../../../../assets/508abf85-6e4a-4a11-8af3-255dcd8a212d.gif)
    
-   To show the My Donors section, add the attribute `showdonors="1"` to the widget's code. So it would look like this: `<mpp-my-mission-trips missiontripcampaigntypeid="2" showdonors="1"></mpp-my-mission-trips>`. Check out [My Mission Trips](https://help.acst.com/en/ministryplatform/help-topics/widgets/mission-trip-widgets/my-mission-trips) for all the details.
-   We also fixed an issue where the mission trip widgets were displaying trip dates as "01/01/1901" if an event was not specified on the Pledge Campaign record. Now, trip dates are hidden if no event is specified.

## Custom Forms

-   \*From the [Idea Board](https://help.acst.com/en/ministryplatform/help-topics/support--services/customer-portal/idea-boards)\*: Show a custom thank you message for each [custom form](https://help.acst.com/en/ministryplatform/help-topics/widgets/communication-widgets/custom-form-widget)! When someone submits a form, the success message displays the text you've defined in the Complete Message field on that Form's record. If no text is defined on the record, the text of the mpp-custom-form.completeMessage application label is used instead.
-   Fixed an issue where the address fields on Form Response records created through event registration were not being populated correctly.

## Event Details & Registration

-   We improved the way [event registration](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/event-details--registration) works when selecting a family member from the Register As drop-down list. Now, the name fields are not editable so that registrants are less likely to incorrectly change their contact information. This includes the First Name, Last Name, Parent First Name, Parent Last Name, Attendee First Name, and Attendee Last Name. These fields are only editable when the registrant fills out a blank form.
    
    ![Example of an Event Registration where an individual is selected from the Register As drop-down list, and the First Name and Last Name are not editable](../../../../assets/2e50543d-95e5-4a39-9128-8feabdae8534.png)
    
-   As soon as someone registers, they are immediately added as the Event Participant on associated Form Response records. This was previously done by a nightly routine, but now you don't have to wait!
-   Fixed an issue where contact information from event registration was not being saved correctly in the Notes field on Event Participant records. Now, even when registrants are logged in or make changes to their registration, the notes reflect exactly what was entered on the registration form.
-   Fixed an issue that prevented employees from registering for event with the Staff Only visibility level.
-   Fixed an issue where the event location map was not displaying correctly on mobile devices if you included a link in the Event Description or Event Meeting Instructions field. Now, those fields support hyperlinks, so feel free to include any links people may need in the Event Details widget!

## Event Finder

-   \*From the [Idea Board](https://help.acst.com/en/ministryplatform/help-topics/support--services/customer-portal/idea-boards)\*: You can now filter the finder by Event Type! Use the `eventtypeid` parameter to pre-filter your Event Finder through the [widget configurator](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/event-finder/configuring-event-finder#concept-7194) or as a [URL filter](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/event-finder/filtering-event-finder). Note that Event Type will not display as a drop-down filter in the widget.
-   Fixed an issue where the Global Congregation (identified in the COMMON, GlobalCongregationID configuration setting) needed to be available online for its events to display in the Event Finder. Now, you can leave the Available Online field set to No on the Global Congregation, and its events display in the finder regardless of the selected congregation filters.

## Group Finder

-   \*From the [Idea Board](https://help.acst.com/en/ministryplatform/help-topics/support--services/customer-portal/idea-boards)\*: You can now filter the finder by Group Type! Use the `grouptypeid` parameter to pre-filter your Group Finder through the [widget configurator](https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/group-finder/configuring-group-finder#concept-6354) or as a [URL filter](https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/group-finder/filtering-group-finder). Note that Group Type will not display as a drop-down filter in the widget.

## Make a Pledge Widget

-   Show a custom thank you message for each pledge campaign! When someone creates a pledge, the success message displays the text you've defined in the Online Thank You Message field on that Pledge Campaign's record. If no text is defined on the record, the text of the mpp-pledge-campaign.pledgeFormSuccessMessage application label is used instead.
-   \*From the [Idea Board](https://help.acst.com/en/ministryplatform/help-topics/support--services/customer-portal/idea-boards)\*: We updated the way the [Make a Pledge Widget](https://help.acst.com/en/ministryplatform/help-topics/widgets/giving-widgets/make-a-pledge-widget) determines the default start and end dates:
    -   If a pledge campaign's start date is in the future, that is used as the default start date.
    -   If a pledge campaign's start date is in the past, the current date is the default start date.
    -   If a pledge campaign's end date is not set, the default end date is not set (null).
    -   If a pledge campaign's end date is in the future, that is used as the default end date.
    -   If a pledge campaign's end date is in the past and the campaign is still accepting pledges, the default end date is not set.

## Mission Trip Application Widget

-   \*From the [Idea Board](https://help.acst.com/en/ministryplatform/help-topics/support--services/customer-portal/idea-boards)\*: You can define which mission trip displays in the [Mission Trip Details](https://help.acst.com/en/ministryplatform/help-topics/widgets/mission-trip-widgets/mission-trip-details) widget! It now accepts a URL parameter, so you can add the widget to your website once, and display any mission trip on it as needed. Maybe in the future, there could be a *Mission Trip Finder*... hint hint!

## My Household Widget

-   Fixed an issue where the Display Name on a Contact record was incorrectly updated when updating the First Name, Nickname, or Suffix fields in the [My Household](https://help.acst.com/en/ministryplatform/help-topics/widgets/user-widgets/my-household) widget. Now, the Display Name updates consistently and is formatted as "Last Name, Nickname Suffix". If Nickname is cleared in the widget, the First Name is automatically copied into the Nickname field once changes are saved.

## Opportunity Finder & Details

-   We improved the experience when a response is submitted. Now, when someone clicks Submit Response, the response form is replaced with a success message, and they have the option to submit another response if needed. We also added a {display_name} token that you can use in the mpp-opportunity-details.thankYouMessage application label. That way, you can merge in the name from the response form to personalize the success message. (We have future plans to add this behavior to Make a Pledge and Group Details!)
    
    ![Gif showing the custom success message after submitting a form](../../../../assets/cbf27b50-3c2e-40b7-8408-954d458eb760.gif)
    
-   Fixed an issue where the Ongoing label in the [Opportunity Finder](https://help.acst.com/en/ministryplatform/help-topics/widgets/opportunity-widgets/opportunity-finder) and [Opportunity Details](https://help.acst.com/en/ministryplatform/help-topics/widgets/opportunity-widgets/opportunity-details) widgets was not being sourced from the application label. Now, you can customize this wording using the mpp-opportunity-details.ongoingLabel application label.

## Campuses/Congregations

-   The Campus filter now shows up to 1,000 congregations/parishes in the Event Finder, Opportunity Finder, and Online Directory widgets! Remember, the congregation/parish must have Available Online set to Yes in order to display.

## HTML Text Formatting

-   You can now add basic text formatting in Description fields that display in widgets! This includes bold, italics, underline, unordered lists, ordered lists, and hyperlinks.
    
    Note: We've implemented safeguards to ensure your content is secure, so we prevent unsupported HTML tags from displaying. While other formatting options may work, we do not guarantee or recommend using them.
    
-   While these are only available in widgets right now, this is just the first step! Be on the lookout for future enhancements to make it easier to add formatting to certain fields in the Platform.
