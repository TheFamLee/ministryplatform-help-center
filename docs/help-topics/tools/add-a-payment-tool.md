---
title: "Add A Payment Tool"
description: "Add a payment for an existing or new event registration, or apply a scholarship."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/tools/add-a-payment-tool"
section: "help-topics"
slug: "help-topics/tools/add-a-payment-tool"
topic_type: "topicref"
topic_id: "mp_add_payment_tool"
uuid: "c25ccc60-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:21.016Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Tools"
  - "Add A Payment Tool"
keywords:
  - "tool"
  - "tools"
  - "add a payment"
  - "payment"
  - "product option price"
  - "max quantity"
  - "event"
  - "registration"
  - "register"
  - "deposit"
  - "promo code"
  - "invoice"
  - "add a payment tool"
  - "event registration"
  - "event payment"
  - "portal"
  - "MinistryPlatform Tools"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Add A Payment Tool

> Add a payment for an existing or new event registration, or apply a scholarship.

-   With the Add A Payment tool, you can:
    
    -   Manage registrations and payments that cannot be completed through online registrations, like if someone wants to pay using a check or cash.
    -   Complete a new registration for someone who didn't use a registration process tied to MinistryPlatform (for example, they registered in person or on paper), and log their payment.
    -   Apply a [scholarship](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/payments/applying-scholarships) to an existing event registration.
    
    Note: What about online payments? If someone is registering and paying online, they can use your church's online registration link in the [Event Details & Registration](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/event-details--registration) widget. Registrants can make payments for existing registrations through the [My Invoices](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/my-invoices) widget.
    
-   You can use the tool for payments of any amount, up to the total amount due (base price + option prices). If there is a deposit price, the initial payment must be greater than or equal to the deposit amount. But what if you need to register someone and allow them to pay later? In this case, select a participant from the drop-down list and select the Override Deposit checkbox to change the payment amount to $0.
-   The tool does not:
    -   Reverse payments or handle negative payments. See [Reversing Payments](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/payments/reversing-payments).
    -   Initiate or process electronic payments (for example, credit card, debit card).
    -   Add a payment if there is no balance owed on the existing invoice.
-   You must associate an online registration product with the event record for data in the tool to display.
    
    Tip: Search for an event within the tool to view events with an online registration product assigned and have a start date no more than 30 days in the past.
    
-   You can open the tool from any page that displays event records or from an open event record.
-   If a person isn't already related to the event, you can add them as a new event participant within the tool.
-   You can apply promo codes within the tool when you make an initial payment, but you must first set them up under the product associated with the event.
-   The event product and the product associated with the invoice details for the event participant must match. There also must be a an invoice detail for the base price of the product (an invoice detail record for that product or event with the invoice's product option price left blank).
-   If the abandoned invoice clean up process cancels an invoice, it updates the product option price's max quantity so that it becomes available again for other event registrants.

*Example of the tool after selecting an event and participant:*

![Add a Payment tool example showing an existing event and participant](../../../assets/c2834020-c3e6-11ee-be8e-02421039f189.png)

*Example of the tool with options selected and payment information entered:*

![Add a Payment tool showing selections for product options and the Payer information](../../../assets/c2901160-c3e6-11ee-be8e-02421039f189.png)

*Example of overriding a deposit amount:*

![Add a Payment tool showing the Payment Amount](../../../assets/a89b25d0-f2b0-11ee-9028-02421039f189.png)

*Example of adding a new event participant within the Tool:*

![Add a Payment tool showing how to create a new Event Participant](../../../assets/c29c4660-c3e6-11ee-be8e-02421039f189.png)

Note: To use this tool, you must have access through your security role. SPoCs can [grant user access](https://help.acst.com/en/ministryplatform/help-topics/tools/configuring-tools#task-ykxc5o8j) to this tool.

Related concepts  

-   [Tools](https://help.acst.com/en/ministryplatform/help-topics/tools)
-   [Configuring Tools](https://help.acst.com/en/ministryplatform/help-topics/tools/configuring-tools)

## Add a Payment

1.  Go to a page that displays event records or open the event record you want to add a payment for.
2.  Click Tools, and select Add A Payment.
3.  If you launched the tool from an event record, that event is automatically selected. Otherwise, search for the event.
4.  Select the event registrant from the Select A Participant drop-down list. Or, click New Event Participant to create a new record. A new event participant must have an existing participant record.
5.  Complete the registration form, if needed. If the participant previously completed the registration, these fields will be read-only.
    
    -   Required fields display with an asterisk (\*).
    -   Fields that have been configured as hidden display in the tool.
    -   Fields with the File Upload field type do not display in the tool.
    
6.  Select any appropriate option prices and their quantities. If the participant previously completed the registration, these fields will be read-only.
7.  Select the person responsible for making the payment. For scholarships, the payment method is typically Internal or Scholarships and the payer is typically the church.
8.  Enter the payment details. You must enter payer and payment details even if the event is free or you're only using the tool to complete a registration form.
    
    -   You must enter payer and payment details even if the even is free or you're only using the tool to complete a registration form.
    -   To register someone and allow them to pay later, select the Override Deposit checkbox.
    
9.  Enter any applicable promo code(s) and click Apply. As promo code(s) are applied, the total amount due automatically reflects the discount.
    
    Note: You may only apply promo codes for event participants registering for the first time and making their initial payment. The option is not available under any other circumstances.
    
10.  When you're ready to submit the registration and/or add the payment, click Submit.

If you registered a new individual for an event with a registration form, MinistryPlatform creates a new form response record, along with one form answer record for each completed form field. These are associated with the registered event participant.

MinistryPlatform also creates a new invoice record, associated with the payer. It creates one invoice detail record for the base product, at minimum, and one for each selected option price, if applicable. These are associated with the event participant.

For new and existing event participants, MinistryPlatform creates a new payment record associated with the payer. This also creates new payment detail records, which are applied to any invoice details (in order of their creation) where the line total has not yet been paid in full.

Related concepts  

-   [Payments](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/payments)

Related tasks  

-   [Copy/Reverse Payment Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/copyreverse-payment-tool)
-   [Process Payments Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/process-payments-tool)
