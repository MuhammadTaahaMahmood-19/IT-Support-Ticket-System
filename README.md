# IT ServiceDesk

## IT Support Ticket Management System

**Course:** INFR3120 – Web and Script Programming  
**Assignment:** Assignment 3  
**Developer:** Muhamad Taaha Mahmood  
**Institution:** Ontario Tech University  
**Year:** 2026

## Project Overview

IT ServiceDesk is a web-based IT support ticket management system designed to provide a centralized platform for reporting, managing and tracking technical support requests.

The application implements full Create, Read, Update and Delete (CRUD) functionality using Node.js, ExpressJS, MongoDB, Mongoose and EJS templating.

Users can register an account, log in, submit support tickets and manage their own requests. Visitors can view the public ticket directory without authentication.

## Application Features

- Professional and responsive home page
- Public support ticket directory
- Create, read, update and delete support tickets
- Ticket priority and status indicators
- Dynamic ticket statistics
- Delete confirmation message
- User registration and authentication
- Password hashing
- MongoDB-backed session management
- Ticket ownership and access control
- Server-side input validation
- Security-related HTTP headers
- Authentication rate limiting
- Cross-origin request protection
- Shared navigation bar, header and footer

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| ExpressJS | Web application framework |
| MongoDB Atlas | Cloud database |
| Mongoose | Database modelling and operations |
| EJS | Dynamic webpage templating |
| Bootstrap 5 | Responsive frontend design |
| CSS | Application-specific styling |
| dotenv | Environment variable management |
| bcryptjs | Password hashing |
| express-session | Authentication sessions |
| connect-mongo | MongoDB session storage |
| Helmet | HTTP security headers |
| express-rate-limit | Request rate limiting |

## CRUD Functionality

| Operation | Description |
|---|---|
| Create | Submit a new IT support ticket |
| Read | Display submitted tickets in the public directory |
| Update | Modify existing tickets owned by the authenticated user |
| Delete | Remove an owned ticket after confirmation |

## Project Structure

    IT-Support-Ticket-System/
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── views/
    ├── public/
    ├── .env.example
    ├── .gitignore
    ├── app.js
    ├── package.json
    ├── package-lock.json
    ├── README.md
    └── IT_Support_Project_Plan.docx

The application separates database configuration, models, controllers, routes and presentation components using an MVC-style architecture.

## Database

The application uses MongoDB Atlas with the ITSupportDB database.

The database stores support tickets, registered user accounts and authentication sessions.

## Security Implementation

Database credentials and session secrets are stored in environment variables. The .env file is excluded from version control using .gitignore.

User passwords are hashed using bcryptjs before being stored in the database. Authentication sessions are maintained using express-session and connect-mongo.

Protected routes require authentication, and ticket ownership is verified on the server before update and delete operations are permitted.

Additional protections include server-side validation, security headers, authentication rate limiting and request-origin verification.

## Installation and Setup

1. Clone the project repository.
2. Install the required dependencies:

       npm install

3. Create a .env file using .env.example as a reference.
4. Configure the following environment variables:

       PORT=3000
       MONGODB_URI=your_mongodb_connection_string
       SESSION_SECRET=your_session_secret
       APP_ORIGIN=http://localhost:3000

5. Start the application:

       npm start

6. Open the application at:

       http://localhost:3000

## Testing

The application was manually tested for CRUD functionality, database persistence, authentication, access control, responsive design and security-related behaviour.

| Testing Phase | Passed | Failed | Pending |
|---|---:|---:|---:|
| Functional Testing | 27 | 0 | 0 |
| Security Regression Testing | 9 | 0 | 0 |
| Authentication Testing | 14 | 0 | 0 |
| Access Control Testing | 16 | 0 | 0 |
| Final Security Testing | 16 | 0 | 1 |
| Total | 82 | 0 | 1 |

Final registration regression testing and cloud deployment testing remain outstanding.

## Deployment

Cloud Provider: Render

Live Application: Pending deployment

## References and Acknowledgements

- INFR3120 in-class CRUD application and authentication examples.
- Node.js Documentation: https://nodejs.org/
- ExpressJS Documentation: https://expressjs.com/
- MongoDB Documentation: https://www.mongodb.com/docs/
- Mongoose Documentation: https://mongoosejs.com/
- EJS Documentation: https://ejs.co/
- Bootstrap 5.3: https://getbootstrap.com/
- Helmet Documentation: https://helmetjs.github.io/
- OpenAI ChatGPT: https://chatgpt.com/ — AI-assisted project planning, implementation guidance, code examples, documentation and troubleshooting.

Bootstrap is used as the third-party CSS framework. Additional application-specific styling is contained in public/css/style.css.

## Disclaimer

This application was developed for educational purposes as part of INFR3120 Assignment 3. Demonstration tickets should contain fictional information rather than real personal or confidential technical information.