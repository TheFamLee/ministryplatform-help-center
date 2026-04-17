---
title: "SSRS Encryption Key"
description: "Information on the SSRR encryption key, including how to back up an encryption key."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/backups/ssrs-encryption-key"
section: "help-topics"
slug: "help-topics/platform/data-quality/backups/ssrs-encryption-key"
topic_type: "topicref"
topic_id: "concept-4684"
uuid: "ffad35a0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:50.840Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Data Quality"
  - "Backups"
  - "SSRS Encryption Key"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Data Quality"
  - "This section reviews all key components of MinistryPlatform, provides guidance on which data is critical for disaster recovery, and offers suggested backup strategies for organizations evaluating or modifying data protection methods."
  - "Information on the SSRR encryption key, including how to back up an encryption key."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# SSRS Encryption Key

> Information on the SSRR encryption key, including how to back up an encryption key.

SQL Server Reporting Services (SSRS) uses encryption to protect sensitive data with an encryption key, including connection strings and stored passwords. The encryption key SSRS uses is separate from the database, and you must back it up separately.

If you move the ReportServer database, you must restore the encryption key before SSRS can work. You only need to back up the encryption key once unless you manually change the encryption key or make major changes to the system.

## Back Up an Encryption Key

1.  Launch the Reporting Services Configuration Manager.
2.  Click Encryption Keys.
3.  Click Backup.
    
    ![](../../../../../assets/ffb7bcf0-c3e6-11ee-be8e-02421039f189.png)
    
4.  Go to the appropriate file location.
    
    Tip: Save a backup of the SSRS encryption key in your Database Backups folder so it backs up to alternate media as part of your scheduled nightly job. You can also save it directly to backup media, such as a CD-R or USB drive, and store it in a safe place.
    
5.  Give the backup file a meaningful name so you know where to find it.
6.  Enter a password to use to restore the key in the future. Re-enter the password to confirm it.
7.  Click OK.

Related concepts  

-   [Backups](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/backups)
-   [Maintenance Plans](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/backups/maintenance-plans)

Related tasks  

-   [Back Up an SSL Certificate](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/backups/back-up-an-ssl-certificate)
