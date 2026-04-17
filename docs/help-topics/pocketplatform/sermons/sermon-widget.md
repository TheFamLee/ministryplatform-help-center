---
title: "Sermon Widget"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/sermons/sermon-widget"
section: "help-topics"
slug: "help-topics/pocketplatform/sermons/sermon-widget"
topic_type: "topicref"
topic_id: "concept-7980"
uuid: "1a5d7c20-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:42:44.262Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "PocketPlatform"
  - "Sermons"
  - "Sermon Widget"
keywords:
  - "add sermons to website"
  - "sermons on website"
  - "customize sermon widget"
  - "sermon widget css"
  - "portal"
  - "PocketPlatform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Sermon Widget

You've created a [sermon series](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/sermons/sermon-foundations), and you're using sermons and sermon series in your app. Want to get those same great sermons onto your website? We have a widget for that!

To set up the Sermon Widget, you must contact [Support](https://account.acst.com) to:

-   Get your "customer slug", which is an easy-to-read, unique identifier for your organization.
-   Have the URL you want to use for the widget permitted in the app's API.

After you talk with Support, you can use the sample embed code below anywhere on your website, and you'll immediately see the published sermon series and sermons – the same as users see in your app. Be sure to replace "[[customerSlug]]" with the information you got from Support.

```
<div id="sermons-widget"></div>
<script src="https://static-files.prod.pocketplatform.io/PocketPlatform.js"></script>
<script>
    PocketPlatform.sermons().then(sermons => {
    sermons.init(document.getElementById('sermons-widget'), {
      customerSlug: '[[customerSlug]]'
      });
    });
</script>
```

## Filtering the Sermon Widget

You can filter the widget to show a certain [Sermon Series Type](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/sermons/sermon-foundations#task-9519), which is like a "bucket" of media. For example, you might add the widget on a page of your website dedicated to kids and filter it by Children's Lessons. You might set the widget to show Devotionals on your home page.

To do this, use the code above and add the following after your customerSlug: `, Sermon_Series_Type_ID:` then enter the ID number of the sermon series type. For example:

```
<div id="sermons-widget"></div>
<script src="https://static-files.prod.pocketplatform.io/PocketPlatform.js"></script>
<script>
    PocketPlatform.sermons().then(sermons => {
    sermons.init(document.getElementById('sermons-widget'), {
      customerSlug: '[[customerSlug]]',
      Sermon_Series_Type_ID: 1
      });
    });
</script>
```

Note: Want to filter the Sermon widget by something else? Let us know your thoughts via the [Idea Board](https://customer.ministryplatform.com/idea)!

## Customizing the Sermon Widget

The Sermon widget has a clean, minimal style intended to complement any church website. You can customize certain elements such as fonts and colors to further promote a seamless widget experience!

-   Sermon widget customization assumes knowledge of CSS. At this time, we do not provide a default CSS file to start from. For best results, we recommend a web developer handle this!
-   Many elements can be individually customized. However, it is not necessary (or recommended) to customize every element.
-   There are several ways to apply CSS to the widget on your website, so pick the best option for your church. You can:
    -   Add new CSS code to your existing website's CSS files.
    -   Upload a new CSS file specifically for the Sermon widget, and add a reference to that file on the page where you host the widget.
    -   Write inline CSS on the page along with the Sermon widget.
-   All of the <div> elements in the Sermon widget have CSS classes prefixed by `--p-`, followed by a name that corresponds to the kind of content displayed.
-   Elements that are not <div>s may or may not have CSS classes. Many times, they do not because you can target that element using the parent object. For example, there is no CSS class for the Sermon Series title on the list of Sermon Series screen. However, you can target it using `.--pp-sermon-series-list-container h1`.

## Sermon Widget Customization Walkthrough

-   You should have knowledge of CSS and how your church website uses it.

You can change the look of the List of Sermon Series, Sermon Series Detail, and Sermon Detail screens.

List of Sermon Series:

![Example of the List of Sermon Series screen on a webpage with the browser's developer tools showing the selected elements](../../../../assets/90b10830-45da-46d0-86e3-9c91b888cd31.png)

The widget loads with a list of sermon series.

1.  In your CSS file, you can edit this screen using the following CSS classes:
    
    -   `--pp-grid-container` – A shared class for any HTML containers that display as a grid.
    -   `--pp-sermon-series-list-container` – The parent object that contains the list of sermon series.
    -   `--pp-image-container` – A shared class for HTML containers that display an image.
    -   `--pp-image` – A shared class for a <div> that will be used to display an image as its background.
    
2.  To target the Series Title, Subtitle, or button, use a CSS Selector like `.--pp-sermon-series-list-container h1` or `.--pp-sermon-series-list-container button`.

Sermon Series Detail:

![Example of the Sermon Series Detail screen on a webpage with the browser's developer tools showing the selected elements](../../../../assets/210e4e6d-2293-4913-82e8-ab753d559ee0.png)

When a sermon series is selected, the series title and image display, along with a list of sermons.

3.  In your CSS file, you can edit this screen using the following CSS classes:
    
    -   `--pp-sermonseries` – The parent object that contains the sermon series details and the list of sermons.
    -   `--pp-back-button` – The link that takes you back to the previous screen.
    -   `--pp-image-container` – A shared class for HTML containers that display an image.
    -   `--pp-image` – A shared class for a <div> that will be used to display an image as its background.
    -   `--pp-sermon-container` – The parent object that contains the list of sermons.
    -   `--pp-sermon` – A repeated object that displays an individual sermon.
    -   `--pp-sermon-image` – A repeated object that is the parent object containing the Sermon image.
    -   `--pp-sermon-description` – A repeated object that contains the Sermon title, subtitle, and description.
    -   `--pp-sermonlink-container` – A repeated object that contains the sermon link icons.
    
4.  To target any of the HTML objects that don't have a unique CSS class, consider using a CSS Selector like `.--pp-sermon`, `.--pp-sermon-description a`, or `.--pp-sermonlink-container button`.

Sermon Detail:

![Example of the Sermon Detail screen on a webpage with the browser's developer tools showing the selected elements](../../../../assets/baf5cf4c-d6e7-4d79-97f7-c90d803c6682.png)

When a sermon is selected, its title, image, and description display.

5.  In your CSS file, you can edit this screen using the following CSS classes:
    
    -   `--pp-sermononly-container` – The parent object that contains the sermon detail and the list of related sermons.
    -   `--pp-back-button` – The link that takes you back to the previous screen.
    -   `--pp-image-container` – A shared class for HTML containers that display an image.
    -   `--pp-image` – A shared class for a <div> that will be used to display an image as its background.
    -   `--pp-sermon-container` – The parent object that contains the list of sermons.
    -   `--pp-sermon` – A repeated object that displays an individual sermon.
    -   `--pp-sermon-image` – A repeated object that is the parent object containing the Sermon image.
    -   `--pp-sermon-description` – A repeated object that contains the Sermon title, subtitle and description.
    -   `--pp-sermonlink-container` – A repeated object that contains the sermon link icons.
    
6.  To target any of the HTML objects that don't have a unique CSS class, consider using a CSS Selector like `.--pp-sermon`, `.--pp-sermon-description a`, or `.--pp-sermonlink-container button`.

Related concepts  

-   [Widgets](https://help.acst.com/en/ministryplatform/help-topics/widgets)
-   [Sermon Foundations](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/sermons/sermon-foundations)
-   [Sermons & Notes](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/sermons/sermons--notes)
-   [Sermon Scriptures](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/sermons/sermon-scriptures)
-   [Sermon Links](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/sermons/sermon-links)
-   [Media Manager](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/sermons/media-manager)
-   [Sermon Detail & Latest Sermon](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/sermons/sermon-detail--latest-sermon)
-   [Latest Sermon Series Recipe](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/sermons/latest-sermon-series-recipe)
