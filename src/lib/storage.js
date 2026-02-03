// Storage key prefix
const STORAGE_KEY = 'fidore_habits_';

// Format date to YYYY-MM-DD string
export const formatDateKey = (date) => {
    const d = new Date(date);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

// Save habit data for a specific date
export const saveHabitData = (date, habitData) => {
    if (typeof window === 'undefined') return;
    const key = STORAGE_KEY + formatDateKey(date);
    localStorage.setItem(key, JSON.stringify({
        data: habitData,
        lastUpdated: new Date().toISOString()
    }));
};

// Get habit data for a specific date
export const getHabitData = (date) => {
    if (typeof window === 'undefined') return null;
    const key = STORAGE_KEY + formatDateKey(date);
    const stored = localStorage.getItem(key);
    if (!stored) return null;
    try {
        const parsed = JSON.parse(stored);
        return parsed.data || null;
    } catch {
        return null;
    }
};

// Get last used date for a specific habit
export const getLastUsedDate = (habitId) => {
    if (typeof window === 'undefined') return null;

    const today = new Date();
    // Check last 30 days
    for (let i = 1; i <= 30; i++) {
        const checkDate = new Date(today);
        checkDate.setDate(checkDate.getDate() - i);
        const data = getHabitData(checkDate);
        if (data && data[habitId]) {
            return checkDate;
        }
    }
    return null;
};

// Check if a habit was used yesterday
export const wasUsedYesterday = (habitId) => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const data = getHabitData(yesterday);
    return data ? data[habitId] === true : false;
};

// Get days ago text
export const getDaysAgoText = (date) => {
    if (!date) return null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const checkDate = new Date(date);
    checkDate.setHours(0, 0, 0, 0);

    const diffTime = today - checkDate;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} week${Math.floor(diffDays / 7) > 1 ? 's' : ''} ago`;
    return null;
};

// Calculate streak for all habits
export const calculateStreak = () => {
    if (typeof window === 'undefined') return 0;

    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Start checking from yesterday if today has incomplete habits
    const todayData = getHabitData(today);
    const todayComplete = todayData && Object.values(todayData).every(Boolean);

    let checkDate = new Date(today);
    if (!todayComplete) {
        checkDate.setDate(checkDate.getDate() - 1);
    }

    while (true) {
        const data = getHabitData(checkDate);
        if (!data || !Object.values(data).every(Boolean)) {
            break;
        }
        streak++;
        checkDate.setDate(checkDate.getDate() - 1);
    }

    return streak;
};

// Get all stored dates
export const getAllStoredDates = () => {
    if (typeof window === 'undefined') return [];

    const dates = [];
    for (let key in localStorage) {
        if (key.startsWith(STORAGE_KEY)) {
            dates.push(key.replace(STORAGE_KEY, ''));
        }
    }
    return dates;
};

// Get month data (for calendar view)
export const getMonthData = (year, month) => {
    if (typeof window === 'undefined') return {};

    const result = {};
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(year, month, day);
        const data = getHabitData(date);
        if (data) {
            const completed = Object.values(data).filter(Boolean).length;
            const total = Object.keys(data).length;
            result[day] = {
                completed,
                total,
                percentage: Math.round((completed / total) * 100)
            };
        }
    }

    return result;
};

// Check if a date is in the past (before today)
export const isPastDate = (date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const checkDate = new Date(date);
    checkDate.setHours(0, 0, 0, 0);
    return checkDate < today;
};

// Check if a date is today
export const isToday = (date) => {
    const today = new Date();
    const checkDate = new Date(date);
    return today.getFullYear() === checkDate.getFullYear() &&
        today.getMonth() === checkDate.getMonth() &&
        today.getDate() === checkDate.getDate();
};
