---
title: "Call a Webhook"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/processes/process-steps/call-a-webhook"
section: "help-topics"
slug: "help-topics/platform/advanced-users/processes/process-steps/call-a-webhook"
topic_type: "topicref"
topic_id: "concept-2792"
uuid: "c3aa33f0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:17:10.699Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Advanced Users"
  - "Processes"
  - "Process Steps"
  - "Call a Webhook"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "While we designed MinistryPlatform with the casual user in mind, there's still plenty for the advanced user. It's what empowers you to do your church your way! If you have access to the Administration, System Setup, and System Lookup pages, you're an advanced user! The articles in this section tell you what you need to know to keep everything in good shape for all your users."
  - "Processes"
  - "Process Steps"
  - "Call a Webhook"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Call a Webhook

With the Call a Webhook Step, whenever that trigger event occurs, the webhook invokes to collect the data and send it to the URL you specify.

For example, an hour after someone pays for an event using the Invoice Details and Payment Widget, a process calls a webhook to determine whether the invoice has been paid. If it has not been paid within the hour it was created, the invoice and associated Event Participant record are marked as "Abandoned". If there was a limit on the Product Option Price, the abandoned invoice will not count toward that total.

## Webhook Statuses

-   Created
-   Initiated
-   Succeeded
-   Failed
