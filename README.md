# QMIS School ERP

Role-based school management platform for **Queen Mira International School** (Madurai, India): admissions, academics, HR and payroll, finance, transport, security and audit in one system. The production ERP serves **800+ users across 27 roles**.

This repository is the **frontend of the production ERP** (React SPA running on demo data). The production backend (Python, PostgreSQL) and real school data are kept in private repositories.

**Live demo:** https://erp-qmis.vercel.app  *(demo OTP login: pick a role, enter any 6 digits)*

## What it covers

| Area | Highlights |
| --- | --- |
| Admissions and front office | Enquiry → admission → enrolled student → parent login, gate passes, TC requests |
| Academics | Lesson plans, mark entry with approval chain, timetables, deliverables, star ratings |
| HR and payroll | Recruitment, onboarding, attendance, leave policies, payslips, exit |
| Finance | Fee structure, collections, concessions, ledgers, vouchers, budgets, projections |
| Operations | Transport and live bus tracking, canteen, housekeeping, stationery, IT assets |
| Security and audit | Visitor and incident registers, process and quality audit workflow with RCA and action reports |
| Cross-cutting | Tasks, leave requests, announcements, inbox, escalations, academic calendar |

## My role

- Designed the system architecture, role model and workflows (27 roles, about 870 routes)
- Built the complete UI/UX and React frontend
- Built backend modules in Python and PostgreSQL: chat, form submissions, attendance, payments
- Deployed on AWS (EC2, RDS, S3); new features ship continuously from school feedback

## Tech stack

React 19 · Vite · Tailwind CSS 4 · React Router 7 · ECharts · Leaflet · Playwright e2e tests
Backend (private repo): Python APIs · PostgreSQL · AWS EC2 / RDS / S3

## Run locally

```bash
npm install
npm run dev
```

## Documentation

- [Frontend reference: routes, modules, data per screen](docs/FRONTEND_REFERENCE.md)
- [Backend integration spec](docs/api/BACKEND_INTEGRATION_SPEC.md)
- [UI/UX design spec](docs/superpowers/specs/2026-10-27-production-ui-ux-design.md)
- End-to-end tests: `tests/e2e`

## Related project

**QMIS Daily Staff Reporting (DSR)**: a separate live platform (200+ users) that cut daily reporting from about 2 hours to under 10 minutes.

## License

Apache 2.0
