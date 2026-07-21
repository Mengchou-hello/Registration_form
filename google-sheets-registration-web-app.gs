const SPREADSHEET_ID = "";
const SHEET_NAME = "Event Registrations";

const HEADERS = [
  "submitted_at",
  "form_type",
  "event_name",
  "name",
  "email",
  "gender",
  "phone",
  "referral",
  "seat_qty",
  "client_status",
  "accompany_name",
  "accompany_phone",
  "location",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "page_url",
  "language",
  "user_agent",
];

function doGet() {
  try {
    const spreadsheet = SPREADSHEET_ID
      ? SpreadsheetApp.openById(SPREADSHEET_ID)
      : SpreadsheetApp.getActiveSpreadsheet();

    const sheet = spreadsheet.getSheetByName(SHEET_NAME);

    // If the sheet doesn't exist yet, no one has registered — count is 0
    if (!sheet) {
      return ContentService
        .createTextOutput(JSON.stringify({ ok: true, count: 0 }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    const lastRow = sheet.getLastRow();
    const count = Math.max(0, lastRow - 1); // subtract 1 for header row

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, count: count }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(
        JSON.stringify({
          ok: false,
          error: err.toString()
        })
      )
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents);

    const spreadsheet = SPREADSHEET_ID
      ? SpreadsheetApp.openById(SPREADSHEET_ID)
      : SpreadsheetApp.getActiveSpreadsheet();

    let sheet = spreadsheet.getSheetByName(SHEET_NAME);

    if (!sheet) {
      sheet = spreadsheet.insertSheet(SHEET_NAME);
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
    }

    sheet.appendRow(
      HEADERS.map(header => payload[header] || "")
    );

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(
        JSON.stringify({
          ok: false,
          error: err.toString()
        })
      )
      .setMimeType(ContentService.MimeType.JSON);
  }
}