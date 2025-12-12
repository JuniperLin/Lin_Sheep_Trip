import React from 'react';
import { useTrip } from '@/contexts/TripContext';

import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

// --- Components ---

function SortableItem(props) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({id: props.id});

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners} className="mb-2">
      {props.children}
    </div>
  );
}


const ActivityCard = ({ activity }) => {
    return (
        <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-grab active:cursor-grabbing flex gap-3 items-center">
            <div className="text-gray-400 font-bold w-12 text-sm">{activity.time}</div>
            <div className="flex-1">
                <h4 className="font-bold text-gray-800">{activity.title}</h4>
                <div className="text-xs text-gray-500 capitalize">{activity.type}</div>
            </div>
             {activity.location && <span className="text-xs text-primary">📍</span>}
        </div>
    )
}

const DayColumn = ({ day }) => {
    return (
        <div className="bg-white/50 p-4 rounded-xl border border-gray-200 min-w-[300px] flex-shrink-0 flex flex-col h-full max-h-[80vh]">
            <h3 className="font-hand text-2xl mb-4 text-primary font-bold">
                {new Date(day.date).toLocaleDateString(undefined, {weekday: 'long', month: 'short', day: 'numeric'})}
            </h3>

            <SortableContext
                items={day.activities.map(a => a.id)}
                strategy={verticalListSortingStrategy}
            >
                <div className="flex-1 overflow-y-auto space-y-3 p-1">
                    {day.activities.map(activity => (
                        <SortableItem key={activity.id} id={activity.id}>
                            <ActivityCard activity={activity} />
                        </SortableItem>
                    ))}
                </div>
            </SortableContext>

            <button className="mt-4 w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-400 hover:border-primary hover:text-primary transition-colors font-bold font-hand">
                + Add Activity
            </button>
        </div>
    )
}

const ItineraryBoard = () => {
    const { currentTrip, updateTrip } = useTrip();

    // We need sensors for DndKit
    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    if (!currentTrip) return <div className="p-10">Select a trip or create one!</div>;

    const handleDragEnd = (event) => {
        const {active, over} = event;

        if (active.id !== over.id) {
            // Logic to reorder items
            // This is complex because we have nested lists (Days -> Activities)
            // For this basic setup, I will assume we are just reordering within a single flat list for now to demonstrate,
            // or I'll implement the full nested logic in the next step.
            // For now, let's just log it to verify the UI interaction.
            console.log("Dragged", active.id, "to", over.id);
        }
    }

    return (
        <div className="h-full overflow-x-auto p-6">
            <div className="flex gap-6 h-full">
                <DndContext
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    onDragEnd={handleDragEnd}
                >
                    {currentTrip.days.map(day => (
                        <DayColumn key={day.id} day={day} />
                    ))}
                </DndContext>

                {/* Add Day Button */}
                 <div className="min-w-[50px] flex items-center justify-center">
                    <button className="w-12 h-12 rounded-full bg-white shadow-md text-gray-400 hover:text-primary hover:scale-110 transition-all text-2xl">
                        +
                    </button>
                 </div>
            </div>
        </div>
    );
};

export default ItineraryBoard;
