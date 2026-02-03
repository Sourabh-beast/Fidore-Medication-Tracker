'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import * as Icons from 'lucide-react';
import { getHabitById } from '@/lib/habits';
import { wasUsedYesterday, getLastUsedDate, getDaysAgoText } from '@/lib/storage';

export default function HabitItem({
    habit,
    isChecked,
    onToggle,
    isReadOnly = false,
    showHistory = true
}) {
    const IconComponent = Icons[habit.icon] || Icons.Circle;

    // Get usage history
    const usedYesterday = showHistory && wasUsedYesterday(habit.id);
    const lastUsedDate = !usedYesterday && showHistory ? getLastUsedDate(habit.id) : null;
    const daysAgoText = getDaysAgoText(lastUsedDate);

    const handleClick = () => {
        if (isReadOnly) return;
        onToggle(habit.id, !isChecked);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`
        flex items-center gap-3 p-4 rounded-2xl transition-all duration-300
        ${habit.special
                    ? 'bg-gradient-to-r from-dark-800/60 to-emerald-900/20 border border-emerald-500/20'
                    : 'bg-dark-800/40 hover:bg-dark-800/60'
                }
        ${isReadOnly ? 'opacity-75' : 'cursor-pointer active:scale-[0.98]'}
      `}
            onClick={handleClick}
        >
            {/* Icon */}
            <div className={`
        w-12 h-12 rounded-xl flex items-center justify-center
        bg-gradient-to-br ${habit.color} shadow-lg
        ${habit.special ? 'ring-2 ring-emerald-400/50' : ''}
      `}>
                <IconComponent className="w-6 h-6 text-white" />
            </div>

            {/* Text */}
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                    <h3 className="font-medium text-dark-100 truncate">
                        {habit.shortName}
                    </h3>
                    {habit.subLabel && (
                        <span className={`
              text-xs px-2 py-0.5 rounded-full
              ${habit.subLabel === 'Morning'
                                ? 'bg-amber-500/20 text-amber-300'
                                : 'bg-violet-500/20 text-violet-300'
                            }
            `}>
                            {habit.subLabel}
                        </span>
                    )}
                    {habit.special && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300">
                            Special
                        </span>
                    )}
                </div>

                {/* Usage History */}
                {showHistory && (usedYesterday || daysAgoText) && (
                    <p className={`text-xs mt-0.5 ${usedYesterday ? 'text-accent-mint' : 'text-dark-400'}`}>
                        {usedYesterday ? '✓ Used yesterday' : `Last used: ${daysAgoText}`}
                    </p>
                )}
            </div>

            {/* Checkbox */}
            <motion.div
                whileTap={!isReadOnly ? { scale: 0.9 } : {}}
                className={`
          habit-checkbox
          ${isChecked ? 'checked' : ''}
          ${isReadOnly ? 'cursor-not-allowed' : ''}
        `}
            >
                {isChecked && (
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    >
                        <Check className="w-4 h-4 text-white" strokeWidth={3} />
                    </motion.div>
                )}
            </motion.div>
        </motion.div>
    );
}
