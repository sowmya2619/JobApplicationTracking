# FollowUpFlow Frontend

React + Vite frontend for the Spring Boot Job Application Tracking backend.

## Requirements
- Node.js 18+
- Spring Boot backend running at http://localhost:8080

## Run
```bash
npm install
npm run dev
```
Open http://localhost:5173

## Backend endpoints expected
- POST /jobapplicationtracking/Post
- GET /jobapplicationtracking/Get
- GET /jobapplicationtracking/GetById/{id}
- GET /jobapplicationtracking/GetByCompanyAndStatus/{companyName}/{status}
- PUT /jobapplicationtracking/Put/{id}
- DELETE /jobapplicationtracking/Delete/{id}

The frontend loads all records and performs search/filtering in the browser. Create, update, delete and refresh call the endpoints above.

## CORS
The controller should allow `http://localhost:5173`, as in your example.

## Notes
The frontend expects JSON properties matching the Java entity:
`id`, `companyName`, `jobRole`, `applicationDate`, `status`, `followUpDate`, `jobDescription`, `notes`.
