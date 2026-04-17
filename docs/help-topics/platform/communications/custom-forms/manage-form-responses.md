---
title: "Manage Form Responses"
description: "Information on how to manage form responses in MinistryPlatform, including options to view responses as well as response notification and storage."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/communications/custom-forms/manage-form-responses"
section: "help-topics"
slug: "help-topics/platform/communications/custom-forms/manage-form-responses"
topic_type: "topicref"
topic_id: "concept-8381"
uuid: "ebaf6960-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:34.310Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Communications"
  - "Custom Forms"
  - "Manage Form Responses"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "There are lots of ways to communicate within and outside of MinistryPlatform. Check out this section to learn more about different types of communication and how to handle certain situations."
  - "Learn about communicating with custom forms in MinistryPlatform."
  - "Information on how to manage form responses in MinistryPlatform, including options to view responses as well as response notification and storage."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Manage Form Responses

> Information on how to manage form responses in MinistryPlatform, including options to view responses as well as response notification and storage.

When someone submits a custom form, you can find their response in several places:

-   Go to Custom Forms > All Form Responses, then search for the form title.
-   Go to Custom Forms > Forms, then open the form, and click the Responses tab.

A SPoC can set up a [process](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/processes) to notify a user when someone submits a custom form response.

Your [Global Filter](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/custom-forms/create-a-form) permissions may limit the forms or form responses that you can see. A form response's congregation is set automatically based on:

-   The congregation set on the related event.
-   The congregation associated with the program of the related opportunity.
-   The congregation associated with the program of the related pledge campaign.
-   The congregation assigned to the form.
-   The congregation assigned to the related Contact record (this does not apply to the default contact).

## View Responses

There are several ways to view individual responses to a custom form:

-   The [Selected Form Responses](https://help.acst.com/en/ministryplatform/help-topics/reports/alphabetical-list-of-reports#reference-3744__reports_title_selected-form-responses) report organizes each response into a document.
    
    Tip: If you run the report on a large selection of records and it times out, break your selection into smaller pieces and run it again.
    
-   To see a single submission, open any Form Response record and read the individual's submission. Form answers display on the Answers tab.
-   If you use the [Custom Form widget](https://help.acst.com/en/ministryplatform/help-topics/widgets/communication-widgets/custom-form-widget), users can drag-and-drop or browse to upload files through custom form answers. If someone completes the form through a non-widget application, it does not create a form answer. Files store as attachments on the Form Field Answer record in the Platform.

Related concepts  

-   [Custom Forms](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/custom-forms)

Related tasks  

-   [Create a Form](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/custom-forms/create-a-form)
-   [Update Responses Assigned to Default Contact](#task-8758)
-   [Follow Up on Placement Required Fields](#task-3880)
-   [Disable Further Form Responses](#task-31)

Related reference  

-   [Custom Forms FAQ](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/custom-forms/custom-forms-faq)

## Update Responses Assigned to Default Contact

Instructions to update Form Responses assigned to the Default Contact.

MinistryPlatform attempts to match a Form Response to an existing Contact record. If it can't find a match, the response assigns to the Default Contact.

1.  In the navigation menu, click Custom Forms > All Form Responses.
2.  Locate and open the appropriate Form Response record.
3.  Click Edit Record.
4.  In the Contact field, search for and select the appropriate Contact record.
    
    Note: If there isn't a record for the person, you can add them using the [Add/Edit Family Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/addedit-family-tool).
    
5.  Click Save.

Related concepts  

-   [Manage Form Responses](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/custom-forms/manage-form-responses)

Related tasks  

-   [Follow Up on Placement Required Fields](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/custom-forms/manage-form-responses#task-3880)
-   [Disable Further Form Responses](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/custom-forms/manage-form-responses#task-31)

## Follow Up on Placement Required Fields

Instructions to sort your participants into specific groups or events once they complete a form.

Note: If you use the form along with an event, we recommend you use Product Option Groups to add registrants directly to groups. See [Option Groups & Prices](https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options/option-groups--prices) for more information.

-   This task assumes you have a Form Field on your form with Placement Required set to Yes.

1.  In the navigation menu, click Custom Forms > All Form Answers.
2.  Create a [custom view](https://help.acst.com/en/ministryplatform/help-topics/support--services/services/platform-work/custom-views) on this page that filters for answers where the Form Field record has Placement Required set to Yes and the Form Answer has Placed set to No. If needed, you can also add filters for dates, events, and so on to narrow your results.
3.  After you receive responses, use the Placement Needed view to locate those who have not been placed. Then, you can add them to the appropriate group or event:
    1.  Make a selection.
    2.  In the selection menu at the bottom, select Current/Unsaved Selection.
    3.  From the Actions menu, select Assign, and set Place to Yes on the selected Form Answer records.
    4.  Use the [Transfer Selection Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/transfer-selection-tool) to copy your selection to the Participants page.
    5.  Open the Group or Event record, and click Add on the Participants page to locate your new selection.

Related concepts  

-   [Manage Form Responses](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/custom-forms/manage-form-responses)

Related tasks  

-   [Update Responses Assigned to Default Contact](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/custom-forms/manage-form-responses#task-8758)
-   [Disable Further Form Responses](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/custom-forms/manage-form-responses#task-31)

## Disable Further Form Responses

You can turn off access to a standalone form and stop further responses from coming in.

1.  In the navigation menu, click Custom Forms > Forms.
2.  Locate and open the appropriate Form record.
3.  Click Edit Record.
4.  Add an End Date.
5.  Click Save.

If someone tries to access the form after the end date, a message displays "This form has expired or is no longer available".

Related concepts  

-   [Manage Form Responses](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/custom-forms/manage-form-responses)

Related tasks  

-   [Update Responses Assigned to Default Contact](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/custom-forms/manage-form-responses#task-8758)
-   [Follow Up on Placement Required Fields](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/custom-forms/manage-form-responses#task-3880)
