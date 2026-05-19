import axios from "axios";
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
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0px)" : "translateY(32px)",
      transition: "opacity 0.6s ease, transform 0.6s ease",
    }}>
      {children}
    </div>
  );
};

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const SkeletonRow = () => (
  <div style={{
    height: "14px", borderRadius: "4px", margin: "6px 0",
    background: "linear-gradient(90deg, #e2e8f0 25%, #f1f5f9 50%, #e2e8f0 75%)",
    backgroundSize: "200% 100%",
    animation: "shimmer 1.4s infinite",
  }} />
);

const ServiceOfflineCard = ({ title, port, onRetry }) => (
  <div style={{
    background: "#fee2e2", border: "1px solid #fca5a5",
    borderRadius: "10px", padding: "20px 24px",
  }}>
    <div style={{ fontSize: "24px", marginBottom: "8px" }}>⚠️</div>
    <h3 style={{ color: "#991b1b", margin: "0 0 6px", fontSize: "15px" }}>
      Cannot connect to {title}
    </h3>
    <p style={{ color: "#7f1d1d", fontSize: "13px", margin: "0 0 12px" }}>
      The server on port {port} is not responding.
    </p>
    <code style={{
      display: "block", background: "#fef2f2", border: "1px solid #fca5a5",
      borderRadius: "6px", padding: "8px 12px", fontSize: "12px", color: "#991b1b",
      marginBottom: "12px",
    }}>
      cd {title === "Backend One" ? "backend-one" : "backend-two"} → node index.js
    </code>
    <button
      onClick={onRetry}
      style={{
        background: "#dc2626", color: "white", border: "none",
        borderRadius: "6px", padding: "7px 16px", fontSize: "13px",
        fontWeight: "600", cursor: "pointer",
      }}
    >
      Try Again
    </button>
  </div>
);

const Assignment1Table = ({ rows }) => {
  const groupedRows = [];
  for (let i = 0; i < rows.length; i += 2) {
    groupedRows.push({ first: rows[i], second: rows[i + 1] });
  }
  return (
    <div className="table-wrapper" style={{ maxHeight: "500px", overflowY: "auto" }}>
      <table>
        <thead style={{ position: "sticky", top: 0, zIndex: 1 }}>
          <tr>
            <th style={{ width: "44px" }}>No</th>
            <th style={{ width: "120px" }}>Title</th>
            <th style={{ width: "170px" }}>Subtitle</th>
            <th style={{ width: "140px" }}>Sub-subtitle</th>
            <th style={{ width: "180px" }}>Answer</th>
            <th style={{ width: "220px" }}>Resources</th>
          </tr>
        </thead>
        <tbody>
          {groupedRows.map((group, i) => (
            <>
              <tr key={`${i}-a`} style={{ background: i % 2 === 0 ? "#f8faff" : "#ffffff" }}>
                <td rowSpan={2} style={{ textAlign: "center", fontWeight: "700", color: "#0f2357" }}>
                  {group.first?.No ?? i + 1}
                </td>
                <td rowSpan={2} style={{ fontWeight: "600", color: "#1a56db" }}>
                  {group.first?.Title ?? ""}
                </td>
                <td>{group.first?.Subtitle}</td>
                <td>{group.first?.["Sub-subtitle"]}</td>
                <td>{group.first?.Answer}</td>
                <td>{group.first?.Resources}</td>
              </tr>
              {group.second && (
                <tr key={`${i}-b`} style={{ background: i % 2 === 0 ? "#f8faff" : "#ffffff" }}>
                  <td>{group.second?.Subtitle}</td>
                  <td>{group.second?.["Sub-subtitle"]}</td>
                  <td>{group.second?.Answer}</td>
                  <td>{group.second?.Resources}</td>
                </tr>
              )}
            </>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const CombinedPage = () => {
  const [assignment1Rows, setAssignment1Rows] = useState([]);
  const [assignment2Info, setAssignment2Info] = useState(null);
  const [loadingA1, setLoadingA1] = useState(true);
  const [loadingA2, setLoadingA2] = useState(true);
  const [errorA1, setErrorA1] = useState(false);
  const [errorA2, setErrorA2] = useState(false);
  const [email, setEmail] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [emailMessage, setEmailMessage] = useState({ text: "", type: "" });
  const [emailSent, setEmailSent] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(false);

  const fetchA1 = async () => {
    try {
      setLoadingA1(true);
      setErrorA1(false);
      const res = await axios.get("http://localhost:3000/assignment1");
      setAssignment1Rows(res.data);
    } catch (_err) {
      setErrorA1(true);
    } finally {
      setLoadingA1(false);
    }
  };

  const fetchA2 = async () => {
    try {
      setLoadingA2(true);
      setErrorA2(false);
      const res = await axios.get("http://localhost:3001/assignment2");
      setAssignment2Info(res.data);
    } catch (_err) {
      setErrorA2(true);
    } finally {
      setLoadingA2(false);
    }
  };

  useEffect(() => {
    fetchA1();
    fetchA2();
    const timer = setTimeout(() => setHeaderVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const sendEmail = async () => {
    if (!email) {
      setEmailMessage({ text: "Please enter an email address.", type: "error" });
      return;
    }
    if (!isValidEmail(email)) {
      setEmailMessage({ text: "Please enter a valid email address (e.g. name@example.com).", type: "error" });
      return;
    }
    setIsSending(true);
    setEmailMessage({ text: "", type: "" });
    setEmailSent(false);
    try {
      const res = await axios.post("http://localhost:3001/send-email", { email });
      setEmailMessage({ text: res.data.message, type: "success" });
      setEmailSent(true);
      setEmail("");
      setTimeout(() => setEmailMessage({ text: "", type: "" }), 6000);
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to send email. Check your backend-two configuration.";
      setEmailMessage({ text: msg, type: "error" });
      setTimeout(() => setEmailMessage({ text: "", type: "" }), 6000);
    }
    setIsSending(false);
  };

  const handleEmailKeyDown = (e) => {
    if (e.key === "Enter") sendEmail();
  };

  const emailValid = isValidEmail(email);

  return (
    <div>
      <style>{`
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        @keyframes pulse-send {
          0%, 100% { box-shadow: 0 0 0 0 rgba(14,159,110,0.4); }
          50% { box-shadow: 0 0 0 8px rgba(14,159,110,0); }
        }
        @keyframes checkmark-pop {
          0% { transform: scale(0); opacity: 0; }
          60% { transform: scale(1.2); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>

      {/* Page header */}
      <div className="page-header" style={{
        opacity: headerVisible ? 1 : 0,
        transform: headerVisible ? "translateY(0px)" : "translateY(20px)",
        transition: "opacity 0.6s ease, transform 0.6s ease",
      }}>
        <h1>Combined Assignments</h1>
        <p>Assignment 1 and Assignment 2 displayed together</p>
      </div>

      {/* Assignment 1 card */}
      <AnimatedCard delay={200}>
        <div className="card"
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
          <div className="card-title">📊 Assignment 1</div>
          {loadingA1 ? (
            <div style={{ padding: "8px 0" }}>
              {[...Array(5)].map((_, i) => <SkeletonRow key={i} />)}
            </div>
          ) : errorA1 ? (
            <ServiceOfflineCard title="Backend One" port={3000} onRetry={fetchA1} />
          ) : (
            <Assignment1Table rows={assignment1Rows} />
          )}
        </div>
      </AnimatedCard>

      {/* Assignment 2 card */}
      <AnimatedCard delay={350}>
        <div className="card"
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
          <div className="card-title">🌐 Assignment 2</div>
          {loadingA2 ? (
            <div style={{ padding: "8px 0" }}>
              {[...Array(3)].map((_, i) => <SkeletonRow key={i} />)}
            </div>
          ) : errorA2 ? (
            <ServiceOfflineCard title="Backend Two" port={3001} onRetry={fetchA2} />
          ) : assignment2Info ? (
            <div className="service-badge">
              <h3>{assignment2Info.service}</h3>
              <div className="port-chip">Port {assignment2Info.port}</div>
              <p>{assignment2Info.message}</p>
            </div>
          ) : null}
        </div>
      </AnimatedCard>

      {/* Email card */}
      <AnimatedCard delay={500}>
        <div className="card"
          style={{ borderLeft: "4px solid #f59e0b", transition: "box-shadow 0.2s, transform 0.2s" }}
          onMouseEnter={e => {
            e.currentTarget.style.boxShadow = "0 8px 32px rgba(245,158,11,0.15)";
            e.currentTarget.style.transform = "translateY(-2px)";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.boxShadow = "";
            e.currentTarget.style.transform = "";
          }}
        >
          <div className="card-title">✉️ Send Assignments via Email</div>
          <p style={{ color: "#64748b", fontSize: "14px", margin: "0 0 12px" }}>
            Enter a valid email address to receive the Assignment 1 Excel report and all
            three README files as PDF attachments.
          </p>

          <div className="email-form">
            <div style={{ position: "relative" }}>
              <input
                className="email-input"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setEmailMessage({ text: "", type: "" }); }}
                onKeyDown={handleEmailKeyDown}
                style={{
                  borderColor: email && !emailValid ? "#f87171" : email && emailValid ? "#34d399" : "",
                  paddingRight: "36px",
                }}
              />
              {email && (
                <span style={{
                  position: "absolute", right: "12px", top: "50%",
                  transform: "translateY(-50%)", fontSize: "16px",
                }}>
                  {emailValid ? "✅" : "❌"}
                </span>
              )}
            </div>

            <button
              className="btn btn-send"
              onClick={sendEmail}
              disabled={isSending || !email}
              style={{
                animation: isSending ? "pulse-send 1s infinite" : "",
                opacity: !email ? 0.5 : 1,
                transition: "all 0.2s",
              }}
            >
              {isSending ? "⏳ Sending..." : "📤 Send"}
            </button>
          </div>

          <div style={{ fontSize: "12px", color: "#94a3b8", marginTop: "6px" }}>
            Press Enter to send · Make sure backend-two is running on port 3001
          </div>

          {/* Success animation */}
          {emailSent && (
            <div style={{
              display: "flex", alignItems: "center", gap: "10px",
              marginTop: "14px", padding: "12px 16px",
              background: "#d1fae5", border: "1px solid #6ee7b7",
              borderRadius: "8px",
            }}>
              <span style={{ fontSize: "24px", animation: "checkmark-pop 0.4s ease" }}>✅</span>
              <div>
                <div style={{ fontWeight: "600", color: "#065f46", fontSize: "14px" }}>
                  Email sent successfully!
                </div>
                <div style={{ color: "#047857", fontSize: "12.5px" }}>
                  {emailMessage.text}
                </div>
              </div>
            </div>
          )}

          {emailMessage.text && !emailSent && (
            <div className={`alert ${emailMessage.type === "success" ? "alert-success" : "alert-error"}`}>
              {emailMessage.text}
            </div>
          )}
        </div>
      </AnimatedCard>
    </div>
  );
};

export default CombinedPage;