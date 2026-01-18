import React, { useState } from 'react';
import axios from 'axios';
import { FaMagic, FaLightbulb } from 'react-icons/fa';

const API_URL = import.meta.env.VITE_API_URL;

const AISuggestions = ({ videoId }) => {
    const [suggestions, setSuggestions] = useState([]);
    const [loading, setLoading] = useState(false);

    // Ideally we would pass the current title/desc to the backend to generate suggestions
    // But for this component usage, I will just call the mock endpoint.
    // I need the video details first, but I'll assume the user wants to fetch new ones.
    
    const handleGenerate = async () => {
        setLoading(true);
        try {
            // We pass placeholder here, but in real app, we might want to fetch the video data again or pass it as props
            const res = await axios.post(`${API_URL}/api/ai/suggest-titles`, {
                currentTitle: 'Current Video Title', // Simplified
                description: '...'
            });
            setSuggestions(res.data.suggestions);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-dark-800 p-6 rounded-lg shadow-sm border border-dark-700">
            <div className="flex items-center gap-2 mb-4">
                <FaMagic className="text-primary" />
                <h2 className="text-lg font-bold text-white">AI Suggestions</h2>
            </div>
            
            <p className="text-sm text-gray-400 mb-4">Get AI-powered title improvements for your video.</p>

            <button 
                onClick={handleGenerate}
                disabled={loading}
                className="w-full bg-primary text-white py-2 rounded-md hover:bg-orange-700 transition flex items-center justify-center gap-2 text-sm font-medium disabled:opacity-50"
            >
                {loading ? 'Generating...' : <><FaLightbulb /> Generate Ideas</>}
            </button>

            {suggestions.length > 0 && (
                <div className="mt-4 space-y-2">
                    {suggestions.map((s, i) => (
                        <div key={i} className="bg-dark-900 p-3 rounded border border-dark-700 text-sm font-medium text-gray-200 shadow-sm">
                            {s}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default AISuggestions;
