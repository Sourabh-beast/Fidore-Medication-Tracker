'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, X, Link, Check, Loader2, ExternalLink } from 'lucide-react';
import { getSheetUrl, saveSheetUrl } from '@/lib/sheetsSync';

export default function SettingsPanel({ isOpen, onClose }) {
    const [sheetUrl, setSheetUrl] = useState('');
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        const url = getSheetUrl();
        if (url) setSheetUrl(url);
    }, [isOpen]);

    const handleSave = () => {
        saveSheetUrl(sheetUrl.trim());
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    const handleClear = () => {
        setSheetUrl('');
        saveSheetUrl('');
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
                    />

                    {/* Panel */}
                    <motion.div
                        initial={{ opacity: 0, y: 100 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 100 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        className="fixed bottom-0 left-0 right-0 z-50 max-w-lg mx-auto"
                    >
                        <div className="glass-card rounded-b-none p-5 border-b-0">
                            {/* Header */}
                            <div className="flex items-center justify-between mb-5">
                                <h2 className="text-lg font-semibold text-dark-100 flex items-center gap-2">
                                    <Settings className="w-5 h-5 text-primary-400" />
                                    Settings
                                </h2>
                                <motion.button
                                    whileTap={{ scale: 0.9 }}
                                    onClick={onClose}
                                    className="p-2 rounded-xl bg-dark-800/50 hover:bg-dark-700/50"
                                >
                                    <X className="w-5 h-5 text-dark-400" />
                                </motion.button>
                            </div>

                            {/* Google Sheets Sync */}
                            <div className="space-y-4">
                                <div>
                                    <label className="text-sm font-medium text-dark-200 flex items-center gap-2 mb-2">
                                        <Link className="w-4 h-4 text-accent-mint" />
                                        Google Sheets Sync
                                    </label>
                                    <p className="text-xs text-dark-400 mb-3">
                                        Data automatically sync hoga Google Sheet me
                                    </p>

                                    <div className="flex gap-2">
                                        <input
                                            type="url"
                                            value={sheetUrl}
                                            onChange={(e) => setSheetUrl(e.target.value)}
                                            placeholder="Apps Script URL paste karo..."
                                            className="flex-1 px-4 py-3 bg-dark-800/50 border border-dark-700 rounded-xl
                               text-dark-100 text-sm placeholder:text-dark-500
                               focus:outline-none focus:border-primary-500/50"
                                        />
                                        <motion.button
                                            whileTap={{ scale: 0.95 }}
                                            onClick={handleSave}
                                            disabled={!sheetUrl.trim()}
                                            className={`
                        px-4 py-3 rounded-xl font-medium text-sm transition-all
                        ${saved
                                                    ? 'bg-accent-mint/20 text-accent-mint'
                                                    : 'bg-primary-500/20 text-primary-300 hover:bg-primary-500/30'
                                                }
                        disabled:opacity-50 disabled:cursor-not-allowed
                      `}
                                        >
                                            {saved ? <Check className="w-4 h-4" /> : 'Save'}
                                        </motion.button>
                                    </div>

                                    {sheetUrl && (
                                        <motion.button
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            onClick={handleClear}
                                            className="text-xs text-dark-500 hover:text-dark-400 mt-2"
                                        >
                                            Clear URL
                                        </motion.button>
                                    )}
                                </div>

                                {/* Instructions */}
                                <div className="p-4 bg-dark-800/30 rounded-xl border border-dark-700/50">
                                    <h3 className="text-sm font-medium text-dark-200 mb-2">Setup kaise kare?</h3>
                                    <ol className="text-xs text-dark-400 space-y-1.5 list-decimal list-inside">
                                        <li>New Google Sheet banao</li>
                                        <li>Extensions → Apps Script</li>
                                        <li>Code paste karo (project folder me file h)</li>
                                        <li>Deploy → New deployment → Web app</li>
                                        <li>URL copy karke yaha paste karo</li>
                                    </ol>
                                    <a
                                        href="https://docs.google.com/spreadsheets/create"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 text-xs text-primary-400 hover:text-primary-300 mt-3"
                                    >
                                        <ExternalLink className="w-3 h-3" />
                                        New Sheet banao
                                    </a>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
