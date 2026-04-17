---
title: "Mission Trip Widgets"
description: "Embeddable widgets that let congregants browse, apply for, and track progress on mission trips directly from a church portal."
section: "help-topics"
path: "docs/help-topics/widgets/mission-trip-widgets"
type: "section-index"
page_count: 6
source: MinistryPlatform Help Center (ACS Technologies)
---

# Mission Trip Widgets

The Mission Trip Widgets are a set of three embeddable portal widgets — Mission Trip Finder, Mission Trip Details, and My Mission Trips — that together cover the full mission-trip lifecycle: discovering available trips, submitting an application with a fundraising pledge, and tracking personal and team fundraising progress. Each widget connects to MinistryPlatform Pledge Campaign records and can be embedded on any church webpage, with URL parameters and configuration options to control filtering, branding, and access.

## Key concepts

- **Pledge Campaign integration.** All three widgets are driven by Pledge Campaign records in MinistryPlatform (type: mission trip pledge campaign). Trip metadata — name, dates, description, fundraising goal, capacity — comes from those records and the associated Event.
- **Fundraising pledge, not payment.** Submitting a mission trip application creates a pledge record for the required fundraising goal; no funds are collected at that point. Donations credited to the pledge are tracked separately.
- **Authentication requirement.** The My Mission Trips widget requires the user to be logged in. The Mission Trip Details widget can prompt login via a custom form's Force Login setting.
- **URL parameter filtering.** The Mission Trip Details widget accepts a URL parameter to target a specific trip; the Mission Trip Finder supports pre-filtering by congregation, keyword, or ministry when embedded.
- **Pending Pledge Approval process.** New applications create a pledge in pending status and trigger the Pending Pledge Approval workflow so staff can complete background checks or other steps before approving the applicant.
- **Trip leader visibility.** In My Mission Trips, designated trip leaders (set on the Pledge record) can view the fundraising progress of every team member, not just their own.
- **Family and household support.** Heads of household can apply on behalf of family members in Mission Trip Details; My Mission Trips surfaces household-member trips under a Family Mission Trips heading.
- **Custom forms.** An optional custom form can be attached to the Mission Trip Details widget to collect additional applicant information. The form obeys registration date ranges and maximum registrant limits.

## Pages

- [Mission Trip Finder](./mission-trip-finder.md) — Overview of the widget that displays a searchable, sortable list of available mission trips with images, dates, congregation, and capacity.
  - [Configuring Mission Trip Finder](./mission-trip-finder/configuring-mission-trip-finder.md) — Step-by-step setup for the Mission Trip Finder widget.
- [Mission Trip Details](./mission-trip-details.md) — Overview of the widget where congregants view a single trip's details, see campaign progress, and submit an application pledge.
  - [Configuring Mission Trip Detail](./mission-trip-details/configuring-mission-trip-detail.md) — Step-by-step setup for the Mission Trip Details widget, including URL parameters, email templates, and custom forms.
- [My Mission Trips](./my-mission-trips.md) — Overview of the authenticated widget where participants monitor their fundraising progress, view donors, and (for trip leaders) see team progress.
  - [Configuring My Mission Trips](./my-mission-trips/configuring-my-mission-trips.md) — Step-by-step setup for the My Mission Trips widget, including donor display and team progress options.

## Related sections

- `docs/help-topics/widgets/` — Parent widgets section covering all MinistryPlatform embeddable widgets.
- `docs/help-topics/platform/events/mission-trips` — Core platform documentation for creating and managing mission trip records in MinistryPlatform.
- `docs/help-topics/platform/contributions/pledge-campaigns` — Pledge Campaign records that power all three mission trip widgets.
- `docs/help-topics/widgets/user-widgets/login` — Login widget required for My Mission Trips authentication.
