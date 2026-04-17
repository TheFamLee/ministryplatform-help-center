---
title: "OAuth 2.0"
source_url: "https://help.acst.com/en/ministryplatform/developer-resources/developer-resources/oauth-2.0"
section: "developer-resources"
slug: "developer-resources/developer-resources/oauth-2.0"
topic_type: "topicref"
topic_id: "concept-5469"
uuid: "f6bc3d10-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:53.550Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Developer Resources"
  - "Developer Resources"
  - "OAuth 2.0"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Comprehensive and interactive developer resources to make application development as easy as possible."
  - "MinistryPlatform implements a series of industry standards to make Application Development as easy as possible."
  - "OAuth 2.0"
  - "Developer_API"
  - "portal"
  - "MinistryPlatform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# OAuth 2.0

Open Authorization (OAuth) is the industry standard for token-based authorization on the internet. MinistryPlatform supports several OAuth 2.0 workflows and also serves as a Security Token Service (STS) provider. MinistryPlatform is also a client and can support other token providers like Facebook and Google.

## Discovery

The discovery URL is found by adding an OAuth subfolder to the MinistryPlatform URL. The format should look similar to this:

`https://example.ministryplatform.com/ministryplatformapi/oauth/.well-known/openid-configuration`

The discovery URL displays various end-points, scopes, and response types supported by MinistryPlatform's OAuth implementation.

## General Use

1.  User chooses to log in using STS provider.
2.  User is redirected to provider's login page.
3.  STS provider authenticates user.
4.  User is redirected back to original application along with an Access Token.
5.  Access Token is passed in Authorization Header of each subsequent request to gain access to Resources.

## OAuth & MinistryPlatform

-   MinistryPlatform acts as an STS provider:
    -   Log in to MinistryPlatform.
    -   Get an Access Token using the Platform.
    -   Use OAuth workflows in MinistryPlatform.
    -   Authorization uses existing security roles to determine access.
-   MinistryPlatform acts as an STS consumer:
    -   Configure MinistryPlatform to log in using Facebook, Google, or other OAuth providers.
    -   Theoretically, log in to Facebook using the Platform.
-   Batch Manager Tool and other Tools:
    -   Use Client Credentials workflow.
    -   Authorization uses existing security roles.

## Workflows

Client Credentials

-   Allows client applications to have access without storing a username or password.
-   Can provide data to an end-user whether they are logged in or out.
-   Best choice for 99% of your application development.
-   Client-specific user assignment.

See [API & Identity Pages](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/api--identity-pages) and [Giving Developers Access](https://help.acst.com/en/ministryplatform/developer-resources/developer-resources/giving-developers-access).

Implicit Grant

-   Allows applications to be developed entirely in client-side of JavaScript.
-   Assumes end-user has significant rights within MinistryPlatform.
-   Access Token belongs to the end-user.

Authorization Code

-   Similar in end-user experience to Implicit Grant.
-   Redirects user to the authorization server.

Resource Owner

-   Assumes your client application has (or can collect) the end user's credentials.
-   Could be used like Client Credentials if you have a safe place for your application to store the username and password (not recommended).

See [Users](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/users) and [Third-Party Developers](https://help.acst.com/en/ministryplatform/developer-resources/developer-resources/third-party-developers).

## Additional Documentation

-   Official OAuth 2.0 documentation - [https://oauth.net/2/](https://oauth.net/2/)
-   Oracle's documentation including workflow diagrams - [docs.oracle.com](https://docs.oracle.com/cd/E39820_01/doc.11121/gateway_docs/content/oauth_flows.html)
-   ITNext OAuth 2.0 for beginners - [https://itnext.io/](https://itnext.io/an-oauth-2-0-introduction-for-beginners-6e386b19f7a9)

Related concepts  

-   [REST API](https://help.acst.com/en/ministryplatform/developer-resources/developer-resources/rest-api)
-   [Swagger UI](https://help.acst.com/en/ministryplatform/developer-resources/developer-resources/swagger-ui)
-   [API Wrapper](https://help.acst.com/en/ministryplatform/developer-resources/developer-resources/api-wrapper)
-   [External Login Authentication](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/external-login-authentication)
-   [API & Identity Pages](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/api--identity-pages)
-   [Third-Party Developers](https://help.acst.com/en/ministryplatform/developer-resources/developer-resources/third-party-developers)

Related tasks  

-   [Giving Developers Access](https://help.acst.com/en/ministryplatform/developer-resources/developer-resources/giving-developers-access)
