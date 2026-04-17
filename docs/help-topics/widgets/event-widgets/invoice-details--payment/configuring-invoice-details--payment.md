---
title: "Configuring Invoice Details & Payment"
description: "Set up the Invoice Details & Payment widget."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/invoice-details--payment/configuring-invoice-details--payment"
section: "help-topics"
slug: "help-topics/widgets/event-widgets/invoice-details--payment/configuring-invoice-details--payment"
topic_type: "topicref"
topic_id: "concept-213"
uuid: "c2fe3c80-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:39.434Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Widgets"
  - "Event Widgets"
  - "Invoice Details & Payment"
  - "Configuring Invoice Details & Payment"
keywords:
  - "Webpage Code"
  - "Integration"
  - "Widget Setup"
  - "Details Widgets"
  - "Finder Widgets"
  - "Quick Start"
  - "Seamless Experience"
  - "Event Registration"
  - "Payment Widget"
  - "Invoice Details"
  - "widget"
  - "Invoice Details & Payment widget"
  - "invoice details and payment widget"
  - "widget configuration"
  - "configure widget"
  - "User Experience"
  - "Secure Transactions"
  - "Payment Gateway"
  - "Vendor Integration"
  - "Invoice Management"
  - "Event Participant"
  - "Online Registration"
  - "PCI Compliance"
  - "Payment Processor"
  - "JSON Web Token (JWT)"
  - "Payment Vendor"
  - "JWT Key"
  - "Verified Vendor"
  - "Payment URL"
  - "Transaction Configuration"
  - "Seamless Payment"
  - "payment vendor set up"
  - "invoice details & payment"
  - "invoice details and payment"
  - "portal"
  - "MinistryPlatform Widgets"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Configuring Invoice Details & Payment

> Set up the Invoice Details & Payment widget.

The Invoice Details & Payment widget works with the Event Details widget so people can select, register, and pay in a seamless experience! See [Quick Start](https://help.acst.com/en/ministryplatform/help-topics/widgets/quick-start-for-widgets) to get them up and running.

Note: Because the Event Details & Registration and Invoice & Payments widgets work together, you must set them up at the same time to work correctly. See [Finder Widgets + Details Widgets](https://help.acst.com/en/ministryplatform/help-topics/widgets/finder-widgets--details-widgets) to learn more about how they interact.

If the [shared script](https://help.acst.com/en/ministryplatform/help-topics/widgets/enabling-widgets) hasn't been added to your website, add it to the appropriate webpage, replacing "YOUR-BASE-MP-URL" with the base URL with your base MinistryPlatform URL.

```
<script id="MPWidgets" src="https://YOUR-BASE-MP-URL.com/widgets/dist/MPWidgets.js"></script>
```

Create or identify a page on your website where you want to display the widget. To add this widget to your church website, add the code you generate in the [Widget Configurator widget](https://help.acst.com/en/ministryplatform/widget-configurator/the-widget-configurator) (with the required attributes) in the body of your chosen website page.

Tip: While not mandatory, this snippet would typically be placed inside a <div> element with the class "container".

## Widget Configuration

### Required Attributes

Payment Processor (Vendor) URL

This attribute defines the path for the payment vendor handoff. This is required for your widget to work correctly. This value is provided by your payment vendor.

-   Attribute: paymentprocessortargeturl
-   Valid Value: fully qualified URL
-   Example:
    
    ```
    paymentprocessortargeturl="https://sample.com/paymentform"
    ```
    

Back to Event Target URL

This is the URL of the webpage that has your Event Details widget.

-   Attribute: backtoeventtargeturl
-   Valid Value: relative or fully qualified URL
-   Example:
    
    ```
    backtoeventtargeturl="/event-details"
    ```
    

### Optional Attributes

Payment Processor Format

This is an optional attribute dictated by vendors. It indicates how the payload will be sent.

-   Attribute: paymentprocessorformat

Note: Each payment vendor has its own requirements for this attribute. See [Platform Configuration](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/invoice-details--payment/configuring-invoice-details--payment#concept-6721) for more information.

### Configure Your Widget

Use the Widget Configurator widget to configure your widget:

1.  Go to your Widgets Library by appending "/widgets" to your system domain. For example, `https://example-church.ministryplatform.net/widgets`.
2.  Click the Navigate to... drop-down menu, and select Widget Configurator.
3.  Select the widget you want to configure, then customize your widget.
4.  Click Try it Out to see what your widget will look like!
5.  Copy the generated code from the Embed Code box.
6.  Add the code to the designated page on your website.

## Platform Configuration

How does this happen? An encrypted code, called a JWT (JSON Web Token) is handed off to each payment vendor from the Invoice Details & Payment widget. This code has information about the transaction, including the total due and payer. The vendor processes the transaction and then hands an updated JWT back, which redirects the person back to the Invoice Detail widget. The JWT is created when the person clicks Pay Now.

The invoice is handed to your payment processor, processed by your payment processor, and returned. This means the transaction happens on your vendor's end (no PCI compliance required!), and the person has the same experience as they do when they give online (for example, saved credit cards).

### Verified Vendors

| ![Image of the MP eGiving logo](../../../../../assets/eccf98ba-7f50-439b-ab1f-005305976905.png) | [MP eGiving](https://help.acst.com/en/ministryplatform/help-topics/integrations/mp-egiving) |
| --- | --- |
| ![Image of the GiveCentral logo](../../../../../assets/244509b0-c3e7-11ee-be8e-02421039f189.png) | [GiveCentral](https://help.acst.com/en/ministryplatform/help-topics/integrations/givecentral) |
| ![Image of the OnlineGiving logo](../../../../../assets/24513eb0-c3e7-11ee-be8e-02421039f189.png) | [OnlineGiving](https://help.acst.com/en/ministryplatform/help-topics/integrations/onlinegiving.org) |
| ![Image of the Pushpay logo](../../../../../assets/e3bb64e0-eaea-11ee-9c0e-02421039f189.png) | [Pushpay](https://help.acst.com/en/ministryplatform/help-topics/integrations/pushpay) |
| ![Image of the SecureGive logo](../../../../../assets/0bba79d7-bc53-4843-a5d6-bb31026e117e.png) | [SecureGive](https://help.acst.com/en/ministryplatform/help-topics/integrations/securegive) |
| ![Image of the Vanco logo](../../../../../assets/245e0ff0-c3e7-11ee-be8e-02421039f189.jpg) | [Vanco](https://help.acst.com/en/ministryplatform/help-topics/integrations/vanco) |

### Product Options

The online registration product controls the registration details. A few things to note:

-   Product Option Group Note Label: This displays before each option price.
-   Product Option Prices Max Quantity: The maximum quantities for your product option prices depend on two criteria:
    -   The product option price is part of a non-canceled invoice, AND
    -   The product option price is associated with a registered event participant. If the invoice is not paid within an hour of creation, a process will cancel the invoice and event participant record. The canceled event participant record will not count toward the maximum quantity of the product option price.

## Configure the Payment Vendor

The Invoice Details & Payment widget summarizes the transaction and sends it to your payment vendor. You must configure this with the Event Details & Registration widget for all paid events.

1.  Select your payment vendor from the Verified Vendor list. Click the vendor name for additional information.
2.  Contact your selected vendor, and request the Payment Processor (Vendor) URL for the required attribute.
3.  Share the JWT key with your payment vendor as instructed by their system. To find this in MinistryPlatform, go to Administration > Configuration Settings, open the COMMON, JWTSigningKey record, and copy the value.
4.  Configure the Payment Processor (Vendor) URL attribute using the fully qualified URL you received from the payment vendor.

Enjoy seamless event registration payment!

## Customization

Customize the Invoice Details & Payment widget to change button colors, update labels, and more to match your church brand.

CSS: Every widget accepts the [Custom CSS](https://help.acst.com/en/ministryplatform/help-topics/widgets/customizing-widgets) attribute. Include it before the closing of the opening widget tag to customize backgrounds, button colors, and more!

Application Labels: Want to change the language on your registration checkouts to be more casual or formal? To make changes, go to System Setup > Application Labels and update the appropriate label(s). Note that you are responsible for all translations if the default is not used.

-   mpp-checkout.paymentComplete: The text that displays after someone completes registration for their paid events. The default is "Your payment is complete. Thank you!"
-   mpp-checkout.registrationReview: The text that displays asking the person to review their registration details. The default is "Review your Registration."

Related concepts  

-   [Invoice Details & Payment](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/invoice-details--payment)
