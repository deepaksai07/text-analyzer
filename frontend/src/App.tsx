import { useState } from 'react'

interface Results {
  wordCount: number;
  sentenceCount: number;
  charCount: number;
}

function App() {
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<Results | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleAnalyze = async () => {
    if (!text.trim()) {
      setResults(null)
      return
    }

    setLoading(true)
    setError(null)

    try {
      const response = await fetch('http://localhost:8001/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      })

      if (!response.ok) {
        throw new Error('Failed to analyze text')
      }

      const data = await response.json()
      setResults(data)
    } catch (err) {
      setError('Connection to backend failed. Please ensure the backend server is running.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Text Insight</h1>
        <p className="subtitle">High-performance linguistic analysis at your fingertips</p>
      </header>

      <main className="analyzer-box">
        <textarea
          placeholder="Paste your text here to begin analysis..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="button-container">
          <button onClick={handleAnalyze} disabled={loading || !text.trim()}>
            {loading ? (
              <>Analyzing<span className="loading-dots"></span></>
            ) : (
              'Analyze Now'
            )}
            {!loading && (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14m-7-7 7 7-7 7"/>
              </svg>
            )}
          </button>
        </div>
      </main>

      {error && (
        <div style={{ color: '#ef4444', textAlign: 'center', background: 'rgba(239, 68, 68, 0.1)', padding: '1rem', borderRadius: '0.75rem', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
          {error}
        </div>
      )}

      {results && (
        <div className="results-grid">
          <div className="result-card">
            <span className="result-value">{results.wordCount.toLocaleString()}</span>
            <span className="result-label">Words</span>
          </div>
          <div className="result-card">
            <span className="result-value">{results.sentenceCount.toLocaleString()}</span>
            <span className="result-label">Sentences</span>
          </div>
          <div className="result-card">
            <span className="result-value">{results.charCount.toLocaleString()}</span>
            <span className="result-label">Characters</span>
          </div>
        </div>
      )}
      
      {!results && !loading && !error && (
        <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontStyle: 'italic' }}>
          Enter some text above to see the magic happen.
        </div>
      )}
    </div>
  )
}

export default App
