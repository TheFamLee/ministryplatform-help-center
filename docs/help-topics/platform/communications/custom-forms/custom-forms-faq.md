---
title: "Custom Forms FAQ"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/communications/custom-forms/custom-forms-faq"
section: "help-topics"
slug: "help-topics/platform/communications/custom-forms/custom-forms-faq"
topic_type: "topicref"
topic_id: "reference-690"
uuid: "ebcae0a0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-27T21:27:55.936Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Communications"
  - "Custom Forms"
  - "Custom Forms FAQ"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "There are lots of ways to communicate within and outside of MinistryPlatform. Check out this section to learn more about different types of communication and how to handle certain situations."
  - "Learn about communicating with custom forms in MinistryPlatform."
  - "Custom Forms FAQ"
  - "Frequently_Asked_Questions"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Custom Forms FAQ

Q1: Is there a way to allow respondents to select more than one option for a single question?

Yes. Every checkbox field you add is its own standalone checkbox. To make them display as an option altogether for the respondent, follow the steps below:

1.  Create an Instruction field with the question in the Field Label or Alternate Label field.
2.  Create a Checkbox field where the Field Label is one of the choices respondents can select.
3.  Continue to create Checkbox fields for each one of the options you want to make available to the respondent.

Q2: I have a radio button field, and one of the options is no longer available. Can I remove it?

Yes, you can remove the option (not the entire field), and any form responses with that option selected still remain.

Q3: Can I add the Answers page as a Sub-Page to my form?

You can't use sub-pages to skip a level in the hierarchy. The hierarchy is Forms, then Responses, then Answers, so the only page/sub-page combinations you can use are Forms/Responses, Responses/Answers, or Answers/Answers.

Q4: The Form Field with an Instruction field type on my custom form does not show the field label when I view it online. Is this by design?

Yes, this is by design. The system uses the instruction's field label for reports, but it will not display online. A Form Field record with an Instruction field type displays the Alternate Label or Field Values online.

Q5: Can I remove a question for an active form?

If you use the [Custom Form Widget](https://help.acst.com/en/ministryplatform/help-topics/widgets/communication-widgets/custom-form-widget), you can remove a question from an active form. Set the question's Hidden field to Yes.

Alternatively, you can create a "graveyard" form and assign the field you want to deactivate to that form. Then, if you need to report on past answers, reassign the form field back to the correct form.

Q6: I am trying to run a Selected Form Responses report and nothing displays. The report works without issue for some forms. What can I do to troubleshoot?

Confirm that your Form's Form Field records don't have a Field Label with special characters or HTML. To use HTML or special characters, use the Form Field's Alternate Label field.

Q7: Can I attach an image to my standalone Custom Form?

If you use [Widgets](https://help.acst.com/en/ministryplatform/help-topics/widgets/communication-widgets/custom-form-widget/configuring-custom-form), yes! Standalone forms display the attached image.

Q8: I have a form I want to use for another event, but I want to remove some of the fields. How should I do this?

The best practice is to copy the original form, ensuring to check the box to copy the fields associated with the form. Then, delete any fields you don't need in the new form. This way, you do not lose any of the data from the original form.

Q9: Can I attach files to my Custom Form?

If you use [Widgets](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/custom-forms/create-a-form#task-5700), yes! Custom Forms do support attachments.

Q10: Is MinistryPlatform HIPAA Compliant for Form Usage?

While it is each church's responsibility to interpret and set their own Health Insurance Portability and Accountability Act of 1996 (HIPAA) compliance policies, the Form Responses Page and specifically the Form Answers Page - where you'd store any sensitive information - are regular database tables that store on your server. Thus, compliance relates to the security level of your Server, as well as the different Security Methods you assign to the records and pages themselves using Security Roles and Record Level Security in MinistryPlatform.

Q11: Some text fields on custom forms are being populated with CSS. What's going on?

You're not crazy! Third party software, including browser extensions, may populate rich text forms in MinistryPlatform by mistake. If you notice random code snippets added to fields unexpectedly, try disabling extensions or changing browsers as one of your troubleshooting steps.

Q12: When people open the form, they see the message "Sorry, we cannot find that form." How do I fix this?

This message indicates that there is an issue with the form parameters in the Custom Form widget. See [Configuring Custom Form](https://help.acst.com/en/ministryplatform/help-topics/widgets/communication-widgets/custom-form-widget/configuring-custom-form) to ensure you're using the appropriate method (either standalone forms or website forms) for the form(s) you want to display. Then, make sure you added the correct form GUID for the method you used.

Related concepts  

-   [Custom Forms](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/custom-forms)

Related tasks  

-   [Create a Form](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/custom-forms/create-a-form)
-   [Manage Form Responses](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/custom-forms/manage-form-responses)
