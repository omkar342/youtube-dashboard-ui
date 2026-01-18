import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaTrash, FaPen, FaSearch } from 'react-icons/fa';

const API_URL = import.meta.env.VITE_API_URL;

const NotesSection = ({ videoId }) => {
    const [notes, setNotes] = useState([]);
    const [search, setSearch] = useState('');
    const [formVisible, setFormVisible] = useState(false);
    const [newNote, setNewNote] = useState({ title: '', content: '', tags: '' });
    const [editingNoteId, setEditingNoteId] = useState(null);

    const fetchNotes = async () => {
        try {
            const res = await axios.get(`${API_URL}/api/notes/${videoId}`);
            setNotes(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        if (videoId) fetchNotes();
    }, [videoId]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const tagsArray = newNote.tags.split(',').map(t => t.trim()).filter(Boolean);
        try {
            if (editingNoteId) {
                await axios.put(`${API_URL}/api/notes/${editingNoteId}`, { ...newNote, tags: tagsArray });
            } else {
                await axios.post(`${API_URL}/api/notes`, { ...newNote, videoId, tags: tagsArray });
            }
            setFormVisible(false);
            setEditingNoteId(null);
            setNewNote({ title: '', content: '', tags: '' });
            fetchNotes();
        } catch (err) {
            console.error(err);
        }
    };

    const handleEdit = (note) => {
        setEditingNoteId(note._id);
        setNewNote({ title: note.title, content: note.content, tags: note.tags.join(', ') });
        setFormVisible(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete note?')) return;
        try {
            await axios.delete(`${API_URL}/api/notes/${id}`);
            fetchNotes();
        } catch (err) {
            console.error(err);
        }
    };

    const filteredNotes = notes.filter(n => 
        n.title.toLowerCase().includes(search.toLowerCase()) || 
        n.content.toLowerCase().includes(search.toLowerCase()) ||
        n.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
    );

    return (
        <div className="bg-dark-800 p-6 rounded-lg shadow-sm border border-dark-700">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-bold text-white">Notes & Ideas</h2>
                <button 
                    onClick={() => { setFormVisible(!formVisible); setEditingNoteId(null); setNewNote({title:'',content:'',tags:''}); }}
                    className="text-sm bg-dark-700 text-primary px-3 py-1 rounded hover:bg-dark-600"
                >
                    {formVisible ? 'Cancel' : '+ New Note'}
                </button>
            </div>

            {/* Search */}
            <div className="relative mb-4">
                <FaSearch className="absolute left-3 top-3 text-gray-500 text-sm" />
                <input 
                    type="text" 
                    placeholder="Search notes..." 
                    className="w-full pl-9 pr-4 py-2 bg-dark-900 border border-dark-700 rounded-md text-sm text-white focus:outline-none focus:border-primary"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {/* Form */}
            {formVisible && (
                <form onSubmit={handleSubmit} className="mb-6 bg-dark-900 p-4 rounded-lg border border-dark-700">
                    <input 
                        className="w-full mb-2 px-3 py-2 bg-dark-800 border border-dark-600 rounded text-sm text-white focus:outline-none focus:border-primary"
                        placeholder="Title"
                        required
                        value={newNote.title}
                        onChange={(e) => setNewNote({...newNote, title: e.target.value})}
                    />
                    <textarea 
                        className="w-full mb-2 px-3 py-2 bg-dark-800 border border-dark-600 rounded text-sm text-white focus:outline-none focus:border-primary"
                        placeholder="Jot down your ideas..."
                        required
                        rows={3}
                        value={newNote.content}
                        onChange={(e) => setNewNote({...newNote, content: e.target.value})}
                    />
                    <input 
                        className="w-full mb-3 px-3 py-2 bg-dark-800 border border-dark-600 rounded text-sm text-white focus:outline-none focus:border-primary"
                        placeholder="Tags (comma separated)"
                        value={newNote.tags}
                        onChange={(e) => setNewNote({...newNote, tags: e.target.value})}
                    />
                    <button type="submit" className="w-full bg-primary text-white py-2 rounded text-sm font-medium hover:bg-orange-700">Save Note</button>
                </form>
            )}

            {/* List */}
            <div className="space-y-3">
                {filteredNotes.length === 0 && <p className="text-gray-500 text-sm text-center">No notes found.</p>}
                {filteredNotes.map(note => (
                    <div key={note._id} className="border border-dark-700 bg-dark-900 p-3 rounded hover:border-primary transition">
                        <div className="flex justify-between items-start">
                            <h4 className="font-semibold text-white">{note.title}</h4>
                            <div className="flex gap-2">
                                <button onClick={() => handleEdit(note)} className="text-gray-500 hover:text-primary"><FaPen size={12}/></button>
                                <button onClick={() => handleDelete(note._id)} className="text-gray-500 hover:text-red-500"><FaTrash size={12}/></button>
                            </div>
                        </div>
                        <p className="text-sm text-gray-400 mt-1 whitespace-pre-wrap">{note.content}</p>
                        <div className="mt-2 flex flex-wrap gap-1">
                            {note.tags.map(tag => (
                                <span key={tag} className="bg-dark-800 text-gray-500 text-xs px-2 py-0.5 rounded-full border border-dark-700">#{tag}</span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default NotesSection;
