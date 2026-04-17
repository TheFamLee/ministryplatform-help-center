---
title: "Platform"
description: "Top-level index of MinistryPlatform's core Platform application features."
section: "help-topics"
path: "docs/help-topics/platform"
type: "section-index"
page_count: 581
source: MinistryPlatform Help Center (ACS Technologies)
---

# Platform

MinistryPlatform (MP) is a web-based church management application used by church and diocesan staff to manage people, finances, events, communications, and ministry operations from a single relational database. The Platform is the staff-facing administrative application — as distinct from the public-facing portals (Connect, Giving, and PocketPlatform) — and it is the primary lens through which the documentation in this section is written.

The corpus under this path covers every major functional domain of the Platform: the people data layer (Contacts, Households, Participants, Background Checks), the financial pipeline (Contributions, Pledges, Invoices), event planning and facility reservations, group and volunteer management, pastoral care, communications and notifications, sacramental records, personnel tracking, data quality tooling, automated routines, analytics (Ministry Answers), platform customization and extension, administrator configuration (Advanced Users), and release history. Each domain is organized into its own subsection with a dedicated README; 14 shorter overview pages sit directly at this level and serve as concise entry points to topics not large enough to warrant their own subdirectory.

## Major subsections

- [Advanced Users](./advanced-users/README.md) — Reference and how-to documentation for MinistryPlatform administrators (SPoCs) who manage system configuration, user security, automation processes, and platform infrastructure. Covers everything accessible through the Administration, System Setup, and System Lookup pages.
- [Care](./care/README.md) — Tools for tracking pastoral care situations, household interactions, and prayer or feedback submissions for individuals and families.
- [Church Structure](./church-structure/README.md) — Explains the four-level organizational hierarchy in MinistryPlatform — Accounting Companies, Congregations, Ministries, and Programs — and how those records control financial tracking, event assignment, and online giving across single- and multi-site churches.
- [Communications](./communications/README.md) — Covers all outreach and internal communication tools in MinistryPlatform, including email and text messaging, publications, custom forms, contact logging, automated notifications, and SendGrid integration.
- [Contacts & Related Records](./contacts--related-records/README.md) — Core documentation for managing people data in MinistryPlatform, covering Contact records, Households, Participants, Background Checks, Compliance, and Journeys & Milestones.
- [Contributions](./contributions/README.md) — Complete reference for recording, processing, and reporting on financial contributions in MinistryPlatform, covering donations, batches, deposits, donors, pledges, payments, invoices, and annual appeals.
- [Customizations](./customizations/README.md) — Documentation for tailoring MinistryPlatform to your church's needs through views, charts, record facts, record insights, audiences, and deeper platform extensions such as custom pages, fields, SQL-based reports, and external integrations.
- [Data Quality](./data-quality/README.md) — Tools, views, logs, and step-by-step procedures for identifying and correcting data problems in MinistryPlatform, plus guidance on backups and disaster recovery.
- [Events](./events/README.md) — Comprehensive documentation for planning, scheduling, and managing events in MinistryPlatform — covering event records, facility reservations, registration products, big events, mission trips, and children's ministry workflows.
- [Groups](./groups/README.md) — Covers the full lifecycle of groups in MinistryPlatform, from initial configuration and group creation through participant management, attendance tracking, communication, and reporting. Supports common structures such as small groups, Sunday school classes, and cell groups.
- [Ministry Answers](./ministry-answers/README.md) — A data analytics add-on that uses custom T-SQL questions to track key ministry metrics — such as attendance, donations, and baptisms — on a weekly basis.
- [Notifications](./notifications/README.md) — MinistryPlatform Notifications are automated emails triggered by platform events — such as group meetings, event registrations, form submissions, and task assignments — and are configured through message templates, merge fields, and SERVICES configuration settings.
- [Opportunities](./opportunities/README.md) — Documentation for creating and managing volunteer opportunities, tracking respondent interest, and following up with responses in MinistryPlatform.
- [Personnel](./personnel/README.md) — Documentation for tracking clergy, staff, and other church personnel including their assignments, ordination, benefits, resume history, comments, estate plans, and beneficiaries in MinistryPlatform.
- [Platform Release Notes](./platform-release-notes/README.md) — Chronological index of MinistryPlatform platform release notes.
- [Routines](./routines/README.md) — Scheduled SQL Server Agent jobs that run nightly to automate data maintenance, engagement scoring, record promotion, and other background processing tasks in MinistryPlatform.
- [Sacraments](./sacraments/README.md) — Setup and management of sacramental records for Catholic and non-Catholic churches, including baptisms, marriages, sponsors, and sacrament places.
- [Tasks](./tasks/README.md) — Documentation for creating, assigning, viewing, completing, resubmitting, and clearing tasks in MinistryPlatform.
- [Volunteer Management](./volunteer-management/README.md) — Platform-side record reference for the schedules, roles, and participant assignments that Volunteer Connect creates when coordinators build and publish volunteer schedules.

## Top-level pages

The pages below live directly under `docs/help-topics/platform/` and are not inside a subdirectory. They are short overview or landing pages that complement the subsection READMEs above.

- [Advanced Users](./advanced-users.md) — While MinistryPlatform is designed with the casual user in mind, there is plenty for the advanced user with access to Administration, System Setup, and System Lookup pages.
- [Care](./care.md) — Overview of care and prayer tools in MinistryPlatform, covering care cases, household care logs, and prayer and feedback submissions.
- [Communications](./communications.md) — Overview of the ways to communicate within and outside of MinistryPlatform, covering message types and common situations.
- [Contributions](./contributions.md) — Overview of deposits, batches, donations, donation distributions, and how they work together.
- [Counseling](./counseling.md) — Overview of tracking counseling engagements and sessions in the Platform.
- [Groups](./groups.md) — Brief overview of groups in MinistryPlatform.
- [Ministry Answers](./ministry-answers.md) — Overview of how Ministry Answers empowers churches with data-driven insights by tracking membership growth, donations, and other key metrics over time.
- [Notifications](./notifications.md) — General overview of automated emails (notifications) in MinistryPlatform.
- [Opportunities](./opportunities.md) — Overview of opportunities in the Platform, including how to create an opportunity, opportunity field definitions, and notification field definitions.
- [Personnel](./personnel.md) — Overview of managing personnel records in the Platform, including roles, assignments, ordination, benefits, resume items, and more.
- [Routines](./routines.md) — Overview of MinistryPlatform Routines and the scheduled background processing they perform.
- [Sacraments](./sacraments.md) — Overview of managing sacramental records in the Platform, including permissions, record-keeping, and customization options for various denominations.
- [Tasks](./tasks.md) — Brief overview of tasks, including their types, assignment methods, and status indicators.
- [Volunteer Management](./volunteer-management.md) — Overview of volunteer management in MinistryPlatform, including schedules, schedule roles, and scheduled participants.

## How to navigate this corpus

Start with a subsection README when you want to understand a functional domain broadly: each subsection README summarizes what the domain covers, defines key concepts, and links to its individual pages. Follow links from the subsection README to specific pages for procedural guides, field-level reference, and troubleshooting steps.

Use the top-level pages in this file when you need a quick orientation to a topic — they are concise overviews that describe scope and point toward deeper material. When the same topic name appears both as a top-level page and as a subsection (for example, Groups, Communications, Contributions), the top-level page is the brief concept introduction and the subsection README is the full index of detailed articles.

For AI or automated consumers (such as Context7 MCP lookups), the recommended traversal order is: this file first for section scope, then the relevant subsection README for domain context and page inventory, then individual pages for specific procedural or reference content.
