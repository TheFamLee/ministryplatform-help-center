---
title: "Communications"
description: "Covers all outreach and internal communication tools in MinistryPlatform, including email and text messaging, publications, custom forms, contact logging, automated notifications, and SendGrid integration."
section: "help-topics"
path: "docs/help-topics/platform/communications"
type: "section-index"
page_count: 53
source: MinistryPlatform Help Center (ACS Technologies)
---

# Communications

MinistryPlatform's Communications section brings together every channel your staff uses to reach congregation members and track pastoral follow-up. The hub is the **New Message Tool**, which composes and sends both emails and texts (via Twilio) directly against your live database, so every message is automatically logged and visible to any authorized user. Surrounding that core are tools for managing mailing lists (Publications), subscription preferences, physical bulk mail, custom web forms, automated item notifications, contact history, and the SendGrid email service integration.

Because all messages are stored in MinistryPlatform rather than a standalone email client, they can carry dynamic merge fields drawn from contact and user records, be controlled by per-user sending quotas, and be reviewed after delivery through extended status tracking (bounced, delivered, opened, clicked, spam reported). Texting capabilities require a Twilio account, and outbound email is recommended to route through SendGrid for improved deliverability and status feedback.

## Key concepts

- **Messages** — Database-backed records that drive both email and SMS delivery; not standalone emails but stored objects that can be scheduled, templated, and audited.
- **New Message Tool** — The in-Platform composer for sending emails and texts; supports templates, snippets, merge fields, images, attachments, and scheduling.
- **Templates** — Reusable message layouts with pre-entered formatting and content, optionally scoped to a specific Platform page.
- **Snippets** — Reusable link elements that can be inserted into message bodies.
- **Publications** — Named subscriber lists (e.g., Church Newsletter, Prayer Updates) used to group contacts for targeted messaging and to manage opt-in/opt-out compliance.
- **Contact Log** — A shared record of visits, calls, and mail sent to any contact, supporting cross-ministry follow-up and historical reference.
- **Planned Contacts** — Action records tied to Contact Log entries, assigning specific follow-up steps to staff or volunteers.
- **Item Notifications** — Scheduled emails attached to a view, selection, or single record that fire automatically on a configured schedule.
- **Custom Forms** — Platform-native forms that collect structured responses from contacts, with built-in notification and storage.
- **SendGrid** — Recommended third-party email service for transactional and bulk email, providing extended delivery status back to MinistryPlatform.
- **Texting Opt-In** — A compliance framework (using Twilio) that tracks each contact's consent level (Opted Out, No Response, Single Opt-In, Double Opt-In) and enforces preferences when bulk texts are sent.
- **Email & Text Quotas** — Per-user limits on how many recipients a single send can target, with configurable behavior when the quota is exceeded.
- **Bulk Mail** — Tools for preparing and exporting mailing data for physical (postal) bulk-mail campaigns through a mailing house.

## Pages

### Messages & the New Message Tool

- [Messages](messages.md) — Overview of how MinistryPlatform messages work, their relationship to emails and texts, and the shared message log.
- [New Message Tool](messages/new-message-tool.md) — Introduction to the in-Platform composer used to send emails and text messages.
- [Send an Email](messages/new-message-tool/send-an-email.md) — Step-by-step guide to composing and sending an email from the New Message Tool.
- [Send a Text](messages/new-message-tool/send-a-text.md) — Step-by-step guide to composing and sending an SMS via Twilio.
- [Message Recipients](messages/new-message-tool/message-recipients.md) — How to select individual contacts, views, or selections as message recipients.
- [Change the From or Reply To](messages/new-message-tool/change-the-from-or-reply-to.md) — How to send a message on behalf of another contact or direct replies to a different address.
- [Schedule a Message](messages/new-message-tool/schedule-a-message.md) — Defer delivery of an email or text to a future date and time.
- [Save & Send a Draft Message](messages/save--send-a-draft-message.md) — Save a message in progress and return to it before sending.
- [Duplicate Messages](messages/duplicate-messages.md) — Copy an existing message as the starting point for a new one.
- [Manage Created Messages](messages/manage-created-messages.md) — Edit or cancel messages that have already been sent or are scheduled.
- [Images in Messages](messages/new-message-tool/images-in-messages.md) — Guidance on embedding and sizing images within email messages.
- [External Links in Messages](messages/new-message-tool/external-links-in-messages.md) — Add hyperlinks to websites or hosted files as an alternative to large attachments.
- [Contact, From User, & Data Fields](messages/new-message-tool/contact-from-user--data-fields.md) — Merge fields that personalize messages with contact-specific or sender data.
- [Add a Webhook for Inbound Messages](messages/add-a-webhook-for-inbound-messages.md) — Configure a Twilio webhook so that inbound texts appear inside MinistryPlatform.
- [Manage Message Size](messages/manage-message-size.md) — Best practices for keeping message file sizes manageable to avoid storage and performance issues.
- [Message Storage & Statistics](messages/message-storage--statistics.md) — Reference for message status values (pending, delivered, bounced, opened, clicked, spam reported, etc.).
- [Message Errors](messages/message-errors.md) — Documented solutions for common email (SMTP) and SMS error codes.
- [Email & Text Quotas](messages/email--text-quotas.md) — How per-user sending limits work and what happens when a quota is exceeded.
- [Opt Out of Messages](messages/opt-out-of-messages.md) — How contacts opt out of bulk emails or texts and how the Platform enforces those preferences.
- [Avoid Spam Filters](messages/avoid-spam-filters.md) — Recommendations for writing and configuring messages to reduce spam classification risk.
- [Messages FAQ](messages/messages-faq.md) — Frequently asked questions about MinistryPlatform messaging.

### Templates & Snippets

- [Templates](messages/new-message-tool/templates.md) — Create and apply reusable message templates with merge fields and optional page-level scoping.
- [Snippets](messages/new-message-tool/snippets.md) — Overview of supported reusable link snippets that can be inserted into messages.
- [Pre-Loaded Templates](messages/pre-loaded-templates.md) — Reference for the default templates that ship with every MinistryPlatform instance.

### Publications & Subscriptions

- [Publications](messages/publications.md) — Introduction to Publications as named subscriber lists for targeted communication and opt-in/opt-out compliance.
- [Create a Publication](messages/publications/create-a-publication.md) — Steps to set up a new Publication record.
- [Publication Subscriptions](messages/publications/publication-subscriptions.md) — Options for subscribing and unsubscribing contacts to Publications, including self-service.
- [Contact a Publication's Subscribers](messages/publications/contact-a-publications-subscribers.md) — Send a message to contacts who are subscribed to a specific Publication.
- [Use Publications for Unsubscriptions](messages/publications/use-publications-for-unsubscriptions.md) — How to leverage the Publications system to manage unsubscribe compliance with email providers.
- [Populate an RSS Feed](messages/publications/populate-an-rss-feed.md) — Configure a Publication to output content as an RSS feed.

### Texting & SMS Compliance

- [Texting Opt-In](texting-opt-in.md) — Full guide to establishing a Twilio-compliant opt-in process: consent types, invitation templates, record insights, and switching from opt-out to opt-in.
- [Service for Account Verification Texts](service-for-account-verification-texts.md) — Free texting service for organizations that only need to send multi-factor authentication (MFA) verification texts.
- [Alternate Emails for Personnel](alternate-emails-for-personnel.md) — Set up role-specific email addresses for staff who serve in multiple capacities.

### Contact Log & Follow-Up

- [Contact Log](contact-log.md) — Track visits, calls, and mail sent to contacts, with options to log entries from multiple locations in the Platform.
- [Planned Contacts](planned-contacts.md) — Create action records that assign specific follow-up steps to staff or volunteers based on Contact Log entries.
- [Procedures](procedures.md) — Record and centralize church-specific "how-to" documentation inside the Platform's Communications section.

### Notifications for Views, Selections, & Records

- [Notifications for Views, Selections, & Records](notifications-for-views-selections--records.md) — Overview of Item Notifications: scheduled emails tied to a view, selection, or single record.
- [Configure Item Notifications](notifications-for-views-selections--records/configure-item-notifications.md) — Reference for the configuration options available when setting up an Item Notification.
- [Create a Notification for a View](notifications-for-views-selections--records/create-a-notification-for-a-view.md) — Steps to attach a scheduled notification to a saved view.
- [Create a Notification for the Current Record](notifications-for-views-selections--records/create-a-notification-for-the-current-record.md) — Steps to attach a scheduled notification to the open record.
- [Notification Troubleshooting Tips](notifications-for-views-selections--records/notification-troubleshooting-tips.md) — Common reasons notifications fail and how to resolve them.

### Custom Forms

- [Custom Forms](custom-forms.md) — Overview of using custom forms within MinistryPlatform for structured data collection.
- [Create a Form](custom-forms/create-a-form.md) — Instructions for building a Custom Form without the Form Editor Tool, including duplicating an existing form.
- [Manage Form Responses](custom-forms/manage-form-responses.md) — View submitted responses and configure response notifications and storage.
- [Custom Forms FAQ](custom-forms/custom-forms-faq.md) — Frequently asked questions about Custom Forms.

### SendGrid Integration

- [SendGrid](sendgrid.md) — Overview of SendGrid as the recommended email service for MinistryPlatform, including extended status tracking.
- [Create an API Key for SendGrid](sendgrid/create-an-api-key-for-sendgrid.md) — Steps to generate a SendGrid API key for use with MinistryPlatform.
- [Domain Authentication in SendGrid](sendgrid/domain-authentication-in-sendgrid.md) — Background on SPF, DKIM, and DMARC and how to authenticate your sending domain in SendGrid.
- [Platform Integration for SendGrid](sendgrid/platform-integration-for-sendgrid.md) — How to connect your SendGrid account to MinistryPlatform configuration settings.
- [SendGrid Troubleshooting](sendgrid/sendgrid-troubleshooting.md) — Remediation steps for common SendGrid integration issues.

### Bulk Mail

- [Bulk Mail](bulk-mail.md) — Introduction to physical bulk-mail options in MinistryPlatform.
- [Prepare Your Data for Bulk Mailing](bulk-mail/prepare-your-data-for-bulk-mailing.md) — Preliminary questions and considerations before exporting data for a bulk-mail campaign.
- [Export Data for Bulk Mailing](bulk-mail/export-data-for-bulk-mailing.md) — Step-by-step instructions for exporting a view or selection for use with a mailing house or presort software.

## Typical workflows

**Send a one-time email blast**
1. Build or open a saved view of your target contacts.
2. Make a selection, then choose Actions > Message.
3. In the New Message Tool, apply a template, personalize with merge fields, and send or schedule.
4. Monitor delivery via Communications > Messages > Message Storage & Statistics.

**Set up texting opt-in compliance**
1. Add Terms of Service and Privacy Policy links in Configuration Settings.
2. Use the "Contacts with No Texting Preference" view to identify contacts who have not opted in.
3. Send the pre-loaded "Opt In to Texting" template to invite consent.
4. Update each Outbound SMS Number record with the desired Texting Compliance Level.

**Create and use a publication for a newsletter**
1. Go to Communications > Publications and create a new Publication record.
2. Subscribe contacts via self-service (My Subscriptions widget) or staff action.
3. Use Contact a Publication's Subscribers to message only that audience.
4. Add an unsubscribe link using the Publications for Unsubscriptions feature to maintain compliance.

## Related sections

- `docs/help-topics/platform/care` — Care Cases and Household Care Log complement the Contact Log for pastoral care tracking.
- `docs/help-topics/tools` — The Contact Log Tool provides a dedicated mobile-friendly interface for logging contact entries.
- `docs/help-topics/widgets` — The My Subscriptions widget lets portal users self-manage their Publication preferences.
- `docs/guides/twilio` — Full Twilio onboarding guide covering campaign registration, compliance milestones, and opt-in keyword setup.
