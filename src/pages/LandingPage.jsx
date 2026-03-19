import React, { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Zap, ArrowRight, CheckCircle, Bot, Users, Shield, Sparkles } from 'lucide-react'
import './LandingPage.css'

const DEPARTMENTS = [
  { name: 'Sales', task: 'Research leads, draft outreach, update CRM', color: '#6c63ff' },
  { name: 'HR', task: 'Screen resumes, send invites, answer FAQs', color: '#38bdf8' },
  { name: 'Marketing', task: 'Write captions, summarise campaign results', color: '#34d399' },
  { name: 'Finance', task: 'Chase approvals, flag overdue payments', color: '#fbbf24' },
  { name: 'Support', task: 'Classify tickets, draft replies, escalate', color: '#f87171' },
]

const FEATURES = [
  { icon: Sparkles, title: 'Plain Language Input', desc: 'Describe your need in plain English. No code, no config, no jargon.' },
  { icon: Bot, title: 'Instant Agent Creation', desc: 'The platform builds a fully functional agent tailored to your workflow.' },
  { icon: Shield, title: 'Safety Guardrails', desc: 'Every agent has built-in limits. It won\'t email the wrong person or access data it shouldn\'t.' },
  { icon: Users, title: 'Team Sharing', desc: 'Share agents across departments. Build once, deploy everywhere.' },
]

export default function LandingPage() {
  const navigate = useNavigate()
  const heroRef = useRef(null)

  useEffect(() => {
    const handler = (e) => {
      if (!heroRef.current) return
      const rect = heroRef.current.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width) * 100
      const y = ((e.clientY - rect.top) / rect.height) * 100
      heroRef.current.style.setProperty('--mx', `${x}%`)
      heroRef.current.style.setProperty('--my', `${y}%`)
    }
    window.addEventListener('mousemove', handler)
    return () => window.removeEventListener('mousemove', handler)
  }, [])

  return (
    <div className="landing">
      {/* Nav */}
      <nav className="landing__nav">
        <div className="landing__nav-logo">
          <div className="nav-logo-icon"><Zap size={16} /></div>
          <span>AgentForge</span>
        </div>
        <div className="landing__nav-links">
          <a href="#features">Features</a>
          <button className="btn-outline" onClick={() => navigate('/login')}>Sign In</button>
          <button className="btn-primary" onClick={() => navigate('/login')}>Start Building</button>
        </div>
      </nav>

      {/* Hero */}
      <section className="landing__hero" ref={heroRef}>
        <div className="hero__bg-grid" />
        <div className="hero__glow" />


        <h1 className="hero__headline animate-fadeIn delay-1">
          Build AI Agents
          <br />
          <span className="hero__headline-italic">without writing a line of code</span>
        </h1>

        <p className="hero__sub animate-fadeIn delay-2">
          Describe your repetitive work in plain language. AgentForge builds, connects, and deploys a working AI agent — in under 2 minutes.
        </p>

        <div className="hero__actions animate-fadeIn delay-3">
          <button className="btn-hero" onClick={() => navigate('/login')}>
            Build Your First Agent
            <ArrowRight size={16} />
          </button>
          <button className="btn-ghost" onClick={() => navigate('/login')}>
            See Demo Dashboard
          </button>
        </div>




      </section>



      {/* Features */}
      <section className="landing__section" id="features">
        <div className="section__label">HOW IT WORKS</div>
        <h2 className="section__title">From description to deployed agent in 2 minutes</h2>
        <div className="features__grid">
          {FEATURES.map(({ icon: Icon, title, desc }, i) => (
            <div key={title} className="feature__card animate-fadeIn" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="feature__icon">
                <Icon size={20} />
              </div>
              <h3 className="feature__title">{title}</h3>
              <p className="feature__desc">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="landing__cta">
        <div className="cta__inner">
          <h2 className="cta__title">Ready to stop doing the same thing twice?</h2>
          <p className="cta__desc">Your first agent takes 2 minutes to build. No engineers required.</p>
          <button className="btn-hero" onClick={() => navigate('/login')}>
            Open the Builder
            <ArrowRight size={16} />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing__footer">
        <div className="footer__logo">
          <div className="nav-logo-icon"><Zap size={14} /></div>
          AgentForge
        </div>
        <div className="footer__copy">Built for InFynd AIM 2026 · March 19–20</div>
      </footer>
    </div>
  )
}