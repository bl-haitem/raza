import React from 'react';
import { Link, useLocation } from "react-router-dom";
import { Trophy, Users, Target, Award } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();
  
  const activeClass = "bg-gradient-to-r from-orange-500 to-orange-600 text-white hover:from-orange-600 hover:to-orange-700 transition-all duration-300 font-bold shadow-lg shadow-orange-500/20";
  const inactiveClass = "text-neutral-400 hover:text-white hover:bg-neutral-900/50 transition-all duration-300 font-medium";

  return (
    <nav className="bg-neutral-950/95 backdrop-blur-lg border-b border-neutral-800/50 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-orange-500/20 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <img 
                src="https://i.top4top.io/p_3561gkuux1.jpg"
                alt="RASA Logo"
                className="relative w-10 h-10 rounded-full border-2 border-orange-500/30 group-hover:border-orange-500/60 transition-all duration-300"
              />
            </div>
            <div>
              <h1 className="text-xl font-black text-white tracking-tight">
                RASA <span className="text-orange-500">FANTAZYCUP</span>
              </h1>
              <p className="text-xs text-neutral-500 font-medium">University League</p>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-2">
            <Link 
              to="/" 
              className={`flex items-center gap-2 px-4 py-2 rounded-lg ${location.pathname === '/' ? activeClass : inactiveClass}`}
            >
              <Trophy className="w-4 h-4" />
              <span className="hidden md:inline">Home</span>
            </Link>
            
            <Link 
              to="/create-team" 
              className={`flex items-center gap-2 px-4 py-2 rounded-lg ${location.pathname === '/create-team' ? activeClass : inactiveClass}`}
            >
              <Users className="w-4 h-4" />
              <span className="hidden md:inline">Tournement</span>
            </Link>
            
            <Link 
              to="/my-team" 
              className={`flex items-center gap-2 px-4 py-2 rounded-lg ${location.pathname === '/my-team' ? activeClass : inactiveClass}`}
            >
              <Target className="w-4 h-4" />
              <span className="hidden md:inline">My Team</span>
            </Link>
            
            <Link 
              to="/leaderboard" 
              className={`flex items-center gap-2 px-4 py-2 rounded-lg ${location.pathname === '/leaderboard' ? activeClass : inactiveClass}`}
            >
              <Award className="w-4 h-4" />
              <span className="hidden md:inline">Leaderboard</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}