---
title: "Fix Data Discrepancies"
source_url: "https://help.acst.com/en/ministryplatform/guides/data-migration-from-pds-to-mp/clean-up-your-pds-data/fix-data-discrepancies"
section: "guides"
slug: "guides/data-migration-from-pds-to-mp/clean-up-your-pds-data/fix-data-discrepancies"
topic_type: "topicref"
topic_id: "data_migration_fix_discrepancies"
uuid: "bcf17638-ec84-4d96-917c-62b5d34236e5"
last_modified: "2026-03-03T22:40:53.225Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Guides"
  - "Data Migration from PDS to MP"
  - "Clean Up Your PDS Data"
  - "Fix Data Discrepancies"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "View a start-to-finish guide for Twilio, complex donations, data migration, or new user login."
  - "This guide can assist current PDS parishes that are starting the process of migrating to MinistryPlatform."
  - "Clean Up Your PDS Data"
  - "Fix Data Discrepancies"
  - "Training Getting_Started"
  - "portal"
  - "MinistryPlatform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Fix Data Discrepancies

-   [Back up your data](/pds/facility-scheduler/facility-scheduler-user-guide/back-up-restore-and-move-data/back-up-your-data-manually).
-   Everyone must exit the PDS programs. Only one user with sufficient rights can be in the program when running this process. Ask all other users to exit and wait until the process is completed before reopening PDS.

Why is this required? Data files can develop discrepancies as a result of improper system shutdown or other computer complications. Completing this step helps minimize data integrity related issues during your migration to MinistryPlatform.

What will this process do? This process can repair some small problems with the data and point out other issues with your data that may need to be addressed.

How long will this take? This process can take anywhere from 5 to 15 minutes to complete.

1.  Make sure no other users are in PDS by clicking the Who is Running icon ![blue outline of two people](../../../../assets/bd05e1f0-21fb-11ec-a495-02426f8c9dac.png) at the top of your program.
    
    Tip: If needed, you can [notify and dismiss other users](/pds/facility-scheduler/facility-scheduler-user-guide/get-started/list-of-users-currently-in-the-program).
    
2.  On the File menu in your PDS program, click Test/Fix/Clean Up Data > Fix Data Discrepancies.
3.  If you need to fix the "index out of date" error, select Reindex Tables.
4.  To remove empty space in the data tables, select Pack Tables.
5.  Click Fix Data.
    
    After the process is finished, a summary report displays.
    
6.  Print the summary, and review the details of any issues found, what was fixed, and what may still need attention. If you're unsure how to resolve any remaining issues, call PDS Support at 1-877-737-4457.
7.  Make a note of the date you completed this process.

All data requirements for migrating should be met at this point.

See [Confirm Your Data Cleanup](https://help.acst.com/en/ministryplatform/guides/data-migration-from-pds-to-mp/clean-up-your-pds-data/confirm-your-data-cleanup) to be sure you're ready for the data migration.

Related concepts  

-   [Clean Up Your PDS Data](https://help.acst.com/en/ministryplatform/guides/data-migration-from-pds-to-mp/clean-up-your-pds-data)
