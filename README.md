# BRUTTFORCE

**A workforce-management platform by Aarvith**

BRUTTFORCE is a workforce-management SaaS product being developed to
help manpower-supply businesses coordinate workers, site assignments,
attendance, leave, transport, and operational reporting.

The initial implementation is being shaped around a manpower-supply
workflow supporting workers deployed to shipyards in Singapore. The
platform is designed to reduce spreadsheet-heavy administration and make
workforce operations easier to monitor through role-based dashboards.

> **Project status:** In development. This repository may contain
> implemented frontend screens alongside workflows and integrations that
> are still under development. Do not treat planned features as
> production-ready until they have been implemented and tested.

------------------------------------------------------------------------

## Table of contents

-   [Project goals](#project-goals)
-   [Core workflow](#core-workflow)
-   [Dashboard roles](#dashboard-roles)
-   [Feature scope](#feature-scope)
-   [Technology stack](#technology-stack)
-   [Architecture](#architecture)
-   [Repository structure](#repository-structure)
-   [Getting started](#getting-started)
-   [Environment configuration](#environment-configuration)
-   [Security principles](#security-principles)
-   [Development status](#development-status)
-   [Testing and quality checks](#testing-and-quality-checks)
-   [Roadmap](#roadmap)
-   [Contributing](#contributing)

------------------------------------------------------------------------

## Project goals

BRUTTFORCE aims to:

-   Centralise employee and workforce records.
-   Organise workers by company, site, supervisor, and deployment.
-   Make attendance capture and verification easier.
-   Highlight missing or inconsistent attendance scans.
-   Support leave requests and review workflows.
-   Improve visibility into shifts, transport, tasks, and site activity.
-   Provide operational reports and traceable correction history.
-   Enforce access according to a user's role and assigned sites.

The product prioritises reliable core workforce operations, secure data
handling, and practical automation.

## Core workflow

The initial operational context follows this flow:

``` text
Dormitory
   |
Company Transport
   |
Shipyard Entry
   |
Work Shift
   |
Shipyard Exit
   |
Return Transport
   |
Dormitory
```

The intended digital attendance workflow is:

``` text
Attendance Source / QR Scan
           |
           v
   Attendance Event Capture
           |
           v
   Server-side Validation
           |
           v
 Attendance Verification
           |
     +-----+------+
     |            |
     v            v
 Verified       Exception
     |            |
     v            v
 Attendance    Review / Correction
 Records           |
     |             |
     +------+------+
            |
            v
     Operational Reports
```

Where shipyard attendance exports are used, files such as Excel or CSV
may be imported and checked against worker and deployment records. Any
external portal or API integration must be confirmed before being
described as active.

## Dashboard roles

The broader product is planned to support multiple role-specific
dashboards. The current development focus includes:

### Site Manager

Designed for site-level operations, with access limited to assigned
sites and workers.

Planned and/or developed areas include:

-   Site overview
-   Individual worker QR scanning
-   Scan confirmation and scan results
-   Scan history
-   Assigned workers and worker details
-   Worker attendance logs
-   Daily and monthly attendance
-   Issue reporting
-   Assigned tasks and task progress
-   Evidence submission
-   Site transport
-   Shift and deployment information
-   Site attendance and activity reports
-   Notifications

### Supervisor

Designed to help supervisors manage their assigned workers and site
operations.

Planned areas include:

-   Supervisor overview
-   Assigned workers and worker details
-   Daily attendance and attendance history
-   Missing-scan alerts
-   Leave requests and request details
-   Leave review actions, subject to configured permissions
-   Notifications
-   Supervisor profile

### Other roles

Additional dashboards and administrative capabilities belong to the
wider product scope. Their exact screens, permissions, and
implementation status should be documented as they are finalised.

**Important:** Hiding a screen or button in the frontend is not
sufficient access control. Permissions must also be enforced by the
backend.

## Feature scope

  -----------------------------------------------------------------------
  Module                              Purpose
  ----------------------------------- -----------------------------------
  Employee management                 Maintain worker profiles and
                                      employment-related records

  Site and deployment management      Associate workers with approved
                                      sites, shifts, and supervisors

  QR attendance                       Capture attendance events using an
                                      individual worker QR identity

  Attendance verification             Validate events and identify
                                      missing, duplicate, or inconsistent
                                      scans

  Leave management                    Submit and review leave requests
                                      according to permissions

  Transport and shifts                Provide visibility into transport
                                      and deployment arrangements

  Tasks and evidence                  Track assigned site tasks and
                                      related evidence

  Notifications                       Surface relevant updates and
                                      operational exceptions

  Reports                             Provide site-level attendance and
                                      activity summaries

  Audit trail                         Record important actions and
                                      authorised corrections
  -----------------------------------------------------------------------

Feature availability depends on implementation and testing status.

## Technology stack

The intended technology stack is:

  Layer                           Technology
  ------------------------------- ------------------------------------
  Frontend                        React, Vite, TypeScript
  Styling                         Tailwind CSS
  Routing                         React Router
  Icons                           Lucide React
  Backend API                     Python FastAPI
  Database                        Turso (libSQL / SQLite-compatible)
  Authentication                  Firebase Authentication
  Backend identity verification   Firebase Admin SDK
  Optional file storage           Cloudinary
  Optional maps                   Google Maps API

The frontend should communicate with the database through the FastAPI
backend. It must not connect directly to Turso.

## Architecture

``` text
User
 |
 v
React + Vite Frontend
 |
 | Firebase ID token
 v
FastAPI Backend
 |
 +--> Verify Firebase identity
 |
 +--> Resolve application user, organisation,
 |    role, permissions, and site assignments
 |
 +--> Enforce authorisation rules
 |
 v
Turso Database
```

The backend is responsible for:

1.  Verifying the Firebase ID token.
2.  Resolving the Firebase UID to an application user.
3.  Loading the user's organisation, role, permissions, and site
    assignments.
4.  Enforcing organisation-level and site-level access.
5.  Validating attendance and QR events.
6.  Writing operational records and audit events.
7.  Returning only data the authenticated user is authorised to access.

## Repository structure

The exact structure may vary as development progresses. A typical layout
is:

``` text
BRUTTFORCE/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── types/
│   │   └── ...
│   ├── public/
│   ├── package.json
│   └── vite.config.ts
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── ...
│   ├── tests/
│   └── requirements.txt
│
├── database/
│   └── migrations/
│
├── docs/
├── .env.example
├── .gitignore
└── README.md
```

Update this section to match the actual repository folders. Do not
create empty folders just to match this example.

## Getting started

### Prerequisites

Install the tools required by the parts of the project you intend to
run:

-   Node.js and npm
-   Python (compatible with the backend dependencies)
-   Access to the project's Firebase configuration
-   Access to a configured Turso database for backend integration

### Frontend

From the frontend project directory:

``` bash
npm install
npm run dev
```

To create a production build:

``` bash
npm run build
```

Run the available frontend checks using the scripts defined in
`package.json`, for example:

``` bash
npm run lint
npm test
```

Only run commands that are actually defined in the repository's
`package.json`.

### Backend

From the backend project directory, create and activate a virtual
environment, then install the dependencies listed by the project:

``` bash
python -m venv .venv
```

Windows PowerShell:

``` powershell
.venv\Scripts\Activate.ps1
```

macOS / Linux:

``` bash
source .venv/bin/activate
```

Install dependencies:

``` bash
pip install -r requirements.txt
```

Start the FastAPI application using the actual application module
configured in the repository. For example, if the entry point is
`app.main:app`:

``` bash
uvicorn app.main:app --reload
```

The example entry point may need to be adjusted to match the actual
backend structure.

## Environment configuration

Create local environment files from the project's example files, where
provided. Never commit real credentials.

Typical configuration categories may include:

### Frontend

``` env
VITE_API_BASE_URL=
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_APP_ID=
```

### Backend

``` env
TURSO_DATABASE_URL=
TURSO_AUTH_TOKEN=
FIREBASE_PROJECT_ID=
FIREBASE_CREDENTIALS_PATH=
```

Use the exact variable names expected by the application code. These
names are examples, not a guarantee that every variable is already wired
into the project.

Do not put private service-account keys, database tokens, passwords, or
other secrets in frontend variables or source control.

## Security principles

Security is a core requirement for a workforce-management system.

-   Enforce authentication and authorisation on the backend.
-   Resolve roles and permissions from trusted application records, not
    from frontend values.
-   Enforce organisation and site boundaries on every relevant API
    request.
-   Restrict sensitive employee and compensation information to
    explicitly authorised roles.
-   Store QR token hashes rather than raw reusable QR secrets.
-   Do not place personal information in QR codes.
-   Validate QR status, worker assignment, site, shift, and
    duplicate-event rules on the server.
-   Use server-side timestamps for authoritative attendance events.
-   Preserve original scan events; handle corrections through an
    authorised, auditable workflow.
-   Validate uploaded file type and size on the backend.
-   Keep secrets in environment variables or an approved secret manager.
-   Maintain audit logs for sensitive actions.
-   Configure backups and periodically test restoration.

These are design requirements. Each item must be verified in the running
implementation before the system is deployed.

## Development status

BRUTTFORCE is being developed in phases. The status below should be
updated whenever a phase is reviewed and accepted.

  -----------------------------------------------------------------------
  Area                                Status
  ----------------------------------- -----------------------------------
  Project foundation and architecture Established; verify against current
                                      code

  Site Manager non-QR frontend        Reported implemented; build and
  screens                             test results should be rechecked

  Site Manager QR workflow            Separate implementation and
                                      validation work required

  Supervisor dashboard                Planned development scope

  Firebase-to-application-user        Backend integration work required
  mapping                             

  FastAPI business APIs               Under development

  Turso integration                   Must be verified against the
                                      configured Turso database

  End-to-end attendance verification  Must be tested

  Production security and deployment  Not complete until formally tested
                                      and approved
  -----------------------------------------------------------------------

A successful frontend build or a local SQLite schema test does not, by
itself, prove that Firebase authentication, live Turso connectivity,
backend authorisation, or end-to-end attendance workflows are
production-ready.

## Testing and quality checks

Before a release, verify at minimum:

-   Frontend production build succeeds.
-   Linting and automated tests pass.
-   Backend unit and API tests pass.
-   Firebase tokens are verified by the backend.
-   Unknown or unassigned users are denied access.
-   Cross-organisation and cross-site data access is blocked.
-   QR scans are validated server-side.
-   Duplicate, invalid, revoked, and wrong-site scans are handled
    correctly.
-   Attendance corrections require appropriate permission and are
    audited.
-   Leave decisions follow the configured permission rules.
-   Sensitive data is not exposed to unauthorised roles.
-   Database backup and restore procedures work.
-   Main workflows are tested end to end in a staging environment.

Record the test date, environment, result, and unresolved defects for
each release.

## Roadmap

The development roadmap includes:

1.  Complete the approved Site Manager experience.
2.  Implement and validate the QR attendance workflow.
3.  Complete the Supervisor experience and permission rules.
4.  Connect Firebase authentication to backend user and role records.
5.  Implement FastAPI services and Turso persistence.
6.  Complete attendance verification, exception handling, and audit
    history.
7.  Validate reports, leave workflows, uploads, and integrations in
    scope.
8.  Perform security, integration, and end-to-end testing.
9.  Deploy to an agreed environment and prepare user documentation.
10. Plan additional dashboards and SaaS capabilities based on confirmed
    requirements.

## Contributing

For team development:

1.  Work on a separate Git branch for each feature or fix.
2.  Pull the latest approved changes before starting.
3.  Keep frontend, backend, and database changes coordinated.
4.  Do not commit `.env` files, credentials, build output, or dependency
    folders.
5.  Add or update tests when changing business logic.
6.  Open a pull request and describe the changes and test results.
7.  Do not merge changes that weaken authentication, authorisation, or
    tenant isolation.

Suggested branch names:

``` text
feature/site-manager-attendance
feature/qr-validation
feature/supervisor-dashboard
feature/leave-workflow
fix/role-permission-check
```

------------------------------------------------------------------------

## Project identity

**BRUTTFORCE**\
*A workforce-management SaaS product by Aarvith.*

Designed to bring workforce records, site operations, and attendance
workflows into one organised platform.
