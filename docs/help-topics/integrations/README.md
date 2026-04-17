---
title: "Integrations"
description: "Documentation for the third-party services and partner platforms that connect with MinistryPlatform, covering setup, configuration, and usage for online giving, background checks, facility management, communications, data quality, analytics, and more."
section: "help-topics"
path: "docs/help-topics/integrations"
type: "section-index"
page_count: 46
source: MinistryPlatform Help Center (ACS Technologies)
---

# Integrations

MinistryPlatform connects with a wide range of third-party services to extend its core functionality. These integrations allow churches to process online donations, run background checks on volunteers, sync facility scheduling with HVAC systems, send SMS and voice communications, validate and update mailing addresses, analyze giving data, manage mission trips, and build discipleship workflows — all from within or alongside the Platform.

Most integrations are enabled by creating an API Client record in MinistryPlatform and providing credentials to the partner system. Many carry no charge from ACS Technologies, though fees from the partner apply under each church's individual contract. Some integrations require initial setup assistance from ACS Technologies Support.

## Key concepts

- **API Clients** — The standard mechanism for granting a partner system access to MinistryPlatform data. Best practice is to create a dedicated company contact and user for each integration with Administrator security rights.
- **Configuration Settings** — Several integrations (notably background check providers) require values entered under Administration > Configuration Settings before the connection is active.
- **No-charge model** — ACS Technologies does not charge a separate fee to configure most integrations; partner fees apply per each church's contract.
- **Support routing** — For integration issues, support is typically split between ACS Technologies Support (for the MP side) and the partner's own support team (for the partner side).

## Pages

### Online giving

- [MP eGiving](mp-egiving.md) — MinistryPlatform's native electronic giving solution.
- [Pushpay](pushpay.md) — Online and mobile giving platform that syncs donations to MP.
- [Vanco](vanco.md) — Online giving and payment processing with direct MP integration.
- [Tithe.ly](tithe.ly.md) — Church giving app and online giving platform connected to MP.
- [SecureGive](securegive.md) — Multi-channel giving kiosk and online giving integration.
- [GiveCentral](givecentral.md) — Online giving and donor management integration.
- [Kindrid](kindrid.md) — Text-to-give and online giving platform integrated with MP.
- [Generosity By Lifeway](generosity-by-lifeway.md) — Lifeway's generosity and giving platform connected to MP.
- [OnlineGiving.Org](onlinegiving.org.md) — Online giving platform with giving, mobile app, chatbot, and text marketing sub-features.
  - [OnlineGiving.Org Giving](onlinegiving.org/onlinegiving.org-giving.md) — Core giving integration setup and usage.
  - [OnlineGiving.Org Mobile App](onlinegiving.org/onlinegiving.org-mobile-app.md) — Mobile giving app connected to MP donor records.
  - [OnlineGiving.Org Chatbot](onlinegiving.org/onlinegiving.org-chatbot.md) — Automated chatbot for donor engagement.
  - [OnlineGiving.Org Text Marketing](onlinegiving.org/onlinegiving.org-text-marketing.md) — SMS-based giving and outreach campaigns.
  - [Set Up the Integration](onlinegiving.org/set-up-the-integration.md) — Step-by-step integration setup for OnlineGiving.Org.

### Background checks

- [Protect My Ministry](protect-my-ministry.md) — Submit and manage volunteer background checks through the PMM integration; supports Essential, Preferred, and Premier packages with adjudication options.
- [Verified First](verified-first.md) — Background check integration that automates ordering and tracking directly within MP.
- [Active Screening Faith](active-screening-faith.md) — Faith-sector background screening (SecureSearch) connected to MP.
- [BIS](bis.md) — Background Information Services integration for volunteer screening.

### Facility & HVAC management

- [eSPACE](espace.md) — Church facility scheduling and HVAC management platform integrated with MP events.
  - [eSPACE Events Management](espace/espace-events-management.md) — Sync MP event data into eSPACE for room and resource scheduling.
  - [eSPACE HVAC Management](espace/espace-hvac-management.md) — Trigger HVAC adjustments automatically based on MP event schedules.
- [Events2HVAC](events2hvac.md) — Direct integration to control HVAC systems from MP event data.
- [InThrMa](inthrma.md) — Intelligent thermal management integration driven by MP event scheduling.
- [Smart Church Solutions](smart-church-solutions.md) — Facility management and HVAC system integration with MP events.

### Communications

- [Twilio](twilio.md) — SMS and voice communication platform; full setup guidance is in the Twilio Guide section of the help center.
- [Intulse](intulse.md) — VoIP phone system integration for church communications within MP.
- [OnlineGiving.Org Text Marketing](onlinegiving.org/onlinegiving.org-text-marketing.md) — SMS outreach campaigns via the OnlineGiving.Org platform.

### Data quality & address validation

- [Melissa Data SmartMover Address Validation](melissa-data-smartmover-address-validation.md) — CASS-certified address validation and USPS change-of-address processing running on nightly and/or monthly schedules.
  - [Integration Setup](melissa-data-smartmover-address-validation/integration-setup.md) — Account and integration configuration steps.
  - [Choose Your Melissa Data SmartMover Schedule](melissa-data-smartmover-address-validation/choose-your-melissa-data-smartmover-schedule.md) — Guidance on selecting nightly vs. monthly schedules for your church's needs.
  - [Nightly Schedule](melissa-data-smartmover-address-validation/nightly-schedule.md) — Details on the nightly address validation run.
  - [Monthly Schedule](melissa-data-smartmover-address-validation/monthly-schedule.md) — Details on the monthly change-of-address sweep.
  - [Configure Notifications for Address Updates](melissa-data-smartmover-address-validation/configure-notifications-for-address-updates.md) — Set up staff alerts when addresses are updated.

### Analytics & giving intelligence

- [MortarStone](mortarstone.md) — Discipleship-driven giving analytics (Basic and Advanced tiers) that leverage MP donor data to track giving patterns, campaigns, and pledges.

### Discipleship & engagement

- [Growth Method](growth-method.md) — Ministry intelligence platform (formerly Focus Growth) for visitor assimilation, discipleship tracking, and engagement; syncs contacts, groups, events, milestones, and more with MP.
- [The StudioC](the-studioc.md) — Content and curriculum platform connected to MP for ministry teams.

### Missions

- [Go Method](go-method.md) — Mission trip management tool that syncs trip data, pledges, and donations between MP and Go Method; also integrates with Authorize.Net, Pushpay, and Protect My Ministry.

### Accounting

- [Accounting](accounting.md) — Real-time integration between MinistryPlatform and ACS Technologies Accounting (Realm) for financial reporting, program mapping, and deposit posting without manual exports.

### Online presence & websites

- [Refresh Websites](refresh-websites.md) — Professional church website design and publishing platform that integrates with MP.
- [Church Online Platform](church-online-platform.md) — Online worship and streaming platform connected to MP for attendance and engagement tracking.

### Extensions & platform tools (Points North Systems)

- [Points North Systems](points-north-systems.md) — Partner providing several MP-adjacent extensions and connectors.
  - [MinistryPlatform Extensions](points-north-systems/ministryplatform-extensions.md) — Additional platform capabilities built on top of MP.
  - [PCO Connect](points-north-systems/pco-connect.md) — Bridge between MinistryPlatform and Planning Center Online.
  - [Ministry Scheduler Pro](points-north-systems/ministry-scheduler-pro.md) — Volunteer scheduling tool connected to MP.
  - [Snap 'n Post](points-north-systems/snap-n-post.md) — Rapid data capture and posting tool for MP.
  - [Message Metrics](points-north-systems/message-metrics.md) — Analytics for MP communication messages.

### Marketing & web

- [Juxt Marketing + Blackpulp](juxt-marketing--blackpulp.md) — Digital marketing and church app platform integrated with MP data.

## Related sections (optional)

- [Tools](../tools/README.md) — Built-in MP tools such as the Background Check Request Tool and Create Deposit Tool that work in tandem with several integrations.
- [Guides](../../guides/README.md) — Step-by-step implementation guides for specific integrations (e.g., the Twilio guide).
- [Platform — Contacts & Related Records](../platform/README.md) — Core contact, background check, and household records that integrations read from and write to.
