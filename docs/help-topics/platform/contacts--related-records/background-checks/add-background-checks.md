---
title: "Add Background Checks"
description: "Depending on your Security Role, you can either manually add Background Checks or use the Background Check Request Tool."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/background-checks/add-background-checks"
section: "help-topics"
slug: "help-topics/platform/contacts--related-records/background-checks/add-background-checks"
topic_type: "topicref"
topic_id: "concept-9029"
uuid: "e41945e0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:23.966Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Contacts & Related Records"
  - "Background Checks"
  - "Add Background Checks"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Contacts & Related Records"
  - "A brief overview on Background Checks in MinistryPlatform."
  - "Depending on your Security Role, you can either manually add Background Checks or use the Background Check Request Tool."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Add Background Checks

> Depending on your Security Role, you can either manually add Background Checks or use the Background Check Request Tool.

## Add Background Checks Manually

Manually enter a background check.

-   You must have the appropriate Security Role to do this.

1.  In the navigation menu, click People Lists > Background Checks.
2.  Click New Background Check.
3.  Enter the background check information.
4.  Click Save.

## Add Multiple Background Checks Manually

Add several Background Checks without using the Background Check Request Tool.

-   You must have the appropriate Security Role to do this.

1.  In the navigation menu, click Lookup Values > Background Check Types.
2.  Click the Background Check Type.
3.  Click the Background Checks tab.
4.  From the Actions menu, select Add Background Checks.
5.  Select your Contacts from the drop-down list, and enter any of the corresponding information.
6.  Click Add.

You've manually added Background Checks to all the Contacts you selected.

## Background Check Fields

The Background Check fields you may see when adding a Background Check.

-   Background Check For: The Contact the Background Check is for.
-   Requesting Ministry: The Ministry that requested the Background Check.
-   Background Check Started: The date you created the Background Check record.
-   Background Check Submitted: The date you submitted the Background Check to be processed.
-   Background Check Returned: The date the Background Check is returned, signifying that the Background Check is fully processed.
-   All Clear: If Yes, the person is cleared to serve.
    
    Note: Typically, the person reviewing the returned Background Check sets this field. If you configured a Background Check integration, in some cases, "adjudication" rules that you configured with your Background Check provider might set it automatically
    
-   Reference Number: A reference number your Background Check vendor generates to identify this request.
-   Background Check URL: The URL of the returned and completed response from your Background Check vendor. Go to this URL to view the Contact's Background Check results. The Ordered By person listed in the report is the User that initiated the request through the Background Check Request Tool.
-   Background Check Type: The type of Background Check required for this person is based on your state and ministry position.
-   Background Check GUID: A system-generated GUID that you can use to direct a Contact to complete the Background Check Request Form online.
-   Background Submission (Protect My Ministry/Secure Search Integration only): This section collects and stores the information the Contact submits when they complete the Background Check Request (except for SSN) if your state requires you to reproduce a version of the electronic form. Fields might include: First Name, Middle Name, Last Name, Maiden Name, Date Of Birth, Gender, Race, Address Line 1, City, State, Postal Code, Digital Signature, DL Number, DL State, and Jurisdiction, and so on.
-   Background Check Expires: The explicit date the Background Check expires. You can set this nightly using a routine based on Background Check Types, but you can also set it manually.

The following fields do not update as part of the Background Check integration and you only set them manually.

-   Notes: Any notes related to this Background Check.
-   Theft: If Yes, this type of infraction was reported on the Background Check.
-   Drugs: If Yes, this type of infraction was reported on the Background Check.
-   Sexual: If Yes, this type of infraction was reported on the Background Check.
-   DUI: If Yes, this type of infraction was reported on the Background Check.
-   Battery: If Yes, this type of infraction was reported on the Background Check.
-   Traffic: If Yes, this type of infraction was reported on the Background Check.
-   Other: If Yes, some other type of infraction was reported on the Background Check.

Related concepts  

-   [Background Checks](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/background-checks)
-   [Background Check Renewals](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/background-checks/background-check-renewals)

Related tasks  

-   [Initial Setup for Background Checks](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/background-checks/initial-setup-for-background-checks)
-   [View Background Checks](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/background-checks/view-background-checks)
-   [Track Live Scan Background Checks](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/background-checks/track-live-scan-background-checks)

Related reference  

-   [Background Check Integrations](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/background-checks/background-check-integrations)
-   [Important State-Specific Requirements](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/background-checks/important-state-specific-requirements)
