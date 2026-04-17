---
title: "Messages FAQ"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/messages-faq"
section: "help-topics"
slug: "help-topics/platform/communications/messages/messages-faq"
topic_type: "topicref"
topic_id: "reference-2472"
uuid: "eb82b410-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:34.106Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Communications"
  - "Messages"
  - "Messages FAQ"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "There are lots of ways to communicate within and outside of MinistryPlatform. Check out this section to learn more about different types of communication and how to handle certain situations."
  - "Messages"
  - "Messages FAQ"
  - "Frequently_Asked_Questions"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Messages FAQ

Q1: I sent my message. Why haven't I received it yet?

When you send a message, it goes into a queue under a Ready to Send status. A routine runs every one to five minutes to check if there are any new messages to send and, if so, sends them out and changes the message status to Sent. The recipient's carrier may have a small delay to deliver the email. In the end, it could take a few minutes for your intended recipient to receive your email. If it takes longer than that, notify your SPoC.

Q2: Can I change the font and size of the text in a message?

The New Message Tool automatically uses a 10-12pt font and a Sans Serif font. Right now, the only way to override this is to edit the message's HTML. To edit the HTML, click the HTML Source button and edit the direct HTML. See [HTML Fields](https://help.acst.com/en/ministryplatform/help-topics/get-started/html-fields).

Q3: I just sent a message to the wrong person. What is the best way to stop a message once it is in the queue?

If you catch this before your server sends it (that is, the message has a status of Ready to Send), you can stop it. Go to Communications > Messages, select the incorrect messages, and then select the Assign tool to update the selected records to have a status of Draft. If the message already has a status of Sent, you can't retract it.

Q4: How can I resend a previously sent message?

Copy the Message record (the message, not the recipient, and do not copy any sub-page data) and change the Status to Draft. From Home, then click the My Messages tab, select the Draft view, and open the message. Search for and select the recipients (or use the pick list), and then click Send.

Q5: What is SendGrid?

SendGrid is a transactional email service that you can use to send your system's email messages. We recommend you use SendGrid. See [SendGrid](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/sendgrid) for more details.

Q6: I use Mandrill, but messages are not reaching recipients. Why?

Mandrill logs delivered and rejected emails. Log in to Mandrill, and click Outbound to view your email log. Then, click Dashboard. There, you can see if you used all of your free sends and, most importantly, if there are "backlogged" emails. If so, your emails are not reaching your recipients.

Q7: When I paste from Word into the New Message Tool, the email sometimes looks different than in Word. Why is that?

When you paste from Word, the New Message Tool strips out any Microsoft Outlook (MSO) formatting. This prevents odd or blank messages if your recipient email provider does not support MSO formatting. Instead of building your emails in the New Message Tool, try the [Template Editor Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/template-editor-tool).

Q8: We created an email in MailChimp and then tried copying and pasting the HTML code into a MinistryPlatform message, but errors display when we try to send. What is happening?

The HTML you paste into the MinistryPlatform message contains several "tokens" that it can't resolve. Essentially, wherever MinistryPlatform sees brackets ([ ]) it looks for something to replace, like [Nickname]. The HTML includes these brackets that don't make sense to the system. A prompt displays to review these tokens. We recommend you remove them, but you can click Send Anyway.

Q9: Why would an email stay in the Draft status?

If the email sends from a step in a Process, the user assigned to the From field on the message must have at least Read rights to any merged fields in the email. If the user does not have Read rights, MinistryPlatform can't send the message and it remains in Draft status.

Q10: Can you automatically include an email signature in the New Message Tool?

There is not an automatic signature feature in the New Message Tool. However, here are a couple ideas from other churches on how to include signatures (though not automatically, at least a little easier for users):

-   Save the signature as an image online, and then use the Insert Image button in the New Message Tool to add your personal signature URL so it displays at the bottom of your emails.
-   Create a generic signature snippet. To do so, go to Communications > Communication Snippets, and create a new snippet with a general signature so you can select the snippet and type in your name or title.

Q11: What is the difference between the Messages page and the All Recipients page?

The Message page is the single message you created and sent to one or more recipients. The Message page contains the body of the message and details about how you sent the message.

Note: Any snippets in the message body display as tokens, or placeholders, because they include recipient unique merge fields. The All Recipients page displays information related to each individual message sent (one record per recipient). This page does not include rendered tokens for a specific individual for security.

Q12: What does it mean that a message has been "archived?"

MinistryPlatform archives messages over six months old based on the Action Status Time, or date and time. To see your Archived Messages, go to Home, then click the My Messages tab, and select the Archived view.

Q13: What email sender do you recommend?

It is important to use an email provider that can handle bulk emails. We highly recommend you use [SendGrid](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/sendgrid).

Q14: Can I include videos in my messages?

Yes. For best results, insert a placeholder thumbnail image with a play button superimposed in the email and link it to the video site. Many email clients do not support playing embedded videos, so this method ensures a smoother viewing process for recipients.

Q15: Can I send a message to Participants of multiple Groups at once?

Yes, you can do this with the New Message Tool. For more information, see [Message Recipients](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/message-recipients).

Q16: How do I modify a scheduled message?

1.  ​In the navigation menu, click Communications > Messages.
2.  Open your scheduled message.
3.  Change the status to Draft.
4.  Go to Home, then click the My Messages tab, and open your draft.
5.  Select your recipients.
6.  Make any necessary changes to the content.
7.  When you're ready, click Send.

If you modify only the body on a message marked as Ready to Send, this doesn't update the recipient messages that you already rendered. You must modify the status and then you can use the Tool to make any necessary changes.

Q17: How do I add additional recipients to a selection of Group Participants?

You may need to add more individuals to a selection of recipients. For example, you need to send an email to participants in a group, but you also want to add a few participants who are not in the group. While you can create a basic selection of Recipients in Select Message Recipients, you can't add additional records outside of the sub-page selection. Instead, create your selection first, then use the New Message Tool:

1.  Open the Group.
2.  On the Participants tab, select the Participants and transfer them to the Contacts or Participants page.
3.  Open the Contact or Participants page.
4.  Select the records for the additional recipients.
5.  Use the Transfer Selection Tool to add that selection to the selection you created.
6.  Open the New Message Tool.
7.  In the Select Message Recipients window, go to the Contacts or Participants page and select the selection.

Q18: My message sent, but some recipient emails are truncated. They are missing part of the email body. What went wrong?

This can happen from malformed markup in the HTML of the body (for example, you don't nest tags or close them properly). HTML rendering agents are all different and handle malformed HTML differently. Even if a message looks correct in a browser, the email provider may not handle the malformed items the same way.

One way to correct the HTML is to paste the text into a plain text editor to remove any HTML markup, then recreate the HTML markup in the message. Follow these steps for any text you need to recreate (this does not work well for headers, footers, or images):

1.  Cut the text from the email.
2.  Paste it into a plain text editor (*not* a word processor).
3.  Copy the text from the text editor.
4.  Paste it back into the message.
5.  Add any formatting using the MinistryPlatform HTML editor.

Q19: How can I see the message content a recipient will receive? The message body only shows the merge field tokens.

Yes, this is for [storage and security purposes](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/message-storage--statistics). When you look at the Message record, you see the template or verbiage in the Body field. In the sub-page, you see who received the message and when it sent. Due to security reasons regarding personal information, you can no longer see the subject and body in MinistryPlatform, but it contains the merged data instead of the tokens.
