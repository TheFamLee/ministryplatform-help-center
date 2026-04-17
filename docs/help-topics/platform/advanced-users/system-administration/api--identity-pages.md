---
title: "API & Identity Pages"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/api--identity-pages"
section: "help-topics"
slug: "help-topics/platform/advanced-users/system-administration/api--identity-pages"
topic_type: "topicref"
topic_id: "concept-4562"
uuid: "f6c564d0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:15:58.076Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Advanced Users"
  - "System Administration"
  - "API & Identity Pages"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "While we designed MinistryPlatform with the casual user in mind, there's still plenty for the advanced user. It's what empowers you to do your church your way! If you have access to the Administration, System Setup, and System Lookup pages, you're an advanced user! The articles in this section tell you what you need to know to keep everything in good shape for all your users."
  - "System Administration"
  - "API & Identity Pages"
  - "administrator"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# API & Identity Pages

The following pages are in either the System Setup or Administration folders. Very few users should have access to these pages. Those with access should use extreme caution when they add or edit records.

## API Procedures

This page includes a record for each API procedure available in the [REST API](https://help.acst.com/en/ministryplatform/developer-resources/developer-resources/rest-api). *You should not edit these records*. Use Security Roles to control access to each [API Procedure](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/security-roles/api-procedures) through the REST API.

## API Clients

This page includes a record for each API client authorized to access the REST API. This includes their Client ID, Client Secret, and the how long REST API-generated tokens are valid.

You must have a Client ID and Client Secret to access the API using the [OAuth Client Credentials workflow](https://help.acst.com/en/ministryplatform/developer-resources/developer-resources/oauth-2.0) and [API Wrapper](https://help.acst.com/en/ministryplatform/developer-resources/developer-resources/api-wrapper).

Note: It's [best practice](https://help.acst.com/en/ministryplatform/developer-resources/developer-resources/giving-developers-access) to assign a separate User as the Client User for each API Client.

API Clients inherit their permissions from a User specified in the record. The permissions of this User determine what the client can access in the API.

You may manually enter passwords, or for greater security, create one using our Password Generator.

Tip: We recommend using the Password Generator to generate a secure value. Click the magic wand icon ![wand with surrounding stars](../../../../../assets/0ede910f-9044-4743-b28a-1716294230f6.png) beside the field to open the Password Generator and select the options you want.

Platform doesn't directly use the dp_API_Clients table, so API client changes force refresh the metadata. The Authorization Server caches API Clients in memory for two minutes.

## Identity Providers

This page includes a record for each [OAuth](https://help.acst.com/en/ministryplatform/developer-resources/developer-resources/oauth-2.0) provider authorized to authenticate on behalf of MinistryPlatform. This includes their Client ID, Client Secret, and if it is public or not.

Related tasks  

-   [Giving Developers Access](https://help.acst.com/en/ministryplatform/developer-resources/developer-resources/giving-developers-access)
