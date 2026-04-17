---
title: "Templates"
description: "Need a message to say the same thing every time you or your staff send it? Use a template!"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/templates"
section: "help-topics"
slug: "help-topics/platform/communications/messages/new-message-tool/templates"
topic_type: "topicref"
topic_id: "concept-5695"
uuid: "d7c720f0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:02.544Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Communications"
  - "Messages"
  - "New Message Tool"
  - "Templates"
keywords:
  - "html template"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Templates

> Need a message to say the same thing every time you or your staff send it? Use a template!

Templates offer a quick and reusable way to pre-enter formatting and content in a new message. Just like messages, templates support merge fields and attachments. To use a template, select it from the Insert menu in the New Message Tool. You can use templates on any page in the Platform where you can use the New Message Tool. To limit templates to a specific page, specify a value in the Pertains to Page field on the [Template record](#reference-3052).

Your MinistryPlatform instance comes with several [default templates](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/pre-loaded-templates). You can also create your own using the [Template Editor Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/template-editor-tool)! To make a template available to only a select group of users, set the Template User or Template User Group fields on a Template record. Otherwise, all users can use the template. Review the [message size](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/manage-message-size) of a template to ensure your messages are sent efficiently.

If you send a message using a template, you must be a delegate of the From and Reply To Contacts for the message to honor these values. For more, see [Change the From or Reply To](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/change-the-from-or-reply-to). Any edits made after you insert a template in the New Message Tool only apply to that specific message, not the template itself. Use the [Template Editor Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/template-editor-tool) to make changes that apply to the Template record.

Creating a template for a text message? The template's Subject field becomes the body of the text message. Leave the Content blank so the New Message Tool ignores it. After saving, edit the template using the Template page, and set Communication Type to SMS Text.

Related concepts  

-   [New Message Tool](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool)
-   [Message Recipients](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/message-recipients)
-   [Snippets](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/snippets)
-   [Contact, From User, & Data Fields](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/contact-from-user--data-fields)
-   [External Links in Messages](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/external-links-in-messages)
-   [Images in Messages](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/new-message-tool/images-in-messages)

Related tasks  

-   [Template Editor Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/template-editor-tool)
-   [Form Editor Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/form-editor-tool)

## Template Record Fields

Templates are found under Communications > Templates.

Template Name

A friendly name that clearly identifies this template. Templates that we create and deploy include "[USED BY ...]".

Subject Text

The text that becomes the Subject when you use this template. For text message templates, the Subject Text is the message.

Body HTML

The body of the message if you compose it with HTML.

Body Data

The body of the message if you compose it with JSON. If used, the Template Editor Tool populates this field.

Pertains to Page

Indicates the Page ID that this template sends from. The New Message Tool uses this to filter and group templates.

-   This page should correspond to any Data Merge Fields present in the message.
-   Templates without this value are available on all pages and should only contain Contact Merge Fields.
-   Populating this field restricts templates to that page and groups them together under the Page Name header in the New Message Tool.

Note: If you want to send a template from the Households page, you must select Contacts as the Pertains to Page. Only templates with this value set to Contacts will be available from the Households page.

Template User / Template User Group

The user and/or user group associated with this template. This user or user group can access the template. Users who are not the Template User or in the Template User Group can't access the template.

Active

Indicates whether this template is active and currently available in the New Message Tool. If you don't want users to see a template in the tool, set Active to No to inactivate the template.

Note: Routines do not use this field. Processes and notifications will send with a template, even if you set Active to No.

From Contact

The contact that messages using this template send from. Recipients see this contact's information in the message they receive.

Reply to Contact

The contact who receives any replies to messages sent using this template. Recipients see this contact's information when they reply to a message.

Communication Type

Indicates the template's associated Communication Type. Admins can manage these under System Lookups > Communication Types.

## Create & Edit Templates

We highly recommend using the [Template Editor Tool](https://help.acst.com/en/ministryplatform/help-topics/tools/template-editor-tool), which helps you create stunning templates without working with HTML. And there's a neat AI component you can use to generate content and images!

### Create a Template with HTML

Use HTML to create a template in MinistryPlatform in lieu of using the Template Editor Tool.

-   You must have knowledge of HTML to do this.

Note: Only use HTML to create a template if the template only contains content without formatting.

1.  In the navigation menu, click Communications > Templates.
2.  Click New Template.
3.  Add content to the Body HTML field.
4.  Complete the Template fields. All required fields are marked with an asterisk (\*).
    
    Important: Leave the Body Data field blank. The Template Editor Tool uses this field.
    
5.  Click Save.

Your new template displays in the Template list, and you can now use this template to send a message.

### Create a Template from a Message

Use an existing message to create a template in MinistryPlatform.

1.  In the navigation menu, click Communications > Messages.
2.  Open the message you want to use.
3.  Use the source view to copy the message body and include any formatting.
4.  In the navigation menu, click Communications > Templates.
5.  Click New Template.
6.  Paste your text into the Body HTML field.
7.  Complete the remaining Template fields. Required fields are marked with an asterisk (\*).
8.  Click Save.

Your new template displays in the Template list, and you can now use this template to send a message.

## Send a Message Using a Template

-   If the template has a defined Template User or Template User Group, you must either be that user or be in that user group in order to send a message using the template.

1.  Open the New Message Tool.
2.  From the Insert menu, select Templates, and select the template you want to use.
    
    Note: Templates with a Pertains To Page value defined display first in the list, grouped under the heading [Page Name] Templates. All other templates display under the heading Contact Fields Templates.
    
    Remember: If you want to send a template from the Households page, you must select Contacts as the Pertains to Page. Only templates with this value set to Contacts will be available from the Households page.
    
3.  If needed, edit the message content. Any edits you make in the New Message Tool only apply to this message.
4.  Make any other necessary selections to send your message.
5.  On the Advanced tab, review the From and Reply To fields. If the template indicates a contact for these and you are a delegate of the contact(s), you can select the Contact Name(s). Otherwise, the tool uses your contact information.
6.  When you're ready, click Send then Send.
