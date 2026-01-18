import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import VideoDetails from '../components/VideoDetails';
import CommentSection from '../components/CommentSection';
import NotesSection from '../components/NotesSection';
import AISuggestions from '../components/AISuggestions';
import DirectUpload from '../components/DirectUpload';

const Dashboard = () => {
    const { logout, user } = useAuth();
    // For now we can hardcode a video ID or let the user fetch one?
    // Requirement says: "On your app's home page, show details about your uploaded video by fetching via API."
    // This implies we should list videos or pick the latest one.
    // I will add a simple channel video selector or list the latest upload automatically.
    
    const [selectedVideoId, setSelectedVideoId] = useState(null); 
    // If null, show a selector or list of recent videos.

    return (
        <div className="min-h-screen bg-dark-900 flex flex-col">
            {/* Header */}
            <header className="bg-dark-800 shadow-sm sticky top-0 z-10 border-b border-dark-700">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                    <h1 className="text-xl font-bold text-white flex items-center gap-2">
                        <span className="text-primary">YouTube</span> Companion
                    </h1>
                    <div className="flex items-center gap-4">
                        <DirectUpload />
                        <div className="flex items-center gap-2">
                            {user?.picture && <img src={user.picture} alt={user.name} className="w-8 h-8 rounded-full" />}
                            <span className="text-sm font-medium text-gray-300 hidden sm:block">{user?.name}</span>
                        </div>
                        <button 
                            onClick={logout}
                            className="text-gray-400 hover:text-white text-sm"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
                {/* Video Selector - Temporary Implementation */}
                {!selectedVideoId ? (
                   <VideoSelector onSelect={setSelectedVideoId} />
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Left Column: Video Info & Edit */}
                        <div className="lg:col-span-2 space-y-6">
                            <button onClick={() => setSelectedVideoId(null)} className="text-primary hover:underline mb-2">&larr; Back to Videos</button>
                            <VideoDetails videoId={selectedVideoId} />
                            <CommentSection videoId={selectedVideoId} />
                        </div>

                        {/* Right Column: AI & Notes */}
                        <div className="space-y-6">
                             <AISuggestions videoId={selectedVideoId} />
                             <NotesSection videoId={selectedVideoId} />
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

// Helper Component to list recent videos
import axios from 'axios';
import { useEffect } from 'react';

const VideoSelector = ({ onSelect }) => {
    const { token } = useAuth();
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchVideos = async () => {
            if (!token) return;
            try {
                // Fetch channels uploads playlist
                // 1. Get Channel Details used 'mine'
                const channelRes = await axios.get(`https://www.googleapis.com/youtube/v3/channels?part=contentDetails&mine=true`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                
                if (channelRes.data.items.length === 0) {
                    setLoading(false);
                    return;
                }

                const uploadsPlaylistId = channelRes.data.items[0].contentDetails.relatedPlaylists.uploads;

                // 2. Get Playlist Items
                const res = await axios.get(`https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&playlistId=${uploadsPlaylistId}&maxResults=10`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                
                setVideos(res.data.items);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchVideos();
    }, [token]);

    if (loading) return <div className="text-center py-10">Loading videos...</div>;

    return (
        <div className="w-full">
            <h2 className="text-2xl font-bold mb-6">Select a Video to Manage</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {videos.map(video => (
                    <div 
                        key={video.snippet.resourceId.videoId} 
                        className="bg-dark-800 rounded-lg shadow hover:shadow-md transition cursor-pointer p-4 group border border-dark-700"
                        onClick={() => onSelect(video.snippet.resourceId.videoId)}
                    >
                        <img 
                            src={video.snippet.thumbnails.medium.url} 
                            alt={video.snippet.title} 
                            className="w-full h-40 object-cover rounded-md mb-3"
                        />
                        <h3 className="font-semibold text-white group-hover:text-primary line-clamp-2">{video.snippet.title}</h3>
                        <p className="text-gray-500 text-xs mt-2">{new Date(video.snippet.publishedAt).toLocaleDateString()}</p>
                    </div>
                ))}
            </div>
             {videos.length === 0 && <p>No videos found on this channel.</p>}
        </div>
    );
};

export default Dashboard;
