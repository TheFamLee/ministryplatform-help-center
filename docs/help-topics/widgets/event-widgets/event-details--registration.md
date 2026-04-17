---
title: "Event Details & Registration"
description: "Learn more about the Event Details & Registration widget, including its sections and what it does."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/event-details--registration"
section: "help-topics"
slug: "help-topics/widgets/event-widgets/event-details--registration"
topic_type: "topicref"
topic_id: "concept-3917"
uuid: "c2e4c110-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:06.351Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Widgets"
  - "Event Widgets"
  - "Event Details & Registration"
keywords:
  - "event details and registration"
  - "event detail"
  - "event registration"
  - "event finder"
  - "register for event"
  - "Volunteer Opportunities"
  - "Event Payment"
  - "Registration Options"
  - "Event Contact Information"
  - "Event Location Map"
  - "Event Calendar Integration"
  - "Mobile Event Access"
  - "Registration Process"
  - "Dynamic Fields"
  - "Event Widget"
  - "widget"
  - "event details and registration widget"
  - "event details & registration"
  - "event details & registration widget"
  - "portal"
  - "MinistryPlatform Widgets"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Event Details & Registration

> Learn more about the Event Details & Registration widget, including its sections and what it does.

![Image of a laptop and mobile device both displaying the Event Details & Registration widget](../../../../assets/c2f0a7f0-c3e6-11ee-be8e-02421039f189.png)

When someone selects an event in the Event Finder widget, the Event Detail & Registration widget opens. It displays additional event information and allows people to register (if registration is configured for the event).

-   Fields display dynamically based on the fields that were completed when the event was created.
-   The default image attached to the event will display. If there is no image, a placeholder displays instead.
-   A friendly warning displays if someone attempts to register twice.
-   Registrants can select whether to update their record using the contact or address information they provide on the registration form.
-   For paid events, registrants can change any information and products on their registration as long as they haven't applied a deposit, payment, or promo code yet. For example, they can remove an optional t-shirt they no longer want without having to start all over again.
-   Registrants must complete address fields for events with a registration fee. Address fields are optional when the event is free.
-   When a Location is specified, the widget displays its address and an embedded map.
-   If the Location is left blank, the widget displays the address and an embedded map of the group's congregation.
    
    Note: Maps only display when the latitude and longitude are included on the location's record.
    
-   If the event details are viewed on a mobile device, an additional Open in Maps option displays, allowing step-by-step directions. This option launches directions in the device's default map application.
-   If the event details are viewed on a mobile device, the person can add the event to their calendar.
-   Event registration respects maximum quantities on required option prices and won't be available once the maximums are reached.

## Sections

Event Details

Event Date&Time

The event's date and time fields. If viewed on a mobile device, there's an option to add the event to a calendar. Event dates and times are displayed in the time zone of the event congregation.

Event Description

The event's description field, further explaining the purpose of the event.

Event Contact

The photo and full name of the event's primary contact will display. If no photo is attached to the primary contact's contact record, a placeholder image is shown. Tapping the primary contact's image will open a contact form so people can send the primary contact an email.

-   If Allow Email is set to Yes on the event record, anyone can use the contact form to email the primary contact.
-   If the primary contact does not have an email address associated with their contact record, tapping the image will not open the contact form.
-   The email will be sent from the address identified in the COMMON, SystemEmailFrom configuration setting.
-   If the person is logged in or if the name and email they provide can be matched to a contact record, their display name displays next to the email address.
-   If the name and email address provided can't be matched to an existing contact record, "\*\*\*Default, Contact" displays next to the email address.
    
    Note: If the primary contact replies to an email where no contact is matched, it will still go to the person who sent it.
    

Meeting Instructions

The event's Meeting Instructions field; the information needed to participate in the event.

Location

The event's Location field; the physical place where the event will occur. If there is no location on the event record, the congregation displays. And if the congregation has an associated location, the map displays with this location.

Building/Room

The Building Name and Room Name fields from any room reservation(s) related to the event. This information displays by default. If you don't want it to show, set Show Building Room Info to No on the event record.

Event Registration

If the event is configured for registration, optional fields display.

Important: To use this widget, you must work with one of our verified vendors. See our list of [verified vendors](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/invoice-details--payment/configuring-invoice-details--payment#concept-6721). If you don't already work with one, reach out to get started.

Registration Price

The price of the event displays if set on the associated product. For free events, the price displays as "Free" (which is controlled by the application label).

Register As

The registrant's contact information. When logged in, they can select a member to register or fill out a blank form. People must make a selection before they can enter any information. If the event is configured for minor registration, parents or guardians are prompted to provide the minor's name and date of birth. The following fields are not editable: First Name, Last Name, Parent First Name, Parent Last Name, Attendee First Name, and Attendee Last Name.

Product Option Prices

The option prices from the product associated with the event. When the maximum is reached, the option is grayed out and people can't select it.

Custom Form

The custom form associated with the event. If the custom form requires a login, the person will be prompted to log in before they can sign up for the event.

Update Record Option

This checkbox only displays if the registrant is logged in. When selected, the associated records will be updated with the information entered in the contact and address sections.

Registration Total

The total amount the registrant will pay for the event. This does not display for free events.

## Actions

Volunteer

When an opportunity is associated with the event, a Volunteer button displays and takes the registrant to the Opportunity Finder when clicked. This optional button only displays if you've [configured the Opportunity Finder Target URL attribute](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/event-details--registration/configuring-event-details--registration#concept-3301).

Add Another Person

-   For free events, this action saves the registration options and adds the registrant to MinistryPlatform as an event participant with a participation status of 02 Registered. They can then add a new registration.
-   For paid events, this action saves the registration options and adds the registrant as an event participant with a participation status of 21 Awaiting Payment until either a payment is made or the invoice is abandoned. They can then add a new registration. An Edit button displays beside the previous registrant at the top if they need to make changes. All information entered on the form is saved. They can edit or cancel registration(s) before checking out.

Register and Checkout

-   For free events, this action takes the registrant to the Invoice & Payment widget, but no further action is required to finish the registration process.
-   For paid events, this action takes the registrant to the Invoice & Payment widget. From here, they can provide payment information to complete the registration or click Make Changes to go back to the registration form. If they make changes, they'll have options to add another person or save and checkout.

## Setup

For setup details, see [Configuring Event Details & Registration](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/event-details--registration/configuring-event-details--registration).

Related concepts  

-   [Event Widgets](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets)
-   [Event Management](https://help.acst.com/en/ministryplatform/help-topics/platform/events/event-management)

## Pages in this section

- [Configuring Event Details & Registration](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/event-details--registration/configuring-event-details--registration) — Set up the Event Details & Registration widget so people can find the events they want to attend.
