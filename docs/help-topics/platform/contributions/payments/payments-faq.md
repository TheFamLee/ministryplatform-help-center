---
title: "Payments FAQ"
description: "Answers to frequently asked questions about payments in the Platform, including methods for viewing payment types, adjusting invoices, and handling event registrations."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/payments/payments-faq"
section: "help-topics"
slug: "help-topics/platform/contributions/payments/payments-faq"
topic_type: "topicref"
topic_id: "reference-6098"
uuid: "f32d22e0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:20.967Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Contributions"
  - "Payments"
  - "Payments FAQ"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Learn more about deposits, batches, donations, donation distributions, and how they work together."
  - "This section discusses what you need to know about payments in the Platform, including initial setup, fields you'll encounter and what they mean, how to add, process, and reverse payments, and more."
  - "Answers to frequently asked questions about payments in the Platform, including methods for viewing payment types, adjusting invoices, and handling event registrations."
  - "Frequently_Asked_Questions"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Payments FAQ

> Answers to frequently asked questions about payments in the Platform, including methods for viewing payment types, adjusting invoices, and handling event registrations.

Q1: How can I view the payment type for all payments for a specific event?

Create a view on the Payment Detail page. From this page, you can add and filter on both the payment type and event name fields.

Q2: Can I use the Add a Payment Tool to enter information that was intended to be gathered online through the custom form attached to the event?

If you add the person paying in cash to the event record using the New button on the Participant tab, then they are available for the Add a Payment tool. Then, when you use the Add a Payment tool on that open event record, you can select that person you added. The middle section of the tool allows you to complete the associated form that was attached to the event, and that would have been filled out if the had done it online.

Q3: How are invoice numbers generated? Do they mean anything?

Yes!

-   MPE = Event
-   MPP = Payment from Purchase History on open Invoice
-   MP0 = First recurring donation using Online Giving page in donor's cart (MP1 would be the second, MP2 the third)
-   MPM = mission trip donation using Mission Trip Giving page
-   MPT = one-time donation using Online Giving page

For example, the invoice number MP1-052214085241 means it was the second recurring transaction in the donor's cart (MP1) and was set up May 21, 2014 (052114) at approximately 8:52 AM (085241).

Q4: What do I need to collect sales tax?

MinistryPlatform is not an accounting software and is not designed to calculate or separate taxable amounts from payments. If you use Shelby General Ledger, here is one approach for making tracking of taxable income easier:

-   Set up your registration product so that the taxable and non-taxable amounts are "separate" (for example, one is the product base price and one is a product option group).
-   Set up your product option groups to have a different Shelby account code.
-   Then, any product option "sales" are credited to a different income account than the other portions of the registration payment.

Q5: How do I assign Shelby v5 General Ledger project codes in MinistryPlatform?

The MinistryPlatform equivalent of a project code is an event record. An event has a Project Code field. You can put the corresponding project code number from Shelby v5 General Ledger in that field. The rest of the income coding comes from the corresponding program or the product option group record.

Q6: What does the total price for an event represent?

The top price is the base price of the event. The price you pay no matter the options you choose. The bottom total price is your running total. The base price plus any options chosen.

Q7: Someone paid for an event registration, but the payment was returned. The person would still like to be registered for the event, and I'd like their balance due to display on the My Purchase History page. How can I accomplish that?

Do the typical [reversal process](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/payments/reversing-payments), and set the negative amount payment as Processed to Yes. This makes the invoice come up on their My Purchase History page as owing money.

Q8: After viewing the process selected payments report and then clicking the process selected payments, we don't see a batch created on the batches page. Should we be seeing one?

Payments don't follow the same process as donations. Processing the payments marks them as processed, allows you to assign a merchant batch value, and helps with reconciling to your bank deposits.

Q9: What is a good way to communicate the need for a refund on a payment?

Here's one option. The staff who receive or initiate the request for refund can select the Payment record(s), select Task from the Actions menu, and assign a task to the appropriate accounting staff member for processing.

Q10: How can I manually register someone without access to the internet for an event using a credit card?

Cash and check payments can be handled using the [Add a Payment Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/add-a-payment-tool). For credit payments, you can initiate the transaction in Authorize.net, then post the payment using the Add a Payment tool.

Q11: Is credit or debit card number information stored in MinistryPlatform?

No, credit and debit card numbers are not stored by the MinistryPlatform system even if they were accidentally returned to the MinistryPlatform system by the payment processor. The MinistryPlatform system only stores transaction ID and confirmation information.

Q12: Can we allow credit card payments for registrations, but suppress the option for online giving?

No, this is currently not an option.

Q13: What is best practice for handling a check in which part of the amount is a donation, and the remaining amount of the check is a registration payment?

Donations are tax-deductible and registration payments are non-tax deductible. Best practice is to always keep tax deductible and non-tax deductible transactions separate. Programs can be assigned as non-tax deductible. So, in theory, the check could be assigned to two different programs (with different deductible settings) when it's processed, but this method is not recommended. Again, best practice is to always keep tax deductible and non-tax deductible transactions separate.

Q14: Where can I see more information on how the payments are hitting my bank?

We use Authorize.net to process all of the payments. You should be able to log in to their system and view more reports. It is helpful to ensure that their batching time for your account is set to 11:59 PM

Q15: Why can't I find a member's online payment for an event on a contribution statement?

Payments for event registration DO NOT display on the contribution statement.

Q16: How can I manually add an option price to a registrant's event registration invoice to be paid on their my purchase history?

We don't recommend making manual changes to an invoice record. In rare cases, someone needs to make an adjustment to their registration. Proceed with caution. If records are not added correctly, errors will occur when the participant attempts to pay their remaining balance in the My Invoices widget.

1.  Open the registrant's invoice record, create a new invoice detail by clicking New on the Invoice Detail tab.
2.  Update the Invoice Total on the invoice record to reflect the addition of the invoice detail.
3.  Update the Invoice Status to Some Paid or None Paid as needed.
4.  Go to the payment record associated with the invoice (either by searching directly on the All Payments page or by going through the tab records using the jump links).
5.  Create a new payment detail for $0 on the payment record and associate it with the new invoice detail. The participant will now have an outstanding balance on their invoice record that they can then pay through the My Invoices widget.

Note: Every invoice should have at least one invoice detail for the primary product, even if that product has a base price of $0. Each additional option price selected will have a corresponding invoice detail record. For example, if one option price is selected, the invoice record will have two invoice details: one for the primary product and one for the selected option price. Each invoice detail must also have an associated payment detail. For more information, see [How Invoices Relate to Payments](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/invoices/how-invoices-relate-to-payments).

Q17: How can payments from a fundraiser be applied to a multiple event participant balances?

Use the [Add a Payment tool](https://help.acst.com/en/ministryplatform/help-topics/tools/add-a-payment-tool) to add the payment amount to each participant. For example, if ten participants are splitting $1,000 of funds raised, each participant would get a $100 payment added towards their balance owed. Using the Add a Payment tool ensures the funds are credited towards their balance owed.

Related concepts  

-   [Payments](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/payments)

Related tasks  

-   [Add a Payment](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/payments/add-a-payment)
-   [Create a Payment Detail Record](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/payments/create-a-payment-detail-record)
-   [Reversing Payments](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/payments/reversing-payments)
-   [Transferring Payments](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/payments/transferring-payments)
-   [Applying Scholarships](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/payments/applying-scholarships)
