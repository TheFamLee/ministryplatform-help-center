---
title: "Snippets"
description: "An overview about snippets in MinistryPlatform."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/snippets"
section: "help-topics"
slug: "help-topics/platform/communications/messages/new-message-tool/snippets"
topic_type: "topicref"
topic_id: "concept-4075"
uuid: "db29d3f0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:06.238Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Communications"
  - "Messages"
  - "New Message Tool"
  - "Snippets"
keywords:
  - "snippet"
  - "reusable link"
  - "email link"
  - "supported snippets"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Snippets

> An overview about snippets in MinistryPlatform.

-   Snippets are pre-written HTML text that provide additional information or links to relevant resources. This allows you to reuse certain text in many messages without having to recreate that text over and over again, which eliminates the possibility of typos! For example, you may have a snippet for your church's website link that you include in all messages to prospects.
-   There are several [predefined snippets](#reference-2575) in your system. Customize these or add your own snippets! See [Create & Edit Snippets](#concept-34).
-   You can [insert snippets](#task-65) into messages using the New Message Tool.
-   Once sent, the snippet may include information specific to each recipient. So, do not copy snippets from sent emails.
-   You can use snippets in notification messages as long as the notification supports the [Domain_GUID] and [Contact_GUID] merge fields. See articles specific to each [Notification](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications) for more details.

Related concepts  

-   [New Message Tool](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool)
-   [Message Recipients](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/message-recipients)
-   [Templates](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/templates)
-   [Contact, From User, & Data Fields](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/contact-from-user--data-fields)
-   [External Links in Messages](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/external-links-in-messages)
-   [Images in Messages](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/images-in-messages)

## Predefined Snippets

Some predefined snippets are included with your MinistryPlatform instance. You can find these under Communications > Communication Snippets.

-   If your instance does not have a snippet you need, contact [Support](https://account.acst.com) to get them added to your system.
-   Before you can use them, you must edit each snippet to use your domain address.
-   Widgets do not support auto-login snippets but may have an equivalent available.

\*Event Sign Up

This was an auto-login snippet for the Portal. If you use Widgets, check out the [Event Details & Registration](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/event-details--registration) widget for event sign-up.

\*Group Sign Up

This was an auto-login snippet for the Portal. If you use Widgets, check out the [Group Details](https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/group-details) widget for group sign-up.

\*Opportunity Sign Up

This was an auto-login snippet for the Portal. If you use Widgets, check out the [Opportunity Details](https://help.acst.com/en/ministryplatform/help-topics/widgets/opportunity-widgets/opportunity-details) widget for opportunity sign-up.

Cancel Recurring Gifts

This was an auto-login snippet for the Portal. If you use Widgets, check out the [Giving Widgets](https://help.acst.com/en/ministryplatform/help-topics/widgets/giving-widgets).

CareConnect Login

Takes the user to the Care Connect dashboard.

GroupConnect Login

Requires a Group ID. You can add the Group ID using the source view. For instructions, see [Set Up a Group ID for Direct Group URL](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect/accessing-group-connect#task-7184).

Church Directory

This was an auto-login snippet for the Portal. If you use Widgets, check out the [Online Directory](https://help.acst.com/en/ministryplatform/help-topics/widgets/user-widgets/online-directory).

Event Calendar

This was an auto-login snippet for the Portal. If you use Widgets, check out the [Event Finder](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/event-finder).

Event Registrations

This was an auto-login snippet for the Portal. If you use Widgets, check out the [Event Details & Registration](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/event-details--registration) widget.

Give Online

This was an auto-login snippet for the Portal. If you use Widgets, check out the [Make a Pledge](https://help.acst.com/en/ministryplatform/help-topics/widgets/giving-widgets/make-a-pledge-widget) widget.

Global Unsubscribe link

Uses SendGrid's Group Unsubscribe Substitution tag for global unsubscription. Once clicked, the user will no longer receive any messages that you send from MinistryPlatform.

Tip: In limit unsubscriptions to a certain group of emails instead, you'll want to use [publications](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/publications/use-publications-for-unsubscriptions). That way, you can use the Publication Unsubscribe link snippet so people don't miss out on your messages!

Group Finder / Group Finder (by survey)

This was an auto-login snippet for the Portal. If you use Widgets, check out the [Group Finder](https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/group-finder).

My Contribution Statement

This was an auto-login snippet for the Portal. If you use Widgets, check out the [My Contribution Statements](https://help.acst.com/en/ministryplatform/help-topics/widgets/giving-widgets/my-contribution-statements) widget.

My Giving History

This was an auto-login snippet for the Portal. If you use Widgets, check out the [My Giving](https://help.acst.com/en/ministryplatform/help-topics/widgets/giving-widgets/my-giving) widget.

My Groups

This was an auto-login snippet for the Portal. If you use Connect Suite, check out [Group Connect](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect).

My Subscriptions

This was an auto-login snippet for the Portal. If you use Widgets, check out the [My Subscriptions](https://help.acst.com/en/ministryplatform/help-topics/widgets/communication-widgets/my-subscriptions) widget.

My Survey

This was an auto-login snippet for the Portal. If you use Widgets, check out the [About Me](https://help.acst.com/en/ministryplatform/help-topics/widgets/user-widgets/about-me) widget.

My User Account

This was an auto-login snippet for the Portal. If you use Widgets, check out the [Login](https://help.acst.com/en/ministryplatform/help-topics/widgets/user-widgets/login) widget.

Opportunity Finder / Opportunity Finder (by survey)

This was an auto-login snippet for the Portal. If you use Widgets, check out the [Opportunity Finder](https://help.acst.com/en/ministryplatform/help-topics/widgets/opportunity-widgets/opportunity-finder).

Publication Unsubscribe link

This is only available on the Publications page. Uses SendGrid's Group Unsubscribe Substitution tag for group unsubscription. Once clicked, the user will no longer receive messages that you send from a certain publication in MinistryPlatform. You can edit the link text in this snippet. For more information, see [Use Publications for Unsubscriptions](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/publications/use-publications-for-unsubscriptions).

Support A Mission Trip

This was an auto-login snippet for the Portal. If you use Widgets, check out the [My Mission Trips](https://help.acst.com/en/ministryplatform/help-topics/widgets/mission-trip-widgets/my-mission-trips) widget.

Related concepts  

-   [Create & Edit Snippets](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/snippets#concept-34)

Related tasks  

-   [Insert Snippets into a Message](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/snippets#task-65)

## Create & Edit Snippets

To create and edit snippets, go to Communications > Communication Snippets.

To include links in your snippets, go to the appropriate page in the Platform and copy the URL.

Note: When you view groups, the URL includes the Group ID. So, you want to create individual snippets for each group link.

To restrict which pages have the snippet, add the page to the Pertains To field of the Communication Snippets record. If you want to make the snippet available on any page, leave this field blank.

Related tasks  

-   [Insert Snippets into a Message](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/snippets#task-65)

Related reference  

-   [Predefined Snippets](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/snippets#reference-2575)

## Insert Snippets into a Message

Important: Snippets are a unique link for each recipient. To avoid sharing someone's personal link with all recipients, do not copy a personalized snippet from a previous message. Always insert a snippet into your message as described in this topic.

1.  Open the New Message Tool.
2.  Place your cursor in your message text where you want to add the snippet.
3.  From the Insert menu, click Snippets, and select the snippet you want to add in your message.
4.  Send your message as usual.

Related concepts  

-   [Create & Edit Snippets](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/snippets#concept-34)

Related reference  

-   [Predefined Snippets](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/snippets#reference-2575)
