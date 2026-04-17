---
title: "OnlineGiving.Org Integration"
description: "Integrate with OnlineGiving.Org to use its giving features in the PocketPlatform app."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/giving/onlinegiving.org-integration"
section: "help-topics"
slug: "help-topics/pocketplatform/giving/onlinegiving.org-integration"
topic_type: "topicref"
topic_id: "concept-8962"
uuid: "17eb6ab0-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:43.912Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "PocketPlatform"
  - "Giving"
  - "OnlineGiving.Org Integration"
keywords:
  - "onlinegiving.org"
  - "Integration"
  - "portal"
  - "PocketPlatform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# OnlineGiving.Org Integration

> Integrate with OnlineGiving.Org to use its giving features in the PocketPlatform app.

You can provide a seamless transition from your giving app to OnlineGiving.Org. Did we mention that authentication is passed from PocketPlatform? That means users don't have to log in again, so it's truly seamless!

Note: For information on the MinistryPlatform integration, see the [OnlineGiving.Org](https://help.acst.com/en/ministryplatform/help-topics/integrations/onlinegiving.org) topic.

## How It Works

When individuals click Give in the app menu, they stay in the app and see the available options. They can select the designation or fund to give to, enter the amount (at least $3.00), then select whether to this is a one-time or recurring gift. Then they click Give to enter their payment information on the vendor's website. Once the transaction is complete, they'll see a confirmation message and be directed back into the app where they left off.

![Image displaying a Giving page in the PocketPlatform app. There is a Choose an option drop-down list, the dollar amount on the right, options to make the donation one-time, weekly, or monthly, and the blue Give button under those options.](../../../../assets/17f0c1e0-c3e7-11ee-be8e-02421039f189.png)

Tip: Want to customize or skip the Giving screen in the app? See [Customizing the Experience](#concept-zdui2uh9) for details!

To do this, you'll need to edit the Program record in MinistryPlatform to include a value for OLG Fund and, if needed, OLG Sub Fund. These values are available from OnlineGiving.Org. Once you add a fund or subfund, its Statement Title displays in the Designations drop-down list in PocketPlatform.

Note: Only someone with administrator access to your OnlineGiving.Org account can obtain the necessary values. For more information on performing any other actions in the OnlineGiving.Org admin panel, email their team at support@onlinegiving.org.

## Find and Add a Fund

Add a fund from your organization's OnlineGiving.Org site to display in the PocketPlatform app.

1.  Log in to your church's OnlineGiving.Org site, usually "https://churchname.onlinegiving.org/admin/" (where "churchname" is your church's name).
2.  In the sidebar, click Funds.
    
    The Funds List page displays all active and inactive/past Funds.
    
3.  Locate the Fund you want, click the corresponding gear icon in that row, and select Edit Fund in the menu.
    
    ![Example of an OnlineGiving.org site showing the Funds page, and a gear drop-down menu with an option to Edit Fund](../../../../assets/994a2520-d2b9-11ee-bd83-02421039f189.png)
    
    The Edit Fund page displays.
    
4.  Locate the Unique Keyword/Code field, and copy the text to use in a later step.
    
    ![Edit Fund page showing the Unique Keyword/Code Field with the text "Tithe & Offering".](../../../../assets/184b6500-c3e7-11ee-be8e-02421039f189.jpg)
    
5.  Scroll down to locate the MinistryPlatform Program & Pledge section. Confirm that the OLG Fund is assigned to a MinistryPlatform Program, and remember which Program ID is assigned. (For example, the Program ID below is "380".)
    
    ![MinistryPlatform Program & Pledge section showing the MinistryPlatform Program field with the selection "Program #380 - Tithes & Offerings (Statement Title: Tithes & Offerings)".](../../../../assets/18596ec0-c3e7-11ee-be8e-02421039f189.png)
    
6.  Log in to MinistryPlatform.
7.  In the navigation menu, click Church Structure > Programs.
8.  Locate the Program record you identified.
9.  Click Edit Record, and locate the OLG Fund field (near the bottom). In that field, paste the exact text you previously copied.
    
    ![Program record #380 in MinistryPlatform showing the OLG Fund field with the text "Tithe & Offering".](../../../../assets/186889f0-c3e7-11ee-be8e-02421039f189.jpg)
    
    Tip: This is a good time to check that the Statement Title is entered the way you want it to display in the app.
    
10.  Save the record.

The fund displays (using the Statement Title value) in the Designations drop-down list in PocketPlatform. When the individual is directed to the OLG website, the OLG Fund will be selected.

## Find and Add a Subfund

Add a subfund from your organization's OnlineGiving.Org site to display in the PocketPlatform app.

-   Before adding a subfund, make sure you [add the appropriate fund](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/giving/onlinegiving.org-integration#task-9215) to the Program record. Both the OLG Fund and OLG Sub Fund fields must be entered in order for a Sub Fund to display in the app.

1.  Log in to your church's OnlineGiving site, usually "https://churchname.onlinegiving.org/admin/" (where "churchname" is your church's name).
2.  In the sidebar, click Funds.
    
    The Funds List page displays all active and inactive/past Funds.
    
3.  Locate the Fund of the subfund you want, click the gear icon to the far-right in that row, and select Manage Sub Funds from the menu.
    
    ![Example of an OnlineGiving.org site showing the Funds page, and a gear drop-down menu with an option to Manage Sub Fund](../../../../assets/995ce9d0-d2b9-11ee-bd83-02421039f189.png)
    
    The Sub Funds page displays.
    
4.  Locate the subfund you want, click the gear icon to the far-right in that row, and select Edit Fund in the menu.
    
    ![Example of an OnlineGiving.org site showing the Subfund page, and a gear drop-down menu with an option to Edit Fund](../../../../assets/993627f0-d2b9-11ee-bd83-02421039f189.png)
    
5.  Locate the Unique Keyword/Code field, and copy the text to use in a later step.
6.  Scroll down to locate the MinistryPlatform Program & Pledge section. Confirm that the OLG Fund is assigned to a MinistryPlatform Program, and remember which Program ID is assigned.
7.  Log in to MinistryPlatform.
8.  In the navigation menu, click Church Structure > Programs.
9.  Locate the Program record you identified.
10.  Click Edit Record, and locate the OLG Sub Fund field (near the bottom). In that field, paste the exact text you previously copied.
     
     Tip: This is a good time to check that the Statement Title is entered the way you want it to display in the app.
     
11.  Ensure that the OLG Fund field is also entered. If not, [add the fund](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/giving/onlinegiving.org-integration#task-9215) now.
12.  Save the record.

The subfund displays (using the Statement Title value) in the Designations drop-down list in PocketPlatform. When the individual is directed to the OLG website, the OLG Sub Fund will be selected.

## Reordering Funds in the App

Once added, funds and sub-funds display alphabetically by Program name in the app. However, you can reorder items based on the [Online Sort Order field](https://help.acst.com/en/ministryplatform/help-topics/platform/church-structure/programs-ministry-efforts/create-a-program) on the Program record. The app orders items first by the Online Sort Order then by the Program name.

## Remove Funds

You can remove a fund from being visible in the app.

1.  Log in to MinistryPlatform.
2.  In the navigation menu, click Church Structure > Programs.
3.  Open the appropriate Program record.
4.  Locate the OLG Fund, and clear the field.
5.  If applicable, locate the OLG Sub Fund, and clear the field.
    
    ![OLG Fund field and OLG Sub Fund field](../../../../assets/994d0b50-d2b9-11ee-bd83-02421039f189.png)
    
6.  Save the record.

This fund no longer displays in the Designation drop-down list in PocketPlatform.

## Customizing the Experience

Decide how the OnlineGiving.Org integration should work for users in your PocketPlatform app.

There are a few ways to customize your users' experience. But remember, you must contact [Support](https://account.acst.com) to recompile your app in order for these customizations to display.

Giving Screen

You can use either text values for the heading and body or use the [General Content Engine](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/general-content-engine-gce) (GCE) screen.

If you don't want to show the giving screen at all and instead send users directly to the OnlineGiving.Org website, consider adding a link in your navigation. You can edit your app navigation via the [App Manager](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/pocketplatform-app-manager), or contact [Support](https://account.acst.com) for assistance. This link can automatically log in the authenticated user and allow them to enter their gift directly with the vendor.

Contribution Statements

You can show or hide the link to view contribution statements on the Giving screen.

Default is `olgShowContributionStatementLink: false, preferredForwardBufferDuration: 0`

Recurring Giving

You can show or hide the options for recurring gifts (One-Time, Weekly, and Monthly) on the Giving screen.

Default is `olgShowRecurring: false`

Links to the OnlineGiving.Org Website

You can link to different pages of the OnlineGiving.Org website from PocketPlatform screens. And, user authentication is passed from the app to their site, so users don't have to log in again!

To add a link in your navigation menu, use the [App Manager](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/pocketplatform-app-manager) (expand Giving and locate Custom OLG) or contact [Support](https://account.acst.com) for assistance. To add a link to a List of Lists or Announcement record, just enter the Link URL with "(onlineGiving)" directly in front of the URL. For example:

-   Recurring gifts list- `(onlineGiving)https://<your OnlineGiving website>/donate/recurring`
-   Contribution statement- `(onlineGiving)https://<your OnlineGiving website>/statement`
-   Custom giving form- `(onlineGiving)https://<your OnlineGiving website>/donate/form/171`
-   Household Invoices page- `(onlineGiving)https://<your OnlineGiving website>/donate/mp_invoices`

Related concepts  

-   [Giving](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/giving)
-   [OnlineGiving.Org](https://help.acst.com/en/ministryplatform/help-topics/integrations/onlinegiving.org)
