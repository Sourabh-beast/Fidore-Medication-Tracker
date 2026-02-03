'use client';

import { motion } from 'framer-motion';
import { Flame, Trophy, Star } from 'lucide-react';

export default function StreakCounter({ streak }) {
    // Determine streak tier for visual feedback
    const getStreakTier = () => {
        if (streak >= 30) return { icon: Trophy, color: 'from-amber-400 to-yellow-500', label: 'Champion!' };
        if (streak >= 14) return { icon: Star, color: 'from-violet-400 to-purple-500', label: 'Amazing!' };
        if (streak >= 7) return { icon: Flame, color: 'from-orange-400 to-red-500', label: 'On Fire!' };
        if (streak >= 3) return { icon: Flame, color: 'from-amber-400 to-orange-500', label: 'Keep Going!' };
        return { icon: Flame, color: 'from-gray-400 to-gray-500', label: 'Start Streak' };
    };

    const tier = getStreakTier();
    const Icon = tier.icon;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-4 flex items-center justify-between"
        >
            <div className="flex items-center gap-3">
                <div className={`
          w-12 h-12 rounded-xl flex items-center justify-center
          bg-gradient-to-br ${tier.color} shadow-lg
        `}>
                    <Icon className="w-6 h-6 text-white" />
                </div>
                <div>
                    <p className="text-xs text-dark-400 uppercase tracking-wider">Current Streak</p>
                    <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-dark-100">{streak}</span>
                        <span className="text-sm text-dark-400">days</span>
                    </div>
                </div>
            </div>

            {streak > 0 && (
                <motion.span
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`
            text-xs font-medium px-3 py-1.5 rounded-full
            bg-gradient-to-r ${tier.color} text-white
          `}
                >
                    {tier.label}
                </motion.span>
            )}
        </motion.div>
    );
}
