---
title: "Form Editor Tool"
description: "Learn more about the Form Editor tool in MinistryPlatform, including instructions to edit a form using the tool."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/tools/form-editor-tool"
section: "help-topics"
slug: "help-topics/tools/form-editor-tool"
topic_type: "topicref"
topic_id: "c_mp_tools_form_editor"
uuid: "c466a620-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:01.890Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Tools"
  - "Form Editor Tool"
keywords:
  - "tool"
  - "tools"
  - "form editor"
  - "form"
  - "custom form"
  - "duplicate form"
  - "copy form"
  - "portal"
  - "MinistryPlatform Tools"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Form Editor Tool

> Learn more about the Form Editor tool in MinistryPlatform, including instructions to edit a form using the tool.

With the Form Editor tool, you can create and edit [custom forms](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/custom-forms), including your standalone forms as well as forms for events, opportunities, or mission trips.

Note: This tool is not designed for mobile devices and is not available in mobile environments.

-   The tool is available on the Forms page. You can launch the tool on its own or from an open record.
-   Got a similar form that you want to duplicate? You can copy it! First, open the existing Form record. From the Actions menu, select Copy. Then, you can change it in the Form Editor tool without affecting the original form.
-   You can add, edit, and rearrange form fields, field options, and drop-down lists.
-   The form record's audit log tracks changes you make with the Form Editor tool.
-   For details on form field types, see [Add Fields to a Custom Form](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/custom-forms/create-a-form#task-5700).

![Screenshot of the Form Editor tool showing sections for Form Settings and Form Questions](../../../assets/c472db20-c3e6-11ee-be8e-02421039f189.png)

Note: To use this tool, you must have access through your security role. SPoCs can [grant user access](https://help.acst.com/en/ministryplatform/help-topics/tools/configuring-tools#task-ykxc5o8j) to this tool.

Related concepts  

-   [Tools](https://help.acst.com/en/ministryplatform/help-topics/tools)
-   [Configuring Tools](https://help.acst.com/en/ministryplatform/help-topics/tools/configuring-tools)

## Edit a Form

1.  In the navigation menu, click Custom Forms > Forms.
2.  Open the record, if needed.
3.  Click Tools, the click Form Editor.
4.  If you didn't open a record, search for the form to edit. If the form doesn't exist yet, click New Form.
5.  In the Form Settings section, complete the fields:
    
    -   Form Title: The title of the form.
    -   Form Instructions: A block of text used to explain the purpose of the form and any directions that someone may need to complete the form.
    -   Complete Message: This displays after someone completes and submits a form. This only applies to standalone forms.
    -   Congregation or Parish: The congregation or parish associated with the form record.
    -   Primary Contact: The person who can be contacted about the form.
    -   Response Message: The template record used to send a response to each respondent (through a routine every 15 minutes). This only applies to standalone forms.
    
    1.  Select whether to do the following:
        
        -   Get Contact Info: When selected, the form requires respondents to provide their contact information. This only applies to standalone forms.
        -   Get Address Info: When selected, the form requires respondents to provide an address. This only applies to standalone forms.
        -   Notify: When selected, the primary contact is notified of form responses. This requires you to have the "Form Response Submitted - Forms" process active and properly configured.
        
6.  In the Form Questions section, add or edit your questions.
    1.  Click and drag the [form field type](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/custom-forms/create-a-form#reference-6674) from the Question List on the left into the Drag Questions Here section.
    2.  To edit a question's properties, select the field in the Drag Questions Here section, and edit the question in the Edit Question Properties section on the right.
        
        -   Question label: Name the field.
            
            Note: Fields on the same form must have different names.
            
        -   Hidden: You can hide this question for future respondents. Use this to keep the information collected from previous respondents.
        -   Required: Require respondents to answer this question.
        -   Placement: Make this a question that requires follow up.
        -   Alternate label: If your field label is longer than the question label allows, you can use this label. It comfortably fits 825 characters.
        -   Add options: Some questions allow the respondent to choose from options. For radio buttons and drop-down lists, click Add value to add the necessary options. See [Form Fields](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/custom-forms/create-a-form#reference-6674) for more information.
        -   If another questions should only display when individuals select a certain option, you can add conditional logic. Click the ![blue interlocking chains with a + sign](../../../assets/957a3e89-5960-4177-9954-1f4a1ad503a3.png) button beside the relevant option and select the question that depends on this answer. For example, you may have the question, "Do you want a t-shirt?". If the respondent answers "Yes", then you'll want the follow-up question "What size t-shirt do you wear?" to display. So, beside the "Yes" option, click the button and select the "What size..." question. If the respondent answers "No", the follow-up question does NOT display. See [Conditional Logic](https://help.acst.com/en/ministryplatform/help-topics/widgets/communication-widgets/custom-form-widget/conditional-logic) for more information.
        
    3.  Repeat these steps as needed to add all your questions on the form.
7.  Optional: To change the order of questions, click and drag them in the middle section.
8.  When you're finished, click Save.
    
    A success message displays.
    
9.  Close the tool.

You've created or updated the form with the changes you made.

Related concepts  

-   [Custom Forms](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/custom-forms)

Related tasks  

-   [Form Responses Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/form-responses-tool)
-   [Template Editor Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/template-editor-tool)
