---
title: "PocketPlatform Release Notes"
description: "Chronological index of PocketPlatform mobile app release notes."
section: "help-topics"
path: "docs/help-topics/pocketplatform/pocketplatform-release-notes"
type: "section-index"
page_count: 18
source: MinistryPlatform Help Center (ACS Technologies)
---

# PocketPlatform Release Notes

This section collects the monthly and special release notes for the PocketPlatform mobile app, which extends MinistryPlatform church management data into a branded iOS and Android experience. Releases span April 2024 through April 2026 and cover app-store updates (new features and bug fixes requiring a store submission), database-only releases (schema and stored-procedure changes that take effect automatically), and occasional API or mini-releases. Together they document a steady expansion of the platform: from the introduction of MP eGiving and The StudioC integration in 2024, through the launch of the App Manager and Group Connect handoff in 2025, to Mission Trips, analytics offloading, and self-service app customization in 2026.

## Releases (newest first)

### [April 2026 API](./april-2026-api.md)
- April 2026
- App analytics processing and storage moved out of the MinistryPlatform database into a dedicated cloud, reducing database load during high-traffic periods such as Sunday mornings.
- A new analytics visualization dashboard in the PocketPlatform App Manager provides engagement trends over the last 90 days across Screen View, Screen Detail View, User, and Gender dimensions.
- Device information continues to populate nightly in MinistryPlatform; existing app data collection continues without interruption.

### [April 2026](./april-2026.md)
- April 2026
- Mission Trips screens added (List, Detail, Registration, My Mission Trips, My Donors, Team Progress), bringing the full Mission Trip Finder widget experience into the app.
- App User Navigation Editor in the App Manager lets SPoCs rename, sort, add, remove, and conditionally show navigation items without a support ticket.
- New dashboard recipes include Volunteer Connect Assignments (shows schedule assignments for volunteers) and Current Reading Plan Day (auto-links to the day's scripture reading).

### [February 2026](./february-2026.md)
- February 2026
- Database release: the Use For Podcast field on Sermon records now defaults to Yes, enabling podcast feed filtering per sermon.
- Setting Use For Podcast to No on any sermon removes it from the podcast feed going forward; existing sermons continue to appear.

### [January 2026](./january-2026.md)
- January 2026
- Edit App Colors in the App Manager lets administrators change brand, dark, light, and button colors with a live preview in light and dark mode — no recompile or support ticket required.
- MP eGiving users with Apple Pay or Google Pay enabled can now complete donations entirely inside the app without leaving to a browser.
- Dashboard Video Player recipe allows videos to play inline on the dashboard; Group Chat optimized for real-time message delivery with an admin-visible message log.

### [December 2025](./december-2025.md)
- December 2025
- Three new giving screens available for all giving platforms: My Giving History, My Pledges, and My Statements, mirroring the equivalent widgets.
- Volunteer Connect link added to the user navigation menu, visible only to active volunteer-group participants.
- Portal access ended December 31, 2025; functionality now available through PocketPlatform, Connect Suite, and Widgets.

### [November 2025](./november-2025.md)
- November 2025
- Bible Reader added: congregants can browse any book and chapter in ASV, CSB, ESV, or KJV translations directly in the app.
- Seamless handoff to Connect Suite (Group Connect, Volunteer Connect) and MP eGiving — users go directly in without a verification code.
- Minor Registration support added: authenticated users can register a family member, including entering parent information for children.

### [September 2025](./september-2025.md)
- September 2025
- Groups and Groups Map screens now require a Group Type with Show On Group Finder set to Yes, aligning PocketPlatform with the Widgets Group Finder behavior.
- Advance guidance provided for upcoming Volunteer Connect release: groups intended only for Volunteer Connect must have Available Online set to Yes.

### [August 2025](./august-2025.md)
- August 2025
- PocketPlatform App Manager launched: self-service tool for managing app navigation links and dashboard recipes, with role-based access via a new security role.
- Notifications Inbox added: app users can view all received push notifications in one place, tap links, and delete individual notifications.
- Events gained Remind Me (1 hour or tomorrow) and Add to Calendar (ICS download) actions; Sermon Detail and Latest Sermon screens added.

### [June 2025 Mini-Release](./june-2025-mini-release.md)
- June 2025
- Fixed a video player issue affecting some customers in specific configurations.
- Fixed an Android bug that prevented users from accessing their photo library when updating their profile photo.

### [May 2025](./may-2025.md)
- May 2025
- Monthly Event Calendar view re-introduced, allowing users to navigate by month, see event-day indicators, and tap a day to see its events.
- My Sermon Notes screen added so users can track all sermons they have annotated; media player controls enlarged and improved for iPhone users.
- Geolocation recipes can now trigger on users inside or outside a defined radius.

### [April 2025](./april-2025.md)
- April 2025
- Database-only release: legacy group-management fields (Available On App, Show Email, Show Phone, Show Last Name, Show Photo) hidden from the Platform following the Group Connect migration.
- Fixed a rare FastPass issue where all group associations were pre-selected instead of only the RSVP'd group.

### [Group Connect in PocketPlatform](./group-connect-in-pocketplatform.md)
- December 2024 (special announcement)
- PocketPlatform switched to Group Connect for all in-app group management; group leaders and participants see a new menu link opening an in-app browser to Group Connect.
- Full Group Connect functionality — attendance, meeting scheduling, messaging, volunteer management — available without re-authentication.
- Replaced the old Group Management Tool; no action required from administrators.

### [February 2025](./february-2025.md)
- February 2025
- FastPass and Self Check-in recipes can now display a dashboard confirmation message when a user has checked in.
- Geolocation recipes enhanced to show content when a user is within or outside a radius; Update App Recipe added to prompt users to install the latest version.
- Multi-lingual custom-form validation messages now display in the user's OS language.

### [November 2024](./november-2024.md)
- November 2024
- Scheduled push notifications: staff can set a future date and time for delivery in the Send Push Notification tool.
- Latest Sermon Series dashboard recipe added with image, title, sermon dates, and buttons for Current Series and All Series.
- Password complexity rules from MinistryPlatform now enforced in PocketPlatform; requirements displayed on the My Profile screen.

### [September 2024](./september-2024.md)
- September 2024
- StudioC Interstitial content (title, body, optional CTA, photo/gif/video) supported in PocketPlatform, and StudioC polls with results now render on the dashboard.
- Group Chat enhanced to auto-detect and hyperlink URLs in messages (opt-in configuration).
- Multiple custom-form validation fixes: required fields with conditional logic, hidden fields, and Instructions fields all corrected.

### [August 2024](./august-2024.md)
- August 2024
- Full StudioC integration: User Avatar, Badges, My Messages, My Info, and My Connections recipes mix with PocketPlatform recipes on the dashboard.
- Map-based Group Finder (Groups Map) re-introduced, showing group meeting locations as pins for proximity-based discovery.
- OnlineGiving.Org integration expanded with additional link types: recurring gifts, contribution statements, custom giving forms, and household invoices.

### [May 2024](./may-2024.md)
- May 2024
- MP eGiving introduced: new integrated giving solution with real-time donation sync, donor matching, recurring gifts, and event payment support.
- Authenticated PocketPlatform users automatically signed in to MP eGiving when tapping Give.
- Fixed Group Chat notification navigation and Android login/display issues.

### [April 2024](./april-2024.md)
- April 2024
- Two-phase release: Phase 1 updated Analytics and Analytics Summaries schema, added the Allow Fastpass field on Events, and introduced a Bible Books table with 66 books.
- Phase 2 (app store): FastPass now displays Event Title alongside Start Time and Group Name; Month filter added to Events; Life Stage and Group Focus filters added to Groups.
- Light/dark mode logo support added to the dashboard logo recipe and the Campus/Parish Selector.

## Related sections

PocketPlatform release notes cover only the mobile app. For changes to the underlying MinistryPlatform database and administration tools, see the Platform Release Notes section. For updates to the Connect Suite applications (Group Connect, Volunteer Connect, Care Connect, Need Connect) that PocketPlatform links into, see the Connect Suite Release Notes section. Widget-specific improvements are documented in the Widgets Release Notes section.
