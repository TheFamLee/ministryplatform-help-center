---
title: "Split Household Tool"
description: "Learn about the Split Household tool in MinistryPlatform, including how to separate a household using the tool."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/tools/split-household-tool"
section: "help-topics"
slug: "help-topics/tools/split-household-tool"
topic_type: "topicref"
topic_id: "c_mp_tools_split_household"
uuid: "b902d8d0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-12T14:31:56.235Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Tools"
  - "Split Household Tool"
keywords:
  - "tool"
  - "tools"
  - "split household"
  - "household"
  - "other household"
  - "marriage"
  - "divorce"
  - "separation"
  - "separate"
  - "marry"
  - "portal"
  - "MinistryPlatform Tools"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Split Household Tool

> Learn about the Split Household tool in MinistryPlatform, including how to separate a household using the tool.

With the Split Household tool, you can manage records affected by life changes. For example, an adult child moves out of their parents' home, two congregants get married, or a family experiences divorce.

-   The tool is available on the Contacts or Households or Families pages. You can launch the tool on its own or from an open record.
-   All household members display in the tool, and you can select the primary departing member. This removes the person from the current household and places them into an existing or new household.
-   You can select additional members of the household to move with the primary departing member (for example, children who move with a parent after a separation).
-   Once you move a member, MinistryPlatform creates an other household record with a household type of "Former Household" so you can track that previous connection.
    
    Tip: Don't have forwarding information for a household member who left? Don't worry, an address and phone number are not required to create a new household. You can use the Split Household tool to move the person into a new household, then use the [Inactivate tool](https://help.acst.com/en/ministryplatform/help-topics/tools/inactivate-tool) to deactivate their Contact record.
    
-   When you split a household, you'll select a departing reason. This value is not logged anywhere; it's only used to determine if any additional fields should display and what is done with the associated records.
    -   Marriage: With this option, you can specify the departing member's new spouse from the new household. If selected, the tool updates the marital status for both members and creates a new contact relationship record to indicate the marriage with the current date and time.
    -   Divorce or Separation: With these options, you can specify the spouse from the current household from whom they are divorcing or separating. If selected, the tool updates the marital status updates for both people. The existing contact relationship record end-dates with the current date and time. The tool creates a new contact relationship record to indicate the divorce or separation with the current date and time. There is also an option to create records for children. If selected, the tool creates other household records with a household type of non-custodial parent for each minor child, linking them to the household that is not their primary household following the split.
    -   Other: Continue without creating or updating any associated records. An example of "Other" may be an adult child moving into their own residence.
-   If needed, you can edit the last name and household position of departing members.

*Example of Marriage*

![Split Household tool showing a departing member of a household getting married and moving to an existing household](../../../assets/b90b3d40-c3e6-11ee-be8e-02421039f189.png)

*Example of Creating a New Household*

![Split Household tool showing a new household for a departing member](../../../assets/b90f8300-c3e6-11ee-be8e-02421039f189.png)

*Example of Separation*

![Split Household tool showing an example of a separation](../../../assets/b913c8c0-c3e6-11ee-be8e-02421039f189.png)

Note: To use this tool, you must have access through your security role. SPoCs can [grant user access](https://help.acst.com/en/ministryplatform/help-topics/tools/configuring-tools#task-ykxc5o8j) to this tool.

Related concepts  

-   [Tools](https://help.acst.com/en/ministryplatform/help-topics/tools)
-   [Configuring Tools](https://help.acst.com/en/ministryplatform/help-topics/tools/configuring-tools)

## Split a Household

1.  Go to Contacts or Households or Families, and open the relevant record, if needed.
2.  Click Tools, then click Split Household.
3.  If you didn't open a record, search for the household you want to update.
4.  In the Departing Member field, select the primary departing member to move to another household from the drop-down list.
5.  In the Other Household field, enter the last name of the household to move to.
    -   If the household exists, select it from the drop-down list.
    -   If the household does not exist, click New. Enter the information for the new household, and click Save.
6.  In the Departure Reason field, select the appropriate reason for the household split.
    
    Note: The Departure Reason value is not logged anywhere; it's only used to determine whether additional fields display and whether associated records are updated.
    
    -   If you selected Marriage, select the new spouse. This will update the marital status for both individuals, and create a new contact relationship for the departing member and the spouse.
    -   If you selected Divorce or Separation, select the current spouse. This updates the marital status for both individuals, end-dates the existing contact relationship for the marriage, and creates a new contact relationship for the divorce or separation.
    -   If you selected Divorce or Separation, select whether to create non-custodial parent records for children. If you select the checkbox, this creates other household records with a household type of non-custodial parent for each minor child. In other words, this links them to the household that is not their primary household following the split.
    
7.  For any other members splitting from the household:
    1.  Double-click their name in the Household Members table to move them to the Departing Members table.
    2.  In the Departing Members table, you can click to edit the last name or household position, if needed.
8.  When you're ready, click Split Household.
    
    At this time, the tool updates or creates any relevant records.
    

After splitting a household, you may want to review the salutations for any adults in the family. For example, you may need to update the contact record for "Miss Smith" to say "Mrs." after a marriage.

Related concepts  

-   [Households or Families](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/households-or-families)

Related tasks  

-   [Combine Households Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/combine-households-tool)
-   [Create Household Care Log Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/create-household-care-log-tool)
-   [Add/Edit Family Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/addedit-family-tool)
