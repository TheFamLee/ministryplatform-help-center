---
title: "Event Widgets"
description: "Embeddable MinistryPlatform widgets that enable website visitors to browse events, register, pay, manage invoices, and plan a first-time visit."
section: "help-topics"
path: "docs/help-topics/widgets/event-widgets"
type: "section-index"
page_count: 5
source: MinistryPlatform Help Center (ACS Technologies)
---

# Event Widgets

The Event Widgets collection provides a set of embeddable, public-facing widgets that connect a church's website directly to MinistryPlatform data. Visitors can discover upcoming events, complete registrations (free or paid), pay outstanding balances through a third-party payment vendor, review their invoice history, and — for first-time guests — fill out a pre-visit form. Each widget is designed to hand off seamlessly to the next, forming a coherent end-to-end flow from event discovery through checkout.

## Key concepts

- **Widget chaining** — The widgets are designed to work together: Event Finder launches Event Details & Registration, which leads to Invoice Details & Payment; My Invoices also links back to Invoice Details & Payment for outstanding balances.
- **Event visibility** — Events surface in the finder based on their Visibility field (Public vs. Staff Only) and whether they are marked as available online. Featured events have an extended display window (360 days vs. 120 days).
- **Third-party payment vendor** — Paid event registration requires integration with an ACS Technologies verified payment vendor. The Invoice Details & Payment widget handles checkout through that vendor.
- **Dynamic fields** — Event Details & Registration renders fields based on what was populated on the event record (location, map, building/room, custom form, product option prices, etc.).
- **Abandoned invoice cleanup** — An automated process cancels unpaid invoices and releases participant spots one hour after invoice creation.
- **Record creation** — Registration actions create or update event participant, invoice, invoice detail, payment, form response, and group participant records in MinistryPlatform automatically.

## Pages

### Event discovery

- [Event Finder](./event-finder.md) — Browsable, filterable list of online events sorted by date; supports keyword search, congregation sharing, pre-filtering by URL parameters, and limiting occurrences for recurring series.

### Event detail and registration

- [Event Details & Registration](./event-details--registration.md) — Displays full event information (date/time, location map, contact, meeting instructions) and provides the registration form for free and paid events, including minor registration and custom forms.

### Checkout and invoice management

- [Invoice Details & Payment](./invoice-details--payment.md) — Checkout widget that lets registrants review their order, make last-minute changes, and pay through a third-party vendor; handles abandoned-invoice cleanup automatically.
- [My Invoices](./my-invoices.md) — Authenticated widget showing a logged-in user's invoice history (up to 360 days); allows payment of any outstanding balance and, for heads of household, shows invoices for all household members.

### Visitor engagement

- [Plan Your Visit](./plan-your-visit.md) — Two-step pre-visit form for first-time guests that collects and verifies contact information, captures campus preference and planned visit date, and optionally pre-registers children into age or grade groups.

## Typical workflows

**Standard event registration (paid)**
1. Visitor finds an event in the **Event Finder** widget.
2. Visitor clicks "See Details" to open **Event Details & Registration**, fills out the form, and clicks "Register and Checkout."
3. **Invoice Details & Payment** opens; visitor reviews the order and clicks "Pay Now" to complete payment through the configured vendor.
4. Confirmation displays; MinistryPlatform records are created automatically.

**Returning user pays outstanding balance**
1. Logged-in user opens the **My Invoices** widget and locates an invoice with a remaining balance.
2. User clicks "Pay Now" to open **Invoice Details & Payment** and completes payment.

**First-time guest pre-registration**
1. Guest opens the **Plan Your Visit** widget, submits name and email, and verifies via the emailed link.
2. Guest completes the main form (campus, visit date, household members) and submits.
3. MinistryPlatform creates or updates contact, participant, milestone, and group participant records; campus contact is notified if configured.

## Related sections

- [Widgets](../README.md) — Parent section covering all MinistryPlatform widget types.
- [Event Management](../../platform/events/event-management.md) — Creating and configuring events in MinistryPlatform, which drive the data displayed by these widgets.
- [Invoices](../../platform/contributions/invoices.md) — Invoice records created and managed through the registration and payment widgets.
- [Payments](../../platform/contributions/payments.md) — Payment records and third-party vendor integration details.
