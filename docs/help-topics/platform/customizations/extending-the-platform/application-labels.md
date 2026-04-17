---
title: "Application Labels"
description: "An overview on application labels in MinistryPlatform, including application label fields and their definitions, and how to edit application labels for English and foreign languages."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/application-labels"
section: "help-topics"
slug: "help-topics/platform/customizations/extending-the-platform/application-labels"
topic_type: "topicref"
topic_id: "reference-5037"
uuid: "d26e9160-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:27.257Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Customizations"
  - "Extending the Platform"
  - "Application Labels"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Customizations"
  - "Build additional pages, sub-pages, views, reports, and more within MinistryPlatform."
  - "An overview on application labels in MinistryPlatform, including application label fields and their definitions, and how to edit application labels for English and foreign languages."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Application Labels

> An overview on application labels in MinistryPlatform, including application label fields and their definitions, and how to edit application labels for English and foreign languages.

The Application Label page identifies Field Labels with various translations across API clients and applications like the Platform, Check-In Suite, Widgets, and so on. We provide all application labels by translation for supported options. Current available languages are English (default), Mandarin (Simple Chinese), Portuguese, and Spanish.

CAUTION: Be careful when working with the Application Labels as translations may be reworded. If you change the default verbiage used, you are responsible for providing the translations.

## Application Label Fields

![](../../../../../assets/d2754820-c3e6-11ee-be8e-02421039f189.png)

API Client

This is the application to apply the respective set of translations to.

Label Name

The code directing the application to a specific field label in the respective application.

Warning: Do not edit this!

English

The English translation for the application label.

Spanish

The Spanish translation for the application label.

Chinese

The Mandarin translation for the application label.

Portuguese

The Portuguese translation for the application label.

Note: If you leave any application label translation blank, the system uses English, if available, when you select that translation. If English is not available, it displays blank.

Related concepts  

-   [System Lookups](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/system-lookups)
-   [Label Customization Checklist](https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/label-customization-checklist)
-   [User Defined Labels](https://help.acst.com/en/ministryplatform/help-topics/widgets/user-widgets/user-defined-labels)

## Edit Application Labels

Tip: We highly recommend using a knowledgeable and trustworthy translator or translation service to ensure you use the correct verbiage in the correct context. For example, if you want to change the "campus" drop-down label to say "site", you wouldn't want to mistake "site" for "website" during the translation process.

1.  In the navigation menu, click System Setup > Application Labels.
2.  Search for the label you want to modify.
    
    Tip: Use the column search to narrow results by the specific application and/or a partial field name (for example, "\*success").
    
3.  Open the label record, and click Edit Record.
4.  Make your changes. Be sure to change the verbiage for each supported language.
    
    ![The application label page for API Client TM.Widgets, with the English translation as "site" and the other corresponding translations for Spanish, Chinese, and Portuguese.](../../../../../assets/c11c02f7-5c68-4af9-8c4c-9b2f9bbcd4bd.png)
    
5.  Click Save.

It takes about 15 minutes for your Application Label changes to take place. If you want to see changes immediately, either refresh your cache or use your browser's Incognito mode. After your changes take place, if someone selects a different language, the translation displays.

## Edit Application Labels for Another Language

We only support the four languages that come loaded in your system. However, you can edit a language you don't use to translate for a different language. For example, if no one in your congregation or parish speaks Portuguese but there are families who speak Vietnamese, you might decide to overwrite the Portuguese translations with Vietnamese wording.

CAUTION: You are responsible for providing translations for languages that we don't currently support.

First, update your language label so that people understand which translation they select. So, in our example, people would see the Vietnamese label instead of Portuguese. Then, you can update the existing translations from the one language to the other.

Tip: We highly recommend using a knowledgeable and trustworthy translator or translation service to ensure you use the correct verbiage in the correct context.

Update your language label:

1.  In the navigation menu, click System Setup > Application Labels.
2.  Find the label for the language you want to overwrite.
    
    mpp-locale-selector.portugueseLabel
    
3.  Click Edit Record.
4.  Change all translations to the language of your choice.
    
    Change all instances of Portugués to Tiếng Việt
    
5.  Click Save.

Add your translations:

6.  In the navigation menu, click System Setup > Application Labels.
7.  Search for the label you want to modify.
8.  Open the label record, and click Edit Record.
9.  Make the changes for the language you added.
10.  Click Save.

It takes about 15 minutes for Application Label changes to be applied. If you want to see changes immediately, either refresh your cache or use your browser's Incognito mode.

Note: We will not overwrite your changes when we release translation updates.

Related concepts  

-   [Language & Locale](https://help.acst.com/en/ministryplatform/help-topics/widgets/user-widgets/language--locale)
