---
title: "Cloud File Storage"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/cloud-file-storage"
section: "help-topics"
slug: "help-topics/platform/advanced-users/cloud-file-storage"
topic_type: "topicref"
topic_id: "concept-1866"
uuid: "dc885280-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:56.369Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Advanced Users"
  - "Cloud File Storage"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "While we designed MinistryPlatform with the casual user in mind, there's still plenty for the advanced user. It's what empowers you to do your church your way! If you have access to the Administration, System Setup, and System Lookup pages, you're an advanced user! The articles in this section tell you what you need to know to keep everything in good shape for all your users."
  - "Cloud File Storage"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Cloud File Storage

You can store files in the cloud rather than locally. Want to take advantage of this feature? You'll need an Azure account. Here's what to do!

## Azure

-   In [Azure](https://azure.microsoft.com/en-us/products/app-service/api/), configure a Storage Account with an Account kind of Storage V2. Check out Microsoft's [storage account overview](https://learn.microsoft.com/en-us/azure/storage/common/storage-account-overview) for more information.
-   Your Storage Account must have Allow Blob anonymous access set to Enabled.
    
    ![Example showing Storage Account Configuration with the option Allow Blob anonymous access set as Enabled](../../../../assets/7418accd-c282-4a43-b6f4-4713647e2c65.png)
    
-   Within your Storage Account, configure a Container with your name and a Public access level of Container.
    
    ![Example showing the New container screen with the Public access level selected as Container](../../../../assets/dc8ebb20-c3e6-11ee-be8e-02421039f189.png)
    
-   Configure your Shared Access Signature (SAS) with the following values.
    
    -   Signing method: Account Key
    -   Signing key: Key 1
    -   Permissions: Select all the options
    -   Start: Your configuration date and time
    -   Expiry: Choose a date in the distant future (for example, five years from the configuration date)
    -   Allowed protocols: HTTPS only
    
    ![Example showing the Shared access signature screen with the information filled out and the Generate SAS token and URL button highlighted](../../../../assets/dc9cc4e0-c3e6-11ee-be8e-02421039f189.png)
    
-   Click Generate SAS token and URL, then click the icon to copy the generated value for Blob service SAS URL.

## Domain

In MinistryPlatform, add a new [Domain/Account record](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/domainsaccounts) with the following values:

-   For File Provider, select Microsoft Azure BLOB Storage.
-   For File Provider Settings, paste the Blob service SAS URL that you copied from Azure.

## Migration

After configuring your Domain, you can use a utility to migrate current local files.

Note: The utility requires access to a server, so we recommend this storage option for self-hosted customers. In addition to server access, migration requires some configuration. Follow the steps below to complete your own migration, or engage Professional Services to do the migration for you. Note that migration is a one-off effort, and coaches are not available for consult.

Ready to go it alone? Find this utility and related files under the_Tools folder:

![Example showing the _Tools folder in Windows with the following highlighted: nextgen.ministryplatform.net.lastfile, Platform.Tools.MoveFiles, Platform.Tools.MoveFiles.exe, and Platform.Tools.MoveFiles.pdb](../../../../assets/dfaf5c10-c3e6-11ee-be8e-02421039f189.png)

Before executing the utility, four key values are set in the Platform.Tools.MoveFiles.ex CONFIG file.

-   DomainHostName: Source value from Domain "External Server Name".
-   FileStorage: Set during deployment. If needed, reference Web.CONFIG.
-   Encryption: Set during deployment. If needed, reference Web.CONFIG.
-   BlobContainerUri: Source value from Domain "File Provider Settings". This is the Azure Container's Blob service SAS URL you previously copied.

Note: Inside the CONFIG file, all ampersands (&) in the BlobContainerUri must change from & to &amp; for the utility to run successfully. If you skip this step, the utility does not run and you'll get an error message.

To save changes to a CONFIG file, you may need to launch an application (such as Notepad) as an Administrator. To do this, right-click the application during launch.

![Example showing the Windows Search feature with the Notepad icon right-clicked and option for Run as administrator highlighted](../../../../assets/dfbcc990-c3e6-11ee-be8e-02421039f189.png)

To run the utility, right-click the Application and choose Run as Administrator.

![Example showing the _Tools folder in Windows with the file Platform.Tools.MoveFiles right-clicked and option for Run as administrator highlighted](../../../../assets/dfca5e20-c3e6-11ee-be8e-02421039f189.png)

Important: If you do not take this step, any stops during migration are not saved. Duplicate files won't appear, but the migration starts over from the beginning.

After the migration is complete, clear the application cache from the About dialog box. This helps with any previews that cached to the old location.

### Pro Tips

-   You can stop migration at any point using Ctrl+Z or Command+Z. The last processed file saves and the utility resumes from this point the next time it is launched.
-   Any files added during migration (or at any point after you configure the Domain for Azure) immediately display in Azure.
-   Depending on your church's unique storage needs, migration may take several days. You may want to inform your staff that they can't preview files until a file migrates over.
