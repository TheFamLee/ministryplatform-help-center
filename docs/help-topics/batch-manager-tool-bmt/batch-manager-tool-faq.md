---
title: "Batch Manager Tool FAQ"
description: "Learn answers to common questions about the Batch Manager Tool (BMT), including usage, compatibility, security, troubleshooting, and common BMT errors."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/batch-manager-tool-faq"
section: "help-topics"
slug: "help-topics/batch-manager-tool-bmt/batch-manager-tool-faq"
topic_type: "topicref"
topic_id: "reference-995"
uuid: "219468a0-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:42:17.995Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Batch Manager Tool (BMT)"
  - "Batch Manager Tool FAQ"
keywords:
  - "scanning service repair"
  - "account numbers"
  - "pledge management"
  - "program refresh"
  - "export batches"
  - "cash donations"
  - "cloud storage"
  - "scanner support"
  - "check endorsement"
  - "donation processing"
  - "troubleshooting"
  - "Windows compatibility"
  - "scanning service"
  - "security roles"
  - "BMT"
  - "Batch Manager Tool"
  - "Errors"
  - "Frequently_Asked_Questions"
  - "portal"
  - "MinistryPlatform BMT"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Batch Manager Tool FAQ

> Learn answers to common questions about the Batch Manager Tool (BMT), including usage, compatibility, security, troubleshooting, and common BMT errors.

Q1: How many people can use the Batch Manager Tool?

Anyone with the appropriate security role can use the Batch Manager Tool. There is no limit to how many people can have these roles or how many machines you can install the Batch Manager Scanning Service on.

Q2: Do I have to run the Batch Manager Tool on a Windows machine?

No, you can use the Batch Manager Tool from any machine with internet access. However, to use a scanner with the Batch Manager Tool, you must have a Windows machine (with Windows 11 or higher) to use the [Batch Manager Scanning Service](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/bmt-configuration).

Q3: What if we use RemitPlus?

You can continue to use RemitPlus with the Batch Manager Tool. However, the BMT performs many of the same functions that RemitPlus, like reading the check amount and creating of the [X937 file for bank processing](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/exporting-a-batch/x937-file-setup). So, you don't need to have or use RemitPlus to leverage those features. See [Using RemitPlus with BMT](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/importing-a-batch/using-remitplus-with-bmt) for a comparison of the applications.

Q4: How is the Batch Manager Tool updated?

We update the Batch Manager Tool like any of our other applications. If we updated the Batch Manager Scanning Service, you'll install the update when you log in to the BMT. The scanning service remembers your selected device.

![Image displaying the Scanner Not Ready dialog box.](../../../assets/0815d201-ef4c-4cef-908b-00cabb8b6374.png)

Q5: Can I edit the Batch Manager Tool security roles?

No, you should not edit, copy, or rename either of the [Batch Manager Tool security roles](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/bmt-configuration). Use [values or defaults](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/bmt-configuration/values--defaults) to control available options for users.

Q6: Can I use the Batch Manager Tool to make corrections to previously processed donations?

Yes, you may use the Batch Manager Tool to process correcting entries if you want to create new, offsetting entries.

*NSF (Returned) Checks*

You can process returned checks as negative entries. The batch total, donation amount, and distribution amounts should all be negative. Most often a batch is made up of a single NSF check if you posted that amount to your bank statement separately.

*Adjusting Entry (Wrong Program)*

If you want to offset a prior donation that you already batched and exported to the accounting system, you may create a $0 batch with $0 donation amount with two designations that net to $0. One designation subtracts from the original program, and the other adds to the correct program.

Note: To validate and finalize this type donation, the $0 donation must have non-zero dollar distributions and the distribution total must equal the donation amount of $0.

Q7: Can the Batch Manager Tool endorse checks?

MinistryPlatform churches use a variety of scanners. The scanner has physical endorsement capability (ink printing the endorsement onto the physical check). Currently, the Batch Manager Scanning Service has endorsement capability for all supported Canon, Digital Check, and Epson model scanners with physical endorsement capabilities. For further information on physical endorsement set up, see [Scanning Checks](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/scanning-checks).

Q8: What if we use a scanner that is not on the list of supported scanners?

We intend to continue to add more [supported scanners](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/install-your-check-scanner#reference-5373) over time. If you have a favorite scanner, please send a suggestion to [Support](https://account.acst.com) with the model information so that we can put it on our list for consideration!

Q9: Is it secure to process our donations on the BMT? Does our donation information then live on the ACS Technologies server?

The BMT is a web application that is stored on the ACS Technologies server in the cloud. The data, however, is stored on *your* server. The data flows through the ACS Technologies server as it would any other network, and no check images are stored or saved anywhere on our servers at any time.

Q10: Can cash donations be added to a batch that already has a payment type of check?

We recommend you create a separate batch for cash donations so that you can set the payment type as cash in the [batch properties](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/create-a-new-batch). Then, any donations you add to that batch have a payment type of cash. If you add cash donations to a check batch, you'd need to change the payment type to cash on the donation record in the Platform (you can't change this in the BMT).

Q11: I can't see the "X" to delete a donation and/or a distribution. What happened?

If you can't see the X to delete a donation or distribution, press Ctrl and \- (minus key) to adjust your screen resolution and zoom.

Q12: I can't see all my unfinalized batches in the open dialog box.

First, check your [BMT security role](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/bmt-configuration) to ensure you have rights can see all batches, not just your own. The Open Batch dialog box shows the 50 most recent unfinalized batches. You should finalize batches in accordance with your deposits, so you'll typically finalize all batches within one week. That said, if you finalize the batches you can open, the tool shows you the older batches since they are ordered by date.

Q13: In the Multiple Matches drop-down list, I see the same donor multiple times, but when I search on the Donors page in the Platform, the donor is not duplicated?

This is because there are duplicate donor accounts for the same donor. See [Donor Accounts](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/donor-accounts) for the solution.

Q14: How do I know what version of BMT I am using?

Make sure that you always go to or have bookmarked this link https://{your platform domain}.ministryplatform.com/batchmanager to ensure you are always taken to the most updated version of the BMT. You can find the version number in the URL and next to the application name.

Q15: I exported the batches, but I need to be able to export them once again, how do I make them available?

With the export option, you can create a deposit with the selected batches. From the Platform, delete the deposit you created (unassigning the batches) and re-export the batches in the BMT.

Q16: I edited a program or event to be available on the BMT, how can I get it to show up?

The BMT refreshes every ten minutes. To manually refresh, click your name then Clear Cache. This refreshes information related to programs, events, donors, and configuration settings.

![Image of the user drop-down menu expanded to display the Clear Cache option](../../../assets/597faedc-49d0-409f-82e4-faba51fc6fd5.png)

Q17: Why is there a donor in the Pledge drop-down list who has no active pledge?

If the donor's spouse has an active pledge, the spouse also appears in the Pledge drop-down list.

Q18: Why is the ABA/Account/Item Number field grayed out on my donation row?

Scan a check or import a batch to read a ABA, Account, and Item Number fields. If these fields are grayed out, you must edit them using the Edit MICR Data dialog box. See [Scanning Checks](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/scanning-checks) for more details.

Q19: Why can I or can't I see the account numbers before the program name in the BMT?

The BMT, PrependAccountNumber configuration setting controls whether you see the account numbers before the program name.

Q20: When I tried to install the scanning service, I was asked to "repair", not install or update. What does that mean?

If you were asked to repair the scanning service when following the update or install wizard, the same version of the scanning service already exists or is installed on your machine. If you continue to get the Scanner Not Ready warning, there might be other reasons the BMT can't find the scanning service and/or your scanner. See [Scanner Troubleshooting](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/scanner-troubleshooting).

## BMT Errors

Cannot load driver. Unable to load DLL 'CsdScan.dll'

The BMT can't find the specified module. This error happens in Canon scanners in series ending in "5", and you can resolve this error using the directions for Canons found in the [Install Your Check Scanner](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/install-your-check-scanner) directions specific to those models.

This transaction was aborted.

The most common source of this error is an active and incorrectly configured [process](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/processes/process-fields) for the table. Look for incorrect SQL in the dependent clause. Another possible cause is an error in a database trigger (this is something you would have to get on the server to diagnose).
