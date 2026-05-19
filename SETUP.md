# Assignment 2 - Setup Guide
**Student:** Amos Thibault BIKARI | **Reg No:** M04046/2025

---

## Folder Structure

After following this guide, your project will look like this:

```
assignment2/
├── front-end/       ← React app (port 5173)
├── backend-one/     ← Express server for Assignment 1 (port 3000)
└── backend-two/     ← Express server for Assignment 2 + email (port 3001)
```

---

## STEP 1 - Create the main project folder

Open VS Code. Open a terminal (Terminal > New Terminal). Run:

```
mkdir assignment2
cd assignment2
```

---

## STEP 2 - Set up Backend One

```
cd backend-one
npm install
```

Now copy your Excel file `Assignment_1__M04046-2025_.xlsx` into the `backend-one` folder.
The server reads and writes to that file directly.

Start Backend One:
```
npm run dev
```

Test it by opening: http://localhost:3000/assignment1
You should see your Excel data as JSON.

---

## STEP 3 - Set up Backend Two

Open a second terminal tab. Then:

```
cd assignment2/backend-two
npm install
```

### Set up Gmail credentials

You need a Gmail App Password (not your regular Gmail password).

1. Go to your Google Account at https://myaccount.google.com
2. Click Security on the left.
3. Enable 2-Step Verification if it is not already enabled.
4. Search for "App Passwords" in the search bar at the top.
5. Create a new App Password. Choose "Mail" and "Windows Computer".
6. Google will show you a 16-character password. Copy it.

Now create a file called `.env` inside the `backend-two` folder (the file is named `.env`, not `env.txt`):

```
EMAIL_USER=your_gmail_address@gmail.com
EMAIL_PASS=paste_your_16_char_app_password_here
```

Start Backend Two:
```
npm run dev
```

Test it by opening: http://localhost:3001/assignment2

---

## STEP 4 - Set up the Frontend

Open a third terminal tab. Then:

```
cd assignment2
npm create vite@latest front-end -- --template react
```

When asked for a project name it may ask to overwrite or use the existing folder.
Choose "Ignore files and continue" or confirm overwrite since the src/ files are already there.

Actually, to be safe, do it this way:

1. Run: `npm create vite@latest front-end-temp -- --template react`
2. Copy the files from the downloaded `front-end/src/` folder into `front-end-temp/src/`
3. Also copy `front-end/README.md` into `front-end-temp/`
4. Rename `front-end-temp` to `front-end`

Or simply:

```
cd front-end
npm install
npm install axios react-router-dom
npm run dev
```

If Vite complains the folder already exists, create the project in a temp folder and move the generated files (index.html, vite.config.js, public/) into the front-end folder.

The frontend runs at: http://localhost:5173

---

## STEP 5 - Replace src files

The `src/` folder provided already contains the correct code. Make sure these files are in place:

```
front-end/src/main.jsx        ← replace the default one
front-end/src/App.jsx         ← replace the default one
front-end/src/App.css         ← replace the default one
front-end/src/pages/HomePage.jsx
front-end/src/pages/Assignment1Page.jsx
front-end/src/pages/Assignment2Page.jsx
front-end/src/pages/CombinedPage.jsx
```

Delete `front-end/src/index.css` content or leave it empty (do not delete the file).

---

## STEP 6 - Verify everything works

With all three terminals running (backend-one, backend-two, front-end), open:

| URL | What you should see |
|-----|---------------------|
| http://localhost:5173 | Home page with your name and assignments list |
| http://localhost:5173/assignment1 | Table with merged cells, editable Answer and Resources |
| http://localhost:5173/assignment2 | Message confirming Backend Two on port 3001 |
| http://localhost:5173/combined | Both assignments + email form |

---

## STEP 7 - Test editing (Assignment 1 page)

1. Go to http://localhost:5173/assignment1
2. Click on any Answer cell.
3. Edit the text.
4. Click Save.
5. Open the Excel file from backend-one to confirm the change was written.

---

## STEP 8 - Test the email (Combined page)

1. Go to http://localhost:5173/combined
2. Enter your own email address.
3. Click Send.
4. Check your inbox. You should receive an email with 4 attachments.

---

## Common Problems

**Problem:** Assignment 1 table shows no data.
**Fix:** Make sure backend-one is running on port 3000 and the Excel file is inside the backend-one folder.

**Problem:** Email fails to send.
**Fix:** Check that your .env file in backend-two has the correct Gmail address and App Password. Make sure you used an App Password, not your regular Gmail password.

**Problem:** Vite says "front-end already exists".
**Fix:** Create the Vite project in a different name, then copy the generated files (index.html, vite.config.js, public/) into the front-end folder. The src/ files are already there.
