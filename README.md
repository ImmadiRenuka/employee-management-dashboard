# StaffSync – Employee Management Dashboard

A responsive Employee Management Dashboard built using React. It helps administrators manage employee records through a clean and user-friendly interface.

## Features

- Admin Login and Logout
- Dashboard with employee statistics
- View all employees
- Add new employees
- Edit employee details
- Delete employees
- Search and filter employees
- View individual employee profiles
- Dark and Light mode
- Persistent employee data using Local Storage
- Responsive design for mobile and desktop
- Protected routes

## Tech Stack

- React.js
- JavaScript
- HTML5
- CSS3
- React Router DOM
- Context API
- Lucide React
- Local Storage
- Vite

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/ImmadiRenuka/employee-management-dashboard.git
   ```

2. Navigate to the project folder:

   ```bash
   cd employee-management-dashboard
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

## Project Structure

```text
src/
├── components/
├── context/
├── layouts/
├── pages/
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Data Storage

Employee records are stored in browser Local Storage, so changes remain available after refreshing the page on the same browser.

## Future Improvements

- Backend API integration
- Database integration
- Role-based access control
- Employee profile image uploads

## Screenshots

### Login Page
![Login Page](screenshots/login.png)

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Employee Management
![Employee List](screenshots/employees.png)

### Dark Mode
![Dark Mode](screenshots/darkmode.png)