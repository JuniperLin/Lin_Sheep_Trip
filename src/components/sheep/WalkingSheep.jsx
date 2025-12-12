import React, { useState, useEffect, useRef } from 'react';
import { Camera } from 'lucide-react';
import { initializeApp } from "firebase/app";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
// Note: We need to handle Firebase config properly. For now we use the context or props.

const WalkingSheep = () => {
    const [isWalking, setIsWalking] = useState(false);
    // Default sheep SVG
    const [sheepImage, setSheepImage] = useState("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Ctext x='50%25' y='50%25' font-size='60' text-anchor='middle' dominant-baseline='middle'%3E🐑%3C/text%3E%3C/svg%3E");
    const [isUploading, setIsUploading] = useState(false);
    const timeoutRef = useRef(null);
    const fileInputRef = useRef(null);

    useEffect(() => {
        // Load from local storage
        const saved = localStorage.getItem('lin_sheep_avatar');
        if (saved) setSheepImage(saved);

        const handleScroll = () => {
            setIsWalking(true);
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            timeoutRef.current = setTimeout(() => setIsWalking(false), 150);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setIsUploading(true);
        try {
             const reader = new FileReader();
             reader.onloadend = () => {
                 setSheepImage(reader.result);
                 localStorage.setItem('lin_sheep_avatar', reader.result);
                 setIsUploading(false);
             };
             reader.readAsDataURL(file);

             // TODO: Add real Firebase Storage upload here if configured
        } catch (error) {
            console.error("Upload failed", error);
            setIsUploading(false);
        }
    };

    return (
        <div className="fixed bottom-4 right-4 z-50">
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageUpload}
                accept="image/*"
                className="hidden"
            />

            <div
                onClick={() => !isUploading && fileInputRef.current?.click()}
                className={`relative w-24 h-24 md:w-32 md:h-32 transition-all duration-300 cursor-pointer group ${isWalking ? 'animate-bounce-walk' : ''}`}
                title="Click to change avatar!"
            >
                <div className="w-full h-full rounded-full border-4 border-white shadow-xl overflow-hidden bg-white relative">
                    <img
                        src={sheepImage}
                        alt="Sheep Avatar"
                        className="w-full h-full object-cover"
                    />

                    {/* Upload Overlay */}
                    {isUploading && (
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                            <div className="animate-spin rounded-full h-8 w-8 border-2 border-white border-t-transparent"></div>
                        </div>
                    )}

                    {/* Hover Overlay */}
                    {!isUploading && (
                        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <Camera className="text-white w-6 h-6" />
                        </div>
                    )}
                </div>

                {/* Speech Bubble */}
                <div className={`absolute -top-10 -left-8 bg-white px-3 py-1 rounded-2xl shadow-md text-xs font-bold text-gray-600 transition-opacity duration-300 ${isWalking ? 'opacity-100' : 'opacity-0'}`}>
                    Let's go! 🌸
                    <div className="absolute bottom-[-4px] right-4 w-2 h-2 bg-white transform rotate-45"></div>
                </div>
            </div>
        </div>
    );
};

export default WalkingSheep;
