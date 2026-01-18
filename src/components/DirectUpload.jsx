import React from 'react';
import { FaUpload } from 'react-icons/fa';

const DirectUpload = () => {
    return (
        <a 
            href="https://studio.youtube.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-dark-700 hover:bg-dark-600 text-white px-4 py-2 rounded-md transition text-sm font-medium"
        >
            <FaUpload />
            <span>Upload Video</span>
        </a>
    );
};

export default DirectUpload;
