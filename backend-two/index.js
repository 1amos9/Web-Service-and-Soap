import express from "express";
import cors from "cors";
import nodemailer from "nodemailer";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import PDFDocument from "pdfkit";
import "dotenv/config";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());
app.use(cors());

const REG_NO = "M04046/2025";
const FULL_NAME = "Amos Thibault BIKARI";

// Converts a markdown file to a PDF file.
// It handles headings (# ## ###), code blocks, and regular text.
const markdownToPdf = (mdPath, pdfPath) => {
  return new Promise((resolve, reject) => {
    const content = fs.readFileSync(mdPath, "utf8");
    const doc = new PDFDocument({ margin: 60, size: "A4" });
    const stream = fs.createWriteStream(pdfPath);

    doc.pipe(stream);

    const lines = content.split("\n");
    let insideCodeBlock = false;

    for (const line of lines) {
      if (line.startsWith("```")) {
        insideCodeBlock = !insideCodeBlock;
        continue;
      }

      if (insideCodeBlock) {
        doc.fontSize(9).font("Courier").fillColor("#333333").text(line || " ", { lineGap: 2 });
        continue;
      }

      if (line.startsWith("# ")) {
        doc.moveDown(0.5).fontSize(18).font("Helvetica-Bold").fillColor("#0f2357").text(line.slice(2), { lineGap: 6 });
      } else if (line.startsWith("## ")) {
        doc.moveDown(0.4).fontSize(14).font("Helvetica-Bold").fillColor("#1a3a8f").text(line.slice(3), { lineGap: 5 });
      } else if (line.startsWith("### ")) {
        doc.moveDown(0.3).fontSize(12).font("Helvetica-Bold").fillColor("#1e2a3b").text(line.slice(4), { lineGap: 4 });
      } else if (line.startsWith("---")) {
        doc.moveDown(0.5);
      } else if (line.trim() === "") {
        doc.moveDown(0.4);
      } else {
        // Strip basic markdown formatting: **bold**, `inline code`
        const clean = line.replace(/\*\*(.*?)\*\*/g, "$1").replace(/`(.*?)`/g, "$1");
        doc.fontSize(10).font("Helvetica").fillColor("#1e2a3b").text(clean, { lineGap: 3 });
      }
    }

    doc.end();
    stream.on("finish", resolve);
    stream.on("error", reject);
  });
};

// GET /assignment2 - Returns info about this service
app.get("/assignment2", (req, res) => {
  res.json({
    message:
      "Assignment 2 is being served by Backend Service Two, running on port 3001. This is a completely separate service from Backend Service One (port 3000), which handles Assignment 1. Each service runs independently and is responsible for its own functionality.",
    service: "Backend Service Two",
    port: 3001,
  });
});

// POST /send-email - Converts READMEs to PDF and sends them as attachments
app.post("/send-email", async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email address is required." });
  }

  const regNoForFile = REG_NO.replace("/", "-");

  // Paths to the source README files
  const readmePaths = {
    frontend: path.join(__dirname, "../front-end-temp/README.md"),
    backendOne: path.join(__dirname, "../backend-one/README.md"),
    backendTwo: path.join(__dirname, "./README.md"),
  };

  // Temp PDF output paths (created in backend-two folder, deleted after sending)
  const pdfPaths = {
    frontend:   path.join(__dirname, `./temp-frontend-readme.pdf`),
    backendOne: path.join(__dirname, `./temp-backend-one-readme.pdf`),
    backendTwo: path.join(__dirname, `./temp-backend-two-readme.pdf`),
  };

  const excelPath = path.join(__dirname, "../backend-one/Assignment 1 (M04046-2025).xlsx");

  // Check that all source files exist before doing anything
  const filesToCheck = [excelPath, ...Object.values(readmePaths)];
  for (const filePath of filesToCheck) {
    if (!fs.existsSync(filePath)) {
      return res.status(500).json({
        message: `File not found: ${path.basename(filePath)}. Make sure all README files exist and the Excel file is in the backend-one folder.`,
      });
    }
  }

  try {
    // Convert each README.md to a PDF
    await Promise.all([
      markdownToPdf(readmePaths.frontend,   pdfPaths.frontend),
      markdownToPdf(readmePaths.backendOne, pdfPaths.backendOne),
      markdownToPdf(readmePaths.backendTwo, pdfPaths.backendTwo),
    ]);

    const attachments = [
      {
        filename: `Assignment-1-Report--${regNoForFile}.xlsx`,
        path: excelPath,
      },
      {
        filename: `Assignment-2-FRONTEND-README--${regNoForFile}.pdf`,
        path: pdfPaths.frontend,
      },
      {
        filename: `Assignment-2-BACKEND-ONE-README--${regNoForFile}.pdf`,
        path: pdfPaths.backendOne,
      },
      {
        filename: `Assignment-2-BACKEND-TWO-README--${regNoForFile}.pdf`,
        path: pdfPaths.backendTwo,
      },
    ];

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const emailBody = `Dear Sam,

My name is ${FULL_NAME} and my registration number is ${REG_NO}.

I am currently studying the Web Services and Service-Oriented Architecture course at UNILAK (University Of Lay Adventiste Kigali). In this course, I am learning how software systems communicate with each other using web standards and standard protocols.
What I have learned so far:

In this course, I have learned how web services work as independent components that communicate over a network using standard protocols such as HTTP. I now understand the difference between REST and SOAP web services, and when to use each one depending on the needs of a project. I have also learned how to build a frontend application using React with Vite, and how to connect it to a backend built with Node.js and Express. The frontend communicates with the backend through API calls using Axios, sending and receiving data in JSON format.

I have also learned about Service-Oriented Architecture (SOA), which is a way of structuring a backend system as a collection of independent services. Each service handles one specific function and communicates with others through defined API contracts. This course has taught me practical skills such as reading and writing data from Excel files using the XLSX package, managing state in React using useState and useEffect, setting up page routing using react-router-dom, and sending emails programmatically from a Node.js backend using Nodemailer.

This email was sent programmatically using my own web service built with Node.js, Express, and Nodemailer as part of Assignment 2.

Regards,
${FULL_NAME}
${REG_NO}`;

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: `Assignment 1 & 2 Submitted Using My Own Web Service - ${REG_NO}`,
      text: emailBody,
      attachments,
    });

    // Delete the temp PDF files after the email is sent
    for (const pdfPath of Object.values(pdfPaths)) {
      if (fs.existsSync(pdfPath)) fs.unlinkSync(pdfPath);
    }

    res.json({ message: `Email sent successfully to ${email}` });

  } catch (error) {
    // Clean up any temp PDFs if something went wrong
    for (const pdfPath of Object.values(pdfPaths)) {
      if (fs.existsSync(pdfPath)) fs.unlinkSync(pdfPath);
    }
    console.error("Error:", error.message);
    res.status(500).json({
      message: "Failed to send email. Check your .env file and make sure your Gmail App Password is correct.",
    });
  }
});

app.listen(3001, () => {
  console.log("Backend Two is running on http://localhost:3001");
});