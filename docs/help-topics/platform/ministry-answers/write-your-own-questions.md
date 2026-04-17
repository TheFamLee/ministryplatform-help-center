---
title: "Write Your Own Questions"
description: "Learn how to create your own Ministry Answer questions, including how to discontinue a question and update your data."
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/ministry-answers/write-your-own-questions"
section: "help-topics"
slug: "help-topics/platform/ministry-answers/write-your-own-questions"
topic_type: "topicref"
topic_id: "t_mp_ministry_answers_write_questions"
uuid: "006e14a0-c3e7-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:41:51.089Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Ministry Answers"
  - "Write Your Own Questions"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "Explore how Ministry Answers can empower your church with data-driven insights by tracking membership growth, donations, and other key metrics over time."
  - "Learn how to create your own Ministry Answer questions, including how to discontinue a question and update your data."
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Write Your Own Questions

> Learn how to create your own Ministry Answer questions, including how to discontinue a question and update your data.

-   Make sure you understand [Transact-SQL (T-SQL)](https://help.acst.com/en/ministryplatform/help-topics/platform/ministry-answers/understanding-the-t-sql), which is different from the SQL-like conventions in MinistryPlatform.
-   Make sure you have access to the database server.

1.  In the navigation menu, click Ministry Answers > Ministry Questions.
    
    Note: If you don't see this in your menu, reach out to Professional Services to get Ministry Answers installed on your system.
    
2.  Click New Question.
3.  Complete the information in the General section.
    1.  Select the Accounting Company.
        
        Note: Answers do not use the value in this field. You will still get all the data you ask for.
        
    2.  Select the Ministry the question belongs to. This does not have to be related to the Ministry_ID in the question.
    3.  For Question Title, enter a short summary of your question.
        
        Total People Baptized
        
    4.  For Question Header, enter text to use as a header on summary views.
        
        Baptisms
        
    5.  For Question Description, enter a description of what you are asking.
        
        Count of all the people who received Milestone_ID = 2 (Baptism) during the Ministry Week
        
    6.  If needed, you can add Planning Notes to track any information you need to know to create the question. This is helpful when you engage Professional Services to implement the SQL to answer your question.
    7.  Set Discontinued to No. In the future, you can set it to Yes if you no longer need a question.
        
        ![](../../../../assets/e9801cb1-17ed-485b-8fe0-85691529df4c.png)
        
4.  Complete the information in the Settings to Automate Answers section.
    1.  For Answer SELECT, enter the T-SQL to generate your answer. See [Understanding the T-SQL](https://help.acst.com/en/ministryplatform/help-topics/platform/ministry-answers/understanding-the-t-sql) for details.
    2.  Set Automation Active to Yes. This way, the question will be answered when the stored procedure runs at night.
    3.  Select the Answer Format (either numeric or currency output) that makes sense based on your question.
    4.  For Answer Starts After, select the date to begin collecting data. If you're gathering data related to a certain campaign, you might use the campaign start date.
    5.  For Answer Order, enter a number to represent the order in which questions will be answered. For example,
        
        If a question (Question B) relies on answers from another (Question A), you can set the order for the dependent question (B) to be greater than the order for the independent question (A). This way, the answers are available to B when it's calculated.
        
    6.  For Weeks to Update, enter the number of weeks you want the system to look back and continue updating the data for a particular ministry week before it's finalized.
        
        You hold a new member class and ask people to return a membership agreement at their convenience. Those will trickle in over the next few weeks. To tie them to that membership event, you want the system to go back and update the total for the membership question for a few weeks to ensure everyone is counted for that ministry week.
        
        ![](../../../../assets/91760089-dccd-437a-8bde-9578e4de2854.png)
        
5.  Complete the information in the Summary Page Settings section.
    1.  If the question will be on the Congregation, Ministry, and/or Program Summary pages, set the relevant fields to Yes. This is a way to filter data to where it fits best.
    2.  For Value Aggregation, enter the standard SQL option you want to use to aggregate values. Typically, you'll want to use SUM so it can add up the values for all weekly data in monthly or annual reporting. However, if you want reports showing peak attendance in each month/year, you might use MAX.
        
        ![](../../../../assets/e3eefbe0-026d-49c1-81b0-413ea178cfca.png)
        
6.  Click Save.

Your question displays in the list of Ministry Questions.

Tip: Discontinue a question: If you no longer need a question, we recommend you discontinue the question rather than delete it. This way, you can keep all the historical data in case it becomes relevant again in the future. To do this, edit the question record, and set Discontinued to Yes.

## Update Your Data

A stored procedure runs every night to calculate the answers to your questions. But if you need to test a question you've written, you don't have to wait. You can manually run the stored procedure from Management Studio. This regenerates answers to all existing questions, going back the number of weeks specified. For new questions, the procedure recognizes that there is no data, so it will start from the Answer Starts After date and generate weekly data from then until now.

To run the stored procedure, use this call:

```
EXEC dbo.service_ministry_QA_insert_answers 1
```

Want to see some cool SQL stuff? You can look at (but do not change) any of the service_ministry_QA_ stored procedures.

Related concepts  

-   [Ministry Answers](https://help.acst.com/en/ministryplatform/help-topics/platform/ministry-answers)

Related tasks  

-   [Understanding the T-SQL](https://help.acst.com/en/ministryplatform/help-topics/platform/ministry-answers/understanding-the-t-sql)

Related reference  

-   [Ministry Answers Webinar](https://help.acst.com/en/ministryplatform/help-topics/platform/ministry-answers/ministry-answers-webinar)
