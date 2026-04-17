---
title: "Confirm Your Backup Destination"
description: "Confirm the backup destination for your SQL Maintenance Plans backup jobs."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/backups/maintenance-plans/confirm-your-backup-destination"
section: "help-topics"
slug: "help-topics/platform/data-quality/backups/maintenance-plans/confirm-your-backup-destination"
topic_type: "topicref"
topic_id: "task-5292"
uuid: "ffa26030-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:50.812Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Data Quality"
  - "Backups"
  - "Maintenance Plans"
  - "Confirm Your Backup Destination"
keywords:
  - "review maintenance schedule"
  - "sql server agent maintenance plans"
  - "database maintenance"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Confirm Your Backup Destination

> Confirm the backup destination for your SQL Maintenance Plans backup jobs.

1.  To find the backup location, launch the SQL Server Management Studio and log in to the SQL instance hosting your MinistryPlatform database.
2.  In the left-hand tree view, go to Management > Maintenance Plans. You should see at least three plans.
3.  Right-click MinistryPlatform Full.
4.  Click Modify.
    
    This launches the Design view. Scheduling is in the top of the Design window, and Maintenance Plan Tasks are in the bottom.
    
5.  Right-click Backup Database (Full) task.
6.  Click Edit.
7.  Look for the Destination section of the job properties. For older versions, the backup destination is on the first properties screen. In newer versions of SQL, the backup Destination is on a separate tab. The backup path is under the section labeled Create a backup file for every database. Unless Create a sub-directory for each database is not selected, you will see a folder in the backup destination for each database being backed up.
8.  Note the path, then click Cancel.
9.  Right-click Maintenance Cleanup Task.
10.  Click Modify.
11.  Look for the section labeled Delete files older than the following.
12.  Note the maximum file age.
     
     Note: Why delete old .bak and .trn files? When the job runs, it creates a backup file for each database that it backs up. Without a cleanup task, it doesn't take long to completely fill up a drive with backup files. If the backup destination drive fills up, your server stops writing backups. If your backups are on the same drive with your SQL databases, your applications will stop working.
     

In most cases, the MinistryPlatform Full and MinistryPlatform Log plans have the same backup destination and retention settings, but you can repeat the above instructions for the MinistryPlatform Log job to verify it uses the same settings.

Related concepts  

-   [Maintenance Plans](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/backups/maintenance-plans)

Related tasks  

-   [Checking Your Backups](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/backups/maintenance-plans/checking-your-backups)
