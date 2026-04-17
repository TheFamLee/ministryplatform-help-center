---
title: "Users FAQ"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/users/users-faq"
section: "help-topics"
slug: "help-topics/platform/advanced-users/system-administration/users/users-faq"
topic_type: "topicref"
topic_id: "reference-4962"
uuid: "d152c120-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:48.398Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Advanced Users"
  - "System Administration"
  - "Users"
  - "Users FAQ"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "While we designed MinistryPlatform with the casual user in mind, there's still plenty for the advanced user. It's what empowers you to do your church your way! If you have access to the Administration, System Setup, and System Lookup pages, you're an advanced user! The articles in this section tell you what you need to know to keep everything in good shape for all your users."
  - "System Administration"
  - "Users"
  - "Users FAQ"
  - "Frequently_Asked_Questions"
  - "administrator"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Users FAQ

Q1: A single contact has two User records. What do I do?

A nightly data quality routine looks for this scenario. When it finds one, the Contact record duplicates, the system creates the additional User record associated with the new record, and a "Duplicate of" relationship ties both records together. You can then use the Combine Contacts Tool. On the Contact page, select the Contact with two User records, launch the Combine Contacts Tool, and complete the merging process.

Q2: What are some best practices for user passwords?

Although requirements for passwords vary by customer, here are some tips for good practices for any password.

Avoid passwords that include:

-   Personal information (account number, phone number, and so on),
-   The name or birth date of a family member,
-   The name of a pet, and
-   A single word.

Strive for passwords that include:

-   A combination of letters, numbers, and special characters,
-   A combination of cases (upper and lower case),
-   A multi-word phrase, and
-   A phrase abbreviated using numbers and special characters.

Q3: What are best practices to give staff and volunteers access to MinistryPlatform?

We recommend you start with basic, read-only roles for those who first need access to the Platform. From there, you can work with their supervisors to determine what tasks they perform within MinistryPlatform and assign roles accordingly. It is important to start out with a fundamental understanding from their supervisor of:

-   Volunteer Name,
-   Ministry Area,
-   A list of specific tasks they perform for their ministry, and
-   Whether or not there is another volunteer that already performs similar tasks (and their name).

If you have a "Basic Ministry Volunteer" role that is generic and useful, then you can put any volunteer into this role for most things volunteers across all ministries might do. Then, you could have very specific roles for things you wouldn't want volunteers to do without making an exception (for example, Mission Trip Reports).

Q4: Can I give a User access to a single page in the System Setup area?

The system is designed to grant access to the Setup Area - all or nothing. This is granted to Users, not Roles. To grant access, in the User record, set the Setup Admin field to either Yes or No. The rationale is that if you trust anyone with access to some of it, you should trust them with access to all of it.

Q5: What does the Identities sub-page of the User record pertain to?

These are identities Users have set up for [External Login Authentication](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/external-login-authentication).

Q6: What's the best way to remove a Congregation filter from a User?

If it's a Global Filter, go to the User record and remove the Congregation from the Global Filter tab.

If it's a User Congregation ("Congregation Allowed"), go to System Setup > User Congregations or User Parishes, find the appropriate User and Congregation combination, and edit.

Q7: I received the following error: "User is not authorized to access page data." What do I do?

The User needs permission for the page. If this happens when you edit a Series, you need to grant the Assign permission for the page. See [Page Permissions](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/security-roles/page-permissions).

Q8: How can I view the password requirements for MinistryPlatform?

To see the password requirements, log in to MinistryPlatform, click your user icon in the top-right corner, and go to your user profile. Click Change/Edit Password, and click inside the New Password field. A box displays with the password requirements for your system. A SPoC can contact [Support](https://account.acst.com) to request to update the [password requirements](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/users/password-requirements).

Q9: Why do some usernames have numbers added to them?

When certain processes create User accounts, the system adds the Contact ID to the end of the username.

Q10: How can I prevent someone from using MinistryPlatform if they are members of my church and need access to other MinistryPlatform applications?

You should remove their Security Roles from the User Security Roles page.

Q11: Can two users share the same contact email address? They receive an error when they try to create the second account.

When creating a User account, the system displays an error if there is another contact with the same email address. Although not best practice, you can create the account manually. User accounts that use the same email address presents an issue with resetting passwords, and therefore we don't recommend it as a best practice.
