import React from "react";

export default function PlayerCard({ player, onAdd, disabled, isSelected }) {
  const positionColors = {
    GK: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    DEF: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    MID: "bg-green-500/20 text-green-400 border-green-500/30",
    FWD: "bg-red-500/20 text-red-400 border-red-500/30"
  };

  return (
    <div className={`bg-neutral-900 rounded-lg p-4 border-2 transition-all ${
      isSelected ? 'border-orange-500 opacity-50' : 'border-neutral-800 hover:border-orange-500/50'
    }`}>
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="text-white font-bold text-lg">{player.name}</h3>
          <p className="text-neutral-400 text-sm">{player.team}</p>
        </div>
        <span className={`px-2 py-1 rounded text-xs font-bold border ${positionColors[player.position]}`}>
          {player.position}
        </span>
      </div>

      <div className="flex items-center justify-between mb-3">
        <div className="text-orange-500 font-bold text-xl">${player.price}M</div>
        <div className="flex gap-2 text-xs text-neutral-400">
          {player.stats.goals > 0 && <span>⚽ {player.stats.goals}</span>}
          {player.stats.assists > 0 && <span>🎯 {player.stats.assists}</span>}
          {player.stats.cleanSheets > 0 && <span>🛡️ {player.stats.cleanSheets}</span>}
          {player.stats.saves > 0 && <span>🧤 {player.stats.saves}</span>}
        </div>
      </div>

      <button
        onClick={() => onAdd(player)}
        disabled={disabled}
        className={`w-full py-2 rounded-lg font-bold transition-all ${
          isSelected 
            ? 'bg-green-600 text-white cursor-not-allowed' 
            : disabled 
            ? 'bg-neutral-800 text-neutral-600 cursor-not-allowed'
            : 'bg-orange-600 hover:bg-orange-700 text-white'
        }`}
      >
        {isSelected ? '✓ Added' : 'Add Player'}
      </button>
    </div>
  );
}
