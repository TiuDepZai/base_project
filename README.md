# Employee Time Tracking & Payroll Integration System

## 📌 Overview
The **Employee Time Tracking System** is a full-stack web application that helps organizations:
- Track employee work hours via clock-in/clock-out
- Manage leave requests and balances
- Calculate overtime automatically
- Generate monthly payroll and attendance reports

This project ensures **efficient time management** and **seamless payroll integration**, providing both employees and managers with an intuitive, role-based interface.

---

## ✨ Features
- **User Authentication & Roles**
  - Secure registration and login with JWT authentication
  - Role-based access control for Employees and Managers

- **Clock-In/Clock-Out**
  - Manual and automatic time tracking
  - Correction requests for missed clock-ins/outs
  - Syncs clock data with payroll module

- **Overtime Management**
  - Auto-calculation based on configurable rules
  - Overtime summaries for employees
  - Overtime included in payroll calculations

- **Leave Management**
  - Submit and approve/reject leave requests
  - Email notifications for approvals/rejections
  - Monthly leave summary reports

- **Reporting**
  - Export reports to PDF/Excel
  - Summary and detailed views
  - Automated monthly payroll report emails

---

## 🛠 Tech Stack
**Frontend:**  
- React.js (UI rendering & state management)
- Axios (API requests)
- TailwindCSS / Bootstrap (UI styling)

**Backend:**  
- Node.js + Express (REST API)
- MongoDB + Mongoose (Database)
- JSON Web Tokens (Authentication)
- Bcrypt (Password hashing)

**Other Tools:**  
- AWS EC2/S3 (Deployment & file storage)
- CI/CD with GitHub Actions
- Nodemailer (Email notifications)
- pdfkit / exceljs (Report generation)

---

## 📂 Project Structure
```
project-root/
│── backend/ # Express API & business logic
│ ├── controllers/ # Route handlers
│ ├── models/ # Mongoose schemas
│ ├── routes/ # API route definitions
│ ├── middleware/ # Auth & validation middleware
│
│── frontend/ # React app
│ ├── src/components/ # Reusable UI components
│ ├── src/pages/ # Page views
│
└── README.md
```
---

## Prerequisite:
**Please install the following software and create account in following web tools**

* **Nodejs** [https://nodejs.org/en](https://nodejs.org/en)
* **Git** [https://git-scm.com/](https://git-scm.com/)
* **VS code editor** [https://code.visualstudio.com/](https://code.visualstudio.com/)
* **MongoDB Account** [https://account.mongodb.com/account/login](https://account.mongodb.com/account/login)
* **GitHub Account** [https://github.com/signup?source=login](https://github.com/signup?source=login)
**Jira** [https://nguyenduong1.atlassian.net/jira/software/projects/TTAPS/list?filter=type+%3D+%2710068%27&hideDone=true&atlOrigin=eyJpIjoiZTJiMDMyMzllZTcxNDQ0MWFmNzk1YjUxYjc3NmUwYTEiLCJwIjoiaiJ9]
---
