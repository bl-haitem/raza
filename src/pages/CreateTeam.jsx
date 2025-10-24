import React, { useState } from 'react';
import { Trophy, Star, DollarSign, Target, TrendingUp } from 'lucide-react';

// Temporary local player data
const playersData = [
  { id: 1, name: "Mohamed Ben Ali", team: "Setif University 1", position: "Forward", rating: 9.5, price: 12, goals: 3, assists: 2, image: "https://ui-avatars.com/api/?name=MA&background=ea580c&color=fff&bold=true" },
  { id: 2, name: "Youcef Rahmani", team: "Setif University 2", position: "Midfielder", rating: 9.2, price: 10, goals: 2, assists: 3, image: "https://ui-avatars.com/api/?name=YR&background=ea580c&color=fff&bold=true" },
  { id: 3, name: "Abderrahmane Zarrouki", team: "Ferhat Abbas University", position: "Defender", rating: 8.9, price: 8, goals: 1, assists: 1, image: "https://ui-avatars.com/api/?name=AZ&background=ea580c&color=fff&bold=true" },
  { id: 4, name: "Amine Bouaziz", team: "Setif University 1", position: "Goalkeeper", rating: 8.7, price: 9, goals: 0, assists: 0, image: "https://ui-avatars.com/api/?name=AB&background=ea580c&color=fff&bold=true" },
  { id: 5, name: "Karim Marzouki", team: "Setif University 2", position: "Forward", rating: 8.5, price: 11, goals: 2, assists: 1, image: "https://ui-avatars.com/api/?name=KM&background=ea580c&color=fff&bold=true" },
  { id: 6, name: "Riadh Cherifi", team: "Ferhat Abbas University", position: "Midfielder", rating: 8.3, price: 9, goals: 1, assists: 2, image: "https://ui-avatars.com/api/?name=RC&background=ea580c&color=fff&bold=true" },
  { id: 7, name: "Sofiane Hammadi", team: "Setif University 1", position: "Defender", rating: 8.0, price: 7, goals: 0, assists: 1, image: "https://ui-avatars.com/api/?name=SH&background=ea580c&color=fff&bold=true" },
  { id: 8, name: "Bilal Aissaoui", team: "Setif University 2", position: "Midfielder", rating: 7.8, price: 8, goals: 1, assists: 1, image: "https://ui-avatars.com/api/?name=BA&background=ea580c&color=fff&bold=true" },
  { id: 9, name: "Nabil Benmoussa", team: "Ferhat Abbas University", position: "Forward", rating: 7.5, price: 9, goals: 1, assists: 0, image: "https://ui-avatars.com/api/?name=NB&background=ea580c&color=fff&bold=true" },
  { id: 10, name: "Hicham Zerrouki", team: "Setif University 1", position: "Defender", rating: 7.3, price: 6, goals: 0, assists: 0, image: "https://ui-avatars.com/api/?name=HZ&background=ea580c&color=fff&bold=true" },
  { id: 11, name: "Farid Belkacem", team: "Setif University 2", position: "Midfielder", rating: 7.1, price: 7, goals: 0, assists: 1, image: "https://ui-avatars.com/api/?name=FB&background=ea580c&color=fff&bold=true" },
  { id: 12, name: "Walid Amrani", team: "Ferhat Abbas University", position: "Goalkeeper", rating: 6.9, price: 5, goals: 0, assists: 0, image: "https://ui-avatars.com/api/?name=WA&background=ea580c&color=fff&bold=true" },
];

export default function PlayerRatingsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [minRating, setMinRating] = useState('');
  const [maxRating, setMaxRating] = useState('');

  const filteredPlayers = playersData
    .filter(player => {
      const matchesName = player.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPrice = (minPrice === '' || player.price >= parseFloat(minPrice)) &&
                           (maxPrice === '' || player.price <= parseFloat(maxPrice));
      const matchesRating = (minRating === '' || player.rating >= parseFloat(minRating)) &&
                            (maxRating === '' || player.rating <= parseFloat(maxRating));
      return matchesName && matchesPrice && matchesRating;
    })
    .sort((a, b) => b.rating - a.rating);

  const getPositionColor = (position) => {
    switch(position) {
      case 'Forward': return 'text-red-500 bg-red-500/10 border-red-500/20';
      case 'Midfielder': return 'text-green-500 bg-green-500/10 border-green-500/20';
      case 'Defender': return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
      case 'Goalkeeper': return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
      default: return 'text-orange-500 bg-orange-500/10 border-orange-500/20';
    }
  };

  const getRatingColor = (rating) => {
    if (rating >= 9) return 'text-green-400';
    if (rating >= 8) return 'text-blue-400';
    if (rating >= 7) return 'text-yellow-400';
    return 'text-neutral-400';
  };

  const getRatingGrade = (rating) => {
    if (rating >= 9) return 'A+';
    if (rating >= 8.5) return 'A';
    if (rating >= 8) return 'B+';
    if (rating >= 7.5) return 'B';
    return 'C';
  };

  return (
    <div className="min-h-screen bg-neutral-950 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-neutral-950 via-neutral-900 to-black">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, rgba(235, 107, 34, 0.1) 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, rgba(235, 107, 34, 0.08) 0%, transparent 50%)`
        }}></div>
      </div>

      <div className="absolute inset-0 opacity-[0.015]" style={{
        backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 80px, rgba(235, 107, 34, 0.3) 80px, rgba(235, 107, 34, 0.3) 81px),
                         repeating-linear-gradient(90deg, transparent, transparent 80px, rgba(235, 107, 34, 0.3) 80px, rgba(235, 107, 34, 0.3) 81px)`
      }}></div>

      <div className="relative max-w-6xl mx-auto px-4 py-8 sm:px-6 sm:py-12">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-block bg-orange-500/10 border border-orange-500/20 px-3 py-1 rounded-full mb-4">
            <span className="text-orange-500 text-xs font-bold uppercase tracking-wider">Matchday 6</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-4 tracking-tight">
            Player <span className="text-orange-500">Ratings</span>
          </h1>
          <p className="text-neutral-400 text-lg sm:text-xl font-light">Best performers from the latest round</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div className="bg-gradient-to-br from-neutral-900/80 to-neutral-900/60 backdrop-blur-sm border border-orange-500/20 px-6 py-4 rounded-2xl text-center hover:border-orange-500/40 transition-all duration-300">
            <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8 text-orange-500 mx-auto mb-3" />
            <div className="text-orange-500 font-black text-2xl sm:text-3xl mb-1">{playersData.length}</div>
            <div className="text-neutral-500 text-xs sm:text-sm font-semibold uppercase tracking-wider">Players Rated</div>
          </div>
          <div className="bg-gradient-to-br from-neutral-900/80 to-neutral-900/60 backdrop-blur-sm border border-orange-500/20 px-6 py-4 rounded-2xl text-center hover:border-orange-500/40 transition-all duration-300">
            <Star className="w-6 h-6 sm:w-8 sm:h-8 text-orange-500 mx-auto mb-3" />
            <div className="text-orange-500 font-black text-2xl sm:text-3xl mb-1">{playersData[0].rating}</div>
            <div className="text-neutral-500 text-xs sm:text-sm font-semibold uppercase tracking-wider">Top Rating</div>
          </div>
          <div className="bg-gradient-to-br from-neutral-900/80 to-neutral-900/60 backdrop-blur-sm border border-orange-500/20 px-6 py-4 rounded-2xl text-center hover:border-orange-500/40 transition-all duration-300">
            <Target className="w-6 h-6 sm:w-8 sm:h-8 text-orange-500 mx-auto mb-3" />
            <div className="text-orange-500 font-black text-2xl sm:text-3xl mb-1">{playersData.reduce((sum, p) => sum + p.goals, 0)}</div>
            <div className="text-neutral-500 text-xs sm:text-sm font-semibold uppercase tracking-wider">Total Goals</div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-gradient-to-br from-neutral-900/80 to-neutral-900/60 backdrop-blur-sm border border-orange-500/20 p-4 sm:p-6 rounded-2xl mb-6 sm:mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            <div>
              <label className="block text-neutral-400 text-xs sm:text-sm font-medium mb-2">Search by Name</label>
              <input
                type="text"
                placeholder="Enter player name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-neutral-800/50 border border-neutral-700 rounded-lg px-3 py-2 sm:py-3 text-white placeholder-neutral-500 focus:border-orange-500/40 outline-none text-sm sm:text-base"
              />
            </div>
            <div>
              <label className="block text-neutral-400 text-xs sm:text-sm font-medium mb-2">Price Range (M)</label>
              <div className="flex gap-4">
                <input
                  type="number"
                  placeholder="Min"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="w-full bg-neutral-800/50 border border-neutral-700 rounded-lg px-3 py-2 sm:py-3 text-white placeholder-neutral-500 focus:border-orange-500/40 outline-none text-sm sm:text-base"
                />
                <input
                  type="number"
                  placeholder="Max"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-full bg-neutral-800/50 border border-neutral-700 rounded-lg px-3 py-2 sm:py-3 text-white placeholder-neutral-500 focus:border-orange-500/40 outline-none text-sm sm:text-base"
                />
              </div>
            </div>
            <div>
              <label className="block text-neutral-400 text-xs sm:text-sm font-medium mb-2">Rating Range</label>
              <div className="flex gap-4">
                <input
                  type="number"
                  step="0.1"
                  placeholder="Min"
                  value={minRating}
                  onChange={(e) => setMinRating(e.target.value)}
                  className="w-full bg-neutral-800/50 border border-neutral-700 rounded-lg px-3 py-2 sm:py-3 text-white placeholder-neutral-500 focus:border-orange-500/40 outline-none text-sm sm:text-base"
                />
                <input
                  type="number"
                  step="0.1"
                  placeholder="Max"
                  value={maxRating}
                  onChange={(e) => setMaxRating(e.target.value)}
                  className="w-full bg-neutral-800/50 border border-neutral-700 rounded-lg px-3 py-2 sm:py-3 text-white placeholder-neutral-500 focus:border-orange-500/40 outline-none text-sm sm:text-base"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Players List */}
        <div className="space-y-4">
          {filteredPlayers.map((player, index) => (
            <div
              key={player.id}
              className="bg-gradient-to-br from-neutral-900/70 to-neutral-900/50 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-neutral-800 hover:border-orange-500/40 transition-all duration-300 group"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4">
                {/* Rank */}
                <div className="flex-shrink-0 w-8 sm:w-12 text-center">
                  <div className={`text-xl sm:text-2xl font-black ${
                    index === 0 ? 'text-yellow-500' : 
                    index === 1 ? 'text-neutral-300' : 
                    index === 2 ? 'text-orange-600' : 
                    'text-neutral-600'
                  }`}>
                    #{index + 1}
                  </div>
                </div>

                {/* Player Image */}
                <div className="flex-shrink-0">
                  <div className="relative">
                    <div className="absolute inset-0 bg-orange-500/20 blur-xl rounded-full scale-75 sm:scale-100"></div>
                    <img
                      src={player.image}
                      alt={player.name}
                      className="relative w-12 h-12 sm:w-16 sm:h-16 rounded-xl border-2 border-orange-500/30 group-hover:border-orange-500/60 transition-all shadow-xl"
                    />
                  </div>
                </div>

                {/* Player Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-base sm:text-xl font-bold text-white mb-1 sm:mb-2 truncate">{player.name}</h3>
                  <div className="flex items-center gap-2 sm:gap-4 flex-wrap">
                    <span className="text-neutral-400 text-xs sm:text-sm font-medium truncate">{player.team}</span>
                    <span className={`px-2 py-0.5 rounded-lg text-xs font-bold border ${getPositionColor(player.position)}`}>
                      {player.position}
                    </span>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex items-center gap-1 sm:gap-2 mt-2 sm:mt-0">
                  {/* Rating */}
                  <div className="text-center bg-neutral-800/50 px-2 sm:px-3 py-1 sm:py-2 rounded-xl border border-neutral-700 min-w-[60px] sm:min-w-[70px]">
                    <div className={`text-2xl sm:text-3xl font-black mb-0.5 sm:mb-1 ${getRatingColor(player.rating)}`}>
                      {player.rating}
                    </div>
                    <div className="text-neutral-500 text-xs font-semibold uppercase mb-0.5 sm:mb-1">Rating</div>
                    <div className={`text-xs font-black ${getRatingColor(player.rating)}`}>
                      {getRatingGrade(player.rating)}
                    </div>
                  </div>

                  {/* Price */}
                  <div className="text-center bg-gradient-to-br from-orange-500/10 to-orange-600/10 border border-orange-500/20 px-2 sm:px-3 py-1 sm:py-2 rounded-xl min-w-[60px] sm:min-w-[70px]">
                    <div className="text-orange-500 font-black text-base sm:text-lg flex items-center gap-1 justify-center mb-0.5 sm:mb-1">
                      <DollarSign className="w-3 h-3 sm:w-4 sm:h-4" />
                      {player.price}M
                    </div>
                    <div className="text-neutral-500 text-xs font-semibold uppercase">Price</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {filteredPlayers.length === 0 && (
            <div className="text-center text-neutral-400 py-12">
              No players match your search criteria.
            </div>
          )}
        </div>

        {/* Footer Note */}
        <div className="text-center mt-12 sm:mt-16 pt-8 sm:pt-12 border-t border-neutral-800/50">
          <div className="inline-flex items-center gap-3 text-neutral-600 text-sm">
            <div className="w-16 h-px bg-neutral-800"></div>
            <Trophy className="w-5 h-5 text-orange-500/50" />
            <span className="font-medium">Updated after each matchday</span>
            <Trophy className="w-5 h-5 text-orange-500/50" />
            <div className="w-16 h-px bg-neutral-800"></div>
          </div>
        </div>
      </div>
    </div>
  );
}