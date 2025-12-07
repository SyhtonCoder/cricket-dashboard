import React, { useState } from "react";

export default function CricketStatsDashboard() {
  const [battingEntries, setBattingEntries] = useState([]);
  const [bowlingEntries, setBowlingEntries] = useState([]);

  const [batFormat, setBatFormat] = useState("Test");
  const [batRuns, setBatRuns] = useState("");
  const [batBalls, setBatBalls] = useState("");
  const [batNO, setBatNO] = useState(false);

  const [bowlFormat, setBowlFormat] = useState("Test");
  const [bowlWkts, setBowlWkts] = useState("");
  const [bowlRuns, setBowlRuns] = useState("");
  const [bowlBalls, setBowlBalls] = useState("");

  const addBatting = () => {
    if (!batRuns || !batBalls) return;
    setBattingEntries([
      ...battingEntries,
      {
        format: batFormat,
        runs: Number(batRuns),
        balls: Number(batBalls),
        no: batNO,
      },
    ]);
    setBatRuns("");
    setBatBalls("");
    setBatNO(false);
  };

  const addBowling = () => {
    if (!bowlWkts || !bowlRuns || !bowlBalls) return;
    setBowlingEntries([
      ...bowlingEntries,
      {
        format: bowlFormat,
        wkts: Number(bowlWkts),
        runs: Number(bowlRuns),
        balls: Number(bowlBalls),
      },
    ]);
    setBowlWkts("");
    setBowlRuns("");
    setBowlBalls("");
  };

  const clearAll = () => {
    setBattingEntries([]);
    setBowlingEntries([]);
  };

  const calcBattingStats = () => {
    const formats = ["Test", "ODI", "T20I"];
    const stats = {};

    formats.forEach((f) => {
      const entries = battingEntries.filter((e) => e.format === f);
      const inns = entries.length;
      const noCount = entries.filter((e) => e.no).length;
      const runs = entries.reduce((a, b) => a + b.runs, 0);
      const balls = entries.reduce((a, b) => a + b.balls, 0);
      const avg = inns - noCount > 0 ? (runs / (inns - noCount)).toFixed(2) : "-";
      const sr = balls > 0 ? ((runs / balls) * 100).toFixed(2) : "-";
      const hs = entries.length ? Math.max(...entries.map((e) => e.runs)) : "-";

      stats[f] = {
        inns,
        no: noCount,
        runs,
        hs,
        avg,
        balls,
        sr,
      };
    });

    return stats;
  };

  const calcBowlingStats = () => {
    const formats = ["Test", "ODI", "T20I"];
    const stats = {};

    formats.forEach((f) => {
      const entries = bowlingEntries.filter((e) => e.format === f);
      const inns = entries.length;
      const runs = entries.reduce((a, b) => a + b.runs, 0);
      const wkts = entries.reduce((a, b) => a + b.wkts, 0);
      const balls = entries.reduce((a, b) => a + b.balls, 0);
      const overs = (balls / 6).toFixed(1);
      const econ = balls > 0 ? (runs / (balls / 6)).toFixed(2) : "-";
      const avg = wkts > 0 ? (runs / wkts).toFixed(2) : "-";

      stats[f] = { inns, overs, balls, runs, wkts, econ, avg };
    });

    return stats;
  };

  const batStats = calcBattingStats();
  const bowlStats = calcBowlingStats();

  return (
    <div className="p-6 max-w-6xl mx-auto font-sans">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Cricket Stats Dashboard</h1>
        <button onClick={clearAll} className="px-4 py-2 bg-red-500 text-white rounded-xl shadow">
          Clear All
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div className="p-4 bg-white rounded-2xl shadow">
          <h2 className="text-xl font-semibold mb-2">Add Batting</h2>
          <div className="flex gap-2 items-center mb-2">
            <select value={batFormat} onChange={(e) => setBatFormat(e.target.value)} className="border p-2 rounded-xl">
              <option>Test</option>
              <option>ODI</option>
              <option>T20I</option>
            </select>
            <input value={batRuns} onChange={(e) => setBatRuns(e.target.value)} placeholder="Runs" className="border p-2 rounded-xl" />
            <input value={batBalls} onChange={(e) => setBatBalls(e.target.value)} placeholder="Balls" className="border p-2 rounded-xl" />
            <label className="flex items-center gap-1">
              <input type="checkbox" checked={batNO} onChange={(e) => setBatNO(e.target.checked)} /> Not Out
            </label>
          </div>
          <button onClick={addBatting} className="px-4 py-2 bg-blue-500 text-white rounded-xl shadow">Add Batting</button>

          <ul className="mt-4">
            {battingEntries.map((e, i) => (
              <li key={i} className="flex justify-between p-2 border-b">
                {e.format}: {e.runs} ({e.balls}) {e.no ? "*" : ""}
                <button onClick={() => setBattingEntries(battingEntries.filter((_, idx) => idx !== i))} className="text-red-500">Remove</button>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-4 bg-white rounded-2xl shadow">
          <h2 className="text-xl font-semibold mb-2">Add Bowling</h2>
          <div className="flex gap-2 items-center mb-2">
            <select value={bowlFormat} onChange={(e) => setBowlFormat(e.target.value)} className="border p-2 rounded-xl">
              <option>Test</option>
              <option>ODI</option>
              <option>T20I</option>
            </select>
            <input value={bowlWkts} onChange={(e) => setBowlWkts(e.target.value)} placeholder="Wickets" className="border p-2 rounded-xl" />
            <input value={bowlRuns} onChange={(e) => setBowlRuns(e.target.value)} placeholder="Runs Conceded" className="border p-2 rounded-xl" />
            <input value={bowlBalls} onChange={(e) => setBowlBalls(e.target.value)} placeholder="Balls Bowled" className="border p-2 rounded-xl" />
          </div>
          <button onClick={addBowling} className="px-4 py-2 bg-green-600 text-white rounded-xl shadow">Add Bowling</button>

          <ul className="mt-4">
            {bowlingEntries.map((e, i) => (
              <li key={i} className="flex justify-between p-2 border-b">
                {e.format}: {e.wkts}/{e.runs} ({(e.balls / 6).toFixed(1)} overs)
                <button onClick={() => setBowlingEntries(bowlingEntries.filter((_, idx) => idx !== i))} className="text-red-500">Remove</button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div className="p-4 bg-white rounded-2xl shadow overflow-x-auto">
          <h2 className="text-lg font-semibold mb-2">Batting</h2>
          <table className="w-full text-left">
            <thead>
              <tr className="border-b font-semibold">
                <th>Format</th><th>Inn</th><th>NO</th><th>Runs</th><th>HS</th><th>Avg</th><th>Balls</th><th>SR</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(batStats).map(([format, s]) => (
                <tr key={format} className="border-b">
                  <td>{format}</td>
                  <td>{s.inns}</td>
                  <td>{s.no}</td>
                  <td>{s.runs}</td>
                  <td>{s.hs}</td>
                  <td>{s.avg}</td>
                  <td>{s.balls}</td>
                  <td>{s.sr}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 bg-white rounded-2xl shadow overflow-x-auto">
          <h2 className="text-lg font-semibold mb-2">Bowling</h2>
          <table className="w-full text-left">
            <thead>
              <tr className="border-b font-semibold">
                <th>Format</th><th>Inn</th><th>Overs</th><th>Balls</th><th>Runs</th><th>Wkts</th><th>Econ</th><th>Avg</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(bowlStats).map(([format, s]) => (
                <tr key={format} className="border-b">
                  <td>{format}</td>
                  <td>{s.inns}</td>
                  <td>{s.overs}</td>
                  <td>{s.balls}</td>
                  <td>{s.runs}</td>
                  <td>{s.wkts}</td>
                  <td>{s.econ}</td>
                  <td>{s.avg}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
