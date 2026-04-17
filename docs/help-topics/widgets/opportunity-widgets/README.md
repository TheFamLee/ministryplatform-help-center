---
title: "Opportunity Widgets"
description: "Embeddable widgets that let people browse volunteer opportunities and submit responses directly from a church website."
section: "help-topics"
path: "docs/help-topics/widgets/opportunity-widgets"
type: "section-index"
page_count: 5
source: MinistryPlatform Help Center (ACS Technologies)
---

# Opportunity Widgets

The Opportunity Widgets are a pair of embeddable MinistryPlatform widgets — Opportunity Finder and Opportunity Details — that work together to let site visitors browse available volunteer opportunities and sign up for them without leaving the church website. The Opportunity Finder presents a searchable, filterable list of opportunities pulled from MinistryPlatform; selecting one launches the Opportunity Details view, which shows full information and a response form that creates a record directly in the platform. Both widgets support optional custom forms for collecting additional information and can be pre-filtered by URL parameters to target specific campuses, ministries, or attributes.

## Key concepts

- **Opportunity Finder** — displays opportunities that are marked as available online and currently accepting responses; supports keyword search and filters for campus, ministry, gender, age, frequency, and attribute type.
- **Opportunity Details** — shown after a visitor selects an opportunity; displays title, date, description, primary contact, location, and remaining need, then collects a response via a built-in form (first name, last name, and email or phone are required).
- **Response records** — submitting the Details form creates a Response record in MinistryPlatform; if the opportunity is linked to a group or event, the respondent is added once the Response Result is set to "Placed."
- **Custom forms** — either widget can include a MinistryPlatform custom form to gather extra information; if the form requires login (Force Login = Yes), the visitor is prompted to authenticate before proceeding.
- **Visibility and availability** — an opportunity appears in the Finder only when its visibility level is set correctly, its associated program is current, and Available Online is set to Yes on that program.
- **URL pre-filtering** — the Opportunity Finder URL accepts query parameters to pre-scope results by campus, ministry, attribute, or other criteria, enabling campus-specific or ministry-specific landing pages.

## Pages

- [Opportunity Finder](opportunity-finder.md) — Overview of the Opportunity Finder widget, its sections, display rules, and filter options.
- [Configuring Opportunity Finder](opportunity-finder/configuring-opportunity-finder.md) — Step-by-step setup for the Opportunity Finder widget.
- [Filtering Opportunity Finder](opportunity-finder/filtering-opportunity-finder.md) — Attribute filters, URL filters, and advanced filter options for the Opportunity Finder widget.
- [Opportunity Details](opportunity-details.md) — Overview of the Opportunity Details widget, its sections, actions, and custom form behavior.
- [Configuring Opportunity Details](opportunity-details/configuring-opportunity-details.md) — Step-by-step setup for the Opportunity Details widget.

## Related sections

- [Widgets](../README.md) — Parent section covering all MinistryPlatform embeddable widgets.
- [Opportunities](../../platform/opportunities/) — Platform-side documentation for creating and managing opportunity records and responses.
- [Custom Form Widget](../communication-widgets/custom-form-widget.md) — The standalone custom form widget that can also be embedded within Opportunity widgets.
