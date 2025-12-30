import React, {useRef, useEffect, useState} from 'react'

export default function Hero(){
  const canvasRef = useRef(null)
  const [listening, setListening] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let raf
    let t = 0
    function resize(){
      canvas.width = canvas.clientWidth * devicePixelRatio
      canvas.height = canvas.clientHeight * devicePixelRatio
    }
    function draw(){
      const w = canvas.width
      const h = canvas.height
      ctx.clearRect(0,0,w,h)
      // soft glowing fluid wave (stylized placeholder)
      for(let i=0;i<4;i++){
        ctx.beginPath()
        ctx.moveTo(0,h/2)
        for(let x=0;x<w;x+=10){
          const y = h/2 + Math.sin((x*0.01) + t + i*0.8) * (30 + i*20) * (0.6 + 0.4*Math.sin(t*0.3))
          ctx.lineTo(x,y)
        }
        ctx.strokeStyle = `rgba(20,120,255,${0.08 + i*0.06})`
        ctx.lineWidth = 6 - i
        ctx.stroke()
      }
      t += 0.04
      raf = requestAnimationFrame(draw)
    }
    resize()
    window.addEventListener('resize', resize)
    draw()
    return ()=>{cancelAnimationFrame(raf); window.removeEventListener('resize', resize)}
  },[])

  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-copy">
          <h1 className="title">Voice2Law — AI Urdu Legal Assistant</h1>
          <p className="subtitle">Speak in Urdu and get clear, accessible legal guidance powered by Speech-to-Text and NLP.</p>
          <div className="controls">
            <button className={`mic-btn ${listening? 'listening':''}`} onClick={()=>setListening(s=>!s)} aria-pressed={listening}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 14a3 3 0 003-3V6a3 3 0 10-6 0v5a3 3 0 003 3z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M19 11v2a7 7 0 01-14 0v-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Speak Now</span>
            </button>
            <div className="glass-cards">
              <div className="glass">Speech-to-Text</div>
              <div className="glass">NLP Intent Mapping</div>
              <div className="glass">Legal Guidance (Urdu)</div>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="wave-wrap">
            <canvas ref={canvasRef} className="voice-wave" />
            <div className="glow-orb" />
          </div>
        </div>
      </div>
    </section>
  )
}
