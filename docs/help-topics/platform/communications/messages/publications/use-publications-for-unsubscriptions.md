---
title: "Use Publications for Unsubscriptions"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/publications/use-publications-for-unsubscriptions"
section: "help-topics"
slug: "help-topics/platform/communications/messages/publications/use-publications-for-unsubscriptions"
topic_type: "topicref"
topic_id: "concept-8257"
uuid: "a201b44b-e4c2-48d0-a6be-e326e09adbe1"
last_modified: "2026-03-04T00:16:05.002Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Communications"
  - "Messages"
  - "Publications"
  - "Use Publications for Unsubscriptions"
keywords:
  - "unsubscribe"
  - "list-unsubscribe"
  - "sendgrid"
  - "publication faq"
  - "publications faq"
  - "unsubscribe faq"
  - "unsubscription"
  - "Best_Practice Requirements"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Use Publications for Unsubscriptions

If you use Gmail or Yahoo to send over 5,000 emails in a 24-hour period, your marketing and promotional bulk emails must be compliant with their one-click unsubscribe requirement. SendGrid offers [unsubscribe through subscription tracking](https://www.twilio.com/docs/sendgrid/ui/sending-email/subscription-tracking), but this is an all-or-nothing feature, meaning an individual will unsubscribe from all communication if they unsubscribe from one email.

Instead, you can use [publications](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/publications) in MinistryPlatform to send different types of emails. That way, if someone doesn't want to receive that type of email, they can unsubscribe from only that specific publication when they use the SendGrid Unsubscribe link. And, if they decide later, they can resubscribe to that publication.

Here's how it works when you send a publication message:

-   The message that recipients receive includes the Publication ID.
-   SendGrid looks for the relevant group based on that Publication ID.
    -   If there is no group with the Publication ID, it creates a new group.
    -   If there are already 200 groups (the SendGrid maximum), your email will send but it won't associate to the publication. Then, if you enable subscription tracking, the recipient can use the Unsubscribe link, but it affects all messages you send (since it isn't associated with a publication). If you don't enable subscription tracking, the recipient can't unsubscribe and your email isn't compliant.
-   The Group ID is associated with the email that you sent.
-   If a recipient clicks the Unsubscribe link in the email, the Group ID is sent to MinistryPlatform.
-   The Platform locates the Contact ID and Publication ID and updates the Unsubscribe field to Yes for that contact, for that publication.
-   If a recipient uses the Manage Preferences link in an old email to resubscribe to the publication, SendGrid sends that to MinistryPlatform. Then, when the sync runs, the Platform locates the Contact ID and Publication ID and updates the Unsubscribed field to No for that subscriber on the publication. This sync runs every four hours.
    
    Note: If you remove someone from Group Unsubscribes in SendGrid, the webhook that updates the Unsubscribed field will not be triggered. You'll need to manually update the field for that subscriber in the Platform.
    

## Best Practices & Examples

There are many different ways churches can communicate with their congregations. Still, we can provide some guidelines to help you communicate in a way that better meets your expectations.

-   Start small. Set up a few publications that cover most of your communications. For example, you might have one publication for Church Announcements and one for Small Group Communications.
-   Use widgets. The [One-Click Unsubscribe widget](https://help.acst.com/en/ministryplatform/help-topics/widgets/communication-widgets/one-click-unsubscribe) and the [My Subscriptions widget](https://help.acst.com/en/ministryplatform/help-topics/widgets/communication-widgets/my-subscriptions) give your congregants more ways to control what they receive. Including these widgets in your email will NOT meet the Gmail or Yahoo requirements, but it will make things easier and better for you and your email recipients.
-   Only send a message to one publication at a time. That way, a recipient's unsubscription request updates the correct publication in MinistryPlatform.
-   See who unsubscribes from a publication. You can see who was unsubscribed from a publication via SendGrid's group unsubscription. Open the Publication record, click the Subscribers tab, and select the Unsubscribed view. You can also add your own views using the Updated By and Updated On Behalf Of fields.

Related concepts  

-   [Publications](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/publications)
-   [Publication Subscriptions](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/publications/publication-subscriptions)

Related tasks  

-   [Create a Publication](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/publications/create-a-publication)
-   [Contact a Publication's Subscribers](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/publications/contact-a-publications-subscribers)
-   [Populate an RSS Feed](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/publications/populate-an-rss-feed)

## Publication Unsubscriptions FAQ

Q1: Who are the requirements from Gmail and Yahoo targeted toward?

Anyone who sends large numbers of emails using [Gmail](https://blog.google/products/gmail/gmail-security-authentication-spam-protection/) or [Yahoo](https://blog.postmaster.yahooinc.com/post/730172167494483968/more-secure-less-spam). The first time you send over 5,000 emails in a 24-hour period, you'll need to comply with these standards. Note that transactional emails, like password reset and task notifications, are excluded from these requirements.

Q2: I use SendGrid. Don't they already offer an unsubscribe feature?

Yes, but... When you enable the SendGrid [subscription tracking](https://www.twilio.com/docs/sendgrid/ui/sending-email/subscription-tracking), an Unsubscribe link is automatically inserted into all of your emails (at the bottom, by default). However, this is a global Unsubscribe link. So, if the message was not sent through a publication and someone clicks that global Unsubscribe link, they will no longer receive any messages that you send from MinistryPlatform. In order to limit unsubscriptions to a certain group of emails, you'll want to use publications.

Q3: What about bulk emails that aren't transactional or publications? Who decides what should have [List-Unsubscribe](https://www.twilio.com/docs/sendgrid/ui/sending-email/list-unsubscribe)?

[Gmail's email sender guidelines](https://support.google.com/a/answer/14229414?hl=en#zippy=%2Cdo-the-sender-guidelines-apply-to-messages-sent-to-google-workspace-accounts%2Cwhat-is-the-timeline-for-enforcement-of-sender-guidelines%2Cwhat-happens-if-senders-dont-meet-the-requirements-in-the-sender-guidelines%2Cif-messages-are-rejected-because-they-dont-meet-the-sender-guidelines-do-you-send-an-error-message-or-other-alert%2Cdo-all-messages-require-one-click-unsubscribe%2Cwhy-is-the-unsubscribe-link-not-appearing-at-the-top-of-my-messages-even-after-adding-one-click-unsubscribe-headers%2Chow-do-i-implement-a-one-click-unsubscribe-that-meets-rfc-requirements%2Cif-the-list-unsubscribe-header-is-missing-do-you-check-the-message-body-for-a-one-click-unsubscribe-link%2Chow-is-the-distinction-made-between-promotional-and-transactional-messages) say that message recipients, not Google, determine the nature of the messages they receive.

Q4: How can I make sure my non-publication bulk emails are compliant?

Since we're all about "your church, your way", it's hard to share a one-size-fits-all recommendation. But using publications for bulk emails is a good way to help your recipients manage which emails they receive from you. Check out our [best practices](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/publications/use-publications-for-unsubscriptions#concept-8257__best_practices) for guidance, and try the [MinistryPlatform Community](https://mpcommunity.ministrysmart.com/) to see what's working for others.

Q5: How does this feature interact with the One-Click Unsubscribe widget and the My Subscription widget?

When you send messages through a publication, the email recipient's experience will be similar when they use the [One-Click Unsubscribe widget](https://help.acst.com/en/ministryplatform/help-topics/widgets/communication-widgets/one-click-unsubscribe) or the Unsubscribe link in the email. Both ways let the user know that they have been unsubscribed from the publication, and both ways update the Platform.

Users must log in to manage their subscriptions in the [My Subscriptions widget](https://help.acst.com/en/ministryplatform/help-topics/widgets/communication-widgets/my-subscriptions). All publications where the Available Online field is set to Yes will be visible in the widget. If you use publications to add the Unsubscribe link to bulk emails and you don't want users to opt-in to this on their own, set the Available Online field to No.

Q6: Can I change the position or text of the Unsubscribe link in emails?

Yes, as long as you use one of SendGrid's [Group Unsubscribe Substitution tags](https://www.twilio.com/docs/sendgrid/ui/sending-email/group-unsubscribes#group-unsubscribe-substitution-tag): <%asm_group_unsubscribe_url%> or <%asm_group_unsubscribe_raw_url%>. Even better? We have snippets for that! Here's how to change the link text of the Publication Unsubscribe snippet:

1.  Go to Communications > Communication Snippets.
2.  Open the Publication Unsubscribe link record, and click Edit Record.
3.  Edit the link in the text box or using the HTML editor.
4.  Click Save.

And here's how to use the Publication Unsubscribe snippet:

1.  Go to Communications > Publications, and select your publication.
2.  From the Actions menu, select Message. Then, write your message as usual.
3.  In the message body, place your cursor where you want your unsubscribe link to be.
4.  From the Insert menu, select Snippets then Publication Unsubscribe link.
5.  Review your message. When you're ready, send your message as usual.

[Watch on Vimeo](https://vimeo.com/1021762732)

When the subscriber gets the message, they'll see the unsubscribe link you added. If they click it, they'll see an opt out message along with the name of the publication they unsubscribed from.

![Image showing an example of the Opt Out Successful message, with the email address at the top along with the message "You'll no longer receive the following type of email communication from this sender" and the publication record number, name, and description](../../../../../../assets/cf0588d8-26bc-4a8d-a2b0-7a52d9149739.png)

Q7: I changed the wording of my Unsubscribe links under the Subscription Tracking section in SendGrid. Why do emails I send through Publications still show the default wording?

The settings available under Subscription Tracking only affect how the global Unsubscribe link, referred to in Q2, displays in emails. Publications prioritize using the group Unsubscribe link instead. To change the text of the link in publications, you'll need to use a Group Unsubscribe Substitution tag. Refer to Q6 for steps to do that.

Q8: Is there a limit to how many publications I can set up?

SendGrid limits unsubscription tracking to 200 publications. We are working with SendGrid to explore options for those who need to use over 200 publications.

Q9: Let's say I send a message (but it's not through a publication), and an email recipient unsubscribes using SendGrid's List-Unsubscribe. What if they decide they want to resubscribe?

If a recipient unsubscribes using the global link, you'll need to update the SendGrid Global Unsubscription list so they can receive emails again. Just updating their Bulk Email Opt Out field or adding subscriptions back will not update SendGrid's information for that recipient.

Q10: An email recipient used the Manage Preferences link in an old Publication email to resubscribe, but the Platform still shows the Contact as unsubscribed for that Publication. What's wrong?

The Manage Preferences link is part of SendGrid's system. If the Contact still has Unsubscribe set to Yes for a Publication after resubscribing, it means SendGrid is not sharing resubscribes with MinistryPlatform. To fix this, make sure you've configured [your SendGrid webhook](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/sendgrid/platform-integration-for-sendgrid#task-1615) and selected the option for Group Resubscribes under Engagement Data. If you previously set up this event webhook, you may need to replace it with the newly configured webhook that includes the Group Resubscribes option. That will fix future resubscribes.

To fix this for the email recipient who reported the issue, you can manually resubscribe them. See Q11 to learn how.

Q11: An email recipient wants to resubscribe but doesn't have an old Publication email. Can I manually resubscribe them?

The best way for someone to resubscribe is by using the Manage Preferences link in an old Publication email. Alternatively, they can use the [My Subscriptions widget](https://help.acst.com/en/ministryplatform/help-topics/widgets/communication-widgets/my-subscriptions) or subscribe again via the [Subscribe to Publication widget](https://help.acst.com/en/ministryplatform/help-topics/widgets/communication-widgets/subscribe-to-publication). If the individual cannot resubscribe in one of these ways, you can manually resubscribe them to the Publication.

1.  In SendGrid, remove the recipient's email from Group Unsubscribes.
2.  In MinistryPlatform, open the Publication record. On the Subscribers tab, select the Unsubscribed view. Open the recipient's record, and change Unsubscribed to No.

The recipient should get the next Publication email.

Q12: How can I monitor unsubscription activity to make sure I have everything set up correctly?

MinistryPlatform and SendGrid synchronize hourly, so users who have unsubscribed (or resubscribed) are removed from (or added to) the publication automatically. But, you can review this activity in both MinistryPlatform and SendGrid at any time.

In SendGrid, under the Activity Feed, use [Advanced Search](https://www.twilio.com/docs/sendgrid/ui/analytics-and-reporting/email-activity-feed#advanced-search) to find recent Group Unsubscribes in a certain date range or by group name. Your search may look like this, for example:

![Activity Feed in SendGrid showing an example of the Advanced Search with the following options: Dates Between 2024/07/07 - 2024/07/10, Unsubscribe Group Name Is 1040: New Publication #2542, and Events Is Group Unsubscribe](../../../../../../assets/e5063322-0ee5-4343-9d8c-0faef942c629.png)

Then, you can compare that information with the records in the Unsubscribed view on the [All Subscriptions page](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/publications/publication-subscriptions) in MinistryPlatform.

Q11: I don't send over 5,000 emails in a 24-hour period and do not want to enable SendGrid's global subscription tracking. What happens if I send emails via Publications?

Subscription tracking is not automatically enabled when you send emails via Publications. The unsubscribe group is still generated and any recipients included in the publication email will receive the Unsubscribe link that pertains to the group. In other words, you can use Group Unsubscribe when sending publications, and it will not enable global unsubscription for all other messages.
