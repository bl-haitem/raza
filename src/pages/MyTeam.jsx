import React, { useEffect, useMemo, useState, useRef, useId } from "react";
import { Wallet, Shield, Star, Trophy, Users, TrendingUp, Zap, Crown, ChevronRight, X } from "lucide-react";

const BUDGET_LIMIT = 100;
const MAX_PLAYERS = 11;
const MAX_TRANSFERS_PER_ROUND = 3;

const initialPlayersData = [
  { id: 1, name: "Lionel Messi", position: "PLAYER", price: 11, team: "Inter Miami", rating: 5 },
  { id: 2, name: "Cristiano Ronaldo", position: "PLAYER", price: 10, team: "Al Nassr", rating: 5 },
  { id: 3, name: "Kevin De Bruyne", position: "PLAYER", price: 10, team: "Man City", rating: 5 },
  { id: 4, name: "Virgil van Dijk", position: "PLAYER", price: 9, team: "Liverpool", rating: 5 },
  { id: 5, name: "Manuel Neuer", position: "GK", price: 8, team: "Bayern", rating: 5 },
  { id: 6, name: "Kylian Mbappe", position: "PLAYER", price: 11, team: "Real Madrid", rating: 5 },
  { id: 7, name: "Neymar Jr", position: "PLAYER", price: 10, team: "Al Hilal", rating: 5 },
  { id: 8, name: "Sergio Ramos", position: "PLAYER", price: 8, team: "Sevilla", rating: 5 },
  { id: 9, name: "Alisson Becker", position: "GK", price: 5, team: "Liverpool", rating: 5 },
  { id: 10, name: "Luka Modric", position: "PLAYER", price: 9, team: "Real Madrid", rating: 5 },
  { id: 11, name: "Robert Lewandowski", position: "PLAYER", price: 12, team: "Barcelona", rating: 5 },
  { id: 12, name: "Thibaut Courtois", position: "GK", price: 7, team: "Real Madrid", rating: 5 },
  { id: 13, name: "Karim Benzema", position: "PLAYER", price: 10, team: "Al Ittihad", rating: 5 },
  { id: 14, name: "N'Golo Kante", position: "PLAYER", price: 8, team: "Al Ittihad", rating: 5 },
  { id: 15, name: "Andrew Robertson", position: "PLAYER", price: 7, team: "Liverpool", rating: 5 },
  { id: 16, name: "Joshua Kimmich", position: "PLAYER", price: 8, team: "Bayern", rating: 5 },
  { id: 17, name: "Bruno Fernandes", position: "PLAYER", price: 9, team: "Man United", rating: 5 },
  { id: 18, name: "Trent Alexander", position: "PLAYER", price: 8, team: "Liverpool", rating: 5 },
];

function calculatePriceByRating(player, rating) {
  let newPrice = player.price;
  if (rating >= 5) newPrice *= 1 + 0.05 * (rating - 5);
  else newPrice *= 1 - 0.05 * (5 - rating);
  if (newPrice < 5) newPrice = 5;
  return parseFloat(newPrice.toFixed(1));
}

function hexToRgba(hex, alpha = 1) {
  if (!hex) return `rgba(0,0,0,${alpha})`;
  let h = hex.replace('#', '');
  if (h.length === 3) {
    h = h.split('').map(c => c + c).join('');
  }
  const int = parseInt(h, 16);
  const r = (int >> 16) & 255;
  const g = (int >> 8) & 255;
  const b = int & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

const ElectricBorder = ({ children, color = '#eb6b22', speed = 1, chaos = 1, thickness = 2, className, style }) => {
  const rawId = useId().replace(/[:]/g, '');
  const filterId = `turbulent-displace-${rawId}`;
  const svgRef = useRef(null);
  const rootRef = useRef(null);
  const strokeRef = useRef(null);

  const updateAnim = () => {
    const svg = svgRef.current;
    const host = rootRef.current;
    if (!svg || !host) return;

    if (strokeRef.current) {
      strokeRef.current.style.filter = `url(#${filterId})`;
    }

    const width = Math.max(1, Math.round(host.clientWidth || host.getBoundingClientRect().width || 0));
    const height = Math.max(1, Math.round(host.clientHeight || host.getBoundingClientRect().height || 0));

    const dyAnims = Array.from(svg.querySelectorAll('feOffset > animate[attributeName="dy"]'));
    if (dyAnims.length >= 2) {
      dyAnims[0].setAttribute('values', `${height}; 0`);
      dyAnims[1].setAttribute('values', `0; -${height}`);
    }

    const dxAnims = Array.from(svg.querySelectorAll('feOffset > animate[attributeName="dx"]'));
    if (dxAnims.length >= 2) {
      dxAnims[0].setAttribute('values', `${width}; 0`);
      dxAnims[1].setAttribute('values', `0; -${width}`);
    }

    const baseDur = 6;
    const dur = Math.max(0.001, baseDur / (speed || 1));
    [...dyAnims, ...dxAnims].forEach(a => a.setAttribute('dur', `${dur}s`));

    const disp = svg.querySelector('feDisplacementMap');
    if (disp) disp.setAttribute('scale', String(30 * (chaos || 1)));

    const filterEl = svg.querySelector(`#${CSS.escape(filterId)}`);
    if (filterEl) {
      filterEl.setAttribute('x', '-200%');
      filterEl.setAttribute('y', '-200%');
      filterEl.setAttribute('width', '500%');
      filterEl.setAttribute('height', '500%');
    }

    requestAnimationFrame(() => {
      [...dyAnims, ...dxAnims].forEach(a => {
        if (typeof a.beginElement === 'function') {
          try {
            a.beginElement();
          } catch {}
        }
      });
    });
  };

  useEffect(() => {
    updateAnim();
  }, [speed, chaos]);

  useEffect(() => {
    if (!rootRef.current) return;
    const ro = new ResizeObserver(() => updateAnim());
    ro.observe(rootRef.current);
    updateAnim();
    return () => ro.disconnect();
  }, []);

  const inheritRadius = {
    borderRadius: style?.borderRadius ?? 'inherit'
  };

  const strokeStyle = {
    ...inheritRadius,
    borderWidth: thickness,
    borderStyle: 'solid',
    borderColor: color
  };

  const glow1Style = {
    ...inheritRadius,
    borderWidth: thickness,
    borderStyle: 'solid',
    borderColor: hexToRgba(color, 0.6),
    filter: `blur(${0.5 + thickness * 0.25}px)`,
    opacity: 0.5
  };

  const glow2Style = {
    ...inheritRadius,
    borderWidth: thickness,
    borderStyle: 'solid',
    borderColor: color,
    filter: `blur(${2 + thickness * 0.5}px)`,
    opacity: 0.5
  };

  const bgGlowStyle = {
    ...inheritRadius,
    transform: 'scale(1.08)',
    filter: 'blur(32px)',
    opacity: 0.3,
    zIndex: -1,
    background: `linear-gradient(-30deg, ${hexToRgba(color, 0.8)}, transparent, ${color})`
  };

  return (
    <div ref={rootRef} className={'relative isolate ' + (className ?? '')} style={style}>
      <svg
        ref={svgRef}
        className="fixed -left-[10000px] -top-[10000px] w-[10px] h-[10px] opacity-[0.001] pointer-events-none"
        aria-hidden
        focusable="false"
      >
        <defs>
          <filter id={filterId} colorInterpolationFilters="sRGB" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="10" result="noise1" seed="1" />
            <feOffset in="noise1" dx="0" dy="0" result="offsetNoise1">
              <animate attributeName="dy" values="700; 0" dur="6s" repeatCount="indefinite" calcMode="linear" />
            </feOffset>

            <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="10" result="noise2" seed="1" />
            <feOffset in="noise2" dx="0" dy="0" result="offsetNoise2">
              <animate attributeName="dy" values="0; -700" dur="6s" repeatCount="indefinite" calcMode="linear" />
            </feOffset>

            <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="10" result="noise1" seed="2" />
            <feOffset in="noise1" dx="0" dy="0" result="offsetNoise3">
              <animate attributeName="dx" values="490; 0" dur="6s" repeatCount="indefinite" calcMode="linear" />
            </feOffset>

            <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="10" result="noise2" seed="2" />
            <feOffset in="noise2" dx="0" dy="0" result="offsetNoise4">
              <animate attributeName="dx" values="0; -490" dur="6s" repeatCount="indefinite" calcMode="linear" />
            </feOffset>

            <feComposite in="offsetNoise1" in2="offsetNoise2" result="part1" />
            <feComposite in="offsetNoise3" in2="offsetNoise4" result="part2" />
            <feBlend in="part1" in2="part2" mode="color-dodge" result="combinedNoise" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="combinedNoise"
              scale="30"
              xChannelSelector="R"
              yChannelSelector="B"
            />
          </filter>
        </defs>
      </svg>

      <div className="absolute inset-0 pointer-events-none" style={inheritRadius}>
        <div ref={strokeRef} className="absolute inset-0 box-border" style={strokeStyle} />
        <div className="absolute inset-0 box-border" style={glow1Style} />
        <div className="absolute inset-0 box-border" style={glow2Style} />
        <div className="absolute inset-0" style={bgGlowStyle} />
      </div>

      <div className="relative" style={inheritRadius}>
        {children}
      </div>
    </div>
  );
};

function TopPlayerCard({ player }) {
  if (!player) return null;
  
  return (
    <div className="max-w-md mx-auto mb-8">
      <ElectricBorder color="#FFD700" speed={0.8} chaos={1.5} thickness={3} style={{ borderRadius: '24px' }}>
        <div className="relative bg-gradient-to-br from-yellow-900/30 via-amber-900/20 to-orange-900/30 backdrop-blur-xl p-8 rounded-3xl">
          <div className="absolute top-4 right-4">
            <Crown className="w-12 h-12 text-yellow-400 animate-pulse drop-shadow-[0_0_15px_rgba(250,204,21,0.8)]" />
          </div>
          
          <div className="text-center mb-6">
            <div className="inline-block bg-gradient-to-r from-yellow-400 to-amber-500 px-5 py-2 rounded-full text-xs font-black uppercase tracking-wider text-black mb-4 shadow-lg shadow-yellow-500/50">
              ⭐ PLAYER OF THE ROUND
            </div>
            <h3 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-500 mb-3 drop-shadow-[0_0_20px_rgba(250,204,21,0.5)]">
              {player.name}
            </h3>
            <p className="text-amber-300 text-base flex items-center justify-center gap-2 font-semibold">
              <Shield className="w-5 h-5" />
              {player.team}
            </p>
          </div>

          <div className="flex justify-around items-center mb-6 bg-black/40 rounded-2xl p-5 border-2 border-yellow-500/30 backdrop-blur-sm">
            <div className="text-center">
              <Wallet className="w-8 h-8 text-[#eb6b22] mx-auto mb-2 drop-shadow-[0_0_10px_rgba(235,107,34,0.6)]" />
              <div className="text-3xl font-black text-[#eb6b22] drop-shadow-[0_0_10px_rgba(235,107,34,0.4)]">${player.price}M</div>
              <div className="text-xs text-neutral-400 uppercase tracking-wider font-bold mt-1">Price</div>
            </div>
            <div className="w-px h-16 bg-yellow-500/30" />
            <div className="text-center">
              <Star className="w-8 h-8 text-yellow-400 fill-yellow-400 mx-auto mb-2 drop-shadow-[0_0_10px_rgba(250,204,21,0.6)]" />
              <div className="text-3xl font-black text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.4)]">{player.rating}<span className="text-xl text-yellow-500/70">/10</span></div>
              <div className="text-xs text-neutral-400 uppercase tracking-wider font-bold mt-1">Rating</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-yellow-500/20 to-amber-500/20 px-6 py-3 rounded-xl border-2 border-yellow-500/40 text-center backdrop-blur-sm">
            <span className="text-base font-bold text-yellow-300 drop-shadow-[0_0_10px_rgba(250,204,21,0.3)]">🏆 Outstanding Performance</span>
          </div>
        </div>
      </ElectricBorder>
    </div>
  );
}

function PlayerSlot({ player, onClick, onRemove, isTopPlayer }) {
  const isGK = player?.position === 'GK';
  
  if (!player) {
    return (
      <button
        onClick={onClick}
        className="group relative w-16 h-20 sm:w-20 sm:h-24 bg-neutral-900/40 backdrop-blur-sm border-2 border-dashed border-[#eb6b22]/30 rounded-2xl hover:border-[#eb6b22] hover:bg-neutral-900/60 transition-all cursor-pointer"
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl sm:text-3xl mb-1 text-[#eb6b22]/40 group-hover:text-[#eb6b22] transition-colors">+</div>
            <div className="text-[8px] sm:text-[9px] text-neutral-500 font-bold uppercase tracking-wide">Add Player</div>
          </div>
        </div>
      </button>
    );
  }

  // Top Player Card with Electric Border
  if (isTopPlayer) {
    return (
      <div className="group relative w-16 h-20 sm:w-24 sm:h-28">
        <ElectricBorder color="#FFD700" speed={0.8} chaos={1.5} thickness={2} style={{ borderRadius: '16px' }}>
          <div className="relative h-full bg-gradient-to-br from-yellow-900/40 via-amber-900/30 to-orange-900/40 backdrop-blur-xl rounded-2xl p-2 shadow-2xl">
            <div className="absolute -top-2 -right-2 z-10">
              <Crown className="w-4 h-4 sm:w-6 sm:h-6 text-yellow-400 animate-pulse drop-shadow-[0_0_10px_rgba(250,204,21,0.8)]" />
            </div>
            <button
              onClick={onRemove}
              className="absolute -top-2 -left-2 w-4 h-4 sm:w-5 sm:h-5 bg-red-600 hover:bg-red-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all z-10 shadow-lg"
            >
              <X className="w-2 h-2 sm:w-3 sm:h-3 text-white" />
            </button>
            <div className="text-center h-full flex flex-col justify-between">
              <div className="bg-gradient-to-r from-yellow-400 to-amber-500 px-1 sm:px-2 py-0.5 rounded-md text-[6px] sm:text-[8px] font-black uppercase tracking-wide text-black shadow-lg">
                ⭐ TOP
              </div>
              <div>
                <div className="text-white font-bold text-[10px] sm:text-xs mb-1 leading-tight drop-shadow-[0_0_5px_rgba(250,204,21,0.5)]">
                  {player.name.split(' ').slice(-1)[0]}
                </div>
                <div className="flex items-center justify-center gap-1 text-[8px] sm:text-[10px]">
                  <Star className="w-2 h-2 sm:w-3 sm:h-3 fill-yellow-400 text-yellow-400 drop-shadow-[0_0_5px_rgba(250,204,21,0.6)]" />
                  <span className="text-yellow-400 font-bold drop-shadow-[0_0_5px_rgba(250,204,21,0.4)]">{player.rating}</span>
                </div>
              </div>
              <div className="text-[#eb6b22] font-bold text-[10px] sm:text-xs drop-shadow-[0_0_5px_rgba(235,107,34,0.5)]">${player.price}M</div>
            </div>
          </div>
        </ElectricBorder>
      </div>
    );
  }

  // Regular Player Card
  return (
    <div className="group relative w-16 h-20 sm:w-20 sm:h-24">
      <div className={`absolute inset-0 ${isGK ? 'bg-yellow-500/20' : 'bg-[#eb6b22]/20'} rounded-2xl opacity-40 blur-xl`} />
      <div className={`relative h-full bg-gradient-to-br from-neutral-900/90 to-neutral-800/90 backdrop-blur-xl border-2 ${isGK ? 'border-yellow-500' : 'border-[#eb6b22]'} rounded-2xl p-2 shadow-2xl ${isGK ? 'shadow-yellow-500/30' : 'shadow-[#eb6b22]/30'}`}>
        <button
          onClick={onRemove}
          className="absolute -top-2 -right-2 w-4 h-4 sm:w-5 sm:h-5 bg-red-600 hover:bg-red-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all z-10 shadow-lg"
        >
          <X className="w-2 h-2 sm:w-3 sm:h-3 text-white" />
        </button>
        <div className="text-center h-full flex flex-col justify-between">
          <div className={`${isGK ? 'bg-yellow-500' : 'bg-[#eb6b22]'} px-1 sm:px-2 py-0.5 rounded-md text-[6px] sm:text-[8px] font-black uppercase tracking-wide`}>
            {isGK ? 'GK' : 'PLAYER'}
          </div>
          <div>
            <div className="text-white font-bold text-[10px] sm:text-xs mb-1 leading-tight">{player.name.split(' ').slice(-1)[0]}</div>
            <div className="flex items-center justify-center gap-1 text-[8px] sm:text-[10px]">
              <Star className="w-2 h-2 sm:w-3 sm:h-3 fill-yellow-400 text-yellow-400" />
              <span className="text-yellow-400 font-bold">{player.rating}</span>
            </div>
          </div>
          <div className="text-[#eb6b22] font-bold text-[10px] sm:text-xs">${player.price}M</div>
        </div>
      </div>
    </div>
  );
}

function PlayerSelectionModal({ isOpen, onClose, players, onSelect, selectedTeam }) {
  if (!isOpen) return null;

  const [searchName, setSearchName] = useState('');
  const [selectedTeamFilter, setSelectedTeamFilter] = useState('all');
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(Math.max(...players.map(p => p.price)));
  const [minRating, setMinRating] = useState(1);
  const [maxRating, setMaxRating] = useState(10);

  const uniqueTeams = ['all', ...new Set(players.map(p => p.team))];

  let availablePlayers = players.filter(p => !selectedTeam.some(sp => sp.id === p.id));

  availablePlayers = availablePlayers
    .filter(p => p.name.toLowerCase().includes(searchName.toLowerCase()))
    .filter(p => selectedTeamFilter === 'all' || p.team === selectedTeamFilter)
    .filter(p => p.price >= minPrice && p.price <= maxPrice)
    .filter(p => p.rating >= minRating && p.rating <= maxRating);

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4" onClick={onClose}>
      <div className="bg-gradient-to-br from-neutral-900 to-neutral-800 rounded-xl sm:rounded-3xl max-w-5xl w-full max-h-[85vh] overflow-hidden border-2 border-[#eb6b22]/30 shadow-2xl" onClick={e => e.stopPropagation()}>
        <div className="bg-gradient-to-r from-[#eb6b22] to-orange-600 p-3 sm:p-6 flex items-center justify-between">
          <h2 className="text-lg sm:text-3xl font-black text-white uppercase tracking-wide">Select Player</h2>
          <button onClick={onClose} className="w-6 h-6 sm:w-10 sm:h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all">
            <X className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
          </button>
        </div>
        
        <div className="p-3 sm:p-6 overflow-y-auto max-h-[calc(85vh-80px)] sm:max-h-[calc(85vh-100px)]">
          {/* Filters Section */}
          <div className="mb-4 sm:mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4">
            {/* Search by Name */}
            <div>
              <label className="block text-xs sm:text-sm text-neutral-400 mb-1">Search by Name</label>
              <input
                type="text"
                value={searchName}
                onChange={(e) => setSearchName(e.target.value)}
                className="w-full bg-neutral-800 border border-neutral-700 rounded-lg p-2 text-white text-xs sm:text-sm"
                placeholder="Enter player name..."
              />
            </div>

            {/* Filter by Team */}
            <div>
              <label className="block text-xs sm:text-sm text-neutral-400 mb-1">Filter by Team</label>
              <select
                value={selectedTeamFilter}
                onChange={(e) => setSelectedTeamFilter(e.target.value)}
                className="w-full bg-neutral-800 border border-neutral-700 rounded-lg p-2 text-white text-xs sm:text-sm"
              >
                {uniqueTeams.map(team => (
                  <option key={team} value={team}>{team === 'all' ? 'All Teams' : team}</option>
                ))}
              </select>
            </div>

            {/* Filter by Price Range */}
            <div>
              <label className="block text-xs sm:text-sm text-neutral-400 mb-1">Price Range (${minPrice} - ${maxPrice})</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={minPrice}
                  onChange={(e) => setMinPrice(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-1/2 bg-neutral-800 border border-neutral-700 rounded-lg p-2 text-white text-xs sm:text-sm"
                  placeholder="Min"
                />
                <input
                  type="number"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(parseFloat(e.target.value) || Math.max(...players.map(p => p.price)))}
                  className="w-1/2 bg-neutral-800 border border-neutral-700 rounded-lg p-2 text-white text-xs sm:text-sm"
                  placeholder="Max"
                />
              </div>
            </div>

            {/* Filter by Rating Range */}
            <div>
              <label className="block text-xs sm:text-sm text-neutral-400 mb-1">Rating Range ({minRating} - {maxRating})</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={minRating}
                  onChange={(e) => setMinRating(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-1/2 bg-neutral-800 border border-neutral-700 rounded-lg p-2 text-white text-xs sm:text-sm"
                  placeholder="Min"
                  min="1"
                  max="10"
                />
                <input
                  type="number"
                  value={maxRating}
                  onChange={(e) => setMaxRating(Math.min(10, parseInt(e.target.value) || 10))}
                  className="w-1/2 bg-neutral-800 border border-neutral-700 rounded-lg p-2 text-white text-xs sm:text-sm"
                  placeholder="Max"
                  min="1"
                  max="10"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {availablePlayers.map(player => {
              const isGK = player.position === 'GK';
              return (
                <button
                  key={player.id}
                  onClick={() => {
                    onSelect(player);
                    onClose();
                  }}
                  className="relative bg-gradient-to-br from-neutral-800/80 to-neutral-900/80 backdrop-blur-xl border-2 border-neutral-700/50 hover:border-[#eb6b22] rounded-xl sm:rounded-2xl p-3 sm:p-5 text-left transition-all hover:scale-105 group"
                >
                  <div className="flex items-start justify-between mb-2 sm:mb-3">
                    <div className="flex-1">
                      <h3 className="text-white font-bold text-sm sm:text-lg mb-1">{player.name}</h3>
                      <p className="text-neutral-400 text-[10px] sm:text-xs flex items-center gap-1">
                        <Shield className="w-3 h-3" />
                        {player.team}
                      </p>
                    </div>
                    <div className={`px-1 sm:px-3 py-0.5 sm:py-1 rounded-lg text-[10px] sm:text-xs font-black uppercase ${isGK ? 'bg-yellow-500' : 'bg-[#eb6b22]'}`}>
                      {isGK ? 'GK' : 'PLAYER'}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between bg-black/40 rounded-xl p-1 sm:p-3 mb-2 sm:mb-3">
                    <div className="flex items-center gap-1 sm:gap-2">
                      <Wallet className="w-3 h-3 sm:w-4 sm:h-4 text-[#eb6b22]" />
                      <span className="text-[#eb6b22] font-bold text-[10px] sm:text-sm">${player.price}M</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 sm:w-4 sm:h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-yellow-400 font-bold text-[10px] sm:text-sm">{player.rating}</span>
                    </div>
                  </div>
                  
                  <div className="bg-[#eb6b22] text-white font-bold text-center py-1 sm:py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity text-[10px] sm:text-sm">
                    Select Player
                  </div>
                </button>
              );
            })}
          </div>
          
          {availablePlayers.length === 0 && (
            <div className="text-center py-12 text-neutral-400">
              <p className="text-base sm:text-lg font-semibold">No available players</p>
              <p className="text-xs sm:text-sm mt-2">All players are selected or budget limit reached</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CreateTeam() {
  const [playersData, setPlayersData] = useState(initialPlayersData);
  const [selectedTeam, setSelectedTeam] = useState([]);
  const [currentRound, setCurrentRound] = useState(1);
  const [teamLocked, setTeamLocked] = useState(false);
  const [transfersThisRound, setTransfersThisRound] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [lastRoundTopPlayer, setLastRoundTopPlayer] = useState(null);
  const [totalPoints, setTotalPoints] = useState(0);
  const [roundHistory, setRoundHistory] = useState([]);
  const [wallet, setWallet] = useState(BUDGET_LIMIT);

  const teamValue = useMemo(() => selectedTeam.reduce((sum, p) => sum + p.price, 0), [selectedTeam]);
  const playersCount = selectedTeam.length;
  const hasGK = selectedTeam.some(p => p.position === "GK");
  
  const topPlayersInTeam = useMemo(() => {
    if (selectedTeam.length === 0) return [];
    const maxRating = Math.max(...selectedTeam.map(p => p.rating));
    return selectedTeam.filter(p => p.rating === maxRating).map(p => p.id);
  }, [selectedTeam]);

  const handleAddPlayer = (player) => {
    if (teamLocked) return alert("⚠️ Team is locked until next round!");
    if (!player) return;
    if (currentRound > 1 && transfersThisRound >= MAX_TRANSFERS_PER_ROUND)
      return alert(`⚠️ Max ${MAX_TRANSFERS_PER_ROUND} transfers per round!`);
    if (playersCount >= MAX_PLAYERS) return alert(`⚠️ Max ${MAX_PLAYERS} players!`);
    if (wallet < player.price) return alert(`⚠️ Not enough money in wallet!`);
    
    setSelectedTeam(prev => [...prev, { ...player }]);
    setWallet(prev => prev - player.price);
    if (currentRound > 1) setTransfersThisRound(prev => prev + 1);
  };

  const handleRemovePlayer = (playerId) => {
    if (teamLocked) return alert("⚠️ Team is locked!");
    const player = selectedTeam.find(p => p.id === playerId);
    if (player) {
      setWallet(prev => prev + player.price);
    }
    setSelectedTeam(prev => prev.filter(p => p.id !== playerId));
  };

  const handleConfirmTeam = () => {
    if (playersCount !== MAX_PLAYERS) return alert(`⚠️ You must select exactly ${MAX_PLAYERS} players.`);
    if (!hasGK) return alert("⚠️ Must include at least one goalkeeper (GK).");
    setTeamLocked(true);
    alert(currentRound === 1 ? "✅ Team confirmed!" : "✅ Changes confirmed!");
  };

  const nextRound = () => {
    if (!teamLocked) return alert("⚠️ Confirm your team before moving to next round!");
    
    const topPlayer = [...selectedTeam].sort((a, b) => b.rating - a.rating)[0];
    setLastRoundTopPlayer(topPlayer);
    
    // حساب نقاط الجولة الحالية وإضافتها للنقاط الإجمالية
    const roundPoints = teamValue;
    setTotalPoints(prev => prev + roundPoints);
    setRoundHistory(prev => [...prev, { round: currentRound, points: roundPoints, teamValue }]);
    
    setCurrentRound(r => r + 1);
    setTeamLocked(false);
    setTransfersThisRound(0);

    const updatedPlayers = playersData.map(p => {
      const rating = Math.floor(Math.random() * 10) + 1;
      return { ...p, rating, price: calculatePriceByRating(p, rating) };
    });
    setPlayersData(updatedPlayers);
    
    // تحديث أسعار اللاعبين في التشكيلة دون التأثير على المحفظة
    setSelectedTeam(prev =>
      prev.map(p => {
        const updated = updatedPlayers.find(pl => pl.id === p.id);
        return updated ? { ...p, price: updated.price, rating: updated.rating } : p;
      })
    );
  };

  return (
    <div className="min-h-screen bg-neutral-950 relative overflow-hidden">
      {/* Stats Bar */}
      <div className="relative z-10 bg-gradient-to-r from-neutral-900 to-neutral-800 border-b border-neutral-700/50">
        <div className="max-w-7xl mx-auto px-4 py-2 sm:py-6">
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap justify-center gap-2 sm:gap-6">
            <div className="bg-neutral-900/80 backdrop-blur-xl border-2 border-[#eb6b22]/30 px-3 sm:px-8 py-2 sm:py-4 rounded-2xl">
              <div className="flex items-center gap-1 sm:gap-3">
                <Trophy className="w-4 h-4 sm:w-7 sm:h-7 text-[#eb6b22]" />
                <div>
                  <div className="text-[8px] sm:text-xs text-neutral-400 uppercase font-semibold">Round</div>
                  <div className="text-lg sm:text-2xl font-black text-white">{currentRound}</div>
                </div>
              </div>
            </div>

            <div className="bg-neutral-900/80 backdrop-blur-xl border-2 border-purple-500/30 px-3 sm:px-8 py-2 sm:py-4 rounded-2xl">
              <div className="flex items-center gap-1 sm:gap-3">
                <Star className="w-4 h-4 sm:w-7 sm:h-7 text-purple-400" />
                <div>
                  <div className="text-[8px] sm:text-xs text-neutral-400 uppercase font-semibold">Total Points</div>
                  <div className="text-lg sm:text-2xl font-black text-purple-400">{totalPoints.toFixed(1)}</div>
                </div>
              </div>
            </div>

            <div className="bg-neutral-900/80 backdrop-blur-xl border-2 border-green-500/30 px-3 sm:px-8 py-2 sm:py-4 rounded-2xl">
              <div className="flex items-center gap-1 sm:gap-3">
                <Wallet className="w-4 h-4 sm:w-7 sm:h-7 text-green-400" />
                <div>
                  <div className="text-[8px] sm:text-xs text-neutral-400 uppercase font-semibold">Wallet</div>
                  <div className="text-lg sm:text-2xl font-black text-green-400">${wallet.toFixed(1)}M</div>
                </div>
              </div>
            </div>

            <div className="bg-neutral-900/80 backdrop-blur-xl border-2 border-[#eb6b22]/30 px-3 sm:px-8 py-2 sm:py-4 rounded-2xl">
              <div className="flex items-center gap-1 sm:gap-3">
                <TrendingUp className="w-4 h-4 sm:w-7 sm:h-7 text-[#eb6b22]" />
                <div>
                  <div className="text-[8px] sm:text-xs text-neutral-400 uppercase font-semibold">Team Value</div>
                  <div className="text-lg sm:text-2xl font-black text-[#eb6b22]">${teamValue.toFixed(1)}M</div>
                </div>
              </div>
            </div>

            <div className="bg-neutral-900/80 backdrop-blur-xl border-2 border-blue-500/30 px-3 sm:px-8 py-2 sm:py-4 rounded-2xl">
              <div className="flex items-center gap-1 sm:gap-3">
                <Users className="w-4 h-4 sm:w-7 sm:h-7 text-blue-400" />
                <div>
                  <div className="text-[8px] sm:text-xs text-neutral-400 uppercase font-semibold">Squad</div>
                  <div className="text-lg sm:text-2xl font-black text-white">{playersCount}<span className="text-neutral-500">/{MAX_PLAYERS}</span></div>
                </div>
              </div>
            </div>

            {currentRound > 1 && (
              <div className="bg-neutral-900/80 backdrop-blur-xl border-2 border-amber-500/30 px-3 sm:px-8 py-2 sm:py-4 rounded-2xl">
                <div className="flex items-center gap-1 sm:gap-3">
                  <TrendingUp className="w-4 h-4 sm:w-7 sm:h-7 text-amber-400" />
                  <div>
                    <div className="text-[8px] sm:text-xs text-neutral-400 uppercase font-semibold">Transfers</div>
                    <div className="text-lg sm:text-2xl font-black text-white">{transfersThisRound}<span className="text-neutral-500">/{MAX_TRANSFERS_PER_ROUND}</span></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Top Player of Last Round */}
      {lastRoundTopPlayer && currentRound > 1 && (
        <div className="relative z-10 py-2 sm:py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="bg-gradient-to-r from-yellow-900/20 to-amber-900/20 backdrop-blur-xl border-2 border-yellow-500/30 rounded-2xl p-3 sm:p-6 text-center">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 text-yellow-400">
                <Crown className="w-4 h-4 sm:w-6 sm:h-6" />
                <span className="text-xs sm:text-lg font-bold">Last Round's Best Player: {lastRoundTopPlayer.name} - Rating: {lastRoundTopPlayer.rating}/10</span>
                <Crown className="w-4 h-4 sm:w-6 sm:h-6" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Round History */}
      {roundHistory.length > 0 && (
        <div className="relative z-10 py-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="bg-neutral-900/60 backdrop-blur-xl border-2 border-purple-500/30 rounded-2xl p-3 sm:p-6">
              <h3 className="text-base sm:text-xl font-black text-purple-400 mb-3 sm:mb-4 flex items-center gap-2">
                <Trophy className="w-4 h-4 sm:w-6 sm:h-6" />
                Round History
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-4">
                {roundHistory.map((history, idx) => (
                  <div key={idx} className="bg-neutral-800/60 backdrop-blur-sm border border-purple-500/20 rounded-xl p-2 sm:p-4 text-center">
                    <div className="text-[8px] sm:text-xs text-neutral-400 uppercase font-semibold mb-1">Round {history.round}</div>
                    <div className="text-lg sm:text-2xl font-black text-purple-400">{history.points.toFixed(1)}</div>
                    <div className="text-[8px] sm:text-xs text-neutral-500 mt-1">points</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Football Field */}
      <div className="relative z-0 py-4 sm:py-12 px-2 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="relative bg-neutral-900/60 backdrop-blur-xl rounded-2xl sm:rounded-3xl border-2 sm:border-4 border-[#eb6b22]/40 shadow-2xl overflow-hidden p-4 sm:p-12">
            {/* Field Lines with #eb6b22 */}
            <div className="absolute inset-0 opacity-30 pointer-events-none">
              {/* Center Line */}
              <div className="absolute inset-x-0 top-1/2 h-0.5 bg-[#eb6b22]" />
              
              {/* Center Circle */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 sm:w-40 h-32 sm:h-40 rounded-full border-2 border-[#eb6b22]" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 sm:w-3 h-2 sm:h-3 rounded-full bg-[#eb6b22]" />
              
              {/* Top Penalty Area */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 sm:w-64 h-24 sm:h-32 border-2 border-[#eb6b22] border-t-0" />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 sm:w-32 h-12 sm:h-16 border-2 border-[#eb6b22] border-t-0" />
              
              {/* Bottom Penalty Area */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 sm:w-64 h-24 sm:h-32 border-2 border-[#eb6b22] border-b-0" />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 sm:w-32 h-12 sm:h-16 border-2 border-[#eb6b22] border-b-0" />
              
              {/* Corner Arcs */}
              <div className="absolute top-0 left-0 w-6 sm:w-8 h-6 sm:h-8 border-2 border-[#eb6b22] rounded-br-full border-t-0 border-l-0" />
              <div className="absolute top-0 right-0 w-6 sm:w-8 h-6 sm:h-8 border-2 border-[#eb6b22] rounded-bl-full border-t-0 border-r-0" />
              <div className="absolute bottom-0 left-0 w-6 sm:w-8 h-6 sm:h-8 border-2 border-[#eb6b22] rounded-tr-full border-b-0 border-l-0" />
              <div className="absolute bottom-0 right-0 w-6 sm:w-8 h-6 sm:h-8 border-2 border-[#eb6b22] rounded-tl-full border-b-0 border-r-0" />
            </div>

            <div className="relative space-y-4 sm:space-y-12">
              {/* Formation: Flexible for small screens */}
              <div className="flex flex-wrap justify-center gap-2 sm:gap-8">
                {selectedTeam.slice(0, 2).map((player, idx) => (
                  <PlayerSlot
                    key={player?.id || `empty-${idx}`}
                    player={player}
                    onClick={() => setIsModalOpen(true)}
                    onRemove={() => player && handleRemovePlayer(player.id)}
                    isTopPlayer={player && topPlayersInTeam.includes(player.id)}
                  />
                ))}
                {selectedTeam.slice(2, 4).map((player, idx) => (
                  <PlayerSlot
                    key={player?.id || `empty-2-${idx}`}
                    player={player}
                    onClick={() => setIsModalOpen(true)}
                    onRemove={() => player && handleRemovePlayer(player.id)}
                    isTopPlayer={player && topPlayersInTeam.includes(player.id)}
                  />
                ))}
              </div>

              <div className="flex flex-wrap justify-center gap-2 sm:gap-8">
                {selectedTeam.slice(4, 8).map((player, idx) => (
                  <PlayerSlot
                    key={player?.id || `empty-3-${idx}`}
                    player={player}
                    onClick={() => setIsModalOpen(true)}
                    onRemove={() => player && handleRemovePlayer(player.id)}
                    isTopPlayer={player && topPlayersInTeam.includes(player.id)}
                  />
                ))}
              </div>

              <div className="flex flex-wrap justify-center gap-2 sm:gap-8">
                {selectedTeam.slice(8, 11).map((player, idx) => (
                  <PlayerSlot
                    key={player?.id || `empty-4-${idx}`}
                    player={player}
                    onClick={() => setIsModalOpen(true)}
                    onRemove={() => player && handleRemovePlayer(player.id)}
                    isTopPlayer={player && topPlayersInTeam.includes(player.id)}
                  />
                ))}
              </div>

              {/* Empty slots for remaining players */}
              {playersCount < MAX_PLAYERS && (
                <div className="flex flex-wrap justify-center gap-2 sm:gap-4">
                  {Array(MAX_PLAYERS - playersCount).fill(null).map((_, idx) => (
                    <PlayerSlot
                      key={`add-${idx}`}
                      player={null}
                      onClick={() => setIsModalOpen(true)}
                      isTopPlayer={false}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-4 sm:mt-8 flex flex-col items-center gap-4">
            {!hasGK && playersCount > 0 && (
              <div className="bg-yellow-900/30 border-2 border-yellow-500/50 rounded-xl sm:rounded-2xl px-4 sm:px-6 py-2 sm:py-3 backdrop-blur-xl">
                <div className="flex items-center gap-2 sm:gap-3 text-yellow-400">
                  <Zap className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="text-xs sm:text-base font-bold">⚠️ You must select at least one Goalkeeper (GK)</span>
                </div>
              </div>
            )}
            
            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 w-full sm:w-auto px-4 sm:px-0">
              <button
                onClick={handleConfirmTeam}
                disabled={playersCount !== MAX_PLAYERS || !hasGK}
                className={`px-4 sm:px-10 py-2 sm:py-4 rounded-xl sm:rounded-2xl font-black text-white shadow-xl transition-all uppercase tracking-wide text-xs sm:text-base ${
                  playersCount !== MAX_PLAYERS || !hasGK
                    ? "bg-neutral-700 cursor-not-allowed opacity-50"
                    : "bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 hover:scale-105"
                }`}
              >
                Confirm Team
              </button>
              {teamLocked && (
                <button
                  onClick={nextRound}
                  className="bg-gradient-to-r from-[#eb6b22] to-orange-600 hover:from-[#ff7b32] hover:to-orange-500 px-4 sm:px-10 py-2 sm:py-4 rounded-xl sm:rounded-2xl font-black text-white shadow-xl transition-all uppercase tracking-wide hover:scale-105 flex items-center justify-center gap-2 text-xs sm:text-base"
                >
                  Next Round
                  <ChevronRight className="w-3 h-3 sm:w-5 sm:h-5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Player Selection Modal */}
      <PlayerSelectionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        players={playersData}
        onSelect={handleAddPlayer}
        selectedTeam={selectedTeam}
      />
    </div>
  );
}