---
title: "PocketPlatform App Manager"
description: "Self-service tools inside MinistryPlatform that let administrators edit their app's colors, navigation, and dashboard recipes without submitting a recompile request."
section: "help-topics"
path: "docs/help-topics/pocketplatform/pocketplatform-app-manager"
type: "section-index"
page_count: 5
source: MinistryPlatform Help Center (ACS Technologies)
---

# PocketPlatform App Manager

The PocketPlatform App Manager is a browser-based tool accessible directly from the MinistryPlatform Bookmarks menu. It gives administrators with the appropriate security role the ability to make real-time changes to their app's appearance, navigation structure, and dashboard content — without filing a support ticket or waiting for a recompile. Color changes propagate to the live app within 15 minutes; dashboard recipe changes appear within 5 minutes. This section documents all four editing areas available in the App Manager.

## Key concepts

- **PocketPlatform App Manager security role** — Required for all tasks in this section; assigned in MinistryPlatform by a system administrator.
- **API-driven dashboard** — The dashboard architecture required for self-service recipe editing. Organizations still on the Stored Procedure dashboard can edit navigation but not recipes; contact Support to migrate.
- **Recipe** — A pre-built dashboard content block (e.g., Announcements, Events, Sermons, Update App) that pulls data from MinistryPlatform and renders it in the app.
- **Audience / Language filters** — Criteria used to show or hide dashboard recipes to specific user segments without changing the underlying recipe configuration.

## Pages

### Appearance

- [Edit Your App Colors](edit-your-app-colors.md) — Set hex color values for Primary Brand, Dark Brand, Light Brand, and Button colors; a live preview pane shows how the combination will look across app elements including tabs, icons, buttons, and notification bars.

### Navigation

- [Edit Your App Navigation](edit-your-app-navigation.md) — Configure the main app navigation (tab bar or drawer), including which screens appear, their icons, and their labels; controls what all users see when they open the app.
- [Edit Your User Navigation](edit-your-user-navigation.md) — Configure the navigation items available to authenticated (logged-in) users, separate from the general app navigation.

### Dashboard content

- [Edit Your App Dashboard](edit-your-app-dashboard.md) — Add, reorder, configure, and remove dashboard recipes and layout elements (text, graphics, buttons) using a drag-and-drop preview pane; requires the API-driven dashboard.
- [Filter Content on Your App Dashboard](filter-content-on-your-app-dashboard.md) — Control which recipes are visible to specific users based on audience membership, device language, scheduled date ranges, or other criteria.

## Typical workflows

**Updating brand colors after a church rebrand**
1. Open the App Manager from the MinistryPlatform Bookmarks menu.
2. Click Edit App Colors and enter new hex values for each color slot.
3. Use the preview pane to confirm contrast and accessibility compliance before saving.
4. Changes appear in the live app within 15 minutes (users may need to close and reopen the app).

**Adding a seasonal dashboard recipe**
1. Click Edit Dashboard Recipes in the App Manager.
2. Drag the desired recipe from the left panel into the preview pane at the desired position.
3. Configure the recipe settings and click Apply, then Save.
4. Use Filter Content to restrict the recipe to a specific audience or date range if needed.

## Related sections

- [Your App](../your-app/README.md) — Branding assets, recompile requests, and lifecycle management for the compiled app binary.
- [Dashboard](../dashboard/README.md) — Full reference for available dashboard recipes and in-app content types.
