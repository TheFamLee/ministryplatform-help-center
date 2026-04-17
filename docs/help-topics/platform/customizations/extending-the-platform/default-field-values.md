---
title: "Default Field Values"
description: "Information on default values for non-required fields when creating new records."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/customizations/extending-the-platform/default-field-values"
section: "help-topics"
slug: "help-topics/platform/customizations/extending-the-platform/default-field-values"
topic_type: "topicref"
topic_id: "concept-4869"
uuid: "e2d183a0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:14.070Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Customizations"
  - "Extending the Platform"
  - "Default Field Values"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Customizations"
  - "Build additional pages, sub-pages, views, reports, and more within MinistryPlatform."
  - "Information on default values for non-required fields when creating new records."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Default Field Values

> Information on default values for non-required fields when creating new records.

Important: Only an experienced system administrator or Professional Services should set or change these values. Do not confuse these with [Configuration Settings](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/configuration-settings), which control default settings that you can configure in the Platform.

## Non-Required Fields

When you create a new record, a default value is inserted for any non-required fields with a default value defined in SQL Server.

Default values have no impact on required fields in the Platform.

## Example

If you have a field Groups.Target_Size with a default value of 12, MinistryPlatform automatically inserts and saves 12 in the field if you leave it empty when you create a new Group record.

## Side Effects

A User sees default values when they open a new record and can change the value before saving. In the previous example, the Group Target_Size would start as 12.

Note: If a User is surprised that a value displays in a new record, and they did not type it in, most likely there is a default value for the field.

This can be useful for fields that you want to set with a specfic value and not leave blank. If you create custom fields, remember this if you add a default value.

## Potential Errors

If a default is defined on a Foreign Key field and the default value doesn't not have a corresponding record in the related table, the following error can result:

Record Corresponding to provided identifier is not found: Parameter name: value

To fix this error, change the default value defined in the database.
