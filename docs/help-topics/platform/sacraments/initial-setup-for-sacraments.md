---
title: "Initial Setup for Sacraments"
description: "An outline of the initial setup requirements for sacraments, including configuration steps and navigation options for both Catholic and non-Catholic menus."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/sacraments/initial-setup-for-sacraments"
section: "help-topics"
slug: "help-topics/platform/sacraments/initial-setup-for-sacraments"
topic_type: "topicref"
topic_id: "concept-3198"
uuid: "ed114350-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:17:28.387Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Sacraments"
  - "Initial Setup for Sacraments"
keywords:
  - "milestones to sacraments"
  - "migrate milestones"
  - "set up sacraments"
  - "add sacraments"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Initial Setup for Sacraments

> An outline of the initial setup requirements for sacraments, including configuration steps and navigation options for both Catholic and non-Catholic menus.

## Before You Begin

You may have set up a Milestones page labeled as "Sacraments" before this feature was available. If you plan to use our Sacraments section instead, we recommend you hide or rename your old page. That way, staff won't confuse the two and wonder why they don't see what they expect to in the sacrament pages.

1.  Hide or rename any pages labeled as "Sacraments".
    
    1.  To hide a page (if you no longer need it), an admin can go to Administration > Security Roles and remove the [Page Permissions](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/security-roles/page-permissions) for the old page from all security roles.
    2.  To rename a page (if you plan to use it for something else), an admin can go to System Setup > Pages, locate the old page, and change the Display Name and any other fields as needed.
    
2.  Consider hiding any related fields you may have added to reduce clutter in your system.
    
    1.  To hide a field that's no longer needed, an admin can go to System Setup > Field Management, locate the old field, and set Hidden to Yes.
    2.  You should also make sure the old field has Required set to No, and enter a Default Value if applicable. This can help minimize friction during the transition from your custom solution to the Sacraments feature.
    
3.  Let your staff know about this change!
    
    1.  That way, staff will understand where their familiar pages or fields went and what they should use instead.
    

## Available Sacrament Pages

Here's what the Sacrament section looks like in Catholic and non-Catholic navigation menus, with all available options included:

| *Catholic Menu* | *Non-Catholic Menu* |
| --- | --- |
| ![Catholic menu showing the Sacraments folder containing the following pages: All Sacraments, Baptism, Reconciliation Prep, First Communion, Confirmation, Marriage, Holy Orders, Anointing of the Sick, Death/Funeral Register, All Sponsors, Sacrament Places, and Dioceses](../../../../assets/9f04262d-fd53-4cb5-b917-8284c31a499e.png) | ![Non-Catholic menu showing the Sacraments folder containing the following pages: All Sacraments, Baptism, Marriage, All Sponsors, and Sacrament Places](../../../../assets/8aedcf1f-e10f-4c54-a95e-24b3d3e5d43c.png) |

## Determine Which Sacraments to Track

Here are the default pages that display right out of the box:

-   Catholic instances see:
    -   Baptism
    -   First Communion
    -   Confirmation
    -   Marriage
    -   Holy Orders
-   Non-Catholic instances see:
    -   Baptism
    -   Marriage

Other pages (like Reconciliation Prep and Anointing of the Sick) are also available. If you want to show, hide, or rename any of these pages, contact [Support](https://account.acst.com) for assistance with modifying System Lookups.

## Add the Necessary Locations

It may be important to note the locations where sacraments are performed. This is usually a parish or sacrament place in your diocese or district.

Catholic instances have a default list of dioceses and parishes, but you can add more as needed. Non-Catholic instances can decide whether to add their organization's structure into MinistryPlatform. You may choose to only add the necessary locations.

To add dioceses or districts:

1.  In the navigation menu, click Sacraments > Dioceses or Districts.
2.  Check to make sure the location you want to add is not already in the list.
3.  Click New at the top.
4.  Enter the necessary information.
5.  Click Save.

To add parishes or sacramental places:

6.  In the navigation menu, click Sacraments > Sacrament Places.
7.  Check to make sure the location you want to add is not already in the list.
8.  Click New at the top.
9.  Enter the necessary information.
10.  For Diocese/District, select the associated location.
11.  Click Save.

## Define Sponsor Types

Sponsor types describe the role of the person in relation to a sacrament. This may be a person who will guide and assist a candidate (such as a godparent), a witness or proxy, or even the next of kin (which is important when recording death and funeral information).

Some sponsor types are set up by default, but you can add or edit them as needed.

1.  In the navigation menu, click Lookup Values > Sponsor Types.
2.  Click New at the top, or open an existing sponsor type to edit it.
3.  Enter the necessary information.
4.  Click Save.

## Give Users Access

Initially, the Sacraments section and pages are only visible to Admin users (those with Admin set to Yes). You must give people permission to view and manage sacramental records using a security role. You can add a new security role or update existing ones to include this access.

1.  In the navigation menu, click Administration > Security Roles.
2.  Click New at the top, or open an existing security role to edit it.
3.  Enter the necessary information, and select the appropriate access for each page related to sacraments, including the following:
    
    Note: Items with an asterisk (\*) indicate pages in Catholic instances only.
    
    -   All Sacraments
    -   All Sacraments > Sponsors
    -   All Sponsors
    -   Baptisms
    -   Baptisms > Sponsors
    -   Communions \*
    -   Communions > Sponsors \*
    -   Confirmations \*
    -   Confirmations > Sponsors \*
    -   Deaths \*
    -   Deaths > Sponsors \*
    -   Dioceses or Districts
    -   Marriages
    -   Marriages > Sponsors
    -   Members or Participants > Sacraments
    -   Ordinations \*
    -   Sacrament Places
    -   Sacrament Types
    
4.  Click Save.

Related concepts  

-   [Sacraments](https://help.acst.com/en/ministryplatform/help-topics/platform/sacraments)

Related tasks  

-   [Create Sacramental Records](https://help.acst.com/en/ministryplatform/help-topics/platform/sacraments/managing-sacramental-records#task-7293)
-   [Add Sponsors](https://help.acst.com/en/ministryplatform/help-topics/platform/sacraments/managing-sacramental-records#task-3482)
-   [View & Manage Sacramental Data](https://help.acst.com/en/ministryplatform/help-topics/platform/sacraments/managing-sacramental-records#concept-8823)
