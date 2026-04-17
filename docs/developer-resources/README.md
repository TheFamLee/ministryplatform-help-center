---
title: "Developer Resources"
description: "Reference documentation for building integrations and custom applications on MinistryPlatform, covering the REST API, OAuth 2.0 authentication, the .NET API Wrapper, Swagger UI, data-driven report subscriptions, sandbox environments, and community-contributed SDKs."
section: "developer-resources"
path: "docs/developer-resources"
type: "section-index"
page_count: 12
source: MinistryPlatform Help Center (ACS Technologies)
---

# Developer Resources

MinistryPlatform exposes a full-featured developer surface built on industry standards. The REST API gives any language access to every table and stored procedure in the platform using standard HTTP verbs and JSON responses, secured through OAuth 2.0 Client Credentials. A built-in Swagger UI lets developers prototype queries live against their own data without writing a line of code, while a .NET NuGet wrapper (ThinkMinistry.RESTAPIWrapper) abstracts OAuth entirely for C#/ASP.NET teams. The platform's underlying SQL Server database structure maps directly to the API, so knowledge of pages, views, and table relationships transfers seamlessly to API work.

For AI agents building MP integrations: every REST call targets a named table (e.g., `tables/contacts`, `tables/donations`, `tables/events`) using OData-style query parameters (`$Filter`, `$Select`, `$OrderBy`, `$Top`, `$Skip`, `$GroupBy`, `$Distinct`). Responses are JSON arrays. Authentication is always a Bearer token obtained from the OAuth discovery endpoint at `https://{domain}/ministryplatformapi/oauth/.well-known/openid-configuration`. API Clients are configured in Administration > API Clients with a Client ID, Client Secret, and a designated Client User whose security roles govern all access through that client.

## Key concepts

- **REST API base URL** — Exposed at `https://{your platform domain}/ministryplatformapi`. All table CRUD operations, stored procedure calls, file uploads, messaging, and user single sign-on flow through this root.
- **OAuth 2.0 / Client Credentials** — Recommended workflow for 99% of integrations. Client ID and Client Secret from an API Client record are exchanged at the discovery endpoint for a Bearer token. No username or password needs to be stored. The token is passed in the `Authorization` header of every subsequent request.
- **OAuth discovery endpoint** — `https://{domain}/ministryplatformapi/oauth/.well-known/openid-configuration`. Returns supported endpoints, scopes, and response types. Required reading before implementing any auth flow.
- **Tables endpoint** — `GET/POST/PUT/DELETE tables/{tableName}`. Mirrors the MP database schema. Supports filtering (`$Filter=Last_Name='Smith'`), field selection (`$Select=Contacts.*, Household_ID_Table.Household_Name`), pagination (`$Top`, `$Skip`), ordering, grouping, and distinct queries. All standard SQL WHERE-clause logic is accepted in `$Filter`.
- **HTTP verbs** — GET (read), POST (create or bulk-read via `/get`), PUT (update), DELETE (single record) or `POST tables/{table}/delete` (bulk delete with `{"Ids": [...], "User": 96}`).
- **Nested record creation** — POST payloads support nested JSON objects on foreign-key fields. MP resolves relationships bottom-up: the deepest object is created first and its new primary key is injected into the parent.
- **Security roles and the API** — Access through a Client Credentials token is governed by the security roles of the designated Client User. If a user has access to a Platform page, they also have access to the underlying table through the API. Stored procedures require a security role with explicit API Procedure permissions.
- **API Clients** — Configured in Administration > API Clients. Best practice: create one API Client and one dedicated API User per integration so the Audit Log distinguishes changes made by each application.
- **Swagger UI** — Available at `https://{domain}/ministryplatformapi/swagger`. Authenticates via the same OAuth flow and exposes all endpoints interactively. Ideal for exploring the schema and prototyping queries before coding.
- **$User keyword** — Appended to POST or PUT query strings (`?$User=96`) to attribute a record creation or update to a specific MP user rather than the API Client's default user.
- **Stored procedures / API Procedures** — Custom SQL stored procedures registered in System Setup > API Procedures and exposed through the REST API. Security roles control which clients can call which procedures.
- **Audit log integration** — All API writes are tracked in MP's Audit Log. Using a uniquely named API Client per integration allows administrators to trace exactly which integration made each change, which is critical for data quality and debugging.
- **dp_Created / dp_Updated virtual joins** — Append `dp_Created.*` or `dp_Updated.*` to a `$Select` clause to retrieve audit log creation or last-update metadata alongside any record.
- **Data-Driven Subscriptions (SSRS)** — Enterprise SQL Server Reporting Services feature that lets developers write parameterized queries to deliver personalized report instances to dynamic recipient lists on a schedule, without manual intervention.

## Pages

### API fundamentals and authentication

- [Developer Resources overview](developer-resources.md) — Top-level orientation: OAuth, REST API, Swagger, API Wrapper, Platform Extension, and Professional Services contacts.
- [OAuth 2.0](developer-resources/oauth-2.0.md) — Supported workflows (Client Credentials, Implicit Grant, Authorization Code, Resource Owner), discovery URL format, STS provider and consumer roles, and external login providers (Facebook, Google).
- [Giving Developers Access](developer-resources/giving-developers-access.md) — How to create API Client records, create per-integration API Users, assign security roles, and grant page permissions; covers OAuth credentials needed for Swagger access.

### Querying and manipulating data

- [REST API](developer-resources/rest-api.md) — API URL format, HTTP verb semantics, security role enforcement, stored procedure configuration, JSON response format, and endpoint category overview (tables, procedures, files, communications, users, tasks).
- [Tables](developer-resources/rest-api/tables.md) — Full reference for the Tables endpoint: GET (single record, filtered list, field selection, joins, pagination, grouping, distinct, audit fields, file GUID), POST (create single, batch, nested, dependent-record inversion), PUT (update single, batch, nested), DELETE (single, bulk via POST).
- [Swagger UI](developer-resources/swagger-ui.md) — Step-by-step guide to accessing the Swagger interface, authorizing with OAuth, running first queries (list tables, filter events), and interpreting JSON responses.

### SDKs and community wrappers

- [API Wrapper](developer-resources/api-wrapper.md) — Official .NET NuGet package (`ThinkMinistry.RESTAPIWrapper`): creating an API Client, installing and configuring the package, reading data with `APIQueryRequest`, casting to strongly-typed POCOs, updating with `PutRecord`, creating with `PostRecord`, and a link to the GitHub sample app.
- [Community Resources](developer-resources/community-resources.md) — Community-contributed resources: unofficial PHP wrapper (Grace Community Church, GitHub), unofficial REST API documentation (Faith Chapel, GitHub).

### Environment and deployment

- [Deployment Options](developer-resources/deployment-options.md) — Sandbox Systems (side-by-side in the production domain, no MobileTools), Beta Systems (separate domain, supports all cloud apps), Sandbox Deployments (synchronized with production, two data refreshes/year), and Development Deployments (staggered beta-then-production for teams with extensive custom development).

### Reporting and subscriptions

- [Data-Driven Subscriptions](developer-resources/data-driven-subscriptions.md) — Enterprise SSRS feature for parameterized, scheduled report delivery to dynamic recipient lists; useful for automating staff notifications (e.g., incomplete tasks, mission trip registrations) without manual report runs.

### Working with third parties and FAQs

- [Third-Party Developers](developer-resources/third-party-developers.md) — Checklist for evaluating and onboarding third-party developers: sandbox access, SQL Server expertise, API familiarity, stored procedure ownership, deployment planning, and data access scope.
- [Development FAQ](developer-resources/development-faq.md) — Common questions: which data is accessible (all tables and custom fields), supported languages (any REST-capable language), direct database access policy (strongly discouraged even for self-hosted), available documentation, sandbox setup pointers.

## Typical developer workflows

**Bootstrap a new integration**
1. Create an API Client record (Administration > API Clients) with a unique Client ID, Client Secret, and a dedicated API User.
2. Retrieve a Bearer token from the OAuth discovery endpoint using Client Credentials.
3. Call `GET tables/` to enumerate accessible tables and confirm permissions.
4. Use Swagger UI to prototype `$Filter` and `$Select` queries before implementing in code.

**Read data with the .NET wrapper**
Install `ThinkMinistry.RESTAPIWrapper` via NuGet, configure `customer.config` with OAuth base address and service address, build an `APIQueryRequest` with table name and filter, call `apiClient.GetCollection(query)`, and optionally cast results with `DynamicListToType<T>`.

**Create nested records**
POST to `tables/{parent}` with a JSON body where foreign-key fields contain nested objects. For dependent relationships (e.g., participant requires a contact), invert the nesting so the deepest dependency is the outermost key in the payload.

**Attribute writes to a specific user**
Append `?$User={userId}` to any POST or PUT call to record the action under that MP user in the Audit Log instead of the API Client's default user.

**Set up a development environment**
Request a Sandbox or Beta system through Deployment Services. Sandbox systems share the production domain in a side-by-side folder; Beta systems use a separate domain and are required for Development Deployments that receive MP releases ahead of production.

## Related sections

The customizations documentation (within the platform help topics) covers Platform Extension in depth: adding pages and sub-pages, writing SQL views for read-only pages, system lookups, table lookup conventions, and the full SQL and Databases reference — all of which are prerequisites for meaningful API work. The integrations section describes pre-built connectors to third-party services that use the same OAuth and REST API surface described here. The widgets and portal documentation explains how Connect Suite pages consume the API on the public-facing side, providing practical examples of real Client Credentials flows.
