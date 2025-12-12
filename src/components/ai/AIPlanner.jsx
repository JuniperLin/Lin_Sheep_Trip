import React, { useState } from 'react';
import { X, Sparkles, Settings } from 'lucide-react';
import { initializeGemini, generateItinerary } from '@/services/gemini';
import { useTrip } from '@/contexts/TripContext';

const AIPlanner = ({ isOpen, onClose }) => {
    const { addTrip } = useTrip();
    const [prompt, setPrompt] = useState('');
    const [apiKey, setApiKey] = useState(localStorage.getItem('gemini_api_key') || '');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [showSettings, setShowSettings] = useState(false);

    const handleGenerate = async () => {
        if (!apiKey) {
            setShowSettings(true);
            return;
        }

        setLoading(true);
        setError('');

        try {
            initializeGemini(apiKey);
            const result = await generateItinerary(prompt, 3); // Default 3 days for now

            const newTrip = {
                id: `trip-${Date.now()}`,
                title: prompt.substring(0, 20) + '...',
                startDate: result.days[0].date,
                days: result.days.map((day, idx) => ({
                    id: `day-${Date.now()}-${idx}`,
                    date: day.date,
                    activities: day.activities.map((act, actIdx) => ({
                        id: `act-${Date.now()}-${idx}-${actIdx}`,
                        ...act
                    }))
                }))
            };

            addTrip(newTrip);
            onClose();
            alert('Trip generated successfully! Check your sidebar.');

        } catch (err) {
            setError(err.message || "Failed to generate");
        } finally {
            setLoading(false);
        }
    };

    const saveKey = () => {
        localStorage.setItem('gemini_api_key', apiKey);
        setShowSettings(false);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
            <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl transform transition-all">
                <div className="bg-primary/10 p-4 border-b border-primary/20 flex justify-between items-center">
                    <h2 className="text-xl font-hand font-bold text-primary flex items-center gap-2">
                        <Sparkles size={20} /> AI Travel Planner
                    </h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <X size={20} />
                    </button>
                </div>

                <div className="p-6">
                    {showSettings ? (
                        <div className="space-y-4">
                            <label className="block text-sm font-bold text-gray-700">Gemini API Key</label>
                            <input
                                type="password"
                                value={apiKey}
                                onChange={(e) => setApiKey(e.target.value)}
                                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:outline-none"
                                placeholder="Enter your Google Gemini API Key"
                            />
                            <div className="flex justify-end gap-2">
                                <button onClick={() => setShowSettings(false)} className="px-4 py-2 text-gray-500">Cancel</button>
                                <button onClick={saveKey} className="px-4 py-2 bg-primary text-white rounded-lg font-bold">Save Key</button>
                            </div>
                            <p className="text-xs text-gray-400 mt-2">
                                Your key is stored locally in your browser.
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <div className="flex justify-end">
                                <button onClick={() => setShowSettings(true)} className="text-gray-400 hover:text-primary">
                                    <Settings size={16} />
                                </button>
                            </div>

                            <textarea
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                placeholder="E.g., A 3-day romantic trip to Kyoto with lots of ramen and temples..."
                                className="w-full h-32 p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:outline-none resize-none font-hand text-lg"
                            />

                            {error && <p className="text-red-500 text-sm">{error}</p>}

                            <button
                                onClick={handleGenerate}
                                disabled={loading || !prompt.trim()}
                                className="w-full py-3 bg-gradient-to-r from-primary to-pink-400 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {loading ? (
                                    <>Processing...</>
                                ) : (
                                    <>Generate Plan ✨</>
                                )}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AIPlanner;
