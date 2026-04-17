---
title: "August 2025"
description: "Send congregants and leaders to the right place—Group Life or Volunteer Connect!"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/widgets/widgets-release-notes/august-2025"
section: "help-topics"
slug: "help-topics/widgets/widgets-release-notes/august-2025"
topic_type: "topichead"
topic_id: "concept-dlj8r82b"
uuid: "736e4c2f-d810-40be-9c25-2ccc82be418a"
last_modified: "2026-03-03T22:42:37.412Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Widgets"
  - "Widgets Release Notes"
  - "August 2025"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Explore customizable, mobile-friendly widgets that enhance interaction on your church website."
  - "Widgets Release Notes"
  - "Send congregants and leaders to the right place—Group Life or Volunteer Connect!"
  - "Release_Notes 2025"
  - "portal"
  - "MinistryPlatform Widgets"
source: MinistryPlatform Help Center (ACS Technologies)
---

# August 2025

> Send congregants and leaders to the right place—Group Life or Volunteer Connect!

## ![star icon indicating a featured enhancement](../../../../assets/250d1571-b4fe-4a2e-9f16-c34d97121193.png) Volunteer Connect Button in My Groups

-   In the [My Groups widget](https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/my-groups), congregants and leaders will see a Volunteer Connect button for any groups that are marked as volunteer teams. All other groups show the GroupLife button, if your widget is [configured to do so](https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/my-groups/configuring-my-groups#concept-4613).
    
    ![Example of the My Groups widget showing a group marked as a volunteer team with the Volunteer Connect button instead of the GroupLife button](../../../../assets/e44e81d4-5d9f-453d-bdb3-a8f6641d9e43.png)
    
-   For more information about setting up Volunteer Connect, see [Get Started with Volunteer Connect](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/volunteer-connect/get-started-with-volunteer-connect).
    
    Note: Groups will show the Volunteer Connect button if they have a Group Type with Volunteer Group set to Yes. If you don't plan to use Volunteer Connect, make sure all your Group Types have this option set to No. That way, the My Groups widget will show the correct button and go to GroupLife instead.
    
    Also note that, in the next Life Apps release, volunteer teams will no longer display in Group Life. So now's the time to make sure your groups are set up correctly!
    

## Custom Forms

-   When you collect images through [custom forms](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/custom-forms), the images are now resized to a maximum of 2,000px instead of 800px to retain their quality. This way, images can be used for large displays and print materials when needed.

## Event Detail & Registration

-   We updated event registration to better respect maximum quantities on required option prices. Now, if a required option group exists and all options within it have reached their maximum, registration will not be available. This is just like what happens when an event's expected participant limit is met.

## Group Details

-   We improved the experience when inquiring or signing up for a group. Now, after someone submits their request, the form is replaced with a success message, and they have the option to send another inquiry or sign up another person if needed.
    
    ![](../../../../assets/b15443a3-e104-4876-be4f-6a9cc97ab500.png)
    
    ![](../../../../assets/4ce74e45-088e-4deb-be4e-a425c072bc0a.png)
    

## Invoice Details & Payment

-   The Make Changes and Back to Event Details buttons now direct the user back to the Event Detail page using the configured query parameter `?eventID=`. If you don't configure a value, the default parameter `?id=` is used instead.

## Make a Pledge Widget

-   We improved the experience when a pledge is created. Now, when someone enters their information and clicks Create Pledge, the form is replaced with a success message, and they have the option to create another pledge if needed.
    
    ![Example of the Make a Pledge widget showing a success message and a button to Create Another Pledge](../../../../assets/e85370d5-9cdc-43a9-a2e7-43864dd6df7b.png)
    
-   We also added a [display_name] token that you can use in the mpp-pledge-campaign.pledgeFormSuccessMessage application label. That way, you can merge in the First and Last names from the response form to personalize the success message.
    
    -   When an authenticated user selects someone from the drop-down list, the display name merges in as last name, first name and suffix (like Smith, John Jr.).
    -   When the user fills out a blank form, the display name merges in as first name and last name (like Jane Smith).
    
    ![Example of the application label showing the [display_name token used in the success message](../../../../assets/8f6f2279-29ff-4cb9-a8fe-0c61a1bbb0b4.png)
    

## My Household Widget

-   Deceased contacts no longer display in the [My Household widget](https://help.acst.com/en/ministryplatform/help-topics/widgets/user-widgets/my-household).

## Opportunity Finder

-   Ministries with a past End Date no longer display in the [Opportunity Finder](https://help.acst.com/en/ministryplatform/help-topics/widgets/opportunity-widgets/opportunity-finder). If a ministry has a future End Date or no End Date, it will display in the widget as long as it has Available Online set to Yes.

## Prayer & Feedback

-   The verification link in confirmation emails is now single-use to prevent duplicate entries in the Platform. If someone clicks the link after they've verified, they'll see the message, "This request has already been verified".

Note:

Reminder about Support Hours: Support is available Monday-Friday, 9:00 a.m. – 5:00 p.m. EST/EDT. If you submit a case outside of these hours, including on a holiday, the case will be reviewed at the start of the next business day. If your concern cannot wait, you can call 843-413-8400 and leave a voicemail. We are notified and will work to assist you. Hourly rates may apply for off-hours assistance. For all the details, see [Support Hours & Holidays](https://help.acst.com/en/ministryplatform/help-topics/support--services/support/support-hours--holidays).

Note:

Upcoming Change to Life Apps: In the next Life Apps release, we plan to change the names of the Care Life and Group Life applications to Care Connect and Group Connect. Volunteer Connect and Need Connect already follow this pattern. These will be collectively known as Connect Suite. We'll announce when that change occurs through Life Apps release notes but wanted to give you a heads up here as well!
