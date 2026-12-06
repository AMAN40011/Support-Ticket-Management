<img width="851" height="795" alt="image" src="https://github.com/user-attachments/assets/ad0edec9-107c-4c20-8cff-f30700471ed5" /># ResolveX – Support Ticket Management System

<p align="center">
  <strong>A Full Stack Support Ticket Management Application</strong>
  <br />
  Manage support requests, track progress, and resolve issues through a role-based ticket management system.
</p>

---

## 📌 Project Overview

**ResolveX** is a full-stack Support Ticket Management System developed as part of a Full Stack Developer practical assignment.

The application allows users to register, log in, create support tickets, and manage their own requests. Administrators have a dedicated dashboard where they can view all tickets, filter and search requests, and update ticket statuses.

The project focuses on authentication, role-based authorization, database operations, backend validation, and a responsive user interface.

## ✨ Features

### 👤 User Features

- User registration and login.
- Secure authentication using JWT and HTTP-only cookies.
- Personal dashboard with ticket statistics.
- Create support tickets with title, description, and priority.
- View all personal tickets.
- Search and filter tickets.
- View individual ticket details.
- Edit and delete eligible open tickets.
- Logout functionality.

### 🛡️ Administrator Features

- Dedicated administrator dashboard.
- View all support tickets submitted by users.
- Dashboard statistics based on ticket status.
- Search tickets by title.
- Filter tickets by status and priority.
- View complete ticket information.
- View ticket creator details.
- Update ticket status:
  - Open
  - In Progress
  - Resolved

### 🎫 Ticket Management

Each ticket contains:

| Field | Description |
|---|---|
| Title | Ticket title |
| Description | Issue details |
| Priority | Low, Medium, High |
| Status | Open, In Progress, Resolved |
| Created By | User who created the ticket |
| Created At | Automatic creation timestamp |
| Updated At | Automatic update timestamp |

## 🧰 Technology Stack

### Frontend

- **React.js** – Building the user interface.
- **Tailwind CSS** – Styling and responsive layouts.
- **React Router DOM** – Client-side routing.
- **Axios** – API communication.
- **Lucide React** – Interface icons.
- **React Hot Toast** – Success and error notifications.

### Backend

- **Node.js** – JavaScript runtime.
- **Express.js** – Backend API and server.
- **MongoDB** – Database.
- **Mongoose** – Database modelling and operations.
- **JWT** – Authentication.
- **bcrypt** – Password hashing.
- **Cookie Parser** – Handling authentication cookies.

## 🏗️ Project Structure

```text
Ticket Management/
│
├── Backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── userController.js
│   │   └── ticketController.js
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── adminMiddleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   └── Ticket.js
│   │
│   ├── routes/
│   │   ├── user.js
│   │   └── ticket.js
│   │
│   ├── server.js
│   ├── seedAdmin.js
│   ├── package.json
│   └── .env.example
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

Follow these steps to run ResolveX locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- [MongoDB](https://www.mongodb.com/) or a MongoDB Atlas account.
- [Git](https://git-scm.com/)

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project directory:

```bash
cd "Ticket Management"
```

### 2. Backend Setup

Navigate to the backend folder:

```bash
cd Backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the Backend folder.

Configure the following environment variables:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
NODE_ENV=development
```

Replace the placeholder values with your own MongoDB connection string and JWT secret.

Start the backend server:

```bash
node server.js
```

The backend will run on:

```text
http://localhost:3000
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend folder:

```bash
cd Frontend
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## 🗄️ Database Setup

ResolveX uses MongoDB as its persistent database and Mongoose for schema definition and database operations.

The application uses two primary collections:

### Users Collection

Stores registered user information.

- Username
- Email
- Hashed password
- Role (`user` or `admin`)
- Created and updated timestamps

New registrations receive the regular `user` role by default.

### Tickets Collection

Stores support ticket information.

- Title
- Description
- Priority
- Status
- Creator reference
- Created and updated timestamps

The ticket status defaults to `Open`, and timestamps are maintained automatically.

### Administrator Account

The application requires a seeded administrator account.

Use the administrator seed/setup script included in the backend to create the administrator in the Users collection before logging in as an admin.

New users registering through the application cannot assign themselves the administrator role.

## 🔐 Demo Credentials

### Administrator Account

| Field | Value |
|---|---|
| Email | YOUR_ADMIN_EMAIL |
| Password | YOUR_ADMIN_PASSWORD |
| Role | Admin |

### Regular User Account

Register a new account through the application's registration page.

**Note:** Replace the administrator placeholders with your actual demo credentials before submission. Use a dedicated demo password, not a personal password.

## 🔒 Security and Authorization

ResolveX includes the following security measures:

- Passwords are hashed using bcrypt before being stored.
- JWT-based authentication.
- Authentication tokens are stored in HTTP-only cookies.
- Protected routes restrict access to authenticated users.
- Role-based authorization separates user and administrator access.
- Backend middleware protects administrator-only operations.
- Users can access and manage only their own tickets.
- Server-side validation is implemented for ticket operations.

## 🖥️ Application Screenshots

Add screenshots of the completed application in this section.

Suggested screenshots:

1. Login and Registration pages.
2. User Dashboard and My Tickets page.
3. Admin Dashboard and Manage Tickets page.

Store your screenshots in a folder such as `screenshots/` in the repository and add them here.

Example:

```markdown
<img width="851" height="795" alt="Screenshot 2026-12-06 234124" src="https://github.com/user-attachments/assets/b361e3e2-e71e-4334-8eda-302b9ec629bd" />


![User Dashboard](screenshots/user-dashboard.png)

![Admin Dashboard](screenshots/admin-dashboard.png)
```

## 🧪 Testing

The application has been tested manually for the main user and administrator workflows, including:

- User registration and login.
- Administrator login.
- Ticket creation and management.
- Ticket search and filtering.
- Ticket status updates.
- Role-based page access.
- Authentication and authorization.
- Logout functionality.

## 🤖 AI Assistance Disclosure

ChatGPT was used as a development support tool during this project for technical guidance, understanding concepts, debugging assistance, implementation suggestions, and UI/styling improvements.

The application was developed through my own implementation and integration work. I reviewed and adapted the suggested solutions, tested the functionality, and worked to understand the code and technical decisions.

## 📋 Project Status

**Status:** Core application development completed.

ResolveX implements the main functional and technical requirements of the Support Ticket Management System assignment.

---

## 👨‍💻 Developer

**Aman Pal**

- GitHub: [AMAN40011](https://github.com/AMAN40011)
- LinkedIn: [Aman Pal](https://www.linkedin.com/in/aman-pal-a89a1b252)

---

<p align="center">
  <strong>ResolveX – Every issue deserves a resolution.</strong>
</p>
