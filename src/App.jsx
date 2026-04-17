import React, { useState, useEffect, useRef } from 'react';
import { Search, Loader2, BookOpen, CheckCircle2, List, BrainCircuit, Moon, Sun, AlertCircle } from 'lucide-react';
import { simulateAI, knowledgeBase } from './apiData';

function App() {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [isDark, setIsDark] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  
  const dropdownRef = useRef(null);

  const availableTopics = Object.keys(knowledgeBase);

  // Filter topics for dropdown suggestions
  const suggestions = availableTopics.filter(t => 
    t.toLowerCase().includes(topic.toLowerCase().trim()) && topic.trim() !== ''
  );

  useEffect(() => {
    // Detect system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDark(true);
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    // Click outside to close dropdown
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleGenerate = async (e) => {
    e?.preventDefault();
    if (!topic.trim()) return;
    
    setShowDropdown(false);
    setLoading(true);
    setError(null);
    setResult(null); // Clear previous results

    try {
      const response = await simulateAI(topic);
      if (response.success) {
        setResult(response.data);
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setTopic(suggestion);
    setShowDropdown(false);
  };

  return (
    <>
      <div className="ambient-bg"></div>
      <div className="app-container">
        
        {/* Header */}
        <header className="app-header">
          <div className="logo-container">
            <BrainCircuit className="logo-icon" size={32} />
            <h1 className="app-title">SmartStudy AI</h1>
          </div>
          <button 
            className="theme-toggle" 
            onClick={() => setIsDark(!isDark)}
            aria-label="Toggle Theme"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </header>

        {/* Main Input Area */}
        <main>
          <div className="glass-card" style={{ marginBottom: '2rem' }}>
            <form onSubmit={handleGenerate} className="search-section">
              <div className="input-wrapper" style={{ flex: 1 }} ref={dropdownRef}>
                <Search className="search-icon" size={20} />
                <input
                  type="text"
                  className="topic-input"
                  placeholder="Enter a topic (e.g., JavaScript, React, Machine Learning)..."
                  value={topic}
                  onChange={(e) => {
                    setTopic(e.target.value);
                    setShowDropdown(true);
                  }}
                  onFocus={() => setShowDropdown(true)}
                />
                
                {/* Dropdown Suggestions */}
                {showDropdown && suggestions.length > 0 && (
                  <div className="dropdown-suggestions">
                    {suggestions.map((s, idx) => (
                      <div 
                        key={idx} 
                        className="suggestion-item"
                        onClick={() => handleSuggestionClick(s)}
                      >
                        <Search size={14} style={{ opacity: 0.5 }} />
                        {knowledgeBase[s].topic}
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              <button 
                type="submit" 
                className="btn-generate"
                disabled={loading || !topic.trim()}
              >
                {loading ? (
                  <><Loader2 className="spinner" size={20} /> Generating...</>
                ) : (
                  <><BrainCircuit size={20} /> Generate</>
                )}
              </button>
            </form>

            {/* Error Message */}
            {error && (
              <div className="error-message">
                <AlertCircle size={20} />
                {error}
              </div>
            )}
          </div>

          {/* Results Sections */}
          {result && !loading && (
            <div className="results-container">
              
              {/* Explanation Card */}
              <section className="glass-card">
                <h2 className="section-title">
                  <BookOpen size={22} />
                  Explanation
                </h2>
                <p className="explanation-text">{result.explanation}</p>
              </section>

              {/* Key Points Card */}
              <section className="glass-card">
                <h2 className="section-title">
                  <List size={22} />
                  5 Key Points
                </h2>
                <ul className="keypoints-list">
                  {result.keyPoints.map((point, index) => (
                    <li key={index}>
                      <CheckCircle2 className="check-icon" size={20} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Quiz Card */}
              <section className="glass-card">
                <h2 className="section-title">
                  <BrainCircuit size={22} />
                  Mini Quiz
                </h2>
                <div className="quiz-container">
                  {result.quiz.map((q, index) => (
                    <div key={index} className="quiz-item">
                      <div className="quiz-question">Q{index + 1}. {q.question}</div>
                      <div className="quiz-options">
                        {q.options.map((opt, optIdx) => (
                          <div 
                            key={optIdx} 
                            className={`quiz-option ${opt === q.answer ? 'answer' : ''}`}
                          >
                            {opt}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}
        </main>

        {/* Instructor / Developer Details & Prompts */}
        <div className="prompt-design-banner glass-card">
          <h3>🎯 AI Prompt Design (Simulated Flow)</h3>
          <p style={{ marginBottom: '1rem', color: 'var(--text-main)' }}>
            This app simulates the AI flow. Under the hood, if this were connected to a real API, the following prompts would be executed sequentially when you hit "Generate":
          </p>
          <div className="prompt-code">"Explain {result ? result.topic : '[topic]'} in simple terms in 5-6 lines."</div>
          <div className="prompt-code">"Give 5 key points about {result ? result.topic : '[topic]'}."</div>
          <div className="prompt-code">"Create 3 MCQs with answers for {result ? result.topic : '[topic]'}."</div>
        </div>

        <footer className="project-info">
          <p><strong>SmartStudy AI</strong> • Demonstrating the input → prompt → output pipeline.</p>
        </footer>
      </div>
    </>
  );
}

export default App;
