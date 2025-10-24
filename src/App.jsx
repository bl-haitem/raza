// App.jsx
import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import CreateTeam from "./pages/CreateTeam";
import MyTeam from "./pages/MyTeam.jsx";
import LeaderboardPage from "./pages/Leaderboard.jsx"; // سننشئ هذه الصفحة لاحقًا

// بيانات لاعبين افتراضية للاختبار
const playersData = [
  { id: 1, name: "Player 1", position: "GK", price: 10, stats: { goals: 0, assists: 0, saves: 5 } },
  { id: 2, name: "Player 2", position: "DEF", price: 8, stats: { goals: 0, assists: 1 } },
  { id: 3, name: "Player 3", position: "MID", price: 12, stats: { goals: 1, assists: 2 } },
  { id: 4, name: "Player 4", position: "FWD", price: 15, stats: { goals: 3, assists: 1 } },
  { id: 5, name: "Player 5", position: "DEF", price: 9, stats: { goals: 0, assists: 0 } },
  { id: 6, name: "Player 6", position: "MID", price: 11, stats: { goals: 2, assists: 1 } },
  { id: 7, name: "Player 7", position: "FWD", price: 14, stats: { goals: 4, assists: 0 } },
  { id: 8, name: "Player 8", position: "DEF", price: 7, stats: { goals: 0, assists: 1 } },
  { id: 9, name: "Player 9", position: "MID", price: 10, stats: { goals: 1, assists: 3 } },
  { id: 10, name: "Player 10", position: "FWD", price: 13, stats: { goals: 2, assists: 1 } },
  { id: 11, name: "Player 11", position: "GK", price: 9, stats: { goals: 0, assists: 0, saves: 4 } },
];

export default function App() {
  const [selectedTeam, setSelectedTeam] = useState([]);

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/create-team"
          element={
            <CreateTeam
              players={playersData} // ← تمرير بيانات اللاعبين
              selectedTeam={selectedTeam}
              setSelectedTeam={setSelectedTeam}
            />
          }
        />
        <Route path="/my-team" element={<MyTeam />} />
        <Route
          path="/leaderboard"
          element={
            <LeaderboardPage selectedTeam={selectedTeam} /> // ← صفحة Leaderboard حقيقية
          }
        />
      </Routes>
    </Router>
  );
}
