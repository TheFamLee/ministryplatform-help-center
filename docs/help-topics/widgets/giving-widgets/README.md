---
title: "Giving Widgets"
description: "Embeddable portal widgets that let congregants make pledges, track their giving history, manage active pledges, and download contribution statements directly from a MinistryPlatform-powered site."
section: "help-topics"
path: "docs/help-topics/widgets/giving-widgets"
type: "section-index"
page_count: 8
source: MinistryPlatform Help Center (ACS Technologies)
---

# Giving Widgets

The Giving Widgets are a set of embeddable MinistryPlatform portal components designed to surface financial giving features to church members online. They cover the full donor journey: committing to a pledge campaign, tracking progress against that pledge, reviewing past donations with visual charts, downloading year-end contribution statements, and managing or canceling active pledges. Most widgets require the user to be authenticated via the Login widget; the Make a Pledge widget is the exception and can accept pledges from unauthenticated visitors, assigning them to a default contact when no match is found.

## Key concepts

- **Authentication requirement** — My Giving, My Pledges, and My Contribution Statements all require the user to be logged in. Make a Pledge can operate anonymously but will match against existing contact records when possible.
- **Pledge campaigns** — Make a Pledge and My Pledges are both tied to MinistryPlatform pledge campaign records, including campaign images, start/end dates, suggested amounts, and approval workflows.
- **Pending pledge approval** — Pledges created via Make a Pledge default to a pending status; the Pending Pledge Approval default process (or a custom process) must be configured to approve them automatically.
- **Statement delivery** — My Contribution Statements lets donors switch between postal mail and email/online delivery, updating the Stmt Method field on their donor record in real time.
- **Soft credits** — My Giving can optionally display soft credit donations alongside direct donations when the donor has at least one soft credit on record.

## Pages

### Make a Pledge

Pages for creating and configuring the pledge intake widget tied to a specific campaign.

- [Make a Pledge Widget](make-a-pledge-widget.md) — Overview of the widget's sections, fields, date logic, and how pledges are created and assigned.
- [Configuring Make a Pledge](make-a-pledge-widget/configuring-make-a-pledge.md) — Platform and widget setup steps for the Make a Pledge widget.

### My Giving

Pages for the authenticated giving-history widget with charts and donation detail.

- [My Giving](my-giving.md) — Overview of the widget's total giving, by-month and by-program charts, donation list, and soft credit toggle.
- [Configuring My Giving](my-giving/configuring-my-giving.md) — Setup steps for the My Giving widget.

### My Pledges

Pages for the authenticated pledge-management widget.

- [My Pledges](my-pledges.md) — Overview of the widget's pledge list, status badges, progress bar, and cancel-pledge action.
- [Configuring My Pledges](my-pledges/configuring-my-pledges.md) — Setup steps for the My Pledges widget.

### My Contribution Statements

Pages for the authenticated statement-download and delivery-preference widget.

- [My Contribution Statements](my-contribution-statements.md) — Overview of the widget's year selector, PDF download action, and Go Paperless toggle.
- [Configuring My Contribution Statements](my-contribution-statements/configuring-my-contribution-statements.md) — Setup steps for the My Contribution Statements widget.

## Typical workflows

1. **Set up online pledge intake** — Create a pledge campaign in MinistryPlatform, configure the Make a Pledge widget with the campaign ID and any suggested amounts, then embed it on your portal page. Review pending pledges in MinistryPlatform and configure the Pending Pledge Approval process to auto-approve as needed.
2. **Let donors review their giving** — Embed the My Giving widget on an authenticated portal page so members can see year-to-date totals, monthly and program charts, and individual donation details including soft credits.
3. **Enable self-service pledge management** — Add the My Pledges widget to the portal so members can track progress toward campaign pledges and cancel active pledges if permitted.
4. **Provide year-end statements online** — Embed My Contribution Statements so donors can download PDF statements for the current and up to four prior years and opt into paperless delivery.

## Related sections

- [Widgets](../README.md) — Parent index for all MinistryPlatform portal widgets.
- [User Widgets](../user-widgets/README.md) — Includes the Login widget required for authenticated giving widgets.
- [Contributions](../../platform/contributions/README.md) — Platform-side documentation for pledge campaigns, donors, donor statements, and batching.
