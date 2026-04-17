---
title: "Envelope Matching"
description: "Information on envelope matching when importing information into the Batch Manager Tool."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/importing-a-batch/import-batches/envelope-matching"
section: "help-topics"
slug: "help-topics/batch-manager-tool-bmt/importing-a-batch/import-batches/envelope-matching"
topic_type: "topicref"
topic_id: "concept-4268"
uuid: "22d68124-8529-4b48-9388-b1a11dd11de4"
last_modified: "2026-03-03T22:42:17.855Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Batch Manager Tool (BMT)"
  - "Importing a Batch"
  - "Import Batches"
  - "Envelope Matching"
keywords:
  - "Envelope Matching"
  - "Batch Manager Tool"
  - "BMT"
  - "envelope number"
  - "import"
  - "Default Campus"
  - "Default Contact"
  - "Canceled Envelope Numbers"
  - "portal"
  - "MinistryPlatform BMT"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Envelope Matching

> Information on envelope matching when importing information into the Batch Manager Tool.

Here is some important information to consider regarding envelope numbers in an import file you want to import into the BMT:

-   If the envelope number matches only one donor - MinistryPlatform assigns the donation to that donor, regardless of congregation or parish.
-   If the envelope number matches more than one donor - MinistryPlatform uses the selected Default Campus record to assign the donation to the matching donor that belongs to that congregation or parish.
    -   If the envelope number matches more than one donor and none of the donors match the default campus, MinistryPlatform assigns the donation to the Default Contact record.
    -   If the envelope number matches more than one donor and more than one of the donors match the default campus, MinistryPlatform assigns the donation to the Default Contact record.
-   If the envelope number does not match any donors - MinistryPlatform assigns the donation to the Default Contact record.

Note: MinistryPlatform considers canceled envelope numbers in this matching process. That means, if donors are in the same household, you must now clear the duplicate envelope number to properly match the household's donations.
