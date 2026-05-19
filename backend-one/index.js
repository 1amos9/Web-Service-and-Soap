import express from "express";
import cors from "cors";
import XLSX from "xlsx";

const app = express();
app.use(express.json());
app.use(cors());

const EXCEL_FILE = "./Assignment 1 (M04046-2025).xlsx";
const SHEET_NAME = "M04046-2025";

// GET /assignment1 - Read all rows from the Excel file
app.get("/assignment1", (req, res) => {
  const workbook = XLSX.readFile(EXCEL_FILE);
  const worksheet = workbook.Sheets[SHEET_NAME];
  // range: 1 skips the first row (the course title) and treats row 2 as the header row
  const data = XLSX.utils.sheet_to_json(worksheet, { range: 1 });
  res.json(data);
});

// PUT /assignment1/:rowIndex - Update Answer and Resources for a specific row
app.put("/assignment1/:rowIndex", (req, res) => {
  const rowIndex = parseInt(req.params.rowIndex);
  const { Answer, Resources } = req.body;

  const workbook = XLSX.readFile(EXCEL_FILE);
  const worksheet = workbook.Sheets[SHEET_NAME];
  const range = XLSX.utils.decode_range(worksheet["!ref"]);

  // Row 0 in the sheet is the course title, row 1 is the header row
  // Data rows start at row 2 (all 0-based)
  const headerRowIndex = 1;
  const dataStartRowIndex = 2;

  // Find which column holds "Answer" and "Resources"
  const answerColIndex = findColumnIndex(worksheet, headerRowIndex, range, "Answer");
  const resourcesColIndex = findColumnIndex(worksheet, headerRowIndex, range, "Resources");

  const actualRow = rowIndex + dataStartRowIndex;

  if (answerColIndex !== -1) {
    const cellAddr = XLSX.utils.encode_cell({ r: actualRow, c: answerColIndex });
    worksheet[cellAddr] = { t: "s", v: Answer };
  }

  if (resourcesColIndex !== -1) {
    const cellAddr = XLSX.utils.encode_cell({ r: actualRow, c: resourcesColIndex });
    worksheet[cellAddr] = { t: "s", v: Resources };
  }

  XLSX.writeFile(workbook, EXCEL_FILE);
  res.json({ message: "Updated successfully" });
});

function findColumnIndex(worksheet, headerRow, range, columnName) {
  for (let c = range.s.c; c <= range.e.c; c++) {
    const cellAddr = XLSX.utils.encode_cell({ r: headerRow, c });
    if (worksheet[cellAddr]?.v === columnName) {
      return c;
    }
  }
  return -1;
}

app.listen(3000, () => {
  console.log("Backend One is running on http://localhost:3000");
});
