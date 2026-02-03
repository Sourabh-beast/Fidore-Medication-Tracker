'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getMonthData, isToday } from '@/lib/storage';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

export default function Calendar({ selectedDate, onSelectDate, refreshKey }) {
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [direction, setDirection] = useState(0);

    // Get current view data
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    // Get month data for completion indicators
    const monthData = useMemo(() => {
        return getMonthData(year, month);
    }, [year, month, refreshKey]);

    // Calculate calendar grid
    const calendarDays = useMemo(() => {
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const daysInPrevMonth = new Date(year, month, 0).getDate();

        const days = [];

        // Previous month days
        for (let i = firstDay - 1; i >= 0; i--) {
            days.push({
                day: daysInPrevMonth - i,
                isCurrentMonth: false,
                date: new Date(year, month - 1, daysInPrevMonth - i)
            });
        }

        // Current month days
        for (let i = 1; i <= daysInMonth; i++) {
            const date = new Date(year, month, i);
            days.push({
                day: i,
                isCurrentMonth: true,
                date,
                isToday: isToday(date),
                data: monthData[i]
            });
        }

        // Next month days to fill the grid
        const remaining = 42 - days.length;
        for (let i = 1; i <= remaining; i++) {
            days.push({
                day: i,
                isCurrentMonth: false,
                date: new Date(year, month + 1, i)
            });
        }

        return days;
    }, [year, month, monthData]);

    const navigateMonth = (delta) => {
        setDirection(delta);
        setCurrentMonth(prev => {
            const next = new Date(prev);
            next.setMonth(next.getMonth() + delta);
            return next;
        });
    };

    const isSameDay = (date1, date2) => {
        if (!date1 || !date2) return false;
        return date1.getFullYear() === date2.getFullYear() &&
            date1.getMonth() === date2.getMonth() &&
            date1.getDate() === date2.getDate();
    };

    const getCompletionClass = (data) => {
        if (!data) return '';
        if (data.percentage === 100) return 'complete';
        if (data.percentage > 0) return 'partial';
        return '';
    };

    return (
        <div className="glass-card p-4">
            {/* Month Navigation */}
            <div className="flex items-center justify-between mb-4">
                <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => navigateMonth(-1)}
                    className="p-2 rounded-xl bg-dark-800/50 hover:bg-dark-700/50 transition-colors"
                >
                    <ChevronLeft className="w-5 h-5 text-dark-300" />
                </motion.button>

                <AnimatePresence mode="wait">
                    <motion.h2
                        key={`${year}-${month}`}
                        initial={{ opacity: 0, y: direction * 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: direction * -10 }}
                        transition={{ duration: 0.2 }}
                        className="text-lg font-semibold text-dark-100"
                    >
                        {MONTHS[month]} {year}
                    </motion.h2>
                </AnimatePresence>

                <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => navigateMonth(1)}
                    className="p-2 rounded-xl bg-dark-800/50 hover:bg-dark-700/50 transition-colors"
                >
                    <ChevronRight className="w-5 h-5 text-dark-300" />
                </motion.button>
            </div>

            {/* Day Headers */}
            <div className="grid grid-cols-7 gap-1 mb-2">
                {DAYS.map(day => (
                    <div key={day} className="text-center text-xs font-medium text-dark-400 py-1">
                        {day}
                    </div>
                ))}
            </div>

            {/* Calendar Grid */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={`${year}-${month}`}
                    initial={{ opacity: 0, x: direction * 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction * -20 }}
                    transition={{ duration: 0.2 }}
                    className="grid grid-cols-7 gap-1"
                >
                    {calendarDays.map((dayInfo, index) => (
                        <motion.button
                            key={index}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => onSelectDate(dayInfo.date)}
                            className={`
                day-cell
                ${!dayInfo.isCurrentMonth ? 'text-dark-600' : 'text-dark-200'}
                ${dayInfo.isToday ? 'today' : ''}
                ${isSameDay(dayInfo.date, selectedDate) ? 'selected' : ''}
                ${dayInfo.data ? 'has-data ' + getCompletionClass(dayInfo.data) : ''}
              `}
                        >
                            {dayInfo.day}
                        </motion.button>
                    ))}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
