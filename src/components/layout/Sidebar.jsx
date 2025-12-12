import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { LogOut, User as UserIcon } from 'lucide-react';

const Sidebar = () => {
  const { currentUser, logout } = useAuth();

  return (
    <aside className="w-16 md:w-20 bg-white border-r border-gray-200 flex flex-col items-center py-6 h-screen sticky top-0 z-50">
      <div className="mb-8">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary/20 flex items-center justify-center text-2xl">
          🐑
        </div>
      </div>

      <nav className="flex-1 flex flex-col gap-4">
        {/* Navigation Items would go here */}
      </nav>

      <div className="mt-auto flex flex-col items-center gap-4">
        {currentUser && (
          <button
            onClick={logout}
            className="p-2 text-gray-400 hover:text-red-500 transition-colors"
            title="Logout"
          >
            <LogOut size={24} />
          </button>
        )}
        <div className="w-8 h-8 md:w-10 md:h-10 rounded-full overflow-hidden border-2 border-gray-200">
          {currentUser ? (
             <img src={currentUser.photoURL} alt="User" />
          ) : (
             <div className="w-full h-full bg-gray-100 flex items-center justify-center">
               <UserIcon size={20} className="text-gray-400"/>
             </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
