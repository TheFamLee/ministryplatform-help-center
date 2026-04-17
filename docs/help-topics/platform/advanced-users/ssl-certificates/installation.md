---
title: "Installation"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/ssl-certificates/installation"
section: "help-topics"
slug: "help-topics/platform/advanced-users/ssl-certificates/installation"
topic_type: "topicref"
topic_id: "task-3366"
uuid: "04cc8cc0-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:25.937Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Advanced Users"
  - "SSL Certificates"
  - "Installation"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "While we designed MinistryPlatform with the casual user in mind, there's still plenty for the advanced user. It's what empowers you to do your church your way! If you have access to the Administration, System Setup, and System Lookup pages, you're an advanced user! The articles in this section tell you what you need to know to keep everything in good shape for all your users."
  - "SSL Certificates"
  - "Installation"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Installation

1.  Install the certificate.
    1.  You can do this several ways, and it may vary per server version and certificate.
        
        Note: This is a technical process and requires server and certificate expertise. If you have trouble, we recommend you use our preferred partner, Higher Ground Technologies.
        
2.  Check the certificate in IIS.
    1.  Open the IIS Management Console.
    2.  Select the website running MinistryPlatform.
    3.  Click Bindings in the right-hand toolbar.
        
        ![](../../../../../assets/04d36a90-c3e7-11ee-be8e-02421039f189.png)
        
    4.  Highlight the https binding and click Edit.
        
        ![](../../../../../assets/04dfc6a0-c3e7-11ee-be8e-02421039f189.png)
        
    5.  Click the View button next to SSL Certificate.
        
        ![](../../../../../assets/04ec70d0-c3e7-11ee-be8e-02421039f189.png)
        
        ![](../../../../../assets/04f8cce0-c3e7-11ee-be8e-02421039f189.png)
        
        This brings up the details about the SSL Certificate. You can use the expiration date to ensure you selected the correct website certificate.
        
3.  Check the certificate in your browser.
    1.  Open MinistryPlatform in your browser.
    2.  Click the green lock symbol in the browser bar, and then look for a link labeled Certificate Information. You can once again verify the expiration.
        
        ![](../../../../../assets/05057710-c3e7-11ee-be8e-02421039f189.png)
        
4.  Configure it for MinistryPlatform.
    
    Note: This is important to ensure your software continues to work correctly.
    

See [SSL Certificates Configuration](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/ssl-certificates/configuration).
