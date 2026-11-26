# MedCore Enterprise — Hospital Management System (HMS)

A modern, enterprise-level **Hospital Management System (HMS)** healthcare dashboard built with **HTML5, CSS3, and Vanilla JavaScript**. Designed with a clean clinical white aesthetic, soft blue and teal accents, interactive SVG telemetry charts, and complete local-storage state persistence.

---

## Key Features & Modules (9 Complete Pages)

1. **Executive Healthcare Dashboard**
   - Real-time KPI summary cards (Total Patients, Available Doctors, Today's Appointments, Total Collected Revenue).
   - Interactive SVG Patient Admissions & Outpatient Visits Bar Chart (6-Month & Weekly toggle).
   - Department Bed Occupancy overview with color-coded progress bars.
   - Recent Appointments table with 1-click completion & on-duty specialist directory.

2. **Patients Management & Clinical Profile**
   - Full CRUD operations (Register, Edit, Delete, View Detailed Profile).
   - Instant live search, department filter, status filter, multi-column sorting, and pagination.
   - Comprehensive Patient Clinical Profile card displaying live vitals (Blood Pressure, Heart Rate, Body Temperature, SpO2), allergies, chronic conditions, and medical history.

3. **Doctors & Specialists Directory**
   - Specialist cards with availability badges (`Available`, `In Surgery`, `On Leave`), ratings, consultation fees, and working schedule pills.
   - Dedicated Doctor Profile modal with upcoming appointments and direct 1-click appointment booking.

4. **Appointments & Interactive Calendar**
   - Interactive monthly calendar widget with appointment indicators per day and date filtering.
   - Real-time appointment status workflow (`Pending`, `Confirmed`, `Completed`, `Cancelled`) and filtering by Doctor or Department.

5. **Hospital Departments**
   - Card-based clinical department layout showing Head of Department, ward location, bed occupancy progress bars, registered patient count, and assigned specialists.

6. **Electronic Medical Records (EMR)**
   - Complete clinical records table covering diagnoses, prescribed medications (Rx), laboratory & imaging results, and physician notes.

7. **Billing & Payments**
   - Financial KPI summary cards (Paid Revenue, Pending Insurance Claims, Overdue Balances).
   - Invoice management with 1-click `Mark Paid` action, insurance method tracking, and invoice generation.

8. **Staff Management**
   - Hospital workforce directory for nurses, clinical pharmacists, lab technologists, and administrative staff with shift assignments and account status.

9. **Platform Settings**
   - Tabbed configuration for Hospital Information, User Profile, System Preferences (including **Clinical Light** and **Night-Shift Dark Mode**), and Account Security.

---

## Tech Stack
- **HTML5** (Semantic layout, accessible modals, ARIA attributes)
- **CSS3** (Custom Design System properties, responsive CSS Grid/Flexbox, dark mode theme)
- **Vanilla JavaScript (ES6+)** (Zero external dependencies, state persistence via `localStorage`, dynamic SVG chart rendering)

---

## Running Locally

Simply open `index.html` in any modern browser or serve the directory with a local static server:

```bash
python -m http.server 8123
```
Then open `http://localhost:8123` in your browser.
