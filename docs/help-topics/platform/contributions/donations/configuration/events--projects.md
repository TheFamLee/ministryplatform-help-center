---
title: "Events & Projects"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donations/configuration/events--projects"
section: "help-topics"
slug: "help-topics/platform/contributions/donations/configuration/events--projects"
topic_type: "topichead"
topic_id: "concept-8823"
uuid: "edbf84b0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:37.684Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Contributions"
  - "Donations"
  - "Configuration"
  - "Events & Projects"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Learn more about deposits, batches, donations, donation distributions, and how they work together."
  - "Explore donations in MinistryPlatform, including fields you'll encounter and what they mean, how to configure donations for your church, managing donations, and more."
  - "Configuration"
  - "Events & Projects"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Events & Projects

Occasionally, you need to distribute a Donation to a specific Event in addition to identifying the Program to which the Donation was intended. For example, a Donation to the August Mexico Mission Trip may be distributed to the Short Term Missions Program and further categorized as belonging specifically to the August Mexico Mission trip Event/Project.

At any time, any Event can be added to a Donation Distribution as the Target Event for that Donation Distribution. A user with sufficient privileges can do this from the Donation Distributions page one Distribution at a time or to many selected Distributions via the Assign tool. Specific Events can become stewardship projects.

## Configure an Event to Become a Project

There may be thousands of Events in the system. For an event to display in the Batch Manager Tool, set On Batch Manager Tool to Yes on the Event record.

## Configure an Event Project to Export

In the events table, there is a field called project code. This field exports data to the accounting system when necessary. The project code is exported to Shelby v5 General Ledger when you use the one-click export report. If you leave it blank, the system may assign a default project code during export. To use this field:

1.  Create a project code in Shelby v5 General Ledger.
2.  Create or update an event in MinistryPlatform with the project code number.
3.  Select this event in the Batch Manager Tool when you assign distributions (only donation distributions with the value set includes the project code when exported), OR set this event as the default target event on the program (all donation distributions with program includes the project code when exported).
4.  Export deposits.
5.  Run reports in Shelby v5 Financials.
