# Reservation Frontend

A React-based frontend for the Reservation System with authentication and ticket booking features.

## Features

✅ **User Authentication** - Login and Register pages  
✅ **JWT Token Management** - Automatic token attachment to API requests  
✅ **Protected Routes** - Dashboard and Book Ticket pages require authentication  
✅ **Ticket Booking** - Simple form to book train tickets  
✅ **Responsive Design** - Basic styling for usability  

## Project Structure

```
src/
 ├── pages/
 │    ├── Login.js          - Login page with authentication
 │    ├── Register.js       - User registration page
 │    ├── Dashboard.js      - Main dashboard (protected route)
 │    ├── BookTicket.js     - Ticket booking form (protected route)
 ├── services/
 │    └── api.js            - Axios API instance with JWT interceptor
 ├── App.js                 - Main app component with routing
 ├── index.js               - React entry point
 └── index.css              - Global styles
```

## Installation

Make sure you have Node.js installed, then:

```bash
cd reservation-frontend
npm install
```

## Running the Application

Start the development server:

```bash
npm start
```

The app will be available at `http://localhost:3000`

**Note:** Make sure your Java backend is running on `http://localhost:8080`

## Environment Variables

The API base URL is configured in `src/services/api.js`:

```javascript
const API = axios.create({
  baseURL: "http://localhost:8080",
});
```

## API Endpoints

- `POST /auth/login` - User login
- `POST /auth/register` - User registration  
- `POST /reservation/book` - Book a ticket

## Route Protection

The following routes are protected and require authentication:

- `/dashboard` - Dashboard page
- `/book` - Book ticket page

If a user tries to access these routes without a valid token, they are redirected to the login page.

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.
