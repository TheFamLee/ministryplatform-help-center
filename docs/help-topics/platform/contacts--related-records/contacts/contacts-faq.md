---
title: "Contacts FAQ"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/contacts/contacts-faq"
section: "help-topics"
slug: "help-topics/platform/contacts--related-records/contacts/contacts-faq"
topic_type: "topicref"
topic_id: "reference-8613"
uuid: "e3312fd0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:22.881Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Contacts & Related Records"
  - "Contacts"
  - "Contacts FAQ"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Contacts & Related Records"
  - "Contacts"
  - "Contacts FAQ"
  - "Frequently_Asked_Questions"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Contacts FAQ

What is the best way to update a Contact's last name?

To update a Contact's last name, we recommend you use the Add/Edit Family Tool and update the Contact's Last Name as well as the Household Name, when appropriate. It is important to note that changing the Household Name in the Add/Edit Family Tool does not change the Last Name fields of any Contacts in the Household. You must update these fields individually.

What is the best way to handle children who attend church with their grandparents?

If both the parents and the grandparents attend your church, you could have the child in their parent's Household, but have the grandparent's Household in the child's Other Households Sub-Page of their Contact record. If the parents have never attended the church and do not have a Household in your system, then you could have the child in the grandparent's Household.

I keep seeing a specific person's name all over the system - on event registrations, donations, form responses, and so on. Is this one person really involved in all those records?

There is a very good chance that someone accidentally edited your Default Contact record to be someone's actual record. You need to return the record to Default Contact ASAP, as the system relies on this record for many functions. To make the changes manually, follow and "reverse engineer" the details you see in the Audit Log. You must manually restore the settings in the Contact, Household, Participant, Donor and User records, as well as those records' Sub-Page data. To ensure this problem doesn't occur in the future, make sure your Users know to never edit Default Contact, and train them to Assign Participants and Assign Donors when they see Default Contact.

We added someone with an Inactive Contact Status to a Group as an active or current Participant. Why didn't their Contact Status change from Inactive to Active?

The Contact Status does not automatically update unless you created a custom routine that assesses and updates their field (same with Participant Status) or subscribed to cloud services and enabled Contact Status Management. To change this field, open the Contact record, click Edit, change the Contact Status, and click Save. To inactivate, we strongly recommend you use the [Inactivate Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/inactivate-tool).

We have many active adults without email addresses on file. Do you have any suggestions for connecting with them?

You can reach out to them through a call list. For example, create a view of active records without emails, and run the Selected Call List report. Then, have a volunteer or staff call and add any gathered information into the Platform, and send them an email thanking them for providing their email.

Or you could reach out to them through a postcard or letter. For example, create a view of active records without emails, run the Selected Labels report, and email a postcard or letter to them asking for them to provide their email. Then, have a volunteer or staff call and add any gathered information into the Platform, and send an email thanking them for providing their email.

I created a "fake" record to test with. What is the best way to remove it?

Start on the Contacts page. Select the fake record and your Contact record. Change your selection to Current/Unsaved Selection to ensure that you only selected your record and the fake record. Then launch the [Combine Contacts Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/combine-contacts-tool). Ensure that you select to keep your record and merge the fake record. Click Merge.

Many of our staff members have their personal emails in MinistryPlatform, is there a place for us to put their work email in their account?

It is best practice for all staff to use their work email address on their Contact record. This ensures that any messages they send out through MinistryPlatform send from their work email addresses.

How do I print mailing labels?

Make a selection on the Contacts page. Click Reports and click the Selected Labels report. That creates one label per person selected. If there are multiple members of a Household selected and you want to print only one label per Household, use the Selected Labels - 1 Per Family report.

Related concepts  

-   [Contacts](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/contacts)
