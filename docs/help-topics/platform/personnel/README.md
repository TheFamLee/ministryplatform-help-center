---
title: "Personnel"
description: "Documentation for tracking clergy, staff, and other church personnel including their assignments, ordination, benefits, resume history, comments, estate plans, and beneficiaries in MinistryPlatform."
section: "help-topics"
path: "docs/help-topics/platform/personnel"
type: "section-index"
page_count: 8
source: MinistryPlatform Help Center (ACS Technologies)
---

# Personnel

The Personnel section covers the set of pages and record types used to maintain detailed profiles for clergy, religious, staff, and other church or diocesan personnel. A Personnel record ties to a Contact record and captures the individual's category, type, status, and primary parish. Because a single person may serve in multiple capacities, multiple Personnel records can exist for one contact. Subordinate record types — Assignments, Ordination, Benefits, Resume Items, Comments, Estate Plans, and Beneficiaries — are managed either on dedicated pages under the Personnel navigation section or through tabs on the Personnel record itself. All Personnel pages require Personnel Administrator permissions to create or edit records.

## Key concepts

- **Personnel Record** — The central record linking a contact to their role, status, personnel type, and primary parish. Multiple records are allowed per contact for contacts who serve in more than one capacity.
- **Personnel Category** — A system lookup value that broadly identifies what a person does (e.g., Clergy, Religious, Staff, Volunteer). Cannot be changed by admins.
- **Personnel Type** — An admin-configurable value that further categorizes the role (e.g., Diocesan Priest, Permanent Deacon).
- **Personnel Record Status** — An admin-configurable value indicating standing with the organization (e.g., Active, Retired, Leave of Absence). Supports canonical penalty tracking and Kenedy report statistics.
- **Assignment** — A record capturing where and in what role a person serves, including location, assignment type, role, dates, primary designation, and mail receipt location. Location Groups (deaneries, vicariates) organize assignments into regional units.
- **Ordination** — A record of ordination events for clergy and religious personnel, including diocese and religious order. Multiple ordination records are supported per person.
- **Benefit** — A record of an eligible benefit (e.g., Health Insurance, Medicare, Social Security) with effective and expiration dates.
- **Resume Item** — A record of education, achievements, training, or career milestones. Categorized by admin-configurable Resume Item Types.
- **Comment** — A dated note about a personnel member, categorized by admin-configurable Comment Types (e.g., General, Health, Performance).
- **Estate Plan** — A record summarizing beneficiary status, living will, will and executor, power of attorney, and funeral or burial information.
- **Beneficiary** — A linked Contact record identified as a beneficiary, with relationship type and notes.

## Pages

- [personnel-records.md](personnel-records.md) — Overview of Personnel records, including available views, instructions for adding a record, and definitions for key fields (Personnel Category, Personnel Type, Personnel Record Status, Citizenship Type).
- [personnel-assignments.md](personnel-assignments.md) — Explains assignment records, Location Groups (deaneries and vicariates), and how to add an assignment with role, location, dates, and primary designation.
- [personnel-ordination.md](personnel-ordination.md) — Covers ordination records for clergy and religious personnel, including diocese and religious order, with support for multiple ordinations per person.
- [personnel-benefits.md](personnel-benefits.md) — Explains how to track eligible benefits (e.g., health care, retirement plans) with start and expiration dates.
- [personnel-resume-items.md](personnel-resume-items.md) — Describes how to record education, achievements, and career milestones with type, dates, location, and notes.
- [personnel-comments.md](personnel-comments.md) — Covers adding dated, categorized notes about personnel for general notes, performance reviews, or other matters.
- [personnel-estate-plans.md](personnel-estate-plans.md) — Explains estate plan records capturing beneficiary status, living will, power of attorney, will/executor, and funeral or burial details.
- [personnel-beneficiaries.md](personnel-beneficiaries.md) — Describes how to record beneficiary relationships by linking a Contact record with a relationship type; coordinates with Estate Plan records.

## Related sections

- `docs/help-topics/platform/tasks` — Tasks may be used in workflows related to personnel administration.
- `docs/help-topics/tools/addedit-family-tool` — Required for creating the Household and Contact records that must exist before a Personnel record can be added.
