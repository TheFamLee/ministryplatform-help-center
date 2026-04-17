---
title: "Tokens for Emails"
description: "Emails sent automatically through Need Connect support these special tokens."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/need-connect-quick-start/email-templates/tokens-for-emails"
section: "help-topics"
slug: "help-topics/connect-suite/need-connect/need-connect-quick-start/email-templates/tokens-for-emails"
topic_type: "topicref"
topic_id: "reference-3133"
uuid: "120f0520-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:38.399Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Connect Suite"
  - "Need Connect"
  - "Need Connect Quick Start"
  - "Email Templates"
  - "Tokens for Emails"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Connect Suite"
  - "Need Connect"
  - "Use this Quick Start guide to get Need Connect up and running in as few steps as possible."
  - "Email Templates"
  - "Emails sent automatically through Need Connect support these special tokens."
  - "administrator"
  - "portal"
  - "MinistryPlatform Connect_Suite"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Tokens for Emails

> Emails sent automatically through Need Connect support these special tokens.

Verification Token [Verification_Return_URL]

The verification link or token holds the submitted data as "pending" until the person clicks the link. Once clicked, the verification message displays, and the following actions are completed in the Platform: Creates Provider, Need Type Provider and/or Need records. Expires after 72 hours if left unclicked.

Decline Token [Decline_Need_Url]

Unassigns the provider from the need. Once clicked, the unassigned message displays.

Complete Token [Complete_Need_Url]

Marks the need as Complete. Once clicked, the complete message displays.

Cancel Token [Cancel_Need_Url]

Immediately marks the need as Complete, clears the Provider field, and adds a Note: "Cancelled by Requester". The canceled message displays.

Base URL Token [Need_Connect_Base_Url]

Resolves the base Need Connect URL for your system; for example, https://example.ministryplatform.cloud/needconnect/. Can be used as [Need_Connect_Base_Url]Board or [Need_Connect_Base_Url]Assignments to redirect to those specific areas of the application.

Related concepts  

-   [Email Templates](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/need-connect-quick-start/email-templates)

Related tasks  

-   [Set Up Provider Follow-Up Notifications](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/need-connect-quick-start/email-templates/set-up-provider-follow-up-notifications)
-   [Notify Staff of New Need Type Providers](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/need-connect-quick-start/email-templates/notify-staff-of-new-need-type-providers)

Related reference  

-   [Configuration Settings](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/need-connect-quick-start/email-templates/configuration-settings)
