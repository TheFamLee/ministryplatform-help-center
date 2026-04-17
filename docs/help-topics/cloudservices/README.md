---
title: "Cloud Services"
description: "CloudServices is an ACS Technologies add-on for MinistryPlatform that extends the platform with hosted utilities for geocoding, mapping, contact automation, image handling, and calendar integration."
section: "help-topics"
path: "docs/help-topics/cloudservices"
type: "section-index"
page_count: 9
source: MinistryPlatform Help Center (ACS Technologies)
---

# Cloud Services

CloudServices is a subscription add-on for MinistryPlatform that provides a suite of hosted background services and utilities. It enables churches to geocode contact addresses, calculate driving distance and time, automatically manage contact active/inactive status based on engagement rules, resize and serve images, and publish event feeds to external calendar applications. All CloudServices features require activation by ACS Technologies Support; contact your Support representative to enable specific utilities.

## Key concepts

- **Subscription required** — Every feature in this section depends on an active CloudServices subscription. Features are enabled per-utility by Support.
- **Maps API key** — Geocoding, distance, and drive-time calculations all require a Microsoft Azure Maps API key (Bing Maps is being retired and no longer accepts new customers).
- **Overnight routines** — Most utilities (geocoding, contact status management) run automatically each night on a scheduled basis rather than in real time.
- **Contact Status Management** — A nightly routine evaluates Participant engagement data and applies per-Participant-Type rules to automatically inactivate or reactivate contacts, up to 200 records per night.
- **ICS / calendar feeds** — CloudServices generates ICS-format event feed URLs that can be subscribed to by Google Calendar, Outlook, iCal, or any compatible calendar client.

## Pages

### Mapping and Location

- [Get a Maps API Key](get-a-maps-api-key.md) — Required first step for geocoding and distance features; covers Microsoft Azure setup and Bing Maps migration.
- [Geocode Utility](geocode-utility.md) — Requirements, setup, and details for the overnight routine that resolves addresses to latitude/longitude coordinates (up to 5,000 records per night, 20,000 daily maximum).
- [Distance & Drive Time](distance--drive-time.md) — Requirements, setup, and details for calculating road distance and drive time between household addresses and church locations.

### Contact Automation

- [Contact Status Management](contact-status-management.md) — Requirements, initial setup, and configuration for the nightly routine that inactivates or reactivates contacts based on Participant Type engagement rules.

### Calendar Integration

- [ICS Event Calendar Feed](ics-event-calendar-feed.md) — How to generate an ICS feed URL from MinistryPlatform events so they can be consumed by external calendar applications.
- [Add Events to Google Calendar](add-events-to-google-calendar.md) — Step-by-step guide for subscribing a Google Calendar to a MinistryPlatform ICS feed and embedding it on a church website.

### Image Handling

- [Image Resizer](image-resizer.md) — Requirements, setup, and details for the CloudServices Image Resizer utility that dynamically resizes and serves images stored in MinistryPlatform.

### Release Notes

- [January 2025](cloudservices-release-notes/january-2025.md) — Covers the Bing Maps to Azure Maps migration and related CloudServices improvements.
- [September 2025](cloudservices-release-notes/september-2025.md) — Updates to the geocoding and distance/drive-time services.

## Related sections

- [Platform — Contacts & Related Records](../platform/contacts--related-records/) — Core contact, household, and participant records that CloudServices routines act upon.
- [Platform — Routines](../platform/routines/) — Other scheduled routines in MinistryPlatform, including the Participant Engagement Routine referenced by Contact Status Management.
- [Platform — Data Quality](../platform/data-quality/) — Activity Log and related tools used to assess contact engagement before enabling Contact Status Management.
