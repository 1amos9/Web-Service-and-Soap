import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

const AnimatedCard = ({ children, delay = 0 }) => {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      const observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
        { threshold: 0.1 }
      );
      if (ref.current) observer.observe(ref.current);
      return () => observer.disconnect();
    }, delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0px)" : "translateY(32px)",
        transition: "opacity 0.6s ease, transform 0.6s ease",
      }}
    >
      {children}
    </div>
  );
};

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
};

const TechBadge = ({ label, color, bg }) => (
  <span style={{
    display: "inline-block",
    padding: "4px 12px",
    borderRadius: "20px",
    fontSize: "12.5px",
    fontWeight: "600",
    background: bg,
    color: color,
    border: `1px solid ${color}30`,
    margin: "4px",
  }}>
    {label}
  </span>
);

const StatItem = ({ value, label }) => (
  <div style={{ textAlign: "center", padding: "0 20px" }}>
    <div style={{ fontSize: "28px", fontWeight: "800", color: "white", lineHeight: 1 }}>{value}</div>
    <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.65)", marginTop: "4px", fontWeight: "500" }}>{label}</div>
  </div>
);

const QuickNavCard = ({ to, emoji, title, description, accentColor }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <Link
      to={to}
      style={{ textDecoration: "none", flex: 1, minWidth: "200px" }}
    >
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          background: hovered ? accentColor : "white",
          border: `2px solid ${accentColor}`,
          borderRadius: "12px",
          padding: "24px 20px",
          textAlign: "center",
          transition: "all 0.25s ease",
          transform: hovered ? "translateY(-4px)" : "translateY(0)",
          boxShadow: hovered ? `0 12px 32px ${accentColor}30` : "0 2px 8px rgba(0,0,0,0.06)",
          cursor: "pointer",
        }}
      >
        <div style={{ fontSize: "32px", marginBottom: "10px" }}>{emoji}</div>
        <div style={{
          fontSize: "15px", fontWeight: "700",
          color: hovered ? "white" : "#0f2357",
          marginBottom: "6px",
        }}>
          {title}
        </div>
        <div style={{ fontSize: "12.5px", color: hovered ? "rgba(255,255,255,0.85)" : "#64748b" }}>
          {description}
        </div>
      </div>
    </Link>
  );
};

const HomePage = () => {
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHeroVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div>

      <div
        className="hero-card"
        style={{
          opacity: heroVisible ? 1 : 0,
          transform: heroVisible ? "translateY(0px) scale(1)" : "translateY(24px) scale(0.98)",
          transition: "opacity 0.7s ease, transform 0.7s ease",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{
          position: "absolute", top: "-40px", right: "60px",
          width: "180px", height: "180px", borderRadius: "50%",
          background: "rgba(255,255,255,0.06)",
          animation: "float1 6s ease-in-out infinite",
        }} />
        <div style={{
          position: "absolute", bottom: "-30px", right: "200px",
          width: "120px", height: "120px", borderRadius: "50%",
          background: "rgba(255,255,255,0.04)",
          animation: "float2 8s ease-in-out infinite",
        }} />
        <div style={{
          position: "absolute", top: "20px", right: "280px",
          width: "60px", height: "60px", borderRadius: "50%",
          background: "rgba(255,255,255,0.07)",
          animation: "float3 5s ease-in-out infinite",
        }} />

        <style>{`
          @keyframes float1 {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-16px); }
          }
          @keyframes float2 {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(12px); }
          }
          @keyframes float3 {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-10px) rotate(15deg); }
          }
        `}</style>

        <div style={{
          fontSize: "13px", fontWeight: "600",
          color: "rgba(255,255,255,0.65)",
          letterSpacing: "0.5px",
          marginBottom: "8px",
          textTransform: "uppercase",
        }}>
          {getGreeting()} 👋
        </div>

        <h1 className="hero-name">Amos Thibault BIKARI</h1>
        <span className="hero-reg">M04046/2025</span>
        <p className="hero-course" style={{ marginTop: "12px" }}>
          I am taking a course named "Web Services and Service-Oriented Architecture"
          at UNILAK (University of Lay Adventists of Kigali).
        </p>

        <div style={{
          display: "flex",
          alignItems: "center",
          marginTop: "28px",
          paddingTop: "20px",
          borderTop: "1px solid rgba(255,255,255,0.15)",
          gap: "0",
        }}>
          <StatItem value="2" label="Backend Services" />
          <div style={{ width: "1px", height: "36px", background: "rgba(255,255,255,0.15)" }} />
          <StatItem value="2" label="Assignments" />
          <div style={{ width: "1px", height: "36px", background: "rgba(255,255,255,0.15)" }} />
          <StatItem value="4" label="Pages" />
          <div style={{ width: "1px", height: "36px", background: "rgba(255,255,255,0.15)" }} />
          <StatItem value="1" label="Excel Database" />
        </div>
      </div>

      <AnimatedCard delay={300}>
        <div className="card" style={{ borderLeft: "4px solid #6366f1" }}
          onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 8px 32px rgba(99,102,241,0.15)"; }}
          onMouseLeave={e => { e.currentTarget.style.boxShadow = ""; }}
        >
          <div className="card-title">Quick Navigation</div>
          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", marginTop: "8px" }}>
            <QuickNavCard
              to="/assignment1"
              emoji="📊"
              title="Assignment 1"
              description="View and edit the Excel data table"
              accentColor="#1a56db"
            />
            <QuickNavCard
              to="/assignment2"
              emoji="🌐"
              title="Assignment 2"
              description="Backend Service Two info"
              accentColor="#0e9f6e"
            />
            <QuickNavCard
              to="/combined"
              emoji="📋"
              title="Combined"
              description="Both assignments and email sender"
              accentColor="#f59e0b"
            />
          </div>
        </div>
      </AnimatedCard>

      <AnimatedCard delay={500}>
        <div
          className="card"
          style={{ borderLeft: "4px solid #1a56db", transition: "box-shadow 0.2s, transform 0.2s" }}
          onMouseEnter={e => {
            e.currentTarget.style.boxShadow = "0 8px 32px rgba(26,86,219,0.15)";
            e.currentTarget.style.transform = "translateY(-2px)";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.boxShadow = "";
            e.currentTarget.style.transform = "";
          }}
        >
          <div className="card-title">📖 What I Have Learned</div>
          <div className="body-text">
            <p>
              In this course, I have learned how web services work as independent components
              that communicate over a network using standard protocols such as HTTP. I now
              understand the difference between REST and SOAP web services, and when to use
              each one depending on the needs of a project. REST is lighter and works well
              for public APIs and mobile backends, while SOAP is more appropriate for
              enterprise systems that require strict security and transaction support. I have
              also learned how to build a frontend application using React with Vite, and how
              to connect it to a backend built with Node.js and Express.
            </p>
            <p>
              I have also learned about Service-Oriented Architecture (SOA), which is a way
              of designing backend systems as a collection of independent services, where each
              service handles one specific business function and communicates with others
              through defined API contracts. In practice, I built two separate backend
              services for this assignment: one on port 3000 that reads and writes Assignment
              1 data to an Excel file, and another on port 3001 that serves Assignment 2
              information and sends emails programmatically using Nodemailer.
            </p>
          </div>
        </div>
      </AnimatedCard>

      <AnimatedCard delay={700}>
        <div
          className="card"
          style={{ borderLeft: "4px solid #8b5cf6", transition: "box-shadow 0.2s, transform 0.2s" }}
          onMouseEnter={e => {
            e.currentTarget.style.boxShadow = "0 8px 32px rgba(139,92,246,0.15)";
            e.currentTarget.style.transform = "translateY(-2px)";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.boxShadow = "";
            e.currentTarget.style.transform = "";
          }}
        >
          <div className="card-title">🛠 Technologies Used</div>
          <div style={{ marginTop: "8px" }}>
            <TechBadge label="React" color="#0ea5e9" bg="#f0f9ff" />
            <TechBadge label="Vite" color="#8b5cf6" bg="#f5f3ff" />
            <TechBadge label="Node.js" color="#16a34a" bg="#f0fdf4" />
            <TechBadge label="Express" color="#b45309" bg="#fffbeb" />
            <TechBadge label="XLSX" color="#0f2357" bg="#eff6ff" />
            <TechBadge label="Nodemailer" color="#dc2626" bg="#fef2f2" />
            <TechBadge label="Axios" color="#0284c7" bg="#f0f9ff" />
            <TechBadge label="React Router" color="#db2777" bg="#fdf2f8" />
            <TechBadge label="PDFKit" color="#d97706" bg="#fffbeb" />
            <TechBadge label="REST API" color="#059669" bg="#ecfdf5" />
          </div>
        </div>
      </AnimatedCard>

      <AnimatedCard delay={900}>
        <div
          className="card"
          style={{ borderLeft: "4px solid #0e9f6e", transition: "box-shadow 0.2s, transform 0.2s" }}
          onMouseEnter={e => {
            e.currentTarget.style.boxShadow = "0 8px 32px rgba(14,159,110,0.15)";
            e.currentTarget.style.transform = "translateY(-2px)";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.boxShadow = "";
            e.currentTarget.style.transform = "";
          }}
        >
          <div className="card-title">📂 Assignments</div>
          <ul className="assignment-list">
            <li><Link to="/assignment1">📂 Assignment 1</Link></li>
            <li><Link to="/assignment2">🌐 Assignment 2</Link></li>
          </ul>
        </div>
      </AnimatedCard>
    </div>
  );
};

export default HomePage;