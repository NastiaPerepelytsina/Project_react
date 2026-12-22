import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <>
      <section className="hero container">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> YOUR ENTRY POINT INTO IT</div>
          <h1>The future<br />starts <span>with you<span className="heading-dot">.</span></span></h1>
          <p>Hi! We are IT Academy. Here, curiosity becomes skills, and bold ideas become your new career in IT.</p>
          <div className="hero-actions"><Link className="button button-primary" to="/courses">Find your course <span>↗</span></Link><Link className="text-link" to="/about">About us <span>→</span></Link></div>
          <div className="hero-note"><span className="note-icon">✳</span><span>Learning that works<br /><strong>for your future</strong></span></div>
        </div>
        <div className="hero-visual">
          <div className="image-frame"><img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1100&q=85" alt="A team of students working together on a project" /></div>
          <div className="image-label"><span className="label-icon">✳</span><span>YOUR JOURNEY<br /><strong>STARTS HERE</strong></span><span className="label-arrow">↗</span></div>
          <span className="image-spark">✳</span>
          <div className="image-caption">LEARN. CREATE. GROW. <span>✦</span></div>
        </div>
      </section>
      <section className="highlights"><div className="container highlight-inner"><div><span className="highlight-icon">✳</span><strong>Skills for life</strong><small>Knowledge that really matters</small></div><div><span className="highlight-icon">↗</span><strong>Practice from day one</strong><small>From theory to your own projects</small></div><div><span className="highlight-icon">♡</span><strong>People who support you</strong><small>Teachers and a community by your side</small></div></div></section>
      <section className="home-bottom container"><span className="section-kicker">01 / START YOUR JOURNEY</span><h2>Big changes start<br />with a small <em>step.</em></h2><Link to="/courses" className="round-link" aria-label="View courses">↗</Link></section>
    </>
  );
}