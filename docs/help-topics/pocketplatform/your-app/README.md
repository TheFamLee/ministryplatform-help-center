---
title: "Your App"
description: "Guidance for configuring, launching, maintaining, and monitoring your PocketPlatform mobile app throughout its full lifecycle."
section: "help-topics"
path: "docs/help-topics/pocketplatform/your-app"
type: "section-index"
page_count: 11
source: MinistryPlatform Help Center (ACS Technologies)
---

# Your App

This section covers everything involved in owning and operating a PocketPlatform app — the branded mobile app that connects your congregation to MinistryPlatform data on iOS and Android devices. Topics range from the initial branding and configuration decisions made before launch, through the submission and testing process, to ongoing responsibilities like promoting adoption, monitoring engagement, and handling user data requests. Most changes that affect compiled app assets (icons, splash screens, hardcoded values) require a formal recompile request submitted through the Customer Portal; a smaller set of runtime settings can be adjusted without a recompile.

## Key concepts

- **Recompile** — A formal request to ACS Technologies to rebuild and resubmit your app binary. Required for changes to branding assets, hardcoded values, and certain configuration flags.
- **Beta version** — A pre-release build distributed through Apple TestFlight and the Google Play testing program; used to verify changes before public release.
- **Hardcoded information** — Church-specific values (such as API endpoints and identifiers) baked into the app binary at build time; changes require a recompile.
- **Custom configuration options** — Feature flags and UI toggles (giving behavior, group buttons, contact cards, etc.) that control how the app looks and behaves; set at recompile time.

## Pages

### Branding and visual assets

- [PocketPlatform App Branding](pocketplatform-app-branding.md) — Required images (app icon, splash screen, dashboard background) and resolution specifications needed before your app is built.
- [Images](images.md) — Best practices for adding images to Events, Groups, Opportunities, Sermons, and Announcements so dashboard recipes display correctly.

### Configuration and hardcoded settings

- [Custom Configuration Options](custom-configuration-options.md) — Reference list of feature flags and UI toggles covering giving, groups, events, sermons, and more; configured at recompile time.
- [Your Hardcoded Information](your-hardcoded-information.md) — Overview of values baked into the app binary and how to request changes through Support.

### App lifecycle: testing, releasing, and updating

- [Test Your App](test-your-app.md) — How to join the Apple TestFlight and Google Play beta programs to preview your app before public release.
- [Release Your App](release-your-app.md) — Initial release process, App Store listing customization (promotional text, description, keywords), and the step-by-step recompile workflow for future updates.
- [User App Updates](user-app-updates.md) — How the Update App dashboard recipe prompts users to install the latest version when automatic updates are not enabled on their device.
- [Devices](devices.md) — Device compatibility information and common questions about supported iOS and Android versions.

### Promotion, analytics, and user management

- [Promote Your App](promote-your-app.md) — Using Apple App Store and Google Play badge links on your website to drive downloads and adoption.
- [Analytics](analytics.md) — Viewing engagement metrics (active users, screen views, actions) directly in MinistryPlatform, including leveraging views, charts, and reports.
- [User Removal Requests](user-removal-requests.md) — Privacy regulation obligations and the process for handling requests from app users who want their data removed from PocketPlatform.

## Typical workflows

**Launching your app for the first time**
1. Complete the App Branding Form with all required images (see [PocketPlatform App Branding](pocketplatform-app-branding.md)).
2. Confirm hardcoded values and custom configuration options with Support (see [Your Hardcoded Information](your-hardcoded-information.md) and [Custom Configuration Options](custom-configuration-options.md)).
3. Join the beta testing program and verify the build (see [Test Your App](test-your-app.md)).
4. Approve the Beta; ACS Technologies submits to the App Store and Google Play (see [Release Your App](release-your-app.md)).
5. Publish store badge links on your website to promote downloads (see [Promote Your App](promote-your-app.md)).

**Requesting a change after launch**
1. Bundle all desired changes and submit a Recompile Request Form through the Customer Portal.
2. Test the updated Beta build via TestFlight or Google Play testing.
3. Approve the Beta; the updated app is submitted to the stores.

## Related sections

- [PocketPlatform App Manager](../pocketplatform-app-manager/README.md) — Self-service tools for editing colors, navigation, and dashboard recipes without a recompile.
- [Dashboard](../dashboard/README.md) — In-depth documentation on dashboard recipes and content types.
- [Giving](../giving/README.md) — Giving integration options referenced in Custom Configuration Options.
