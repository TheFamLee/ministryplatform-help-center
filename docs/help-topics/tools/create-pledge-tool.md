---
title: "Create Pledge Tool"
description: "Learn more about the Create Pledge tool in MinistryPlatform, including instructions to create a pledge using the tool."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/tools/create-pledge-tool"
section: "help-topics"
slug: "help-topics/tools/create-pledge-tool"
topic_type: "topicref"
topic_id: "c_mp_tools_create_pledge_tool"
uuid: "b91bdf10-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:44.674Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Tools"
  - "Create Pledge Tool"
keywords:
  - "tool"
  - "tools"
  - "create pledge"
  - "pledge"
  - "contribution"
  - "payment"
  - "batch"
  - "statement"
  - "portal"
  - "MinistryPlatform Tools"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Create Pledge Tool

> Learn more about the Create Pledge tool in MinistryPlatform, including instructions to create a pledge using the tool.

With the Create Pledge tool, you can enter pledges received on physical pledge cards.

-   The tool is available on the Contacts, Donors, or Pledges pages.
-   You can launch the tool on its own, from a selection of records, or from an open record.
-   If the contact has a donor record, you'll create a new pledge using the information you enter. If the contact does not have a donor record, you'll create a new one along with the pledge using the following fields:
    -   Contact: The contact record selected in the tool.
    -   Stmt Frequency: The value from COMMON, DefaultStatementFrequency.
    -   Stmt Type: The value from COMMON, DefaultStatementType.
    -   Cancel Envelopes: Set to No.
    -   Setup Date: The date the Tool was last run.
    -   First Contact Made: Leave this field blank.
-   After you create a pledge, you'll see a success message. You can then find the new pledge on the Pledges page.

![Screenshot of the Create Pledge tool displaying the options for the new pledge](../../../assets/b9204be0-c3e6-11ee-be8e-02421039f189.png)

Note: To use this tool, you must have access through your security role. SPoCs can [grant user access](https://help.acst.com/en/ministryplatform/help-topics/tools/configuring-tools#task-ykxc5o8j) to this tool.

Related concepts  

-   [Tools](https://help.acst.com/en/ministryplatform/help-topics/tools)
-   [Configuring Tools](https://help.acst.com/en/ministryplatform/help-topics/tools/configuring-tools)

## Create a Pledge

1.  Go to the appropriate page: Contacts, Contributions > Donors, or Contributions > Pledges.
2.  Open the record or select records, if needed.
3.  Click Tools, then click Create Pledge.
4.  If you didn't open or select records, search for the contact or donor record.
5.  In the Pledge Campaign field, select the pledge campaign. The drop-down list contains campaign names for current and future campaigns.
6.  In the Pledge Statuses field, select the pledge status.
    
    Note: The values in the drop-down list come from System Lookups > Pledge Statuses. We do not recommend modifying pledge statuses.
    
7.  In the Total Pledge field, enter the total amount pledged.
8.  In the Installments Planned field, enter the number of installments the pledge will be paid in.
9.  In the Installments Per Year field, enter the number of installments per year.
10.  In the First Installment Date field, select the date of the first payment.
11.  In the Pledge Source field, select the where the pledge came from.
12.  In the Notes field, add any notes related to this pledge.
13.  Click Submit.
     
     A success message displays. After it disappears, you can select a different contact add a pledge with the same information, or click Reset to create a new pledge.
     
14.  Close the tool.

You created the pledge with the given information. You can locate it on the Pledges page. If the selected contact did not have a donor record, MinistryPlatform creates one with the pledge.

Related concepts  

-   [Pledge Management](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/pledge-campaigns/pledge-management)

Related tasks  

-   [Donations & Pledges Import Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/donations--pledges-import-tool)
