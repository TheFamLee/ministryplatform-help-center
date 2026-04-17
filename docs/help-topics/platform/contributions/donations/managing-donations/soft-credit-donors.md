---
title: "Soft Credit Donors"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donations/managing-donations/soft-credit-donors"
section: "help-topics"
slug: "help-topics/platform/contributions/donations/managing-donations/soft-credit-donors"
topic_type: "topicref"
topic_id: "concept-7753"
uuid: "ede66da0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-03T22:40:51.486Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Contributions"
  - "Donations"
  - "Managing Donations"
  - "Soft Credit Donors"
keywords:
  - "soft credit"
  - "soft donor"
  - "ira donation"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# Soft Credit Donors

Soft credit is a way to note that a donation credited to one Donor record is from another donor. It's useful in situations where there is no pledge campaign involved. It is primarily used for the most complex giving scenarios and it impacts some of the largest and most sophisticated givers at the church.

Soft credit donations display on the donating entity's statement. Therefore, they will not display on the standard contribution statements for the soft credit donor.

## Crediting Soft Donors

The Donation Distribution record has a Soft Credit Donor field where you can set the donor who receives soft credit for the donation.

Tip: Use the Find Soft Credit Donors report to build a list of donors who were given soft credit between two dates to one or more programs.

## Donors Who are Always Soft Credited

Some companies and organizations may send the church a check and each check may need to soft credit different donors (for example, employer charitable giving matching programs). Some companies and organizations may be tied very closely to a donor (for example, a family foundation), so it is realistic to have a rule that says "always soft credit donor x when donor y gives". Either way, with soft credit you can link back to the donor who initiated the gift even though that initiating donor shouldn't have the gift on their statement. This is particularly true in situations where there is no pledge to credit.

Soft credit is not related to pledge credit even though they serve a similar function of indicating a third party was involved. Set the Always Soft Credit field on the [Donor record](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donors) for a routine that runs daily to ensure any donation distribution by that donor is soft credited to the initiating donor listed under the Always Soft Credit field.

## Applying Multiple Soft Credit Donors to a Single Donation Record

To apply multiple soft credit donors to a single donation, create multiple donation distributions – one for each soft credit donor (even if each donation distribution is for the same program). For example, ABC Company makes a donation of $400 to the operating fund. $100 of that is based on the request of their employee (your attendee), Jane Smith. The remaining $300 is based on the request of their employee (your attendee), John Jones. The donation would be credited to ABC Company, with two donation distributions, both to the operating fund program, one with soft credit of Jane Smith, and the other with soft credit of John Jones.

You can create and assign multiple donation distributions to soft credit donors in the Platform or [Batch Manager](https://help.acst.com/en/ministryplatform/help-topics/batch-manager-tool-bmt/assigning-donors).

## Handling IRA Donations

Withdrawals from traditional IRA accounts are taxed unless the withdrawn funds are donated directly to charity. However, IRA accounts differ in both account types and age restrictions; together these two factors determine whether a withdrawal is taxed. Special consideration should be given to how your church will handle these donations.

Regarding recording an IRA Donation in MinistryPlatform, a church can:

-   Credit the brokerage firm and give soft credit to the donor (assuming the donation was most likely not taxed).
    -   You can send a year-end contribution statement to the brokerage firm "donor" at the church's discretion or provided upon request.

OR

-   Create a program (fund) for "IRA Distribution" and assign donations accordingly.
    -   If the "IRA Distribution" program has Tax Deductible set to Yes, donations display on the donor's year-end contribution statement.
    -   If the "IRA Distribution" program has Tax Deductible set to No, donations do not display on the year-end contribution statement.
        -   You can send a year-end summary (for example, Selected Donor Donation Listing report) to the donor at the church's discretion or provided upon request, or
        -   You can send a per donation acknowledgment (for example, Selected Donation Letter) to the donor at the church's discretion or provided upon request.

OR

-   Create a payment type for "IRA Distribution" that, like the Non-Cash/Asset payment type, has Omit Amount On Statement set to Yes, and assign donations accordingly.
    -   This will display these type of donations on the donor's year-end contribution statement as going to the appropriate program, but with a $0 value.

Churches who include all IRA Donations on their statements in any form place the responsibility on the donor to report this donation correctly, given their own age and IRA account type. We recommend giving such donations a memo stating this (that it is the responsibility of the donor to determine if the IRA withdrawal is tax deductible or not) and using a statement that includes the memo column.

Note: This does not constitute tax advice. Please consult a tax professional to determine the appropriate approach for your specific church and scenario.

## When You Should Not Use Soft Credit

Soft credit is not the right choice for payroll deductions where the employer sends the church a check on behalf of their employees. In this case, the employer is merely a conduit. The employer will not issue the employee a statement. In this situation, we recommend making explicit actual donations on the employee records. The most common case is when your church is the employer that is doing this for your own employees.

Soft credit is not an alternative to putting "non-deductible" donations in MinistryPlatform. If someone makes a gift that must credit a pledge but is not to have an explicit amount calculated into their statement total, then you should either distribute the donation to a non-deductible program or set it's Payment Type to Non-Cash/Asset.

Related reference  

-   [Soft Credits](https://help.acst.com/en/ministryplatform/guides/tracking-complex-donations/soft-credits)

## Pages in this section

- [Soft Credit Donations](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donations/managing-donations/soft-credit-donors/soft-credit-donations) — Learn more about the fields you'll encounter on the Soft Credit tab and soft credit statements.
- [Enable Soft Credit Donations](https://help.acst.com/en/ministryplatform/help-topics/platform/contributions/donations/managing-donations/soft-credit-donors/enable-soft-credit-donations) — Allow soft credit donations to display on standard statements.
