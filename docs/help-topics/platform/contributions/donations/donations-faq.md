---
title: "Donations FAQ"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donations/donations-faq"
section: "help-topics"
slug: "help-topics/platform/contributions/donations/donations-faq"
topic_type: "topicref"
topic_id: "reference-2357"
uuid: "d4b54d10-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:17.456Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Contributions"
  - "Donations"
  - "Donations FAQ"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Learn more about deposits, batches, donations, donation distributions, and how they work together."
  - "Explore donations in MinistryPlatform, including fields you'll encounter and what they mean, how to configure donations for your church, managing donations, and more."
  - "Donations FAQ"
  - "Frequently_Asked_Questions"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Donations FAQ

Q1: How do I handle online donations when the credit card is declined?

When a non-recurring online donation is made and the transaction completes with a "credit card declined" result, the congregant must be the one to resubmit it. There is no impact to MinistryPlatform.

Q2: All of a sudden many donations seem to be assigned to the same person! Why is this happening and how do I fix it?

In MinistryPlatform, there are a few default records that you should never edit because they are the "catch-all" records. For example, any donation made that doesn't match a contact in the database is assigned to the Default Donor record and the Default Contact record defined in your configuration file. Your best approach for investigating how it happened is to check the Audit Log on the record that has all the donations. Most likely, you will see that a user changed the Default Donor record from the Default Contact and onto a real person (the name you're seeing everywhere).

The first step to correcting this is to revert this Default Donor record to the correct name so you can tell which donations are assigned to the default contact. Following that change, you can have your staff assign donors to donations via the [Batch Manager Tool](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt) or the [Assign Donor tool](https://help.acst.com/en/ministryplatform/help-topics/tools/assign-donor-tool).

Q3: Can I correct the program that a specific donation was distributed to in such a manner that the change does not appear on the donor's statement?

If your security rights allow you to do this, you can technically do this by editing the Donation Distribution records of the Donation record which you access from the Donations page in MinistryPlatform. However, this is a violation of our recommended approach to correcting entries with an accounting consequence. Here is what we recommend:

1.  If your change has an accounting consequence, make an adjusting entry even if the donor sees this.
2.  If your change has no accounting consequence, then it is fine to carefully edit the Donation or Donation Distribution record.

Here is how to categorize issues:

-   Any change that affects the amounts of a donation has an accounting consequence. Make an adjusting entry.
-   Any change that affects the program(s) to which the donation was distributed (Donation Distribution record) or the allocation of that distribution has an accounting consequence. Make an adjustment.
-   A change that affects the event (project) to which a donation was distributed (Donation Distribution record) may have an accounting consequence.
-   Other changes are less likely to have an accounting consequence. These include making a note or crediting a pledge.

Now, it is up to your church whether it is acceptable to edit the donation distribution(s) of a donation whose batch has been finalized and the deposit exported. Technically, if your security rights allow it, you can change the program of any distribution manually. This fixes the problem on the donor statement. You could then go and make an adjusting entry in your accounting system. It's not up to ACS Technologies to prevent you from doing this or to help you in this effort.

Warning: The odds of a mistake or of the sub-ledger getting out of sync with your General Ledger is higher if you take this kind of approach.

Q4: A donation recorded against a Donor record and the corresponding amount shows on a statement and the amount should not show (gift of property or stock, non-cash asset).

Donation amounts don't show if the donation is marked as non-cash or if the donation is distributed to a program that has Tax Deductible set to No. The exception is if the [Accounting Company](https://help.acst.com/en/ministryplatform/help-topics/platform/church-structure/accounting-companies) record has List Non-Cash Gifts set to Yes.

Q5: A donation does not display on a contribution statement and it should.

Research is needed to determine what may be the cause. Here are some questions to ask:

-   Is it assigned to the correct donor?
-   Is it in a batch?
-   Is that batch finalized?
-   Does the Donation record have Distribution records?
-   Is the donation date within the time frame of the statement?
-   Is the donation a non-cash or asset donation?
-   Is your accounting company set to list non-cash gifts?
-   Is it distributed to a program that is not tax deductible?

If the donation displays on printed statement reports, but not in the [My Contribution Statements](https://help.acst.com/en/ministryplatform/help-topics/widgets/giving-widgets/my-contribution-statements) widget, then check that the Statement Cutoff Date field is earlier than your current Online Giving Through date value in your [Accounting Company](https://help.acst.com/en/ministryplatform/help-topics/platform/church-structure/accounting-companies) record.

Q6: Why is it that when I look at a donation in a processed batch, Processed is set to No.

The Processed field (in the Online Donation Information section) is part of the gateway response information for online giving. You may ignore this field. It would most likely be set to No if the item was part of a series of expected recurring donations (a subscription code), and the Platform does not know whether it processed.

Q7: I have mistakenly deleted some future donations in the Platform. How can I get those back?

The only solution is to have these records restored from a backup, which incurs a cost. A SPoC can contact [Support](https://account.acst.com) to work with Professional Services.

Q8: Is it possible to use HTML in the statement footer on the Accounting Companies page to control how formatting looks on the My Contributions Statement PDF?

The statement footer WILL accept basic HTML tags (like <br/> for a return), but it won't accept formatting (like centering, and so on).

Q9: Is there a way to change the program on a subscription?

Yes, you can find and select future instances of the subscription on the donation distributions with a view, then use the assign feature to carefully change their program.

Q10: We imported a batch into the BMT, but the donation is not being matched to the donor. Why is this?

If you import from a source other than RemitPlus, you should assign the MinistryPlatform contact ID to any new Donor record in the third-party system so it can match during import. When importing from any source, donors might not match due to multiple donor records matching the account or routing information. In this case, after importing, you should click Match Donors. This identifies any donations that match multiple donors.

Q11: We ran the Pledge Statement Selected report from the Donors page and selected "combine family" but can only see donations for one of the family members. How can we see donations for all family members?

The Pledge Statement Selected report parameter of "combine family" only includes donation detail for the family if all family members are in the selection.

Q12: Is there a way to see a note on a donation?

Create a custom view on the Donations page that filters for the Notes field so you can see the notes all together in the data grid.

Q13: How can I adjust a donation to allocate it to two distributions instead of just one?

1.  In the navigation menu, click Contributions > Donations.
2.  Open the Donation record.
3.  Click the Distribution tab.
4.  Click New.
5.  Enter the details for the distribution.
6.  Click Save.
7.  Open the other distribution.
8.  Click Edit.
9.  Edit to the correct amount (and program, if needed).
10.  Click Save.
11.  Double check that the donation detail and the distributions are in balance.

Q14: Can a donor view either their donor ID or contact ID on their account?

The contact ID and donor ID numbers are only visible in the Platform. If you need to communicate an identifying number with a donor, such as a contact ID or envelope number, send the donor a message using the New Message Tool and merge the appropriate fields into the message.

Q15: One of our donors accidentally gave a one-time gift for more than they intended. How do we record a partial refund?

You can handle an overpayment refund with either of these methods:

Using the Batch Manager Tool:

-   Create a negative batch for the refund(s).
-   Process as a typical manual entry batch but using negative amounts.

Tip: Add clear memos or notes for these entries to help when you look back on this in the future.

Using the Copy Selected Donation actionable report:

-   Use the report to copy the donation(s) that need to be partially refunded.
-   Change the amount to negative, and also adjust the amounts to the proper portion to be refunded.

Tip: Don't forget to change the amount for the donation and the distributions so everything stays in balance.

Note: This will just adjust and correct your records in MinistryPlatform. It will not actually send or generate a refund. That must be done directly from Authorize.net or manually through your accounting procedures.

Q16: Can our donations and registrations go through one Authorize.Net account rather than two? What are the pros and cons of that approach?

Technically, you can point both configuration settings at the same Authorize.Net account, but we don't recommend it. Consider payments and donations as separate sub-ledgers to your general ledger. As such, each sub-ledger transmits data to the accounting system separately. There is not consolidated reporting and transmission of this data across these two sub-ledgers. The data is kept separate in MinistryPlatform and that is not something that will change in our software. We want payments and donations to be in separate database tables.

Now, the consequence of having one Authorize.Net gateway is that you would have deposits that would contain some payments and some donations on your bank account. This would mean that reconciling one deposit on your bank statement could and would involve multiple credits to cash in your accounting system.

Q17: A donor set up two recurring gifts at the same time. However, their gifts are being charged to their account through two different transactions (rather than one). Is the system working as expected?

Yes, all online giving works this way, as the payment processor treats each as a separate recurring donation. This allows people to cancel or edit one gift without canceling or editing all gifts. People can log in to the [My Giving](https://help.acst.com/en/ministryplatform/help-topics/widgets/giving-widgets/my-giving) widget and see how it matches the charges made on their credit card or bank statement; in this case, two recurring gifts in My Giving and two charges on their credit card or bank statement.

Q18: I'd like to report on households that give once a month, once a quarter, and once a year to a particular statement header. What do you suggest?

The Selected Household Donations report has a monthly, quarterly, and annual chart of giving. You can also export qualifying donation distributions from a view and create a pivot table in Excel.

Q19: We have a pledge campaign associated with the wrong program, but it's not letting us change it. What now?

The field might not let you to edit due to security role restrictions. Check to make sure you have appropriate rights and that there isn't field level security on the field. Once you can edit the field, you can find and correct other mismatched pledges. To do this, create a view on the Pledges page that displays gifts for this pledge campaign that still show the incorrect program.

Q20: I've created a view on the Deposits page, and included the date created value. Why are there null values in the Date Created field of some deposits?

The system is working as expected. The Date Created field is related to the Audit Log, and so the Deposit records in your view with null Date Created values have no "created" Audit Log entry. The "created" entry in the Audit Log depemds on how the record was created: if a record is created by a report or other source outside of our API, then there will be no "created" entry in the Audit Log.

Q21: One of my batches was missing a check, so I pulled the batch detail and saw a check with an incorrect date. How do I correct this?

Since the donation is correctly in the batch but just has the wrong date, you can go to the Donation record, click Edit, change the date, and click Save.

Q22: Can I prevent certain donation types (payment types) from showing up on donor statements?

Yes, to omit certain payment types (like non-cash) from showing, go to the Payment Type record and set Omit Amount On Statement field to Yes. This will exclude this type of payment on all standard contribution statements.

Q23: We have a donation that has already been processed with no distributions assigned. How do we add one?

In general, open the donation record in the Platform. Go to the Distribution tab, and click New. Then, enter the amount and the program. Click Save.

Q24: How can we handle the donations of a deceased spouse?

There are a few ways you can handle this:

-   Reassign the donations to the living spouse.
-   Leave the deceased spouse in the household and using a statement type of family.
-   Include a separate statement for the deceased spouse.

Q25: How can I record a donation in which part was a quid pro quo amount that needs to be deducted and not shown on the statement?

One way in which to record this:

-   Record the donation with two distributions records:
    -   The first distribution can be the amount that was the actual donation that is tax-deductible.
    -   The second distribution can be a "non-cash" donation type with a note added to the donor with the IRS language your organization uses about the non-tax-deductible portion of this donation.
-   The non-cash donation amount will display as "0" on the donor statement and, depending on the note, will display on those donor statement types that display notes.

Q26: How can I record payroll deductions?

If you do not want to export these donations to the accounting system, follow the steps below. Once you have created the batch once, you may choose to use the Copy Batch Tool to reproduce this batch for every payroll:

-   [Create a Batch](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/create-a-new-batch) for the deductions in the Batch Manager Tool.
-   [Finalize the batch](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/finalizing-a-batch).
-   [Deposit the batch](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/deposits/create-a-deposit).
-   Mark the batch as [exported](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/deposits/exporting-deposits) (without sending to your accounting system).

Q27: Why does my record have the donation tab, but when copying, I can't copy that tab?

When copying a donation directly, you can copy the donation distribution tab. However, the [Display Copy field](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/pages/the-page-record) is set to No by default on the donation and donation distribution tabs so that when you copy a parent page (for example, Event, Batch, Program), you don't create duplicate Donation records. Only a SPoC with full understanding of the possible consequences of mistakenly duplicating Donation records should change this value. If you actually need to copy donations, use the Copy Batch Tool or the [Copy Selected Donations report](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donations/making-corrections/gl-corrections).

Q28: How do I handle out of balance batches imported from our legacy system?

Depending on what details were available for these batches and donations in your previous system, the out of balances might have been a necessary result of your data migration.

If needed, you could try and go back and do the research in your GL to clean up each batch. You would want to be extremely careful and extremely confident in any changes made. We strongly recommend reviewing the batches to ensure you don't lose any data and reconciling the batch and related donation totals to your GL (both before and after any edits). To do this:

1.  Open the batch.
2.  Jump to the deposit.
3.  Find the deposit in the financial system.
4.  Confirm deposit total and count match.
5.  Review to confirm that adjusting the donation amount, batch total, or distribution in MinistryPlatform won't require changes in the financial system.
6.  If not, manually make the change.
7.  If so, manually make the change AND make a corresponding journal entry in the financial system.
8.  When done, review both systems again to confirm everything is in balance.

Q29: How do I change a payment into a donation?

When you cancel an event, or registrants can no longer attend, some registrants may request that their payments be considered donations. See [Converting Payment into a Donation](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/payments/transferring-payments#concept-4734) for steps to do this.

Related concepts  

-   [Donation Process Overview](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donations/donation-process-overview)
-   [Donor Records](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donations/configuration/donor-records)
-   [Events & Projects](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donations/configuration/events--projects)

Related tasks  

-   [Managing Donations](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donations/managing-donations)
-   [Making Corrections](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donations/making-corrections)

Related reference  

-   [Donation Record Fields](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donations/donation-record-fields)
