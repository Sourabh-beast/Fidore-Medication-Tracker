/**
 * FIDORE - Google Sheets Sync Script
 * ===================================
 * 
 * SETUP INSTRUCTIONS:
 * 1. Create a new Google Sheet
 * 2. Go to Extensions > Apps Script
 * 3. Delete any existing code and paste this entire file
 * 4. Click "Deploy" > "New deployment"
 * 5. Select type: "Web app"
 * 6. Set "Execute as": Me
 * 7. Set "Who has access": Anyone
 * 8. Click "Deploy" and copy the URL
 * 9. Paste the URL in Fidore app settings
 * 
 * SHEET FORMAT:
 * The script will automatically create columns:
 * Date | Anti Dandruff | Anti Hard Water | Biotin Morning | Biotin Evening | Gut Heal | Hair Serum | Derma Roller
 */

// Handle POST requests (save data)
function doPost(e) {
    try {
        const data = JSON.parse(e.postData.contents);

        if (data.action === 'save') {
            saveHabitData(data.date, data.data);
            return ContentService.createTextOutput(JSON.stringify({ success: true }))
                .setMimeType(ContentService.MimeType.JSON);
        }

        return ContentService.createTextOutput(JSON.stringify({ success: false, error: 'Unknown action' }))
            .setMimeType(ContentService.MimeType.JSON);

    } catch (error) {
        return ContentService.createTextOutput(JSON.stringify({ success: false, error: error.message }))
            .setMimeType(ContentService.MimeType.JSON);
    }
}

// Handle GET requests (load data)
function doGet(e) {
    try {
        const action = e.parameter.action;

        if (action === 'load') {
            const allData = loadAllHabitData();
            return ContentService.createTextOutput(JSON.stringify({ success: true, data: allData }))
                .setMimeType(ContentService.MimeType.JSON);
        }

        return ContentService.createTextOutput(JSON.stringify({ success: false, error: 'Unknown action' }))
            .setMimeType(ContentService.MimeType.JSON);

    } catch (error) {
        return ContentService.createTextOutput(JSON.stringify({ success: false, error: error.message }))
            .setMimeType(ContentService.MimeType.JSON);
    }
}

// Save habit data for a specific date
function saveHabitData(dateStr, habitData) {
    const sheet = getOrCreateSheet();
    const headers = getHeaders();

    // Find or create row for this date
    const dateCol = 1;
    const dataRange = sheet.getDataRange();
    const values = dataRange.getValues();

    let rowIndex = -1;
    for (let i = 1; i < values.length; i++) {
        if (formatDateForSheet(values[i][0]) === dateStr) {
            rowIndex = i + 1;
            break;
        }
    }

    // If date not found, add new row
    if (rowIndex === -1) {
        rowIndex = values.length + 1;
        sheet.getRange(rowIndex, 1).setValue(dateStr);
    }

    // Update habit columns
    const habitKeys = [
        'anti-dandruff', 'anti-hardwater', 'biotin-morning', 'biotin-evening',
        'gut-heal', 'hair-serum', 'derma-roller'
    ];

    habitKeys.forEach((key, index) => {
        const col = index + 2; // Start from column B
        const value = habitData[key] ? '✓' : '';
        sheet.getRange(rowIndex, col).setValue(value);
    });
}

// Load all habit data
function loadAllHabitData() {
    const sheet = getOrCreateSheet();
    const dataRange = sheet.getDataRange();
    const values = dataRange.getValues();

    const habitKeys = [
        'anti-dandruff', 'anti-hardwater', 'biotin-morning', 'biotin-evening',
        'gut-heal', 'hair-serum', 'derma-roller'
    ];

    const result = {};

    for (let i = 1; i < values.length; i++) {
        const dateStr = formatDateForSheet(values[i][0]);
        if (!dateStr) continue;

        const dayData = {};
        habitKeys.forEach((key, index) => {
            dayData[key] = values[i][index + 1] === '✓';
        });

        result[dateStr] = dayData;
    }

    return result;
}

// Get or create the main sheet
function getOrCreateSheet() {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName('Habits');

    if (!sheet) {
        sheet = ss.insertSheet('Habits');
        setupHeaders(sheet);
    }

    return sheet;
}

// Setup header row
function setupHeaders(sheet) {
    const headers = [
        'Date', 'Anti Dandruff', 'Anti Hard Water', 'Biotin (Morning)',
        'Biotin (Evening)', 'Gut Heal', 'Hair Serum', 'Derma Roller'
    ];

    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.getRange(1, 1, 1, headers.length)
        .setBackground('#1e293b')
        .setFontColor('#f1f5f9')
        .setFontWeight('bold');
    sheet.setFrozenRows(1);
}

// Get headers
function getHeaders() {
    return [
        'Date', 'Anti Dandruff', 'Anti Hard Water', 'Biotin (Morning)',
        'Biotin (Evening)', 'Gut Heal', 'Hair Serum', 'Derma Roller'
    ];
}

// Format date for comparison
function formatDateForSheet(date) {
    if (!date) return null;
    if (typeof date === 'string') return date;

    try {
        const d = new Date(date);
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    } catch (e) {
        return null;
    }
}
