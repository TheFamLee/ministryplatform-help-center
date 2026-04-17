---
title: "Navigation"
description: "You can customize how your users navigate and what they see in your PocketPlatform app menus. Choose which type of general navigation to use, and personalize the experience with user-specific navigation!"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/navigation"
section: "help-topics"
slug: "help-topics/pocketplatform/navigation"
topic_type: "topicref"
topic_id: "concept-6108"
uuid: "142f9b30-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:42:41.890Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "PocketPlatform"
  - "Navigation"
keywords:
  - "user navigation"
  - "app navigation"
  - "app menu"
  - "navigation links"
  - "menu links"
  - "tab navigation"
  - "drawer navigation"
  - "menu option"
  - "menu item"
  - "conditional menu"
  - "custom menu"
  - "step up authentication"
  - "portal"
  - "PocketPlatform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Navigation

> You can customize how your users navigate and what they see in your PocketPlatform app menus. Choose which type of general navigation to use, and personalize the experience with user-specific navigation!

## General Navigation

When you set up your app, you can select either Drawer or Tab navigation. With Drawer navigation, the user can show or hide the menu on the left side of the app when they click an icon. With Tab navigation, the menu options always show up at the bottom of the app.

| Drawer Navigation - Light Mode | Drawer Navigation - Dark Mode | Tab Navigation - Light Mode |
| --- | --- | --- |
| ![Image displaying an example of the Drawer Navigation in Light Mode](../../../assets/c80af660-f775-11ee-a9d8-0242714b0271.png) | ![Image displaying an example of the Drawer Navigation in Dark Mode](../../../assets/c80e78d0-f775-11ee-a9d8-0242714b0271.png) | ![Image displaying an example of the Tab Navigation in Light Mode](../../../assets/c8122250-f775-11ee-a9d8-0242714b0271.png) |

Tip: For Tab navigation:

-   We recommend a maximum of five icons in the tabbed menu. If you have more items than that, you can always use the fifth icon as a "more" menu using a [list of lists](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/lists-of-lists).
-   For added clarity, you can contact [Support](https://account.acst.com) to set labels that display under each icon.

Note: The Drawer navigation items can be customized per campus/parish if you're using the [Campus/Parish Selector](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/campusparish-selector). We recommend that multi-campus churches and dioceses use Drawer navigation.

No matter which option you choose, this general navigation menu shows the common, non-user-specific items you set up. These may include the following:

-   Events: Shows current and future events. Featured events display in a grid with images, and all events can be viewed on the calendar. Or, events can be viewed in a list without images.
-   Opportunities: Shows opportunities. This can be filtered by ministry and congregation/parish to create a custom experience for your users.
-   Sermons: Allows users to access sermons and select their favorites.
-   Giving: Allows users to donate via your preferred giving vendor.
-   Check-in: Displays their Contact barcode or Household QR code.

Note: These menu labels and/or tab icons are fully customizable! Decide on any wording you'd like and/or choose from [our supported icons](https://oblador.github.io/react-native-vector-icons/), then contact [Support](https://account.acst.com) to make changes.

You can set what shows up in your app navigation menu using the [PocketPlatform App Manager](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/pocketplatform-app-manager). For details, see [Edit Your App Navigation](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/pocketplatform-app-manager/edit-your-app-navigation).

Related concepts  

-   [Authentication](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/authentication)
-   [Your App](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/your-app)

## User-specific Navigation

You can provide personalized menu options for both logged-in and logged-out individuals.

The user-specific navigation menu displays when the user taps their image on the right of the header. The options that show up depend on whether the user has logged in or continued as a guest.

### Guest Users

An individual who is not logged in will see links to:

-   Login – the app's login screen with options to log in with phone number, email, or password.
-   Settings – where a user can toggle notifications and analytics on or off.
-   Privacy Policy
-   Terms of Service

### Logged In Users

Logged-in individuals will see, at minimum, links to:

-   Manage My Profile – where a user can update their profile photo, username, password, and so on.
-   Settings – where a user can toggle notifications and analytics on or off.
-   Logout
-   Privacy Policy
-   Terms of Service

You can present other links as well and even filter them to only show for certain congregations, audiences, users with certain roles, or other criteria. Contact [Support](https://account.acst.com) to customize what users see in the menu.

Tip: Also check out the [App Manager](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/pocketplatform-app-manager) to learn how to add links to your app and [filter content on your app dashboard](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/pocketplatform-app-manager/filter-content-on-your-app-dashboard).

You might consider adding the following links:

-   My Group Chat – List of groups the user participates in, if the group has this feature enabled in your app.
-   My Groups or Group Connect – List of groups the user participates in, if the group is available in the [widget](https://help.acst.com/en/ministryplatform/help-topics/widgets/group-widgets/my-groups) or [Group Connect](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect).
-   Volunteer Connect – List of volunteer assignment requests, upcoming serving times, available serving opportunities, and the teams the user volunteers with, if the group is available in [Volunteer Connect](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/volunteer-connect).

Note: Be aware that the Group Connect and Volunteer Connect links use a seamless handoff from the app. That means users are sent directly into the application without having to verify their login via code — no extra clicks or remembering passwords!
