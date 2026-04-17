---
title: "Latest Sermon Series Recipe"
description: "Make it easy for your congregation to find the latest sermon series!"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/sermons/latest-sermon-series-recipe"
section: "help-topics"
slug: "help-topics/pocketplatform/sermons/latest-sermon-series-recipe"
topic_type: "topicref"
topic_id: "concept-745"
uuid: "60c92f7f-9cd8-4edf-abe5-526ca7c9271a"
last_modified: "2026-03-04T00:16:32.364Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "PocketPlatform"
  - "Sermons"
  - "Latest Sermon Series Recipe"
keywords:
  - "latest sermons"
  - "latest series"
  - "current sermons"
  - "current series"
  - "dashboard recipe"
  - "portal"
  - "PocketPlatform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Latest Sermon Series Recipe

> Make it easy for your congregation to find the latest sermon series!

You can customize the Latest Sermon Series [recipe](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/dashboard/recipes) and add it to your dashboard. Choose whether to show buttons which can link to the current series or all series, filter by the type of series, show past sermons or only upcoming sermons, show an image, and customize the wording!

| Example with Buttons | Example of Past Series |
| --- | --- |
| ![Example showing a dashboard card with the title "Latest Series" along with an image, series title, sermon dates, and buttons for "Current Series" and "All Series"](../../../../assets/c5e65b86-6d16-4e47-b6e3-148a6902094e.png) | ![Example showing a dashboard card with the title "Current Series" along with an image, sermon title and date, and a button for "Message Archives"](../../../../assets/b12f779b-7cbb-4d46-9d9c-9fc1b26b2d5b.png) |

| Heading without Series Title | Heading with Series Title |
| --- | --- |
| ![Example of a card showing "Current Series" as the main heading, along with two sermon titles and their dates](../../../../assets/c366d6a7-bbb0-4843-82c5-2127c8e42b29.png) | ![Example of a card showing "Current Series" as the main heading, "Sermon Series 1" as the series title, and two sermon titles and their dates](../../../../assets/b484bd43-22a1-47ba-9733-41c4aa002c0d.png) |

-   This recipe takes advantage of language packs.
-   If you show the buttons, you can configure the labels via the language packs. If you don't show the buttons, the card is clickable and opens to the current series.
-   You can choose to show all upcoming sermons—that is, future unpublished sermons in the series. Note, though, when someone clicks the button or card to see the current series, they'll only see sermons that have been published.
-   The image attached to the Sermon Series record displays in the card. If no image is attached, nothing displays in its place, so make sure you attach one if you want an image to display!
-   The main heading (in our example, "Latest Series" or "Current Series") is optional, and you can decide whether to show it outside of the card (by defining the title setting) or inside of the card (by defining the cardTitle setting).

Here's the basic code to get you started. See the [field information](#reference-4977) for details about each of these settings.

```
  {
    "allSeriesButtonText": "All Series",
    "appRevisionConfig": null,
    "cardTitle": null,
    "congregationConfig": null,
    "currentSermonSeriesButtonText": "Current Series",
    "filterBySermonSeriesTypeIds": null,
    "geoConfig": null,
    "id": null,
    "languageConfig": null,
    "platformConfig": null,
    "scheduleConfig": null,
    "showSeriesTitle": true,
    "title": "Latest Series",
    "userConfig": null,
    "versionConfig": null,
    "recipe": "latestSermonSeries"
  },
```

## Latest Sermon Series Field Information

allSeriesButtonText

Optional text for the button that links to all series. If omitted, the button does not display.

cardTitle

Optional title that displays within the card, at the top.

currentSermonSeriesButtonText

Optional text for the button that links to the current series. If omitted, the button does not display.

filterBySermonSeriesTypeIds

Optional way to display the most recent series from the specified type(s). You can include an array of Sermon Series Type IDs. If you show the button linking to all series, this filter is applied so that only series with these Type IDs display.

id

Optional unique identifier.

showSeriesTitle

Required; either true or false. This determines whether to show the sermon series title under the image.

title

Optional title that displays outside of the card, at the top.

Related concepts  

-   [Recipes](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/dashboard/recipes)
-   [Sermon Foundations](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/sermons/sermon-foundations)
-   [Sermons & Notes](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/sermons/sermons--notes)
-   [Sermon Scriptures](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/sermons/sermon-scriptures)
-   [Sermon Links](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/sermons/sermon-links)
-   [Media Manager](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/sermons/media-manager)
-   [Sermon Detail & Latest Sermon](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/sermons/sermon-detail--latest-sermon)
-   [Sermon Widget](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/sermons/sermon-widget)
