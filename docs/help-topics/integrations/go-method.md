---
title: "Go Method"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/integrations/go-method"
section: "help-topics"
slug: "help-topics/integrations/go-method"
topic_type: "topicref"
topic_id: "concept-1975"
uuid: "61ab8720-48d1-11ee-81f3-02421039f189"
last_modified: "2026-03-04T00:17:01.515Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Integrations"
  - "Go Method"
keywords:
  - "go method"
  - "focus missions"
  - "Integration"
  - "portal"
  - "MinistryPlatform Integrations"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Go Method

Go Method provides robust tools to manage mission trips from start to finish and syncs seamlessly to MinistryPlatform!

## Update People

By default, the Go Method integration automatically updates contact information in MinistryPlatform. You can decide whether you want these changes to occur automatically or if you prefer to update data manually. To stop the automatic updates, clear the box that says Allow Go Method to update person information in MinistryPlatform under Admin > Settings > Software Integrations.

![Image showing the checkbox option in Go Method admin settings](../../../assets/6377e2b0-48d1-11ee-81f3-02421039f189.png)

## Import Trip From MinistryPlatform Tool

You can import a mission trip from MinistryPlatform into Go Method. All pledge campaign and event data moves from MinistryPlatform to Go Method along with any pledges and donations associated with those pledges.

![](../../../assets/637ee790-48d1-11ee-81f3-02421039f189.png)

![](../../../assets/6381f4d0-48d1-11ee-81f3-02421039f189.png)

![](../../../assets/638c2e00-48d1-11ee-81f3-02421039f189.png)

![](../../../assets/63852920-48d1-11ee-81f3-02421039f189.png)

![](../../../assets/6388d2a0-48d1-11ee-81f3-02421039f189.png)

![](../../../assets/637bda50-48d1-11ee-81f3-02421039f189.png)

![](../../../assets/638f3b40-48d1-11ee-81f3-02421039f189.png)

![](../../../assets/639296a0-48d1-11ee-81f3-02421039f189.png)

## Cost

There is no charge from ACS Technologies for configuring the integration.

Fees from Go Method are assessed as per each church's individual contract agreement.

## Also Integrates With

-   Authorize.Net
-   Process4Change
-   Protect My Ministry
-   Pushpay

## Support

Support is provided by Full Method. Their support team can be reached by email: fullmethod@acst.com.

## See Also

-   [Go Method Help Center: Integration Article](/go-method/how-to/integrations/connect-a-church-management-software/ministryplatform)

Related tasks  

-   [Integration Setup: In MinistryPlatform](#task-2105)

## Integration Setup: In MinistryPlatform

-   You must have an account with Go Method to configure this integration.

Tip: Best Practice is to create a NEW company contact using the Add/Edit Company tool, then create a NEW user for each integration. Set up your [API Client](https://help.acst.com/en/ministryplatform/developer-resources/developer-resources/giving-developers-access) before configuring this integration. Be sure to grant Administrative rights to the new API user!

1.  In the navigation menu, click Administration > API Clients.
2.  Click New.
3.  Enter "Go Method" for Display Name and Client ID.
4.  Enter a Client Secret. This is the "password" used by Go Method to access your MinistryPlatform database.
    
    Tip: We recommend using the Password Generator to generate a secure value. Click the magic wand icon ![wand with surrounding stars](../../../assets/0ede910f-9044-4743-b28a-1716294230f6.png) beside the field to open the Password Generator and select the options you want.
    
5.  Select the Client User you created for this integration.
    
    Note: The Client User you choose or create must have a Security Role with Administrator rights.
    
6.  Select Authentication Flow of "Authorization Code, Implicit, Hybrid, Client Credentials, or Resource Owner".
7.  All other settings can remain the same.
8.  Click Save.

Related concepts  

-   [MinistryPlatform](/go-method/how-to/integrations/connect-a-church-management-software/ministryplatform)
-   [Go Method](https://help.acst.com/en/ministryplatform/help-topics/integrations/go-method)
