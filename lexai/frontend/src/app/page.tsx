"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import type { CaseData } from "@/lib/mockData";
import { useAuth } from "@/lib/auth";
import RadarChart   from "@/components/RadarChart";
import GaugeChart   from "@/components/GaugeChart";
import HeatmapChart from "@/components/HeatmapChart";

const DynamicMermaid = dynamic(() => import("@/components/MermaidDiagram"), { ssr: false });

// Uses Next.js internal API routes — no FastAPI needed for mock phase.
// To switch to the real backend: change this to http://localhost:8000/api/v1
const API_BASE = "/api/mock";

// ── Types ────────────────────────────────────────────────────
interface Msg { role: "user" | "ai"; text: string; citations?: string[]; }
interface TeamMember { name: string; initials: string; role: string; bg: string; color: string; }

// ── Mini components ──────────────────────────────────────────

function Topbar({ user, onLogout }: { user: { name: string; initials: string; role: string } | null; onLogout: () => void }) {
  return (
    <div className="topbar">
      <div className="logo">LexAI<span className="logo-sub">Legal Intelligence</span></div>
      <div style={{ display: "flex", gap: 8, marginLeft: 12 }}>
        <span className="badge badge-gold">Gemini 2.5 Pro</span>
        <span className="badge badge-amber">Flash · Free Tier</span>
        <span className="badge badge-green">Live API ●</span>
      </div>
      <div className="topbar-right">
        {user && (
          <>
            <div style={{ textAlign: "right", lineHeight: 1.3 }}>
              <div style={{ fontSize: 12, color: "var(--text2)", fontWeight: 600 }}>{user.name}</div>
              <div style={{ fontSize: 10, color: "var(--text3)" }}>{user.role}</div>
            </div>
            <div className="avatar" title={user.name}>{user.initials}</div>
            <button onClick={onLogout} style={{ fontSize: 11, color: "var(--text3)", background: "none", border: "1px solid var(--border)", padding: "4px 10px", cursor: "pointer", marginLeft: 4 }}
              title="Sign out">Sign Out</button>
          </>
        )}
      </div>
    </div>
  );
}

function Sidebar({ cases, activeId, onSelect, voiceOn, onVoice }: {
  cases: any[]; activeId: string | null; onSelect: (id: string) => void;
  voiceOn: boolean; onVoice: () => void;
}) {
  const dots = ["dot-red", "dot-amber", "dot-green", "dot-amber", "dot-green"];
  return (
    <div className="sidebar">
      <div className="sidebar-section">
        <div className="sidebar-label">Navigation</div>
        {[
          { label: "Dashboard",        icon: <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></> },
          { label: "Cases",             icon: <><path d="M20 7H4a1 1 0 00-1 1v10a1 1 0 001 1h16a1 1 0 001-1V8a1 1 0 00-1-1z"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/></> },
          { label: "Precedent Search",  icon: <><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></> },
        ].map((n, i) => (
          <div key={i} className={`nav-item ${i === 0 ? "active" : ""}`}>
            <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">{n.icon}</svg>
            {n.label}
          </div>
        ))}
      </div>

      <div className="sidebar-section" style={{ flex: 1, overflowY: "auto" }}>
        <div className="sidebar-label">Active Cases ({cases.length})</div>
        {cases.map((c, i) => (
          <div key={c.id} className={`case-item ${activeId === c.id ? "active" : ""}`} onClick={() => onSelect(c.id)}>
            <div className="case-name">{c.shortTitle}</div>
            <div className="case-meta"><div className={`dot ${dots[i % dots.length]}`}/><span className="case-court">{c.court?.split(",")[0]} · {c.type?.split(" · ")[0]}</span></div>
          </div>
        ))}
      </div>

      <div className="sidebar-footer">
        <button className={`voice-btn ${voiceOn ? "listening" : ""}`} onClick={onVoice}>
          <div className={`mic-dot ${voiceOn ? "pulse" : ""}`}/>
          {voiceOn ? "Listening… tap to stop" : "Activate Voice Agent"}
        </button>
      </div>
    </div>
  );
}

const AVATAR_COLORS = [
  { bg: "rgba(93,138,255,0.15)", color: "#5d8aff" },
  { bg: "rgba(232,165,58,0.15)",  color: "#e8a53a" },
  { bg: "rgba(80,200,120,0.15)",  color: "#50c878" },
  { bg: "rgba(220,80,80,0.15)",   color: "#dc5050" },
  { bg: "rgba(160,100,220,0.15)", color: "#a064dc" },
];

const ROLES = ["Lead Counsel", "Senior Associate", "Junior Associate", "Research Associate", "Paralegal", "Expert Witness"];

function RightPanel({ c }: { c: CaseData }) {
  const [team, setTeam]         = useState<TeamMember[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm]         = useState({ name: "", initials: "", role: "Senior Associate", email: "" });

  // Seed from case data once
  useEffect(() => {
    if (c?.team) setTeam(c.team.map((t: any, i: number) => ({ name: t.name, initials: t.init, role: t.role, ...AVATAR_COLORS[i % AVATAR_COLORS.length] })));
  }, [c?.id]);

  if (!c) return null;

  const addMember = () => {
    if (!form.name.trim()) return;
    const initials = form.initials.trim() || form.name.split(" ").map((w: string) => w[0]).join("").slice(0, 2).toUpperCase();
    const color = AVATAR_COLORS[team.length % AVATAR_COLORS.length];
    setTeam(prev => [...prev, { name: form.name.trim(), initials, role: form.role, ...color }]);
    setForm({ name: "", initials: "", role: "Senior Associate", email: "" });
    setShowModal(false);
  };

  return (
    <>
      <div className="right-panel">
        <div className="rp-section">
          <div className="rp-title">Upcoming Deadlines</div>
          {c.deadlines?.map((d, i) => (
            <div key={i} className="deadline-item">
              <div className="deadline-date" style={{ color: d.color }}>{d.date}</div>
              <div className="deadline-name">{d.label}</div>
            </div>
          ))}
        </div>
        <div className="rp-section">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <div className="rp-title" style={{ marginBottom: 0 }}>Team ({team.length})</div>
            <button onClick={() => setShowModal(true)}
              style={{ fontSize: 10, color: "var(--gold)", background: "none", border: "1px solid var(--gold-border)", padding: "2px 8px", cursor: "pointer", letterSpacing: "0.05em" }}
            >+ Add</button>
          </div>
          {team.map((t, i) => (
            <div key={i} className="team-item">
              <div className="team-avatar" style={{ background: t.bg, color: t.color }}>{t.initials}</div>
              <div><div className="team-name">{t.name}</div><div className="team-role">{t.role}</div></div>
            </div>
          ))}
        </div>
        <div className="rp-section" style={{ flex: 1, overflowY: "auto" }}>
          <div className="rp-title">Recent Activity</div>
          {c.activity?.map((a, i) => (
            <div key={i} className="activity-item">{a.text}<div className="activity-time">{a.time}</div></div>
          ))}
        </div>
        <div className="rp-section" style={{ fontSize: 11, color: "var(--text3)", lineHeight: 1.8 }}>
          <div className="rp-title">Case Info</div>
          <div>Judge: <span style={{ color: "var(--text2)" }}>{c.judge}</span></div>
          {c.amount && <div>Amount: <span style={{ color: "var(--amber)" }}>{c.amount}</span></div>}
          <div>Docs: <span style={{ color: "var(--text2)" }}>{c.documents}</span></div>
          <div>Hearing in: <span style={{ color: c.daysToHearing <= 20 ? "var(--red)" : "var(--text2)" }}>{c.daysToHearing} days</span></div>
        </div>
      </div>

      {/* Add Team Member Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) setShowModal(false); }}>
          <div className="modal">
            <div className="modal-title">Add Team Member</div>
            <div className="modal-field">
              <label className="modal-label">Full Name *</label>
              <input className="modal-input" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="e.g. Priya Mehta" autoFocus />
            </div>
            <div className="modal-field">
              <label className="modal-label">Initials (auto-generated if blank)</label>
              <input className="modal-input" value={form.initials} onChange={e => setForm(f => ({ ...f, initials: e.target.value.toUpperCase().slice(0, 2) }))} placeholder="e.g. PM" maxLength={2} />
            </div>
            <div className="modal-field">
              <label className="modal-label">Role</label>
              <select className="modal-select" value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))}>
                {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <div className="modal-field">
              <label className="modal-label">Email (optional)</label>
              <input className="modal-input" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="member@firm.in" />
            </div>
            <div className="modal-actions">
              <button className="modal-cancel" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="modal-confirm" onClick={addMember} disabled={!form.name.trim()}>Add Member</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// ── Tab: Overview ────────────────────────────────────────────
function OverviewTab({ c }: { c: CaseData }) {
  if (!c) return null;
  return (
    <div className="content tab-panel active">
      <div className="grid3">
        <div className="card" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
          <div className="card-title" style={{ alignSelf: "flex-start" }}>Case Strength</div>
          <GaugeChart value={c.strengthScore} color={c.strengthColor} label="Strength" size={160} />
        </div>
        <div className="card">
          <div className="card-title">Case Risk Radar</div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <RadarChart dims={c.radar} size={200} />
          </div>
        </div>
        <div className="card">
          <div className="card-title">Quick Stats</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 16px", marginTop: 4 }}>
            {[
              { label: "Documents",          val: `${c.documents}`,        col: "var(--text)" },
              { label: "Days to Hearing",    val: `${c.daysToHearing}`,    col: c.daysToHearing <= 20 ? "var(--red)" : "var(--amber)" },
              { label: "Clauses Analyzed",   val: `${c.clauses?.length || 0}`, col: "var(--text)" },
              { label: "Precedents Found",   val: `${c.precedents?.length || 0}`, col: "var(--green)" },
              { label: "Risk Level",         val: c.riskLevel,             col: c.riskLevel === "High Risk" ? "var(--red)" : c.riskLevel === "Medium Risk" ? "var(--amber)" : "var(--green)" },
              { label: "Court",              val: c.court?.split(",")[0],   col: "var(--blue)" },
            ].map((s, i) => (
              <div key={i}>
                <div style={{ fontSize: 10, color: "var(--text3)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 2 }}>{s.label}</div>
                <div style={{ fontSize: 14, fontWeight: 600, color: s.col, fontFamily: "'DM Mono', monospace" }}>{s.val}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid2">
        <div className="card">
          <div className="card-title">Clause Risk Analysis</div>
          {c.clauses?.map((cl, i) => (
            <div key={i} className="risk-row">
              <span className="risk-label">{cl.title}</span>
              <div className="risk-bar" style={{ flex: 1 }}>
                <div className="risk-fill" style={{ width: `${cl.risk}%`, background: cl.color }} />
              </div>
              <span className="risk-pct" style={{ color: cl.color }}>{cl.risk}%</span>
            </div>
          ))}
          <div style={{ fontSize: 11, color: "var(--text3)", marginTop: 8 }}>Analyzed by Gemini 2.0 Flash · FAISS RAG</div>
        </div>

        <div className="card">
          <div className="card-title">Case Timeline</div>
          <div style={{ overflowY: "auto", maxHeight: 260 }}>
            {c.timeline?.map((t, i) => (
              <div key={i} className="timeline-item">
                <div className="tl-dot-wrap">
                  <div className="tl-dot" style={{ background: t.color }} />
                  {i < c.timeline.length - 1 && <div className="tl-line" />}
                </div>
                <div className="tl-content">
                  <div className="tl-title">{t.title}</div>
                  <div className="tl-desc">{t.desc}</div>
                  <div className="tl-date">{t.date}</div>
                </div>
                {t.type === "future" && (
                  <span style={{ fontSize: 10, padding: "2px 8px", background: "var(--blue-bg)", color: "var(--blue)", alignSelf: "flex-start" }}>UPCOMING</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <div className="section-header">
          <div className="section-title">Clause Risk Heatmap</div>
          <span style={{ fontSize: 11, color: "var(--text3)" }}>Green → Amber → Red scale per clause × document axis</span>
        </div>
        <HeatmapChart data={c.heatmap} rowLabels={c.heatmapRowLabels} colLabels={c.heatmapColLabels} />
      </div>

      <div className="card">
        <div className="section-header">
          <div className="section-title">AI Case Summary — Gemini 2.5 Pro</div>
          <span className="badge badge-gold">Deep Think</span>
        </div>
        <div style={{ fontSize: 13, color: "var(--text2)", lineHeight: 1.8, whiteSpace: "pre-wrap" }}>{c.summary}</div>
      </div>
    </div>
  );
}

// ── Tab: Documents ───────────────────────────────────────────
function DocumentsTab({ c }: { c: CaseData }) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress]   = useState(0);

  const handleUpload = () => {
    setUploading(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(interval); setUploading(false); return 0; }
        return p + 8;
      });
    }, 150);
  };

  return (
    <div className="content tab-panel active">
      <div className="section-header" style={{ marginBottom: 16 }}>
        <div className="section-title">Case Documents ({c.documents})</div>
        <button className="gen-btn" onClick={handleUpload}>+ Upload Document</button>
      </div>

      {uploading && (
        <div style={{ marginBottom: 16, padding: "12px 16px", background: "var(--gold-dim)", border: "1px solid var(--gold-border)" }}>
          <div style={{ fontSize: 12, color: "var(--gold)", marginBottom: 8 }}>Uploading & analyzing with Gemini Vision OCR… {progress}%</div>
          <div style={{ height: 4, background: "var(--navy3)" }}>
            <div style={{ height: "100%", background: "var(--gold)", width: `${progress}%`, transition: "width 0.15s" }} />
          </div>
        </div>
      )}

      {c.docs?.map((d, i) => (
        <div key={i} className="doc-item">
          <div className="doc-icon" style={{ background: "var(--navy4)", color: "var(--text2)", fontSize: 14 }}>📄</div>
          <div style={{ flex: 1 }}>
            <div className="doc-name">{d.name}</div>
            <div className="doc-meta">{d.pages} pages · {d.meta}</div>
          </div>
          <span className={`badge ${d.badge}`}>{d.label}</span>
        </div>
      ))}

      <div style={{ marginTop: 20 }}>
        <div className="section-title" style={{ marginBottom: 12 }}>Extracted Clauses</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {c.clauses?.map((cl, i) => (
            <div key={i} className="card" style={{ padding: 12, borderLeft: `3px solid ${cl.color}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: "var(--text)" }}>{cl.title}</div>
                <span style={{ fontSize: 11, fontFamily: "'DM Mono', monospace", color: cl.color }}>{cl.risk}%</span>
              </div>
              <div style={{ fontSize: 11, color: "var(--text3)", marginBottom: 4 }}>{cl.text}</div>
              <div style={{ fontSize: 11, color: "var(--text2)", borderTop: "1px solid var(--border)", paddingTop: 6, marginTop: 4 }}>
                <span style={{ color: "var(--gold)" }}>AI: </span>{cl.aiNote}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Tab: Chat ────────────────────────────────────────────────
function ChatTab({ c }: { c: CaseData }) {
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "ai", text: `Good morning. I've reviewed all ${c.documents} documents in ${c.shortTitle}. ${c.clauses?.filter(cl => cl.risk >= 70).length || 0} high-risk clause(s) identified. Ask me anything.` },
  ]);
  const [input, setInput]       = useState("");
  const [loading, setLoading]   = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const q = input;
    setInput("");
    setMsgs(m => [...m, { role: "user", text: q }]);
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/cases/${c.id}/chat?query=${encodeURIComponent(q)}`, { method: "POST" });
      const data = await res.json();
      setMsgs(m => [...m, { role: "ai", text: data.answer, citations: data.citations }]);
    } catch (err) {
      setMsgs(m => [...m, { role: "ai", text: "Error connecting to AI backend." }]);
    }
    setLoading(false);
  };

  return (
    <div className="tab-panel-flex active" style={{ padding: "20px 24px", height: "calc(100vh - 190px)" }}>
      <div className="messages">
        {msgs.map((m, i) => (
          <div key={i} className={`msg ${m.role === "user" ? "msg-user" : "msg-ai"}`}>
            <div className="msg-avatar">{m.role === "user" ? "RS" : "AI"}</div>
            <div className="msg-bubble">
              {m.text.split("\n").map((l, j) => <span key={j}>{l}<br /></span>)}
              {m.citations?.map((c, j) => <span key={j} className="msg-citation">{c}</span>)}
            </div>
          </div>
        ))}
        {loading && (
          <div className="msg msg-ai">
            <div className="msg-avatar">AI</div>
            <div className="msg-bubble" style={{ color: "var(--text3)" }}>Thinking with Gemini 2.0 Flash…</div>
          </div>
        )}
        <div ref={endRef} />
      </div>
      <div className="chat-input-wrap">
        <input className="chat-input" value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && send()}
          placeholder={`Ask anything about ${c.shortTitle}… (Gemini 2.0 Flash + FAISS RAG)`} />
        <button className="send-btn" onClick={send}>Send ↗</button>
      </div>
    </div>
  );
}

// ── Tab: Precedents ──────────────────────────────────────────
function PrecedentsTab({ c }: { c: CaseData }) {
  const [searching, setSearching] = useState(false);
  const runSearch = () => { setSearching(true); setTimeout(() => setSearching(false), 1200); };
  return (
    <div className="content tab-panel active">
      <div className="search-bar">
        <input className="search-input" defaultValue={`${c.type} India breach`} placeholder="Search Indian Kanoon, SC & HC verdicts…" />
        <button className="search-btn" onClick={runSearch}>{searching ? "Searching…" : "Search ↗"}</button>
      </div>
      <div style={{ fontSize: 12, color: "var(--text3)", marginBottom: 14 }}>
        Searching Indian Kanoon, Supreme Court, High Courts · {c.precedents?.length || 0} results for {c.shortTitle}
      </div>
      {c.precedents?.map((p, i) => (
        <div key={i} className="verdict-card">
          <div className="verdict-title">{p.title}</div>
          <div className="verdict-meta">
            <span className="verdict-court">{p.court}</span>
            <span className="verdict-year">{p.year}</span>
            <span className="verdict-relevance">{p.rel}</span>
          </div>
          <div className="verdict-snippet">{p.snippet}</div>
        </div>
      ))}
    </div>
  );
}

// ── Tab: Courtroom Simulation ─────────────────────────────────
function SimulationTab({ c }: { c: CaseData }) {
  const [done, setDone]       = useState(false);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [simData, setSimData] = useState<any>(null);

  const run = async () => {
    setLoading(true);
    setProgress(0);
    const interval = setInterval(() => setProgress(p => Math.min(p + 4, 95)), 120);
    
    try {
      const res = await fetch(`${API_BASE}/cases/${c.id}/simulate`, { method: "POST" });
      const data = await res.json();
      setSimData(data);
    } catch(e) {
      console.error(e);
    }

    clearInterval(interval);
    setProgress(100);
    setLoading(false);
    setDone(true);
  };

  return (
    <div className="content tab-panel active">
      <div className="section-header">
        <div className="section-title">Multi-Agent Courtroom Simulation</div>
        {!done && (
          <button className="gen-btn" onClick={run} style={{ opacity: loading ? 0.5 : 1 }}>
            {loading ? "⏳ Agents deliberating…" : "⚖ Launch Simulation"}
          </button>
        )}
        {done && <button className="gen-btn" onClick={() => { setDone(false); setProgress(0); setSimData(null); }}>↺ Reset</button>}
      </div>
      <div style={{ fontSize: 12, color: "var(--text3)", marginBottom: 16 }}>
        Plaintiff + Defence → Gemini 2.0 Flash (MEDIUM) · Judge → Gemini 2.5 Pro (thinking_budget=8000)
      </div>

      {loading && (
        <div style={{ padding: "20px 0" }}>
          <div style={{ fontSize: 13, color: "var(--text3)", marginBottom: 8, textAlign: "center" }}>
            {progress < 40 ? "Plaintiff agent formulating arguments…" :
             progress < 70 ? "Defence agent preparing rebuttal…" :
             "Judge deliberating with Deep Think…"}
          </div>
          <div style={{ width: "100%", height: 4, background: "var(--navy3)" }}>
            <div style={{ height: "100%", background: "var(--gold)", width: `${progress}%`, transition: "width 0.12s" }} />
          </div>
          {[
            { label: "Plaintiff (Gemini 2.0 Flash)", pct: Math.min(100, progress * 2.5) },
            { label: "Defence (Gemini 2.0 Flash)",   pct: Math.min(100, Math.max(0, (progress - 40) * 2.5)) },
            { label: "Judge (Gemini 2.5 Pro)",        pct: Math.min(100, Math.max(0, (progress - 70) * 3.3)) },
          ].map((a, i) => (
            <div key={i} style={{ marginTop: 12 }}>
              <div style={{ fontSize: 11, color: "var(--text3)", marginBottom: 4, display: "flex", justifyContent: "space-between" }}>
                <span>{a.label}</span><span style={{ fontFamily: "'DM Mono', monospace" }}>{Math.round(a.pct)}%</span>
              </div>
              <div style={{ height: 3, background: "var(--navy3)" }}>
                <div style={{ height: "100%", background: i === 2 ? "var(--amber)" : i === 0 ? "var(--blue)" : "var(--red)", width: `${a.pct}%`, transition: "width 0.12s" }} />
              </div>
            </div>
          ))}
        </div>
      )}

      {done && simData && (
        <>
          <div className="sim-panel">
            <div className="sim-card">
              <div className="sim-label" style={{ color: "var(--blue)" }}>Plaintiff · Gemini 2.0 Flash</div>
              <div className="sim-text">{simData.plaintiff}</div>
            </div>
            <div className="sim-card">
              <div className="sim-label" style={{ color: "var(--red)" }}>Defence · Gemini 2.0 Flash</div>
              <div className="sim-text">{simData.defence}</div>
            </div>
          </div>

          <div className="judge-card">
            <div className="sim-label" style={{ color: "var(--amber)" }}>Judge Evaluation · Gemini 2.5 Pro Deep Think</div>
            <div style={{ fontSize: 13, color: "var(--text2)", lineHeight: 1.7, marginTop: 8 }}>{simData.judge}</div>
            <div className="score-row">
              <span style={{ color: "var(--blue)" }}>Plaintiff: <strong style={{ color: "var(--text)", fontSize: 20 }}>{simData.plaintiff_score}</strong>/100</span>
              <span style={{ color: "var(--text3)", fontFamily: "DM Mono", fontSize: 11, alignSelf: "center" }}>{simData.verdict}</span>
              <span style={{ color: "var(--red)" }}>Defence: <strong style={{ color: "var(--text)", fontSize: 20 }}>{simData.defence_score}</strong>/100</span>
            </div>
            {/* Score bar visual */}
            <div style={{ marginTop: 12, height: 8, background: "var(--navy3)", display: "flex" }}>
              <div style={{ width: `${simData.plaintiff_score}%`, background: "var(--blue)", height: "100%" }} />
              <div style={{ flex: 1, background: "var(--red)", height: "100%" }} />
            </div>
          </div>

          <div className="card" style={{ marginBottom: 16 }}>
            <div className="card-title">Strategy Brief</div>
            <div style={{ fontSize: 13, color: "var(--text2)", lineHeight: 1.7 }}>{simData.brief}</div>
          </div>

          {simData.mermaid && (
            <div className="card">
              <div className="card-title">Courtroom Sequence Diagram</div>
              <DynamicMermaid chart={simData.mermaid} />
            </div>
          )}
        </>
      )}

      {!done && !loading && (
        <div style={{ padding: "60px 0", textAlign: "center", color: "var(--text3)", fontSize: 13 }}>
          Launch the simulation to see Plaintiff, Defence, and Judge AI agents debate the key clauses &amp; facts of {c.shortTitle}.
        </div>
      )}
    </div>
  );
}

// ── Main Dashboard ───────────────────────────────────────────
export default function LexAIDashboard() {
  const { user, loading: authLoading, logout } = useAuth();
  const router = useRouter();
  const [cases, setCases] = useState<any[]>([]);
  const [activeCase, setActiveCase] = useState<CaseData | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("overview");
  const [voice, setVoice] = useState(false);

  // Auth guard — redirect if not logged in
  useEffect(() => {
    if (!authLoading && !user) router.replace("/login");
  }, [user, authLoading, router]);

  const handleLogout = () => { logout(); router.replace("/login"); };

  // Fetch initial case list and load the first case
  useEffect(() => {
    fetch(`${API_BASE}/cases`)
      .then(res => res.json())
      .then(data => {
        setCases(data);
        if (data.length > 0) {
          fetchFullCase(data[0].id);
        }
      })
      .catch(err => {
        console.error("Failed to load cases", err);
        setLoading(false);
      });
  }, []);

  const fetchFullCase = async (id: string) => {
    setLoading(true);
    setTab("overview");
    try {
      const res = await fetch(`${API_BASE}/cases/${id}`);
      const data = await res.json();
      setActiveCase(data);
    } catch(err) {
      console.error(err);
    }
    setLoading(false);
  };

  const c = activeCase;
  const riskBadge = c ? { "High Risk": "badge-red", "Medium Risk": "badge-amber", "Low Risk": "badge-green" }[c.riskLevel] : "";
  const TABS = ["overview", "documents", "chat", "precedents", "simulation"];
  const TAB_LABELS = ["Overview", "Documents", "AI Assistant", "Precedent Search", "Courtroom Sim"];

  if (authLoading || (!user && !authLoading)) return null; // wait for auth check

  return (
    <>
      <Topbar user={user} onLogout={handleLogout} />
      <div className="main">
        <Sidebar cases={cases} activeId={c?.id || null} onSelect={fetchFullCase} voiceOn={voice} onVoice={() => setVoice(v => !v)} />

        <div className="center">
          {loading ? (
            <div style={{ display: "flex", height: "100%", alignItems: "center", justifyContent: "center", color: "var(--gold)" }}>
              <div className="mic-dot pulse" style={{ marginRight: 12 }}></div> Fetching Case Data from FastAPI Layer...
            </div>
          ) : c ? (
            <>
              {/* Case Header */}
              <div className="case-header">
                <div className="case-title-block">
                  <div className="case-number">CASE NO. {c.caseNumber} · {c.court?.toUpperCase()}</div>
                  <div className="case-title">{c.title}</div>
                  <div className="case-chips">
                    <span className={`badge ${riskBadge}`}>{c.riskLevel === "High Risk" ? "⚠ " : ""}{c.riskLevel}</span>
                    <span className="chip">{c.type}</span>
                    <span className="chip">Next: {c.deadlines?.[0]?.date}</span>
                    <span className="chip">Strength: {c.strengthScore}%</span>
                    <span className="chip">Hearing in {c.daysToHearing}d</span>
                  </div>
                </div>
                <button className="gen-btn" onClick={() => setTab("simulation")}>⚖ Run Courtroom Sim</button>
              </div>

              {/* Tabs */}
              <div className="tabs">
                {TABS.map((t, i) => (
                  <div key={t} className={`tab ${tab === t ? "active" : ""}`} onClick={() => setTab(t)}>{TAB_LABELS[i]}</div>
                ))}
              </div>

              {/* Tab panels */}
              <React.Fragment key={`${c.id}-${tab}`}>
                {tab === "overview"    && <OverviewTab  c={c} />}
                {tab === "documents"   && <DocumentsTab c={c} />}
                {tab === "chat"        && <ChatTab       c={c} />}
                {tab === "precedents"  && <PrecedentsTab c={c} />}
                {tab === "simulation"  && <SimulationTab c={c} />}
              </React.Fragment>
            </>
          ) : (
            <div style={{ padding: 40, color: "var(--text3)" }}>Failed to load case data. Ensure FastAPI backend is running.</div>
          )}
        </div>

        {c && <RightPanel c={c} />}
      </div>
    </>
  );
}
