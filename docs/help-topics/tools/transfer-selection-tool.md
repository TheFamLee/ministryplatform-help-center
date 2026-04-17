---
title: "Transfer Selection Tool"
description: "Learn more about the Transfer Selection tool, including how to transfer a selection from one page to another page."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/tools/transfer-selection-tool"
section: "help-topics"
slug: "help-topics/tools/transfer-selection-tool"
topic_type: "topicref"
topic_id: "c_mp_tools_transfer_selection"
uuid: "ba1a3c40-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:00.214Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Tools"
  - "Transfer Selection Tool"
keywords:
  - "tool"
  - "tools"
  - "transfer selection"
  - "transfer"
  - "selection"
  - "portal"
  - "MinistryPlatform Tools"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Transfer Selection Tool

> Learn more about the Transfer Selection tool, including how to transfer a selection from one page to another page.

With the Transfer Selection tool, you can move and/or modify a selection.

-   The tool is available on many pages in MinistryPlatform but not tabs. If it isn't available on the page or tab you're on, you can click the Transfer Selection icon ![two stacked arrows, one pointing right and one pointing left](../../../assets/ba2056c0-c3e6-11ee-be8e-02421039f189.png) to transfer your selection to a page where the tool is available.
-   If configured, the tool can transfer to and from [filtered pages](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/pages/filtered-pages).
-   You can:
    -   Copy your selection to another page: This is useful to "de-dupe" a selection, since main pages only allow one record per person; leverage actions, reports, and tools that are only available on main pages; and get a list of parents from a selection of children.
    -   Transfer your selection to another user: This is useful to quickly share a group of selected records with a coworker.
    -   Add to an existing selection: This is useful to build a complex selection from multiple other selections without including duplicates; and create a combined list of children and their parents.
    -   Remove from an existing selection: This is useful to exclude certain records from your selection; find a group of people who has not done something, like small group leaders who haven't registered for required training; and exclude people who have already registered for an event from a registration reminder email.
-   You can also include inactive contacts, select heads of household, include non-custodial parents, and create records that may be missing from your target page.
-   Your original selection (that is, all the records you selected) remains unchanged on the page you started from. The tool copies the selection (and, if needed, adds or removes the records) so you can use the selection on another page.
-   When you transfer a selection from the Households or Families page, all household members will be selected on the target page.

![Example of copying a selection to another page](../../../assets/bbd95160-c3e6-11ee-be8e-02421039f189.png)

Note: To use this tool, you must have access through your security role. SPoCs can [grant user access](https://help.acst.com/en/ministryplatform/help-topics/tools/configuring-tools#task-ykxc5o8j) to this tool.

Related concepts  

-   [Tools](https://help.acst.com/en/ministryplatform/help-topics/tools)
-   [Configuring Tools](https://help.acst.com/en/ministryplatform/help-topics/tools/configuring-tools)

## Transfer a Selection from One Page to Another

1.  Make a selection on a page.
2.  Click Tools, then click Transfer Selection.
3.  At the top, select one of the following options:
    -   Copy Selection: This copies the records of the current selection to one of the main pages (Contacts, Households or Families, Participants or Members, Donors, or Users) or to a different user.
    -   Append to Selection: This adds the records of the current selection to a previously saved selection on one of the main pages.
    -   Remove from Selection: This removes the records of the current selection from a previously saved selection on one of the main pages.
4.  If copying a selection:
    
    1.  In the Target Page field, select the page you want to transfer the selection to.
    2.  If you're transferring to a page other than the Contacts page, use the Create Missing Records toggle to select whether to create the appropriate records if they don't already exist for those people in your current selection.
    3.  In the Selection Name field, enter a name for this selection.
    4.  Use the Include Inactive Contacts toggle to select whether to include contacts with an inactive status.
        
        This may be useful if you need to email those in the selection but want to keep their records inactive.
        
    5.  Use the Select Heads Instead toggle to select whether to add heads of households to this selection.
        
        If your selection is all children and you copy the selection to another page with this option toggled on, the target selection does not contain the children and instead contains the children's parents.
        
    6.  If you toggled the Select Heads Instead option on, use the Include Non-Custodial Parents toggle to select whether to include any heads of households set as the Other Household with a non-custodial parent household type in your current selection.
    7.  In the Target User field, select a user from the drop-down list.
    
    ![The Copy Selection tab on the Transfer Selection tool](../../../assets/9c86752a-f1d0-49b7-a57a-9d4ad585f16f.png)
    
5.  If appending to a selection:
    
    1.  In the Target Page field, select the page you want to transfer the selection to.
    2.  If you're transferring to a page other than the Contacts page, use the Create Missing Records toggle to select whether to create the appropriate records if they don't already exist for those people in your current selection.
    3.  In the Target Selection field, select the selection you want to transfer from the drop-down list.
    4.  Use the Include Active Contacts toggle to select whether to include contacts with an inactive status.
        
        This may be useful if you need to email those in the selection but want to keep their records inactive.
        
    5.  Use the Select Heads Instead toggle to select whether to add heads of households to this selection.
        
        If your selection is all children and you append the selection with this option toggled on, the target selection does not contain the children and instead contains the children's parents.
        
    6.  If you toggled the Select Heads Instead option on, use the Include Non-Custodial Parents toggle to select whether to include any heads of households set as the Other Household with a non-custodial parent household type in your current selection.
    
    ![The Append to Selection tab on the Transfer Selection tool](../../../assets/d928d97c-736e-4857-804e-273369003eb1.png)
    
6.  If removing from a selection:
    
    1.  In the Target Page field, select the page you want to transfer the selection to.
    2.  In the Target Selection field, select the selection you want to transfer from the drop-down list.
    3.  Use the Include Active Contacts toggle to select whether you want to include contacts with an inactive status.
        
        This may be useful if you need to email those in the selection but want to keep their records inactive.
        
    4.  Use the Remove Heads Instead toggle to select whether to remove the heads of households from this selection.
    5.  If you toggled the Select Heads Instead option on, use the Include Non-Custodial Parents toggle to select whether to include any heads of households set as the Other Household with a non-custodial parent household type in your current selection.
    
    ![The Remove from Selection tab on the Transfer Selection tool](../../../assets/7adfe9e1-e86c-44ee-8114-49681abfaba1.png)
    
7.  Click Transfer.

Your original selection remains unchanged on the page you started from. The selection is copied to the target page and, if applicable, appended to or removed from the existing selection.

Related concepts  

-   [Selections](https://help.acst.com/en/ministryplatform/help-topics/get-started/selections)

Related tasks  

-   [Trim Selection Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/trim-selection-tool)
