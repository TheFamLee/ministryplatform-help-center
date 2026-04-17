---
title: "Page Permissions"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/security-roles/page-permissions"
section: "help-topics"
slug: "help-topics/platform/advanced-users/system-administration/security-roles/page-permissions"
topic_type: "topicref"
topic_id: "concept-1782"
uuid: "e2f908d0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:42.182Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Advanced Users"
  - "System Administration"
  - "Security Roles"
  - "Page Permissions"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "While we designed MinistryPlatform with the casual user in mind, there's still plenty for the advanced user. It's what empowers you to do your church your way! If you have access to the Administration, System Setup, and System Lookup pages, you're an advanced user! The articles in this section tell you what you need to know to keep everything in good shape for all your users."
  - "System Administration"
  - "Security Roles"
  - "Page Permissions"
  - "administrator"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Page Permissions

To view and edit page permissions for a particular security role, go to Administration > Security Roles. The Pages are listed on the General tab of the Security Role record.

-   Pages display in alphabetical order.
-   Click the arrow to the left of a Page name to view its Sub-pages. Sub-pages display in alphabetical order under their Page.
-   While the list of Pages and Sub-pages is long, the header showing permissions freezes so you can scroll through the list.
-   To search for a specific Page or Sub-page, type its name in the search box and press Enter.
    
    Note: The search box returns the Page that matches the name you searched for. It also shows Sub-pages with that name and the Sub-page's parent page. It will not show other Sub-pages.
    
-   Click the image to the right of the search box to show only permissions associated with the Security Role. This is helpful to hunt down those smaller security roles.
-   Granted permissions are shaded so you can find them quickly.
-   The row you're on is highlighted so you can easily find your place.

## Read

Users can view and open records on any Page for which they have Read rights from at least one Security Role. A Folder shows in the main menu if a user has Read permissions to at least one Page in the section.

Note: You can only grant Read access to Read-only Pages.

## Edit

Users can edit records on any Page for which they have Edit rights from at least one Security Role. This includes the ability to create new records. The New button displays on the [main toolbar](https://help.acst.com/en/ministryplatform/help-topics/get-started/navigating-the-platform/main-menu). If enabled on the Page, the Copy button also displays. If needed, you can remove the New button from the page using the [Suppress New Button](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/pages/the-page-record) on the Page record.

## Assign

Users can bulk update records on any Page for which they have Assign rights from at least one Security Role. The Assign button displays in the action menu. This also includes updating details for a series, like recurring Events.

CAUTION: Mass Assign is an incredibly powerful right, and it can be difficult to correct mistakes. Use restraint when granting this power.

## Full

Users can bulk delete records on any Page for which they have Full rights from at least one Security Role. If needed, you can remove the New button from the Page using the [Suppress New Button](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/pages/the-page-record) on the Page record.

-   For Pages, the Delete button displays in the action menu.
-   Sub-pages have special considerations based on the Relation Type. See the different [Relation Types](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/sub-pages-tabs) for details.

## Explicitly Secured Actions

For other permissions (Export, Attach, and Secure), see [Explicitly Secured Actions](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/security-roles/explicitly-secured-actions).

Note: Pages in the System Setup and System Lookup sections are not listed in the Page list. Please view additional articles for more information on [System Setup](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/system-setup-section) or giving a user record [Setup Admin](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/users) rights.

## Edit a Security Role

1.  In the navigation menu, click Administration > Security Roles.
2.  Open the Security Role record that you want to edit.
    
    CAUTION: Be careful! There are some default security roles that must not be edited, deleted, or renamed. See [Default Role Descriptions](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/security-roles/default-roles#reference-1648) for the list.
    
3.  Click Edit.
4.  Select the option under the permission you'd like to grant for the security role. Repeat this as needed for other permissions.
5.  Click Save.

Users with the security role now have the updated permissions.

Note: Not seeing your changes take place after you saved? Try refreshing the page!
