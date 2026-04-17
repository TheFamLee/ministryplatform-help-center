---
title: "Export Data for Bulk Mailing"
description: "The second step in preparing your data for bulk mailing."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/communications/bulk-mail/export-data-for-bulk-mailing"
section: "help-topics"
slug: "help-topics/platform/communications/bulk-mail/export-data-for-bulk-mailing"
topic_type: "topicref"
topic_id: "concept-1129"
uuid: "ec40fb00-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:52.586Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Communications"
  - "Bulk Mail"
  - "Export Data for Bulk Mailing"
keywords:
  - "bulk mail letters"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Export Data for Bulk Mailing

> The second step in preparing your data for bulk mailing.

## View or Selection Export

See [Data Export](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/security-roles/explicitly-secured-actions) for details about exporting data from MinistryPlatform.

## Standard Reports

MinistryPlatform has many built-in reports you can use as the basis for an export. See [Alphabetical List of Reports](https://help.acst.com/en/ministryplatform/help-topics/reports/alphabetical-list-of-reports). We recommend you search through this list for the terms "export" or "mail" to find what you need.

## Custom Reports

Professional Services can always help you get a specific export in an existing report designed for the data set their mailing house or software required.

## Letters

Letters are a report-based feature to generate mail-merged documents. They follow a strict layout with a predefined header, body, and footer. The letter body cannot contain [data fields](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/contact-from-user--data-fields).

Letter Headers

All letters automatically include the date, address, salutation, and whatever data fields are part of that report.

Letter Body

The body of the letter made up of the Letter Opening, Letter Body, and Letter From fields. You can only use a small subset of HTML in the output, so it's best to stick with paragraphs and basic formatting. The system ignores all but the most basic styles.

Here is a list of HTML elements that you can use:

-   Hyperlinks: <a>
-   Headers: <h1> to <h6>
-   Basic Block elements: <div> <p>
-   Text format: <font> <b> <i> <u> <s> <span>
-   Lists: <ol> <ul> <li>

Font Size

To change the font size, you must use the source view and alter the HTML. The following snippets are examples of HTML that affect the font size. You can experiment to get the result you want!

```
<h1>Headings have a predetermined size</h1>
<p style="font-size:24pt">This paragraph uses a style</p>
<p><font size="18">This paragraph uses the font tag</font></p>
```

Images

The system doesn't support all images and may omit some images. It may be best to pre-print images on letterhead. If you must use images in body fields, you may want to use the Selected Mail Merge Report. You must use bitmaps to generate PDFs.

Alternate Mail Merge Options

To overcome limitations of the Letters Report, you could use the [Export](https://help.acst.com/en/ministryplatform/help-topics/get-started/page-actions) action and the Selected Mail Merge Report to use Microsoft Excel or Microsoft Word for mail merges.

## Create a Letter

Steps to create letters for bulk mailing in MinistryPlatform.

1.  In the navigation menu, click Communications > Letters.
2.  Click New Letter.
3.  For Letter Title, enter the name of your letter.
4.  For Page, select the page in MinistryPlatform where you want this letter to be available.
5.  For Letter Opening, enter the text you want as the first part after the salutation or before the pledge data, if you want to use this letter on the Pledge page.
    
    Note: If you leave this field blank, it will display Please add text to... on the Selected Letter report. So make sure to enter information here!
    
6.  For Letter Body, enter the text you want as the last part before the closing or after the pledge data.
7.  For Letter From, enter the closing that prints at the bottom of your letter.
8.  If you're ready to use the letter, set Active to Yes.
9.  To send the letter to a specific congregation, select this congregation from the drop-down list.
10.  Click Save.

## Review a Letter

Steps to create and view letters for bulk mailing in MinistryPlatform.

1.  In the navigation menu, click Communications > Letters.
2.  Go to page in MinistryPlatform where you want to use the letter, and select the records to generate a letter.
3.  From the Reports menu, select Selected <Records> Letter.
4.  In the Report window, select your letter from the Letter drop-down list. The letters available in the drop-down list depend on the Page value set on the Letter record.
5.  Set the report parameters as needed.
    
    Depending on the page you selected, the parameters of the report may be different.
    
    -   Donors:
        -   Closing: Enter your text.
        -   Show Spouse Name: Select or clear.
    -   Donations:
        -   Closing: Enter your text.
    -   Pledges:
        -   Show Pledge Detail: Set to Yes or No. For more on this, see [Communicating with Pledge Donors](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/pledge-campaigns/communicating-with-pledge-donors).
    -   Milestones Assigned:
        -   Closing: Enter your text.
        -   Congregation Pastor Title: Enter your text.
        -   Exclude If Email on File: Select or clear.
    -   Responses:
        -   Closing: Enter your text.
        -   Congregation Pastor Title: Enter your text.
        -   Exclude If Email on File: Select or clear.
    
6.  Click View Report to review the letters.

You can export or print the letters if needed.

Related concepts  

-   [Bulk Mail](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/bulk-mail)
-   [Envelope Files](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors/envelope-files)

Related tasks  

-   [Prepare Your Data for Bulk Mailing](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/bulk-mail/prepare-your-data-for-bulk-mailing)
