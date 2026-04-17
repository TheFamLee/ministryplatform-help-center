---
title: "Sermons"
description: "Configure and publish sermon series, media, scripture, and notes in the PocketPlatform mobile app."
section: "help-topics"
path: "docs/help-topics/pocketplatform/sermons"
type: "section-index"
page_count: 8
source: MinistryPlatform Help Center (ACS Technologies)
---

# Sermons

PocketPlatform is the mobile app surface for MinistryPlatform, giving congregants on-demand access to sermon content directly from their phones. This section covers everything needed to get sermons into the app: building the foundational data structures in MinistryPlatform (speakers, series, categories, and types), adding individual sermons with scripture links and interactive notes forms, delivering audio and video through the Media Manager or external hosts, surfacing the latest content on the app dashboard, and optionally embedding a sermon widget on your church website.

## Key concepts

### Setup and data foundations
- [Sermon Foundations](sermon-foundations.md) — Create speakers, sermon series, series categories (required for Apple TV/Roku), and series types before adding any sermons.

### Adding and delivering sermons
- [Sermons & Notes](sermons--notes.md) — Add individual sermons to a series, attach interactive notes forms built with Custom Forms, and optionally expose a My Sermon Notes screen so users can revisit their notes.
- [Sermon Links](sermon-links.md) — Attach audio (Listen) and video (Watch) links to a sermon record; covers supported media types, hosting recommendations, and what to avoid.
- [Sermon Scriptures](sermon-scriptures.md) — Link Bible passages (ASV or ESV) to a sermon or any other location in the app; includes troubleshooting for common formatting errors.
- [Media Manager](media-manager.md) — Upload a single source video file and let the Media Manager generate MP4, HLS (m3u8), MP3, and optional transcription links via Amazon AWS S3; covers the upload workflow and link publishing steps.

### App display and presentation
- [Sermon Detail & Latest Sermon](sermon-detail--latest-sermon.md) — Add a standalone Sermon Detail screen for a specific sermon, or a Latest Sermon screen that always surfaces the most recently published message.
- [Latest Sermon Series Recipe](latest-sermon-series-recipe.md) — Add a configurable dashboard card showing the current sermon series, with optional buttons, series-type filtering, and customizable labels via language packs.

### Website integration
- [Sermon Widget](sermon-widget.md) — Embed published sermon series and sermons on your church website using a JavaScript widget; supports filtering by series type and CSS customization.

## Typical workflows

**Publish a new weekly sermon:**
1. Ensure the speaker and series records exist (Sermon Foundations).
2. Create the Sermon record and attach the Notes Form (Sermons & Notes).
3. Upload the recorded video via Media Manager or add an external link (Media Manager / Sermon Links).
4. Add scripture references to the Sermon record (Sermon Scriptures).
5. Publish the sermon links so they appear in the app.

**Surface the latest series on the dashboard:**
Use the Latest Sermon Series Recipe to add a dashboard card that auto-updates each week without manual edits.

## Related sections

- `docs/help-topics/pocketplatform/` — PocketPlatform overview
- `docs/help-topics/pocketplatform/apple-tv--roku-apps/` — Apple TV and Roku app configuration (requires Sermon Series Categories)
- `docs/help-topics/pocketplatform/dashboard/` — Dashboard recipes
- `docs/help-topics/platform/communications/custom-forms/` — Building sermon notes forms
