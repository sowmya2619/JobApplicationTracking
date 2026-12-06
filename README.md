# FollowUpFlow – Job Application Tracking System

A simple and interactive web application that helps job seekers manage, organize, and track their job applications in one place.

FollowUpFlow allows users to record company details, job roles, application dates, application statuses, follow-up dates, and personal notes. It provides a centralized dashboard to monitor job application progress.

## Project Overview

Managing multiple job applications can become difficult when application details are maintained manually.

**FollowUpFlow** solves this problem by providing a simple tracking system where users can:

- Add new job applications.
- View all submitted applications.
- Update existing application details.
- Delete application records.
- Search applications by company name, job role, or notes.
- Filter applications based on their status.
- Monitor application statistics through a dashboard.
- Track upcoming follow-up dates.

## Features

### Dashboard

- Displays the total number of applications.
- Shows application counts based on status.
- Displays upcoming follow-up information.

### Application Management

- Add new job applications.
- Edit existing application details.
- Delete applications.
- View all saved application records.

### Search and Filter

- Search by company name.
- Search by job role.
- Search using notes.
- Filter applications by application status.

### Follow-Up Tracking

- Store follow-up dates.
- Identify upcoming follow-ups.
- Keep track of recruiter communication.

### User Interface

- Clean and modern dashboard.
- Responsive design.
- Interactive forms and modals.
- Loading and error messages.
- Form validation.

## Technology Stack

### Frontend

- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- Lucide React Icons

### Backend

- Java
- Spring Boot
- Spring Web
- Spring Data JPA
- Hibernate

### Database

- MySQL / H2 Database

### Development Tools

- Visual Studio Code
- IntelliJ IDEA / Eclipse
- Postman
- Git
- GitHub
- Node.js and npm

## Project Architecture

The project follows a simple frontend-backend architecture.

```text
                  FollowUpFlow
                       |
             -----------------------
             |                     |
          Frontend               Backend
             |                     |
          React.js             Spring Boot
             |                     |
          Fetch API          REST Controller
                                   |
                              Service Layer
                                   |
                             Repository Layer
                                   |
                            Spring Data JPA
                                   |
                                Database
```

## Backend Architecture – Layer Explanation

The backend follows a layered architecture to separate responsibilities and make the application easier to maintain.

### 1. Entity Layer

**Package:** `com.jobapplicationtracker.entity`

**Class:** `JobApplicationTracking`

The entity class represents the job application table in the database.

It defines the fields that are stored for each job application.

Fields:

- `id` – Unique application ID.
- `companyName` – Company name.
- `jobRole` – Applied job position.
- `applicationDate` – Date of application.
- `status` – Current application status.
- `followUpDate` – Planned follow-up date.
- `jobDescription` – Job description.
- `notes` – Additional information.

The class uses JPA annotations such as:

- `@Entity` – Marks the class as a database entity.
- `@Table` – Specifies the database table name.
- `@Id` – Defines the primary key.
- `@GeneratedValue` – Generates the primary key automatically.

### 2. Repository Layer

**Package:** `com.jobapplicationtracker.repository`

**Interface:** `JobApplicationTrackingRepository`

The repository layer communicates with the database using Spring Data JPA.

It extends:

```java
JpaRepository<JobApplicationTracking, Long>
```

This provides built-in database operations such as:

- `save()` – Insert or update a record.
- `findAll()` – Retrieve all records.
- `findById()` – Retrieve a record by ID.
- `deleteById()` – Delete a record by ID.
- `existsById()` – Check whether a record exists.

It also uses a derived query method:

```java
findByCompanyNameAndStatus(String companyName, String status);
```

This retrieves applications based on company name and application status.

### 3. Service Layer

**Package:** `com.jobapplicationtracker.service`

**Interface:** `JobApplicationTrackingServiceInt`

**Implementation:** `JobApplicationTrackingServiceImpl`

The service layer contains the application's business logic.

It communicates with the repository layer and performs operations requested by the controller.

Main operations:

- Save a new job application.
- Retrieve all job applications.
- Retrieve an application using its ID.
- Search applications by company name and status.
- Update existing application details.
- Delete an application.

The service implementation uses constructor injection to receive the repository dependency.

### 4. Controller Layer – Detailed Explanation

**Package:** `com.jobapplicationtracker.controller`

**Class:** `JobApplicationTrackingController`

The controller layer acts as the entry point of the backend application.

It receives HTTP requests from the React frontend or API testing tools such as Postman.

The controller communicates with the service layer to perform the requested operations and returns the results to the client.

#### Controller Annotations

The controller uses the following Spring Boot annotations:

| Annotation | Purpose |
|---|---|
| `@RestController` | Identifies the class as a REST API controller and returns response data directly. |
| `@RequestMapping` | Defines the common base URL for all controller endpoints. |
| `@CrossOrigin` | Allows requests from the React frontend running on a different origin. |
| `@Autowired` | Injects the service dependency into the controller. |
| `@PostMapping` | Handles HTTP POST requests. |
| `@GetMapping` | Handles HTTP GET requests. |
| `@PutMapping` | Handles HTTP PUT requests. |
| `@DeleteMapping` | Handles HTTP DELETE requests. |
| `@PathVariable` | Reads values from the URL path. |
| `@RequestBody` | Reads JSON request data and converts it into a Java object. |

#### Controller Configuration

The controller uses the following base mapping:

```java
@RestController
@RequestMapping("/jobapplicationtracking")
@CrossOrigin(origins = "http://localhost:5173")
```

**Explanation:**

- `@RestController` makes the class a REST API controller.
- `@RequestMapping("/jobapplicationtracking")` defines the common URL for all endpoints.
- `@CrossOrigin` allows the React frontend running at `http://localhost:5173` to communicate with the backend.

#### Controller API Methods

The controller provides six REST API operations.

**1. Add Job Application**

```java
@PostMapping("/Post")
```

- HTTP Method: POST
- Purpose: Add a new job application.
- Input: JSON request body containing application details.
- Operation: Sends the application object to the service layer for saving.
- Output: Saved application details.

**2. Get Application by ID**

```java
@GetMapping("/GetById/{id}")
```

- HTTP Method: GET
- Purpose: Retrieve one application using its unique ID.
- Input: Application ID through `@PathVariable`.
- Operation: Calls the service layer to retrieve the requested record.
- Output: Application details.

**3. Get All Applications**

```java
@GetMapping("/Get")
```

- HTTP Method: GET
- Purpose: Retrieve all job applications.
- Operation: Calls the service layer to fetch all records.
- Output: List of job applications.

**4. Search by Company Name and Status**

```java
@GetMapping("/GetByCompanyAndStatus/{companyName}/{status}")
```

- HTTP Method: GET
- Purpose: Find applications using company name and status.
- Input: Company name and status through `@PathVariable`.
- Operation: Calls the service method that uses the repository's derived query.
- Output: Matching application records.

**5. Update Job Application**

```java
@PutMapping("/Put/{id}")
```

- HTTP Method: PUT
- Purpose: Update an existing job application.
- Input: Application ID through the URL and updated application details through `@RequestBody`.
- Operation: Calls the service layer to find and update the existing record.
- Output: Updated application details.

**6. Delete Job Application**

```java
@DeleteMapping("/Delete/{id}")
```

- HTTP Method: DELETE
- Purpose: Delete an application using its ID.
- Input: Application ID through `@PathVariable`.
- Operation: Calls the service layer to delete the requested record.
- Output: Deletion response according to the controller implementation.

#### How the Controller Works

Example: When a user adds a new job application through the React frontend:

1. The user enters the application details.
2. React sends a POST request to the backend.
3. The controller receives the HTTP request.
4. `@RequestBody` converts the JSON data into a Java entity object.
5. The controller calls the service layer.
6. The service layer calls the repository.
7. Spring Data JPA saves the record in the database.
8. The saved application details are returned to the client.

This request flow applies to the other CRUD operations as well, with the appropriate HTTP method and service operation.

## Database Design

The application uses a single database table named `job_applications`.

### Table: job_applications

| Column Name | Data Type | Description |
|---|---|---|
| id | BIGINT | Primary key |
| company_name | VARCHAR | Company name |
| job_role | VARCHAR | Applied job role |
| application_date | DATE | Date of application |
| status | VARCHAR | Current application status |
| follow_up_date | DATE | Planned follow-up date |
| job_description | VARCHAR | Job description |
| notes | VARCHAR | Additional notes |

### Application Status Values

- APPLIED
- UNDER_REVIEW
- INTERVIEW
- SELECTED
- REJECTED

## Backend REST API Endpoints

Base URL:

```text
http://localhost:8080/jobapplicationtracking
```

| Method | Endpoint | Description |
|---|---|---|
| POST | `/Post` | Add a new application |
| GET | `/Get` | Retrieve all applications |
| GET | `/GetById/{id}` | Retrieve application by ID |
| GET | `/GetByCompanyAndStatus/{companyName}/{status}` | Search by company and status |
| PUT | `/Put/{id}` | Update an application |
| DELETE | `/Delete/{id}` | Delete an application |

## Sample API Request

### Add a Job Application

**Method:** POST

**URL:**

```text
http://localhost:8080/jobapplicationtracking/Post
```

**Request Body:**

```json
{
  "companyName": "Infosys",
  "jobRole": "Java Developer",
  "applicationDate": "2026-12-01",
  "status": "APPLIED",
  "followUpDate": "2026-12-08",
  "jobDescription": "Java backend development",
  "notes": "Applied through company website"
}
```

## Installation and Setup

Follow these steps to run the project locally.

### Prerequisites

Install the following software:

1. Java JDK 17 or compatible version used by your Spring Boot project.
2. Node.js and npm.
3. MySQL or H2 Database.
4. IntelliJ IDEA / Eclipse.
5. Visual Studio Code.
6. Git.

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/job-application-tracker-frontend.git
```

Navigate into the project directory:

```bash
cd job-application-tracker-frontend
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Start the Frontend

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

### 4. Start the Backend

1. Open your Spring Boot backend project in IntelliJ IDEA or Eclipse.
2. Configure your database connection in `application.properties`.
3. Make sure the backend server runs successfully.
4. Start the Spring Boot application.

The backend should be available at:

```text
http://localhost:8080
```

### 5. Connect Frontend and Backend

The frontend communicates with the backend using REST APIs.

API base URL:

```text
http://localhost:8080/jobapplicationtracking
```

Make sure the backend allows frontend requests from:

```text
http://localhost:5173
```

The backend controller should have the appropriate CORS configuration.

## How to Use the Application

1. Start the Spring Boot backend.
2. Start the React frontend.
3. Open the application in your browser.
4. Add a new job application using the Add Application option.
5. Enter the company name, job role, application date, status, and other details.
6. Save the application.
7. View your saved applications on the dashboard.
8. Use search and filters to find specific applications.
9. Edit or delete application records when required.
10. Monitor upcoming follow-up dates.

## Project Folder Structure

### Frontend

```text
job-application-tracker-frontend/
│
├── public/
│
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
│
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── .gitignore
```

### Backend

```text
src/
└── main/
    ├── java/
    │   └── com/
    │       └── jobapplicationtracker/
    │           │
    │           ├── controller/
    │           │   └── JobApplicationTrackingController.java
    │           │
    │           ├── entity/
    │           │   └── JobApplicationTracking.java
    │           │
    │           ├── repository/
    │           │   └── JobApplicationTrackingRepository.java
    │           │
    │           ├── service/
    │           │   ├── JobApplicationTrackingServiceInt.java
    │           │   └── JobApplicationTrackingServiceImpl.java
    │           │
    │           └── JobApplicationTrackerApplication.java
    │
    └── resources/
        └── application.properties
```

## Future Enhancements

The following features can be added in future versions:

- User registration and login.
- JWT-based authentication.
- Email reminders for follow-up dates.
- Advanced application analytics.
- Export application details to Excel or PDF.
- Recruiter contact management.
- Interview scheduling and reminders.
- Cloud deployment.

## Learning Outcomes

By developing this project, I gained practical experience in:

- Developing RESTful APIs using Java and Spring Boot.
- Understanding Spring Data JPA and Hibernate.
- Performing CRUD operations.
- Understanding the Controller, Service, Repository, and Entity layers.
- Connecting a React frontend with a Spring Boot backend.
- Understanding HTTP methods and API communication.
- Working with relational databases.
- Testing REST APIs using Postman.
- Using Git and GitHub for version control.

## Author

**Bondapalli Abhiram Sai**

B.Tech – Electronics and Communication Engineering

Interested in Java Development, Spring Boot, Backend Development, and Full-Stack Development.

## License

This project is created for educational purposes and personal portfolio development.

---

**FollowUpFlow – Apply. Track. Follow Up. Succeed!**
