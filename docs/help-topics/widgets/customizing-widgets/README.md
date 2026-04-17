---
title: "Customizing Widgets"
description: "Reference and walkthrough pages explaining how to apply custom CSS stylesheets to MinistryPlatform widgets."
section: "help-topics"
path: "docs/help-topics/widgets/customizing-widgets"
type: "section-index"
page_count: 2
source: MinistryPlatform Help Center (ACS Technologies)
---

# Customizing Widgets

Every MinistryPlatform widget supports a `customcss` attribute that accepts a fully qualified URL pointing to a hosted CSS stylesheet. This section covers two pages: the reference page describing the attribute and its accepted values, and a step-by-step walkthrough showing how to identify the correct CSS class selectors, author a custom stylesheet, host it, and attach it to a widget. Both pages use the My Subscriptions widget as the running example, but the technique applies to any widget.

## Pages

- [Widget Custom Configuration](widget-custom-configuration.md) — Reference page describing the `customcss` attribute, its accepted value format, and a minimal code example showing how to attach a custom stylesheet to the My Subscriptions widget.
- [Widgets Customization Walkthrough](widgets-customization-walkthrough.md) — Step-by-step task showing how to inspect the default stylesheet, compose a custom CSS file (e.g., recoloring buttons via `.mppw-btn`), host the file, and apply it via the `customcss` attribute; also links to a pre-organized CSS template file and the Next Level Widgets webinar.

## Related sections

- `docs/help-topics/widgets` — Parent widgets section with the full widget catalog.
