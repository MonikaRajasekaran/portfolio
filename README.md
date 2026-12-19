# 🏥 ClinicOS — Multi-Clinic Healthcare Operations & Management Platform

<p align="center">
  **A Secure, Multi-Tenant SaaS Platform for Modern Healthcare Management**
</p>

<p align="center">
  <a href="https://hospital-management-c8hn.vercel.app/">🚀 Live Demo</a>
</p>

ClinicOS is a comprehensive healthcare management platform designed to manage multiple clinics and healthcare networks from a single centralized system.

Unlike a traditional appointment booking application, ClinicOS provides an integrated ecosystem for managing clinical operations, patients, doctors, staff, pharmacy inventory, laboratory workflows, billing, financial records, and reporting.

The platform follows a **multi-tenant SaaS architecture**, ensuring that each clinic operates independently while platform administrators maintain centralized control.

---

## 🚀 Live Demo

**Application:** https://hospital-management-c8hn.vercel.app/

### Demo Login Credentials

The following demo accounts represent different platform roles.

| Email | Role |
|---|---|
| admin@clinicos.demo | Super Admin |
| ravi.menon@sunrise.demo | Clinic Owner |
| kavya.rao@sunrise.demo | Doctor |
| meera.desk@sunrise.demo | Receptionist |
| anil.lab@sunrise.demo | Lab Technician |
| imran.pharma@sunrise.demo | Pharmacist |
| lata.accounts@sunrise.demo | Accountant |

*Use the configured demo password for these accounts. Do not use production credentials in a public README.*

---

## 💡 Core Concept

ClinicOS is built around a centralized platform where one platform owner can manage multiple independent clinics.

Each clinic operates as an isolated tenant with its own:

- Patients and medical records
- Doctors and healthcare staff
- Branches and departments
- Appointments and consultations
- Prescriptions and treatment records
- Pharmacy inventory and sales
- Laboratory orders and reports
- Billing and financial transactions
- Notifications and audit logs

The architecture ensures that clinic data remains isolated and accessible only to authorized users.

---

## 👥 Role-Based Access Control

ClinicOS provides role-based access control (RBAC) to ensure that every user can access only the features and information relevant to their responsibilities.

| Role | Responsibilities |
|---|---|
| Super Admin | Manage clinics, licences, payments and platform-wide reports |
| Clinic Owner | Manage clinic operations, staff, branches and financial activities |
| Doctor | Manage consultations, prescriptions and laboratory orders |
| Receptionist | Register patients and manage appointments |
| Lab Technician | Process laboratory orders and manage test results |
| Pharmacist | Manage medicines, inventory and pharmacy sales |
| Accountant | Manage invoices, payments, refunds and financial reports |
| Patient | Access approved patient portal features |

---

## 🔄 End-to-End Healthcare Workflow

A typical clinic workflow follows these steps:

1. **Patient Registration:** Register new patients and maintain their records.
2. **Appointment Management:** Receptionists create and manage patient appointments.
3. **Doctor Consultation:** Doctors review patient details and record consultation information.
4. **Prescription Management:** Doctors create prescriptions and assign laboratory tests.
5. **Pharmacy Operations:** Pharmacists dispense prescribed medicines and update inventory.
6. **Laboratory Management:** Lab technicians process test orders, record results and generate reports.
7. **Billing & Payments:** Generate invoices, record payments, process refunds and manage financial transactions.
8. **Reporting & Analytics:** Clinic owners monitor operational performance, financial activity and audit records.

---

## ✨ Key Features & Modules

### 1. Clinic & Platform Management
- Multi-clinic tenant management
- Branch management
- Staff and role management
- Clinic licence management
- Platform-wide reporting

### 2. Patient Management
- Patient registration and profiles
- Patient medical records
- Appointment history
- Consultation records
- Prescription history

### 3. Appointment Management
- Appointment scheduling
- Appointment approval and management
- Doctor assignment
- Appointment status tracking

### 4. Clinical Operations
- Doctor consultations
- Prescription creation
- Laboratory test requests
- Patient treatment records

### 5. Pharmacy Management
- Medicine catalogue
- Batch and stock management
- Supplier and purchase management
- Pharmacy point of sale (POS)
- Medicine dispensing
- Inventory tracking

### 6. Laboratory Management
- Laboratory test catalogue
- Test order management
- Sample processing
- Test result entry
- Laboratory report generation

### 7. Billing & Financial Management
- Invoice generation
- Payment tracking
- Refund management
- Credit notes
- Tax management
- Revenue and collection reports
- Expense tracking

### 8. Reporting & Analytics
- Clinic performance reports
- Branch-wise performance
- Revenue and collection reports
- Financial summaries
- CSV and PDF exports

### 9. Patient Portal
- Approved patient account access
- Appointment information
- Prescription access
- Laboratory report access

### 10. Security & Compliance
- Role-based authorization
- Tenant-level data isolation
- Audit trails
- Document access logs
- Private file storage
- Data retention controls

---

## 🏗️ Technical Architecture

### Frontend
- Next.js 15
- React 19
- TypeScript
- Tailwind CSS

### Backend & Database
- Supabase
- PostgreSQL
- Supabase Auth
- Supabase Edge Functions

### Security
- PostgreSQL Row Level Security (RLS)
- Multi-tenant data isolation
- Role-based access control
- Private Supabase Storage

### Automation & Documents
- PDF generation for invoices, prescriptions, receipts and reports
- Scheduled jobs
- Supabase Edge Functions

### Testing
- Vitest
- Playwright

### Deployment
- Vercel

---

## 🔐 Security Architecture

Security is a core part of ClinicOS.

The platform implements database-level tenant isolation using PostgreSQL Row Level Security (RLS).

**Key security principles:**

- Every clinic-owned record is associated with a `tenant_id`.
- Database policies restrict access to records belonging to the authorized tenant.
- Role-based permissions control access to different application modules.
- Private Supabase Storage protects sensitive documents.
- Audit logs help track important operational activities.
- Database-level policies provide an additional security boundary beyond frontend restrictions.

The browser is not trusted to enforce tenant isolation. Authorization is enforced at the database level.

---

## 🧩 System Architecture Overview

```mermaid
flowchart TD
    A[ClinicOS Platform] --> B[Super Admin]
    A --> C[Clinic Tenant A]
    A --> D[Clinic Tenant B]

    C --> E[Clinic Owner]
    C --> F[Doctor]
    C --> G[Receptionist]
    C --> H[Pharmacist]
    C --> I[Lab Technician]
    C --> J[Accountant]

    D --> K[Independent Clinic Operations]

    E --> L[Next.js Application]
    F --> L
    G --> L
    H --> L
    I --> L
    J --> L

    L --> M[Supabase Auth]
    L --> N[PostgreSQL Database]
    L --> O[Private Storage]

    N --> P[Row Level Security]
```

---

## 📂 Project Highlights

ClinicOS demonstrates practical implementation of:

- Multi-tenant SaaS application architecture
- Role-based access control
- Secure authentication and authorization
- PostgreSQL database design
- Row Level Security policies
- Healthcare workflow management
- Inventory and pharmacy operations
- Laboratory workflow management
- Financial and billing operations
- PDF and CSV document generation
- Automated backend processes
- Frontend and end-to-end testing

---

## 🛠️ Getting Started

### Prerequisites

- Node.js
- npm
- Supabase account
- Git

### Installation

**1. Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**2. Navigate to the project directory**

```bash
cd hospital-management
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env.local` file in the project root and configure the required Supabase credentials.

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Add any additional environment variables required by your application.

**5. Start the development server**

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

---

## 🧪 Testing

Run unit tests using Vitest:

```bash
npx vitest
```

Run end-to-end tests using Playwright:

```bash
npx playwright test
```

---

## 🌟 Project Vision

ClinicOS aims to simplify healthcare administration by bringing clinical, operational and financial workflows together in one secure platform.

Its multi-tenant architecture makes it suitable for independent clinics as well as healthcare networks managing multiple branches.

**Built to demonstrate scalable SaaS architecture, secure healthcare workflows and modern full-stack application development.**

---

## 👩‍💻 Developer

Developed as a full-stack healthcare management platform using Next.js, React, TypeScript, PostgreSQL and Supabase.

**Live Application:** https://hospital-management-c8hn.vercel.app/

