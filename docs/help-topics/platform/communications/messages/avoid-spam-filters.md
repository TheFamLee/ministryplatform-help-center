---
title: "Avoid Spam Filters"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/avoid-spam-filters"
section: "help-topics"
slug: "help-topics/platform/communications/messages/avoid-spam-filters"
topic_type: "topicref"
topic_id: "concept-9413"
uuid: "eb5d51c0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:19.905Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Communications"
  - "Messages"
  - "Avoid Spam Filters"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "There are lots of ways to communicate within and outside of MinistryPlatform. Check out this section to learn more about different types of communication and how to handle certain situations."
  - "Messages"
  - "Avoid Spam Filters"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Avoid Spam Filters

## Use SendGrid

We highly recommend [SendGrid](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/sendgrid) as your email solution. It's flexible, provides valuable feedback, and you can upgrade it to use a dedicated IP or [domain authentication](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/sendgrid/domain-authentication-in-sendgrid).

## Configure A Proxy Email

Some email services may reject emails where the sender's domain doesn't match the organization's domain (for example, if a volunteer with a gmail.com email address uses the Send Group Email option). So, we recommend that a SPoC set up the proxy email feature. This sets a standard From email address but still allows all replies to go to the original sender's email address.

There are two places to configure this if your SMTP provider requires outgoing email to send from your domain. In the Platform, edit the following on your Domain record:

-   Email Domain: This is the base domain(s) that emails come from. For example, if your church's email addresses look like name@church.domain, then your Email Domain would be "church.domain". You can add as many email domains as needed, with each one on a separate line in this field.
    
    Note: This should be the email domain(s) you have in [SendGrid](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/sendgrid).
    
-   Email Proxy From Address: This is the email address from your domain to use when senders have emails in a different domain.

Changes occur immediately, and any new messages are handled at the time they send.

What does the Proxy Email do?

When you create an email and the From email address is not in the specified domain, the email sends from the proxy email address and the original email address becomes the Reply To. This means outgoing email comes from your domain rather than a third-party domain.

## Watch What You Send

There are some rules of thumb for avoiding the SPAM folder:

-   Never send images only.
-   When sending HTML emails, always include a text version. (Some Email Service Providers do this for you.)
-   Avoid SPAM words in the Subject line, like "Free", "Prize", "Sign Up", and so on.
-   Always make it clear how to unsubscribe or opt out these emails. Use templates or snippets to help users include this easily.
-   Always include the street address in the footer of the email to maintain your legitimacy. Use templates or snippets to help users include this easily.

## Implement Email Security

There are some things you must set up and secure. Email Security is one of them. There are several technologies that can help ensure the security of your email, domain, and sending infrastructure:

-   DKIM: DomainKeys Identified Mail
-   Sender Policy Framework: You generate a special key and update the DNS for the affected domain with information that identifies authorized sources of email.
    -   [http://www.spfwizard.com](https://www.spfwizard.com/): A tool that generates SPF records.
    -   [http://mxtoolbox.com/spf.aspx](https://mxtoolbox.com/spf.aspx): A tool that can look up your domain DNS information and report SPF information. This tool also conducts a number of tests against your SPF information and reports any issues it finds.
-   Make sure the following email addresses exist in your domain. They can all point to the same mailbox, but some ISP / SPAM tools test against these.
    -   abuse@domain.com
    -   postmaster@domain.com
    -   webmaster@domain.com
    -   hostmaster@domain.com

Related tasks  

-   [Save & Send a Draft Message](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/save--send-a-draft-message)
-   [Manage Created Messages](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/manage-created-messages)
-   [Add a Webhook for Inbound Messages](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/add-a-webhook-for-inbound-messages)
-   [Opt Out of Messages](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/opt-out-of-messages)
-   [Manage Message Size](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/manage-message-size)

Related reference  

-   [Domains/Accounts](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/domainsaccounts)
