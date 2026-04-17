---
title: "Group Widgets"
description: "Embeddable web widgets that let church members discover, join, and manage small groups directly from your church website."
section: "help-topics"
path: "docs/help-topics/widgets/group-widgets"
type: "section-index"
page_count: 7
source: MinistryPlatform Help Center (ACS Technologies)
---

# Group Widgets

The Group Widgets set gives churches three coordinated embeddable widgets — Group Finder, Group Details, and My Groups — that cover the full small-group lifecycle on a church website: browsing available groups, viewing details and signing up or inquiring, and reviewing the groups a logged-in member already belongs to. All three widgets pull live data from MinistryPlatform and are embedded via a single shared JavaScript file plus custom HTML elements, with appearance controlled through CSS and Application Labels.

## Key concepts

- **Finder + Details pair**: Group Finder and Group Details must be deployed together and linked via `targeturl` / `returnurl` attributes. The Finder lists eligible groups; selecting one passes the group ID to the Details page.
- **Group eligibility**: A group must have "Available Online" set to Yes, belong to a group type with "Show on Group Finder" enabled, and not be past its end date in order to appear in the Finder or Details widgets.
- **Authentication boundary**: Group Finder accepts anonymous browsing; submitting a sign-up requires login. My Groups requires authentication for all access.
- **Filtering**: The Group Finder supports both attribute filters (baked into the embed code) and URL query-string filters, covering congregation, keyword, group type, life stage, meeting day/time, online status, and more.
- **Notifications**: Default processes (off by default) handle email notifications to group leaders and primary contacts on sign-up and inquiry events; email response templates are configured by Message ID on the Details widget.
- **Cross-campus sharing**: The `COMMON, GlobalCongregationID` configuration setting enables a church-wide congregation so groups can appear across campuses in the Finder.

## Pages

### Group Finder — browsing and discovery

- [Group Finder](group-finder.md) — Overview of the widget, its display sections (name, location, day/time, capacity, start date, description), and the "Suggest a Group" action.
- [Configuring Group Finder](group-finder/configuring-group-finder.md) — Embed code, required and optional attributes (`targeturl`, `countgroupinquiries`, `showfullgroups`, `showfuturegroups`, `showsuggestagroupbutton`), platform-side group configuration, congregation and group-type setup, and CSS/Application Label customization.
- [Filtering Group Finder](group-finder/filtering-group-finder.md) — Attribute filters (embedded in widget code) and URL query-string filters for congregation, keyword, ministry, neighborhood, group focus/type, life stage, meeting days/times, and online status; advanced multi-value filter syntax.

### Group Details — sign-up and inquiry

- [Group Details](group-details.md) — Overview of the detail view (name, description, capacity, leaders, location with embedded map, family-member sign-up selector) and the "Contact This Group" and "Sign Up For This Group" actions.
- [Configuring Group Details](group-details/configuring-group-details.md) — Embed code, required attribute (`returnurl`), optional attributes for inquiry/sign-up/leader email templates, full-address display, hiding contact or sign-up tabs, platform group criteria, message-template setup, and CSS/Application Label customization.

### My Groups — member self-service

- [My Groups](my-groups.md) — Overview of the authenticated widget showing a member's current groups (name, location, description, schedule, start date) with Group Connect / Volunteer Connect buttons and online/leader badges.
- [Configuring My Groups](my-groups/configuring-my-groups.md) — Embed code, `hidegrouplife` optional attribute, platform criteria for group display (active participation, Available Online, end date), image guidelines, and CSS/Application Label customization.

## Typical workflows

**Set up Group Finder + Group Details for the first time**
1. Add the shared `MPWidgets.js` script to your site.
2. Configure group records in MinistryPlatform (Available Online = Yes, group type Show on Group Finder = Yes, default role set).
3. Embed `<mpp-group-finder targeturl="/group-details">` on your groups page.
4. Embed `<mpp-group-details returnurl="/groups">` on your group-details page.
5. Optionally enable default processes for sign-up and inquiry notifications.

**Pre-filter the Finder for a specific campus or ministry**
Add attribute filters to the embed code (e.g., `congregationid="2"`) or append URL query-string parameters (e.g., `?grouptypeid=3&meetingtimes=evening`) to a shared link.

**Let members view and access their groups**
Embed `<mpp-my-groups>` on an authenticated page (behind the Login widget) so members can see their active groups and jump into Group Connect or Volunteer Connect without re-authenticating.

## Related sections

- `docs/help-topics/widgets/` — Parent widgets section, including the quick-start guide, Widget Configurator, and shared script setup.
- `docs/help-topics/platform/groups/` — Core Groups data model, group types, group roles, and participant records that power these widgets.
- `docs/help-topics/connect-suite/` — Group Connect and Volunteer Connect, which integrate with the My Groups widget.
