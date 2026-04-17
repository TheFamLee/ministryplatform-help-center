---
title: "Household Updates Routine"
description: "A list of records and fields updated by the Household Updates routine."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/routines/household-updates-routine"
section: "help-topics"
slug: "help-topics/platform/routines/household-updates-routine"
topic_type: "topicref"
topic_id: "reference-4123"
uuid: "ca119b70-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:51.207Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Routines"
  - "Household Updates Routine"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Routines"
  - "A list of records and fields updated by the Household Updates routine."
  - "portal"
  - "MinistryPlatform Routines"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Household Updates Routine

> A list of records and fields updated by the Household Updates routine.

## Household Record

The Household Updates routine populates values in several tables. It runs nightly (or early morning) as one of the daily routines. Then, use these values in any user-defined views (queries).

The routine updates several read-only fields on the Household record.

Note: The Household Updates routine only looks for *batched* donations nightly. Donations must be batched for the routine to autofill the First Donation Date fields on the household record and donor record.

-   First Donation (Date): First Donation is initially disabled through the SERVICES, AddHouseholdDonationDates Configuration Setting. Set the value to Yes to enable the routine to update this date. To hide this value from some individuals, create a security role with a field restriction on this field on the Household record and assign that security role to one or more users who might otherwise have access to the Household record.
-   Last Donation (Date): Last Donation is initially disabled through the SERVICES, AddHouseholdDonationDates Configuration Setting. Set the value to Yes to enable the routine to update this date. To hide this value from some individuals, create a security role with a field restriction on this field on the Household record and assign that security role to one or more users who might otherwise have access to the Household record.
-   Last Activity (Date)
-   Congregation ID (Foreign Key): This is off by default. It is only updated if the field is empty. Contact [Support](https://account.acst.com) to enable this field.
-   Household Source ID (Foreign Key): This is off by default. It is only updated if the field is empty. Contact [Support](https://account.acst.com) to enable this field.

## Donor Record

The routine updates several read-only fields on the Donor record.

Note: The Household Updates routine only looks for *batched* donations nightly. Donations must be batched for the routine to autofill the First Donation Date fields on the household record and donor record.

-   First Donation (Date)
-   Last Donation (Date)

## Participants Record

The routine updates several read-only fields on the Participants record.

-   Background Check Type: The name of the last background check package selected for this individual. Manual is the default if there is no package.
-   Background Check Date (Date): The date the last background check was returned, or if incomplete, when it was started.
-   Background Check Status: The status of the last background check based on the value for the All Clear field and how much time has elapsed since Background Check Returned.
-   First Attendance Ever: The first time attendance was recorded for this individual.
-   Second Attendance Ever: The second time attendance was recorded for this individual.
-   Third Attendance Ever: The third time attendance was recorded for this individual.
-   Last Attendance Ever: The most recent time attendance was recorded for this individual.

## Group Participant Record

The routine updates several read-only fields on the Group Participant record.

-   First Attendance: The first time attendance was recorded for this individual.
-   Second Attendance: The second time attendance was recorded for this individual.
-   Last Attendance: The most recent time attendance was recorded for this individual.

Related concepts  

-   [Routines](https://help.acst.com/en/ministryplatform/help-topics/platform/routines)

Related reference  

-   [Routines FAQ](https://help.acst.com/en/ministryplatform/help-topics/platform/routines/routines-faq)
