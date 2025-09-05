import React, { useState } from 'react';
import './App.css';

function App() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  const handleLoadClick = async () => {
    setLoading(true);
    setData(null);
    setError('');

    await delay(2000); // 2 sekunžu aizkave

    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
      if (!response.ok) {
        throw new Error(`API kļūda: ${response.status}`);
      }
      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <h1>Datu ielāde no API ar spinner</h1>
      <button onClick={handleLoadClick} disabled={loading}>
        {loading ? 'Notiek ielāde...' : 'Ielādēt datus'}
      </button>

      <div className="result">
        {loading && (
          <>
            <div className="spinner"></div>
            <p className="loading-text">Notiek ielāde...</p>
          </>
        )}

        {error && <p className="error">Kļūda: {error}</p>}

        {data && (
          <>
            <h2>{data.title}</h2>
            <p>{data.body}</p>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
