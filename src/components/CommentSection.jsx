import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { FaReply, FaTrash } from 'react-icons/fa';

const CommentSection = ({ videoId }) => {
    const { token } = useAuth();
    const [threads, setThreads] = useState([]);
    const [replyText, setReplyText] = useState({}); // Map of parentId -> text
    const [activeReply, setActiveReply] = useState(null); // parentId being replied to

    const fetchComments = async () => {
        try {
            const res = await axios.get(`http://localhost:5000/api/youtube/comments?videoId=${videoId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setThreads(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        if (videoId && token) fetchComments();
    }, [videoId, token]);

    const handleReply = async (parentId) => {
        if (!replyText[parentId]) return;
        try {
            await axios.post('http://localhost:5000/api/youtube/comments/reply', {
                parentId,
                text: replyText[parentId]
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchComments();
            setActiveReply(null);
            setReplyText({ ...replyText, [parentId]: '' });
        } catch (err) {
            console.error(err);
            alert('Failed to reply');
        }
    };

    const handleDelete = async (commentId) => {
        if (!window.confirm('Are you sure?')) return;
        try {
            await axios.delete(`http://localhost:5000/api/youtube/comments/${commentId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchComments();
        } catch (err) {
            console.error(err);
            alert('Failed to delete comment');
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-sm">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Comments</h2>
            <div className="space-y-6">
                {threads.map(thread => {
                    const topLevel = thread.snippet.topLevelComment.snippet;
                    const topLevelId = thread.snippet.topLevelComment.id;

                    return (
                        <div key={thread.id} className="border-b pb-4 last:border-0">
                            <div className="flex items-start gap-3">
                                <img src={topLevel.authorProfileImageUrl} alt="" className="w-8 h-8 rounded-full" />
                                <div className="flex-1">
                                    <div className="flex justify-between">
                                        <span className="font-semibold text-sm">{topLevel.authorDisplayName}</span>
                                        <button onClick={() => handleDelete(topLevelId)} className="text-gray-400 hover:text-red-500"><FaTrash /></button>
                                    </div>
                                    <p className="text-sm text-gray-800 mt-1">{topLevel.textDisplay}</p>
                                    
                                    <div className="mt-2 text-xs text-gray-500 flex items-center gap-4">
                                        <span>{new Date(topLevel.publishedAt).toLocaleDateString()}</span>
                                        <button onClick={() => setActiveReply(activeReply === thread.id ? null : thread.id)} className="text-blue-600 hover:underline flex items-center gap-1">
                                            <FaReply /> Reply
                                        </button>
                                    </div>

                                    {/* Reply Box */}
                                    {activeReply === thread.id && (
                                        <div className="mt-3 flex gap-2">
                                            <input 
                                                type="text" 
                                                placeholder="Write a reply..."
                                                className="flex-1 border border-gray-300 rounded px-2 py-1 text-sm"
                                                value={replyText[thread.id] || ''}
                                                onChange={(e) => setReplyText({ ...replyText, [thread.id]: e.target.value })}
                                            />
                                            <button onClick={() => handleReply(thread.id)} className="bg-blue-600 text-white px-3 py-1 rounded text-sm">Post</button>
                                        </div>
                                    )}

                                    {/* Replies List */}
                                    {thread.replies && (
                                        <div className="mt-4 pl-4 border-l-2 border-gray-100 space-y-3">
                                            {thread.replies.comments.map(reply => (
                                                <div key={reply.id} className="flex items-start gap-3">
                                                    <img src={reply.snippet.authorProfileImageUrl} alt="" className="w-6 h-6 rounded-full" />
                                                    <div className="flex-1">
                                                         <div className="flex justify-between">
                                                            <span className="font-semibold text-xs">{reply.snippet.authorDisplayName}</span>
                                                            <button onClick={() => handleDelete(reply.id)} className="text-gray-400 hover:text-red-500 text-xs"><FaTrash /></button>
                                                        </div>
                                                        <p className="text-sm text-gray-700">{reply.snippet.textDisplay}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default CommentSection;
