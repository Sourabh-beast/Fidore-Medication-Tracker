// Google Sheets Sync utilities

const SHEET_URL_KEY = 'fidore_sheet_url';

// Save sheet URL to localStorage
export const saveSheetUrl = (url) => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(SHEET_URL_KEY, url);
};

// Get sheet URL from localStorage
export const getSheetUrl = () => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(SHEET_URL_KEY);
};

// Sync data to Google Sheet
export const syncToSheet = async (date, habitData) => {
    const sheetUrl = getSheetUrl();
    if (!sheetUrl) return { success: false, error: 'No sheet URL configured' };

    try {
        const dateStr = formatDate(date);

        const response = await fetch(sheetUrl, {
            method: 'POST',
            mode: 'no-cors', // Required for Apps Script
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                action: 'save',
                date: dateStr,
                data: habitData
            })
        });

        return { success: true };
    } catch (error) {
        console.error('Sync error:', error);
        return { success: false, error: error.message };
    }
};

// Load all data from Google Sheet
export const loadFromSheet = async () => {
    const sheetUrl = getSheetUrl();
    if (!sheetUrl) return { success: false, error: 'No sheet URL configured' };

    try {
        // For loading, we need to use GET with JSONP-style callback
        const response = await fetch(`${sheetUrl}?action=load`, {
            method: 'GET',
        });

        const data = await response.json();
        return { success: true, data };
    } catch (error) {
        console.error('Load error:', error);
        return { success: false, error: error.message };
    }
};

// Format date for sheet
const formatDate = (date) => {
    const d = new Date(date);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
