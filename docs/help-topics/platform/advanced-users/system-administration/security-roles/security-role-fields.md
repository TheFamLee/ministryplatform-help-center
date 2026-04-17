---
title: "Security Role Fields"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/security-roles/security-role-fields"
section: "help-topics"
slug: "help-topics/platform/advanced-users/system-administration/security-roles/security-role-fields"
topic_type: "topicref"
topic_id: "reference-1687"
uuid: "fa1bbbc0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:26.969Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Advanced Users"
  - "System Administration"
  - "Security Roles"
  - "Security Role Fields"
keywords:
  - "security role"
  - "security role name"
  - "mass email quota"
  - "mass text quota"
  - "security role type"
  - "texting override"
  - "administrator"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Security Role Fields

Role Name

Name to describe the rights this security role provides.

Description

Details on the rights this security role provides.

Mass Email Quota

The maximum number of recipients a user with this security role can send an email to from the Platform at one time. If set to 0, users with this role can't send emails (unless they have another security role that allows it). For more information, see [Email & Text Quotas](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/email--text-quotas).

Mass Text Quota

The maximum number of recipients a user with this security role can send a text message to from the Platform at one time. If set to 0, users with this role can't send texts (unless they have another security role that allows it). For more information, see [Email & Text Quotas](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/email--text-quotas).

Security Role Type

The category of security role. Types include Job Function, Custom/Individual, Team/Development, and so on.

Texting Override

Indicates whether a user with this security role can send texts to people who have opted out of text messages. Note that some recipients may not receive the text message, even if you override their preference. MinistryPlatform will send the text message to Twilio with all of the intended recipients. Twilio then filters out anyone who has opted out in their system (for example, if they replied with the keyword STOP). To see who did not receive the message, look for the 21610 error in the Twilio message status info. For details on the error, see [this Twilio article](https://www.twilio.com/docs/api/errors/21610).

This feature should only be used in emergency situations where it's critical to get information to people quickly via text message, including those who have asked not to be texted. This permission should only be granted to individuals who can be trusted not to misuse this feature.
