---
title: "Growth Method"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/integrations/growth-method"
section: "help-topics"
slug: "help-topics/integrations/growth-method"
topic_type: "topicref"
topic_id: "concept-8953"
uuid: "cba4be90-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:59.547Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Integrations"
  - "Growth Method"
keywords:
  - "growth method"
  - "next steps"
  - "Integration"
  - "portal"
  - "MinistryPlatform Integrations"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Growth Method

Growth Method (formerly Focus Growth), uses Ministry Intelligence to help you effectively engage and assimilate visitors, members, ministry, and spiritual discipleship!

## Cost

There is no charge from ACS Technologies for configuring the integration.

Fees from Go Method are assessed per each church's individual contract agreement.

## Integration with MP

Growth Method can create and/or update Contact, Participant, and Household records.

Growth Method maps to the following MinistryPlatform fields:

-   Events
-   Form Responses
-   Groups
-   Group Inquiries
-   Group Participants
-   Group Roles
-   Milestones
-   Opportunities
-   Participant Types

## Support

Support is provided by Full Method. Their support team can be reached by email: fullmethod@acst.com.

## See Also

-   Growth Method Help Center: [Integrate Your Church Management Software](/growth-method/how-to/integrations/integrate-your-church-management-software)
-   [Growth Method Overview (PDF)](https://acstech.deploy.heretto.com/v4/deployments/UylwlRta7vevowZCXFzZ/object/f2822cb0-c6e2-11ee-be8e-02421039f189?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJodHRwczovL2pvcnNlay5jb20vZXpkX29yZ2FuaXphdGlvbiI6ImFjc3RlY2giLCJodHRwczovL2pvcnNlay5jb20vZXpkL29iamVjdF91dWlkIjoiZjI4MjJjYjAtYzZlMi0xMWVlLWJlOGUtMDI0MjEwMzlmMTg5IiwiZXhwIjoxNzc2NDU1NzkwLCJqdGkiOiJkZDBhMDhjOGY3Zjg0YjY1YWMxYjA0Mzg2OTc4M2RiNyIsImh0dHBzOi8vam9yc2VrLmNvbS9lemRfZmlsZXNldCI6IlV5bHdsUnRhN3Zldm93WkNYRnpaIn0.lzyGEy6fgnxd87zcKl0tGSDK9smFWC6d_da2bbezJ5U&response-content-disposition=filename%3D%22FocusGrowthOverview.pdf%22)
-   [Growth Method Website](https://fullmethod.com/growth/)
-   [Growth Walkthrough Video (Youtube)](https://www.youtube.com/watch?v=hVVeXZflmsY)

Related tasks  

-   [Add an Existing User](/growth-method/how-to/integrations/ministryplatform/add-an-existing-user)
-   [Integration Setup: In MinistryPlatform](#task-3)

## Integration Setup: In MinistryPlatform

-   You must have an account with Growth Method through Full Method (formerly Focus Ministry) to configure this integration.

Tip: Best Practice is to create a NEW company contact using the Add/Edit Company tool, then create a NEW user for each integration. Set up your [API Client](https://help.acst.com/en/ministryplatform/developer-resources/developer-resources/giving-developers-access) before configuring this integration. Be sure to grant Administrative rights to the new API user!

1.  In the navigation menu, click Administration > API Clients.
2.  Click New.
3.  Enter "Growth Method" for Display Name and Client ID.
4.  Enter a Client Secret. This is the "password" used by Growth Method to access your MinistryPlatform database.
    
    Tip: We recommend using the Password Generator to generate a secure value. Click the magic wand icon ![wand with surrounding stars](../../../assets/0ede910f-9044-4743-b28a-1716294230f6.png) beside the field to open the Password Generator and select the options you want.
    
5.  Select the Client User you created for this integration.
    
    Note: The Client User you choose or create must have a Security Role with Administrator rights.
    
6.  Select Authentication Flow pf "Authorization Code, Implicit, Hybrid, Client Credentials, or Resource Owner."
7.  All other settings can remain the same.
8.  Click Save.

See the Growth Method Help Center for further steps: [Integrate Your Church Management Software](/growth-method/how-to/integrations/integrate-your-church-management-software)

Related concepts  

-   [Growth Method](https://help.acst.com/en/ministryplatform/help-topics/integrations/growth-method)
