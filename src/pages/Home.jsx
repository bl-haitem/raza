import React from 'react';
import { Trophy, Users, Target, Award, Zap, ChevronRight, Star, TrendingUp } from 'lucide-react';

const BUDGET_LIMIT = 100;
const MAX_PLAYERS = 11;

export default function HomePage({ setCurrentPage }) {
  return (
    <div className="min-h-screen bg-neutral-950 relative overflow-hidden">
      {/* Elegant gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-neutral-950 via-neutral-900 to-black">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, rgba(235, 107, 34, 0.1) 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, rgba(235, 107, 34, 0.08) 0%, transparent 50%)`
        }}></div>
      </div>

      {/* Football field subtle pattern */}
      <div className="absolute inset-0 opacity-[0.015]" style={{
        backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 80px, rgba(235, 107, 34, 0.3) 80px, rgba(235, 107, 34, 0.3) 81px),
                         repeating-linear-gradient(90deg, transparent, transparent 80px, rgba(235, 107, 34, 0.3) 80px, rgba(235, 107, 34, 0.3) 81px)`
      }}></div>

      <div className="relative max-w-7xl mx-auto px-6 py-16">
        {/* Hero Section */}
        <div className="text-center mb-20">
          {/* Logo */}
          <div className="inline-flex items-center justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-orange-500/20 blur-3xl rounded-full"></div>
              <img 
                src="https://i.top4top.io/p_3561gkuux1.jpg"
                alt="RASA Logo"
                className="relative w-32 h-32 rounded-full shadow-2xl border-4 border-orange-500/30"
              />
            </div>
          </div>
          
          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl font-black text-white mb-2 tracking-tight">
            RASA <span className="text-orange-500">FANTAZYCUP</span>
          </h1>
          
          <div className="inline-block bg-gradient-to-r from-orange-500/10 to-orange-600/10 border border-orange-500/20 px-6 py-2 rounded-full mb-8">
            <p className="text-orange-500 font-bold text-sm uppercase tracking-wider">
              University Football Championship
            </p>
          </div>

          <p className="text-xl md:text-2xl text-neutral-400 font-light mb-14 max-w-3xl mx-auto leading-relaxed">
            Build your ultimate squad, compete with strategy, and dominate the leaderboard
          </p>

          {/* Tournament Stats */}
          <div className="flex flex-wrap justify-center gap-4 mb-14">
            <div className="bg-gradient-to-br from-neutral-900/80 to-neutral-900/60 backdrop-blur-sm border border-orange-500/20 px-10 py-6 rounded-2xl hover:border-orange-500/40 hover:shadow-lg hover:shadow-orange-500/10 transition-all duration-300">
              <div className="text-orange-500 font-black text-4xl mb-2">${BUDGET_LIMIT}M</div>
              <div className="text-neutral-500 text-sm font-semibold uppercase tracking-wider">Team Budget</div>
            </div>
            <div className="bg-gradient-to-br from-neutral-900/80 to-neutral-900/60 backdrop-blur-sm border border-orange-500/20 px-10 py-6 rounded-2xl hover:border-orange-500/40 hover:shadow-lg hover:shadow-orange-500/10 transition-all duration-300">
              <div className="text-orange-500 font-black text-4xl mb-2">{MAX_PLAYERS}</div>
              <div className="text-neutral-500 text-sm font-semibold uppercase tracking-wider">Squad Size</div>
            </div>
          </div>

          {/* CTA Button */}
          <button
            onClick={() => setCurrentPage('create')}
            className="group relative bg-gradient-to-r from-orange-500 to-orange-600 text-white px-12 py-5 rounded-xl text-lg font-bold shadow-xl shadow-orange-500/30 hover:shadow-2xl hover:shadow-orange-500/40 transition-all duration-300 transform hover:scale-[1.03] mb-5"
          >
            <span className="flex items-center gap-3">
              <Zap className="w-6 h-6" />
              Build Your Dream Team
              <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
          
          <p className="text-neutral-600 text-sm font-medium">
            🎮 Free to Play • 🚀 Instant Start • ⚡ No Registration
          </p>
        </div>

        {/* How It Works Section */}
        <div className="mb-24">
          <div className="text-center mb-14">
            <div className="inline-block bg-orange-500/10 border border-orange-500/20 px-4 py-1 rounded-full mb-4">
              <span className="text-orange-500 text-xs font-bold uppercase tracking-wider">Game Rules</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">How It Works</h2>
            <p className="text-neutral-500 text-lg max-w-2xl mx-auto">
              Three strategic steps to become the fantasy champion
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative bg-gradient-to-br from-neutral-900/70 to-neutral-900/50 backdrop-blur-sm rounded-3xl p-10 border border-neutral-800 group-hover:border-orange-500/40 transition-all duration-300 h-full">
                <div className="relative mb-8">
                  <div className="absolute inset-0 bg-orange-500/20 blur-xl rounded-full"></div>
                  <div className="relative bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl w-20 h-20 flex items-center justify-center shadow-xl shadow-orange-500/30">
                    <Users className="w-10 h-10 text-white" />
                  </div>
                </div>
                <div className="inline-block bg-orange-500 text-white font-black text-xs px-4 py-2 rounded-lg mb-5 uppercase tracking-wider">
                  Step 1
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 leading-tight">
                  Strategize Your Squad
                </h3>
                <p className="text-neutral-400 leading-relaxed text-base">
                  Select 11 elite players from university teams. Balance your budget wisely and build a winning formation.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative bg-gradient-to-br from-neutral-900/70 to-neutral-900/50 backdrop-blur-sm rounded-3xl p-10 border border-neutral-800 group-hover:border-orange-500/40 transition-all duration-300 h-full">
                <div className="relative mb-8">
                  <div className="absolute inset-0 bg-orange-500/20 blur-xl rounded-full"></div>
                  <div className="relative bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl w-20 h-20 flex items-center justify-center shadow-xl shadow-orange-500/30">
                    <TrendingUp className="w-10 h-10 text-white" />
                  </div>
                </div>
                <div className="inline-block bg-orange-500 text-white font-black text-xs px-4 py-2 rounded-lg mb-5 uppercase tracking-wider">
                  Step 2
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 leading-tight">
                  Monitor Real Performance
                </h3>
                <p className="text-neutral-400 leading-relaxed text-base">
                  Track live match stats and earn points based on goals, assists, saves, and defensive actions.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative bg-gradient-to-br from-neutral-900/70 to-neutral-900/50 backdrop-blur-sm rounded-3xl p-10 border border-neutral-800 group-hover:border-orange-500/40 transition-all duration-300 h-full">
                <div className="relative mb-8">
                  <div className="absolute inset-0 bg-orange-500/20 blur-xl rounded-full"></div>
                  <div className="relative bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl w-20 h-20 flex items-center justify-center shadow-xl shadow-orange-500/30">
                    <Trophy className="w-10 h-10 text-white" />
                  </div>
                </div>
                <div className="inline-block bg-orange-500 text-white font-black text-xs px-4 py-2 rounded-lg mb-5 uppercase tracking-wider">
                  Step 3
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 leading-tight">
                  Claim Victory
                </h3>
                <p className="text-neutral-400 leading-relaxed text-base">
                  Rise through the ranks, compete with fellow managers, and claim your spot as the ultimate champion.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mb-24">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-neutral-900/60 to-neutral-900/40 backdrop-blur-sm rounded-2xl p-8 border border-neutral-800 hover:border-orange-500/30 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="bg-orange-500/10 p-4 rounded-xl border border-orange-500/20">
                  <Zap className="w-7 h-7 text-orange-500" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">Live Scoring System</h3>
                  <p className="text-neutral-400 text-sm leading-relaxed">
                    Real-time points calculation as tournament matches progress
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-neutral-900/60 to-neutral-900/40 backdrop-blur-sm rounded-2xl p-8 border border-neutral-800 hover:border-orange-500/30 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="bg-orange-500/10 p-4 rounded-xl border border-orange-500/20">
                  <Target className="w-7 h-7 text-orange-500" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">Strategic Gameplay</h3>
                  <p className="text-neutral-400 text-sm leading-relaxed">
                    Make tactical decisions that impact your team's success
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-neutral-900/60 to-neutral-900/40 backdrop-blur-sm rounded-2xl p-8 border border-neutral-800 hover:border-orange-500/30 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="bg-orange-500/10 p-4 rounded-xl border border-orange-500/20">
                  <Star className="w-7 h-7 text-orange-500" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">Global Rankings</h3>
                  <p className="text-neutral-400 text-sm leading-relaxed">
                    Compete on leaderboards and prove your management skills
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action Banner */}
        <div className="bg-gradient-to-r from-orange-500/10 via-orange-600/10 to-orange-500/10 border border-orange-500/20 rounded-3xl p-12 text-center mb-16">
          <Trophy className="w-16 h-16 text-orange-500 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Compete?
          </h2>
          <p className="text-neutral-400 text-lg mb-8 max-w-2xl mx-auto">
            Join the ultimate university football fantasy league and showcase your strategic prowess
          </p>
          <button
            onClick={() => setCurrentPage('create')}
            className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-xl text-base font-bold shadow-lg shadow-orange-500/30 transition-all duration-300 transform hover:scale-105"
          >
            Create Your Team Now
          </button>
        </div>

        {/* Footer */}
        <div className="text-center pt-12 border-t border-neutral-800/50">
          <div className="inline-flex items-center gap-3 text-neutral-600 text-sm">
            <div className="w-16 h-px bg-neutral-800"></div>
            <Trophy className="w-5 h-5 text-orange-500/50" />
            <span className="font-medium">RASA University Football Fantasy League 2024</span>
            <Trophy className="w-5 h-5 text-orange-500/50" />
            <div className="w-16 h-px bg-neutral-800"></div>
          </div>
        </div>
      </div>
    </div>
  );
}