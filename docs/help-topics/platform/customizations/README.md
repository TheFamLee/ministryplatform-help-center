---
title: "Customizations"
description: "Documentation for tailoring MinistryPlatform to your church's needs through views, charts, record facts, record insights, audiences, and deeper platform extensions such as custom pages, fields, SQL-based reports, and external integrations."
section: "help-topics"
path: "docs/help-topics/platform/customizations"
type: "section-index"
page_count: 91
source: MinistryPlatform Help Center (ACS Technologies)
---

# Customizations

This section covers every supported method for adapting MinistryPlatform to your organization without breaking upgrades. Topics range from everyday user-facing tools — filtered views, visual dashboards, record facts, and contact audiences — to administrator-level changes such as building new pages, editing fields, writing SQL, authoring SSRS reports, configuring external authentication, and wiring up webhooks or Power Automate flows.

The audience varies by topic. Regular staff primarily use views and record facts. Single Point of Contact (SPoC) administrators extend pages, manage system lookups, and deploy custom reports. Developers interact with the open-architecture database and API.

## Key Concepts

- **Views** — Saved SQL queries that filter and display records on a page. Can be personal, shared with a user group, or system-wide. Support custom columns, SQL criteria, tokens, and sub-page variants.
- **Charts** — View-backed visualizations attached to any page. Users add charts to personal dashboards; SPoCs create and assign them. Support KPIs, multi-series, trend lines, and drill-down.
- **Record Facts** — Curated data summaries shown at the top of a record or in list layout. Pull information from related tables across multiple records and support visual styling via View Rules.
- **Record Insights** — Page-level panels (image, map, multi-map, chart, text/token) displayed on the General tab of a record. Mobile-friendly and dynamically hidden when not applicable.
- **Audiences** — Dynamic (or static) lists of Contacts built from complex criteria spanning multiple tables. Richer than views; used for targeted communication, inactivation workflows, and more.
- **Pages & Fields** — SPoCs can create new pages, filtered pages, and SQL Server view-based pages; edit field labels, add custom fields, and customize page icons.
- **Sub-Pages (Tabs)** — Configurable tabs on records, including many-to-many relationships and filter keys.
- **System Lookups & Application Labels** — Manage dropdown values and rename UI text throughout the platform without code changes.
- **SQL & Databases** — MinistryPlatform uses SQL Server. This section teaches beginner through advanced SQL, database relationships, primary/foreign keys, tokens, and SQL functions for use in views, charts, and reports.
- **Custom Reports (SSRS)** — Build, author, and deploy SQL Server Reporting Services reports; configure subscriptions and make reports available inside the platform.
- **External Login Authentication** — Configure identity providers (Google, Facebook, Microsoft Entra ID/Azure AD, Windows Authentication) for member login.
- **Webhooks & Power Automate** — Trigger external systems from platform events via webhooks or connect workflows through Microsoft Power Automate.

## Pages

### Views

- [Views](views.md) — General overview of page views, personal/shared/system view types, In/Not In toggle, and limitations.
- [Create a Page View](views/create-a-page-view.md) — Step-by-step instructions and field definitions for adding a page view.
- [Personal Views (Advanced Search)](views/personal-views-advanced-search.md) — Overview of user-owned views created through the Advanced Search tool.
- [Create a New Personal View](views/personal-views-advanced-search/create-a-new-personal-view.md) — Instructions to add a personal view on any page.
- [Create a Personal View From an Existing View](views/personal-views-advanced-search/create-a-personal-view-from-an-existing-view.md) — Copy an existing view as the starting point for a new one.
- [Copy a Personal View](views/personal-views-advanced-search/copy-a-personal-view.md) — Duplicate a personal view to avoid starting from scratch.
- [Delete a Personal View](views/personal-views-advanced-search/delete-a-personal-view.md) — Remove a personal view from the dropdown list.
- [Editing Complex Views](views/personal-views-advanced-search/editing-complex-views.md) — Add fields, handle permissions, and write complex SQL comparisons in advanced views.
- [System Views](views/system-views.md) — Overview of system-wide page views and sub-page views visible to all users.
- [Copy a Shared or System View](views/system-views/copy-a-shared-or-system-view.md) — Duplicate a shared or system view as a starting point.
- [Copy a View to a Different User](views/system-views/copy-a-view-to-a-different-user.md) — SPoC task to reassign view ownership to another user.
- [Copy Fields into a View](views/system-views/copy-fields-into-a-view.md) — Copy field definitions from one view into another.
- [Copy Fields to Pages Page](views/system-views/copy-fields-to-pages-page.md) — Transfer fields from a view to the Pages configuration.
- [Set a Default Page View](views/system-views/set-a-default-page-view.md) — Designate a specific view as the default for a page.
- [Share a View](views/share-a-view.md) — Share a view with a user group or promote it to a system view.
- [View Filters](views/view-filters.md) — Reference links for filtering views using SQL.
- [View Permissions](views/view-permissions.md) — Permissions required to see and use personal, shared, and system views.
- [Sub-Page Views](views/sub-page-views.md) — Create and configure views on record tabs (sub-pages).
- [Create a View for Default Contact Records](views/create-a-view-for-default-contact-records.md) — Build a view to surface records assigned to the default contact.
- [View Examples](views/view-examples.md) — Ready-to-use and starter view examples.
- [Advanced Techniques for Views](views/advanced-techniques-for-views.md) — Custom SQL, tokens, and advanced SQL functions in views.
- [Best Practices for Views](views/best-practices-for-views.md) — Tips for keeping views performant and maintainable.

### Charts & Dashboards

- [Charts](charts.md) — Overview of page and dashboard charts, default charts, and technical considerations (SQL support, label formatting, KPIs).
- [Create a Chart](charts/create-a-chart.md) — Steps to build a new chart on any page.
- [Page Charts](charts/page-charts.md) — Charts attached to a specific platform page.
- [Dashboard Charts](charts/dashboard-charts.md) — Adding and arranging charts on a personal dashboard.
- [Assign a User Chart](charts/assign-a-user-chart.md) — SPoC task to assign a chart directly to a user.
- [Change Chart Colors](charts/change-chart-colors.md) — Adjust color schemes on charts if you have the appropriate permission.
- [Charts Drill-down](charts/charts-drill-down.md) — Navigate from a chart data point to the underlying records.
- [Multi-Series & Trend Lines](charts/multi-series--trend-lines.md) — Configure charts with multiple data series and trend line overlays.
- [Working With KPIs](charts/working-with-kpis.md) — Set up key performance indicator chart types.

### Record Facts & View Rules

- [Record Facts](record-facts.md) — Overview of curated data summaries shown in list layout and at the top of records.
- [Create Record Facts](record-facts/create-record-facts.md) — Build a Facts View and configure View Rules to create record facts.
- [Advanced Record Facts](record-facts/advanced-record-facts.md) — Tips, tricks, and actionable phone/email configurations.
- [View Rules](record-facts/view-rules.md) — Style record facts and apply conditional formatting to any grid view.
- [Record Facts Examples](record-facts/record-facts-examples.md) — Sample record fact configurations to reference or adapt.
- [View Rules Examples](record-facts/view-rules-examples.md) — Sample View Rules configurations.

### Record Insights

- [Record Insights](record-insights.md) — Overview of the six insight types and configuration principles.
- [Chart](record-insights/chart.md) — View-backed chart displayed on a record's General tab.
- [Image Collection](record-insights/image-collection.md) — Display a collection of images from a sub-page view.
- [Single Image](record-insights/single-image.md) — Show a single image linked to a record.
- [Map](record-insights/map.md) — Display a single address or location on a map.
- [Multi Map](record-insights/multi-map.md) — Plot multiple locations from a view on one map.
- [Text & Tokens](record-insights/text--tokens.md) — HTML-based text insight with token substitution and navigation links.

### Audiences

- [Audiences](audiences.md) — Create dynamic or static Contact lists from complex multi-table criteria for targeted communication and bulk operations.

### Pages & Fields

- [Pages](extending-the-platform/pages.md) — Everything about customizing pages: the page record, fields, icons, filtered pages, and sub-pages.
- [The Page Record](extending-the-platform/pages/the-page-record.md) — Field-by-field reference for a Page record.
- [Do I Need a New Page?](extending-the-platform/pages/do-i-need-a-new-page.md) — Decision guide and data structure considerations before creating a page.
- [Creating a New Page](extending-the-platform/pages/creating-a-new-page.md) — Steps to add a custom page to the platform.
- [Custom Fields](extending-the-platform/pages/custom-fields.md) — Add custom columns to existing database tables without impacting upgrades.
- [Editing Fields](extending-the-platform/pages/editing-fields.md) — Rename fields, edit the default field list, and set a record's friendly name.
- [Filtered Pages](extending-the-platform/pages/filtered-pages.md) — Create pages that pre-filter records based on a fixed SQL clause.
- [Customize Page Icons](extending-the-platform/pages/customize-page-icons.md) — Change the icon displayed for a page in the navigation.
- [Sub Pages (Tabs)](extending-the-platform/sub-pages-tabs.md) — Configure tabs on records, filter keys, many-to-many relationships, and sub-page permissions.
- [SQL Server View Based Pages](extending-the-platform/sql-server-view-based-pages.md) — Create read-only pages backed by a SQL Server view rather than a direct table.

### System Configuration

- [Extending the Platform](extending-the-platform.md) — Top-level overview of all platform extension options (pages, views, reports, API, open database).
- [System Setup Section](extending-the-platform/system-setup-section.md) — Customize dropdowns, add pages, and manage critical system configurations.
- [System Lookups](extending-the-platform/system-lookups.md) — Manage predefined values for system menus and dropdown fields.
- [Application Labels](extending-the-platform/application-labels.md) — Rename UI labels in English or other languages; includes a field reference.
- [Label Customization Checklist](extending-the-platform/label-customization-checklist.md) — All locations to update when renaming a label throughout the platform.
- [Default Field Values](extending-the-platform/default-field-values.md) — Set default values for non-required fields on new records.
- [Table Lookup Convention](extending-the-platform/table-lookup-convention.md) — How MinistryPlatform maps table relationships to simplify SQL queries.
- [Extending the Platform FAQ](extending-the-platform/extending-the-platform-faq.md) — Common questions on database modifications, system lookups, page renaming, and reports.

### SQL & Databases

- [SQL & Databases](extending-the-platform/sql--databases.md) — Hub for all SQL reference content.
- [Database Relationships](extending-the-platform/sql--databases/database-relationships.md) — Relational database concepts as they apply to MinistryPlatform.
- [Primary & Foreign Keys](extending-the-platform/sql--databases/primary--foreign-keys.md) — Definitions and where to find keys in the platform.
- [SQL Terminology](extending-the-platform/sql--databases/sql-terminology.md) — Glossary of common SQL terms.
- [Beginner SQL](extending-the-platform/sql--databases/beginner-sql.md) — Introduction to SQL using the Advanced Search tool as a starting point.
- [Intermediate SQL](extending-the-platform/sql--databases/intermediate-sql.md) — ORDER BY, AND, OR, and additional intermediate techniques.
- [Advanced SQL](extending-the-platform/sql--databases/advanced-sql.md) — JOINs, SELECT TOP N, STUFF, DISTINCT, table aliases, and more.
- [SQL Functions](extending-the-platform/sql--databases/sql-functions.md) — Reference list of SQL functions supported in the platform.
- [Tokens for Views](extending-the-platform/sql--databases/tokens-for-views.md) — Placeholder tokens MinistryPlatform substitutes when running a view.
- [SQL Comparisons](extending-the-platform/sql--databases/sql-comparisons.md) — Overview of SQL comparison operators.
- [Basic Comparisons](extending-the-platform/sql--databases/sql-comparisons/basic-comparisons.md) — Standard SQL comparison operators.
- [Complex Comparisons](extending-the-platform/sql--databases/sql-comparisons/complex-comparisons.md) — BETWEEN, IN, and similar advanced comparisons.
- [Wildcard Searches](extending-the-platform/sql--databases/sql-comparisons/wildcard-searches.md) — CONTAINS, STARTS WITH, ENDS WITH, and LIKE patterns.

### Custom Reports (SSRS)

- [Writing Custom Reports](extending-the-platform/writing-custom-reports.md) — Hub for all custom reporting content.
- [Building Custom Reports](extending-the-platform/writing-custom-reports/building-custom-reports.md) — How to design and structure a report from scratch.
- [Report Authoring - SSRS](extending-the-platform/writing-custom-reports/report-authoring---ssrs.md) — Report Builder, Microsoft Visual Studio, and stored procedure authoring.
- [Mobile Reports](extending-the-platform/writing-custom-reports/mobile-reports.md) — Requirements and considerations for reports on mobile devices.
- [Deploy the Report Definition File (RDL)](extending-the-platform/writing-custom-reports/deploying-reports/deploy-the-report-definition-file-rdl.md) — First step to deploy a report: upload the RDL file.
- [Make Reports Available to MinistryPlatform](extending-the-platform/writing-custom-reports/deploying-reports/make-reports-available-to-ministryplatform.md) — Final step to surface a deployed report inside the platform.
- [Subscribe to a Report](extending-the-platform/writing-custom-reports/subscribe-to-a-report.md) — Create a SQL subscription to automate report delivery.

### External Authentication & Integrations

- [External Login Authentication](extending-the-platform/external-login-authentication.md) — Overview of enabling external identity providers for member login.
- [Enable Identity Provider](extending-the-platform/external-login-authentication/enable-identity-provider.md) — Create and configure an identity provider record, including provider-specific values.
- [Google](extending-the-platform/external-login-authentication/google.md) — Configure Google as a login provider.
- [Facebook](extending-the-platform/external-login-authentication/facebook.md) — Configure Facebook as a login provider.
- [Microsoft Entra ID (Azure AD)](extending-the-platform/external-login-authentication/microsoft-entra-id-azure-ad.md) — Configure Microsoft Entra ID (formerly Azure Active Directory) for member login.
- [Windows Authentication](extending-the-platform/external-login-authentication/windows-authentication.md) — Configure Windows Authentication for staff login.
- [Webhooks](extending-the-platform/webhooks.md) — Trigger external systems from platform events; includes field reference and invocation details.
- [Power Automate](extending-the-platform/power-automate.md) — Configure and use Microsoft Power Automate workflows with MinistryPlatform.

## Typical Workflows

**Build a filtered view for a ministry team**
1. Determine criteria (page, filters, columns) using [Do I Need a New Page?](extending-the-platform/pages/do-i-need-a-new-page.md) if scope is uncertain.
2. Create a [Personal View](views/personal-views-advanced-search/create-a-new-personal-view.md) via Advanced Search.
3. Promote to a shared or system view via [Share a View](views/share-a-view.md).

**Add a custom dashboard chart**
1. Write or identify the view to back the chart.
2. [Create a Chart](charts/create-a-chart.md) linked to that page and view.
3. Users add it to their [Dashboard](charts/dashboard-charts.md).

**Configure record facts for a new page**
1. Create a Facts View using SQL.
2. [Create Record Facts](record-facts/create-record-facts.md) referencing that view.
3. Apply [View Rules](record-facts/view-rules.md) for conditional styling.

**Extend the database with a custom page**
1. Add custom columns via [Custom Fields](extending-the-platform/pages/custom-fields.md).
2. Create the page with [Creating a New Page](extending-the-platform/pages/creating-a-new-page.md).
3. Configure sub-pages if needed via [Sub Pages (Tabs)](extending-the-platform/sub-pages-tabs.md).
4. Build views for the new page.

## Related Sections

- `docs/help-topics/platform/advanced-users` — User permissions, security roles, and system administration tasks referenced throughout this section.
- `docs/help-topics/reports` — Pre-built platform reports; custom SSRS report authoring lives here in Customizations.
- `docs/help-topics/platform` — Parent platform section covering navigation, records, and other platform fundamentals.
