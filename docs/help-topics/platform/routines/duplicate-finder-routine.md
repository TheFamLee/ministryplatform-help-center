---
title: "Duplicate Finder Routine"
description: "Search your database for duplicate records."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/routines/duplicate-finder-routine"
section: "help-topics"
slug: "help-topics/platform/routines/duplicate-finder-routine"
topic_type: "topicref"
topic_id: "concept-7558"
uuid: "c9fb2d40-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:17:09.801Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Routines"
  - "Duplicate Finder Routine"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Routines"
  - "Search your database for duplicate records."
  - "portal"
  - "MinistryPlatform Routines"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Duplicate Finder Routine

> Search your database for duplicate records.

When this routine determines that two records are likely to be duplicates, the routine creates a Contact Relationship record between those two records. The relationship is Duplicate Of and is visible under each Contact's Relationships sub-page. These relationships are also visible in the Contact Relationships page in People Lists. More importantly, individuals with rights to [combine contacts](https://help.acst.com/en/ministryplatform/help-topics/tools/combine-contacts-tool) see these duplicates listed when performing the [normal Combine Contacts routine](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/contacts/managing-contacts#concept-3272).

## Required Matching Conditions

The nightly duplicate finder routine looks at the following. These five conditions must be true:

1.  The first four characters or last four characters of Last Name must match.
2.  The First Name or Nickname must match.
3.  Genders cannot be different.
4.  Date of Birth cannot be different.
5.  Household ID cannot be the same.
    -   This routine does not look for duplicates within the same Household as it is common for family members to have the same last name, email, and/or first name.

## Additional Matching Condition

In addition to the required matching conditions, one of the following must match:

-   The Email Address
-   The Mobile Phone
-   The Home Phone
-   The Home Phone of the first record matches Mobile Phone of the second record.
-   The Home Phone of the second record matches Mobile Phone of the first record.
-   The same Address Line 1 AND City
-   The same Donor ID AND Routing number AND Account number

Here are some reasons the Duplicate Finder wouldn't note records as duplicates:

-   Conflicting Gender values (that is, an empty value in one and not the other won't disqualify them).
-   Conflicting Date of Birth values, including Time
    
    Note: An empty value in one and not the other won't disqualify them.
    
-   The records are already related somehow.
-   The records are already in the same Household.

The routine also checks for Spanish and Latin characters, so the routine can find them when one record has it and another duplicate record does not (for example, "Canas" will match for "Cañas").

For details on handling Contacts that aren't actually duplicates, but might be perceived as one, see the [Combine Contacts Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/combine-contacts-tool).

Related concepts  

-   [Combine Duplicates](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/contacts/managing-contacts#concept-3272)

## View All Records Identified as Duplicates

1.  In the navigation menu, click People Lists > Contact Relationships.
2.  Select the Duplicates or Possible Duplicates view.

All duplicates or possible duplicates display in the view.

Related concepts  

-   [Routines](https://help.acst.com/en/ministryplatform/help-topics/platform/routines)

Related reference  

-   [Routines FAQ](https://help.acst.com/en/ministryplatform/help-topics/platform/routines/routines-faq)
