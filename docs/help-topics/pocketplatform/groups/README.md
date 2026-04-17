---
title: "Groups"
description: "Surface MinistryPlatform group information, in-app chat, and map discovery in the PocketPlatform mobile app."
section: "help-topics"
path: "docs/help-topics/pocketplatform/groups"
type: "section-index"
page_count: 3
source: MinistryPlatform Help Center (ACS Technologies)
---

# Groups

PocketPlatform is the mobile app surface for MinistryPlatform, and its Groups features let congregants find, explore, and connect with small groups and community groups directly from their phones. Group data—name, meeting schedule, description, primary contact, and image—is pulled live from MinistryPlatform Group records. Three configurable screens cover the full journey: browsing group details, discovering groups by location on a map, and chatting with group members inside the app.

## Key concepts

### Group browsing and enrollment
- [Group Detail](group-detail.md) — Displays a group's image, meeting information, description, and contact; optional Sign Up, Contact Group, and Email Group Leaders buttons can be shown, hidden, or renamed; sign-ups create Group Participant or Group Inquiry records in MinistryPlatform.

### Location-based discovery
- [Group Maps](group-maps.md) — Shows qualifying groups as pins on an interactive map filtered by meeting day, group type, ministry, and congregation; requires an Offsite Meeting Address with latitude and longitude on the Group record (can be set manually or via the Geocode Utility).

### In-app communication
- [Group Chat](group-chat.md) — Enables text-only messaging between active group members inside the app; all conversations are recorded in MinistryPlatform; covers enabling/disabling chat per group, using the App Manager to add chat navigation, and the recommended reassign-rather-than-delete approach for old conversations.

## Typical workflows

**Enable a group for app discovery:**
1. Confirm the Group record has a Group Type with Show On Group Finder set to Yes.
2. Attach an image to the Group record.
3. Fill in meeting frequency, day, time, description, and primary contact.

**Add a group to the map:**
1. Enter an Offsite Meeting Address on the Group record.
2. Add latitude and longitude to the associated Address record (Google Maps or Geocode Utility).

**Enable Group Chat:**
1. Go to PocketPlatform > Group Messages Groups and create a new record for the group.
2. Set Group Enabled to Yes.
3. Add the Group Chat screen or dashboard recipe via the App Manager.

## Related sections

- `docs/help-topics/connect-suite/group-connect` — Group Connect for broader group management
- `docs/help-topics/pocketplatform/` — PocketPlatform overview and App Manager
- `docs/help-topics/cloudservices/geocode-utility` — Bulk geocoding for group addresses
