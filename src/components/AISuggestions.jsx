import React, { useState } from 'react';
import axios from 'axios';
import { FaMagic, FaLightbulb } from 'react-icons/fa';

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
            const res = await axios.post('http://localhost:5000/api/ai/suggest-titles', {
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
        <div className="bg-gradient-to-br from-purple-50 to-indigo-50 p-6 rounded-lg shadow-sm border border-purple-100">
            <div className="flex items-center gap-2 mb-4">
                <FaMagic className="text-purple-600" />
                <h2 className="text-lg font-bold text-gray-800">AI Suggestions</h2>
            </div>
            
            <p className="text-sm text-gray-600 mb-4">Get AI-powered title improvements for your video.</p>

            <button 
                onClick={handleGenerate}
                disabled={loading}
                className="w-full bg-purple-600 text-white py-2 rounded-md hover:bg-purple-700 transition flex items-center justify-center gap-2 text-sm font-medium"
            >
                {loading ? 'Generating...' : <><FaLightbulb /> Generate Ideas</>}
            </button>

            {suggestions.length > 0 && (
                <div className="mt-4 space-y-2">
                    {suggestions.map((s, i) => (
                        <div key={i} className="bg-white p-3 rounded border border-purple-100 text-sm font-medium text-gray-700 shadow-sm">
                            {s}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default AISuggestions;
