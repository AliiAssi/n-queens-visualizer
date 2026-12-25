import './App.css';
import { useState } from 'react';
import { solve } from './logic/algorithm';

const MAX_SIZE = 20; // larger boards can freeze the page

function App() {
  const [solution, setSolution] = useState([]);
  const [size, setSize] = useState('');
  const [message, setMessage] = useState('');

  function run() {
    const n = Number(size);
    setSolution([]);

    if (!Number.isInteger(n) || n < 1 || n > MAX_SIZE) {
      setMessage(`Enter a whole number from 1 to ${MAX_SIZE}.`);
      return;
    }

    const result = solve(n);
    if (!result) {
      setMessage(`There is no solution for a ${n} by ${n} board.`);
      return;
    }

    setMessage('');
    setSolution(result.slice(1)); // the first row is a placeholder
  }

  return (
    <div className="App">
      <h1>N-Queens</h1>
      <label>
        Board size{' '}
        <input
          type="number"
          min="1"
          max={MAX_SIZE}
          onChange={(event) => setSize(event.target.value)}
          value={size}
        />
      </label>
      <button onClick={run}>Run</button>
      {message && <p role="alert">{message}</p>}
      {solution.length !== 0 && (
        <div className='container'>
          {solution.map((row, rowIndex) => (
            <div key={rowIndex} className='row'>
              {row.map((cell, cellIndex) => (
                <span key={cellIndex} className='col'>{cell === '.' ? ' ' : '👸'}</span>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
