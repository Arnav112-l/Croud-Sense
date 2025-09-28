import React, { useState, useEffect } from 'react';
import { Line, Pie } from 'recharts';
import { io } from 'socket.io-client';

function App() {
  const [topic, setTopic] = useState('');
  const [sentimentData, setSentimentData] = useState([]);
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    const newSocket = io('http://localhost:3000');
    setSocket(newSocket);

    return () => newSocket.close();
  }, []);

  const analyzeTopic = async () => {
    const response = await fetch(`http://localhost:3000/api/topics/${topic}`);
    const data = await response.json();
    setSentimentData(data);
  };

  return (
    <div className="app">
      <header>
        <h1>CrowdSense</h1>
        <div className="search">
          <input 
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Enter topic to track..."
          />
          <button onClick={analyzeTopic}>Track</button>
        </div>
      </header>

      <div className="dashboard">
        <div className="chart">
          <Line
            data={sentimentData}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
          </Line>
        </div>

        <div className="chart">
          <Pie
            data={sentimentData}
            dataKey="value"
            nameKey="sentiment"
          />
        </div>
      </div>
    </div>
  );
}

export default App;
