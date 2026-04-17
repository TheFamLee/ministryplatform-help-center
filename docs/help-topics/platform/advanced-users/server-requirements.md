---
title: "Server Requirements"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/server-requirements"
section: "help-topics"
slug: "help-topics/platform/advanced-users/server-requirements"
topic_type: "topicref"
topic_id: "concept-8715"
uuid: "c97ab2a0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:53.407Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Advanced Users"
  - "Server Requirements"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "While we designed MinistryPlatform with the casual user in mind, there's still plenty for the advanced user. It's what empowers you to do your church your way! If you have access to the Administration, System Setup, and System Lookup pages, you're an advanced user! The articles in this section tell you what you need to know to keep everything in good shape for all your users."
  - "Server Requirements"
  - "Requirements"
  - "administrator"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Server Requirements

If you need to upgrade or replace the server when you originally implemented MinistryPlatform, your new server must:

-   Meet the requirements for software, hardware, and external server access.
-   Be certified by the MinistryPlatform team through our partner Higher Ground Technologies.
-   Be moved by the MinistryPlatform team.

Note: There is a charge for this service. Please contact [Support](https://account.acst.com) to begin the process.

## Software

Your church's IT department or firm must configure the server with the following software:

-   Windows Server: 2019 or 2022.
-   Microsoft SQL Server: MSSQL 2016 Standard or better; Enterprise for the greatest access to mobile reporting. (We recommend MSSQL 2022.)
-   Web Server:
    -   Running IIS with an SHA-2 (or better) [SSL certificate](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/ssl-certificates) installed.
    -   ASP.NET installed.
-   ScreenConnect installed on servers (install package provided by ACST).
-   Fully patched with current Windows Updates.

SSRS Installation:

-   SSRS Standard (or better).
-   Please leave the configuration step to us — automatic configuration takes much longer to process.
-   If IIS and SQL are on separate servers, you may install SSRS on either server.
    -   If SSRS is on the IIS server, it is easier to configure access through SSL, but it costs more to license.
    -   If SSRS is on the SQL server, it is cheaper to license, but harder to configure access through SSL.

## Hardware

One of the following must provision a server:

-   The church on site,
-   A third party at the church's main location, or
-   A third party in a data center.

That database server must meet the minimum requirement for MSSQL 2016/SSRS 2016 Standard or higher. These minimum requirements include:

-   4+GB RAM
-   Dual Core (or Quad Core) processor
-   100 GB C: drive
-   200 GB data drive

## External Server Access

The MinistryPlatform team requires ongoing access to servers using our ScreenConnect client (install package provided by ACST).

-   Please provide a network or local server account with 24/7 access. This is for the exclusive and ongoing use of our personnel who implement and support your church.
-   The account needs Local Administrator privileges on both the web and database servers.
-   The account must have SysAdmin privileges in SQL Server.

Important: If we can't access your server, we'll reach out to you with the expectation that you will restore access immediately. You may be charged our technical services hourly rate for all additional steps to connect to your server and communicate with you about accessing your server regarding previously scheduled updates.
