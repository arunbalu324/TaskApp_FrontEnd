# TaskApp - User Management

A React application that displays and manages users fetched from the DummyJSON API with interactive features including search, add, and delete functionality.

## Features

- **Fetch Users**: Retrieves user data from the DummyJSON API (https://dummyjson.com/users)
- **Display User Information**: Shows Full Name, Company Name, Role, and Country for each user
- **Refresh Button**: Re-fetches the user list from the API
- **Search Functionality**: Filter users by:
  - Name (first name or last name)
  - Company name
  - Role/Department
  - Country
- **Add Static User**: Insert a predefined user into the local state (no API call)
- **Delete User**: Remove users from the UI (local state only)
- **Loading States**: Shows spinner while fetching data
- **Error Handling**: Displays error messages if API calls fail
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## Technologies Used

- **React** (v18.2.0) - UI library
- **Axios** (v1.6.0) - HTTP client for API requests
- **Chakra UI** (v2.8.2) - Component library for UI
- **React Hooks** - useState, useEffect for state management

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. Clone or navigate to the project directory:
   ```bash
   cd TaskApp_FrontEnd
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## How to Run the App

1. Start the development server:
   ```bash
   npm start
   ```

2. The application will open in your browser at `http://localhost:3000`

3. The app will automatically fetch users from the API when it loads

## Project Structure

```
TaskApp_FrontEnd/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── UserCard.js      # Individual user card component
│   │   ├── UserList.js      # List container for users
│   │   └── SearchBar.js     # Search input component
│   ├── App.js               # Main application component
│   └── index.js             # Application entry point
├── package.json
└── README.md
```

## Component Overview

### App.js
- Main application component
- Manages global state (users, search query, loading, error)
- Handles API calls using Axios
- Implements search filtering logic
- Manages add/delete user operations

### UserList.js
- Displays the list of users
- Handles loading and error states
- Uses responsive grid layout

### UserCard.js
- Displays individual user information
- Shows Full Name, Company, Role, and Country
- Contains delete button for each user

### SearchBar.js
- Search input component
- Filters users in real-time as you type

## Usage

1. **View Users**: Users are automatically loaded when the app starts
2. **Refresh**: Click the "Refresh" button to re-fetch users from the API
3. **Search**: Type in the search box to filter users by name, company, role, or country
4. **Add User**: Click the "+ Add Static User" button to add a predefined user
5. **Delete User**: Click the "Delete" button on any user card to remove it from the list

## API Information

The application uses the DummyJSON Users API:
- **Endpoint**: https://dummyjson.com/users
- **Method**: GET
- **Response**: JSON object with a `users` array containing user objects

## Notes

- Deleted users are removed from local state only (not from the API)
- Added static users exist only in local state and will be removed on refresh
- Search is case-insensitive and matches partial strings
- The application is fully responsive and works on all screen sizes
