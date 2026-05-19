# Backend One - README

**Student:** Amos Thibault BIKARI  
**Registration Number:** M04046/2025  
**Course:** Web Services and Service-Oriented Architecture

---

## What This Service Does

Backend One is a Node.js and Express web service running on port 3000. It handles all operations related to Assignment 1. It reads and writes data to an Excel file called `Assignment_1__M04046-2025_.xlsx`, which acts as the database for this service.

---

## How I Developed This

### Step 1 - Created the project folder

I created a folder called `backend-one` inside my main project folder.

### Step 2 - Initialized the Node.js project

Inside the `backend-one` folder, I ran this command in the terminal to create a `package.json` file:

```
npm init
```

I accepted the default values.

### Step 3 - Added ES module support

I added `"type": "module"` to `package.json`. This allows using the `import` syntax instead of `require`.

### Step 4 - Installed dependencies

I installed the packages this service needs:

```
npm install express cors xlsx
npm install --save-dev nodemon
```

- `express` sets up the web server and handles HTTP requests.
- `cors` allows the frontend (running on a different port) to call this API.
- `xlsx` reads and writes Excel files.
- `nodemon` restarts the server automatically when I change a file.

### Step 5 - Updated the dev script

In `package.json`, I changed the `dev` script from `node index.js` to `nodemon index.js` so changes take effect automatically.

### Step 6 - Created index.js

I created the main file `index.js` with two API endpoints:

**GET /assignment1**  
Reads the Excel file and returns all rows as JSON. I used `{ range: 1 }` in `XLSX.utils.sheet_to_json` to skip the first row (the course title) and treat the second row as column headers.

**PUT /assignment1/:rowIndex**  
Receives a row index, a new Answer value, and a new Resources value. It reads the Excel file, finds the correct cell using column header detection, updates the cell values, and writes the file back to disk.

### Step 7 - Placed the Excel file in the same folder

I copied `Assignment_1__M04046-2025_.xlsx` into the `backend-one` folder. The server reads from and writes to this file.

### Step 8 - Started the server

```
npm run dev
```

The server runs at `http://localhost:3000`.

---

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | /assignment1 | Returns all rows from the Excel file |
| PUT | /assignment1/:rowIndex | Updates Answer and Resources for the given row |
