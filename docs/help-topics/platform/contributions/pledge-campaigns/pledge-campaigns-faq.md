---
title: "Pledge Campaigns FAQ"
description: "This document provides answers to frequently asked questions about managing and understanding pledge campaigns within the system."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/pledge-campaigns/pledge-campaigns-faq"
section: "help-topics"
slug: "help-topics/platform/contributions/pledge-campaigns/pledge-campaigns-faq"
topic_type: "topicref"
topic_id: "reference-1715"
uuid: "f45e01c0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:45.448Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Contributions"
  - "Pledge Campaigns"
  - "Pledge Campaigns FAQ"
keywords:
  - "Pledge Management"
  - "Campaign FAQs"
  - "Deceased Donors"
  - "Mission Trip Funding"
  - "Pledge Campaign Tools"
  - "Donation Processing"
  - "Pledge Status"
  - "Campaign Reports"
  - "Frequently_Asked_Questions"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Pledge Campaigns FAQ

> This document provides answers to frequently asked questions about managing and understanding pledge campaigns within the system.

Q1: Can you have an active pledge for someone whose contact status is deceased?

Yes. When using the [Deceased Person tool](https://help.acst.com/en/ministryplatform/help-topics/tools/deceased-person-tool), select the Discontinue Pledges option.

Q2: Is there a way to put in a dollar range for the mission trip cost?

No, a pledge campaign (mission trip) requires one specific campaign goal amount. You can edit it at any time during the campaign, if needed. Individual pledges (mission trip participants) also require one specific total pledge amount. However, you can create each pledge so that each trip participant does not have the same total fundraising goal.

Q3: If we have someone who wants to contribute to the entire mission trip, not a particular person, how do we need to process that in the Platform?

While it depends what your internal decisions are about these type of gifts (what you want to see, and what details matter to you), here are two possibilities for processing:

-   Post the gift to the mission's program, and leave it at that. This would keep it out of pledges and tracking, but keep it in the right program for record keeping.
    
    OR
    
-   Create a pledge for (for example) 2016 Romania Team or anonymous trip participant. Then, any gifts to the trip not specified to a real trip participant are posted to the donor and matched to the team or anonymous pledge for the trip.

Q4: Could we ask people to pledge to a campaign in November, for example, but not to start donating until January?

The dates you use on the pledge campaign record are what displays online. The pledge's installment start and end dates can't be different than the campaign start and end dates.

Q5: How do I find a donor who has a $0 pledge balance?

It depends on if you have updated their pledge status accordingly. Pledge statuses are not updated by the system.

-   If the status is Complete, you can see it on the Pledges page, Completed view.
-   If the status is Not Complete, you can see it on the Pledges page, Fix Mark as Complete view.

Q6: How do I see pledges made which have no gifts associated with them?

On the Pledges page, the No Recorded Gifts view shows pledges without gifts.

Q7: Is there a way to "trim out" pledges from a selection?

There's a tool for that! Meet the [Trim Selection tool](https://help.acst.com/en/ministryplatform/help-topics/tools/trim-selection-tool).

Q8: How do I ensure pledges get assigned if donations are imported from a third party (like OnlineGiving.Org)?

Edit each program that contributes to the pledge campaign so that each program is linked to the pledge campaign. Many programs, one per campus, can be linked to your campaign. Then, the Platform ensures the pledges get credited when the donor gives to any program associated with the campaign.

Pledge credit is assigned when online donations are batched. Pledge credit can also be assigned when batches of checks are made into deposits. Pledge credit is also assigned nightly by a data quality routine.

If third party gifts need to be given credit to someone else's pledge, you can do that manually by opening the donation and editing the distribution.

Q9: Why do I see a "Program is Not Campaign Eligible" message on my pledge campaign report notes?

For a pledge campaign to be program eligible, it must be designated as the pledge campaign on the program record.

Q10: How do I see and communicate with donors who have pledged, but have not given?

Use the No Recorded Gifts view on the Pledges page. You can use this view and the [New Message Tool](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool) or a report (like [Selected Pledge Letter](https://help.acst.com/en/ministryplatform/help-topics/reports/alphabetical-list-of-reports#reference-3744__reports_title_selected-pledge-letter) or [Selected Pledge Mail Merge](https://help.acst.com/en/ministryplatform/help-topics/reports/alphabetical-list-of-reports#reference-3744__reports_title_selected-pledge-mail-merge)) to communicate to these donors. Alternatively, the pledge statement reports has an option to include these people.

Q11: When a pledge campaign is over, and someone has underpaid a pledge, should I mark them as completed or mark as discontinued?

That is up to how you want to manage your pledge campaigns. What you choose affects which "bucket" a pledge shows up on in views on the Pledge tab, which "bucket" they are grouped in on various pledge reports, and what donors see online. We just recommend you be consistent across campaigns.

Q12: We have an annual mission trip that happens each year, but the dates and participants change each year. Can I reuse the same pledge campaign? Or should I create a new pledge campaign?

We recommend creating a new pledge campaign for each trip each year (for example, Country Y Mission Trip 2015 and Country Y Mission Trip 2016). This way the dates, event, participants (pledges), and so on for the current trip and the past trip are clear and visible. This way, you can also run reports separately on each trip.

Q13: There is a record that seems correct on the Miscalculated Pledge view. However, they do not seem to be miscalculated.

Any pledge with zero installments planned will display in this view because zero times any amount is zero. To fix this, change the installments planned to 0.

Q14: Why are mission trip pledges still showing on the BMT?

The pledge should be marked Completed to remove it from the BMT.

Q15: I am running the Selected Pledge Donation List report. What information populates in the notes column?

The following information populates the notes column:

-   Not tax deductible
-   The event title
-   If it is "future donation" or "not fully processed" donation
-   If it is on a pledge

Q16: I am running the Campaign Pledge List report. How can I limit the pledge list to only current campaigns?

Change the SSRS, CurrentCampaignFilters configuration setting to Yes.

Q17: A donor added a new pledge rather than completing their old pledge. How should I handle this?

The answer is somewhat how you want to handle this and how you want it to display for the donor. Many of our churches will add a note to the new pledge that references the old pledge and then discontinue the old pledge record.

Q18: Is there a way to include multiple pledge campaigns on contribution statements?

Yes. If you do not want to do separate pledge campaign statements, you can work with Professional Services to develop a multi-campaign statement.

Related concepts  

-   [Pledge Campaigns](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/pledge-campaigns)
-   [Campaign Setup](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/pledge-campaigns/campaign-setup)
-   [Pledge Management](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/pledge-campaigns/pledge-management)
-   [Donation Entry](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/pledge-campaigns/donation-entry)
-   [Pledge Campaign Reporting](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/pledge-campaigns/pledge-campaign-reporting)
-   [Orphan or Child Sponsorship](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/pledge-campaigns/orphan-or-child-sponsorship)
-   [Pledge Campaign Matching](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/pledge-campaigns/pledge-campaign-matching)

Related tasks  

-   [Communicating with Pledge Donors](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/pledge-campaigns/communicating-with-pledge-donors)
-   [Credit a Gift to Multiple Pledges](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/pledge-campaigns/credit-a-gift-to-multiple-pledges)
-   [Recreating Annual Pledges](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/pledge-campaigns/recreating-annual-pledges)
-   [Support Missionaries](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/pledge-campaigns/support-missionaries)

Related reference  

-   [Pledge Campaign Fields](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/pledge-campaigns/pledge-campaign-fields)
-   [Pledge Fields](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/pledge-campaigns/pledge-fields)
