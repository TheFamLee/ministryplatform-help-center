---
title: "BIS"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/integrations/bis"
section: "help-topics"
slug: "help-topics/integrations/bis"
topic_type: "topicref"
topic_id: "concept-8122"
uuid: "cc395d70-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:10.976Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Integrations"
  - "BIS"
keywords:
  - "background information services"
  - "Integration"
  - "portal"
  - "MinistryPlatform Integrations"
source: MinistryPlatform Help Center (ACS Technologies)
---

# BIS

Note: This integration requires setup by our [Support](https://account.acst.com) team. Review the information in this topic to make sure you provide the appropriate details.

The BIS Background Check Integration works with the Platform and BIS to facilitate and automate the creation, completion, and execution of Background Checks.

## Managing Background Checks

To manage Background Checks, see [Background Checks](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/background-checks).

## Cost

There is no charge from ACS Technologies for configuring the integration.

Fees from BIS are assessed as per each church's individual contract agreement.

## Supported Packages

Executive Level Package (Recommended for high-level staff positions)

-   MCI Plus; 7-year County/Statewide Searches (3) on primary name; Federal National Search; MVR; Education Verification (Highest completed); Employment Verification (2). Optional: Credit Check (Onsite inspection must be completed).

Mid-level Staff Package (Recommended for mid-level staff positions)

-   MCI Plus; 7-year County/Statewide Searches (3) on primary name; Federal National Search; MVR; Employment or Education Verification (1).

General Staff / Volunteer Package (Most commonly used for volunteers)

-   MCI Plus; 7-year County/Statewide Searches (1) on primary name. Recommendation: If driving, add MVR.

## Support

Ongoing support is provided by the BIS support team at Service@BISI.com.

## Resources

-   [Background Information Services, Inc Website](https://www.bisi.com/)
-   [Background Checks](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/background-checks)
-   [Background Check Request Tool FAQ](https://help.acst.com/en/ministryplatform/help-topics/tools/background-check-request-tool#r_mp_tools_background_check_request_faq)

## Step 1: Integration Sign-Up

You can use MinistryPlatform to submit Background Checks to BIS. Here's how to sign up.

1.  Email sales@bisi.com for information and an agreement.
2.  BIS will work with the church to determine what package best fits the need. The [BIS site](https://www.bisi.com/services.php) details your options.
3.  Once you created an account with BIS, email Support to deploy the tool to your Platform instance.

## Step 1b: Adjudication (Optional)

BIS reports display a flag for the discrepancy and no flag for clear results. View all results to ensure you understand those results and to confirm that you received the expected results.

Returned Background Check Results:

-   No flag: The Background Check record in the Platform has All Clear set to Yes.
-   Flag: The Background Check record in the Platform has All Clear set to Undefined so you can review and assess.

## Step 2: Platform Preparation

After Support deploys the BIS Background Check Tool, you can update your [configuration settings](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings).

1.  In the navigation menu, click Administration > Configuration Settings.
2.  Add your BIS credentials.
    1.  For COMMON, BackgroundCheckProvider, enter BIS.
    2.  For COMMON, BackgroundCheckOrderUrl, enter https://akeso.bisi.com/ThinkMinistry/index.php.
    3.  For COMMON, BackgroundCheckPackageUrl, enter https://akeso.bisi.com/API/Packages/GetPackageNamePerCustomer.php.
    4.  For COMMON, BackgroundCheckUsername, enter your BIS username.
    5.  For COMMON, BackgroundCheckPassword, enter your BIS password.
    6.  For TOOLS, BackgroundCheckCallbackUsername, create a username and securely provide it to BIS.
    7.  For TOOLS, BackgroundCheckCallbackPassword, create a password and securely provide it to BIS.

## Step 3: Review and Testing

Review the Initial Setup sections of these components of the integration, and customize as needed:

-   [Background Checks](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/background-checks)
-   [Background Check Request Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/background-check-request-tool)

## Step 4: Test Submission

1.  Using the [Add/Edit Family Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/addedit-family-tool), create two Contact records in MinistryPlatform.
    1.  This returns a sample report with records:
        
        -   First Name: Hank
        -   Last Name: Mess
        -   Email Address: Enter your own so you receive the background check request.
        
    2.  This returns a sample report with no records:
        
        -   First Name: Joe
        -   Last Name: Kleen
        -   Email Address: Enter your own so you receive the background check request.
        
2.  Create a test submission to ensure the integration works as configured.
3.  Select your test contacts, Hank Mess and Joe Kleen.
4.  Launch the [Background Check Request Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/background-check-request-tool).
5.  Select the contacts.
6.  Set the Background Check type.
7.  Set the ministry.
8.  Create the Background Check Request.
9.  Read the Certification of Use Terms.
10.  Click Complete.
     
     You should receive an acknowledgment that you submitted it successfully.
     
11.  Confirm there is a record on the Background Checks page.
12.  Once you receive the email requests, click the link and enter each Contact's fictional information:
     
     -   Hank (any middle initial) Mess, SSN: 333-22-1111; any date of birth, and any address.
     -   Joe (any middle initial) Kleen, SSN: 111-22-3333; any date of birth, and any address.
     
13.  Complete the BIS process, and submit the report.
14.  Confirm the results are entered in the Background Checks page.
