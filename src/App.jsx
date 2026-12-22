import { Link, NavLink, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Courses from './pages/Courses';
import Teachers from './pages/Teachers';
import About from './pages/About';
import Contacts from './pages/Contacts';
import NotFound from './pages/NotFound';

const navigation = [
  { to: '/', label: 'Home' },
  { to: '/courses', label: 'Courses' },
  { to: '/teachers', label: 'Teachers' },
  { to: '/about', label: 'About' },
  { to: '/contacts', label: 'Contact' },
];

export default function App() {
  return (
    <div className="site-shell">
      <header className="header">
        <div className="container header-inner">
          <Link className="logo" to="/" aria-label="IT Academy — home">
            <span className="logo-mark">✳</span><span>it<span className="logo-accent">.</span>academy</span>
          </Link>
          <nav className="navigation" aria-label="Main navigation">
            {navigation.map(({ to, label }) => (
              <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>
            ))}
          </nav>
          <Link className="header-cta" to="/contacts">Get in touch <span>↗</span></Link>
        </div>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/teachers" element={<Teachers />} />
          <Route path="/about" element={<About />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="footer"><div className="container footer-inner"><span>© 2026 IT Academy</span><span>Learning to create the future <span className="footer-star">✳</span></span></div></footer>
    </div>
  );
}