/**
 * Receives "Enter Your Details" submissions from the wedding site and
 * appends each one as a row in the "Guests" tab of this spreadsheet.
 *
 * Setup: paste this into Extensions → Apps Script of the Google Sheet,
 * then Deploy → New deployment → Web app (Execute as: Me, Access: Anyone).
 */

const SHEET_NAME = 'Guests';
const FIELDS  = ['first_name', 'last_name', 'email', 'street', 'apt', 'city', 'state', 'zip'];
const HEADERS = ['Submitted', 'First Name', 'Last Name', 'Email', 'Street', 'Apt/Suite', 'City', 'State', 'ZIP'];

function doPost(e) {
  const p = (e && e.parameter) || {};

  // Hidden "website" field: real guests never fill it in, spam bots do.
  if (p.website) return json({ result: 'success' });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    }

    // The leading apostrophe stores each value as plain text: ZIP codes keep
    // their leading zeros and nothing a guest types is run as a formula.
    const values = FIELDS.map((f) => "'" + String(p[f] || '').trim().slice(0, 500));
    sheet.appendRow([new Date(), ...values]);

    return json({ result: 'success' });
  } catch (err) {
    return json({ result: 'error', error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
