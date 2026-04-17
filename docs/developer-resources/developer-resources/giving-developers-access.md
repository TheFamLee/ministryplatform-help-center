---
title: "Giving Developers Access"
description: "What permissions should I provide to my developers?"
source_url: "https://help.acst.com/en/ministryplatform/developer-resources/developer-resources/giving-developers-access"
section: "developer-resources"
slug: "developer-resources/developer-resources/giving-developers-access"
topic_type: "topicref"
topic_id: "concept-6323"
uuid: "f6cc69b0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:15:58.039Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Developer Resources"
  - "Developer Resources"
  - "Giving Developers Access"
keywords:
  - "api client"
  - "oauth credentials"
  - "Developer_API Best_Practice"
  - "portal"
  - "MinistryPlatform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Giving Developers Access

> What permissions should I provide to my developers?

## API Clients

A developer may request a ClientID and Client Secret. These are stored in the database and can be found on the [API Clients Page](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/api--identity-pages). You can create an API Client specifically for your application. The permissions you grant depend on the application and are determined by the User specified in the API Client record.

Best practice: We recommend you create a new API User for each API Client so the [Audit Log](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/audit-log) can track which integration makes changes.

To do this:

1.  Add a Company Contact using the [Add/Edit Company tool](https://help.acst.com/en/ministryplatform/help-topics/tools/addedit-company-tool).
2.  Create a new user for the Company Contact you added.
3.  Make sure this user has a [security role](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/security-roles) with Administrator rights.
4.  Add a new API Client record and name it something other than _apiClient. This name displays in the Audit Log.

Your list of API Clients will look similar to this:

![](../../../assets/cd57c83c-06fe-4cfe-8025-70b7ccd0a12a.png)

## OAuth Credentials

Developers need a user login to access the [Swagger Interface](https://help.acst.com/en/ministryplatform/developer-resources/developer-resources/swagger-ui) since the tool requires authentication. This boosts productivity because you can prototype and test queries to the [REST API](https://help.acst.com/en/ministryplatform/developer-resources/developer-resources/rest-api) here without coding. To query system lookup tables, a developer should have the Setup Admin field set to Yes in the [User record](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/users/the-user-record).

## Page Permissions

Grant the user permissions for the pages that support the application being developed. It's often necessary to have access to related pages within the application. Make sure to remove permissions for sensitive records that are not necessary to the application.

Give the user a security role with [API Procedure](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/security-roles/api-procedures) permissions since the API uses these.

Related concepts  

-   [API & Identity Pages](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/api--identity-pages)
-   [Audit Log](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/audit-log)
-   [Swagger UI](https://help.acst.com/en/ministryplatform/developer-resources/developer-resources/swagger-ui)
-   [REST API](https://help.acst.com/en/ministryplatform/developer-resources/developer-resources/rest-api)
-   [API Procedures](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/security-roles/api-procedures)
