---
title: "Provider Approval"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/provider-approval"
section: "help-topics"
slug: "help-topics/connect-suite/need-connect/provider-approval"
topic_type: "topicref"
topic_id: "concept-7554"
uuid: "118785a0-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:38.051Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Connect Suite"
  - "Need Connect"
  - "Provider Approval"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Connect Suite"
  - "Need Connect"
  - "Provider Approval"
  - "portal"
  - "MinistryPlatform Connect_Suite"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Provider Approval

People who can provide assistance must be approved before they can claim needs in Need Connect.

Providers must be approved by Need Type. Providers can access the [Connect Board](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/connect-board) if they are an approved Need Type Provider of a Need Type whose associated Need Campaign record has Is_Default is set to Yes.

## Provider Fields

-   Contact_ID: The Contact associated with this provider.

Need Type Provider Fields

-   Need_Type_ID: Identifies which Need Type a provider said they can help with.
-   Other_Need: Provides additional information if "Other" was selected in the Connect Form.
-   Provider_ID: The provider who said they can help with this need.
-   Approved: Indicates whether this provider has been approved to help with this Need Type. Approved providers see needs of this Need Type on the Connect Board.

## New Need Type Provider Notification (Optional)

Once Need Connect creates a provider and Need Type Provider record, we recommend you notify your staff using an Item Notification to expedite the approval process. See [Need Connect Item Notifications](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/notifications-for-views-selections--records) for more information. Alternatively, if only one staff member does all the approving, you can create a process to assign a task to that specific person.

Related concepts  

-   [Need Management](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/need-management)

## Approve Need Type Providers

1.  Determine your criteria to approve providers.
2.  In MinistryPlatform, go to Needs Management > Need Type Providers.
3.  Open the Approve Providers view.
4.  Review the information about the provider(s).
5.  Click Edit (or select to mass Assign multiple records), and change Approved to Yes or No as appropriate.
6.  Click Submit to submit the records to the process that notifies providers they received an assignment.
7.  Click Save.

## Approve "Other" Type Providers

If a provider offers to help with a Need Type that was not predefined, staff should review it.

You can manually assign needs to providers that offer to help with a Need Type of "Other" (a write in, not selected from predefined Need Types) because this Need Type doesn't display on the Connect Board.

1.  In MinistryPlatform, go to Needs Management > Need Type Providers.
2.  Open the Other Types Not Approved view.
3.  Review the Other Notes to determine the following:
    1.  Is this help that is appropriate? You can remove it or follow up.
    2.  Is this actually an existing Need Type? You can change the Need Type.
    3.  Is there a trend? You can add a new Need Type to accommodate it.
4.  Click Edit.
5.  Set Approved to Yes.
6.  Click Save.

The need shows on the [Connect Board](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/connect-board) for the provider under "My Assignments" with the details and contact information.

See [Need Management](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/need-management).

Related tasks  

-   [Assign "Other" Type Needs](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/need-management#task-4996)

## Automated Provider Emails

Send a [Provider Invite](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/need-connect-quick-start/email-templates) to providers approved as a Need Type Provider. This email includes a link to the [Connect Board](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/connect-board) by the Need Connect Provider Invitation Process.

The [Provider Assignment email](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/need-connect-quick-start/email-templates) automatically sends to providers who claim a need, and you can manually send the email to providers that you assign to a need. This email includes a link to the Connect Board.
