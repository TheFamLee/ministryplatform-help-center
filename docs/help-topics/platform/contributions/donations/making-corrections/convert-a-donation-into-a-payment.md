---
title: "Convert a Donation into a Payment"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donations/making-corrections/convert-a-donation-into-a-payment"
section: "help-topics"
slug: "help-topics/platform/contributions/donations/making-corrections/convert-a-donation-into-a-payment"
topic_type: "topicref"
topic_id: "task-6877"
uuid: "eea020b0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:38.348Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Contributions"
  - "Donations"
  - "Making Corrections"
  - "Convert a Donation into a Payment"
keywords:
  - "change donation to payment"
  - "donation supposed to be payment"
  - "donation to payment"
  - "transfer donation"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Convert a Donation into a Payment

A registrant may have made a donation that was supposed to be a payment. In that case, you can convert the donation into a payment.

1.  Add the event registration. You can add the Event Participant record manually or through the event registration.
    -   Manual:
        1.  To add an event participant to the event, open the Event record.
        2.  Go to the Participants tab.
        3.  Click New.
        4.  Add the person with the participation status 02 Registered.
        5.  Click Save.
        6.  If there is a form assigned to the event, you can enter that information through the [Add A Payment Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/add-a-payment-tool).
    -   Event Registration: The participant can complete the registration as anyone would online. Since they have already paid, you will need to give them a [promo code](https://help.acst.com/en/ministryplatform/help-topics/platform/events/products--options/promo-codes) that removes the registration total. This way they can submit the registration (and create an Event Participant record and form response) without making a payment.
2.  Add the payment. Once the participant has an Event Participant record, use the [Add A Payment Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/add-a-payment-tool).
    
    -   Event Registration: If the event participant was added through registration, you must manually modify the Invoice and Invoice Detail records before using the Add A Payment Tool. To do this:
        1.  Open the Invoice record.
        2.  Change the invoice total to the total payment amount.
        3.  Open the Invoice Detail record for the promo code.
        4.  Change the line total to $0.
    
3.  Handle the donation. Once you create the Event Participant record and add the payment information, you can update the Donation record.
    
    -   The method for handling depends on how donations are recorded in your General Ledger. You can either add a negative donation to cancel out the current one or set the donation to $0 and add a note as to why it is $0.
    -   See [Making Corrections](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donations/making-corrections) for insight on the General Ledger impact.
