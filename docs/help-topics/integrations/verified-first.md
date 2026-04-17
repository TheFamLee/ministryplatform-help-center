---
title: "Verified First"
description: "The Verified First integration works with the Platform to facilitate and automate everything you need for Background Checks."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/integrations/verified-first"
section: "help-topics"
slug: "help-topics/integrations/verified-first"
topic_type: "topicref"
topic_id: "concept-7935"
uuid: "cc4ce570-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:11.014Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Integrations"
  - "Verified First"
keywords:
  - "verified first"
  - "verifiedfirst"
  - "Integration"
  - "webinar2"
  - "portal"
  - "MinistryPlatform Integrations"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Verified First

> The Verified First integration works with the Platform to facilitate and automate everything you need for Background Checks.

## Overview

With this integration, you can connect the Platform with the Verified First background screening solution. After it's set up, you can request a background check using the Background Check Request Tool in MinistryPlatform. That request goes to Verified First using the credentials in your configuration settings.

Once Verified First receives results for your background check request and you approve it in the [Verified First client portal](https://portal.verifiedfirst.com/#/login), the records update in the Platform. Finally, the nightly routine updates the relevant dates for you, including Background Check Submitted, Background Check Returned, and Background Check Expires.

## Managing Background Checks

To manage Background Checks, see [Background Checks](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/background-checks).

Important: You must process background checks for Drug Screening and I-9 Employment Eligibility using the [Verified First client portal](https://portal.verifiedfirst.com/#/login). You cannot use the Background Check Tool for these requests because they require written justification.

## Cost

There is no charge from ACS Technologies for configuring the integration.

Fees from Verified First are assessed as per each church's individual contract agreement.

## Watch & Learn

[Watch on Vimeo](https://vimeo.com/781135161)

## See Also

-   [Verified First Client Resource Center](https://help.verifiedfirst.com/hc/en-us)
-   [Working with Background Checks](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/background-checks)
-   [Verified First Background Check Request Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/background-check-request-tool)

## Step 1: Create an Account with Custom Packages

-   Before you can set up your integration, you must have an account with Verified First.

Contact [Verified First](https://verifiedfirst.com/partner/ministryplatform/) to set up an account and create the [packages](https://verifiedfirst.com/background-screening/) you want to have. You can customize these packages and have as many as you need.

## Step 2: Initiate Setup in MinistryPlatform

There are a few initial values you must set in the Platform to integrate.

1.  In the navigation menu, click Lookup Values > Background Check Types.
2.  Click New Background Check Type.
3.  Enter the necessary information:
    
    -   Background Check Type – The Verified First package name.
    -   Package Service Code – The package GUID from the package URL.
    
4.  Optional: Set the following values:
    
    -   Months Till Expires
    -   Expiring Soon Days
    -   Type Needs Review
    
5.  Click Save.
6.  Repeat these steps for each separate package you want to add.

## Step 2a: Adjudication (Optional)

All Verified First packages include adjudication except SSTrace + MVR. When MinistryPlatform receives a post back from Verified First with a Completed status and a Ready for Review adjudication value, the status updates in the Platform, but the All Clear field remains undefined.

After a church staff member reviews and approves the report in the [Verified First portal](https://portal.verifiedfirst.com/#/login), Verified First sends another post back to MinistryPlatform with an Approved adjudication value. At that point, the All Clear field updates to Yes.

## Step 2b: Prepare MinistryPlatform

1.  In the navigation menu, click Administration > Configuration Settings.
2.  Update your Verified First credentials:
    
    -   COMMON, BackgroundCheckProvider: This should be "Verified First".
    -   COMMON, BackgroundCheckUsername: The username provided by Verified First.
    -   COMMON, BackgroundCheckPassword: The password provided by Verified First.
    -   COMMON, BackgroundCheckOrderUrl: The endpoint URL provided by Verified First. This is where MinistryPlatform will send background check requests.
    -   COMMON, BackgroundCheckPackageUrl: The endpoint URL provided by Verified First. This is where MinistryPlatform will retrieve a list of packages.
    -   TOOLS, BackgroundCheckCallbackUsername: The username that Verified First will use to authenticate with MinistryPlatform for postback requests. You create this and give it to Verified First.
    -   TOOLS, BackgroundCheckCallbackPassword: The password that Verified First will use to authenticate with MinistryPlatform for postback requests. You create this and supply it to Verified First.
    

## Step 3: Submit a Test

1.  Using the [Add/Edit Family Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/addedit-family-tool), create two Contact records in MinistryPlatform.
    1.  This returns a sample report with records:
        
        -   First Name: Hank
        -   Last Name: Mess
        -   Email Address: Enter your own so you receive the background check request.
        
    2.  This will return a sample report with no records:
        
        -   First Name: Joe
        -   Last Name: Clean
        -   Email Address: Enter your own so you receive the background check request.
        
2.  Create a test submission to ensure the integration works as currently configured.
3.  Select your test contacts, Hank Mess and Joe Clean.
4.  Launch the [Background Check Request tool](https://help.acst.com/en/ministryplatform/help-topics/tools/background-check-request-tool) from a selection or record. You can also launch the tool and search for your test records inside the tool.
5.  Set the Background Check type.
6.  Optional: Select the Ministry.
7.  Optional: Add notes to the Notes field.
8.  Click Submit to create the background checks and submit them to Verified First.
9.  You'll receive an acknowledgment that you submitted it successfully.
10.  Confirm there is a new record on the Background Checks page.
11.  After you receive the email requests, click the link and enter each Contact's fictional information.
     
     Tip: You can get the fictional information from [the Verified First testing documentation](https://help.verifiedfirst.com/hc/en-us/articles/360047147431-How-to-Submit-a-Test-Order-in-the-Portal).
     
12.  Follow the link provided on the Background Check record to review and optionally approve the report.
13.  Confirm the results are on the Background Checks page.

If you need assistance with any of these steps, contact [Support](https://account.acst.com).
