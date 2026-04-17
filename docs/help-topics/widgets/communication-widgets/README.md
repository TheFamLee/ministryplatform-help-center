---
title: "Communication Widgets"
description: "Embeddable MinistryPlatform widgets that let church members submit forms, manage email subscriptions, view content feeds, and send prayer requests directly from a church website."
section: "help-topics"
path: "docs/help-topics/widgets/communication-widgets"
type: "section-index"
page_count: 6
source: MinistryPlatform Help Center (ACS Technologies)
---

# Communication Widgets

Communication Widgets are embeddable components that churches place on their public websites to facilitate two-way communication between the church and its members. They connect website visitors directly to MinistryPlatform records — creating form responses, subscription records, and prayer and feedback entries — without requiring staff to manually transfer data. Widgets in this section cover the full communication lifecycle: broadcasting content via RSS feeds, collecting input through custom forms and prayer requests, and giving members full control over their publication subscriptions.

## Key concepts

- **Publications** — Several widgets (RSS Feeds, Subscribe to Publication, My Subscriptions, One-Click Unsubscribe) are built around MP publications. A publication is a named mailing list; members subscribe to it and receive associated messages.
- **Email verification** — Subscribe to Publication and Prayer & Feedback use a two-step email-verification flow to confirm identity before creating MP records, preventing duplicate or fraudulent submissions.
- **Login vs. guest access** — Most widgets support both logged-in and anonymous visitors. Logged-in users benefit from autofilled contact and address data; anonymous submissions are matched to existing contacts or assigned to the default contact after verification.
- **Optional attributes** — Widget behavior (available feedback types, whether a My Subscriptions button appears, which form is displayed) is controlled by optional attributes set during widget configuration rather than hard-coded logic.
- **Conditional logic** — The Custom Form Widget supports field-level conditional logic, showing or hiding fields based on a respondent's prior answers.

## Pages

### Content delivery

- [RSS Feeds](rss-feeds.md) — Display a scrolling stream of publication messages (announcements, devotionals) on any web page; messages are sorted by start date and can have expiration dates.

### Form-based input

- [Custom Form Widget](custom-form-widget.md) — Embed any MP custom form on your website; supports contact and address autofill, file upload, conditional field logic, and a configurable post-submit message.
- [Prayer & Feedback](prayer--feedback.md) — Let visitors submit prayer requests, praise reports, or comments with optional confidentiality; submissions are verified by email before an MP record is created.

### Subscription management

- [Subscribe to Publication](subscribe-to-publication.md) — Allow anyone (logged in or not) to sign up for a single publication through a two-step email-verification flow.
- [My Subscriptions](my-subscriptions.md) — Give logged-in members a self-service panel to view and update all of their current publication subscriptions in one place.
- [One-Click Unsubscribe](one-click-unsubscribe.md) — Process unsubscribes and bulk-email opt-outs from a link in any email; includes an undo option and requires no login.

## Typical workflows

**Setting up a new publication and connecting it to the website**
1. Create a publication record in MP (Communications > Publications).
2. Embed the Subscribe to Publication widget on the church website, pointing it to the new publication.
3. Add the RSS Feeds widget to display associated messages.
4. Add the My Subscriptions widget to a member portal page so subscribers can self-manage.
5. Configure One-Click Unsubscribe and include the opt-out link in outgoing publication emails.

**Collecting prayer requests online**
1. Configure the Prayer & Feedback widget with the desired feedback types via optional attributes.
2. Embed the widget on the church website.
3. Visitors submit a request; they receive a verification email and click the link to confirm.
4. MP creates a Prayer and Feedback record linked to the matched (or newly created) contact.

## Related sections

- `docs/help-topics/widgets` — Parent section covering all MP widget types.
- `docs/help-topics/platform/communications/messages/publications` — Platform-side publication and message management that powers RSS Feeds and subscription widgets.
- `docs/help-topics/platform/communications/custom-forms` — Creating and managing the custom forms surfaced by the Custom Form Widget.
- `docs/help-topics/platform/care/prayer--feedback` — Platform records and workflows associated with Prayer & Feedback submissions.
