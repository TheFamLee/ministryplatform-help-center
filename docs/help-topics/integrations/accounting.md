---
title: "Accounting"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/integrations/accounting"
section: "help-topics"
slug: "help-topics/integrations/accounting"
topic_type: "topicref"
topic_id: "concept-bxlq1ji9"
uuid: "09d9f35c-db20-4ffe-a9bd-27109c4594bd"
last_modified: "2026-03-04T00:16:56.133Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Integrations"
  - "Accounting"
keywords:
  - "realm"
  - "accounting"
  - "realm accounting"
  - "Integration"
  - "video"
  - "portal"
  - "MinistryPlatform Realm_Accounting Integrations"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Accounting

Say goodbye to custom exports needed for each donation source and hello to real-time financial reporting with the integration of Accounting and MinistryPlatform! Give your accounting staff peace of mind as your church's financial data, including your programs and deposits, will flow in real time between your products.

Here are some of the benefits for your accounting staff:

-   See real-time financial information in Accounting. With this integration, programs and deposits display from the Platform, then you can review deposits and post to Accounting.
-   Count on accurate and consistent financial reporting. This integration reduces the chance of data discrepancies.
-   No longer worry about managing imports and exports into multiple systems to manage church finances. And, there's no more need to build custom exports.

## Watch & Learn

[Watch on Vimeo](https://vimeo.com/1032386010)

## Cost

There is no charge from ACS Technologies for configuring the integration.

Fees for using this integration are assessed as per each church's individual contract agreement. Transaction processing rates apply.

## Transition

If you're using Accounting, you can integrate it with MinistryPlatform at any time. Follow the integration steps on the [Platform side](#task-dfwjivty) and the [Accounting side](#task-pmj89p50), then you'll be able to use the [Create Deposit Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/create-deposit-tool) to post from MP to Accounting. If you need help with your transition, contact [Support](https://account.acst.com).

## See Also

-   [Accounting How To](https://help.acst.com/en/egiving/how-to/giving/online-giving) - Topics for how to complete tasks in Accounting.
-   [Accounting Release Notes](/db/organizations/acstech/repositories/production-portal/documentation/documents/Giving/Whats_New/Giving_Release_2024/c_mp_int_june_12_2024.dita) - See what's new in Accounting.

Related concepts  

-   [Integrations](/accounting/how-to/accounting/integrations)

Related tasks  

-   [Integrate MinistryPlatform with Accounting](/accounting/how-to/accounting/integrations/integrate-ministryplatform-with-accounting)
-   [Post Transactions](/accounting/how-to/accounting/transactions/post-transactions)

## Step 1: In MinistryPlatform

There are some things related to the Accounting integration that are already set up for you in MinistryPlatform. Be aware that these exist, but there's no action needed on your part:

-   The Realm Accounting record under Lookup Values > Integration Definition Types is needed on the back end.
-   The Realm Accounting record under Administration > Account Information contains the API key and other information for the integration.
-   The createDeposit.postToRealmAccounting application label under System Setup > Application Labels is where you can customize the option wording in the Create Deposit tool.

Confirm or enter your site number:

1.  If you're using MinistryPlatform as a standalone instance (that is, a single church that's not part of a bigger organization), then the site number should be set on your Domain record. Go to System Setup > Domains/Accounts, open your Domain record, and confirm the Site Number is there.
2.  If you're using MinistryPlatform as an organization (such as a diocese with multiple parishes sharing the same instance), then you'll need to enter the Site Number on the Congregation or Parish record rather than the Domain record. Go to Church Structure > Congregations or Parishes, open the appropriate record, and enter the Site Number for that congregation/parish. Repeat this for any congregation/parish that has a site number assigned to their Accounting integration.
    
    Tip: Where do I find the site number? In Accounting, an administrator can click the ministry hub in the top-left corner, then System Settings, then Account Summary. The highlighted box to the right of the Profile information lists the site number for the congregation/parish.
    

Request your API Key token:

3.  Contact your Implementation or Support representative to request your token for this integration.
4.  We'll handle the rest!
    
    Once you request your token, we'll set up the Realm Accounting record in your system. If you have multiple congregations/parishes, you'll see a Realm Accounting record for each one with their own unique token.
    

## Step 2: In Accounting

-   You must be an Accounting Admin in Accounting to enable the MinistryPlatform integration inside of Accounting.

Enable Your Integration:

1.  Log in to your Accounting site.
2.  In the top-left corner, click your site name then Accounting. Then click Integrations.
    
    If you don't see this item in the menu, check to make sure you are have Accounting Admin rights in Accounting.
    
3.  Locate the MinistryPlatform integration, and click Enable Integration.
4.  Review the information to understand what is needed for the integration. When you're ready, click Enable Integration.
    
    The integration is enabled! To confirm this, you can go to Transactions > General Ledger, and you should now see the MinistryPlatform tab at the top.
    
    If you don't see this tab, check to make sure you are have Accounting Admin or GL Specialist rights in Accounting.
    

Review Your Program Mappings:

5.  In the top-left corner, click your site name then Accounting. Then click Integrations.
6.  Locate the MinistryPlatform integration, and click Review Mappings.
    
    The programs that display have been pushed in from MinistryPlatform.
    
7.  Review your mappings to make sure all accounts from MinistryPlatform match their Accounting equivalents. See the relevant Accounting help topics if you need to [edit a mapping](/accounting/how-to/accounting/integrations/review-mappings#accounting_edit_a_mapping) or [remove a mapping](/accounting/how-to/accounting/integrations/review-mappings#accounting_remove_a_mapping).

Your programs are mapped, and your deposits are flowing into Accounting!

Once integration setup is complete:

-   MinistryPlatform users can post deposits to Accounting General Ledger using the [Create Deposit Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/create-deposit-tool).
-   The Accounting Admin and GL Specialist can view and post deposits under Transactions > General Ledger on the MinistryPlatform tab. For steps on completing tasks, see the [Accounting](/accounting/how-to/accounting) Help Center.

Note: In Accounting, you can see the programs (labeled as the Description in the deposit details) and the associated checking and offset accounts. If there is not an account mapped to the program, you're prompted to add that account mapping. Deposits cannot be posted to Accounting if the program is not associated with an account.

Note: You can remove a transaction from Accounting if, for example, you made a mistake when posting the deposit. Once you correct it in MinistryPlatform and post again, the deposit will push back through to Accounting.

Tip: Need to see which posted transactions came in from MinistryPlatform? In Accounting, open the filter on the Posted tab and select MinistryPlatform from the Posted From drop-down list.
