---
title: "Filtering Opportunity Finder"
description: "Learn more about attribute filters, URL filters, and advanced filters for the Opportunity Finder widget."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/widgets/opportunity-widgets/opportunity-finder/filtering-opportunity-finder"
section: "help-topics"
slug: "help-topics/widgets/opportunity-widgets/opportunity-finder/filtering-opportunity-finder"
topic_type: "topicref"
topic_id: "concept-5686"
uuid: "c4a5f910-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:39.591Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Widgets"
  - "Opportunity Widgets"
  - "Opportunity Finder"
  - "Filtering Opportunity Finder"
keywords:
  - "attribute IDs"
  - "program"
  - "event"
  - "frequency"
  - "age"
  - "widget"
  - "ministry"
  - "congregation"
  - "advanced filters"
  - "URL filters"
  - "attribute filters"
  - "Opportunity Finder"
  - "opportunity finder"
  - "find opportunities"
  - "filter opportunity"
  - "opportunity setup"
  - "opportunity details"
  - "configure opportunity finder"
  - "opportunity configuration"
  - "configure widget"
  - "filter opportunity finder"
  - "Opportunity Finder widget"
  - "attribute filter"
  - "URL filter"
  - "advanced filter"
  - "portal"
  - "MinistryPlatform Widgets"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Filtering Opportunity Finder

> Learn more about attribute filters, URL filters, and advanced filters for the Opportunity Finder widget.

-   Attribute filters: Use widget attributes before adding the widget to your webpage.
-   URL filters: These are added to the end of your URL when someone views the webpage.

Note:

-   To filter your Opportunity Finder widget by congregation or parish, that congregation must be available online. Otherwise, the filter won't apply and all of your opportunities will display in the finder.
-   To filter the Opportunity Finder widget by attribute type, the attribute types must be available online. Otherwise, the attribute type filter will not display in the widget.

## Attribute Filters

Use optional attributes to create different versions of the widget for different purposes. For example, create pages for congregations or ministries and filter the widget for those pages. These attributes are different from [contact attributes](https://help.acst.com/en/ministryplatform/help-topics/platform/contacts--related-records/contacts/contact-attributes).

Note: To filter by multiple-select filter options, separate the filter options with a comma. For example, mission trip,Puerto Rico. You can only filter single-select filter options by one value. For example, congregation ID.

Note: Filter attributes pre-filter the widget results, so what displays in the widget is always limited by these filters.

Congregation

This filters the results by a congregations using IDs.

-   Attribute: congregationid
-   Valid Value: Congregation Id
-   Example:
    
    ```
    congregationid="2"
    ```
    

Key Word

This filters the result using keywords. A keyword search looks for a match in the title, description, program name, and ministry name, so use your keyword attribute filter strategically.

-   Attribute: keyword
-   Valid Value: Any keywords
-   Example:
    
    ```
    keyword="summer bbq"
    ```
    

Ministry

This filters by a ministry ID. The default is empty.

-   Attribute: ministryid
-   Valid Value: A single ministry ID for a current ministry (meaning it has a future end date or no end date) or empty.
-   Example:
    
    ```
    ministryid="7"
    ```
    

Gender

This filters by gender.

-   Attribute: genderid
-   Valid Value: "1" for Male" or "2" for Female.
-   Example:
    
    ```
    genderid="2"
    ```
    

Minimum Age

This filters by a minimum age requirement.

-   Attribute: minimumage
-   Valid Value: An integer representing age in years.
-   Example:
    
    ```
    minimumage="18"
    ```
    

Frequency

This filters by the frequency of the opportunity.

-   Attribute: frequency
-   Valid Value: "1" for ongoing or "2" for one-time.
-   Example:
    
    ```
    frequency="1"
    ```
    

Event

This filters for opportunities associated with an event.

-   Attribute: eventid
-   Valid Value: A single event ID.
-   Example:
    
    ```
    eventid="541"
    ```
    

Program

This filters opportunities based on the affiliation with a program.

-   Attribute: programid
-   Valid Value: A single Program ID.
-   Example:
    
    ```
    programid="17"
    ```
    

Show Attribute Filter

Use this to filter based on opportunity attribute types.

-   Valid Value: true or null to show the filter drop-down list in the Opportunity Finder widget, or false to hide it.
-   Example:
    
    ```
    showattributefilter="true"
    ```
    

Attribute IDs

This limits the attribute types that people can select in the drop-down list in the Opportunity Finder widget.

-   Attribute: attributeid
-   Valid Value: One or more attribute IDs or ranges of attribute IDs, separated by commas.
-   Example:
    
    ```
    attributeids="1,3,5-7,9"
    ```
    

Attributes must be included before the opening widget tag is closed. Attributes may be listed in any order and should be separated by a space or other whitespace. An attribute's value should be wrapped in quotation marks.

```
<mpp-opportunity-finder target="/opportunity-details" congregationid="1" programid="5"></mpp-opportunity-finder>
```

## URL Filters

URL filters are applied when someone uses the Opportunity Finder widget. Use this to direct people to a widget page with pre-selected search values. People can add or change parameters to continue to search.

Note: To filter by multiple-select filter options, separate the filter options with a comma. For example, mission trip,Puerto Rico. You can only filter single-select filter options by one value. For example, congregation ID.

You can add specific filters to the Opportunity Finder widget's base URL to apply the search criteria you want. Pre-filtering the URL is a convenient way to contextually limit groups.

For example, if your children's ministry is accepting volunteers in the fall, you may provide a pre-filtered link showing only those opportunities:

```
/opportunities?keyword=small
```

Or you may introduce several new classes that meet in the evening and provide a pre-filtered link for this time period:

```
/opportunities?meetingtimes=evening
```

Congregation

This filters the results by a congregation ID

-   Attribute: congregationid
-   Valid Value: A single congregation ID.
-   Example:
    
    ```
    ?congregationid=1
    ```
    

Key Word

This filters the result using keywords.

-   Attribute: keyword
-   Valid Value: Should be URL encoded.
    -   Standard A-Z and 0-9 characters are all valid.
    -   Replace spaces with a plus (+).
        
        Note: This is different from than the key word attribute filter, which does not require the a plus.
        
    -   Other characters must be encoded.
-   Example:
    
    ```
    ?keyword=summer+bbq
    ```
    

Ministry

This filters by a ministry ID.

-   Attribute: ministryid
-   Valid Value: A single ministry ID for a current ministry (meaning it has a future end date or no end date).
-   Example:
    
    ```
    ?ministryid=1
    ```
    

Gender

This filters by a required gender.

-   Attribute: genderid
-   Valid Value: "1" for male or "2" for female.
-   Example:
    
    ```
    ?genderid=2
    ```
    

Minimum Age

This filters by a required minimum age.

-   Attribute: minimumage
-   Valid Value: An integer representing age in years.
-   Example:
    
    ```
    ?minimumage=12
    ```
    

Frequency

This filters by the frequency of the opportunity, either one time or ongoing.

-   Attribute: frequency
-   Valid Value: "1" for ongoing or "2" for one-time.
-   Example:
    
    ```
    ?frequency=1
    ```
    

Event

This filters by opportunities associated with an event.

-   Attribute: eventid
-   Valid Value: A single Event ID.
-   Example:
    
    ```
    ?eventid=541
    ```
    

Program

This filters for opportunities associated with a program.

-   Attribute: programid
-   Valid Value: A single program ID.
-   Example:
    
    ```
    ?programid=17
    ```
    

## Advanced URL Filters

### Multiple Filters

A URL may contain multiple filters separated by an ampersand (&). There is no limit to the number of filters you can include. You can also combine filters to return a specific set of opportunities.

```
/opportunities?congregationid=5&meetingtime=evenings
```

### Multiple Filter Values

A single filter may contain multiple ID values separated by a comma. Use a comma separated list of IDs to expand the set of opportunities returned.

```
/opportunities?meetingtimes=afternoons, evenings
```

### Multiple Keywords

URLs cannot contain spaces, but you can use %20 or + instead. This is useful when filtering by two sequential keywords. For example, maybe "adult" and "community" would return too many opportunities, but "adult community" would help narrow the search.

```
/opportunities?keyword=adult+community
```

Related concepts  

-   [Opportunity Finder](https://help.acst.com/en/ministryplatform/help-topics/widgets/opportunity-widgets/opportunity-finder)
