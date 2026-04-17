---
title: "Check-In Suite"
description: "Check-In Suite is MinistryPlatform's standalone web application for family and event check-in, covering self-service kiosks, a classroom management display, an administrative console, label/name-tag design, print services, and hardware setup."
section: "help-topics"
path: "docs/help-topics/check-in-suite"
type: "section-index"
page_count: 57
source: MinistryPlatform Help Center (ACS Technologies)
---

# Check-In Suite

Check-In Suite is MinistryPlatform's purpose-built check-in application, accessed at `https://[your-domain]/checkin`. It is a browser-based, responsive application organized into three functional areas: the **Check-In Kiosk** (self-service or attended family check-in with automatic name-tag printing), the **Classroom Manager** (a heads-up dashboard for teachers and group leaders showing who is present), and the **Admin Console** (configuration of themes, label sets, printer mappings, and device monitoring). All attendance data written by Check-In Suite flows back in real time to the MinistryPlatform database, where it is available for reporting and follow-up.

Setting up Check-In Suite requires coordination across four layers: system-wide configuration (security roles, platform settings, events/groups/rooms), physical station setup (hardware, Print Service installation on Windows, printer configuration), admin-console customization (kiosk themes and label sets), and day-of kiosk operation (search, check-in, guest handling, and classroom monitoring). The Print Service must be installed on a Windows machine; the kiosk itself can run on any current Chrome, Firefox, Edge, or Safari browser, including iPads and tablets.

## Key concepts

- **Three modes** — Check-In Kiosk, Classroom Manager, and Admin Console are selected from the Home screen after login; each requires its own security role.
- **Security roles** — Five built-in roles (Check In Configurator, Check In Administrator, Check In Classrooms, Check In Attended, Check In Unattended) control access; do not modify them.
- **Attended vs. Unattended mode** — Attended mode allows staff to add/edit families and check in guests; Unattended mode is self-service and can be temporarily unlocked with an attendant password.
- **Label sets** — Collections of name-tag templates organized by label type (Summary, Group Participant, Group Leader, Group Servant, No-Group/RSVP); groups are mapped to specific labels to control which tag prints for each participant.
- **Label design tokens** — Merge fields (tokens) inserted into label layouts pull live data such as participant name, security code, group, room, and event options from MinistryPlatform.
- **Kiosk themes** — Visual branding applied to unattended kiosk screens (background, colors, logo, font size, search instruction text); five pre-loaded themes ship with Check-In Suite.
- **Print Service** — A Windows service that must be installed locally or on a remote machine to enable label printing; kiosk-clock synchronization is required for Print Service to operate.
- **Pre-Check / QR code** — Households can pre-select check-ins via PocketPlatform or Online Giving; scanning the resulting QR code at any kiosk completes all selected check-ins and prints labels in one step.
- **Congregation and event filtering** — The Home screen lets each station scope to a specific congregation and select individual events or all events for one or more ministries.
- **Classroom Manager participant dashboard** — Displays all active participants in groups associated with the selected event and supports allergy/care-note visibility and real-time attendance tracking.
- **Cache refresh** — A header icon on the Home screen refreshes event, group, participant, and configuration data without requiring a full logout/login.
- **Data integrity dependency** — Duplicate contacts, split households, or improperly inactivated records surface as check-in problems; clean MP data is a prerequisite for reliable check-in.

## Pages

### Getting started and access

- [Access the Check-In Suite](access-the-check-in-suite.md) — Log-in URL format, security role requirements, virtual keyboard option, and session duration (72 hours).
- [Check-In Suite Home](check-in-suite-home.md) — Home screen configuration: congregation filter, event selection, attendant password, machine name, language, and time-sync guidance.
- [Check-In Suite FAQ](check-in-suite-faq.md) — Answers to 19 common questions covering browsers, iPad use, printing, modes, label troubleshooting, and language overrides.

### System-wide setup

- [Check-In System-Wide Setup](check-in-system-wide-setup.md) — Overview of all setup steps: security roles, configuration settings, station setup, printer mapping, themes, name-tag templates, events/groups/rooms, and data integrity.
- [Check-In Suite Settings](check-in-system-wide-setup/check-in-suite-settings.md) — Platform configuration settings that control Check-In Suite behavior (early check-in timing, ID card behavior, search options, and more).
- [Configure Events](check-in-system-wide-setup/configure-events.md) — Event-level settings required for check-in (early check-in period, room assignments, and event participant statuses).
- [Configure Groups](check-in-system-wide-setup/configure-groups.md) — Group settings needed to associate participants with rooms and determine which label type prints.
- [Configure Rooms](check-in-system-wide-setup/configure-rooms.md) — Room capacity and assignment configuration used by the kiosk and Classroom Manager.

### Admin Console

- [Access the Admin Console](admin-console/access-the-admin-console.md) — How to reach the Admin Console from the Check-In Suite Home screen.
- [Group/Room Overview](admin-console/grouproom-overview.md) — Snapshot of group attendance counts and room capacity for an active event.
- [Station/Device Overview](admin-console/stationdevice-overview.md) — List of all active check-in stations (machine names, last-seen time, and version) visible from the Admin Console.
- [Printer Mappings](admin-console/printer-mappings.md) — Map printers to rooms so kiosks print to the correct remote printer automatically.

### Kiosk themes

- [Kiosk Themes](admin-console/kiosk-themes.md) — Overview of theme behavior, font-size guidance for tablets, and notes on what screens are themed.
- [Add a Kiosk Theme](admin-console/kiosk-themes/add-a-kiosk-theme.md) — Create a new theme with custom background, colors, logo, and search instructions.
- [Edit a Kiosk Theme](admin-console/kiosk-themes/edit-a-kiosk-theme.md) — Modify an existing theme's visual properties.
- [Edit Kiosk Search Text](admin-console/kiosk-themes/edit-kiosk-search-text.md) — Override the search instruction text displayed on the kiosk search screen within a theme.
- [Kiosk Button Functions](admin-console/kiosk-themes/kiosk-button-functions.md) — Reference for the configurable button actions available in a kiosk theme.
- [Delete a Kiosk Theme](admin-console/kiosk-themes/delete-a-kiosk-theme.md) — Remove a theme that is no longer needed.
- [Upload Kiosk Themes](admin-console/kiosk-themes/upload-kiosk-themes.md) — Restore a previously downloaded theme ZIP file.
- [Download Kiosk Themes](admin-console/kiosk-themes/download-kiosk-themes.md) — Export themes as a backup ZIP file.

### Label sets and name-tag design

- [Label Sets (Name Tags)](admin-console/label-sets-name-tags.md) — Overview of the five label types, multi-label-set support, group mapping rules, and pre-loaded sets.
- [Add a Label Set](admin-console/label-sets-name-tags/add-a-label-set.md) — Create a new label set from scratch in the Admin Console.
- [Edit a Label Set](admin-console/label-sets-name-tags/edit-a-label-set.md) — Modify labels within an existing set.
- [Copy an Existing Label Set](admin-console/label-sets-name-tags/copy-an-existing-label-set.md) — Duplicate a label set as the basis for a new one.
- [Delete a Label From a Label Set](admin-console/label-sets-name-tags/delete-a-label-from-a-label-set.md) — Remove a single label from a set.
- [Delete All Labels in a Set](admin-console/label-sets-name-tags/delete-all-labels-in-a-set.md) — Clear all labels from a set at once.
- [Download Label Sets](admin-console/label-sets-name-tags/download-label-sets.md) — Export label sets as a backup ZIP file.
- [Upload Label Sets](admin-console/label-sets-name-tags/upload-label-sets.md) — Restore a previously downloaded label set ZIP file.
- [Map Groups to Labels](admin-console/label-sets-name-tags/map-groups-to-labels.md) — Associate specific groups with specific labels so that only participants in those groups receive that label.
- [Label Design](admin-console/label-sets-name-tags/label-design.md) — Layout editor reference: repeating sections, image embedding, and available token categories.
- [Tokens for Label Design](admin-console/label-sets-name-tags/label-design/tokens-for-label-design.md) — Full reference of merge tokens (participant, household, event, group, room, security code, option) for use in label layouts.
- [Configure the Security Summary Label](admin-console/label-sets-name-tags/label-design/configure-the-security-summary-label.md) — Set up the single summary label that prints for a guardian when children receive secure (security-code) labels.
- [Set an Attribute Icon](admin-console/label-sets-name-tags/label-design/set-an-attribute-icon.md) — Display participant attribute icons (such as allergy indicators) on a label.
- [Image Optimization](admin-console/label-sets-name-tags/image-optimization.md) — Tips for reducing image file size and converting to black-and-white bitmaps to improve print speed and reliability.

### Station setup and hardware

- [Station Setup](station-setup.md) — Hardware requirements (RAM, CPU, browser), Windows-only Print Service requirement, and no required minimum screen resolution.
- [Printers](station-setup/printers.md) — Non-exhaustive list of compatible printers and print drivers; notes on Brother printer support changes as of March 2025.
- [Kiosk Setup](station-setup/kiosk-setup.md) — Steps to prepare a physical kiosk station for operation.
- [Configure a Printer](station-setup/configure-a-printer.md) — Instructions for adding and configuring any compatible printer.
- [Configure Print Service](station-setup/configure-print-service.md) — Installation requirements and setup steps for the Windows Print Service.
- [Check-In Setup Troubleshooting](station-setup/check-in-setup-troubleshooting.md) — Common station and print setup problems and their resolutions.

### Search and check-in (kiosk operation)

- [Check-In Kiosk](check-in-kiosk.md) — Overview of kiosk capabilities: real-time attendance, name-tag printing, family editing, and guest check-in.
- [Check-In Options](check-in-kiosk/check-in-options.md) — The check-in choices presented to attendants or self-service users after a family is found.
- [Kiosk Settings](check-in-kiosk/kiosk-settings.md) — Per-station settings including Auto URL generation, ID card behavior, and print options.
- [Add or Edit a Family](check-in-kiosk/add-or-edit-a-family.md) — Attended-mode steps to create or update household and contact information during check-in.
- [Check in a Guest](check-in-kiosk/check-in-a-guest.md) — Add a minimal guest record and print a name tag for a one-time visitor in attended mode.
- [Family & Care Notes](check-in-kiosk/family--care-notes.md) — Log quick care or follow-up notes for a household from the kiosk; notes are saved to the Household Care Log in MinistryPlatform.
- [Search & Check In](search--check-in.md) — Search field options (name, phone, ID, QR pre-check), minimum character requirements, and 30-second idle timeout.
- [Search Results Appearance](search--check-in/search-results-appearance.md) — How results display in attended vs. unattended mode and how to temporarily elevate mode using the attendant password.
- [Event Participants](search--check-in/event-participants.md) — How Event Participant records are created and updated during check-in.
- [Pre-Check Check-In](search--check-in/pre-check-check-in.md) — End-to-end pre-check workflow: household selects check-ins in PocketPlatform or Online Giving, receives a QR code, and scans it at the kiosk.
- [Troubleshooting Pre-Check Check-In](search--check-in/troubleshooting-pre-check-check-in.md) — Common pre-check issues and resolutions.

### Classroom Manager

- [Classroom Manager](classroom-manager.md) — Overview: teacher heads-up display of checked-in participants for a group or event.
- [Configuring Classroom Manager](classroom-manager/configuring-classroom-manager.md) — Setup steps to enable and configure the Classroom Manager view.
- [Participants Dashboard](classroom-manager/participants-dashboard.md) — The main Classroom Manager screen showing present participants, check-in status, and allergy/care indicators.
- [Participant Details](classroom-manager/participant-details.md) — Detail view for an individual participant: care notes, contact info, and check-in/check-out actions.
- [Classroom Manager Use Cases](classroom-manager/classroom-manager-use-cases.md) — Common scenarios and recommended configurations for the Classroom Manager.

### Release notes

- [February 2025](check-in-suite-release-notes/february-2025.md) — Chinese character display fix; Brother printer support policy change; TLS 1.2 browser requirement reminder.

## Typical workflows

**First-time setup:** Assign security roles in MinistryPlatform → configure Check-In Suite Settings → configure events, groups, and rooms → install Print Service on a Windows machine → configure printers → create or edit a kiosk theme → create or edit label sets and map groups to labels → test a station end-to-end.

**Weekly check-in day:** Navigate to `https://[domain]/checkin` → set congregation, event(s), attendant password, and machine name on the Home screen → launch Check-In Kiosk → families search by name, phone, or QR pre-check code → name tags print automatically → staff monitor room counts in Group/Room Overview → teachers use Classroom Manager for their group.

**Guest check-in (attended):** Attendant unlocks attended mode → uses "Add Guest" to enter minimal contact info → system prints a temporary name tag without creating a full household record.

## Related sections

- `docs/help-topics/tools` — Event Rooms & Groups Tool, which complements check-in room and group configuration.
- `docs/help-topics/reports` — Attendance reports that surface Check-In Suite data for analysis and follow-up.
- `docs/help-topics/platform/advanced-users/system-administration/configuration-settings` — Platform-wide configuration settings, including those governing Check-In Suite behavior.
- `docs/help-topics/support--services/services` — Professional Services for custom theme and label set creation.
