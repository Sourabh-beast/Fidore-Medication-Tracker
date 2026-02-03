'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Settings } from 'lucide-react';
import HistoryTable from '@/components/HistoryTable';
import SettingsPanel from '@/components/SettingsPanel';

export default function Home() {
    const [refreshKey, setRefreshKey] = useState(0);
    const [mounted, setMounted] = useState(false);
    const [showSettings, setShowSettings] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Handle data change - trigger refresh
    const handleDataChange = useCallback(() => {
        setRefreshKey(k => k + 1);
    }, []);

    // Show skeleton during SSR
    if (!mounted) {
        return (
            <main className="min-h-screen p-4 pt-8 pb-8 max-w-lg mx-auto">
                <div className="animate-pulse">
                    <div className="h-8 bg-dark-800 rounded-lg w-32 mb-6"></div>
                    <div className="h-96 bg-dark-800 rounded-2xl"></div>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen p-4 pt-8 pb-8 max-w-lg mx-auto">
            {/* Header */}
            <motion.header
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 flex items-start justify-between"
            >
                <div>
                    <h1 className="text-2xl font-bold gradient-text">Fidore</h1>
                    <p className="text-sm text-dark-400">Tap to mark</p>
                </div>

                <div className="flex items-center gap-2">
                    {/* Started date badge */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-dark-800/60 border border-dark-700/50"
                    >
                        <Sparkles className="w-3 h-3 text-primary-400" />
                        <span className="text-xs text-dark-300">
                            <span className="text-primary-300 font-medium">31 Jan</span>
                        </span>
                    </motion.div>

                    {/* Settings button */}
                    <motion.button
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setShowSettings(true)}
                        className="p-2.5 rounded-full bg-dark-800/60 border border-dark-700/50 
                       hover:border-primary-500/30 transition-colors"
                    >
                        <Settings className="w-4 h-4 text-dark-300" />
                    </motion.button>
                </div>
            </motion.header>

            {/* History Table - Main UI */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
            >
                <HistoryTable
                    refreshKey={refreshKey}
                    onDataChange={handleDataChange}
                />
            </motion.div>

            {/* Settings Panel */}
            <SettingsPanel
                isOpen={showSettings}
                onClose={() => setShowSettings(false)}
            />
        </main>
    );
}
