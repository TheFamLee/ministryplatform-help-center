---
title: "Specific CMS Tips"
description: "Learn more about widgets as they relate specifically to the CMS that you use."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/widgets/specific-cms-tips"
section: "help-topics"
slug: "help-topics/widgets/specific-cms-tips"
topic_type: "topicref"
topic_id: "concept-2176"
uuid: "d1e4c7f0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:01.350Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Widgets"
  - "Specific CMS Tips"
keywords:
  - "refresh website"
  - "ecatholic"
  - "ekklesia"
  - "faithconnector"
  - "faith connector"
  - "joomla"
  - "squarespace"
  - "subsplash"
  - "weebly"
  - "wix"
  - "wordpress"
  - "failed to load event data"
  - "widget parameter"
  - "pass record id"
  - "portal"
  - "MinistryPlatform Widgets"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Specific CMS Tips

> Learn more about widgets as they relate specifically to the CMS that you use.

Widgets are designed to live on your website. The steps for [getting started with widgets](https://help.acst.com/en/ministryplatform/help-topics/widgets/quick-start-for-widgets) are very similar for each CMS. However, there are some nuances and information unique to each CMS.

You can add widgets to a website with very little coding knowledge, but widgets do live on websites! You must work with your web staff or vendor to successfully integrate widgets into your existing website.

## ![star icon indicating a featured item](../../../assets/250d1571-b4fe-4a2e-9f16-c34d97121193.png) Refresh Websites

Don't have a CMS yet? With [Refresh Websites](https://www.acstechnologies.com/refresh-websites/), you can easily build a personalized, professional, mobile-friendly website using templates with drag-and-drop formatting. Refresh Websites includes unlimited users, unlimited pages, custom forms, a graphics library and editor, and website analytics. [Check out what they offer!](https://www.acstechnologies.com/refresh-websites/) For additional information, see [our integration help topic](https://help.acst.com/en/ministryplatform/help-topics/integrations/refresh-websites).

## Any CMS - Customize Your Widget Parameters

You may want to customize certain widget parameters to pass the URL. Some of our widgets use ?id= followed by a record ID, but you can pass the record ID differently if needed.

To do this, customize the following [configuration settings](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings). These replace the parameters in the URL when a record ID is passed in the widget.

-   COMMON, CustomFormWidgetIdParameterName – for [Custom Form Widget](https://help.acst.com/en/ministryplatform/help-topics/widgets/communication-widgets/custom-form-widget).
-   COMMON, EventDetailWidgetIdParameterName – for [Event Details & Registration](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/event-details--registration).
-   COMMON, GroupDetailWidgetIdParameterName – for [Group Details](https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/group-details).
-   COMMON, InvoiceDetailWidgetIdParameterName – for [Invoice Details & Payment](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/invoice-details--payment).
-   COMMON, OpportunityDetailWidgetIdParameterName – for [Opportunity Details](https://help.acst.com/en/ministryplatform/help-topics/widgets/opportunity-widgets/opportunity-details).

Tip: We recommend entering a parameter name value that is short and sweet. It should be something other than "id" and does not need to include the question mark or equal sign.

## The Church Co

To get widgets up and running using The Church Co, reach out to MinistryPlatform [Support](https://account.acst.com) and refer to this help topic. They will contact the developer and help you get widgets working with your site.

## eCatholic

When adding widgets that have drop-down menus (such as the [Login](https://help.acst.com/en/ministryplatform/help-topics/widgets/user-widgets/login) widget), make sure to appropriately size the Text/HTML content space so you don't cut off the drop-down menu.

After adding widgets to your eCatholic site, we recommend you open a new browser window in Incognito mode to view and test your widgets. Otherwise, you must fully log out of all eCatholic windows to view your newly added widgets properly.

## Ekklesia 360

To get widgets up and running using Ekklesia 360 CMS, [contact Ekklesia Support](https://help.ekklesia360.com/support/) and request they enable MinistryPlatform widgets on your site.

## FaithConnector

Widgets work well with FaithConnector, but you may need to customize certain widget parameters to pass the URL. Some of our widgets use ?id= followed by a record ID, but this isn't always compatible with FaithConnector.

To help pass the record ID correctly, customize the following [configuration settings](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings). This will replace the parameter in the URL when a record ID is passed in the widget.

-   COMMON, CustomFormWidgetIdParameterName – for [Custom Form Widget](https://help.acst.com/en/ministryplatform/help-topics/widgets/communication-widgets/custom-form-widget).
-   COMMON, EventDetailWidgetIdParameterName – for [Event Details & Registration](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/event-details--registration).
-   COMMON, GroupDetailWidgetIdParameterName – for [Group Details](https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/group-details).
-   COMMON, InvoiceDetailWidgetIdParameterName – for [Invoice Details & Payment](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/invoice-details--payment).
-   COMMON, OpportunityDetailWidgetIdParameterName – for [Opportunity Details](https://help.acst.com/en/ministryplatform/help-topics/widgets/opportunity-widgets/opportunity-details).

Tip: We recommend entering a parameter name value that is short and sweet. It should be something other than "id" and does not need to include the question mark or equal sign.

## Joomla

Widgets work well with Joomla, but you may need to customize certain widget parameters to pass the URL. Some of our widgets use ?id= followed by a record ID, but this isn't always compatible with Joomla.

To help pass the record ID correctly, customize the following [configuration settings](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings). This will replace the parameter in the URL when a record ID is passed in the widget.

-   COMMON, CustomFormWidgetIdParameterName – for [Custom Form Widget](https://help.acst.com/en/ministryplatform/help-topics/widgets/communication-widgets/custom-form-widget).
-   COMMON, EventDetailWidgetIdParameterName – for [Event Details & Registration](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/event-details--registration).
-   COMMON, GroupDetailWidgetIdParameterName – for [Group Details](https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/group-details).
-   COMMON, InvoiceDetailWidgetIdParameterName – for [Invoice Details & Payment](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/invoice-details--payment).
-   COMMON, OpportunityDetailWidgetIdParameterName – for [Opportunity Details](https://help.acst.com/en/ministryplatform/help-topics/widgets/opportunity-widgets/opportunity-details).

Tip: We recommend entering a parameter name value that is short and sweet. It should be something other than "id" and does not need to include the question mark or equal sign.

## Solutio

Widgets work well with Solutio, but you may need to customize certain widget parameters to pass the URL. Some of our widgets use ?id= followed by a record ID, but this isn't always compatible with Solutio.

To help pass the record ID correctly, customize the following [configuration settings](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings). This will replace the parameter in the URL when a record ID is passed in the widget.

-   COMMON, CustomFormWidgetIdParameterName – for [Custom Form Widget](https://help.acst.com/en/ministryplatform/help-topics/widgets/communication-widgets/custom-form-widget).
-   COMMON, EventDetailWidgetIdParameterName – for [Event Details & Registration](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/event-details--registration).
-   COMMON, GroupDetailWidgetIdParameterName – for [Group Details](https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/group-details).
-   COMMON, InvoiceDetailWidgetIdParameterName – for [Invoice Details & Payment](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/invoice-details--payment).
-   COMMON, OpportunityDetailWidgetIdParameterName – for [Opportunity Details](https://help.acst.com/en/ministryplatform/help-topics/widgets/opportunity-widgets/opportunity-details).

Tip: We recommend entering a parameter name value that is short and sweet. It should be something other than "id" and does not need to include the question mark or equal sign.

## Squarespace

Follow these instructions to get widgets up and running use Squarespace as your CMS.

-   Confirm that you're using the version that allows injection.

1.  Go to Site Settings > Injection > Add Header Code.
2.  From a page, click the + to add an element.
3.  Select Code.
4.  Add the widget code.
5.  Click Hide Code.
6.  Click Save.

## Subsplash

Unfortunately, Subsplash does not support widgets. However, some churches have had success using widgets with Subsplash when they don't apply any CSS. You can follow the instructions in the [Quick Start guide](https://help.acst.com/en/ministryplatform/help-topics/widgets/quick-start-for-widgets) and see if it works for your church!

## Weebly

To use widgets with Weebly CMS, make sure you add <div></div> tags around the widget code when you add the widget to your Weebly website.

## Wix

Your Wix website must:

-   Have a premium plan with no advertising.
-   Have a custom domain.
-   Be configured in the [permitted URL list](https://help.acst.com/en/ministryplatform/help-topics/widgets/quick-start-for-widgets#task-9131) for your MinistryPlatform instance.

Attention: As of August 2025, there is an issue with getting widgets to work with Wix. We are actively working on this and will let you know via release notes when it is available.

Preparation

1.  Go to the [Widgets](https://help.acst.com/en/ministryplatform/help-topics/widgets) section of the Help Center, and locate the configuration topic for the widget you want to add.
    
    [Configuring Event Finder](https://help.acst.com/en/ministryplatform/help-topics/widgets/event-widgets/event-finder/configuring-event-finder).
    
2.  Note the script src where the MPWidgets.js file is located.
    
    ![Image of an example showing the code <script id="MPWidgets" src="https://example-church.com/widgets/dist/MPWidgets.js"></script> with an underline under https://example-church.com/widgets/dist/MPWidgets.js](../../../assets/c16ec082-5610-4ca8-b193-17c69cede4c9.png)
    
3.  Note the widget name.
    
    ![Image of an example showing the code <mpp-event-finder targetURL="https://example-church.com/event-details"></mpp-event-finder> with an underline under mpp-event-finder](../../../assets/07ac6a1b-6c48-4cae-98e9-d1680eba7d2c.png)
    
4.  Note the attribute name and value, listed before and after the equal sign, that may be available.
    
    ![Image of an example showing the code <mpp-event-finder targetURL="https://example-church.com/event-details"></mpp-event-finder> with an underline under targetURL and https://example-church.com/event-details](../../../assets/e4bf550a-e02b-4a5a-88d3-9d2e54fd3360.png)
    

Wix Site Configuration

5.  From your Wix dashboard, go to Settings > Custom Code.
6.  In the Head section, click Add Code.
7.  For Paste code snippet here, paste the script code from step 2 of the Preparation section above.
8.  For Name, enter MPWidgets.
9.  In the Add Code to Pages section, select All pages, and select Load code on each new page from the drop-down list.
10.  Click the Code Type tab, and select Essential.
11.  Click Apply.
     
     | ![Image of an example showing the Edit Custom Code screen with options on the Code Settings tab](../../../assets/46f911ab-1ced-4d8e-8f7b-8ba55874deb6.png) | ![Image of an example showing the Edit Custom Code screen with options on the Code Type tab](../../../assets/f8faae9a-068c-4ced-b9f4-0a6b64d768cd.png) |
     | --- | --- |
     

Wix Pages Configuration

12.  Create a Wix page for each widget.
13.  Add a new custom element to each page. From the Embed Code section, select Custom Element.
     
     ![Image of an example showing the Wix page configuration where you can add elements with the Embed Code section enabled and the Custom element item selected](../../../assets/379748a2-64ea-4ec1-be43-9e5f0f2d3b1a.png)
     
14.  With the custom element selected, click Choose Source.
15.  Select Server URL, and enter the address of your MPWidgets.js file.
     
     ![Image of an example showing the Wix page configuration where you can edit element attributes with the Server URL option selected and the Server URL entered as the location of the MPWidgets.js file](../../../assets/a1cf0d47-cfe2-4f7f-815d-dcf77a48b6b4.png)
     
16.  Scroll to the bottom of the window. For Tag name, enter the name of the widget from step 3 of the Preparation section above.
17.  With the custom element selected, click Set Attributes.
     
     1.  Click Set Attributes.
     2.  For Attribute Name, enter the first paramenter name.
         
         "targetURL"
         
     3.  For Value, enter the parameter name.
         
         "/event-details"
         
     4.  Click Set.
     
     ![Image of an example showing the Wix page configuration where you can set the attributes of the custom element with the Attribute name entered as TargetURL and the Value entered as /event-details](../../../assets/aba3a547-30a8-4838-81ad-18388f4bfe5a.png)
     
18.  If the widget you're adding has multiple parameters, click New Attribute and repeat these steps to set the attributes.
19.  Repeat these steps for each widget you want to add to your website.

Wix Finalization

20.  Review everything you set up, and make sure you're ready to publish your website.
21.  Publish your Wix website.
22.  Review your live site and make sure everything displays as expected.

## Wordpress

To get widgets up and running using Wordpress CMS:

-   We recommend taking advantage of the option to place the shared script in an element that appears on every page (for example, in your website header) to avoid having to add that script to each and every page where a will widget live.
-   When adding specific widgets to pages, place them in block type custom HTML.
-   If preferred, switch from Visual Editor to Code Editor.
-   We've added a Header/Footer plugin so that a header displays on each page.

## Using a different CMS?

Let [Support](https://account.acst.com) know your tips and specific steps you follow so we can share with the community! Or, let Support know where you're struggling and we'll see if we can help you work with your CMS vendor.

Note: Unfortunately, we have not been able to integrate widgets with Google Sites. We're sorry any inconvenience.

Related concepts  

-   [Widgets](https://help.acst.com/en/ministryplatform/help-topics/widgets)
-   [Why Widgets?](https://help.acst.com/en/ministryplatform/help-topics/widgets/why-widgets)
