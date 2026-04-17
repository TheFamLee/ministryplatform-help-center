---
title: "Vanco Integration"
description: "Integrate with Vanco to use its giving features in the PocketPlatform app."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/giving/vanco-integration"
section: "help-topics"
slug: "help-topics/pocketplatform/giving/vanco-integration"
topic_type: "topicref"
topic_id: "concept-jvpk7n5h"
uuid: "99604530-d2b9-11ee-bd83-02421039f189"
last_modified: "2026-03-04T00:17:31.948Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "PocketPlatform"
  - "Giving"
  - "Vanco Integration"
keywords:
  - "vanco"
  - "pocketplatform"
  - "Integration"
  - "portal"
  - "PocketPlatform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Vanco Integration

> Integrate with Vanco to use its giving features in the PocketPlatform app.

You can provide a seamless transition from several screens in your app to Vanco. To do this, you just need to add the Vanco Campaign ID to the Program record. Once you set the fund, its Statement Title displays in the Designation drop-down list in Vanco.

Note: For information on the Platform integration, see [Vanco](https://help.acst.com/en/ministryplatform/help-topics/integrations/vanco). Also see the [Vanco website](https://www.vancopayments.com/MinistryPlatform).

## How It Works

When individuals click Give in the app menu, they stay in the app and see the available options. They can select the designation or fund to give to, and enter the amount (at least $3.00). Then they click Give to enter their payment information on the vendor's website. Once the transaction is complete, they'll see a confirmation message and be directed back into the app where they left off.

![Image displaying a Giving page in the PocketPlatform app. There is a Choose an option drop-down list, the dollar amount on the right, and the blue Give button under those options.](../../../../assets/ea4665cb-58ce-4692-89c2-88db8df5eb62.png)

## Find a Vanco Campaign ID

1.  Log in to [MyVanco](https://app.myvanco.com/) using your email address as the Username.
2.  In the navigation menu, click Tiles.
3.  In the list, locate the Tile of the fund you want.
4.  Click the ellipsis at the end of that fund's row, and select Edit tile.
    
    ![](../../../../assets/99395c40-d2b9-11ee-bd83-02421039f189.png)
    
5.  Look at the URL in your browser's search bar. The Campaign ID for this fund is at the end, after "campaign/".
    
    ![](../../../../assets/99659c60-d2b9-11ee-bd83-02421039f189.png)
    
6.  Take note of the Campaign ID.

Repeat these steps for each fund you plan to set up.

## Set Up Funds

1.  Log in to MinistryPlatform.
2.  In the navigation menu, click Church Structure > Programs.
3.  Open the Program record you want to display as a designation in the app.
4.  Enter the Vanco Campaign ID associated with this Program.
    
    Tip: This is a good time to check that the Statement Title is entered the way you want it to display in the app.
    
5.  Click Save.

The fund displays (using the Statement Title value) in the Designation drop-down list in PocketPlatform. When the individual is directed to the Vanco website, the Vanco fund will be selected.

## Organizing Funds

By default, your app displays all Programs that have a value in the Vanco Campaign ID field. These Programs show in ascending order, sorted first by Online Sort Order then by Statement Title. (Statement Title is used because it is typically the most friendly name for the fund.)

-   If you don't enter an Online Sort Order on any Program records, they're sorted alphabetically by Statement Title in the app.
-   If you enter an Online Sort Order for some but not others, the funds without a value are sorted alphabetically before the ones with a value.

Here's an example to show this information in action. Let's say you have the following Program records:

| Program ID | Program Name | Statement Title | Online Sort Order | Vanco Campaign ID |
| --- | --- | --- | --- | --- |
| 1 | Tithes | Church Tithes | 1 | ABC-123 |
| 2 | Special Offering | Your Offering | \--- | DEF-456 |
| 3 | Missions | Global Missions | 3 | GHI-789 |
| 4 | Building Fund | Sanctuary Fund | 2 | \--- |
| 5 | Benevolence | Benevolence | 2 | JKL-012 |

Your app would display:

-   Your Offering
-   Church Tithes
-   Benevolence
-   Global Missions

If you decide to add an Online Sort Order of "4" to the Special Offering Program record, then your app would display:

-   Church Tithes
-   Benevolence
-   Global Missions
-   Your Offering

## Remove Funds

You can remove a fund from being visible in the app.

1.  Log in to MinistryPlatform.
2.  In the navigation menu, click Church Structure > Programs.
3.  Open the appropriate Program record.
4.  Locate the Vanco Campaign ID, and clear the field.
    
    ![](../../../../assets/1833e560-c3e7-11ee-be8e-02421039f189.png)
    
5.  Click Save.

This fund no longer displays in the Designation drop-down list in PocketPlatform.

Related concepts  

-   [Giving](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/giving)
-   [Vanco](https://help.acst.com/en/ministryplatform/help-topics/integrations/vanco)
