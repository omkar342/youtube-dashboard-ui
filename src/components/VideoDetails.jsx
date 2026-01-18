import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { FaEdit, FaSave, FaTimes } from 'react-icons/fa';

const VideoDetails = ({ videoId }) => {
    const { token } = useAuth();
    const [video, setVideo] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({ title: '', description: '' });
    const [loading, setLoading] = useState(true);

    const fetchVideo = async () => {
        try {
            const res = await axios.get(`http://localhost:5000/api/youtube/video/${videoId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setVideo(res.data);
            setFormData({ 
                title: res.data.snippet.title, 
                description: res.data.snippet.description 
            });
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    useEffect(() => {
        if (videoId && token) {
            setLoading(true);
            fetchVideo();
        }
    }, [videoId, token]);

    const handleSave = async () => {
        try {
            await axios.put(`http://localhost:5000/api/youtube/video/${videoId}`, formData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setIsEditing(false);
            fetchVideo(); // Refresh
        } catch (err) {
            console.error('Failed to update video', err);
            alert('Failed to update video');
        }
    };

    if (loading) return <div>Loading details...</div>;
    if (!video) return <div>Video not found</div>;

    return (
        <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <div className="flex justify-between items-start mb-4">
                <h2 className="text-lg font-bold text-gray-800">Video Details</h2>
                {!isEditing ? (
                    <button onClick={() => setIsEditing(true)} className="text-blue-600 hover:text-blue-800 flex items-center gap-1">
                        <FaEdit /> Edit
                    </button>
                ) : (
                    <div className="flex gap-2">
                        <button onClick={() => setIsEditing(false)} className="text-gray-500 hover:text-gray-700"><FaTimes /></button>
                        <button onClick={handleSave} className="text-green-600 hover:text-green-800 flex items-center gap-1"><FaSave /> Save</button>
                    </div>
                )}
            </div>

            {isEditing ? (
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Title</label>
                        <input 
                            type="text" 
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                            value={formData.title}
                            onChange={(e) => setFormData({...formData, title: e.target.value})}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Description</label>
                        <textarea 
                            rows={5}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                            value={formData.description}
                            onChange={(e) => setFormData({...formData, description: e.target.value})}
                        />
                    </div>
                </div>
            ) : (
                <div>
                     <div className="aspect-w-16 aspect-h-9 mb-4">
                        <img 
                            src={video.snippet.thumbnails.maxres?.url || video.snippet.thumbnails.medium.url} 
                            alt={video.snippet.title} 
                            className="w-full h-64 object-cover rounded-md" 
                        />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{video.snippet.title}</h3>
                    <div className="text-sm text-gray-500 mb-4 flex gap-4">
                        <span>👁️ {video.statistics.viewCount} views</span>
                        <span>❤️ {video.statistics.likeCount} likes</span>
                        <span>💬 {video.statistics.commentCount} comments</span>
                    </div>
                    <p className="text-gray-700 whitespace-pre-wrap text-sm">{video.snippet.description}</p>
                </div>
            )}
        </div>
    );
};

export default VideoDetails;
