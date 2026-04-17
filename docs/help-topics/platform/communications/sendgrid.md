---
title: "SendGrid"
source_url: "https://help.acst.com/en/ministryplatform/help-topics/platform/communications/sendgrid"
section: "help-topics"
slug: "help-topics/platform/communications/sendgrid"
topic_type: "topicref"
topic_id: "concept-8756"
uuid: "daa7f9c0-c3e6-11ee-be8e-02421039f189"
last_modified: "2026-03-04T00:16:19.947Z"
breadcrumbs:
  - "MinistryPlatform"
  - "Help Topics"
  - "Platform"
  - "Communications"
  - "SendGrid"
keywords:
  - "MinistryPlatform and PocketPlatform guides, answers, and development resources."
  - "Find the answers you need to get your job done."
  - "Platform"
  - "There are lots of ways to communicate within and outside of MinistryPlatform. Check out this section to learn more about different types of communication and how to handle certain situations."
  - "SendGrid"
  - "Best_Practice"
  - "portal"
  - "MinistryPlatform The_Platform"
source: MinistryPlatform Help Center (ACS Technologies)
---

# SendGrid

We recommend using SendGrid for Platform email. SendGrid provides transactional and bulk email, and MinistryPlatform supports extended email statuses when you use SendGrid for outgoing mail. Want updates on your Messages after you press send? Use the [Message Recap Report](https://help.acst.com/en/ministryplatform/help-topics/platform/notifications/message-recap-notification) to get updates 24 and 48 hours after you send your Messages.

There is no SendGrid Sync Tool. You can manage mailing lists using the [Subscribe to Publication](https://help.acst.com/en/ministryplatform/help-topics/widgets/communication-widgets/subscribe-to-publication) and [My Subscriptions](https://help.acst.com/en/ministryplatform/help-topics/widgets/communication-widgets/my-subscriptions) Widgets as well as through [Publications](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/messages/publications) in the Platform.

Note: SendGrid requires two-factor authentication for all accounts. This does not affect Platform mail. To learn more about how to enhance your account security, see this [Best Practices post](https://links.sendgrid.com/ls/click?upn=KwDm-2F00viC-2FspcegOjN-2Fc7vl0bm5m75EwB-2B2X3fZbjJn59ia6supGjatgsO7Lq4bwBevmd-2B2PieKuAV-2BwFXMEtNC4hXZiXPn0xmKw-2FDatPcGSVGyl3sTbFkBpj-2Bc3l1NX11m9-2FOuxR0p7ldQJZQx-2FNP0aqHuq8QNd3aBablbOyoOfvHdHTIKAkFoE-2FtKJAJb2nYQefkPet12AWWl7Ndx-2BCSBKKnstJfmLvg9IlMTZ1n8rspzeyhJ57Dk2zxK0DBsl-2BJXQXNXZay-2Fx3kbOiFpG4XylH5CkC5NFifMSMPpKQynDdRUt4kYaGBBoolaNsE6DeRI0UF-2FEHNXInMIOdWWKPMZo2DW8nPynVXQSe1iXtg-3DoIcd_-2BHB8d5C343hfLp7ljYtulY2fqSMKQwtzqWjqS5uOkPV1Pb9Jk53KH2lyFBAD0KuUZ6AfrkhU6J-2Bm-2F-2F5lILf6clpx-2FnvmZTNV6L63CDocROLerxiZgtOwGYtFhObfyPdqFfHJV3h5yJdiMxzQ1xG82S3JRnGOKviK1LVbFwHtzPf7GBhAQD-2F3VdxRtAXfEUV4loBiSlYFb8zxb-2FHNQJyRYngkOKp46IJXZE6L0dOtkCYNpGCnyDRzfTAO9I0uScOpMNu4rHKUxypas9b0Oyk84XQwyCJDGz-2FXI1IEt8KuH9-2FWChp3q5vkCEgc2X7lrthpZhyhKedLW-2BUyirBZ3eNyVYTjbYaUg68-2Fhum5Lmqwqhrg4fw13jH0RPSG-2FAcIBmUqgbJDgEdL1qhtxDhjJdIOZr2jXxuSqE9iYQTSqteuaHvrTtOdTbVOB1ck1rEvpd7LxRn-2F-2FcUeEiBSJRUlAwWSCQ-3D-3D) from SendGrid. If you have any questions or need assistance, see this SendGrid [2FA documentation](https://links.sendgrid.com/ls/click?upn=KwDm-2F00viC-2FspcegOjN-2Fc9-2BxmPhdSExrb2ZXwlmJ0zNImUnKnQH2gyu9V-2BVLV3GuUSisIpDEW-2FXOMYxAULcefYdf-2BzBoZ9XqZQ5EqbNHbOYBQN48M3QJKIVccXa6r-2FK6Cukus6zcnWJ0b104Mpftu0jWSNalphbluOdIkm8Zw3derdg-2FbgjauTKA8pyDxeaMLdded8defp-2Fz9m2i5daKR1Uq2LoC-2F3mBjiey-2B8rTCRHYW6ERg8bRrzoIRBzyUTK0dH1hy-2FPdjC8nCDr-2BNagS0zUoe6Tq7ToU-2Bs-2F7uqRZ5H-2FSKduasTSUpMFLsqezpMIRduXv_-2BHB8d5C343hfLp7ljYtulY2fqSMKQwtzqWjqS5uOkPV1Pb9Jk53KH2lyFBAD0KuUZ6AfrkhU6J-2Bm-2F-2F5lILf6clpx-2FnvmZTNV6L63CDocROLerxiZgtOwGYtFhObfyPdqFfHJV3h5yJdiMxzQ1xG82S3JRnGOKviK1LVbFwHtzPf7GBhAQD-2F3VdxRtAXfEUV4loBiSlYFb8zxb-2FHNQJyRYiofiA59UrprgXb-2F4T8-2BjScQ6x-2FGuGfwlfX95tYo7BnP3pifg47AuyFn6bgKoORqVpXP5dSPe-2BEacAfFS2IL4O30cGqGyfYvmzz7wfdlqvCpUuCr0ubjHHTH3SAdTcai1yU0n3MSfDIW-2BO8Hl-2FXjibnco-2BUEDEPRU9VrUYQ9GDH3EcXYJMgI6ictnwxQf-2BJKjkbohg2MEz7IeGA4v2ZZYfvhs63ISPExiFIMRdpOnisEXC1tduQvq7D62TzkcLN8jg-3D-3D) or reach out to [their Support team](https://links.sendgrid.com/ls/click?upn=KwDm-2F00viC-2FspcegOjN-2Fcw30CsBJ4-2F2LaV7AZmKTHmz5bCPnpFK9RoAdJJemqtogGsHlreJgViAetdKzqz2pqleAT6peU1-2BxCz8fG0-2Fe9L6TjZoDSLHP4Zs-2F4WXvUHSoxbbqLbSRMEuYux8AHDhBjs58F9k4x2XU4ZaCLDIh5N7tRFmZkV4N-2BoAj2dAw-2FUkqsYd-2BxlwqhLS37Fa4cVH9Ax1ajlLVUikEyGUuov4rJIyrX72C4LNqCTFasqfm7tKjuQA2_-2BHB8d5C343hfLp7ljYtulY2fqSMKQwtzqWjqS5uOkPV1Pb9Jk53KH2lyFBAD0KuUZ6AfrkhU6J-2Bm-2F-2F5lILf6clpx-2FnvmZTNV6L63CDocROLerxiZgtOwGYtFhObfyPdqFfHJV3h5yJdiMxzQ1xG82S3JRnGOKviK1LVbFwHtzPf7GBhAQD-2F3VdxRtAXfEUV4loBiSlYFb8zxb-2FHNQJyRYoFnSxhlbceoGAZsNVUhgmVJcwWL5egdb1XERgcIG1bzOqQOqDf2KYYpiE7UAqC3dKDvPgAGIMOuXppFtw0Y6VZbPIpcSMOmj7DkNYPL9-2FSiC-2BiEfVVuGwnoGQ49JPaVX9YBEzhwpsx8c7uFkZ7GZuIkDKYAuvKGGO5pqQUtl-2FocNPFGxO0nvg-2F-2Fs-2BCFKzTQen8eNn89NIKAwBqEYSgA5Z4BW-2FAsjGVQHA4Ew7Vqn4drZrH6B1cQhl6wWnut14zZGg-3D-3D).

## Recommended MinistryPlatform Configuration

-   Server: smtp.sendgrid.net
-   User Name: apikey
-   Password: <api key> (see [Create an API Key for SendGrid](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/sendgrid/create-an-api-key-for-sendgrid))
-   Port: 587
-   SSL/TLS: Optional. MinistryPlatform only uses the SMTP protocol, not TLS.

Important: When you set up your SendGrid account, you'll select a dedicated or shared IP address. For more on this difference, see [this post](https://sendgrid.com/en-us/blog/shared-and-dedicated-ips-which-should-you-choose). While a shared IP address is less expensive, beware that you also share a sending reputation. This matters because a bad sending reputation means Internet Service Providers are more likely to block your emails. Basically, anyone using a shared IP address can ruin the sending reputation of anyone else using that IP address, which could mean your church's emails won't reach your people. If possible, use a dedicated IP address.

Need help configuring SendGrid in MinistryPlatform? Send Support an [API Key](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/sendgrid/create-an-api-key-for-sendgrid), and we'll configure the various email subsystems in MinistryPlatform.

Related concepts  

-   [Platform Integration for SendGrid](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/sendgrid/platform-integration-for-sendgrid)
-   [Domain Authentication in SendGrid](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/sendgrid/domain-authentication-in-sendgrid)

Related tasks  

-   [Create an API Key for SendGrid](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/sendgrid/create-an-api-key-for-sendgrid)

Related reference  

-   [SendGrid Troubleshooting](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/sendgrid/sendgrid-troubleshooting)
-   [Domains/Accounts](https://help.acst.com/en/ministryplatform/help-topics/platform/advanced-users/system-administration/domainsaccounts)

## Pages in this section

- [Create an API Key for SendGrid](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/sendgrid/create-an-api-key-for-sendgrid)
- [Platform Integration for SendGrid](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/sendgrid/platform-integration-for-sendgrid)
- [Domain Authentication in SendGrid](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/sendgrid/domain-authentication-in-sendgrid) — Background information on how email works and the importance of Domain Authentication to help send your Messages.
- [SendGrid Troubleshooting](https://help.acst.com/en/ministryplatform/help-topics/platform/communications/sendgrid/sendgrid-troubleshooting)
