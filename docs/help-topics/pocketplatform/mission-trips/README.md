---
title: "Mission Trips"
description: "Browse, apply for, and track fundraising progress for mission trips in the PocketPlatform mobile app."
section: "help-topics"
path: "docs/help-topics/pocketplatform/mission-trips"
type: "section-index"
page_count: 6
source: MinistryPlatform Help Center (ACS Technologies)
---

# Mission Trips

PocketPlatform is the mobile app surface for MinistryPlatform, and its Mission Trips features let congregants discover upcoming trips, submit applications, and monitor fundraising—all from their phones. Mission trip data is driven by Pledge Campaign and Event records in MinistryPlatform; a trip appears in the app only when its campaign allows online pledges, the associated event is approved, and registration dates are active. Six screens cover the full lifecycle from discovery through fundraising accountability.

## Key concepts

### Discovery and registration
- [Mission Trips List](mission-trips-list.md) — Browsable list of available trips sorted by soonest start date; each card shows the trip image, title, dates, capacity, and a short description; supports filtering by Campaign Type ID to separate short-term and community trips.
- [Mission Trip Detail](mission-trip-detail.md) — Full detail view for a selected trip showing dates, description, participant goal, spots remaining, registration deadline, and trip leaders; includes an Apply button and a Give Towards Trip button that routes to the giving screen with the program pre-selected.
- [Mission Trip Registration](mission-trip-registration.md) — In-app application form driven by the Pledge Campaign's custom form; on submission creates a Pledge record (status Active, total pledge set to the fundraising goal) and Form Response/Answers records.

### Participant and leader tools
- [My Mission Trips](my-mission-trips.md) — Authenticated users see all their past, present, and future trips (including household members' trips for heads of household); tapping a trip opens its detail screen.
- [My Donors for Mission Trips](my-donors-for-mission-trips.md) — Trip participants can view the list of donors who contributed to their specific pledge; shows donor contact information (excluding unlisted and anonymous); accessible from the trip's detail screen; remains visible for six months after the campaign end date to facilitate thank-you follow-up.
- [Team Progress for Mission Trips](team-progress-for-mission-trips.md) — Trip leaders see fundraising progress for every participant on their team (support goal vs. amount raised); non-leaders see only their own progress; accessible from the detail screen of trips they lead.

## Typical workflows

**Publish a mission trip to the app:**
1. Create a Pledge Campaign record with Allow Online Pledge set to Yes, a fundraising goal, registration start/end dates, max registrants, and an attached image.
2. Link the campaign to an approved Event record (both Approved and Web Approved set to Yes).
3. Confirm the trip appears in the Mission Trips List in the app.

**Register for a trip:**
App user browses the list, taps a trip to view the detail, taps Apply, completes the registration form, and submits—creating a Pledge record in MinistryPlatform automatically.

**Monitor team fundraising (leaders):**
Trip leaders open My Mission Trips, select the trip, and navigate to Team Progress to see each participant's goal and amount raised.

## Related sections

- `docs/help-topics/pocketplatform/giving/` — Giving screens used when donors give toward a trip
- `docs/help-topics/pocketplatform/` — PocketPlatform overview and App Manager
- `docs/help-topics/platform/communications/custom-forms/` — Building the registration form attached to a Pledge Campaign
