---
title: "Intulse"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/integrations/intulse"
section: "help-topics"
slug: "help-topics/integrations/intulse"
topic_type: "topicref"
topic_id: "concept-8559"
uuid: "2d403b70-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:17:00.063Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Integrations"
  - "Intulse"
keywords:
  - "intulse"
  - "voip phone"
  - "Integration"
  - "portal"
  - "MinistryPlatform Integrations"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Intulse

Intulse VoIP phone solutions provide a flexible, feature-rich communications system that grow and change to deliver seamless scalability, HD-quality voice, and features that power mobility, collaboration, and efficiency.

Intulse merges your phone with MinistryPlatform. Any screen in the Intulse app that normally displays a simple phone number automatically searches the Caller ID in the Platform and returns any records that match. That means that when someone calls, instead of seeing the Caller ID, you'll see their name. You can also do the following:

-   Click the Contact's name to go directly to their record in the Platform.
-   Add call notes to the Contact log and the note automatically contains the start time and duration of the call.
-   If you recorded the call, view a link to the recording in the Contact log.

You can also start calls to Contacts from within the Intulse app - just search for an individual name on the My Phone screen.

## Support

Support is provided by Intulse. See [Intulse Support](https://support.intulse.com/) for more information.

## Integration Setup: In MinistryPlatform

Tip: Best Practice is to create a NEW company contact using the Add/Edit Company tool, then create a NEW user for each integration. Set up your [API Client](https://help.acst.com/en/ministryplatform/developer-resources/developer-resources/giving-developers-access) before configuring this integration. Be sure to grant Administrative rights to the new API user!

1.  In the navigation menu, click Administration > API Clients.
2.  Click New.
3.  Enter "Intulse" for Display Name and Client ID.
4.  Enter a Client Secret. This is the "password" used by Intulse to access your MinistryPlatform database.
    
    Tip: We recommend using the Password Generator to generate a secure value. Click the magic wand icon ![wand with surrounding stars](../../../assets/0ede910f-9044-4743-b28a-1716294230f6.png) beside the field to open the Password Generator and select the options you want.
    
5.  Select the Client User you created for this integration.
    
    Note: The Client User you choose or create must have a Security Role with Administrator rights.
    
6.  Select Authentication Flow of "Authorization Code, Implicit, Hybrid, Client Credentials, or Resource Owner".
7.  All other settings can remain the same.
8.  Click Save.

## Integration Setup: In the Intulse App

Note: Only Admins in the Intulse app can update some of the settings for your MinistryPlatform integration.

1.  Log in to the [Intulse App](https://support.intulse.com/app) on your device.
2.  Click the More icon on the menu.
3.  Select MinistryPlatform from the More menu.
4.  Enter your MinistryPlatform Instance URL.
5.  Enter your MinistryPlatform API User Client Secret.
6.  Select if you want to enable automatic call logging.
7.  Click Save. After saving, the Authentication Status indicates if you set up the connection between Intulse and MinistryPlatform using the login information you provided.
8.  You can now select a MinistryPlatform User that represents you. Each member of your organization needs to complete this final step.
