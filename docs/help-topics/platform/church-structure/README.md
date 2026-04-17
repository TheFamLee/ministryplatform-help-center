---
title: "Church Structure"
description: "Explains the four-level organizational hierarchy in MinistryPlatform — Accounting Companies, Congregations, Ministries, and Programs — and how those records control financial tracking, event assignment, and online giving across single- and multi-site churches."
section: "help-topics"
path: "docs/help-topics/platform/church-structure"
type: "section-index"
page_count: 9
source: MinistryPlatform Help Center (ACS Technologies)
---

# Church Structure

MinistryPlatform models a church's organization through four interlocking record types: **Accounting Companies** (legal/financial entities), **Congregations or Parishes** (campuses, venues, or language groups), **Ministries** (permanent church departments), and **Programs** (the specific ministry efforts those departments run). Every Event, Donation, Group, Opportunity, Milestone, and Feedback record ultimately traces back to a Program, which in turn belongs to both a Ministry and a Congregation. Understanding how these four layers relate is foundational to using the platform correctly.

## Key Concepts

- **Accounting Company** — The legal entity that holds bank accounts. Most churches have exactly one. A second record is warranted only for a church plant or financially separate auxiliary.
- **Congregation / Parish** — Represents a campus, worship venue, or demographic grouping. Households, Groups, Programs, and Events all associate with a Congregation. Multi-site churches often have one Congregation per physical campus.
- **Ministry (Department)** — A permanent, church-wide department (e.g., Children's Ministry, Worship, Administration). Ministries are set up during implementation and rarely change.
- **Program (Ministry Effort)** — The intersection of a Ministry and a Congregation. Programs act as funds/designations for Donations and as the organizing unit for Events, Opportunities, Milestones, and Feedback. Every Program must be assigned to exactly one Ministry and one Congregation.

The relationship is additive: `Congregation + Ministry = Program`. A Downtown Campus Children's Ministry would produce a Program such as "Children's Ministry Activities (Downtown)".

## Pages

### Organizational Foundation

- [Accounting Companies](./accounting-companies.md) — Covers when to create additional Accounting Company records, their impact on donor statements and contribution reporting, and the steps to set one up.
- [Congregations or Parishes](./congregations-or-parishes.md) — Describes Congregation fields, multi-site and multi-venue use cases, best practices for naming and defaults, and available congregation-level reports.
- [Ministries (Departments)](./ministries-departments.md) — Explains what qualifies as a Ministry, its field definitions, how to create Ministry records and sub-ministries, and Ministry-level reports such as the 3D Ministry Grid.

### Programs (Ministry Efforts)

- [Programs (Ministry Efforts)](./programs-ministry-efforts.md) — Overview page explaining what Programs are, the Congregation + Ministry relationship, and when Programs are needed for Donations vs. Events.
- [Functions of Programs](./programs-ministry-efforts/functions-of-programs.md) — Details how Programs organize Events and Opportunities, serve as Donation fund designations, and connect to Milestones and Feedback.
- [Create a Program](./programs-ministry-efforts/create-a-program.md) — Step-by-step task for creating a new Program record, with field-level reference for all Program settings including tax-deductibility, online giving, statement titles, and accounting integration fields.
- [Contributions Programs](./programs-ministry-efforts/contributions-programs.md) — Focuses on the specific Program fields required to enable Donations, online giving, donor statements, and accounting export.
- [Programs Best Practices](./programs-ministry-efforts/programs-best-practices.md) — Naming conventions, access control recommendations, how to handle church-wide vs. campus-specific Programs, and guidance for multi-site setups.
- [Programs FAQ](./programs-ministry-efforts/programs-faq.md) — Answers common questions about Program volume, the difference between Programs and recurring Events, Programs as fund/purpose-code equivalents, and Batch Manager sort order.

## Typical Workflows

1. **Initial setup** — Create the Accounting Company record, then define Congregations (one per campus), then define Ministry departments, then create at least one Program per Ministry-Congregation pairing.
2. **Adding a new campus** — Add a Congregation record, copy the Group and Program structure from an existing Congregation using the Copy action, then rename the copied records.
3. **Enabling online giving for a fund** — Create or edit the Program, set Tax-Deductible Donations to Yes, enter a Statement Title and Statement Header, set Allow Online Giving to Yes, and assign an Account Number.
4. **Retiring a congregation** — Reassign all Programs to another Congregation, then set an End Date on the Congregation record.

## Related Sections

- `docs/help-topics/platform/events` — Events must be assigned to a Program; see event management for how Programs filter the event calendar.
- `docs/help-topics/platform/contributions` — Donation Distributions reference Program records as fund designations.
- `docs/help-topics/platform/contacts--related-records/households-or-families` — Households carry a primary Congregation assignment.
- `docs/help-topics/platform/groups` — Groups associate with both a Congregation and a Program for ministry tracking purposes.
