---
title: "Get Started"
description: "Orientation and onboarding documentation for new MinistryPlatform users and administrators, covering how to access the platform, navigate its interface, understand its core data model, and work with records."
section: "help-topics"
path: "docs/help-topics/get-started"
type: "section-index"
page_count: 28
source: MinistryPlatform Help Center (ACS Technologies)
---

# Get Started

This section is the starting point for anyone new to MinistryPlatform (MP). It covers everything needed to log in, orient yourself to the interface, understand how MP organizes church data, and begin working confidently with records. Both end users (staff and volunteers) and system administrators (SPoCs) will find material relevant to their role.

The section moves from high-level orientation — what MP is, how it is structured, and how to onboard — through the practical mechanics of daily use: navigating the interface, searching for data, opening and editing records, and using the built-in tools for field input and content authoring.

## Key concepts

- **One source of truth.** MinistryPlatform is built around a single database shared by all its applications — the Platform, widgets, Check-In, reports, routines, and cloud tools. All parts read and write to the same data.
- **Five core record types.** Every person in the system has a Contact and a Household record; they may also have Donor, Participant, and User records depending on their relationship with the church. These records are interlinked and navigable via jump links.
- **Role-based access.** What a user can see and do is controlled entirely by security roles assigned by an administrator. A valid account without a security role has no access beyond the login screen.
- **Multiple search modes.** MP supports global search (across all pages), simple search (within a page), column search (grid layout), view-based filtering, and wildcard syntax — each suited to different lookup tasks.

## Pages

### Orientation

- [One System, Many Parts](one-system-many-parts.md) — Explains the MP architecture: a single database with the Platform, API, widgets, Check-In Suite, Batch Manager, and cloud tools built on top of it.
- [Accessing the Platform](accessing-the-platform.md) — How to create an account, log in (including social login and authentication-via-code options), reset passwords, manage permissions, and add a mobile home-screen bookmark. Includes SPoC configuration notes.
- [Five Main Records](five-main-records.md) — Introduces the five core record types (Contact, Household, Donor, Participant, User), how they relate to one another, and how jump links let you navigate between linked records.

### Onboarding

- [Onboarding Plans](onboarding-plans.md) — Overview of the onboarding process and training options for new MP adopters; links to organization-type-specific plans.
- [Onboarding Plans — Churches/Parishes](onboarding-plans/churchesparishes.md) — Onboarding documents for churches and parishes.
- [Onboarding Plans — Dioceses](onboarding-plans/dioceses.md) — Onboarding documents for dioceses.
- [Onboarding Integrations Checklist](onboarding-integrations-checklist.md) — A pre-launch checklist of setup items and integrations to complete before going live.

### Navigating the Platform

- [Navigating the Platform](navigating-the-platform.md) — Top-level overview of the MP interface: home page, menus, and layout options.
- [Home Page](navigating-the-platform/home-page.md) — The five personalized tabs shown when you log in.
- [Main Menu](navigating-the-platform/main-menu.md) — The primary navigation menu structure (basic and advanced).
- [System & User Resources](navigating-the-platform/system--user-resources.md) — Persistent controls in the upper-right corner available from any screen.
- [Your User Account](navigating-the-platform/your-user-account.md) — Managing your profile, password, and social logins.
- [Task Status Indicator](navigating-the-platform/task-status-indicator.md) — The indicator that shows background task progress.
- [Recent Records Panel](navigating-the-platform/recent-records-panel.md) — How to return quickly to records you viewed recently.
- [Data Grid & Views](navigating-the-platform/data-grid--views.md) — The data grid, what views are, and how they filter and display data.
- [Records](navigating-the-platform/records.md) — How to open a record from a list or grid and what displays inside it.

### Layout Options

- [Grid Layout](navigating-the-platform/layout-options/grid-layout.md) — The column-and-row grid view for browsing and column-searching records.
- [List Layout](navigating-the-platform/layout-options/list-layout.md) — The compact list view for browsing records.
- [Calendar Layout](navigating-the-platform/layout-options/calendar-layout.md) — A calendar-based view, most useful for event-related pages.

### Working with Records

- [Searching the Platform](searching-the-platform.md) — Global search, simple search, view-based search, column search, comma syntax, and a full wildcard reference (`*`, `_`, `[ ]`, `[^]`, `or`, `" "`, `\`).
- [Editing Records](editing-records.md) — How to open a record for editing and save changes.
- [Record Actions](record-actions.md) — Actions available from an open record (edit, copy, delete, and others) based on your security role.
- [Page Actions](page-actions.md) — Actions available at the page level based on your security role.
- [Sub-Page Actions](sub-page-actions.md) — Actions available within the sub-page tabs on a record.
- [Selections](selections.md) — How to select one or more records on a page to act on them as a group.
- [Drop-Down & Pick Lists](drop-down--pick-lists.md) — How drop-down and pick-list fields work when editing records.
- [HTML Fields](html-fields.md) — Using the WYSIWYG editor or source view for rich-text fields.
- [Writing Assistant](writing-assistant.md) — The AI-assisted writing tool available in HTML fields for drafting content.

## Typical workflow

For a new staff user:

1. Receive your organization's MP URL and have an administrator assign you a security role.
2. Read [Accessing the Platform](accessing-the-platform.md) to create your account and log in.
3. Read [One System, Many Parts](one-system-many-parts.md) and [Five Main Records](five-main-records.md) to understand the data model.
4. Explore [Navigating the Platform](navigating-the-platform.md) and its sub-pages to get comfortable with the interface.
5. Practice with [Searching the Platform](searching-the-platform.md) — this is the skill you will use most often.
6. Reference [Editing Records](editing-records.md), [Record Actions](record-actions.md), and [Page Actions](page-actions.md) as you begin working with data.

For a new administrator (SPoC):

1. Start with [Onboarding Plans](onboarding-plans.md) and the [Onboarding Integrations Checklist](onboarding-integrations-checklist.md).
2. Review the login and permissions sections of [Accessing the Platform](accessing-the-platform.md).
3. Ensure all staff users have the correct security roles before they log in.

## Related sections

- `docs/help-topics/platform` — Deep-dive reference for contacts, households, groups, events, contributions, reports, routines, and system administration.
- `docs/help-topics/widgets` — MP web widgets for your public-facing website (Login, Online Directory, and more).
- `docs/help-topics/check-in-suite` — Check-In configuration and use.
- `docs/help-topics/tools` — Cloud-based and in-Platform tools (including Trim Selection and Advanced Search).
