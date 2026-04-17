---
title: "Send a Text"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/send-a-text"
section: "help-topics"
slug: "help-topics/platform/communications/messages/new-message-tool/send-a-text"
topic_type: "topicref"
topic_id: "task-2392"
uuid: "db9edce0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-04-01T21:37:45.630Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Communications"
  - "Messages"
  - "New Message Tool"
  - "Send a Text"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "There are lots of ways to communicate within and outside of MinistryPlatform. Check out this section to learn more about different types of communication and how to handle certain situations."
  - "Messages"
  - "Use the New Message Tool to send emails and texts from MinistryPlatform."
  - "Send a Text"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Send a Text

Important: Text messages are a great way to communicate, but proceed with caution when sending bulk text messages – nobody likes spam! Keep texts relevant to your audience, let people know they can opt out, and honor those opt-out requests. We recommend you ask your audience to opt-in before you send your first bulk text message.

1.  Launch the New Message Tool:
    
    -   If you want to search for each individual to select as a recipient, go to your Home page, and click the My Messages tab.
    -   If you want to select a group of people as recipients, go to the relevant page, and make your selection. Then, from the Actions menu, select Message.
    
    The New Message Tool opens.
    

Prepare your text:

2.  For Message Type, select Text Message.
    
    Note: If your system is not configured to send text messages through [Twilio](https://help.acst.com/en/ministryplatform/guides/twilio), you won't see the message type options. You will only be able to send an email.
    
3.  If you haven't already selected your recipients, you can enter each person's name or click the magnifying glass icon to search for and select individuals. See [Message Recipients](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/message-recipients) for additional options.
4.  Click the Recipients drop-down list to review your options.
5.  To send the message to the the parents of the selected recipients (that is, any Head of Household who has a valid email address and is not inactive/deceased as well as any Non-Custodial Parent associated via Other Households), select Send to Parents.
6.  Enter the content of your message. This is required to send the message. For details, see [Text - Message Tab](#reference-5644).
    
    -   Click the Insert menu to include any [templates](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/templates) or [fields](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/contact-from-user--data-fields).
    -   Keep an eye on the number of characters you have remaining for your message.
    
7.  If needed, click the Attachments tab to upload files to attach to your message. For details, see [Text - Attachments Tab](#reference-1785).

Review your text:

8.  Read over your message content, and review the estimated number of texting segments this message will create.
9.  To change the "Sending from" phone number, click the Advanced tab and select a number in the From SMS Number drop-down list. For details, see [Text - Advanced Tab](#reference-646).
10.  If you need to save your message so you can return to it later, click Send then Save As Draft.
     
     The draft is saved under the My Drafts view on the My Messages tab of your Home page.
     

Send your text:

11.  To [schedule your message](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/schedule-a-message) to send at a later time, click the Advanced tab and enter the date and time for Schedule Send.
     
     Tip: This is useful if you have a large message or bulk messages that you want to send during non-peak hours. For more information on why this is important, see [Manage Message Size](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/manage-message-size).
     
12.  To send a copy of the message to yourself for review before sending it to your recipients, click Send then Send To Me.
     
     You'll receive a copy of the message. If you included any merge fields, they will be rendered using one of your recipient's information. Files added as Attachments are included, but files added as Links are not.
     
13.  When you're ready to send the message to the selected recipients, click Send then Send.

The message sends within about five minutes after you click Send unless you [scheduled it](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/schedule-a-message) to send in the future.

Want to see who actually received your message? Go to Communications > Messages and check out the Action Status. Note that, because Twilio only sends certain information back to the Platform, this only shows action statuses of Sent or Error. The reason for an error displays in the Action Text field.

Did you get an error when sending your message? Check out our [troubleshooting topic](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/message-errors) for help.

Note: Replies: If you send a text message using the New Message Tool and a recipient replies to it, Twilio logs the reply. By default, it does not record in MinistryPlatform. However, you can [set up a webhook](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/add-a-webhook-for-inbound-messages) on the Twilio side to send any replies to the Platform for easy reference. This only logs the incoming message. Also, no automatic response message sends to the recipient if they reply to your text message.

You can work with Twilio to update the auto-response sent to people who respond to texts sent through the New Message Tool. You can also work with a third party to create a custom web service for something more custom, like forward the message onto another number or auto-respond based on various criteria. For more on auto-responses, see the Twilio article, [Set up an SMS Auto-Responder with Twilio](https://www.twilio.com/docs/studio/tutorials/how-to-set-up-auto-responder)Studio. Reach out to Twilio Support for assistance!

Related concepts  

-   [New Message Tool](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool)

Related tasks  

-   [Send an Email](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/send-an-email)
-   [Schedule a Message](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/schedule-a-message)
-   [Change the From or Reply To](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/change-the-from-or-reply-to)

## Text - Message Tab

Define what you want to say in your text message.

Your Message tab will look different depending on what the Texting Compliance Level is set to on the Outbound SMS Number record you're using.

| Texting Compliance set to None | Texting Compliance set to Single or Double Opt-In |
| --- | --- |
| ![New Message Tool with Message Type selected as Text Message showing all options available for texts when a texting opt-in process is not set up](../../../../../../assets/ea74ed90-c3e6-11ee-be8e-02421039f189.png) | ![New Message Tool with Message Type selected as Text Message showing all options available for texts when a texting opt-in process is set up](../../../../../../assets/1dba29d8-ca63-4f82-b0c7-493f6be1cac4.png) |

1 - Message Type

Select how you want to send your message, either by email or text. The "Sending from" number displays based on the From SMS Number you select on the [Advanced tab](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/send-a-text#reference-646).

2 - Selected record group

If launched from a selection, the selected records group displays here. You can click the search icon to select additional records. Each individual receives a unique email and can't see who else received the same message.

3 - Recipients

This list displays records related to views for sub-pages associated with the selected page. The selected view applies to the selection so you can further filter the records you send to. For more information, see [Message Recipients](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/message-recipients).

4 - Send to Parents

Select this checkbox to send the message to the parents of the recipients. A "parent" is any active (not deceased) household member with Household Position of Head of Household and a valid email address AND mobile phone number. It also includes any Head of Household associated through [Other Households](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/households-or-families) with a Household Type of "Non-Custodial Parent", unless the relationship is end-dated. If the selected recipient is a Head of Household, they will not receive the email, nor will the other Head in their Household.

Note: If the parent opted out of receiving bulk emails, won't receive the message. To include them, select the Include recipients who have opted out of bulk email option on the [Advanced tab](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/send-an-email#reference-6815).

5 - Sender

If you're using a [texting opt-in process](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/texting-opt-in) (that is, your Texting Compliance Level for the SMS number is either Single Opt-In or Double Opt-In), the Sender prepends every text message sent from the SMS number. This helps recipients recognize which church, department, group, or other entity sent the message. The wording comes from the Sender Label on the Outbound SMS Number record.

6 - Insert Menu

Templates:

Select a template as a starting place for your message. This list is organized based on the template's Pertains to page and the page you selected your recipient list from. Any edits you make to a template in the New Message Tool only apply to this specific message and do not update the Template record. Users with at least Read level permissions on the Templates page can use templates. Users can see templates they can access based on the Template User and Template User Group fields on the Template record. For more information on using templates, see [Templates](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/templates).

Fields:

We do not recommend using merge fields in text messages because it causes every text to be a different length. This could affect the appearance and cost to send your texts. But, if needed, you can include different types of merge fields in your message.

-   With Contact Fields, you can personalize your message for the recipient. For example, the [Nickname] field automatically adds the recipient's nickname to the message.
-   The From User Fields are like Contact Fields but they merge in values related to the sender (the current authenticated user or delegated user) rather than recipient. For example, the [From_User_Nickname] field automatically adds the sender's nickname.
-   With Data Fields, you can add page-specific data to a message.

For more information on using these fields, see [Contact, From User, & Data Fields](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/contact-from-user--data-fields).

7 - Estimated Texting Segments

Displays the estimated number of texting segments that your current message will create. This is just an estimate and may not represent the actual number of segments once the text is sent. As soon as you insert a merge field, this text turns red to indicate that the estimate does not include merge field values. This estimated value is not stored in the Platform after the text message is sent.

Every text is limited to a certain number of characters. If you message is longer than the limit, it creates a new segment. Segments are billed separately by phone carriers, so keep your message as concise as possible. Use of special characters, emojis, and merge fields will reduce the character limit per segment. This estimate does not consider any characters that are rendered for merge fields. So, if you add a merge field, note that this estimate may be lower than the actual number of segments.

Note: Looking for more about segments? See these Twilio articles on [what a segment is](https://www.twilio.com/en-us/blog/what-the-heck-is-a-segment-html) and [how much it costs](https://help.twilio.com/articles/223133407-How-much-does-it-cost-to-send-a-message-with-more-than-160-characters-).

8 - Character count

Text messages sent through the New Message Tool have a limit of 500 characters for message body. (Your organization may have a policy about the length of texts, so check with an administrator if you're not sure. And remember that Twilio bills per segment.) The character count indicates how many characters you've used. Wondering why you only get a certain number of characters per segment?

-   It is industry standard and best practice.
-   It respects your recipients.
-   It reduces the likelihood of your mass texts being flagged as spam.
-   It increases the processing rate and speed at which Twilio can deliver your texts.
-   It saves you money. Math says that one segment x 5,000 texts is half the cost of two segments x 5,000 texts — that adds up fast! See the "Texting Segments" section on the [Twilio integration page](https://help.acst.com/en/ministryplatform/guides/twilio) to learn more.
-   It forces you to be brief and to the point. Think tweet, not blog!

Need more room to fully express your message? Get creative, use abbreviations, drop the formal greetings and salutations, and create a short link to direct recipients to more information. If your message still doesn't fit, the Email option is just a toggle away!

9 - Recipients Opted In

You may see a note at the bottom of your Text Message window that shows how many recipients have opted in to receive text messages. If you're using a [texting opt-in process](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/texting-opt-in), you can only send to people who have opted in.

10 - Send / Save

Hover over the Send button to see the Save as Draft, Send to Me, and Send options. You can save a message as a draft at any time. Once complete, you can send a message.

Note: If the message doesn't contain any Contact Fields or Data Fields, the system automatically removes duplicate texts. For example, if a husband and wife have the same mobile phone number in each of their Contact records and both of their records are in the selection, one text would sends to that number. (The system calculates the Send count before removing duplicates.)

To receive a copy of the message to review before you send it to all your recipients, select Send to Me. If you included merge fields, they use the first recipient's information, and attached files are also included. This gives you an accurate preview of what you're about to send.

Note: Replies: If you send a text message using the New Message Tool and a recipient replies to it, Twilio logs the reply. By default, it does not record in MinistryPlatform. However, you can [set up a webhook](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/add-a-webhook-for-inbound-messages) on the Twilio side to send any replies to the Platform for easy reference. This only logs the incoming message.

Also, no automatic response message sends to the recipient if they reply to your text message. You may configure Twilio to automatically send responses to incoming text messages. Review their documentation or reach out to Twilio Support for assistance.

## Text - Attachments Tab

Add files to send with your text message.

![Attachments tab of the New Message Tool showing examples of files uploaded and added as attachments](../../../../../../assets/ea5e7f60-c3e6-11ee-be8e-02421039f189.png)

Did you know you can add attachments to a text? You can if you use the New Message Tool to send them! On the Attached Files tab of the New Message Tool, you can attach, open, and remove file attachments. MinistryPlatform allows files up to 20MB in size and accepts most standard file formats, such as PNG, JPG, BMP, GID, GIF, PDF, TXT, and CSV. We do not recommend you attach TIFF files. You can attach encrypted PDF files. You can attach fillable PDF files, but values don't display unless the viewer downloads the file.

When attaching, you can:

-   Add as a Link.
-   Add as a Attachment.

If you have multiple attachments, you can even mix and match! When you add at least one attachment, a current count of attachments displays in the badge icon on the Attached Files tab. This icon also displays a count the template you selected contains attachments.

## Text - Advanced Tab

Manage details of your text message or schedule it for later.

![Advanced tab showing options for From SMS Number, Schedule Send, and Override Texting Opt-Out](../../../../../../assets/ea8fefa0-c3e6-11ee-be8e-02421039f189.png)

1 - From SMS Number

Indicates which Outbound SMS Number the text message sends from and which Sender Label prepends each text. This is the default number set on the Outbound SMS Numbers page. If you configured multiple numbers, the From SMS Number drop-down list includes additional numbers. Users can send from Outbound SMS numbers associated with a user group they are in.

2 - Schedule Send

Schedule the message to send at a future date or time according to the authenticated user's timezone. If the user's value isn't set, the system uses the Domain timezone. You can schedule messages to send within the next six months, based on the Message Archival schedule. For steps, see [Schedule a Message](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/schedule-a-message).

3 - Override Texting Opt-Out

If necessary, users who have permission (via the Texting Override field on their [security role](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/security-roles/security-role-fields)) can select this checkbox to override the Honor SMS Opt In setting on the Outbound SMS Number record and send the text to all recipients, regardless of their opt-out status.

Note that some recipients may not receive the text message, even if you override their preference. MinistryPlatform will send the text message to Twilio with all of the intended recipients. Twilio then filters out anyone who has opted out in their system (for example, if they replied with the keyword STOP). To see who did not receive the message, look for the 21610 error in the Twilio message status info. For details on the error, see [this Twilio article](https://www.twilio.com/docs/api/errors/21610).

By default, this option is cleared and doesn't include recipients who have opted out in any way.

CAUTION: This feature should only be used in emergency situations where it's critical to get information to people quickly via text message, including those who have asked not to be texted.
