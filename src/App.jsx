import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const[points, setPoints] = useState(10);
  const[circles, setCircles] = useState([]);
  const[time, setTime] = useState(0);
  const[status, setStatus] = useState('idle');
  const[isAuto, setIsAuto] = useState(false);

  //Dynamically calculate the next expected target
  const nextTarget = circles.filter(c => c.cleared).length + 1;

  //Precise Clock Timer
  useEffect(() => {
    if (status !== 'playing') return;
    const clock = setInterval(() => setTime(t => + (t +0.1).toFixed(1)), 100);
    return () => clearInterval(clock);
  }, [status]);

  //Reponsive Auto Play Automation
  useEffect(() => {
    if (status !== 'playing' || !isAuto) return;
    const bot = setTimeout(() => handleClear(nextTarget), 300);
    return () => clearTimeout(bot);

  },[status, isAuto, circles]);

  const handleRestart = () => {
    const arr = Array.from({ length: +points || 0}, (_,i) => ({
      id: i + 1,
      x: Math.random() * 90,
      y: Math.random() * 90,
      cleared: false
    })).sort((a,b) => b.id - a.id);

    setCircles(arr);
    setTime(0);
    setStatus('playing');
  };

  const handleClear =(id) => {
    if (status !== 'playing') return;
    if (id !== nextTarget) return setStatus('lost');

    //Mark circle as cleared
    setCircles(prev => prev.map(c => c.id === id ? {...c, cleared: true} : c));
    
    //Win condition check
    if (nextTarget === circles.length) setStatus('won');
  };

  return (
    <div className="game">
      <h1>Haibazo Game</h1>
      <h2 className={status}>
        {status === 'won' ? 'All Cleared' : status === 'lost' ? 'Game Over' : "Let's Play"}</h2>

      <div className="row">
        <label>Points:</label>
        <input type="number" value={points} onChange={e => setPoints(e.target.value)}/>
      </div>
      <div className="row">
        <label>Time:</label>
        <span>{time.toFixed(1)}s</span>
      </div>

      <div className="box">
        <button className="btn" onClick={handleRestart}>{status === 'idle' ? 'Play' : 'Restart'}</button>
        <button className={`btn ${isAuto ? 'active' : ''}`} onClick={() => setIsAuto(!isAuto)}>Auto Play: {isAuto ? 'On' : 'Off'}</button>
      </div>
      <div className="board">
        {circles.map(c => !c.cleared && (
          <button
          key={c.id}
          className="circle"
          style={{ left: `${c.x}%`, top: `${c.y}%`, zIndex: 100 - c.id}}
          onClick={() => handleClear(c.id)}>
            {c.id}
          </button>
        ))}
      </div>
    </div>

  )
}

export default App;
