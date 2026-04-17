---
title: "Set an Attribute Icon"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/admin-console/label-sets-name-tags/label-design/set-an-attribute-icon"
section: "help-topics"
slug: "help-topics/check-in-suite/admin-console/label-sets-name-tags/label-design/set-an-attribute-icon"
topic_type: "topicref"
topic_id: "task-7217"
uuid: "0bfdace0-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:39.640Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Check-In Suite"
  - "Admin Console"
  - "Label Sets (Name Tags)"
  - "Label Design"
  - "Set an Attribute Icon"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "The Check-In Suite uses the newest technology to add valuable functionality to Events. This standalone application includes three sections: Check-In Kiosk, Classroom Manager, and Admin Console."
  - "Admin Console"
  - "Learn about the Label Types area of Check-In Suite Admin Console."
  - "Create, edit, and manage name tags for your Check-In Kiosk with the Admin Console of Check-In Suite. Each Label Set contains at least one label and can contain multiple labels. See the various ways to customize label formats."
  - "Set an Attribute Icon"
  - "portal"
  - "MinistryPlatform Check-In_Suite"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Set an Attribute Icon

For an Attribute and its icon to print on a [label](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/admin-console/label-sets-name-tags/label-design), you must:

-   [Assign the Attribute to the Participant](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/contacts/contact-attributes).
-   Set the Attribute Type used for identifying personal characteristics in the CIM, PersonalAttributeTypeID [configuration setting](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/check-in-system-wide-setup/check-in-suite-settings).

You can print an icon on your labels to visually represent an Attribute. The Platform accepts icons from the Ico-Moon Free and Font Awesome icon libraries.

Note: If you use Font Awesome, note that you can only use icons in Solid or Regular Style from Version 5.

1.  In your web browser, go to one of the following icon libraries. You may need to create a free account for access.
    1.  In the [Ico-Moon Free](https://icomoon.io/app/#/select) library, find the icon you want, then press Alt on your keyboard and click the icon. Copy the name.
        
        ![Example showing the Ico-Moon library with the icon name displaying as "utensils"](../../../../../../assets/57f83b6e-1f2b-4110-943d-c529e14e44a9.png)
        
    2.  In the [Font Awesome](https://fontawesome.com/v5/search?m=free) library, find the icon you want, and click to open it. Click the name at the top to copy it.
        
        ![Example showing the Font Awesome library with the icon name displaying as "utensils"](../../../../../../assets/31f6af06-e6ec-4221-9e69-abd9c7f78cd6.png)
        
2.  Go to MinistryPlatform. In the navigation menu, click Lookup Values > Attributes.
3.  Open the appropriate Attribute record, and click Edit Record.
4.  In the Icon field, enter the icon name that you copied from the library.
    
    ![Example showing the Attribute record for "Food Allergy" in MinistryPlatform with the icon name of "utensils" entered in the Icon field](../../../../../../assets/96d8dad8-99c2-4cff-bff3-7c93421216bc.png)
    
5.  Click Save.

When you print labels during check-in, the Attribute's icon displays as long as the label set is configured to include the Attribute icon.

![Example showing a label printed at check-in with the utensils icon and "Food Allergy" text](../../../../../../assets/6e48f655-24bc-4c64-8a10-7c86af0672e4.png)

Related concepts  

-   [Label Sets (Name Tags)](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/admin-console/label-sets-name-tags)
-   [Label Design](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/admin-console/label-sets-name-tags/label-design)

Related tasks  

-   [Configure the Security Summary Label](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/admin-console/label-sets-name-tags/label-design/configure-the-security-summary-label)

Related reference  

-   [Tokens for Label Design](https://help.acst.com/en/ministryplatform/help-topics/check-in-suite/admin-console/label-sets-name-tags/label-design/tokens-for-label-design)
