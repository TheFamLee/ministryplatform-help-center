---
title: "Authentication Log"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/authentication-log"
section: "help-topics"
slug: "help-topics/platform/advanced-users/system-administration/authentication-log"
topic_type: "topicref"
topic_id: "concept-4464"
uuid: "02d6b030-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:54.367Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Advanced Users"
  - "System Administration"
  - "Authentication Log"
keywords:
  - "authenticate"
  - "track login"
  - "monitor users"
  - "successful login"
  - "failed login"
  - "keep signed in"
  - "keep me logged in"
  - "last token request"
  - "administrator"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Authentication Log

The Authentication Log is a record that logs authentications (for example, logins) for all MinistryPlatform applications. To view the records, go to Administration > Authentication Log.

If you see discrepancies in your Authentication Log, review who has permission to impersonate others, and consider changing passwords.

## Authentication Log Fields

User Name

The User Name of the contact who authenticated.

Server Name

The URL of your MinistryPlatform server.

IP Address

The IP address of your MinistryPlatform server.

Note: Login attempts through the API, Server, and other applications may show the IP Address for localhost.

Date Time

The date and time that the user authenticated.

User ID

The User ID of the contact who authenticated. Successful logins populate the User ID, whereas failed attempts do not.

Referrer

The MinistryPlatform application visited and used to log in (for example, Platform, Widgets, and so on).

Keep Signed In

Indicates whether the user selected the Keep me logged in option when they authenticated.

Note: When a user selects this option, they can stay logged in for up to three months.

Last Token Request

The date and time of the most recent authentication for this User ID. This field is updated each time a new access token is issued.

Tip: Admins can use this information to monitor who is accessing MinistryPlatform, even when they choose to stay logged in.
