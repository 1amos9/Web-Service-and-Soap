import { useEffect, useRef, useState } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import "./App.css";
import Assignment1Page from "./pages/Assignment1Page";
import Assignment2Page from "./pages/Assignment2Page";
import CombinedPage from "./pages/CombinedPage";
import HomePage from "./pages/HomePage";

const NAV_LINKS = [
  { to: "/",            label: "Home",        icon: "⌂"  },
  { to: "/assignment1", label: "Assignment 1", icon: "📊" },
  { to: "/assignment2", label: "Assignment 2", icon: "🌐" },
  { to: "/combined",    label: "Combined",     icon: "📋" },
];

const Navbar = () => {
  const location = useLocation();
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0 });
  const [scrolled, setScrolled] = useState(false);
  const linkRefs = useRef([]);
  const isFirstRender = useRef(true);

  const activeIndex = NAV_LINKS.findIndex((l) =>
    l.to === "/" ? location.pathname === "/" : location.pathname.startsWith(l.to)
  );

  useEffect(() => {
    const el = linkRefs.current[activeIndex];
    if (el) {
      if (isFirstRender.current) {
        setPillStyle({
          left: el.offsetLeft,
          width: el.offsetWidth,
          transition: "none",
        });
        isFirstRender.current = false;
      } else {
        setPillStyle({
          left: el.offsetLeft,
          width: el.offsetWidth,
        });
      }
    }
  }, [activeIndex]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Syne:wght@700;800&display=swap');

        .navbar-outer {
          position: sticky;
          top: 0;
          z-index: 200;
          transition: background 0.3s, box-shadow 0.3s;
        }

        .navbar-outer.scrolled {
          background: rgba(10, 18, 50, 0.88);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          box-shadow: 0 4px 32px rgba(0,0,0,0.30);
        }

        .navbar-outer:not(.scrolled) {
          background: linear-gradient(135deg, #0a1232 0%, #0f2357 60%, #1a3a8f 100%);
        }

        .navbar-outer::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg,
            transparent 0%,
            #3f83f8 25%,
            #a78bfa 50%,
            #34d399 75%,
            transparent 100%
          );
          background-size: 200% 100%;
          animation: nav-shimmer 3s linear infinite;
        }

        @keyframes nav-shimmer {
          0%   { background-position: 100% 0; }
          100% { background-position: -100% 0; }
        }

        .navbar-inner {
          max-width: 1100px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 62px;
          padding: 0 24px;
        }

        .nav-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          flex-shrink: 0;
        }

        .nav-brand-icon {
          width: 36px;
          height: 36px;
          border-radius: 9px;
          background: linear-gradient(135deg, #3f83f8, #a78bfa);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Syne', sans-serif;
          font-size: 17px;
          font-weight: 800;
          color: white;
          box-shadow: 0 2px 14px rgba(63,131,248,0.45);
          transition: transform 0.25s, box-shadow 0.25s;
          flex-shrink: 0;
        }

        .nav-brand:hover .nav-brand-icon {
          transform: rotate(-8deg) scale(1.1);
          box-shadow: 0 4px 22px rgba(63,131,248,0.65);
        }

        .nav-brand-name {
          font-family: 'Syne', sans-serif;
          font-size: 15px;
          font-weight: 800;
          letter-spacing: 0.2px;
          background: linear-gradient(90deg, #ffffff 0%, #a5c8ff 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          line-height: 1.2;
          white-space: nowrap;
        }

        .nav-brand-reg {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 10px;
          font-weight: 500;
          color: rgba(255,255,255,0.42);
          letter-spacing: 0.8px;
          text-transform: uppercase;
          display: block;
          line-height: 1;
          margin-top: 3px;
        }

        .nav-links-wrap {
          position: relative;
          display: flex;
          align-items: center;
          background: rgba(255,255,255,0.07);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 14px;
          padding: 4px;
          gap: 0;
        }

        .nav-pill {
          position: absolute;
          top: 4px;
          height: calc(100% - 8px);
          border-radius: 10px;
          background: linear-gradient(135deg, #1a56db, #3f83f8);
          box-shadow: 0 2px 14px rgba(26,86,219,0.50);
          transition: left 0.25s ease, width 0.25s ease;
          pointer-events: none;
          z-index: 0;
        }

        .nav-link {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 7px 16px;
          border-radius: 10px;
          text-decoration: none;
          font-family: 'Space Grotesk', sans-serif;
          font-size: 13.5px;
          font-weight: 600;
          color: rgba(255,255,255,0.58);
          transition: color 0.2s;
          white-space: nowrap;
          letter-spacing: 0.1px;
          user-select: none;
        }

        .nav-link.active {
          color: #ffffff;
        }

        .nav-link:not(.active):hover {
          color: rgba(255,255,255,0.90);
        }

        .nav-link-icon {
          font-size: 14px;
          line-height: 1;
          transition: transform 0.2s;
          display: inline-block;
        }

        .nav-link:hover .nav-link-icon {
          transform: scale(1.25);
        }

        .nav-badge {
          flex-shrink: 0;
          background: rgba(255,255,255,0.09);
          border: 1px solid rgba(255,255,255,0.15);
          border-radius: 20px;
          padding: 4px 12px;
          font-size: 11px;
          font-family: 'Space Grotesk', sans-serif;
          font-weight: 600;
          color: rgba(255,255,255,0.55);
          letter-spacing: 0.4px;
          white-space: nowrap;
        }
      `}</style>

      <nav className={`navbar-outer ${scrolled ? "scrolled" : ""}`}>
        <div className="navbar-inner">

          <Link to="/" className="nav-brand">
            <div className="nav-brand-icon">W</div>
            <div>
              <span className="nav-brand-name">Web Services</span>
              <span className="nav-brand-reg">SOA · M04046/2025</span>
            </div>
          </Link>

          <div className="nav-links-wrap">
            <div className="nav-pill" style={pillStyle} />
            {NAV_LINKS.map((link, index) => (
              <Link
                key={link.to}
                to={link.to}
                ref={(el) => (linkRefs.current[index] = el)}
                className={`nav-link ${activeIndex === index ? "active" : ""}`}
              >
                <span className="nav-link-icon">{link.icon}</span>
                <span>{link.label}</span>
              </Link>
            ))}
          </div>

          <div className="nav-badge">
            {NAV_LINKS[activeIndex]?.label ?? "Page"}
          </div>

        </div>
      </nav>
    </>
  );
};

function App() {
  return (
    <div className="App">
      <Navbar />
      <div className="page-content">
        <Routes>
          <Route path="/"            element={<HomePage />} />
          <Route path="/assignment1" element={<Assignment1Page />} />
          <Route path="/assignment2" element={<Assignment2Page />} />
          <Route path="/combined"    element={<CombinedPage />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;