import React, { useState } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import ItineraryBoard from '@/components/itinerary/ItineraryBoard';
import MapContainer from '@/components/map/MapContainer';
import AIPlanner from '@/components/ai/AIPlanner';
import WalkingSheep from '@/components/sheep/WalkingSheep';
import FallingPetals from '@/components/common/FallingPetals';
import { useTrip } from '@/contexts/TripContext';

const TripEditor = () => {
    const { currentTrip } = useTrip();
    const [isAIModalOpen, setIsAIModalOpen] = useState(false);

    return (
        <MainLayout>
             <FallingPetals />
             <WalkingSheep />
             <AIPlanner isOpen={isAIModalOpen} onClose={() => setIsAIModalOpen(false)} />
             {/* Header */}
             <div className="h-16 bg-white/80 backdrop-blur-sm border-b border-gray-200 flex items-center px-6 justify-between z-40 relative">
                <div>
                    <h1 className="text-2xl font-bold font-hand text-gray-800">
                        {currentTrip ? currentTrip.title : 'My Trip'}
                    </h1>
                    <p className="text-xs text-gray-500 font-body">
                        {currentTrip ? `${currentTrip.days.length} Days` : ''}
                    </p>
                </div>

                <div className="flex gap-2">
                    <button
                        onClick={() => setIsAIModalOpen(true)}
                        className="bg-primary text-white px-4 py-2 rounded-full font-bold shadow-md hover:bg-pink-400 transition-colors text-sm"
                    >
                        ✨ Ask AI
                    </button>
                    <button className="bg-white border border-gray-200 text-gray-600 px-4 py-2 rounded-full font-bold shadow-sm hover:bg-gray-50 transition-colors text-sm">
                        Share
                    </button>
                </div>
             </div>

             {/* Split View */}
             <div className="flex h-[calc(100vh-64px)]">
                <div className="flex-1 bg-paper relative">
                     {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-5 pointer-events-none"
                         style={{backgroundImage: 'radial-gradient(#444 1px, transparent 1px)', backgroundSize: '20px 20px'}}>
                    </div>
                    <ItineraryBoard />
                </div>

                <div className="hidden lg:block w-[400px] xl:w-[500px] bg-gray-100 border-l border-gray-200 relative">
                    <MapContainer />
                </div>
             </div>
        </MainLayout>
    );
};

export default TripEditor;
