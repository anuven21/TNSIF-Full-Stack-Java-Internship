# Placement Management System (PMS)

## Overview
The Placement Management System (PMS) is a full-stack web application designed to manage student and user information for college placement activities.  
It provides role-based user management, student record handling, and a clean dashboard interface with light and dark mode support.

## Domain
Education | Web Application | Full Stack Development

## Features
- User authentication (Login)
- Role-based user management (Admin, Placement, Student)
- Student CRUD operations
- User CRUD operations
- Responsive dashboard layout
- Light & Dark mode toggle
- Clean UI with sidebar navigation

## Tech Stack
### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Axios

### Backend
- Spring Boot
- Java
- REST APIs
- JPA / Hibernate

### Database
- PostgreSQL

## Project Structure
```text
Placement-Management-System/
├── backend/                     # Spring Boot backend application
│   │── src/                     # Java source code (controllers, services, entities)
│   │── build.gradle             # Gradle build configuration
│   │── settings.gradle
│   │── .gitignore
│
├── frontend/                    # React frontend application
│   │── public/                  # Static public assets
│   │── src/                     # React components, pages, services, styles
│   │── package.json             # Frontend dependencies and scripts
│   │── .gitignore
│
├── screenshots/                 # Project Screenshots
└── README.md                    # Main project documentation
```

## Screenshots
### System Architecture
Architecture Diagram with database schema.
![Architecture](screenshots/architecture-diagram.png)

### Login Page
User authentication screen with password visibility toggle.
![Login Page](screenshots/login-page.png)

### Students Dashboard
Displays student records with edit and delete functionality.
![Students Light](screenshots/edit-delete-student-page.png)

### Dark Mode Feature
Dark mode view for improved accessibility and user comfort.
![Students Dark](screenshots/dark-mode-feature.png)

### Add Student
Form to add new student details into the system.
![Add Student](screenshots/add-student-page.png)

### Users Management
List of users with role-based information and CRUD operations.
![Users](screenshots/edit-delete-user-page.png)

### Create User
Admin interface to create new users with specific roles.
![Create User](screenshots/add-user-page.png)

## How to Run the Project
### Backend
1. Prerequisites
   - Java 17 or above
   - PostgreSQL
2. Open backend folder
3. Configure PostgreSQL database
4. Run Spring Boot application
   Server runs at:
 ```bash
    http://localhost:8080
 ```

### Frontend
1. Prerequisites
   - Node.js (v16 or higher)
2. Open frontend folder
3. Install dependencies:
 ```bash
    npm install
 ```
4. Start the application:
 ```bash
    npm start
 ```
5. Open in browser:
 ```bash
    http://localhost:3000
 ```

## Learning Outcomes
- Hands-on experience with React and Spring Boot integration
- REST API development and consumption
- Role-based CRUD operations
- Full-stack project structuring
- Practical exposure to real-world placement system workflow

## Internship Context
This project was developed during an internship as a practical implementation of full-stack web development concepts, focusing on real-world placement management workflows.

