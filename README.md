# Copy Paste Detector

A distraction-free writing application designed to help students write original content while allowing teachers to monitor submissions and detect copy-pasted text. Built with the MERN stack.

## Features

- **Authentication**: Secure login and registration for Teachers and Students.
- **Teacher Dashboard**: View student submissions and check for copy-paste activity.
- **Student Interface**: Distraction-free writing environment.
- **Copy Paste Detection**: Tracks paste events to ensure content originality.

## Tech Stack

- **Frontend**: React, Vite
- **Backend**: Node.js, Express.js
- **Database**: MongoDB

## Installation

1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd "copy paste detector"
    ```

2.  **Install Backend Dependencies**:
    ```bash
    cd backend
    npm install
    cd ..
    ```

3.  **Install Frontend Dependencies**:
    ```bash
    cd frontend
    npm install
    cd ..
    ```

## Usage

### Quick Start
Double-click the `start_app.bat` file in the root directory. This will start both the backend and frontend servers and open the application in your default browser.

### Manual Start

**Backend**:
```bash
cd backend
node server.js
```

**Frontend**:
```bash
cd frontend
npm run dev
```

## Project Structure

- **backend/**: Contains the Node.js/Express API, database models, and authentication logic.
- **frontend/**: Contains the React application, components, and pages.
