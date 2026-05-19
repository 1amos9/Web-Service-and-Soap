# Backend Two - README

**Student:** Amos Thibault BIKARI  
**Registration Number:** M04046/2025  
**Course:** Web Services and Service-Oriented Architecture

---

## What This Service Does

Backend Two is a Node.js and Express web service running on port 3001. It is completely separate from Backend One (port 3000). It handles Assignment 2 information and the email sending functionality. When the user submits an email address from the frontend, this service picks up the required files from the project folders, renames them according to the assignment requirements, and sends them as email attachments using Nodemailer.

---

## How I Developed This

### Step 1 - Created the project folder

I created a folder called `backend-two` inside my main project folder, at the same level as `backend-one` and `front-end`.

### Step 2 - Initialized the Node.js project

```
npm init
```

I accepted the default values.

### Step 3 - Added ES module support

I added `"type": "module"` to `package.json`.

### Step 4 - Installed dependencies

```
npm install express cors nodemailer dotenv
npm install --save-dev nodemon
```

- `express` sets up the web server.
- `cors` allows the frontend to call this API.
- `nodemailer` sends emails from Node.js.
- `dotenv` loads secret values (like email credentials) from a `.env` file so they are not hardcoded in the code.
- `nodemon` restarts the server automatically on file changes.

### Step 5 - Created the .env file

I created a file called `.env` in the `backend-two` folder with my Gmail credentials:

```
EMAIL_USER=my_gmail@gmail.com
EMAIL_PASS=my_app_password
```

The password here is a Gmail App Password, not my regular Gmail password. I generated it from Google Account Settings under Security, App Passwords (requires 2-Step Verification to be enabled).

### Step 6 - Used __dirname with ES modules

Because this project uses ES modules (`"type": "module"`), the `__dirname` variable is not available by default. I used this pattern to get the current directory:

```js
import { fileURLToPath } from "url";
import path from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
```

This lets me build correct file paths to attach files from other project folders.

### Step 7 - Created index.js with two endpoints

**GET /assignment2**  
Returns a JSON message confirming that this page is served by Backend Service Two on port 3001, separate from Backend Service One.

**POST /send-email**  
Receives an email address from the request body. It builds file paths to the four required files (Excel report and three README files), renames them programmatically using the registration number, verifies each file exists, and sends them as attachments using Nodemailer with a Gmail transporter.

### Step 8 - Started the server

```
npm run dev
```

The server runs at `http://localhost:3001`.

---

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | /assignment2 | Returns info confirming this is Backend Service Two |
| POST | /send-email | Sends email with 4 attachments to the provided address |
