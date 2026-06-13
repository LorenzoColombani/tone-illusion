import React, { useState, useEffect } from 'react';

const TextToneIllusionFinal = () => {
  const [currentScreen, setCurrentScreen] = useState('intro');
  const [visitCount, setVisitCount] = useState(0);
  const [progressStep, setProgressStep] = useState(1);
  const [progressPercentage, setProgressPercentage] = useState(20);
  const [currentPhase, setCurrentPhase] = useState('science');
  const [showConfetti, setShowConfetti] = useState(false);
  const [catRunning, setCatRunning] = useState(false);

  useEffect(() => {
    // Visit tracking
    const visits = parseInt(localStorage.getItem('textToneIllusionVisits') || '0');
    const lastVisit = localStorage.getItem('textToneIllusionLastVisit');
    const now = new Date().getTime();
    
    if (!lastVisit || now - parseInt(lastVisit) > 30 * 60 * 1000) {
      const newVisits = visits + 1;
      localStorage.setItem('textToneIllusionVisits', newVisits.toString());
      setVisitCount(newVisits);
    } else {
      setVisitCount(visits);
    }
    
    localStorage.setItem('textToneIllusionLastVisit', now.toString());
    window.scrollTo(0, 0);
  }, []);

  const updateProgress = (percentage, step) => {
    setProgressPercentage(percentage);
    setProgressStep(step);
    setCatRunning(true);
    setTimeout(() => setCatRunning(false), 500);
  };

  const startDemo = () => {
    setCurrentScreen('email1');
    updateProgress(40, 2);
    window.scrollTo(0, 0);
  };

  const selectEmail1 = () => {
    setCurrentScreen('email2');
    updateProgress(60, 3);
    window.scrollTo(0, 0);
  };

  const selectEmail2 = () => {
    setCurrentScreen('reveal');
    updateProgress(80, 4);
    window.scrollTo(0, 0);
  };

  const showScience = () => {
    setCurrentScreen('science');
    setCurrentPhase('science');
    updateProgress(100, 5);
    window.scrollTo(0, 0);
  };

  const showCelebration = () => {
    setCurrentPhase('celebration');
    setShowConfetti(true);
    window.scrollTo(0, 0);
    
    if (!localStorage.getItem('textToneIllusionCompleted')) {
      localStorage.setItem('textToneIllusionCompleted', 'true');
      localStorage.setItem('textToneIllusionBadgeEarned', Date.now().toString());
    }
    
    setTimeout(() => setShowConfetti(false), 3000);
  };

  const showActions = () => {
    setCurrentPhase('actions');
    window.scrollTo(0, 0);
  };

  const resetDemo = () => {
    setCurrentScreen('intro');
    setCurrentPhase('science');
    updateProgress(20, 1);
    window.scrollTo(0, 0);
  };

  return (
    <div style={{
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '100vh',
      color: '#1f2937',
      overflowX: 'hidden'
    }}>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(0.8); opacity: 0; }
          50% { transform: scale(1.2); opacity: 1; }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes roll {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes catRun {
          0%, 100% { transform: translateY(0); }
          25% { transform: translateY(-4px); }
          75% { transform: translateY(-4px); }
        }
        @keyframes badge-bounce {
          0% { transform: scale(0) rotate(-180deg); }
          50% { transform: scale(1.1) rotate(10deg); }
          100% { transform: scale(1) rotate(0deg); }
        }
        @keyframes shine {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(180deg); }
        }
        @keyframes confetti-fall {
          0% { transform: translateY(-100vh) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
        }
        @keyframes float {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          33% { transform: translate(30px, -30px) rotate(120deg); }
          66% { transform: translate(-20px, 20px) rotate(240deg); }
        }
        .screen-active {
          animation: fadeIn 0.5s ease-out;
        }
        .interpretation-show {
          animation: slideIn 0.5s ease-out;
        }
        .btn-hover:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(99, 102, 241, 0.3);
        }
        .tone-btn:hover {
          border-color: #6366f1;
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(99, 102, 241, 0.2);
        }
      `}</style>

      {/* Container */}
      <div style={{
        maxWidth: '700px',
        margin: '0 auto',
        padding: '20px',
        paddingTop: '40px',
        position: 'relative'
      }}>
        {/* Visit Counter */}
        <div style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          background: 'rgba(255, 255, 255, 0.9)',
          padding: '10px 20px',
          borderRadius: '25px',
          fontSize: '0.9rem',
          color: '#6b7280',
          boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
          zIndex: 100
        }}>
          <span>{visitCount.toLocaleString()} minds blown 🤯</span>
        </div>

        {/* Game Wrapper */}
        <div style={{
          background: 'white',
          borderRadius: '20px',
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
          padding: '40px',
          marginTop: '20px',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Floating background effect */}
          <div style={{
            content: '',
            position: 'absolute',
            top: '-50%',
            right: '-50%',
            width: '200%',
            height: '200%',
            background: 'radial-gradient(circle, rgba(99, 102, 241, 0.1) 0%, transparent 70%)',
            animation: 'float 20s ease-in-out infinite',
            pointerEvents: 'none'
          }}/>

          <h1 style={{
            fontSize: '2.2rem',
            background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            textAlign: 'center',
            marginBottom: '10px',
            position: 'relative',
            zIndex: 1
          }}>
            The Text Tone Illusion
          </h1>
          <p style={{
            textAlign: 'center',
            color: '#6b7280',
            fontSize: '1.1rem',
            marginBottom: '30px',
            position: 'relative',
            zIndex: 1
          }}>
            Discover why nearly HALF of all text messages are misunderstood<br/>
            <span style={{ fontSize: '0.95rem' }}>
              (Yet both sender and receiver are 90% sure they got it right)
            </span>
          </p>

          {/* Progress Bar with Cat */}
          <div style={{
            marginBottom: '35px',
            position: 'relative',
            zIndex: 1,
            paddingTop: '5px'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '25px',
              fontSize: '0.9rem',
              color: '#4b5563',
              fontWeight: 500,
              position: 'relative',
              zIndex: 20
            }}>
              <span style={{ fontSize: '0.95rem', color: '#374151' }}>Your journey of discovery</span>
              <span style={{ fontSize: '0.85rem' }}>Step {progressStep} of 5</span>
            </div>
            <div style={{
              width: '100%',
              height: '10px',
              background: '#e5e7eb',
              borderRadius: '5px',
              overflow: 'visible',
              position: 'relative'
            }}>
              <div style={{
                height: '100%',
                background: 'linear-gradient(90deg, #6366f1, #4f46e5)',
                borderRadius: '5px',
                transition: 'width 0.5s ease',
                width: `${progressPercentage}%`,
                position: 'relative'
              }}>
                {/* Pixel Cat */}
                <svg 
                  style={{
                    position: 'absolute',
                    right: '-15px',
                    top: '-12px',
                    width: '30px',
                    height: '24px',
                    imageRendering: 'pixelated',
                    transition: 'none',
                    zIndex: 10,
                    animation: catRunning ? 'catRun 0.4s ease-in-out infinite' : 'none'
                  }}
                  viewBox="0 0 20 16" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect x="13" y="7" width="5" height="4" fill="#4a4a4a"/>
                  <rect x="13" y="5" width="2" height="2" fill="#4a4a4a"/>
                  <rect x="16" y="5" width="2" height="2" fill="#4a4a4a"/>
                  <rect x="7" y="8" width="7" height="5" fill="#4a4a4a"/>
                  <rect x="6" y="7" width="1" height="4" fill="#4a4a4a"/>
                  <rect x="5" y="6" width="1" height="3" fill="#4a4a4a"/>
                  <rect x="4" y="5" width="1" height="2" fill="#4a4a4a"/>
                  <rect x="14" y="8" width="1" height="1" fill="#fff"/>
                  <rect x="16" y="8" width="1" height="1" fill="#fff"/>
                  <rect x="15" y="9" width="1" height="1" fill="#ff69b4"/>
                  <rect x="8" y="13" width="1" height="2" fill="#4a4a4a"/>
                  <rect x="10" y="13" width="1" height="2" fill="#4a4a4a"/>
                  <rect x="12" y="13" width="1" height="2" fill="#4a4a4a"/>
                  <rect x="14" y="13" width="1" height="2" fill="#4a4a4a"/>
                  <rect x="16" y="7" width="1" height="1" fill="#6a6a6a"/>
                  <rect x="9" y="9" width="1" height="2" fill="#6a6a6a"/>
                  <rect x="12" y="9" width="1" height="2" fill="#6a6a6a"/>
                </svg>
                {/* Yarn Ball */}
                <svg 
                  style={{
                    position: 'absolute',
                    right: '-38px',
                    top: '-10px',
                    width: '16px',
                    height: '16px',
                    imageRendering: 'pixelated',
                    animation: 'roll 2s linear infinite',
                    transition: 'none',
                    zIndex: 9
                  }}
                  viewBox="0 0 10 10" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect x="3" y="1" width="4" height="1" fill="#e879f9"/>
                  <rect x="2" y="2" width="6" height="1" fill="#e879f9"/>
                  <rect x="1" y="3" width="8" height="4" fill="#e879f9"/>
                  <rect x="2" y="7" width="6" height="1" fill="#e879f9"/>
                  <rect x="3" y="8" width="4" height="1" fill="#e879f9"/>
                  <rect x="3" y="3" width="1" height="1" fill="#d946ef"/>
                  <rect x="5" y="4" width="1" height="1" fill="#d946ef"/>
                  <rect x="4" y="5" width="1" height="1" fill="#d946ef"/>
                  <rect x="6" y="6" width="1" height="1" fill="#d946ef"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Intro Screen */}
          {currentScreen === 'intro' && (
            <div className="screen-active" style={{ position: 'relative', zIndex: 1, minHeight: '400px' }}>
              <div style={{
                background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
                color: 'white',
                padding: '30px',
                borderRadius: '15px',
                margin: '30px 0',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div style={{
                  position: 'absolute',
                  top: '-50%',
                  right: '-50%',
                  width: '200%',
                  height: '200%',
                  background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)',
                  animation: 'pulse 4s ease-in-out infinite'
                }}/>
                <p style={{ position: 'relative' }}>The shocking truth:</p>
                <span style={{
                  fontSize: '3rem',
                  fontWeight: 'bold',
                  display: 'block',
                  margin: '10px 0',
                  position: 'relative'
                }}>91%</span>
                <p style={{ position: 'relative' }}>How confident we are that we understand each other</p>
                <span style={{
                  fontSize: '3rem',
                  fontWeight: 'bold',
                  display: 'block',
                  margin: '10px 0',
                  position: 'relative'
                }}>56%</span>
                <p style={{ position: 'relative' }}>How often we actually do (barely better than chance!)</p>
              </div>
              
              <p style={{ textAlign: 'center', fontSize: '1.1rem', margin: '20px 0' }}>
                Let's see this in action with just 2 quick messages...
              </p>
              
              <div style={{ textAlign: 'center' }}>
                <button
                  className="btn-hover"
                  onClick={startDemo}
                  style={{
                    background: '#6366f1',
                    color: 'white',
                    border: 'none',
                    padding: '15px 40px',
                    borderRadius: '50px',
                    fontSize: '1.1rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  Show Me
                </button>
              </div>
            </div>
          )}

          {/* Email 1 */}
          {currentScreen === 'email1' && (
            <div className="screen-active" style={{ position: 'relative', zIndex: 1, minHeight: '400px' }}>
              <p style={{ textAlign: 'center', marginBottom: '20px', marginTop: 0, color: '#6b7280' }}>
                Message 1 of 2
              </p>
              
              <div style={{
                background: '#f8f9fa',
                border: '2px solid #e5e7eb',
                borderRadius: '15px',
                padding: '30px',
                margin: '30px 0',
                fontSize: '1.2rem',
                lineHeight: '1.8'
              }}>
                <div style={{
                  color: '#6b7280',
                  fontSize: '0.9rem',
                  marginBottom: '15px',
                  paddingBottom: '15px',
                  borderBottom: '1px solid #e5e7eb'
                }}>
                  <strong>From:</strong> Your colleague<br />
                  <strong>Subject:</strong> Re: Meeting notes
                </div>
                <div>
                  Thanks for sending those meeting notes. Really helpful to have everything documented like that.
                </div>
              </div>
              
              <p style={{ textAlign: 'center', fontSize: '1.2rem', margin: '20px 0' }}>
                How is your colleague feeling?
              </p>
              
              <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', margin: '30px 0' }}>
                <button
                  className="tone-btn"
                  onClick={selectEmail1}
                  style={{
                    background: 'white',
                    border: '2px solid #e5e7eb',
                    padding: '20px 40px',
                    borderRadius: '15px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    textAlign: 'center',
                    fontSize: '1.1rem',
                    fontWeight: '500'
                  }}
                >
                  😊 Grateful
                </button>
                <button
                  className="tone-btn"
                  onClick={selectEmail1}
                  style={{
                    background: 'white',
                    border: '2px solid #e5e7eb',
                    padding: '20px 40px',
                    borderRadius: '15px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    textAlign: 'center',
                    fontSize: '1.1rem',
                    fontWeight: '500'
                  }}
                >
                  😤 Annoyed
                </button>
              </div>
            </div>
          )}

          {/* Email 2 */}
          {currentScreen === 'email2' && (
            <div className="screen-active" style={{ position: 'relative', zIndex: 1, minHeight: '400px' }}>
              <p style={{ textAlign: 'center', marginBottom: '20px', marginTop: 0, color: '#6b7280' }}>
                Message 2 of 2
              </p>
              
              <div style={{
                background: '#f8f9fa',
                border: '2px solid #e5e7eb',
                borderRadius: '15px',
                padding: '30px',
                margin: '30px 0',
                fontSize: '1.2rem',
                lineHeight: '1.8'
              }}>
                <div style={{
                  color: '#6b7280',
                  fontSize: '0.9rem',
                  marginBottom: '15px',
                  paddingBottom: '15px',
                  borderBottom: '1px solid #e5e7eb'
                }}>
                  <strong>From:</strong> Your manager<br />
                  <strong>Subject:</strong> Re: Status update
                </div>
                <div>
                  Got your update. Interesting approach you've taken with this project.
                </div>
              </div>
              
              <p style={{ textAlign: 'center', fontSize: '1.2rem', margin: '20px 0' }}>
                What's your manager thinking?
              </p>
              
              <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', margin: '30px 0' }}>
                <button
                  className="tone-btn"
                  onClick={selectEmail2}
                  style={{
                    background: 'white',
                    border: '2px solid #e5e7eb',
                    padding: '20px 40px',
                    borderRadius: '15px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    textAlign: 'center',
                    fontSize: '1.1rem',
                    fontWeight: '500'
                  }}
                >
                  🤔 Intrigued
                </button>
                <button
                  className="tone-btn"
                  onClick={selectEmail2}
                  style={{
                    background: 'white',
                    border: '2px solid #e5e7eb',
                    padding: '20px 40px',
                    borderRadius: '15px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    textAlign: 'center',
                    fontSize: '1.1rem',
                    fontWeight: '500'
                  }}
                >
                  😟 Concerned
                </button>
              </div>
            </div>
          )}

          {/* Reveal Screen */}
          {currentScreen === 'reveal' && (
            <div className="screen-active" style={{ position: 'relative', zIndex: 1, minHeight: '400px' }}>
              <h2 style={{ textAlign: 'center', marginTop: 0, marginBottom: '30px' }}>Here's the thing...</h2>
              
              <p style={{ fontSize: '1.2rem', lineHeight: '1.8', textAlign: 'center', marginBottom: '30px' }}>
                <strong>Both messages were completely ambiguous.</strong><br />
                There was no "correct" answer.<br />
                <span style={{ color: '#ef4444', fontWeight: 'bold' }}>
                  But you were probably ~90% confident in your choice!
                </span>
              </p>
              
              <div className="interpretation-show" style={{
                background: '#fef3c7',
                border: '2px solid #fbbf24',
                padding: '25px',
                borderRadius: '15px',
                margin: '20px 0',
                display: 'block'
              }}>
                <div style={{ fontWeight: 'bold', color: '#92400e', marginBottom: '15px', fontSize: '1.2rem' }}>
                  🎭 The Message 1 Switcheroo:
                </div>
                <p><strong>Grateful reading:</strong> "Thanks for sending those meeting notes! Really helpful to have everything documented like that." 
                <em> (Appreciative tone, genuinely thankful)</em></p>
                <p style={{ marginTop: '15px' }}><strong>Annoyed reading:</strong> "Thanks for sending those meeting notes. Really helpful to have everything documented like that." 
                <em> (Sarcastic tone, frustrated you finally sent them)</em></p>
              </div>
              
              <div className="interpretation-show" style={{
                background: '#dbeafe',
                border: '2px solid #3b82f6',
                padding: '25px',
                borderRadius: '15px',
                margin: '20px 0',
                display: 'block'
              }}>
                <div style={{ fontWeight: 'bold', color: '#1e40af', marginBottom: '15px', fontSize: '1.2rem' }}>
                  🎭 The Message 2 Switcheroo:
                </div>
                <p><strong>Intrigued reading:</strong> "Interesting approach you've taken with this project." 
                <em> (Curious, open to innovation)</em></p>
                <p style={{ marginTop: '15px' }}><strong>Concerned reading:</strong> "Interesting approach you've taken with this project." 
                <em> (Worried, questioning your judgment)</em></p>
              </div>
              
              <p style={{ fontSize: '1.1rem', lineHeight: '1.8', margin: '30px 0', textAlign: 'center' }}>
                <strong>The exact same words. Completely different meanings.</strong><br />
                And in text, you can't tell which one was intended.
              </p>
              
              <div style={{ textAlign: 'center' }}>
                <button
                  className="btn-hover"
                  onClick={showScience}
                  style={{
                    background: '#6366f1',
                    color: 'white',
                    border: 'none',
                    padding: '15px 40px',
                    borderRadius: '50px',
                    fontSize: '1.1rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                >
                  Why Does This Happen?
                </button>
              </div>
            </div>
          )}

          {/* Science Screen with Phases */}
          {currentScreen === 'science' && (
            <div className="screen-active" style={{ position: 'relative', zIndex: 1, minHeight: '400px' }}>
              {/* Phase 1: Science */}
              {currentPhase === 'science' && (
                <div style={{ display: 'block', opacity: 1, transition: 'opacity 0.5s ease-in-out' }}>
                  <h2 style={{ textAlign: 'center', marginTop: 0, marginBottom: '30px' }}>The Science Behind the Illusion</h2>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', margin: '30px 0' }}>
                    <div style={{
                      background: '#f3f4f6',
                      padding: '20px',
                      borderRadius: '15px',
                      textAlign: 'center'
                    }}>
                      <div style={{ fontSize: '3rem', marginBottom: '10px' }}>✍️</div>
                      <h3>When You Write</h3>
                      <p>You "hear" your intended tone in your head - creating an illusion of clarity</p>
                    </div>
                    <div style={{
                      background: 'linear-gradient(135deg, #dbeafe, #bfdbfe)',
                      border: '2px solid #3b82f6',
                      padding: '20px',
                      borderRadius: '15px',
                      textAlign: 'center'
                    }}>
                      <div style={{ fontSize: '3rem', marginBottom: '10px' }}>👀</div>
                      <h3>When They Read</h3>
                      <p>They have no access to your internal soundtrack - just ambiguous text</p>
                    </div>
                  </div>
                  
                  {/* The Devastating Reality */}
                  <div style={{
                    background: '#fee2e2',
                    border: '2px solid #ef4444',
                    padding: '25px',
                    borderRadius: '15px',
                    margin: '30px 0'
                  }}>
                    <h3 style={{ color: '#991b1b', marginTop: 0, marginBottom: '20px' }}>
                      Here's what makes it devastating:
                    </h3>
                    <div style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
                      <p style={{ marginBottom: '10px' }}>
                        <strong>📤 Senders think:</strong> "They'll definitely get my sarcasm" (78-91% confident)
                      </p>
                      <p style={{ marginBottom: '10px' }}>
                        <strong>📥 Receivers think:</strong> "I totally understood their tone" (89-91% confident)
                      </p>
                      <p style={{ marginBottom: 0 }}>
                        <strong>💥 Reality:</strong> Both are wrong ~44% of the time! (56% accuracy)
                      </p>
                    </div>
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginTop: '30px' }}>
                    <div style={{
                      background: '#f8f9fa',
                      padding: '25px',
                      borderRadius: '15px',
                      textAlign: 'center',
                      borderLeft: '4px solid #6366f1'
                    }}>
                      <span style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#6366f1', display: 'block', margin: '10px 0' }}>
                        35%
                      </span>
                      <p><strong>The Overconfidence Gap</strong><br/>
                      <span style={{ fontSize: '0.9rem', color: '#6b7280' }}>
                        Between confidence (91%) and reality (56%)
                      </span></p>
                    </div>
                    <div style={{
                      background: '#f8f9fa',
                      padding: '25px',
                      borderRadius: '15px',
                      textAlign: 'center',
                      borderLeft: '4px solid #6366f1'
                    }}>
                      <span style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#6366f1', display: 'block', margin: '10px 0' }}>
                        17%
                      </span>
                      <p><strong>Voice Advantage</strong><br/>
                      <span style={{ fontSize: '0.9rem', color: '#6b7280' }}>
                        How much better voice (73%) is than text (56%)
                      </span></p>
                    </div>
                    <div style={{
                      background: 'linear-gradient(135deg, #fef3c7, #fbbf24)',
                      padding: '25px',
                      borderRadius: '15px',
                      textAlign: 'center',
                      border: '2px solid #f59e0b'
                    }}>
                      <span style={{ fontSize: '2rem', fontWeight: 'bold', color: '#92400e', display: 'block', margin: '10px 0' }}>
                        BOTH SIDES
                      </span>
                      <p><strong>The Double Illusion</strong><br/>
                      <span style={{ fontSize: '0.9rem', color: '#78350f' }}>
                        Senders AND receivers are equally overconfident - a perfect storm!
                      </span></p>
                    </div>
                  </div>
                  
                  <div style={{ textAlign: 'center', marginTop: '30px' }}>
                    <button
                      className="btn-hover"
                      onClick={showCelebration}
                      style={{
                        background: '#6366f1',
                        color: 'white',
                        border: 'none',
                        padding: '15px 40px',
                        borderRadius: '50px',
                        fontSize: '1.1rem',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      See Your Achievement 🎉
                    </button>
                  </div>
                </div>
              )}

              {/* Phase 2: Celebration */}
              {currentPhase === 'celebration' && (
                <div style={{ textAlign: 'center', padding: '20px 0 40px 0', display: 'block', opacity: 1 }}>
                  <div style={{
                    width: '150px',
                    height: '150px',
                    margin: '0 auto 20px',
                    position: 'relative',
                    display: 'inline-block'
                  }}>
                    <div style={{
                      width: '100%',
                      height: '100%',
                      background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '4rem',
                      boxShadow: '0 5px 20px rgba(245, 158, 11, 0.3)',
                      position: 'relative',
                      overflow: 'hidden',
                      animation: 'badge-bounce 0.6s ease-out'
                    }}>
                      🧠
                      <div style={{
                        position: 'absolute',
                        top: '-50%',
                        left: '-50%',
                        width: '200%',
                        height: '200%',
                        background: 'radial-gradient(circle, rgba(255, 255, 255, 0.3) 0%, transparent 70%)',
                        animation: 'shine 2s ease-in-out infinite'
                      }}/>
                    </div>
                  </div>
                  
                  <h2 style={{ marginTop: '20px', color: '#6366f1' }}>Text Awareness Unlocked!</h2>
                  <p style={{ fontSize: '1.2rem', marginTop: '10px' }}>You've mastered the art of text skepticism</p>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginTop: '30px' }}>
                    <div style={{
                      background: '#f8f9fa',
                      padding: '25px',
                      borderRadius: '15px',
                      textAlign: 'center',
                      borderLeft: '4px solid #6366f1'
                    }}>
                      <span style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#6366f1', display: 'block', margin: '10px 0' }}>
                        35%
                      </span>
                      <p>Gap you now understand</p>
                    </div>
                    <div style={{
                      background: '#f8f9fa',
                      padding: '25px',
                      borderRadius: '15px',
                      textAlign: 'center',
                      borderLeft: '4px solid #6366f1'
                    }}>
                      <span style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#6366f1', display: 'block', margin: '10px 0' }}>
                        17%
                      </span>
                      <p>Voice advantage you'll use</p>
                    </div>
                    <div style={{
                      background: '#f8f9fa',
                      padding: '25px',
                      borderRadius: '15px',
                      textAlign: 'center',
                      borderLeft: '4px solid #6366f1'
                    }}>
                      <span style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#6366f1', display: 'block', margin: '10px 0' }}>
                        ∞
                      </span>
                      <p>Misunderstandings avoided</p>
                    </div>
                  </div>
                  
                  <div style={{ textAlign: 'center', marginTop: '30px' }}>
                    <button
                      className="btn-hover"
                      onClick={showActions}
                      style={{
                        background: '#6366f1',
                        color: 'white',
                        border: 'none',
                        padding: '15px 40px',
                        borderRadius: '50px',
                        fontSize: '1.1rem',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      What Now? →
                    </button>
                  </div>
                </div>
              )}

              {/* Phase 3: Actions */}
              {currentPhase === 'actions' && (
                <div style={{ textAlign: 'center', padding: '20px 0 40px 0', display: 'block', opacity: 1 }}>
                  <h2 style={{ marginTop: 0, marginBottom: '20px' }}>What Now?</h2>
                  
                  <div style={{ maxWidth: '500px', margin: '0 auto' }}>
                    <p style={{ fontSize: '1.2rem', lineHeight: '1.8', marginBottom: '30px' }}>
                      You've discovered the scientific truth: we massively overestimate our ability 
                      to convey and interpret tone in text. What feels crystal clear to us is actually ambiguous to others.
                    </p>
                    
                    <h3 style={{ marginBottom: '20px' }}>Your Text Toolkit:</h3>
                    <div style={{ textAlign: 'left', marginBottom: '30px' }}>
                      <p style={{ marginBottom: '15px' }}><strong>💬 State Your Tone:</strong> "I'm genuinely excited (not sarcastic!)" - remove the guesswork</p>
                      <p style={{ marginBottom: '15px' }}><strong>🤝 The Humble Hedge:</strong> "I meant this kindly, but text can be tricky"</p>
                      <p style={{ marginBottom: '15px' }}><strong>🔄 The Switcheroo Test:</strong> Read your message in the opposite tone before sending</p>
                      <p style={{ marginBottom: '15px' }}><strong>📞 The Voice Rule:</strong> When tone matters, pick up the phone</p>
                      <p style={{ marginBottom: '15px' }}><strong>😊 Use Emojis Wisely:</strong> They're tone indicators (but can be misread too!)</p>
                    </div>
                    
                    <div style={{ margin: '40px 0' }}>
                      <button
                        className="btn-hover"
                        onClick={resetDemo}
                        style={{
                          background: '#6366f1',
                          color: 'white',
                          border: 'none',
                          padding: '15px 40px',
                          borderRadius: '50px',
                          fontSize: '1.1rem',
                          fontWeight: '600',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                          display: 'block',
                          width: '100%'
                        }}
                      >
                        🔄 Experience It Again
                      </button>
                    </div>
                  </div>
                  
                  <p style={{ textAlign: 'center', marginTop: '40px', fontSize: '0.85rem', color: '#6b7280' }}>
                    Based on "Egocentrism over e-mail" by Kruger et al., NYU Stern<br/>
                    <em>The research focused on email but applies to all text-based communication</em>
                  </p>
                  
                  <div style={{
                    marginTop: '40px',
                    paddingTop: '20px',
                    borderTop: '1px solid #e5e7eb',
                    textAlign: 'center',
                    fontSize: '0.85rem',
                    color: '#9ca3af'
                  }}>
                    <div>App created by Lorenzo Colombani</div>
                    <div style={{ marginTop: '5px' }}>
                      https://www.linkedin.com/in/locolombani/
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Confetti */}
      {showConfetti && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 9999 }}>
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="confetti"
              style={{
                position: 'absolute',
                width: '10px',
                height: '10px',
                left: Math.random() * 100 + '%',
                backgroundColor: ['#f59e0b', '#6366f1', '#10b981', '#ef4444', '#8b5cf6', '#ec4899'][Math.floor(Math.random() * 6)],
                animationDelay: (i * 30) + 'ms',
                animation: 'confetti-fall 3s ease-out forwards'
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default TextToneIllusionFinal;