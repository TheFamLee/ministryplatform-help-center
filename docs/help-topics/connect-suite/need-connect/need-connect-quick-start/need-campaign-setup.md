---
title: "Need Campaign Setup"
description: "Here's everything you need to know about setting up a Need Campaign to use in Need Connect."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/need-connect-quick-start/need-campaign-setup"
section: "help-topics"
slug: "help-topics/connect-suite/need-connect/need-connect-quick-start/need-campaign-setup"
topic_type: "topicref"
topic_id: "reference-3159"
uuid: "117c6210-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:37.856Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Connect Suite"
  - "Need Connect"
  - "Need Connect Quick Start"
  - "Need Campaign Setup"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Connect Suite"
  - "Need Connect"
  - "Use this Quick Start guide to get Need Connect up and running in as few steps as possible."
  - "Here's everything you need to know about setting up a Need Campaign to use in Need Connect."
  - "administrator"
  - "portal"
  - "MinistryPlatform Connect_Suite"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Need Campaign Setup

> Here's everything you need to know about setting up a Need Campaign to use in Need Connect.

You can display one Need Campaign in the Need Connect application at a time. To do so, the Need Campaign record must have Is Default set to Yes.

You should only have one default campaign at a time. If multiple Need Campaigns have Is Default set to Yes, Need Connect displays the one with the lowest ID number. So, anytime you add a new Need Campaign, we recommend you check any existing campaigns and change that option to No.

## Need Campaign Fields

Campaign Title

The friendly name that describes this campaign. This displays at the top of the screen in Need Connect.

Campaign Guid

A unique identifier assigned to this campaign. This is for internal reference purposes and cannot be edited.

Description

A brief explanation of this campaign's primary purpose. This displays below the campaign title in Need Connect.

Is Default

Determines whether the Need Types associated with this campaign are available in Need Connect.

Expected Days to Complete

The amount of time you expect needs to be completed for this campaign.

Allow Other Need Types

Determines whether an "Other" Need Type option displays in Need Connect. When set to Yes, a text box displays so both requesters and providers can describe their own need type. For example, if someone needs or can provide pet care, but that isn't an option that you defined, they can add it.

![](../../../../../assets/9194b3ef-4bc9-489b-b190-4e0870d0b996.png)

Note: If requesters submit an "Other" type need, you'll need to [assign it to a provider](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/need-management#task-4996). If providers submit an "Other" type of assistance, you'll need to [review and approve it](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/provider-approval#task-7822).

Related concepts  

-   [Need Connect Quick Start](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/need-connect-quick-start)

Related tasks  

-   [Step-By-Step](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/need-connect-quick-start/step-by-step)
-   [Need Type Setup](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/need-connect-quick-start/need-type-setup)
-   [Email Templates](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/need-connect-quick-start/email-templates)

## Create a Need Campaign

A sample Need Campaign is provided at install. You can edit or delete this one, or add your own.

1.  In the navigation menu, click Needs Management > Need Campaigns.
2.  Click New Campaign.
3.  Enter the Campaign Title and Description, which will display at the top of Need Connect.
4.  Set Is Default to Yes.
5.  Click Save.
6.  Review any existing campaigns, and set Is Default to No.
7.  Go to Need Connect and make sure the expected Campaign and [Need Types](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/need-connect-quick-start/need-type-setup) display.

Related tasks  

-   [Create Need Types](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/need-connect/need-connect-quick-start/need-type-setup#task-498)
