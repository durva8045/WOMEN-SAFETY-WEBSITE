import { useEffect, useState, useRef } from 'react';
import { HiVolumeUp, HiOutlineX } from 'react-icons/hi';
import { useNavigate } from 'react-router-dom';
import './Siren.css';

export default function Siren() {
  const navigate = useNavigate();
  const [isPlaying, setIsPlaying] = useState(true);
  const audioCtxRef = useRef(null);
  const oscillatorRef = useRef(null);

  useEffect(() => {
    // Setup Web Audio API for generating beep
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    audioCtxRef.current = new AudioContext();
    
    const playSiren = () => {
      const ctx = audioCtxRef.current;
      if (!ctx) return;
      
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'square';
      osc.frequency.setValueAtTime(600, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(1200, ctx.currentTime + 0.4);
      osc.frequency.linearRampToValueAtTime(600, ctx.currentTime + 0.8);
      
      const interval = setInterval(() => {
        if (ctx.state === 'running') {
          osc.frequency.setValueAtTime(600, ctx.currentTime);
          osc.frequency.linearRampToValueAtTime(1200, ctx.currentTime + 0.4);
          osc.frequency.linearRampToValueAtTime(600, ctx.currentTime + 0.8);
        }
      }, 800);
      
      gain.gain.value = 0.5; // Moderately loud
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      oscillatorRef.current = { osc, interval };
    };

    if (isPlaying) {
      // Resume context if needed (browsers block audio until interaction)
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume().then(playSiren);
      } else {
        playSiren();
      }
    }

    return () => {
      if (oscillatorRef.current) {
        clearInterval(oscillatorRef.current.interval);
        try {
          oscillatorRef.current.osc.stop();
        } catch(e) {}
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, [isPlaying]);

  const handleStop = () => {
    setIsPlaying(false);
    navigate(-1);
  };

  return (
    <div className={`siren-container ${isPlaying ? 'siren-active' : ''}`}>
      <div className="siren-content">
        <div className="siren-icon-wrapper">
          <HiVolumeUp className="siren-icon" />
        </div>
        <h1 className="siren-title">LOUD SIREN</h1>
        <p className="siren-sub" style={{ fontSize: '1.1rem', maxWidth: '400px', margin: '0 auto 30px', opacity: 0.9 }}>
          <strong>Attention Protocol Engaged.</strong><br/>
          Your device is currently broadcasting a high-decibel distress frequency to draw maximum public attention and deter threats.
        </p>
        
        <button onClick={handleStop} className="siren-stop-btn">
          <HiOutlineX /> Stop & Go Back
        </button>
      </div>
    </div>
  );
}
