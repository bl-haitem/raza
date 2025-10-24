// src/pages/Leaderboard.jsx
import React from "react";
import { Trophy } from "lucide-react";

export default function Leaderboard({ leaderboardData }) {
  const sortedLeaderboard = [...(leaderboardData || [])].sort(
    (a, b) => b.totalPoints - a.totalPoints
  );

  return (
    <div className="min-h-screen bg-neutral-950 relative overflow-hidden">
      {/* Elegant gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-neutral-950 via-neutral-900 to-black">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, rgba(235, 107, 34, 0.1) 0%, transparent 50%),
                              radial-gradient(circle at 75% 75%, rgba(235, 107, 34, 0.08) 0%, transparent 50%)`,
          }}
        ></div>
      </div>

      {/* Subtle field pattern */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 80px, rgba(235, 107, 34, 0.3) 80px, rgba(235, 107, 34, 0.3) 81px),
                            repeating-linear-gradient(90deg, transparent, transparent 80px, rgba(235, 107, 34, 0.3) 80px, rgba(235, 107, 34, 0.3) 81px)`,
        }}
      ></div>

      <div className="relative max-w-7xl mx-auto px-6 py-16">
        {/* Page Title */}
        <div className="text-center mb-16">
          <Trophy className="w-16 h-16 text-orange-500 mx-auto mb-4" />
          <h1 className="text-5xl md:text-6xl font-black text-white mb-2">
            Leaderboard
          </h1>
          <p className="text-neutral-400 text-lg md:text-xl max-w-2xl mx-auto">
            See the top managers, their points, and compete to reach the top!
          </p>
        </div>

        {/* Leaderboard Table */}
        <div className="bg-neutral-900/70 backdrop-blur-sm border border-neutral-800 rounded-3xl overflow-hidden shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
                <tr>
                  <th className="px-6 py-4 font-semibold">Rank</th>
                  <th className="px-6 py-4 font-semibold">Username</th>
                  <th className="px-6 py-4 text-right font-semibold">Total Points</th>
                </tr>
              </thead>
              <tbody>
                {sortedLeaderboard.map((user, index) => (
                  <tr
                    key={user.username}
                    className={`border-b border-neutral-800 hover:bg-neutral-800 transition-colors ${
                      index < 3 ? "bg-orange-500/10" : ""
                    }`}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {index === 0 && <span className="text-2xl">🥇</span>}
                        {index === 1 && <span className="text-2xl">🥈</span>}
                        {index === 2 && <span className="text-2xl">🥉</span>}
                        <span className="font-semibold text-white">{index + 1}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-medium text-white">{user.username}</td>
                    <td className="px-6 py-4 text-right">
                      <span className="font-bold text-orange-500 text-lg">{user.totalPoints}</span>
                    </td>
                  </tr>
                ))}
                {sortedLeaderboard.length === 0 && (
                  <tr>
                    <td colSpan={3} className="px-6 py-8 text-center text-neutral-400">
                      No leaderboard data available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center pt-12 border-t border-neutral-800/50 mt-16">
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
