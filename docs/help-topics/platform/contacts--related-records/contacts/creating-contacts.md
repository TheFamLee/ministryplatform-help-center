---
title: "Creating Contacts"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/contacts/creating-contacts"
section: "help-topics"
slug: "help-topics/platform/contacts--related-records/contacts/creating-contacts"
topic_type: "topicref"
topic_id: "concept-9113"
uuid: "e0c38b30-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:07.756Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Contacts & Related Records"
  - "Contacts"
  - "Creating Contacts"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Contacts & Related Records"
  - "Contacts"
  - "Creating Contacts"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Creating Contacts

Important: We recommended you use the [Add/Edit Family Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/addedit-family-tool) or another appropriate tool to create Contact records instead of the New button at the top of the Contacts page. This ensures that the system properly creates other necessary records, like Household and Participant records.

To remove the New button from the Contacts page, a SPoC can go to System Setup > Pages, edit the Contacts page record, and set Suppress New Button to Yes.

There are several ways to create a Contact record:

-   Data Migration: Contacts move from your legacy system into MinistryPlatform during implementation.
-   [Add/Edit Family Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/addedit-family-tool): Create multiple Contacts, place them in a Household, and create Donor and Participant records at one time.
-   [Add/Edit Company Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/addedit-company-tool): Create a special type of Contact record for a Company or business.
-   [Check-In Suite](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite): Create contacts using the Attend Mode feature in Check-In Suite.
-   [Widgets](https://help.acst.com/en/ministryplatform/help-topics/widgets): When someone creates a User account using a widget and the system can't find a match for them in the Platform, it creates a new Contact record. In this case, the Audit Log displays "API User" as the person who created the record.
-   [Batch Manager Tool (BMT)](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt): Create new contacts and assign donations to them immediately.
-   [Assign Donor Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/assign-donor-tool): Create a new Contact record when a donation matches to an existing Contact.
-   [Assign Participant Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/assign-participant-tool): Create a new Contact record when an event registration doesn't match to an existing contact.
-   Custom Applications (API): MinistryPlatform comes equipped with an API. Build your own applications and use our API to create Contact records.

![Visual diagram showing the different ways that Household and Contact records can be created](../../../../../assets/77341030-eaf2-11ee-9c0e-02421039f189.png)

## Other Records Created with Contacts

When you use the listed tool or method to create a Contact, you always create the following records:

![Visual diagram showing which tools/methods create additional records: Add/Edit Family creates Contact, Household, and Participant; Check-In creates Contact, Household, and Participant; Widgets create Contact, Household, and User; BMT creates Contact, Household, and Donor; Assign Donor and Assign Participant create Contact, Household, and Donor or Participant](../../../../../assets/7741f2e0-eaf2-11ee-9c0e-02421039f189.png)

When you use the listed tool or method to create a Contact, you potentially create the following records:

![Visual diagram showing which tools/methods potentially create additional records: Add/Edit Family creates Address, Donor, and Spouse/kids/other contacts; Check-In creates Address, Event Participant, and Group Participant; Widgets create Address, Participant, and Donor; BMT creates Address and Spouse contact; Assign Donor and Assign Participant create Address and Spouse contact](../../../../../assets/774fd590-eaf2-11ee-9c0e-02421039f189.png)

Related concepts  

-   [Companies](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/contacts/companies)
-   [Contact Tracking](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/contacts/contact-tracking)
-   [Contact Relationships](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/contacts/contact-relationships)
-   [Contact Attributes](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/contacts/contact-attributes)

Related tasks  

-   [Managing Contacts](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/contacts/managing-contacts)

Related reference  

-   [Contact Record Fields](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/contacts/contact-record-fields)
