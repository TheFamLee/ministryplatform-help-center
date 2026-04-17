---
title: "Admins: Setting Up New Users"
description: "End-to-end guide for church administrators to onboard new staff into MinistryPlatform, covering account creation, permissions configuration, password management, and user troubleshooting tools."
section: "guides"
path: "docs/guides/admins-setting-up-new-users"
type: "section-index"
page_count: 4
source: MinistryPlatform Help Center (ACS Technologies)
---

# Admins: Setting Up New Users

This guide walks church administrators through the full process of onboarding a new staff member or volunteer as a MinistryPlatform user — from sharing the signup link and configuring security roles, user groups, and global filters on the User record, to handling password resets and using the impersonation feature to verify or troubleshoot a new user's access.

## Key concepts

- **User record** — the central configuration point for each MinistryPlatform user, containing tabs for security roles, user groups, delegate permissions, ministry restrictions, preferences, and global filters.
- **Security roles** — define what a user can see and do within MinistryPlatform; every user must have at least one role before they can be impersonated.
- **User groups** — collections of users that can be managed and communicated with as a unit.
- **Global filters** — restrict a user's view to specific congregations or parishes; leaving these blank grants access to all.
- **Ministries Allowed** — optionally limits a user to records belonging to a specific ministry or department.
- **Impersonation** — allows a high-level admin (SPoC) to view MinistryPlatform exactly as another user sees it, useful for troubleshooting and training.
- **Direct links** — custom URLs appended to your church's MinistryPlatform base URL that bypass the login screen and send users directly to account creation or password reset screens.

## Pages (in recommended reading order)

- [Share Your MinistryPlatform URL](./share-your-ministryplatform-url.md) — How to construct and distribute a direct signup link so new users can create their MinistryPlatform account without navigating through the login screen.
- [Set Up the User](./set-up-the-user.md) — Step-by-step instructions for configuring a new user's permissions, security roles, user groups, delegate access, ministry restrictions, preferences, and global filters via the User record.
- [Resetting User Passwords](./resetting-user-passwords.md) — Overview of password requirements and how to create a direct link that sends users straight to the password reset screen.
- [Impersonating Users](./impersonating-users.md) — How to enable and use the impersonate feature to see MinistryPlatform through another user's eyes for troubleshooting, training, or verifying security role setup.

## Typical workflow

1. **Generate a signup link.** Append `ministryplatformapi/oauth/create` to your church's MinistryPlatform URL and send it to the new user so they can create their account. See [Share Your MinistryPlatform URL](./share-your-ministryplatform-url.md).
2. **Open the new user's User record.** Navigate to Administration > Users and open the record that was created when the user signed up.
3. **Assign security roles.** On the Roles tab, add the security role(s) appropriate to the user's responsibilities. See [Set Up the User](./set-up-the-user.md).
4. **Add to user groups.** On the User Groups tab, place the user in any relevant groups.
5. **Configure optional restrictions.** Use the Ministries Allowed tab to limit the user to a specific ministry, and the Global Filters tab to restrict access to one or more congregations or parishes, if needed.
6. **Review preferences and delegate access.** Check the Preferences tab for default display settings and the Delegate Of tab if the user will send messages on behalf of other contacts.
7. **Handle password issues.** If the user has trouble logging in, send a direct reset link by appending `ministryplatformapi/oauth/reset` to your MinistryPlatform URL. See [Resetting User Passwords](./resetting-user-passwords.md).
8. **Verify the setup by impersonating the user.** If you have Can Impersonate enabled on your own User record, impersonate the new user to confirm they can see exactly what they should. See [Impersonating Users](./impersonating-users.md).

## Related sections

- `docs/help-topics/platform/advanced-users/system-administration/security-roles` — detailed reference for creating and managing security roles.
- `docs/help-topics/platform/advanced-users/system-administration/user-groups` — reference for user group configuration and management.
- `docs/help-topics/platform/advanced-users/system-administration/users` — full reference for the User record, user preferences, and password requirements.
- `docs/help-topics/platform/advanced-users/system-administration/global-filters` — reference for congregation and parish filter setup.
