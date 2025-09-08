# Exam Management System

A comprehensive examination management system for educational institutions built with React, Node.js, Express, and MongoDB.

## Features

- **User Authentication**: Secure login for students and administrators
- **Admin Dashboard**:
  - Add and manage students
  - Create student groups
  - Set up examinations
  - Review and approve examination applications
  - Email notifications
- **Student Dashboard**:
  - View available exams
  - Fill out examination forms
  - View form status
  - Download hall tickets (PDF)

## Tech Stack

### Frontend

- React
- React Router
- Axios
- Material UI components
- Formik & Yup for form validations

### Backend

- Node.js
- Express
- MongoDB (with Mongoose)
- JSON Web Tokens for authentication
- Nodemailer for email notifications
- PDF-lib for hall ticket generation

## Getting Started

### Prerequisites

- Node.js (v14 or above)
- MongoDB

### Installation

1. Clone the repository:

   ```
   git clone https://github.com/yourusername/exam-management.git
   cd exam-management
   ```

2. Install server dependencies:

   ```
   cd server
   npm install
   ```

3. Install client dependencies:

   ```
   cd ../client
   npm install
   ```

4. Configure environment variables:
   - Create a `.env` file in the server directory
   - Add the following variables:
     ```
     PORT=5000
     MONGODB_URI=mongodb://localhost:27017/exam-management
     JWT_SECRET=your_jwt_secret_key
     EMAIL_USER=your_email@gmail.com
     EMAIL_PASS=your_email_password
     ```

### Running the Application

1. Start the server:

   ```
   cd server
   npm run dev
   ```

2. Start the client:

   ```
   cd client
   npm start
   ```

3. Open http://localhost:3000 in your browser

## Project Structure

```
exam-management/
├── client/                 # React frontend
│   ├── public/
│   └── src/
│       ├── components/     # React components
│       ├── context/        # Context API
│       └── App.js
├── server/                 # Node.js backend
│   ├── controllers/        # Request handlers
│   ├── middleware/         # Custom middleware
│   ├── models/             # Mongoose models
│   ├── routes/             # Express routes
│   ├── utils/              # Utility functions
│   └── index.js            # Entry point
└── README.md
```

## Development Workflow

1. Students are added by the admin
2. Admin creates exams and student groups
3. Admin assigns student groups to exams
4. Students log in and fill out examination forms
5. Admin reviews and approves forms
6. Students receive email notifications upon approval
7. Students download their hall tickets

## License

This project is licensed under the MIT License.
