---
title: "Activity Log"
description: "Everything you need to know about the Activity Log in MinistryPlatform, including what it is, where you can find it, and how it runs."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/activity-log"
section: "help-topics"
slug: "help-topics/platform/data-quality/activity-log"
topic_type: "topichead"
topic_id: "concept-5616"
uuid: "c6786f20-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:17:03.911Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Data Quality"
  - "Activity Log"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Data Quality"
  - "Everything you need to know about the Activity Log in MinistryPlatform, including what it is, where you can find it, and how it runs."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Activity Log

> Everything you need to know about the Activity Log in MinistryPlatform, including what it is, where you can find it, and how it runs.

-   The Activity Log uses the Audit Log to provide a snapshot of an individual's involvement-related data. (See [this FAQ article](#reference-2936) for more details and tips.) It summarizes an individual's:
    -   Group Participant records
    -   Event Participant records
        
        Note: Event Registrations use the _Setup_Date field for the Activity Date rather than the Event Start Date, unless the Participation Status is Attended or Confirmed.
        
    -   Milestones
    -   Responses
    -   Feedback Entries
    -   Form Responses
    -   Needs, requesters, and providers
    -   Care Cases
    -   Donations, including Soft Credit and Pledges
        
        Note: Donation records may show a date that's different from its Created date in the Audit Log. The Activity Date in the Activity Log reflects the Donation Date.
        
-   To see the log, go to Administration > Activity Log.
    -   This page helps you analyze and report on activity stored in different pages.
    -   A subset of the Activity Log is also available as a tab on the Contact, Participant, Household, Ministries, and Congregation records.
-   The Activity Log uses new data from an [automated nightly SQL Server Agent routine](https://help.acst.com/en/ministryplatform/help-topics/platform/routines/activity-log-routine). Your IT SPoC must ensure the routine runs on the correct schedule without error.
    
    Tip: If you have rogue Activity Log records —inaccurate records or records you should delete— you can use a [Free Assist](https://help.acst.com/en/ministryplatform/help-topics/support--services/services/platform-work/free-view-assists) to request Professional Services rebuild it for you from scratch.
    

## Fields Updated by the Activity Log

This article details the fields within the Activity Log that automatically update to reflect Household activities and donations, including how to enable specific date fields.

In addition to populating the Activity Log page, there are a few fields on the Household record that populate automatically based on the Activity Log information.

Last Activity

This read-only date field displays the date of the last known activity recorded for any Contact in the Household.

Last Donation and First Donation

These read-only date fields display the dates of the most recent donation and the very first donation by any Contact in the Household.

Note: Initially, this field disabled. To enable it, a SPoC can go to Administration > Configuration Settings and set the SERVICES, AddHouseholdDonationDates [configuration setting](https://help.acst.com/en/ministryplatform/help-topics/reports/reports-configuration-settings) to Yes.

## Views Based on the Activity Log

This article provides an overview of various Activity Log views, including how and where to use them within multi-site church management.

There are several views based on Activity Log information. These views do not return any data if the Activity Log hasn't updated in over ten days.

Households page - Review Last Congregation view

Multi-site churches can use this view to identify Households that attend a different congregation, campus, or site. You can then use the [Assign](https://help.acst.com/en/ministryplatform/help-topics/get-started/page-actions) action to mass update the Congregation field on the appropriate Households.

Participants page - Review Last Activity Date view

Determine the date of last activity for each Participant and for their Household. This helps to find records that you can inactivate. See the [Inactivate Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/inactivate-tool).

Participants page - Review Recent Activity view

Review the amount of activity in the last 90 days for a Participant and their Household. Use this view to determine who doesn't attend regularly.

Participants page - Review Continued Activity

Rreview records with an Inactive Contact Status but recent Household activity. Use this view to determine which Participants have returned to your church.

## Activity Log Customizations

You can create custom fields and views based on information in the Activity Log. In particular, the Activity Log is an important part of a segmentation and movement process that helps you categorize church attendees based on engagement. The Activity Log stored procedure updates regularly with MinistryPlatform deployments. To modify the Activity Log Stored Procedure, add your modifications through a secondary procedure. You can also update the Activity Log when Group Names and other Record Names update. Currently, the Activity Log does not update the Record Name.

A SPoC can contact [Support](https://account.acst.com) and/or Professional Services for any such customizations.

## Activity Log FAQ

This FAQ addresses common questions about the Activity Log, including how it works, data management, and customization options to better track church member activity.

Q1: Why does the Activity Log seem to show activity on days when there isn't much going on at our church?

By default, the Activity Log assumes that being involved in a Group is valid activity. As such, the Activity Log records the date it last ran if the person was in that Group at the time the Activity Log ran. For example, for Activity type Current Ministry Team: Servant, the Activity Log notes the date they are currently on a ministry team and updates every day with that day's date. See Q4 for more information on Group activity in the Activity Log.

Q2: Can I delete records from the Activity Log?

You can delete records from the Activity Log without affecting the primary database data. The Activity Log is a snapshot of other information in the system - deleting the snapshot doesn't delete the actual records. However, if you regenerate or recreate the Activity Log for any reason (which happens once or twice weekly on most systems), the data you deleted may reappear if the records you used to create a snapshot still exist.

Q3: I see an Activity Log entry, but I can't find the record it relates to. What's going on?

Activity Log data is based on the data at the time the Activity Log updates. If you're missing those records, it's likely someone deleted them. A SPoC can contact [Support](https://account.acst.com) to regenerate the Activity Log. Additionally, a SPoC can contact Professional Services to [research or restore deleted data](https://help.acst.com/en/ministryplatform/help-topics/support--services/services/data-work#concept-9834).

Q4: If being in a Group is not a good indicator of whether a person is active, how do we change the way the Activity Log routine interprets this information?

You can adjust whether a Group counts as activity. To do so, a SPoC can go to Lookup Values > Group Types and set the Activity Log Start Date to Yes. Do this for all Group Types you want the Activity Log to record only the start date of the Group as activity (and not the date the Activity Log updates for those people still in those Groups).

Q5: What determines the Activity Date for an Activity Log entry from a Group Participant?

The Activity Date is always the start date for Groups that only log the start date. The Activity Date is the end date or today's date for Group where ongoing participation counts towards current activity. See Q4 for how to set the Activity Date.

Q6: Can we use the Activity Log to identify "at risk/slipping/lapsing" people?

You can use the [existing Activity Log views](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/activity-log), or create your own views. You could also use [reports](https://help.acst.com/en/ministryplatform/help-topics/reports/alphabetical-list-of-reports) such as Group Participant Attendance, Selected Contact Attendance, Selected Event Group Attendance, Selected Group Attendance, Selected Group Attendance by Event Type, Selected Group Attendance by Individual, Selected Group Attendee Search, Selected Group Last Attended, Selected Contact Group Involvement, and Selected Group Involvement.

Q7: Why does the Activity Log entry show a date for a Donation before the Created date in my Audit Log? How can the activity come *before* the Donation record was even created?

Activity Log records reflect the date when the *donation* itself was made, not when the Donation record was created. It's the same as the Donation Date on the Donation record. The Audit Log, on the other hand, captures the date the *record* was created.

Related concepts  

-   [Audit Log](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/audit-log)
-   [Export Log](https://help.acst.com/en/ministryplatform/help-topics/platform/data-quality/export-log)
