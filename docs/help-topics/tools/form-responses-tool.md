---
title: "Form Responses Tool"
description: "Learn more about the Form Responses tool in MinistryPlatform, including how to export form responses using the tool."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/tools/form-responses-tool"
section: "help-topics"
slug: "help-topics/tools/form-responses-tool"
topic_type: "topicref"
topic_id: "c_mp_tools_form_responses"
uuid: "0e1912d0-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:49.642Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Tools"
  - "Form Responses Tool"
keywords:
  - "tool"
  - "tools"
  - "form responses"
  - "form"
  - "response"
  - "CSV"
  - "form field"
  - "product option"
  - "answer"
  - "portal"
  - "MinistryPlatform Tools"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Form Responses Tool

> Learn more about the Form Responses tool in MinistryPlatform, including how to export form responses using the tool.

With the Form Responses tool, you can export all responses received through a form or an event registration to an Excel-compatible CSV file for review and analysis.

-   The tool is available on the Events, Forms, Opportunities, or Pledges pages. You must launch it from an open record.
-   When exporting from an event record, the form responses come from two places: the Answers tab on the form response and invoice details from product option prices.
-   Addresses always come from the form response tied to the answer. That means addresses don't export if there is no answer record.
-   Before using the tool, ensure the following for the related form, product, and product option prices records:
    -   Form responses must have form answers for the form response contact information fields to display.
    -   The Form Title field of the form record does not include HTML.
    -   Form fields are assigned to the form.
    -   Product options related to the product and assigned to the event have unique option titles.
    -   You did not include "Nickname" as a field label of one of the form fields assigned to the related form.
    -   You did not include commas in the product option price titles.

![Screenshot of the Form Responses tool showing options for exporting all records or selected records within a date range](../../../assets/0e1f5460-c3e7-11ee-be8e-02421039f189.png)

![Screenshot of the Form Responses tool with the CSV export file ready to download](../../../assets/0e45c820-c3e7-11ee-be8e-02421039f189.png)

Note: To use this tool, you must have access through your security role. SPoCs can [grant user access](https://help.acst.com/en/ministryplatform/help-topics/tools/configuring-tools#task-ykxc5o8j) to this tool.

Related concepts  

-   [Tools](https://help.acst.com/en/ministryplatform/help-topics/tools)
-   [Configuring Tools](https://help.acst.com/en/ministryplatform/help-topics/tools/configuring-tools)

## Export Form Responses

1.  Go to Events, Custom Forms > Forms, Opportunities, or Contributions > Pledges, and open the relevant record.
2.  Click Tools, then click Form Responses Tool.
3.  Select whether to export all responses or only those within a certain date range.
    
    -   All Records: This option exports all form response records related to the event, form, opportunity, or pledge.
    -   Selected Records: This option exports form response records related to the event, form, opportunity, or pledge with a response date within the date range you select.
    
4.  Click Complete.
    
    A success message displays.
    
5.  Click Download CSV File to save the file in your Downloads folder.
6.  Close the tool.

You can import the file into your program of choice to review and analyze the responses.

Related concepts  

-   [Custom Forms](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/custom-forms)
-   [Responses](https://help.acst.com/en/ministryplatform/help-topics/platform/opportunities/responses)

Related tasks  

-   [Form Editor Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/form-editor-tool)
-   [Response Follow-Up Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/response-follow-up-tool)
