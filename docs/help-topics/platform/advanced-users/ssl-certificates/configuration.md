---
title: "Configuration"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/ssl-certificates/configuration"
section: "help-topics"
slug: "help-topics/platform/advanced-users/ssl-certificates/configuration"
topic_type: "topicref"
topic_id: "concept-7232"
uuid: "05175160-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:26.400Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Advanced Users"
  - "SSL Certificates"
  - "Configuration"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "While we designed MinistryPlatform with the casual user in mind, there's still plenty for the advanced user. It's what empowers you to do your church your way! If you have access to the Administration, System Setup, and System Lookup pages, you're an advanced user! The articles in this section tell you what you need to know to keep everything in good shape for all your users."
  - "SSL Certificates"
  - "Configuration"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Configuration

Important: You must follow a precise sequence of steps when you configure a new SSL Certificate. If you don't complete any of these steps, then the system does not operate correctly. Many of the newer tools we deploy rely heavily on the SSL Certificate being installed correctly. In addition, you should use SSL Certificates from a reputable web host or a Certificate Authority. We do not recommend short-term and free SSL Certificates, and they may not work with our software.

## After You Renew or Install a Certificate

The following assumes you already [installed and tested](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/ssl-certificates/installation) your certificate.

1.  Ensure that IIS can access the Certificate Private Key.
2.  Ensure that you update the Platform Domain or Accounts record (System Setup Section) with the Thumbprint for the Certificate in the OAuth Signing Certificate Thumbprint field.
3.  Ensure that you configured the IIS Site hosting MinistryPlatform to use the new or updated Certificate.

All of these steps must take place on the IIS Server that hosts MinistryPlatform. If your church is set up using multiple IIS servers, your exact steps may differ from this slightly.

## Find your IIS User Account

Ensure IIS can access the Private Key. Before we can set the permissions on the Certificate Private Key, ensure we know which user IIS uses to run MinistryPlatform.

1.  Launch IIS Manager > Application Pools.
2.  Find the MinistryPlatform Application Pools.
    
    Note: Note the User Account that the application pool runs under. For most churches, it is Network Service, but for some, it is MPApp (or something similar).
    
    ![Example showing the Application Pools area with MP .Net4 files](../../../../../assets/0522ea20-c3e7-11ee-be8e-02421039f189.png)
    

### Edit Permissions in MMC

To launch MCC with the Certificates Snap-In, see [Manage Certificates in MMC](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/ssl-certificates/manage-in-mmc).

1.  Locate the Certificate used to secure your website.
2.  Right click and go to All Tasks > Manage Private Keys.
    
    ![](../../../../../assets/053a90d0-c3e7-11ee-be8e-02421039f189.png)
    

### Ensure Add User and Full Control

If the user is not listed with Full Control, add that user and ensure that you select Full Control.

1.  Click Add.
2.  Type the name of the User in the dialog.
3.  Click Check Names.
4.  Recognized Names are underlined.
    
    Note: If the Name does not resolve, use the Locations button to change where the dialog searches for the name.
    
    ![](../../../../../assets/054d0760-c3e7-11ee-be8e-02421039f189.png)
    

## Get Certificate Thumbprint

Edit the MinistryPlatform Domain or Site record.

1.  In MMC, double-click the Certificate.
2.  Open the Details tab.
3.  Scroll to the bottom and select Thumbprint.
4.  Select and copy the Thumbprint. There is an additional hidden character at the beginning of the thumbprint. Remove this character. You may need to paste the value into a notepad and recopy it.
    

## Edit Platform Domain or Account Record

Use the thumbprint you copied previously.

1.  In the navigation menu, click System Setup > Domains/Accounts.
2.  Open your organization's Domain/Account record.
3.  Edit the OAuth Signing Certificate Thumbprint field with the new Thumbprint.
    
    Note: Check for question marks at the beginning of the thumbprint due to the hidden characters. Remove these if necessary.
    
4.  Click Save.
5.  Check for question marks at the beginning of the thumbprint due to the hidden characters. Remove if necessary.

If you cannot open the Platform, you can update the database directly:

```
UPDATE dp_Domains SET OAuth_Signing_Certificate_Thumbprint = '{thumbprint}' WHERE Domain_ID = 1
```

## Additional Steps

### Check MinistryPlatform

Launch the Platform and Tools to ensure everything is still fully functional.

### Add a Calendar Reminder About Expiration

This is not a critical step, but we recommend you do it. Add one or more reminders to your calendar for 14, 30, and 60 days before your SSL Certification expires to remind you that it will expire soon. Don't get caught without a valid SSL Certification. Not only is it a PCI violation, but it is not fun to change a certificate under pressure.

If your SSL Certificate is expiring soon or has expired, you'll see a reminder on your [Customer Portal Dashboard](https://help.acst.com/en/ministryplatform/help-topics/support--services/customer-portal/dashboard).
