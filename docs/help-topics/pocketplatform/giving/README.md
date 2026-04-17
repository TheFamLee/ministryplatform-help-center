---
title: "Giving"
description: "Connect PocketPlatform to a supported giving provider and surface donation, pledge, and statement screens in the mobile app."
section: "help-topics"
path: "docs/help-topics/pocketplatform/giving"
type: "section-index"
page_count: 6
source: MinistryPlatform Help Center (ACS Technologies)
---

# Giving

PocketPlatform is the mobile app surface for MinistryPlatform, and the Giving section covers how to connect it to one of three supported online giving providers so congregants can donate without leaving the app experience. Each integration maps MinistryPlatform Program records to provider funds; once the mapping is in place, the Give button in the app navigation routes authenticated and guest users through the appropriate giving flow. Additional optional screens allow logged-in users to review their donation history, active pledges, and contribution statements directly in the app.

## Key concepts

### Giving provider integrations
- [MP eGiving Integration](mp-egiving-integration.md) — Integrate with MP eGiving for real-time donation sync, donor matching by name and email, event payment support, and a shared login with MinistryPlatform user accounts.
- [OnlineGiving.Org Integration](onlinegiving.org-integration.md) — Connect to OnlineGiving.Org with seamless authentication passthrough; covers finding fund and subfund codes, mapping them to Program records, reordering funds, and customizing or bypassing the in-app giving screen.
- [Vanco Integration](vanco-integration.md) — Link Vanco Campaign IDs to MinistryPlatform Program records; covers locating Campaign IDs in MyVanco, setting up and sorting funds, and removing funds from the app.

### Additional giving screens
- [My Giving History](additional-giving-screens/my-giving-history.md) — Optional screen showing a logged-in user's past donations (including spouse donations for family statements), sorted by date with payment-type icons; data is sourced directly from MinistryPlatform.
- [My Pledges](additional-giving-screens/my-pledges.md) — Optional screen showing a user's active pledges across all campuses with pledge progress, give-toward-pledge, and cancel-pledge actions.
- [My Statements](additional-giving-screens/my-statements.md) — Optional screen showing up to five years of contribution statements that users can view or download as PDFs.

## Typical workflows

**Set up a giving integration:**
1. Complete the platform-level integration (MP eGiving, OnlineGiving.Org, or Vanco).
2. Map provider fund identifiers to MinistryPlatform Program records.
3. Verify that the Give button in the app routes users to the correct provider flow.

**Add self-service financial screens:**
Use the App Manager to add My Giving History, My Pledges, and My Statements to the app navigation so authenticated users can manage their own records.

## Related sections

- `docs/help-topics/integrations/mp-egiving` — Platform-level MP eGiving setup
- `docs/help-topics/integrations/onlinegiving.org` — Platform-level OnlineGiving.Org setup
- `docs/help-topics/integrations/vanco` — Platform-level Vanco setup
- `docs/help-topics/pocketplatform/mission-trips/` — Mission trip fundraising also uses giving screens
