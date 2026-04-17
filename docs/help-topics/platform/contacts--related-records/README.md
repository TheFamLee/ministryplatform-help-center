---
title: "Contacts & Related Records"
description: "Core documentation for managing people data in MinistryPlatform, covering Contact records, Households, Participants, Background Checks, Compliance, and Journeys & Milestones."
section: "help-topics"
path: "docs/help-topics/platform/contacts--related-records"
type: "section-index"
page_count: 41
source: MinistryPlatform Help Center (ACS Technologies)
---

# Contacts & Related Records

This section covers the people data layer of MinistryPlatform. A Contact record is the central profile for every person and company in the system; all other record types — Households, Participants, Donors, Users — link back to it. The section also documents how to screen and track volunteers through Background Checks and Compliance, and how to record spiritual milestones through Journeys & Milestones.

## Key concepts

- **Contact** — the primary record for every person or company; anchor for all other record types.
- **Household / Family** — a shared-residence grouping of Contacts, used for addressing, giving statements, and congregation assignment.
- **Participant / Member** — an extension of the Contact record that holds church-involvement data (attendance, engagement, member status).
- **Background Check** — a record tracking screening status for staff and volunteers; summary fields surface on the Participant record.
- **Compliance** — read-only pages that aggregate a volunteer's Requirements, Certifications, Qualifications, and Background Check status in one view.
- **Journey / Milestone** — a spiritual-formation tracking system; Milestones are key dates or accomplishments, Journeys group them into sequences.
- **People Records** — a hub topic explaining how Contact, Household, and Participant records relate and how to handle real-life life events (marriage, death, leaving the church).

## Pages

### Contact records

- [Contacts](contacts.md) — Overview of the Contact record and its role as the hub for all person data.
- [Contact Record Fields](contacts/contact-record-fields.md) — Reference for every field on the Contact record, organized by section.
- [Creating Contacts](contacts/creating-contacts.md) — Methods for creating Contact records (Add/Edit Family Tool, Check-In, Widgets, BMT, API, and more).
- [Managing Contacts](contacts/managing-contacts.md) — Handling life events such as birth, marriage, death, duplicate merging, and leaving the church.
- [Companies](contacts/companies.md) — Special Contact records that represent organizations rather than individuals.
- [Contact Tracking](contacts/contact-tracking.md) — Key status fields (Contact Status, First/Last Activity) that show how a person engages with the church.
- [Contact Relationships](contacts/contact-relationships.md) — Recording named relationships between Contact records.
- [Contact Attributes](contacts/contact-attributes.md) — Flexible attribute groups for storing additional facts about people.
- [Contacts FAQ](contacts/contacts-faq.md) — Frequently asked questions about Contact records.
- [People Records](people-records.md) — Overview of how Contact, Household, and Participant records interrelate and guidance for managing real-world changes.

### Households and families

- [Households or Families](households-or-families.md) — Overview of Household records, fields, and their role in addresses, giving, and congregation assignment.
- [Related Records](households-or-families/related-records.md) — Overview of the other records in MinistryPlatform that relate to the Household record.
- [Addresses](households-or-families/addresses.md) — How primary and alternate mailing addresses work on Household records.
- [Congregations or Parishes](households-or-families/congregations-or-parishes.md) — How Congregation/Parish assignment on the Household record is used and maintained.
- [Combine Households](households-or-families/combine-households.md) — Using the Combine Households Tool to merge duplicate Household records.
- [Split Households](households-or-families/split-households.md) — Using the Split Household Tool to separate members into distinct Household records.
- [Data Quality Views for Households](households-or-families/data-quality-views-for-households.md) — Built-in views on the Households page for identifying and fixing data problems.
- [Households FAQ](households-or-families/households-faq.md) — Frequently asked questions about Household records.

### Participants and members

- [Participants or Members](participants-or-members.md) — Overview of the Participant record and its fields, including engagement tracking and background check status summary.
- [Participant Record Tabs](participants-or-members/participant-record-tabs.md) — List of related-record tabs on the Participant record and optional tabs that can be added.
- [Participant Tracking](participants-or-members/participant-tracking.md) — How Participant Type, Member Status, and Participant Engagement work together to categorize involvement.
- [Remove a Participant from a Contact Record](participants-or-members/remove-a-participant-from-a-contact-record.md) — Steps for unlinking a Participant record from a Contact.
- [Delete a Company's Participant Record](participants-or-members/delete-a-companys-participant-record.md) — Steps for removing a Participant record associated with a Company contact.
- [Participants FAQ](participants-or-members/participants-faq.md) — Frequently asked questions about Participant records.

### Background checks

- [Background Checks](background-checks.md) — Overview of Background Check records, types, and how status surfaces on the Participant record.
- [Background Check Integrations](background-checks/background-check-integrations.md) — Considerations for integrating third-party background check vendors with MinistryPlatform.
- [Initial Setup for Background Checks](background-checks/initial-setup-for-background-checks.md) — SPoC guide for configuring Background Check types and settings before first use.
- [Add Background Checks](background-checks/add-background-checks.md) — How to manually add a Background Check or use the Background Check Request Tool.
- [View Background Checks](background-checks/view-background-checks.md) — Reference for the views and reports available on the Background Checks page.
- [Background Check Renewals](background-checks/background-check-renewals.md) — How expiration and renewal work for Background Check records.
- [Track Live Scan Background Checks](background-checks/track-live-scan-background-checks.md) — Manually tracking fingerprint-based Live Scan checks within MinistryPlatform.
- [Important State-Specific Requirements](background-checks/important-state-specific-requirements.md) — State law considerations that affect background check processes.

### Compliance

- [Compliance](compliance.md) — Overview of the Compliance and Compliance Details read-only pages for tracking volunteer eligibility.
- [Get Started with Compliance](compliance/get-started-with-compliance.md) — Setup tips for configuring Compliance for your organization.
- [Requirements](compliance/requirements.md) — Defining the requirements (background checks, certifications, forms, milestones) assigned to Group Roles.
- [Certifications](compliance/certifications.md) — Creating and managing Certification records used as volunteer requirements.
- [Qualifications](compliance/qualifications.md) — Overview of the Qualifications and Qualifications Details pages that summarize volunteer readiness.

### Journeys and milestones

- [Journeys & Milestones](journeys--milestones.md) — Overview of Journeys and Milestones, with examples for baptism, membership, and assimilation.
- [Create Journeys & Milestones](journeys--milestones/create-journeys--milestones.md) — Steps for creating Journey and Milestone records.
- [Assign Milestones](journeys--milestones/assign-milestones.md) — Assigning a Milestone to one or many Participants at once.
- [View Journeys & Milestones](journeys--milestones/view-journeys--milestones.md) — Ways to report on and search milestone data, including views, tabs, and processes.

## Typical workflows

- **Add a new person** — Use the Add/Edit Family Tool to create a Contact, Household, and Participant in one step. See [Creating Contacts](contacts/creating-contacts.md).
- **Screen a new volunteer** — Add a Background Check record (or request one via integration), then verify status on the Participant record. See [Add Background Checks](background-checks/add-background-checks.md) and [Compliance](compliance.md).
- **Record a spiritual milestone** — Create Journey and Milestone records, then assign the Milestone to the relevant Participants. See [Create Journeys & Milestones](journeys--milestones/create-journeys--milestones.md) and [Assign Milestones](journeys--milestones/assign-milestones.md).
- **Handle a life event** (marriage, death, move) — Update the Contact and Household records; use Combine or Split Household tools as needed. See [Managing Contacts](contacts/managing-contacts.md), [Combine Households](households-or-families/combine-households.md), and [Split Households](households-or-families/split-households.md).
- **Track engagement** — Use Contact Tracking fields and Participant Engagement (auto-updated nightly) to identify lapsing attendees. See [Contact Tracking](contacts/contact-tracking.md) and [Participant Tracking](participants-or-members/participant-tracking.md).

## Related sections

- `docs/help-topics/platform/routines` — Nightly routines that update Household activity dates and Participant Engagement values.
- `docs/help-topics/tools` — Tools referenced throughout this section (Add/Edit Family, Combine Contacts, Combine Households, Split Household, Assign Participant, Background Check Request).
- `docs/help-topics/platform/events` — Event Participants link back to Contact and Participant records.
- `docs/help-topics/platform/data-quality` — Data quality views and videos for keeping people records clean.
