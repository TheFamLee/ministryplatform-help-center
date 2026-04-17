---
title: "Back Up an SSL Certificate"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/backups/back-up-an-ssl-certificate"
section: "help-topics"
slug: "help-topics/platform/data-quality/backups/back-up-an-ssl-certificate"
topic_type: "topicref"
topic_id: "task-6371"
uuid: "00094690-dc09-4d7a-b765-2c00ab6a8c61"
last_modified: "2026-03-03T22:41:50.750Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Data Quality"
  - "Backups"
  - "Back Up an SSL Certificate"
keywords:
  - "SSL Certificate Backup"
  - "IIS Manager"
  - "Server Certificates"
  - "Export SSL Certificate"
  - "SSL Certificate Storage"
  - "SSL Certificate Password"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Back Up an SSL Certificate

1.  Launch the Internet Information Service (IIS) Manager on your web server.
2.  In the left-hand pane, left-click the name of your server.
3.  In the right-hand pane, double-click Server Certificates.
4.  Find the current SSL certificate MinistryPlatform is using, and right-click it.
    
    Tip: If there is more than certificate, look for the one with the latest expiration date.
    
5.  Click Export.
6.  Select a backup location.
    
    Tip: Save a backup of the SSL Certificate in your Database Backups folder so it backs up to alternate media as part of your scheduled nightly job. You can also save it directly to backup media, such as a CD-R of USB drive, and store it in a safe place.
    
7.  Enter a password you can use to restore the certificate in the future. Re-enter the password to confirm it.
8.  Click OK.

Related concepts  

-   [Backups](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/backups)
-   [Maintenance Plans](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/backups/maintenance-plans)
-   [SSRS Encryption Key](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/backups/ssrs-encryption-key)
