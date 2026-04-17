---
title: "Email & Text Quotas"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/email--text-quotas"
section: "help-topics"
slug: "help-topics/platform/communications/messages/email--text-quotas"
topic_type: "topicref"
topic_id: "concept-2296"
uuid: "b96ac260-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:25.274Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Communications"
  - "Messages"
  - "Email & Text Quotas"
keywords:
  - "exceed messaging quota process"
  - "exceed quota"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Email & Text Quotas

Each user has a maximum number of messages they can send at one time. But because you can do your church your way, you decide what happens if someone attempts to send a message to more people than they're allowed. Your options include:

-   Do not send the message, and show an error message to let the user know that they exceeded their quota.
-   Send the message after you activate the Exceed Messaging Quota Process and approve the message.

## Send With Approval Option

If you activate the Exceed Messaging Process and a user attempts to send a message to more people than they're allowed, an option to Send With Approval displays when they click Send. This triggers the Exceed Messaging Quota Process.

-   The Exceed Messaging Process is a one-step process that sets up a task that creates a Get Approval Task for a specific individual. See how to [configure this process](#concept-1715).
-   The message displays on the Messages page with an In Review status until a task user approves it.
-   After the task user approves the task, the message status changes to Ready to Send, and the message sends as scheduled. If the user who sent the message scheduled to send it in the future, the message will send on that schedule.
-   If the task user rejects the message, they must make the message a draft to edit it. The original author can then find the draft from their Home page, edit it, add their recipients, and submit the updated message for approval. Once the task user approves the message, it will send. For more on message drafts, see [Manage Created Messages](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/manage-created-messages).
-   The Exceed Messaging Quota process is system-based, not user-based. If you turn it on, all messages that send to a larger-than-allowed audience will submit to the Exceed Messaging Quota Process.

![Gif showing the Send With Approval option in the New Message Tool](../../../../../assets/b97793a0-c3e6-11ee-be8e-02421039f189.gif)

## No Send With Approval Option

If a user attempts to send a message to more people than they're allowed, they receive a warning and can't send their message. Unless you [update their email quota](#concept-1715), they can't send a message to that number of recipients. They can, however, go back and change the recipients to a number they can send to.

![Error message that users receive showing the total number of emails and their current quota allowed](../../../../../assets/b97cead0-c3e6-11ee-be8e-02421039f189.png)

Related concepts  

-   [New Message Tool](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool)
-   [Duplicate Messages](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/duplicate-messages)
-   [Service for Account Verification Texts](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/service-for-account-verification-texts)
-   [Publications](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/publications)
-   [Message Storage & Statistics](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/message-storage--statistics)

## Message Quota Configuration

Note: To update a user's email and text quotas or configure the Send with Approval Process, you must have access to the Administration and System Setup sections of the Platform.

Security Roles determine a user's email and text quotas. The number of emails and texts a user can send is the maximum quota of the roles they have.

To update an Email and/or Text Quota, you can open the Security Role record and update the Mass Email Quota field. When you do, note the following:

-   Users with an Email Quota of zero can't launch the New Message Tool. Instead, the tool is grayed out.
-   The system's limit for an Email Quota is 32,766. If you attempt to add a larger number, we'll let you know if it's too high.
-   The system honors the quota of the user logged in, even if they send a message on behalf of someone else with a different quota. For example, if a user with a quota of 2,000 sends a message on behalf of someone with a 500 quota, the system honors the 2,000 quota of the person logged in.
-   The system evaluates quotas based on selected recipients. Features such as Send to Parents can exceed a user's Email Quota as long as the initial selection does not.
-   To see the Email Quotas for all users, select the Email Quota Max view on the Users page.

## Allow Users to Exceed Messaging Quotas

Enable the Exceed Messaging Quota Process to let users send more messages than allowed (with approval).

This process allows users to exceed their messaging quota on a case-by-case basis with approval. We've added the process for you, but feel free to update it or create your own!

On the Process record:

1.  In the navigation menu, click Administration > Processes.
2.  Open the Exceed Messaging Quota record.
3.  On the General tab, click Edit Record.
4.  Set Active to Yes.
5.  Click Save.
6.  On the Steps tab, open the Approve Message record.
7.  Review the Specific User who receives the task. If needed, you can edit the record and change this user.
    
    Note: The Specific User is automatically set to the Church Administrator. If there is no Church Administrator listed, the system uses the MinistryPlatform Admin User.
    

On the Domain record:

8.  In the navigation menu, click System Setup > Domains/Accounts.
9.  Open your Domain record.
10.  Click Edit Record.
11.  Locate the Messaging Approval Process field, and select Exceed Messaging Quota.
12.  Click Save.
13.  Refresh the Platform cache for the changes to take effect.
     1.  Click your user photo in the top right, and select About.
     2.  Click Clear Cache.
