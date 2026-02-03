'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight, Cloud, CloudOff } from 'lucide-react';
import * as Icons from 'lucide-react';
import { getHabitData, saveHabitData, isToday } from '@/lib/storage';
import { HABITS, getEmptyHabitData } from '@/lib/habits';
import { syncToSheet, getSheetUrl } from '@/lib/sheetsSync';

export default function HistoryTable({ refreshKey, onDataChange }) {
    const [weekOffset, setWeekOffset] = useState(0);
    const [syncing, setSyncing] = useState(null); // Track which cell is syncing

    const today = new Date();
    const hasSheetSync = !!getSheetUrl();

    // Calculate the week's days based on offset
    const weekDays = useMemo(() => {
        const days = [];
        const startDate = new Date(today);
        startDate.setDate(startDate.getDate() - 6 + (weekOffset * 7));

        for (let i = 0; i < 7; i++) {
            const date = new Date(startDate);
            date.setDate(startDate.getDate() + i);
            days.push({
                date,
                day: date.getDate(),
                month: date.toLocaleDateString('en-US', { month: 'short' }),
                dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
                isToday: isToday(date),
                isFuture: date > today,
                data: getHabitData(date) || {}
            });
        }
        return days;
    }, [weekOffset, refreshKey]);

    // Get week range text
    const weekRangeText = useMemo(() => {
        if (weekDays.length === 0) return '';
        const start = weekDays[0];
        const end = weekDays[6];
        if (start.month === end.month) {
            return `${start.day} - ${end.day} ${end.month}`;
        }
        return `${start.day} ${start.month} - ${end.day} ${end.month}`;
    }, [weekDays]);

    // Toggle habit directly in table
    const handleToggle = async (dayIndex, habitId) => {
        const dayInfo = weekDays[dayIndex];
        if (dayInfo.isFuture) return;

        const currentData = getHabitData(dayInfo.date) || getEmptyHabitData();
        const newValue = !currentData[habitId];
        const updatedData = { ...currentData, [habitId]: newValue };

        // Save to localStorage first
        saveHabitData(dayInfo.date, updatedData);
        onDataChange();

        // Sync to Google Sheet if configured
        if (hasSheetSync) {
            const cellKey = `${dayIndex}-${habitId}`;
            setSyncing(cellKey);
            await syncToSheet(dayInfo.date, updatedData);
            setSyncing(null);
        }
    };

    const goToPreviousWeek = () => setWeekOffset(prev => prev - 1);
    const goToNextWeek = () => {
        if (weekOffset < 0) setWeekOffset(prev => prev + 1);
    };
    const goToCurrentWeek = () => setWeekOffset(0);

    return (
        <div className="glass-card p-4 overflow-hidden">
            {/* Header with navigation */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={goToPreviousWeek}
                        className="p-2 rounded-xl bg-dark-800/50 hover:bg-dark-700/50 transition-colors"
                    >
                        <ChevronLeft className="w-4 h-4 text-dark-300" />
                    </motion.button>

                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={goToNextWeek}
                        disabled={weekOffset >= 0}
                        className={`p-2 rounded-xl transition-colors ${weekOffset >= 0
                                ? 'bg-dark-800/30 cursor-not-allowed'
                                : 'bg-dark-800/50 hover:bg-dark-700/50'
                            }`}
                    >
                        <ChevronRight className={`w-4 h-4 ${weekOffset >= 0 ? 'text-dark-600' : 'text-dark-300'}`} />
                    </motion.button>
                </div>

                <div className="flex items-center gap-2">
                    <h2 className="text-sm font-medium text-dark-200">{weekRangeText}</h2>
                    {hasSheetSync && (
                        <Cloud className="w-3.5 h-3.5 text-accent-mint" title="Syncing to Google Sheet" />
                    )}
                </div>

                {weekOffset !== 0 && (
                    <motion.button
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={goToCurrentWeek}
                        className="text-xs px-3 py-1.5 rounded-lg bg-primary-500/20 text-primary-300 
                       hover:bg-primary-500/30 transition-colors"
                    >
                        Today
                    </motion.button>
                )}
            </div>

            {/* Table */}
            <div className="overflow-x-auto -mx-4 px-4 pb-2">
                <table className="w-full min-w-[420px]">
                    <thead>
                        <tr>
                            <th className="text-left text-xs font-medium text-dark-400 pb-3 sticky left-0 bg-dark-900/95 backdrop-blur-sm z-10 pr-2 min-w-[110px]">
                                Habit
                            </th>
                            {weekDays.map((dayInfo, idx) => (
                                <th
                                    key={idx}
                                    className={`
                    text-center text-xs font-medium pb-3 px-1
                    ${dayInfo.isToday ? 'text-primary-400' : dayInfo.isFuture ? 'text-dark-600' : 'text-dark-400'}
                  `}
                                >
                                    <div>{dayInfo.dayName}</div>
                                    <div className={`
                    text-sm mt-0.5 w-8 h-8 mx-auto rounded-lg flex items-center justify-center
                    ${dayInfo.isToday ? 'bg-primary-500/30 text-primary-300 font-bold' : ''}
                  `}>
                                        {dayInfo.day}
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {HABITS.map((habit) => {
                            const IconComponent = Icons[habit.icon] || Icons.Circle;
                            return (
                                <tr key={habit.id} className="border-t border-dark-700/50">
                                    <td className="py-2.5 sticky left-0 bg-dark-900/95 backdrop-blur-sm z-10 pr-2">
                                        <div className="flex items-center gap-2">
                                            <div className={`
                        w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0
                        bg-gradient-to-br ${habit.color}
                      `}>
                                                <IconComponent className="w-3.5 h-3.5 text-white" />
                                            </div>
                                            <div className="min-w-0">
                                                <span className="text-xs text-dark-200 block truncate">{habit.shortName}</span>
                                                {habit.subLabel && (
                                                    <span className={`
                            text-[10px] px-1 py-0.5 rounded
                            ${habit.subLabel === 'Morning'
                                                            ? 'bg-amber-500/20 text-amber-300'
                                                            : 'bg-violet-500/20 text-violet-300'
                                                        }
                          `}>
                                                        {habit.subLabel}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </td>
                                    {weekDays.map((dayInfo, idx) => {
                                        const isChecked = dayInfo.data[habit.id];
                                        const isDisabled = dayInfo.isFuture;
                                        const isSyncingCell = syncing === `${idx}-${habit.id}`;
                                        return (
                                            <td key={idx} className="text-center py-2.5 px-1">
                                                <motion.button
                                                    whileTap={!isDisabled ? { scale: 0.85 } : {}}
                                                    onClick={() => handleToggle(idx, habit.id)}
                                                    disabled={isDisabled}
                                                    className={`
                            w-8 h-8 mx-auto rounded-lg flex items-center justify-center
                            transition-all duration-200
                            ${isDisabled
                                                            ? 'bg-dark-800/20 cursor-not-allowed'
                                                            : isChecked
                                                                ? 'bg-accent-mint/25 border border-accent-mint/50 cursor-pointer'
                                                                : 'bg-dark-800/50 border border-dark-700/50 hover:border-dark-600 cursor-pointer'
                                                        }
                          `}
                                                >
                                                    {isChecked && (
                                                        <motion.div
                                                            initial={{ scale: 0 }}
                                                            animate={{ scale: 1 }}
                                                            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                                                        >
                                                            <Check className="w-4 h-4 text-accent-mint" strokeWidth={3} />
                                                        </motion.div>
                                                    )}
                                                </motion.button>
                                            </td>
                                        );
                                    })}
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
