---
title: "Backups"
description: "This section reviews all key components of MinistryPlatform, provides guidance on which data is critical for disaster recovery, and offers suggested backup strategies for organizations evaluating or modifying data protection methods."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/backups"
section: "help-topics"
slug: "help-topics/platform/data-quality/backups"
topic_type: "topichead"
topic_id: "concept-7303"
uuid: "ff7cafc0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:50.469Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Data Quality"
  - "Backups"
keywords:
  - "advanced"
  - "admin"
  - "maintenance plan"
  - "SSRS"
  - " encryption key"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Backups

> This section reviews all key components of MinistryPlatform, provides guidance on which data is critical for disaster recovery, and offers suggested backup strategies for organizations evaluating or modifying data protection methods.

When you first install MinistryPlatform, we create several scheduled [SQL Maintenance Plans](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/backups/maintenance-plans) to provide basic protection against database corruption. While these backups jobs are important, they only help in specific circumstances and do not provide protection from hardware failure. To provide complete disaster protection, you must take additional precautions.

Note: All file locations are based on current MinistryPlatform deployment standards. Your server setup may be slightly different depending when you installed MinistryPlatform.

## Critical Data

SQL Data

There are two SQL databases that contain critical data for MinistryPlatform: The MinistryPlatform database and the ReportServer database. Both databases are backed up on a regular basis through SQL Maintenance Plan. The Maintenance Plan stores a backup of the database on the local server. You should back up these files (particularly the .bak files) to alternate media every night.

File Storage

On your web server, there is a folder in the root of your data partition named _MinistryPlatformFileStorage (or something similar). This folder contains all of the images in MinistryPlatform, including photos, scans, and icons. You should back up this folder to alternate media every night.

SSRS Encryption Key

SQL Server Reporting Services (SSRS) uses encryption to protect sensitive data with an encryption key. The encryption key the SSRS uses is separate from the database, and you must [back it up](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/backups/ssrs-encryption-key#task-1451) separately. If you move the ReportServer database, you must restore the encryption key before SSRS will work. You only need to back up the encryption key once unless you manually change the encryption key or make major changes to the system.

SSL Certificate

MinistryPlatform relies on SSL encryption to secure traffic between client and web servers. A stored SSL certificate provides the key used to encrypt and decrypt the traffic. Publicly-trusted Certificate Authorities issue SSL certificates for a set period of time, and you must renew them before they expire. Certificates usually have one-, two-, or three-year terms. Most Certificate Authorities reissue a certificate at little or no cost if you lose a certificate due to hardware failure, but it can take anywhere from a few hours to a few days to reissue a certificate. To avoid that hassle, [back up your SSL certificate](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/backups/back-up-an-ssl-certificate) every time you renew. You only need to back up an SSL certificate once.

Tip: Save SSRS encryption key and SSL Certificate backups in your Database Backups folder so they automatically back up to alternate media as part of your scheduled nightly job.

Custom Apps

If you have custom development or installed apps written by other churches, make sure you have those application files as part of your backup plan. We can't help you put custom applications back together, and third-party developers may not be able to help you reinstall applications in case of a disaster. Most third-party and custom applications store in wwwroot alongside the default MinistryPlatform applications.

## Important Files to speed up your restore

MinistryPlatform Web Application Files

The wwwroot folder on your web server's data partition contains the web application files that make up the MinistryPlatform ecosystem.

The _MinistryPlatformTools folder on your web server's data partition provides scheduled services outside of the MinistryPlatform web application, like email delivery. You should back up these files at least every time you install an update.

## Self-hosted vs. Cloud-hosted

We configure some backups for all customers when we initially install MinistryPlatform. To learn more, see [Maintenance Plans](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/backups/maintenance-plans).

Self-hosted customers receive the following:

-   A full database backup runs nightly.
-   Transaction log backups run every 15 minutes.

Cloud customers enjoy additional data protection services:

-   Shared Cloud server backups run nightly and store on a separate infrastructure.
-   Shared Cloud servers replicate every five minutes to separate physical hardware.
-   We create nightly databases and application file backups and replicate them to an off-site data center. These also back up to tape.

Related concepts  

-   [Maintenance Plans](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/backups/maintenance-plans)
-   [SSRS Encryption Key](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/backups/ssrs-encryption-key)

Related tasks  

-   [Back Up an SSL Certificate](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/backups/back-up-an-ssl-certificate)

## Pages in this section

- [Maintenance Plans](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/backups/maintenance-plans) — Information on the three types of Maintenance Plans: MinistryPlatform Full, MinistryPlatform Log, and MinistryPlatform Weekly.
- [SSRS Encryption Key](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/backups/ssrs-encryption-key) — Information on the SSRR encryption key, including how to back up an encryption key.
- [Back Up an SSL Certificate](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/backups/back-up-an-ssl-certificate)
