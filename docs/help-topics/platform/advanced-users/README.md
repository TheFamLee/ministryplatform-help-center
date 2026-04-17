---
title: "Advanced Users"
description: "Reference and how-to documentation for MinistryPlatform administrators (SPoCs) who manage system configuration, user security, automation processes, and platform infrastructure. Covers everything accessible through the Administration, System Setup, and System Lookup pages."
section: "help-topics"
path: "docs/help-topics/platform/advanced-users"
type: "section-index"
page_count: 86
source: MinistryPlatform Help Center (ACS Technologies)
---

# Advanced Users

This section is written for the MinistryPlatform Single Point of Contact (SPoC) and other administrators who have access to the Administration, System Setup, and System Lookup pages. While MinistryPlatform is designed so casual staff users can navigate it without deep technical knowledge, these pages give administrators the tools to configure the platform to fit their church's specific needs — managing who can see what, automating repetitive workflows, customizing data structures, and maintaining the underlying infrastructure.

Key responsibilities documented here include creating and assigning security roles, provisioning and maintaining user accounts, configuring application settings, building automated processes with email/task/webhook steps, customizing field behavior and lookup values, and managing server-level concerns such as SSL certificates and cloud file storage. Administrators working with a parish or diocesan multi-site setup will also find guidance on domains, congregations, and global filters.

## Key concepts

- **SPoC (Single Point of Contact)** — The designated administrator who owns system configuration, user management, and process design for a MinistryPlatform installation.
- **Security Roles** — Role-based, additive permission sets assigned to users that control which pages, sub-pages, reports, tools, and fields each user can access or edit.
- **Processes & Workflow** — A configurable automation engine that triggers a sequence of steps (tasks, approvals, emails, texts, webhooks, stored procedures) when record conditions are met on a given page.
- **Field Management** — System Setup controls for hiding, requiring, reordering, or setting default values on page fields; applies to all users (not role-specific).
- **Lookup Values** — Administrator-controlled records that populate drop-down menus throughout the platform; changes affect all users.
- **Configuration Settings** — Application-level key/value settings that govern behavior across MinistryPlatform, widgets, and connected tools (Connect Suite, Cloud Tools, Batch Manager).
- **Domain/Account** — The top-level record defining server identity, time zone, password policy, MFA requirements, and proxy email configuration.
- **Global Filters** — Domain-wide SQL filters that restrict which records a congregation or user group can see across multiple pages.

## Pages

### System Administration

- [System Administration](./system-administration.md) — Overview of SPoC roles and responsibilities; entry point for the administration subsection.
- [Domains/Accounts](./system-administration/domainsaccounts.md) — Field-by-field reference for the Domain/Account record covering server identity, time zone, password complexity, MFA, and proxy email.
- [Global Filters](./system-administration/global-filters.md) — Configure domain-wide record filters to scope data by congregation or other criteria.
- [Configuration Settings](./system-administration/configuration-settings.md) — Overview of application configuration keys shared across MinistryPlatform and connected applications.
- [Common Settings](./system-administration/configuration-settings/common-settings.md) — Reference for the most frequently used configuration keys.
- [Topical Settings](./system-administration/configuration-settings/topical-settings.md) — Settings organized by feature area (email, payments, portals, etc.).
- [Local Tools](./system-administration/configuration-settings/local-tools.md) — Configuration for locally installed MP tools.
- [Find your Cloud URL for Cloud Tools & Batch Manager](./system-administration/configuration-settings/find-your-cloud-url-for-cloud-tools--batch-manager.md) — How to locate the cloud URL needed for Cloud Tools and Batch Manager configuration.
- [Find Your Cloud URL for Connect Suite & Template Editor](./system-administration/configuration-settings/find-your-cloud-url-for-connect-suite--template-editor.md) — How to locate the cloud URL for Connect Suite and Template Editor configuration.
- [Google Maps API Key](./system-administration/configuration-settings/google-maps-api-key.md) — Steps to obtain and configure a Google Maps API key for address mapping features.
- [Customize Platform Branding](./system-administration/customize-platform-branding.md) — Options for applying church-specific logos and color branding to the MinistryPlatform interface.
- [Page Sections & Order](./system-administration/page-sections--order.md) — Control the display order of sub-page sections on any page.
- [Record Restrictions](./system-administration/record-restrictions.md) — Restrict which records individual users or roles can view or edit.
- [Staff Transitions](./system-administration/staff-transitions.md) — Procedures for reassigning records and deactivating access when staff members leave or change roles.
- [API & Identity Pages](./system-administration/api--identity-pages.md) — Administration pages for managing API clients and identity provider configuration.
- [Impersonate Users](./system-administration/impersonate-users.md) — How a trusted administrator can log in as another user to troubleshoot or verify their experience.
- [Contact Identifier Log](./system-administration/contact-identifier-log.md) — Audit log tracking how contact records have been identified or merged.

### Users & Security

- [Users](./system-administration/users.md) — Overview of user account administration under Administration > Users.
- [The User Record](./system-administration/users/the-user-record.md) — Field reference for the user record in MinistryPlatform.
- [Creating User Accounts](./system-administration/users/creating-user-accounts.md) — How to create new user accounts in the platform.
- [Deleting User Accounts](./system-administration/users/deleting-user-accounts.md) — How to remove or deactivate user accounts.
- [Password Requirements](./system-administration/users/password-requirements.md) — Configure minimum password complexity rules for your domain.
- [User Permissions](./system-administration/users/user-permissions.md) — How permissions are applied to individual user records.
- [User Rights & Restrictions](./system-administration/users/user-rights--restrictions.md) — Read-only reference page listing all access and restrictions for users with at least one security role.
- [User Congregations](./system-administration/users/user-congregations.md) — Assign users to one or more congregations to scope their default data context.
- [User Page Views](./system-administration/users/user-page-views.md) — Reference for the built-in views available on the Users page.
- [User Preferences](./system-administration/users/user-preferences.md) — Set default platform preferences that apply to new user accounts.
- [Time Zones & Locale](./system-administration/users/time-zones--locale.md) — Configure time zone and locale settings per user.
- [Users FAQ](./system-administration/users/users-faq.md) — Answers to common user administration questions.
- [User Groups](./system-administration/user-groups.md) — Create named groups of users for targeted communications or process assignments.
- [Security Roles](./system-administration/security-roles.md) — Introduction to the security roles system in MinistryPlatform.
- [Security Concepts](./system-administration/security-roles/security-concepts.md) — Explanation of roles-based, layered, and additive security principles.
- [Security Role Fields](./system-administration/security-roles/security-role-fields.md) — Field reference for the security role record.
- [Default Roles](./system-administration/security-roles/default-roles.md) — The out-of-the-box security roles that ship with MinistryPlatform.
- [Recommended Parish Roles](./system-administration/security-roles/recommended-parish-roles.md) — Suggested role structure for dioceses running multiple parishes on one installation.
- [Add Security Roles](./system-administration/security-roles/add-security-roles.md) — Steps to create a new security role.
- [Add Users to Security Roles](./system-administration/security-roles/add-users-to-security-roles.md) — Grant permissions to a user by assigning them to a security role.
- [Remove Users from Security Roles](./system-administration/security-roles/remove-users-from-security-roles.md) — Revoke a user's membership in a security role.
- [Page Permissions](./system-administration/security-roles/page-permissions.md) — Control read, edit, and delete rights to pages within a security role.
- [Field Level Restrictions](./system-administration/security-roles/field-level-restrictions.md) — Hide or restrict individual fields from specific security roles.
- [Explicitly Secured Actions](./system-administration/security-roles/explicitly-secured-actions.md) — Special platform actions that must be explicitly granted through a security role.
- [Tools & Reports](./system-administration/security-roles/tools--reports.md) — Granting access to tools and reports via security roles.
- [API Procedures](./system-administration/security-roles/api-procedures.md) — Secure API stored procedure access through security roles.
- [Login, Create Account, & Password Reset](./system-administration/login-create-account--password-reset.md) — Administrator configuration for login flows, account creation links, and password reset.
- [Multi-Factor Authentication](./system-administration/multi-factor-authentication.md) — Enable and configure MFA (2FA) for your MinistryPlatform domain.
- [Authenticate Via Code](./system-administration/authenticate-via-code.md) — Configure code-based (passwordless) login as an alternative authentication method.
- [Authentication Log](./system-administration/authentication-log.md) — Monitor successful and failed login attempts across your users.

### Processes & Automation

- [Processes](./processes.md) — Introduction to the process engine; explains when and why to use processes for automation.
- [Workflow](./processes/workflow.md) — Conceptual overview of how processes, steps, submissions, tasks, and statuses relate to each other.
- [Process Fields](./processes/process-fields.md) — Field reference for the process record itself.
- [Create a Process (Walkthrough)](./processes/create-a-process-walkthrough.md) — Step-by-step guide to building a process from scratch.
- [Process Steps](./processes/process-steps.md) — Overview of the step types available within a process.
- [Shared Fields](./processes/process-steps/shared-fields.md) — Fields that appear on multiple step types.
- [Assign a Task](./processes/process-steps/assign-a-task.md) — Step type that creates a task and assigns it to a user.
- [Get Approval](./processes/process-steps/get-approval.md) — Step type that routes a record to a user for approval before continuing.
- [Send an Email](./processes/process-steps/send-an-email.md) — Step type that sends a templated email as part of a process.
- [Send a Text](./processes/process-steps/send-a-text.md) — Step type that sends an SMS message as part of a process.
- [Call a Webhook](./processes/process-steps/call-a-webhook.md) — Step type that fires an outbound HTTP webhook from within a process.
- [Run Procedure](./processes/process-steps/run-procedure.md) — Step type that executes a SQL stored procedure as part of a process.
- [Step Escalation](./processes/process-steps/step-escalation.md) — Automatically reassign or escalate a step if it is not completed within a set time.
- [Task Owner/Email From Fields](./processes/process-steps/task-owneremail-from-fields.md) — Configure who owns a task and which address email steps send from.
- [Create a Dynamic Contact Lookup](./processes/process-steps/create-a-dynamic-contact-lookup.md) — Generate the lookup string used to dynamically assign task targets to contacts.
- [Create a Dynamic User Lookup](./processes/process-steps/create-a-dynamic-user-lookup.md) — Generate the lookup string used to dynamically assign task targets to users.
- [Default Processes](./processes/default-processes.md) — Reference list of built-in processes included with MinistryPlatform.
- [Other Process Ideas](./processes/other-process-ideas.md) — Suggested process scenarios for common church workflows.
- [Special Considerations](./processes/special-considerations.md) — Edge cases and limitations to be aware of when designing processes.
- [Submit Multiple Records at the Same Time](./processes/submit-multiple-records-at-the-same-time.md) — How to trigger a process against a batch of records simultaneously.
- [Processes FAQ](./processes/processes-faq.md) — Answers to frequently asked questions about processes.

### Platform Customization

- [Field Management](./field-management.md) — Hide, require, reorder, or set defaults on page fields across the entire platform.
- [Filtered Drop-Down Lists](./filtered-drop-down-lists.md) — Restrict drop-down options based on values selected in other fields to simplify data entry.
- [Lookup Values](./lookup-values.md) — Manage the records that control drop-down menu options throughout the platform.
- [Image Mapping](./image-mapping.md) — Configure the images that represent contacts, events, groups, and other record types.
- [Pages & Sections](./pages--sections.md) — Customize page sections and control how sub-pages are structured.
- [Staff Stuff](./pages--sections/staff-stuff.md) — Platform pages designed specifically for internal staff use.
- [Time Off](./pages--sections/staff-stuff/time-off.md) — Track and manage staff time-off requests within MinistryPlatform.
- [Database Triggers](./database-triggers.md) — Overview of built-in database triggers that automate background tasks such as group enrollments, record syncs, and notifications.
- [Cloud File Storage](./cloud-file-storage.md) — Configure Azure-based cloud file storage as an alternative to local file storage.

### Infrastructure & Environment

- [Server Requirements](./server-requirements.md) — Hardware and software prerequisites for hosting a MinistryPlatform installation.
- [SSL Certificates](./ssl-certificates.md) — Overview of SSL certificate requirements; MinistryPlatform requires a valid certificate from a reputable authority.
- [Configuration](./ssl-certificates/configuration.md) — Steps to configure SSL certificates for your MinistryPlatform server.
- [Installation](./ssl-certificates/installation.md) — Step-by-step SSL certificate installation procedure.
- [Manage in MMC](./ssl-certificates/manage-in-mmc.md) — How to view and manage SSL certificates using Microsoft Management Console (MMC).

### Troubleshooting

- [Platform Errors](./platform-errors.md) — Documented solutions for common MinistryPlatform error messages (timeout, null values, ambiguous columns, circular references, and more).
- [Browser Issues](./browser-issues.md) — Overview of browser-related problems that can affect the MinistryPlatform interface.
- [Clear Local Storage in Chrome](./browser-issues/clear-local-storage-in-chrome.md) — How to clear local storage in Google Chrome to resolve display or login issues.
- [Clear Local Storage in Firefox](./browser-issues/clear-local-storage-in-firefox.md) — How to clear local storage in Mozilla Firefox to resolve display or login issues.

## Typical workflows

1. **Onboard a new staff user** — Create a contact record, then create the user account ([Creating User Accounts](./system-administration/users/creating-user-accounts.md)), assign the appropriate security roles ([Add Users to Security Roles](./system-administration/security-roles/add-users-to-security-roles.md)), set their congregation ([User Congregations](./system-administration/users/user-congregations.md)), and confirm their time zone ([Time Zones & Locale](./system-administration/users/time-zones--locale.md)).

2. **Build a new automated process** — Review the [Workflow](./processes/workflow.md) overview, define the process record using [Process Fields](./processes/process-fields.md), add steps (email, task, approval, webhook) via [Process Steps](./processes/process-steps.md), then walk through the complete [Create a Process (Walkthrough)](./processes/create-a-process-walkthrough.md).

3. **Restrict a field to authorized roles only** — Use [Field Level Restrictions](./system-administration/security-roles/field-level-restrictions.md) to hide a field from most roles while keeping it visible to privileged ones; for global hiding, use [Field Management](./field-management.md) instead.

4. **Tighten login security** — Enable [Multi-Factor Authentication](./system-administration/multi-factor-authentication.md), set password complexity via [Password Requirements](./system-administration/users/password-requirements.md) and [Domains/Accounts](./system-administration/domainsaccounts.md), and monitor activity in the [Authentication Log](./system-administration/authentication-log.md).

## Related sections

The pages in this section assume familiarity with core platform navigation covered in the general Platform help topics. Administrators building custom fields beyond what Field Management supports should consult the **Customizations > Extending the Platform** section, which covers SQL custom fields and API extensions. Process steps that send communications interact with email templates documented in the **Communications** section.
