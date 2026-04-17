---
title: "Customize Platform Branding"
description: "There are several ways to customize the branding for your MinistryPlatform instance."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/customize-platform-branding"
section: "help-topics"
slug: "help-topics/platform/advanced-users/system-administration/customize-platform-branding"
topic_type: "topicref"
topic_id: "concept-5395"
uuid: "f9cf98a0-d69f-11ee-80bb-02421039f189"
last_modified: "2026-03-04T00:16:25.638Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Advanced Users"
  - "System Administration"
  - "Customize Platform Branding"
keywords:
  - "customize"
  - "branding"
  - "custom brand"
  - "logo"
  - "administrator"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Customize Platform Branding

> There are several ways to customize the branding for your MinistryPlatform instance.

When you customize the Platform to match the branding of your church or diocese, congregants feel confident that they're in the right place. This is important when they enter personal information and need reassurance that it will be safe and secure.

Note: Customizations apply based on the Domain record. If your parishes are in the same database under one diocesan domain, then the same branding applies to all parishes.

## Update CSS for Authentication Screens

Add your own color scheme and background to your Log In, Reset Password, and Sign Up screens.

Note: Professional Services does not offer this customization as a paid solution. However, you can use our sample file to see all the available customization options.

1.  In the navigation menu, click System Setup > Domains/Accounts.
2.  Open your organization's record.
3.  Expand the Files panel on the right.
4.  If you already have a file called "stylesheet.css" attached to your Domain record, you can either download and edit it directly, or you can start with the sample file and overwrite your existing file.
5.  Download the sample file: [sample_stylesheet.css](https://acstech.deploy.heretto.com/v4/deployments/UylwlRta7vevowZCXFzZ/object/f9e4a740-d69f-11ee-80bb-02421039f189?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJodHRwczovL2pvcnNlay5jb20vZXpkX29yZ2FuaXphdGlvbiI6ImFjc3RlY2giLCJodHRwczovL2pvcnNlay5jb20vZXpkL29iamVjdF91dWlkIjoiZjllNGE3NDAtZDY5Zi0xMWVlLTgwYmItMDI0MjEwMzlmMTg5IiwiZXhwIjoxNzc2NDU2MTg3LCJqdGkiOiI1MzQxZDgzNzY0NWY0ZDY5OWRiOWNmNDFkM2EyZDA4MCIsImh0dHBzOi8vam9yc2VrLmNvbS9lemRfZmlsZXNldCI6IlV5bHdsUnRhN3Zldm93WkNYRnpaIn0.rHA08OFOeq9DEPHconpOPT_TCHqRJ20hombJxtdH7u8&response-content-disposition=attachment%3B+filename%3D%22sample_stylesheet.css%22).
    
    This contains all the custom variables you can use to build your CSS branding. Use as few or as many as you want.
    
6.  Edit either your existing file or the sample file as needed. Check out [CSS Variables](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/customize-platform-branding#reference-7805) for more information.
7.  If you started with the sample, rename the file "stylesheet.css" (removing "sample_" from the beginning).
8.  On your Domain record, in the Files section, click the delete icon ![trash can](../../../../../assets/e1fbbd10-c3e6-11ee-be8e-02421039f189.png) beside the existing "stylesheet.css" file, if you had one.
9.  Click Attach File.
10.  Drag and drop the CSS file, or click inside the dotted line box to browse for the file.
11.  Click Attach.

Refresh your browser, refresh the application cache, or clear your browser's cache to see the change right away.

### CSS Variables

Descriptions and default values of all available CSS variables for branding.

![Login window with numbers showing different areas of the screen](../../../../../assets/c09c1540-e6f3-11ee-9c0e-02421039f189.png)

Header

-   (1) Adjust header height: `--header-height`. Default is 60px.
-   (1) Background color for the header: `--header-background-color`. Default is #ffffff.
-   (2) Background color for the logo: `--logo-background-color`. Default is transparent.
-   (3) Background color for language selector: `--language-selector-background-color`. Default is transparent.

Global

-   Font family for text: `--font-family`. Default is "Lato", sans-serif.
-   (4) Default text color: `--text-color`. Default is #222222.
-   (5) Lighter text color for contrast: `--text-color-light`. Default is #2e2e2e.
-   (6) Color for hyperlinks: `--link-color`. Default is #267490.
-   (7) Background color for screens: `--background-color`. Default is #ffffff.
-   (7) Background image: `--background-image`. Default is none.

Text and Font

-   Font size for titles: `--title-font-size`. Default is 40px.
-   Font size for longer titles: `--title-longer-font-size`. Default is 26px.
-   Font weight for titles: `--title-font-weight`. Default is 900.
-   Font size for descriptions: `--description-font-size`. Default is 15px.
-   Font weight for descriptions: `--description-font-weight`. Default is 500.
-   Line height for descriptions: `--description-line-height`. Default is 24px.
-   Font size for labels: `--label-font-size`. Default is 13px.
-   Font weight for labels: `--label-font-weight`. Default is 600.
-   Font size for check boxes: `--checkbox-font-size`. Default is 15px.
-   Font weight for check boxes: `--checkbox-font-weight`. Default is 500.

Borders and Colors

-   (8) Background color for primary elements: `--primary-background-color`.
-   (8) Border color for primary elements: `--primary-border-color`. Default is none.
-   (8) Text color for primary elements: `--primary-color`. Default is #ffffff.
-   (9) Background color for secondary elements: `--secondary-background-color`.
-   (9) Border color for secondary elements: `--secondary-border-color`. Default is #c6c6c6.
-   (9) Text color for secondary elements: `--secondary-color`. Default is #2e2e2e.
-   (10) Default border color: `--border-color`. Default is #c6c6c6.
-   Text color for input fields: `--input-color`. Default is #222222.
-   Color for error messages: `--error-color`. Default is #ff0000.

Footer

-   (11) Background color for the footer: `--footer-background-color`. Default is #ffffff.
-   (11) Height of the footer: `--footer-height`. Default is 60px.
-   (12) Background color for footer content: `--footer-content-background-color`. Default is #ffffff.

## Add an Image on Your Login Screen

The login screen image displays at 100px tall, and the width scales to size.

Note: We recommend you use a white or white outlined logo with a transparent background for the best appearance.

1.  In the navigation menu, click System Setup > Domains/Accounts.
2.  Open your organization's record.
3.  Expand the Files panel on the right.
4.  Click Attach File.
5.  Drag and drop the image, or click inside the dotted line box to browse for the image.
6.  Click Attach.
7.  If needed, click the star icon beside the file to set it as the default image.

Refresh your browser, refresh the application cache, or clear your browser's cache to see the change right away.

## Edit Your Application Title

Once users log in, your organization's name displays in the Platform in the upper-left corner. If needed, you can change what they see there.

1.  In the navigation menu, click System Setup > Domains/Accounts.
2.  Open your organization's record, can click Edit Record.
3.  Change the Application Title.
4.  Click Save.

Refresh your browser, refresh the application cache, or clear your browser's cache to see the change right away.
