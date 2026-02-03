'use client';

import { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HABITS } from '@/lib/habits';
import { isToday } from '@/lib/storage';
import HabitItem from './HabitItem';

export default function HabitList({ selectedDate, habitData, onToggleHabit }) {
    const isViewingToday = isToday(selectedDate);

    // Format date for display
    const formattedDate = useMemo(() => {
        const options = { weekday: 'long', month: 'short', day: 'numeric' };
        return selectedDate.toLocaleDateString('en-US', options);
    }, [selectedDate]);

    // Group habits by category
    const groupedHabits = useMemo(() => {
        const groups = {};
        HABITS.forEach(habit => {
            if (!groups[habit.category]) {
                groups[habit.category] = [];
            }
            groups[habit.category].push(habit);
        });
        return groups;
    }, []);

    const categoryLabels = {
        haircare: '💆 Hair Care',
        supplement: '💊 Supplements',
        skincare: '✨ Skin Care'
    };

    return (
        <div className="glass-card p-4 mt-4">
            {/* Header */}
            <div className="mb-4">
                <h2 className="text-lg font-semibold text-dark-100">
                    {isViewingToday ? "Today" : formattedDate}
                </h2>
                <p className="text-xs text-dark-400 mt-0.5">
                    Tap to mark what you used
                </p>
            </div>

            {/* Habit Groups */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={selectedDate.toISOString()}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                >
                    {Object.entries(groupedHabits).map(([category, habits]) => (
                        <div key={category}>
                            <h3 className="text-xs font-medium text-dark-400 uppercase tracking-wider mb-2 px-1">
                                {categoryLabels[category] || category}
                            </h3>
                            <div className="space-y-2">
                                {habits.map((habit, index) => (
                                    <motion.div
                                        key={habit.id}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                    >
                                        <HabitItem
                                            habit={habit}
                                            isChecked={habitData?.[habit.id] || false}
                                            onToggle={onToggleHabit}
                                            isReadOnly={false}
                                            showHistory={isViewingToday}
                                        />
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    ))}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
