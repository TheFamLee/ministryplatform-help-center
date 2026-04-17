---
title: "Twilio Integration Guide"
description: "Step-by-step guide for connecting Twilio SMS to MinistryPlatform, covering account creation, compliance milestones, platform integration setup, webhook configuration, and campaign registration."
section: "guides"
path: "docs/guides/twilio"
type: "section-index"
page_count: 12
source: MinistryPlatform Help Center (ACS Technologies)
---

# Twilio Integration Guide

This guide walks through the end-to-end process of integrating Twilio SMS with MinistryPlatform so your church can send text messages from the New Message Tool and other platform areas. The process begins in Twilio itself — creating and configuring an account, completing three required onboarding milestones (account setup, phone number registration, and compliance awareness) — then moves into MinistryPlatform, where a SPoC enters credentials, activates outbound SMS numbers, and sets security-role quotas. Optional but recommended steps include adding a webhook for inbound message visibility, customizing the member-facing opt-in screen, and registering an A2P 10DLC campaign with Twilio.

Compliance is a running thread throughout: U.S. carriers enforce TCPA rules, Twilio requires A2P brand and campaign registration for 10-digit long codes, and MinistryPlatform surfaces opt-in controls on both the sign-up screen and individual contact records. Working through the pages in order ensures nothing is skipped before the first text message goes out.

## Key concepts

- **A2P 10DLC** — Application-to-Person messaging over 10-digit long codes; Twilio requires brand and campaign registration before high-volume sending is permitted.
- **Onboarding milestones** — Three required steps inside Twilio (account setup, number selection and registration, compliance awareness) that must be complete before connecting to MinistryPlatform.
- **SPoC** — Single Point of Contact; the MinistryPlatform role that performs the one-time integration setup.
- **Outbound SMS Number** — A platform record linking each active Twilio phone number to MinistryPlatform, with optional user-group or congregation scoping.
- **SMS Server Callback Secret** — A GUID stored on the Domain record and used in the webhook URL to authenticate inbound message callbacks from Twilio.
- **Message curfew** — A configurable time window during which the platform suppresses outbound texts to avoid accidental off-hours messages.
- **Texting Compliance Level** — A per-number setting that controls whether opt-in is required before a contact can receive texts from that number.

## Pages (in recommended order)

### Account creation

- [Create Your Twilio Account](create-your-twilio-account.md) — Register at twilio.com, verify email and phone, and save your recovery code.
- [Configure Your Twilio Account](configure-your-twilio-account.md) — Answer Twilio's onboarding questions to configure the account as a nonprofit/government SMS integration with no custom code.

### Onboarding milestones

- [Complete Twilio Onboarding Milestones](complete-twilio-onboarding-milestones.md) — Overview of the three required milestones; complete all three before connecting to MinistryPlatform.
- [Milestone 1: Set Up Your Twilio Account](complete-twilio-onboarding-milestones/milestone-1-set-up-your-twilio-account.md) — Finish account-level setup inside Twilio, including projects, users, and roles.
- [Milestone 2: Select & Register Number Types](complete-twilio-onboarding-milestones/milestone-2-select--register-number-types.md) — Purchase and register the phone number types (long code, short code, toll-free) that fit your SMS volume and use case.
- [Milestone 3: Compliance Awareness](complete-twilio-onboarding-milestones/milestone-3-compliance-awareness.md) — Understand opt-in/opt-out requirements and A2P brand registration before going live.

### Integration setup

- [Integration Setup](integration-setup.md) — The core SPoC task: enter Twilio credentials in the Domain record, create Outbound SMS Number records, set mass-text quotas on security roles, and optionally configure Classroom Manager and PocketPlatform.

### Webhooks

- [Add a Webhook for Inbound Messages](add-a-webhook-for-inbound-messages.md) — Configure a Twilio messaging webhook so incoming replies appear under Communications > Inbound Messages in the platform and opt-out/opt-in events update contact records automatically.

### Campaign registration and compliance

- [Twilio Campaign Registration](twilio-campaign-registration.md) — Register an A2P 10DLC campaign in the Twilio console; includes sample entries for 2FA, Low Volume Mixed, and Marketing use cases.
- [Customizing Your Sign Up Screen](customizing-your-sign-up-screen.md) — Update the default opt-in checkbox text and add Privacy Policy and Terms of Service links required for campaign registration.

### Ongoing operations

- [Texting Best Practices](texting-best-practices.md) — TCPA compliance tips to reduce carrier filtering, including link and wording guidance.
- [Troubleshooting Your Twilio Integration](troubleshooting-your-twilio-integration.md) — Steps to diagnose undelivered messages and guidance on when the issue is in Twilio vs. the platform.

## Typical workflow

1. **Create your Twilio account** — [Create Your Twilio Account](create-your-twilio-account.md)
2. **Configure account basics** — [Configure Your Twilio Account](configure-your-twilio-account.md)
3. **Complete all three onboarding milestones** in order:
   - [Milestone 1: Set Up Your Twilio Account](complete-twilio-onboarding-milestones/milestone-1-set-up-your-twilio-account.md)
   - [Milestone 2: Select & Register Number Types](complete-twilio-onboarding-milestones/milestone-2-select--register-number-types.md)
   - [Milestone 3: Compliance Awareness](complete-twilio-onboarding-milestones/milestone-3-compliance-awareness.md)
4. **Connect Twilio to MinistryPlatform** — [Integration Setup](integration-setup.md) (SPoC enters Account SID, Auth Token, Callback Secret GUID, activates Outbound SMS Numbers, and sets mass-text quotas)
5. **Enable inbound message visibility** (optional) — [Add a Webhook for Inbound Messages](add-a-webhook-for-inbound-messages.md)
6. **Register your A2P campaign** — [Twilio Campaign Registration](twilio-campaign-registration.md)
7. **Customize the opt-in screen** — [Customizing Your Sign Up Screen](customizing-your-sign-up-screen.md)
8. **Review compliance guidance** — [Texting Best Practices](texting-best-practices.md)
9. **Diagnose issues if needed** — [Troubleshooting Your Twilio Integration](troubleshooting-your-twilio-integration.md)

## Related sections

- `docs/help-topics/platform/communications/messages/new-message-tool` — Using the New Message Tool to send texts once the integration is active.
- `docs/help-topics/platform/communications/texting-opt-in` — Managing the texting opt-in process and compliance levels for contact records.
- `docs/help-topics/check-in-suite/classroom-manager` — Classroom Manager's Notify Front Desk feature, which has additional Twilio configuration requirements.
- `docs/help-topics/pocketplatform` — PocketPlatform SMS setup, which requires contacting Support with Twilio credentials.
