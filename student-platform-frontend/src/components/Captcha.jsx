import React, { useRef, useEffect, useState, forwardRef, useImperativeHandle } from 'react';
import { RefreshCw } from 'lucide-react';

const Captcha = forwardRef(({ onValidate, onChange }, ref) => {
  const canvasRef = useRef(null);
  const [captchaText, setCaptchaText] = useState('');
  const [userInput, setUserInput] = useState('');

  const generateCaptcha = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
    let text = '';
    for (let i = 0; i < 6; i++) {
        text += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaText(text);
    setUserInput('');
    if (onChange) onChange(false);
    return text;
  };

  const drawCaptcha = (text) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Background noise (Dark theme)
    ctx.fillStyle = '#1e293b'; 
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Add dots noise
    for (let i = 0; i < 100; i++) {
        ctx.fillStyle = Math.random() > 0.5 ? '#475569' : '#64748b';
        ctx.beginPath();
        ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height, Math.random() * 2, 0, Math.PI * 2);
        ctx.fill();
    }
    
    // Draw text
    ctx.font = 'bold 26px "Courier New", Courier, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    for (let i = 0; i < text.length; i++) {
        const r = Math.floor(Math.random() * 100) + 150;
        const g = Math.floor(Math.random() * 100) + 150;
        const b = Math.floor(Math.random() * 100) + 200;
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        
        ctx.save();
        ctx.translate(25 + i * 22, canvas.height / 2);
        ctx.rotate((Math.random() - 0.5) * 0.5);
        ctx.fillText(text[i], 0, 0);
        ctx.restore();
    }

    // Add lines noise
    for (let i = 0; i < 5; i++) {
        ctx.strokeStyle = Math.random() > 0.5 ? '#6366f1' : '#8b5cf6';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
        ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
        ctx.stroke();
    }
  };

  useEffect(() => {
    const text = generateCaptcha();
    drawCaptcha(text);
  }, []);

  useEffect(() => {
    if (captchaText) {
        drawCaptcha(captchaText);
    }
  }, [captchaText]);

  // Expose validate and refresh methods to parent
  useImperativeHandle(ref, () => ({
    validate: () => userInput === captchaText,
    refresh: () => generateCaptcha()
  }));

  const handleChange = (e) => {
    setUserInput(e.target.value);
    if (onValidate) {
        onValidate(e.target.value === captchaText);
    }
    if (onChange) {
        onChange(e.target.value === captchaText);
    }
  };

  return (
    <div className="flex flex-col space-y-3 mt-2">
      <label className="block text-sm font-medium text-slate-300 ml-1">Human Verification</label>
      <div className="flex space-x-3 items-center">
        <div className="border border-white/20 rounded-xl overflow-hidden shadow-inner">
          <canvas ref={canvasRef} width="160" height="48" className="cursor-pointer" onClick={generateCaptcha} title="Click to refresh"></canvas>
        </div>
        <button 
          type="button"
          onClick={generateCaptcha}
          className="p-3 bg-white/5 hover:bg-white/10 text-indigo-300 rounded-xl border border-white/10 transition-colors focus:ring-2 focus:ring-indigo-400/50 outline-none"
          title="Refresh Captcha"
        >
          <RefreshCw className="w-5 h-5" />
        </button>
      </div>
      <input
        type="text"
        value={userInput}
        onChange={handleChange}
        placeholder="Type the characters above"
        className="glass-input w-full"
        required
      />
    </div>
  );
});

export default Captcha;
