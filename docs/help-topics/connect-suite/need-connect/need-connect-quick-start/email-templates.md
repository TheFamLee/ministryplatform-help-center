---
title: "Email Templates"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/need-connect-quick-start/email-templates"
section: "help-topics"
slug: "help-topics/connect-suite/need-connect/need-connect-quick-start/email-templates"
topic_type: "topicref"
topic_id: "concept-2702"
uuid: "11e44ba0-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:38.360Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Connect Suite"
  - "Need Connect"
  - "Need Connect Quick Start"
  - "Email Templates"
keywords:
  - "Requester Confirmation Email Template"
  - "Provider Confirmation Email Template"
  - "Provider Assignment Email Template"
  - "Need Assigned Email Template"
  - "Provider Invite Email Template"
  - "Provider Follow-up Email Template"
  - "Provider Invitation Process"
  - "Provider Follow-up Notifications"
  - "New Need Type Provider Notification"
  - "administrator"
  - "portal"
  - "MinistryPlatform Connect_Suite"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Email Templates

People who request or offer help through Need Connect receive various emails during different steps in the process. These emails contain special links and [tokens](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/need-connect-quick-start/email-templates/tokens-for-emails) that trigger workflows and follow-up scenarios.

All of the initial email templates are provided at install. You can edit or add your own as needed! If you add templates, make sure to set which template to use in the [configuration settings](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/need-connect-quick-start/email-templates/configuration-settings).

Note: Do not secure the selected Author User, From Contact, or Reply To Contact for these email templates using [Record Restrictions](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/record-restrictions). This prevents Need Connect from sending emails and functioning properly. Make sure you assign an unsecured User and Contact record for these values.

## Emails Sent from Need Connect

Requester Confirmation Email Template

This email is sent to an unauthenticated user requesting help. After they indicated they have a need, they must click the verification link to confirm their information. This message requires a verification token for Need or Provider records in the Platform. Additionally, you shouldn't use [Contact Merge Fields](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/contact-from-user--data-fields) since no records exist for this user in the Platform at this point.

-   Required Token: Verification Token [Verification_Return_URL]
-   When it's triggered: After requesters complete the "I NEED Help" form
-   Configuration Setting: CLOUDAPPS, RequesterConfirmationEmailTemplateId

Provider Confirmation Email Template

This email is sent to an unauthenticated user offering to provide help. After they indicate they can help others in need, they must click the Verification link to confirm their information. This message requires a verification token for Need or Provider records in the Platform. Additionally, you shouldn't use [Contact Merge Fields](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/contact-from-user--data-fields) since no records exist for this user in the Platform at this point.

-   Required Token: Verification Token [Verification_Return_URL]
-   When it's triggered: After providers complete the "I CAN Help" form
-   Configuration Setting: CLOUDAPPS, ProviderConfirmationEmailTemplateId

Provider Assignment Email Template

This email is sent to a provider after they're assigned to a Need through the Connect Board. Assignments made from the Platform do not trigger this email. It contains the requester's name, phone number, and postal code. It includes a button to Decline the assignment, which unassigns the user from the need and displays it on the [Connect Board](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/connect-board) again. There's also a link to the [My Assignments](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/my-assignments) page so the provider can see all accepted assignments.

-   Required Token: Decline Token [Decline_Need_Url], Link to [My Assignments](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/my-assignments)
-   Available Merge Fields: [Contact Merge Fields](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/contact-from-user--data-fields), [Requester_Name], [Need_Type], [Requester_Email], [Requester_Mobile_Phone], [Need_Created_Date]
-   When it's triggered: After a provider accepts an assignment from the Connect Board.
-   Configuration Setting: CLOUDAPPS, ProviderAssignmentEmailTemplateId

Need Assigned Email Template

This email is sent to a requester who confirms their need was assigned to a provider through the Connect Board. Assignments made from the Platform do not trigger this email. It includes a link to Cancel the need, which marks the need as Complete.

-   Required Token: Cancel Token [Cancel_Need_Url]
-   Available Merge Fields: [Contact Merge Fields](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/contact-from-user--data-fields), [Requester_Name], [Need_Type], [Requester_Email], [Requester_Mobile_Phone], [Need_Created_Date]
-   When it's triggered: After a provider is assigned to the requester's specific need through the Connect Board.
-   Configuration Setting: CLOUDAPPS, NeedAssignedEmailTemplateId

## Emails Sent from MinistryPlatform

Provider Invite Email Template

This is the email a provider receives once you approve them to help with a need. This email contains a link to the [Connect Board](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/connect-board) and the [My Assignments](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/my-assignments) page.

-   Required Link: Link to the [Connect Board](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/connect-board) and [My Assignments](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/my-assignments) pages
-   Available Merge Fields: [Contact Fields](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/contact-from-user--data-fields), [Data Merge Fields](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/contact-from-user--data-fields) (Need Type Providers page)
-   Process: Need Connect Provider Invitation

Provider Follow-up Email Template

This is the email a provider receives once an assignment becomes incomplete. It contains two options for the provider: Complete, which thanks the provider through a confirmation landing page, or Decline, which unassigns the user and puts the need back on the [Connect Board](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/connect-board). Both of these options allow the provider to go back to the [Connect Board](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/connect-board) for further assignments.

-   Required Links: Link to the [Connect Board](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/connect-board) and [My Assignments](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/my-assignments) pages, as well as direct links to Complete or Decline an assignment.
-   Link Configuration: You must configure Complete and Decline links using the Need Connect [base URL](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect) followed by the Complete or Decline string. These links rely on the Platform token [Need_Guid], which you must list in the [Default Field List](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/pages/the-page-record) of the Needs Page.
    -   Complete: /NeedConnect/Assignments?complete=[Need_Guid]
    -   Decline: /NeedConnect/Assignments?decline=[Need_Guid]
-   Available Merge Fields: [Contact Fields](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/contact-from-user--data-fields), [Data Merge Fields](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/contact-from-user--data-fields) (Needs page)
-   Item Notification: Varies based on your setup. We recommend Daily, to Results Using Template for the Follow Up Today view. For steps, see [Set Up Provider Follow-Up Notifications](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/need-connect-quick-start/email-templates/set-up-provider-follow-up-notifications).

Provider Invitation Process

The Need Connect Provider Invitation Process is provided at install, and you can edit it if needed. For additional information, see [Default Processes](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/processes/default-processes) and [Provider Approval](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/provider-approval).

-   Active at install
-   When it's triggered: After a MinistryPlatform user (church staff) approves the provider to help

## Item Notifications

We strongly encourage one person set up the following item notifications.

Provider Follow-Up Notification

-   Contents of View: Follow Up Today.
-   Results using Template: Provider Follow Up Email ("Were you able to help?").
-   Schedule daily at a certain time.

New Need Type Provider Notification

-   Contents of View: Approve Providers.
-   User Group members: User Group with individuals who can approve providers.
-   Schedule daily at a certain time. Consider setting multiple notifications to address these throughout day. We recommend 10 a.m., 2 p.m., and 5 p.m. For steps, see [Notify Staff of New Need Type Providers](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/need-connect-quick-start/email-templates/notify-staff-of-new-need-type-providers).

Related concepts  

-   [Need Connect Quick Start](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/need-connect-quick-start)

Related tasks  

-   [Step-By-Step](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/need-connect-quick-start/step-by-step)
-   [Need Campaign Setup](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/need-connect-quick-start/need-campaign-setup)
-   [Need Type Setup](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/need-connect-quick-start/need-type-setup)
-   [Set Up Provider Follow-Up Notifications](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/need-connect-quick-start/email-templates/set-up-provider-follow-up-notifications)
-   [Notify Staff of New Need Type Providers](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/need-connect-quick-start/email-templates/notify-staff-of-new-need-type-providers)

Related reference  

-   [Tokens for Emails](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/need-connect-quick-start/email-templates/tokens-for-emails)
-   [Configuration Settings](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/need-connect-quick-start/email-templates/configuration-settings)

## Pages in this section

- [Tokens for Emails](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/need-connect-quick-start/email-templates/tokens-for-emails) — Emails sent automatically through Need Connect support these special tokens.
- [Configuration Settings](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/need-connect-quick-start/email-templates/configuration-settings)
- [Set Up Provider Follow-Up Notifications](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/need-connect-quick-start/email-templates/set-up-provider-follow-up-notifications)
- [Notify Staff of New Need Type Providers](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/need-connect-quick-start/email-templates/notify-staff-of-new-need-type-providers)
