---
title: "Edit Your User Navigation"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/pocketplatform-app-manager/edit-your-user-navigation"
section: "help-topics"
slug: "help-topics/pocketplatform/pocketplatform-app-manager/edit-your-user-navigation"
topic_type: "topicref"
topic_id: "task-jf6vye1q"
uuid: "a5560cef-acce-418f-acc9-fcfb1da3a014"
last_modified: "2026-04-06T18:48:42.932Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "PocketPlatform"
  - "PocketPlatform App Manager"
  - "Edit Your User Navigation"
keywords:
  - "pocketplatform app navigation"
  - "user navigation"
  - "user menu"
  - "app links"
  - "app icons"
  - "app labels"
  - "drawer navigation"
  - "tab navigation"
  - "navigate app"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Edit Your User Navigation

-   You must have the PocketPlatform App Manager security role to do this.

You can manage the links, icons, and labels that display in the user menu of your PocketPlatform app. The user menu is the one in the upper-right corner of the app. You can decide whether to show icons for the menu items, and create conditional logic that only displays an item if the user matches certain criteria.

1.  In MinistryPlatform, click the Bookmarks icon ![bookmark](../../../../assets/c9073050-c3e6-11ee-be8e-02421039f189.png), and click PocketPlatform App Manager.
    
    The App Manager opens in a new browser tab.
    
2.  Click Edit User Navigation.
    
    Your app's current user links display.
    
3.  To edit existing user links, click it in the list. To add a new user link, click Add Navigation Item at the bottom of the list.
    
    The configuration settings for the user link display.
    
    1.  For Label, enter the wording you want to display for this user link in your app.
    2.  For Icon Pack and Icon, make selections for the icon you want to display for this user link in your app.
    3.  If applicable, enter the Link URL (app screen) where this menu item should direct the user. To quickly generate the necessary link, click the link icon in the field and use the [Link Generator](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/dashboard/generate-in-app-links).
    4.  If applicable, add a condition so app users will only see this menu item when appropriate. For more information on these options, see [User Navigation Menu Options](#reference-o46ol80j).
    5.  When you've set all the options you want for this user link, click Apply.
4.  To reorder items in your menu, click and drag the user link where you want it to go in the list.
5.  To remove a navigation link from your menu, click the trash can icon beside it, then click OK to confirm the deletion.
    
    Note: There are a few user links that cannot be deleted. These are required for the app to function, including Login, Logout, Settings, and User Profile.
    
6.  Click Save.

Changes should display in your app within 15 minutes. To reload your app, you can either log out and log in again or fully close the app on your device and restart it.

## User Navigation Menu Options

These are the options you'll have adding a condition for an item in your user navigation menu.

### Condition

App Revision

The Support team can set the App Revision number during a recompile, then you can show or hide the menu item based on which version of the app the user has on their device.

User Logged In

Only show the menu item if the user is logged in.

User Logged Out

Only show the menu item if the user is logged out.

User ID Matches

Only show the menu item if the User ID for the logged-in user matches the list of users you specify.

Group Membership

Only show the menu item if the logged-in user is an active member of one or more of the groups you specify.

Congregation

Used with the [Campus/Parish Selector](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/campusparish-selector). Only show the menu item if the user has selected an "Allowed" congregation that you specify OR if the user has not selected a "Blocked" congregation that you specify.

User Has Group Life Groups

Only show the menu item if the logged-in user is an active member of a group that displays in [Group Connect](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/group-connect).

User Has Volunteer Connect Groups

Only show the menu item if the logged-in user is an active member of a team that displays in [Volunteer Connect](https://help.acst.com/en/ministryplatform/help-topics/connect-suite/volunteer-connect).

User Has Group Chat Groups

Only show the menu item if the logged-in user is an active member of a group that has [Group Chat](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/groups/group-chat) enabled.

User Has Journeys

Only show the menu item if the logged-in user is active in a journey that has been configured for gamification (Gamify set to Yes).

User Has Contact Lookup Role

Only show the menu item if the logged-in user has the Contact Lookup security role.

User Has Specified Role

Only show the menu item if the logged-in user has the security role you specify.

User Has Member Directory Access

Only show the menu item if the logged-in user has access to the [Online Directory](https://help.acst.com/en/ministryplatform/help-topics/widgets/user-widgets/online-directory) widget.

User In User Group

Only show the menu item if the logged-in user is a member of one or more of the user groups you specify. This is useful when you only want to show certain menu items to your staff group.

User In Audience

Only show the menu item if the logged-in user is an active member of one or more of the "Allowed" audiences that you specify OR if the user is not part of the "Blocked" audiences that you specify.

User Has Sermon Notes

Only show the menu item if the logged-in user has taken notes on a sermon. This is useful when you want to show the link to the My Sermon Notes screen.

Related concepts  

-   [PocketPlatform App Manager](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/pocketplatform-app-manager)

Related tasks  

-   [Edit Your App Navigation](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/pocketplatform-app-manager/edit-your-app-navigation)
-   [Edit Your App Colors](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/pocketplatform-app-manager/edit-your-app-colors)
-   [Edit Your App Dashboard](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/pocketplatform-app-manager/edit-your-app-dashboard)
-   [Filter Content on Your App Dashboard](https://help.acst.com/en/ministryplatform/help-topics/pocketplatform/pocketplatform-app-manager/filter-content-on-your-app-dashboard)
