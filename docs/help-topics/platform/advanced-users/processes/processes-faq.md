---
title: "Processes FAQ"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/processes/processes-faq"
section: "help-topics"
slug: "help-topics/platform/advanced-users/processes/processes-faq"
topic_type: "topicref"
topic_id: "reference-8283"
uuid: "04bf4650-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:57.630Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Advanced Users"
  - "Processes"
  - "Processes FAQ"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "While we designed MinistryPlatform with the casual user in mind, there's still plenty for the advanced user. It's what empowers you to do your church your way! If you have access to the Administration, System Setup, and System Lookup pages, you're an advanced user! The articles in this section tell you what you need to know to keep everything in good shape for all your users."
  - "Processes"
  - "Processes FAQ"
  - "Frequently_Asked_Questions"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Processes FAQ

Q1: My step isn't sending emails to the correct person. What's wrong?

You should confirm that the Contact that receives the email (To Specific Contact on the Step record) has a valid email address on their Contact record. If you dynamically identify the Contact through the Email To Contact field, confirm that all potential Contacts have valid email addresses. If the email address is empty on any Contact who is supposed to be emailed, the email sends to Default Contact instead.

Q2: How can I edit a template for my email step?

If you don't know which template you're using, go to Administration > Processes, and open the Process. On the Steps tab, open the Email step, find the Email Template, and click the jump link next to the template name. You'll go to the Template's Message record, where you can click Edit and make your changes.

If you know which template you're using, go to Communications > Messages, and open the message. Then, click Edit and make your changes.

Q3: When a record is submitted to a process, can I automatically change a value on the record?

Yes. The On Submit field can contain SQL text that executes when a Process receives a record submission. The system uses the text in this field in the "SET" clause of an UPDATE statement.

Q4: Why isn't my process notifying people via email when they have an assigned task to complete?

Make sure your process has the Send an Email step *before* the Assign a Task step. Otherwise, the process will wait for the task to be completed before it sends the emails.
