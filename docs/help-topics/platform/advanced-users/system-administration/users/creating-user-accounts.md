---
title: "Creating User Accounts"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/users/creating-user-accounts"
section: "help-topics"
slug: "help-topics/platform/advanced-users/system-administration/users/creating-user-accounts"
topic_type: "topicref"
topic_id: "TH_ID__1_creating-user-accounts"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Advanced Users"
  - "System Administration"
  - "Users"
  - "Creating User Accounts"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "While we designed MinistryPlatform with the casual user in mind, there's still plenty for the advanced user. It's what empowers you to do your church your way! If you have access to the Administration, System Setup, and System Lookup pages, you're an advanced user! The articles in this section tell you what you need to know to keep everything in good shape for all your users."
  - "System Administration"
  - "Users"
  - "Creating User Accounts"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Creating User Accounts

## Create User Accounts in MinistryPlatform

Note: We do not recommend you create User accounts for company records with Platform Security Roles. Doing so may result in error. To properly identify these records, see the example on [Companies With Security Roles](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/view-examples#concept-3402).

1.  Make sure the person has a Contact record with an email address.
2.  Use the [Add/Edit Family Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/addedit-family-tool) to create a Contact record if one does not exist.
3.  In the navigation menu, click Administration > Users.
4.  Click New User.
5.  Complete [all the required fields](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/users/the-user-record).
6.  Create a secure password, and paste it into the Password field.
7.  Click the Roles tab, and add the appropriate security roles.
8.  Click Save.

Tell the user how to log in. They should go to your MinistryPlatform URL, click Forgot Password, and enter their information. They'll receive an email with instructions on how to set their password.

## Create User Accounts from the Login Widget

Users can add their own new account using OAuth.

1.  Visit the [Login Widget](https://help.acst.com/en/ministryplatform/help-topics/widgets/user-widgets/login) on the church website.
2.  Click Create an account.
3.  Enter your name, email, and phone number.
    
    Note: If the email address provided is already associated with a User record, the system prompts the user to go through the Forgot Password process to recover the account.
    
4.  Click Next.
5.  Check your email for the one-time verification code.
6.  Copy the code, and past it in the Code field.
7.  Click Verify Code.
8.  Enter a new password for account.
9.  Click Create Account.

When someone creates their own account using OAuth, the system creates a Contact and User record but not a Household record.

## Create User Accounts Using an Email

1.  Select one or more contacts in MinistryPlatform.
2.  From the Tools menu, select New Message.
3.  In the message body, include a link and explain how to log in and/or create an account.
4.  Preview then send the message.

## Create Multiple Users

You can create multiple users from a selection in MinistryPlatform using the [Transfer Selection Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/transfer-selection-tool).

1.  Start with a selection.
    
    Tip: The [Email Address but No User](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/views/view-examples#concept-5870) view can be useful for this purpose!
    
2.  From the Tools menu, select Transfer Selection.
3.  Click Copy Selection.
4.  For Target Page, select Users.
5.  Enter a new Selection Name.
6.  Select Create Missing Records: Yes.
7.  Click Transfer.
