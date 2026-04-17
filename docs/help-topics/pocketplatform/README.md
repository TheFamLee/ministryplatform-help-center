---
title: "PocketPlatform"
description: "Top-level index of MinistryPlatform's mobile app (PocketPlatform) documentation."
section: "help-topics"
path: "docs/help-topics/pocketplatform"
type: "section-index"
page_count: 220
source: MinistryPlatform Help Center (ACS Technologies)
---

# PocketPlatform

PocketPlatform is MinistryPlatform's branded mobile app offering, available for iOS, Android, Apple TV, and Roku. It gives congregation members a self-service mobile experience — browsing events, watching sermons, giving, checking in to children's ministry, joining groups, and more — all backed in real time by the church's MinistryPlatform database. Churches control the app through two complementary tools: the PocketPlatform App Manager (for runtime changes to colors, navigation, and dashboard content) and the formal recompile process (for changes to app icons, splash screens, and hardcoded settings that require ACS Technologies to rebuild and resubmit the binary to the app stores).

The documentation in this section covers the full lifecycle of a PocketPlatform app: setting up Apple and Google developer accounts, configuring and launching the app, managing content features (sermons, giving, groups, events, check-in, push notifications, and more), and reviewing monthly release notes. Single-page overview articles are collected at the top level of this section, while deeper multi-page topics are organized into sub-directories, each with its own README.

## Major subsections

- [Your App](./your-app/README.md) — Guidance for configuring, launching, maintaining, and monitoring your PocketPlatform mobile app throughout its full lifecycle.
- [PocketPlatform App Manager](./pocketplatform-app-manager/README.md) — Self-service tools inside MinistryPlatform that let administrators edit their app's colors, navigation, and dashboard recipes without submitting a recompile request.
- [Dashboard](./dashboard/README.md) — Configure and customize the PocketPlatform app dashboard with announcements, videos, recipes, app links, and StudioC content.
- [Sermons](./sermons/README.md) — Configure and publish sermon series, media, scripture, and notes in the PocketPlatform mobile app.
- [Giving](./giving/README.md) — Connect PocketPlatform to a supported giving provider and surface donation, pledge, and statement screens in the mobile app.
- [Groups](./groups/README.md) — Surface MinistryPlatform group information, in-app chat, and map discovery in the PocketPlatform mobile app.
- [FastPass & Check-In](./fastpass--check-in/README.md) — Enable congregation members to check in to events using a QR code generated in the PocketPlatform app, with FastPass supporting pre-registration and automatic badge printing.
- [Push Notifications](./push-notifications/README.md) — Send targeted or global push notifications to PocketPlatform app users from MinistryPlatform, with support for audience segmentation, scheduling, and a persistent in-app notifications inbox.
- [Connections](./connections/README.md) — Provide congregation members with digital tools to connect with the church — including a connect card, contact form, feedback form, and opportunity finder — all backed by MinistryPlatform data.
- [Contact Lookup](./contact-lookup/README.md) — Allow authorized staff to search and view MinistryPlatform contact records — including household members and group affiliations — directly from the PocketPlatform app.
- [Mission Trips](./mission-trips/README.md) — Browse, apply for, and track fundraising progress for mission trips in the PocketPlatform mobile app.
- [Apple TV & Roku Apps](./apple-tv--roku-apps/README.md) — Configure, beta test, and launch PocketPlatform-powered Apple TV and Roku apps for streaming sermon content and livestreams on television.
- [Developer Accounts](./developer-accounts/README.md) — Set up and maintain the Apple and Google developer accounts required to publish and manage PocketPlatform apps.
- [PocketPlatform Release Notes](./pocketplatform-release-notes/README.md) — Chronological index of PocketPlatform mobile app release notes, spanning April 2024 through April 2026.

## Top-level pages

- [Your App](./your-app.md) — Overview of owning and operating a PocketPlatform app, including branding, launch, and ongoing maintenance.
- [PocketPlatform App Manager](./pocketplatform-app-manager.md) — Introduction to the browser-based App Manager tool for making self-service runtime changes.
- [Dashboard](./dashboard.md) — Overview of the PocketPlatform app home screen and how to configure its content.
- [Navigation](./navigation.md) — Customize app menus and user-specific navigation in PocketPlatform.
- [Lists of Lists](./lists-of-lists.md) — Overview of the Lists of Lists content structure used to organize browsable screens in the app.
- [General Content Engine (GCE)](./general-content-engine-gce.md) — Introduction to GCE screen types that display custom content inside PocketPlatform.
- [Deep Links](./deep-links.md) — Create deep links that open directly to a specific screen or record within the PocketPlatform app.
- [Sermons](./sermons.md) — Overview of surfacing on-demand sermon content in PocketPlatform.
- [Podcast Feeds](./podcast-feeds.md) — Support automatically generated podcast feeds so users can hear sermons on their schedule.
- [Livestreams](./livestreams.md) — Add livestreams to the dashboard so people can easily access them from PocketPlatform.
- [Apple TV & Roku Apps](./apple-tv--roku-apps.md) — Overview of the Apple TV and Roku app experience backed by MinistryPlatform sermon and livestream data.
- [Giving](./giving.md) — Overview of in-app giving and how it connects to MinistryPlatform giving providers.
- [Events](./events.md) — Surface event information in PocketPlatform and allow users to register directly from the app.
- [Groups](./groups.md) — Enable group leaders and participants to engage, communicate, and connect through PocketPlatform.
- [Mission Trips](./mission-trips.md) — Show mission trips in the app and allow congregants to apply and track fundraising.
- [FastPass & Check-In](./fastpass--check-in.md) — Overview of mobile event check-in modes available in PocketPlatform.
- [Contact Lookup](./contact-lookup.md) — Find a contact and initiate calls, texts, or emails directly from PocketPlatform.
- [Push Notifications](./push-notifications.md) — Overview of sending push notifications to app users from MinistryPlatform.
- [Authentication](./authentication.md) — Methods available for users to authenticate and log in to the PocketPlatform app.
- [Campus/Parish Selector](./campusparish-selector.md) — Allow users to select a campus or parish so app content is personalized to their location.
- [Reading Plans](./reading-plans.md) — Add guided reading plans to PocketPlatform for personal and group Bible study.
- [Bible Reader](./bible-reader.md) — Embed a Bible reader in PocketPlatform for in-app scripture access.
- [USCCB Daily Reading](./usccb-daily-reading.md) — Add the United States Conference of Catholic Bishops daily readings to PocketPlatform as an RSS feed.
- [Developer Accounts](./developer-accounts.md) — Overview of the Apple and Google developer account requirements for publishing PocketPlatform apps.

## How to navigate

Start with the **Your App** and **PocketPlatform App Manager** subsections if you are setting up or administering a PocketPlatform app for the first time. Feature-specific sub-directories (Sermons, Giving, Groups, FastPass & Check-In, etc.) each contain step-by-step pages; open the README in each sub-directory for a topic map. The top-level pages listed above are single-article overviews — useful for orientation or for AI retrieval of concise feature summaries. The **PocketPlatform Release Notes** sub-directory records what changed in each monthly release and is the right place to look when troubleshooting behavior that may have changed after an update. The **Developer Accounts** and **Apple TV & Roku Apps** subsections are relevant primarily at launch time or when expanding to additional platforms.
