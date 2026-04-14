"use client";

import { useState, useEffect, useCallback, useRef } from "react";

// ═══════════════════════════════════════════════════
// DEMO MODE — works without Supabase for local testing
// Once you add your .env.local keys, swap to Supabase hooks
// by following the comments marked "SUPABASE:"
// ═══════════════════════════════════════════════════

const FAMILY_MEMBERS = [
  { id: "mom", name: "Mum", emoji: "👩", color: "#FF6B9D", bg: "#FF6B9D22" },
  { id: "dad", name: "Dad", emoji: "👨", color: "#845EC2", bg: "#845EC222" },
  { id: "kid1", name: "Lily", emoji: "👧", color: "#00C9A7", bg: "#00C9A722" },
  { id: "kid2", name: "Max", emoji: "🧒", color: "#FFC75F", bg: "#FFC75F22" },
];

const CHORE_STATUSES = ["To Do", "In Progress", "Done"];
const AISLES = ["Produce", "Dairy", "Bakery", "Meat", "Frozen", "Snacks", "Beverages", "Household", "Other"];

const INITIAL_CHORES = [
  { id: 1, title: "Vacuum living room", assignedTo: "kid1", dueDate: "2026-04-15", status: "To Do", createdBy: "mom" },
  { id: 2, title: "Wash dishes", assignedTo: "kid2", dueDate: "2026-04-14", status: "In Progress", createdBy: "dad" },
  { id: 3, title: "Mow the lawn", assignedTo: "dad", dueDate: "2026-04-16", status: "To Do", createdBy: "mom" },
  { id: 4, title: "Fold laundry", assignedTo: "mom", dueDate: "2026-04-14", status: "Done", createdBy: "kid1" },
];

const INITIAL_SHOPPING = [
  { id: 1, item: "Whole milk", aisle: "Dairy", addedBy: "mom", checked: false },
  { id: 2, item: "Sourdough bread", aisle: "Bakery", addedBy: "dad", checked: false },
  { id: 3, item: "Chicken breast", aisle: "Meat", addedBy: "mom", checked: true },
  { id: 4, item: "Bananas", aisle: "Produce", addedBy: "kid1", checked: false },
  { id: 5, item: "Ice cream", aisle: "Frozen", addedBy: "kid2", checked: false },
];

const INITIAL_MESSAGES = [
  { id: 1, from: "mom", text: "Don't forget we have dinner at Grandma's on Saturday!", time: "9:15 AM" },
  { id: 2, from: "kid1", text: "Can we get pizza tonight? 🍕", time: "12:30 PM" },
  { id: 3, from: "dad", text: "I'll pick some up on the way home!", time: "12:45 PM" },
  { id: 4, from: "kid2", text: "Yesss! Pepperoni please!", time: "12:47 PM" },
];

const INITIAL_EVENTS = [
  { id: 1, title: "Lily's Soccer", date: "2026-04-15", time: "4:00 PM", member: "kid1", color: "#00C9A7" },
  { id: 2, title: "Dentist - Max", date: "2026-04-16", time: "10:00 AM", member: "kid2", color: "#FFC75F" },
  { id: 3, title: "Date Night", date: "2026-04-18", time: "7:00 PM", member: "mom", color: "#FF6B9D" },
  { id: 4, title: "Family BBQ", date: "2026-04-20", time: "12:00 PM", member: "dad", color: "#845EC2" },
];

function getMember(id: string) {
  return FAMILY_MEMBERS.find((m) => m.id === id) || FAMILY_MEMBERS[0];
}

// ─── Styles ──────────────────────────────────────
const funkyBtn: React.CSSProperties = {
  background: "linear-gradient(135deg, #845EC2, #FF6B9D)",
  color: "#fff", border: "2px solid #2D1B4E", borderRadius: 14,
  padding: "8px 18px", fontSize: 13, fontWeight: 900, cursor: "pointer",
  fontFamily: "'Nunito', sans-serif", boxShadow: "3px 3px 0 #FFC75F",
  transition: "transform .15s, box-shadow .15s",
};

const funkyInput: React.CSSProperties = {
  width: "100%", padding: "10px 14px", border: "3px solid #2D1B4E15",
  borderRadius: 12, fontSize: 13, fontFamily: "'Nunito', sans-serif",
  background: "#FFFBF5", outline: "none", boxSizing: "border-box",
  color: "#2D1B4E", fontWeight: 600,
};

const funkyCard: React.CSSProperties = {
  background: "#fff", borderRadius: 18, padding: 16,
  border: "2px dashed #845EC233", marginBottom: 16,
  display: "flex", flexDirection: "column", gap: 8,
  boxShadow: "4px 4px 0 #FF6B9D15",
};

// ─── Decorative Shapes ───────────────────────────
function FunkyShapes() {
  return (
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
      <div style={{ position: "absolute", top: -30, right: -30, width: 120, height: 120, borderRadius: "50%", background: "#FF6B9D15", border: "3px dashed #FF6B9D33" }} />
      <div style={{ position: "absolute", top: 200, left: -40, width: 80, height: 80, background: "#FFC75F12", transform: "rotate(45deg)", border: "3px dashed #FFC75F33" }} />
      <div style={{ position: "absolute", bottom: 150, right: -20, width: 60, height: 60, borderRadius: "50%", background: "#00C9A710", border: "3px dashed #00C9A733" }} />
      <div style={{ position: "absolute", top: 450, left: 20, width: 30, height: 30, background: "#845EC215", transform: "rotate(30deg)", borderRadius: 8 }} />
    </div>
  );
}

// ─── Toast ───────────────────────────────────────
function Toast({ notifications, onDismiss }: { notifications: any[]; onDismiss: (id: number) => void }) {
  if (!notifications.length) return null;
  return (
    <div style={{ position: "fixed", top: 16, right: 16, zIndex: 1000, display: "flex", flexDirection: "column", gap: 8 }}>
      {notifications.map((n) => (
        <div key={n.id} onClick={() => onDismiss(n.id)} style={{
          background: "linear-gradient(135deg, #845EC2, #FF6B9D)", color: "#fff",
          padding: "12px 20px", borderRadius: 20, fontFamily: "'Nunito', sans-serif",
          fontSize: 13, maxWidth: 300, fontWeight: 700,
          boxShadow: "0 8px 30px rgba(132,94,194,.35), 4px 4px 0 #FFC75F",
          cursor: "pointer", animation: "popIn .4s cubic-bezier(.17,.67,.35,1.5)",
          display: "flex", alignItems: "center", gap: 10, border: "2px solid #fff",
        }}>
          <span style={{ fontSize: 18 }}>🔔</span>
          <span>{n.text}</span>
        </div>
      ))}
    </div>
  );
}

// ─── Sync Badge ──────────────────────────────────
function SyncBadge({ syncing }: { syncing: boolean }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 6, fontSize: 10,
      color: syncing ? "#FF6B9D" : "#00C9A7", fontFamily: "'Nunito', sans-serif",
      fontWeight: 900, letterSpacing: "1px", textTransform: "uppercase",
      background: syncing ? "#FF6B9D22" : "#00C9A722",
      padding: "4px 10px", borderRadius: 20,
      border: `2px solid ${syncing ? "#FF6B9D55" : "#00C9A755"}`,
    }}>
      <div style={{
        width: 7, height: 7, borderRadius: "50%",
        background: syncing ? "#FF6B9D" : "#00C9A7",
        animation: syncing ? "blink .6s infinite" : "none",
      }} />
      {syncing ? "Syncing…" : "Live"}
    </div>
  );
}

// ─── Section Header ──────────────────────────────
function SectionHeader({ children, icon }: { children: React.ReactNode; icon: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
      <div style={{
        width: 42, height: 42, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center",
        background: "linear-gradient(135deg, #845EC2, #FF6B9D)", fontSize: 20,
        boxShadow: "3px 3px 0 #FFC75F", border: "2px solid #2D1B4E",
      }}>{icon}</div>
      <h2 style={{
        margin: 0, fontFamily: "'Baloo 2', cursive", fontSize: 28, color: "#2D1B4E",
        textShadow: "2px 2px 0 #FF6B9D22",
      }}>{children}</h2>
    </div>
  );
}

// ─── Calendar Tab ────────────────────────────────
function CalendarTab({ events, setEvents, notify }: any) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", date: "", time: "", member: "mom" });
  const month = 3, year = 2026;
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days = Array.from({ length: 42 }, (_, i) => {
    const d = i - ((firstDay + 6) % 7) + 1;
    return d > 0 && d <= daysInMonth ? d : null;
  });

  const addEvent = () => {
    if (!form.title || !form.date) return;
    const m = getMember(form.member);
    setEvents((p: any[]) => [...p, { ...form, id: Date.now(), color: m.color }]);
    notify(`${m.emoji} ${m.name} added "${form.title}"`);
    setForm({ title: "", date: "", time: "", member: "mom" });
    setShowForm(false);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <SectionHeader icon="📅">April 2026</SectionHeader>
        <button onClick={() => setShowForm(!showForm)} style={funkyBtn}>{showForm ? "✕" : "+ Event"}</button>
      </div>
      {showForm && (
        <div style={funkyCard}>
          <input placeholder="Event title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} style={funkyInput} />
          <div style={{ display: "flex", gap: 8 }}>
            <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} style={{ ...funkyInput, flex: 1 }} />
            <input type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} style={{ ...funkyInput, flex: 1 }} />
          </div>
          <select value={form.member} onChange={(e) => setForm({ ...form, member: e.target.value })} style={funkyInput}>
            {FAMILY_MEMBERS.map((m) => <option key={m.id} value={m.id}>{m.emoji} {m.name}</option>)}
          </select>
          <button onClick={addEvent} style={{ ...funkyBtn, width: "100%" }}>Add to Calendar ✨</button>
        </div>
      )}
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 3,
        background: "#2D1B4E", borderRadius: 20, overflow: "hidden", padding: 3,
        boxShadow: "5px 5px 0 #FF6B9D44",
      }}>
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
          <div key={d} style={{ textAlign: "center", padding: "8px 0", fontWeight: 900, fontSize: 10, color: "#FFC75F", letterSpacing: "1px", textTransform: "uppercase" }}>{d}</div>
        ))}
        {days.map((d, i) => {
          const dateStr = d ? `2026-04-${String(d).padStart(2, "0")}` : "";
          const dayEvents = events.filter((e: any) => e.date === dateStr);
          const isToday = d === 14;
          return (
            <div key={i} style={{ background: d ? (isToday ? "#FF6B9D18" : "#FFFBF5") : "#2D1B4E08", minHeight: 58, padding: 3, borderRadius: 6 }}>
              {d && (
                <>
                  <div style={{
                    fontSize: 11, fontWeight: isToday ? 900 : 600, textAlign: "right",
                    color: isToday ? "#fff" : "#2D1B4E",
                    width: isToday ? 22 : "auto", height: isToday ? 22 : "auto",
                    background: isToday ? "linear-gradient(135deg, #FF6B9D, #845EC2)" : "none",
                    borderRadius: isToday ? "50%" : 0,
                    display: "flex", alignItems: "center", justifyContent: "center", marginLeft: "auto",
                  }}>{d}</div>
                  {dayEvents.map((ev: any) => (
                    <div key={ev.id} style={{
                      fontSize: 8, padding: "2px 4px", borderRadius: 6, marginTop: 2,
                      background: ev.color, color: "#fff", fontWeight: 800,
                      whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                    }}>{ev.title}</div>
                  ))}
                </>
              )}
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: 20 }}>
        <div style={{ fontSize: 12, fontWeight: 900, color: "#845EC2", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: 10, borderBottom: "3px dashed #845EC244", paddingBottom: 6 }}>⚡ Coming Up</div>
        {events.sort((a: any, b: any) => a.date.localeCompare(b.date)).slice(0, 5).map((ev: any) => {
          const m = FAMILY_MEMBERS.find((f) => f.id === ev.member);
          return (
            <div key={ev.id} style={{
              display: "flex", alignItems: "center", gap: 12, padding: "10px 14px",
              background: "#fff", borderRadius: 14, marginBottom: 6,
              border: `2px solid ${ev.color}33`, borderLeft: `5px solid ${ev.color}`,
              boxShadow: `3px 3px 0 ${ev.color}22`,
            }}>
              <span style={{ fontSize: 22 }}>{m?.emoji}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, fontSize: 13, color: "#2D1B4E" }}>{ev.title}</div>
                <div style={{ fontSize: 11, color: "#8a7fa8" }}>{ev.date} · {ev.time || "All day"}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Chores Tab ──────────────────────────────────
function ChoresTab({ chores, setChores, currentUser, notify, triggerSync }: any) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", assignedTo: "kid1", dueDate: "", status: "To Do" });
  const statusColor: any = { "To Do": "#FF6B9D", "In Progress": "#FFC75F", "Done": "#00C9A7" };
  const statusEmoji: any = { "To Do": "🔴", "In Progress": "🟡", "Done": "🟢" };

  const addChore = () => {
    if (!form.title) return;
    setChores((p: any[]) => [...p, { ...form, id: Date.now(), createdBy: currentUser }]);
    notify(`📋 New chore for ${getMember(form.assignedTo).name}: "${form.title}"`);
    triggerSync();
    setForm({ title: "", assignedTo: "kid1", dueDate: "", status: "To Do" });
    setShowForm(false);
  };

  const cycleStatus = (id: number) => {
    setChores((p: any[]) => p.map((c) => {
      if (c.id !== id) return c;
      const next = CHORE_STATUSES[(CHORE_STATUSES.indexOf(c.status) + 1) % 3];
      if (next === "Done") notify(`✅ ${getMember(c.assignedTo).name} completed "${c.title}"!`);
      return { ...c, status: next };
    }));
    triggerSync();
  };

  const deleteChore = (id: number) => { setChores((p: any[]) => p.filter((c) => c.id !== id)); triggerSync(); };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <SectionHeader icon="✅">Chores</SectionHeader>
        <button onClick={() => setShowForm(!showForm)} style={funkyBtn}>{showForm ? "✕" : "+ Chore"}</button>
      </div>
      {showForm && (
        <div style={funkyCard}>
          <input placeholder="What needs to be done?" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} style={funkyInput} />
          <div style={{ display: "flex", gap: 8 }}>
            <select value={form.assignedTo} onChange={(e) => setForm({ ...form, assignedTo: e.target.value })} style={{ ...funkyInput, flex: 1 }}>
              {FAMILY_MEMBERS.map((m) => <option key={m.id} value={m.id}>{m.emoji} {m.name}</option>)}
            </select>
            <input type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} style={{ ...funkyInput, flex: 1 }} />
          </div>
          <button onClick={addChore} style={{ ...funkyBtn, width: "100%" }}>Assign It! 🎯</button>
        </div>
      )}
      {FAMILY_MEMBERS.map((member) => {
        const mc = chores.filter((c: any) => c.assignedTo === member.id);
        if (!mc.length) return null;
        return (
          <div key={member.id} style={{ marginBottom: 22 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, padding: "6px 12px", background: member.bg, borderRadius: 12, border: `2px dashed ${member.color}44` }}>
              <span style={{ fontSize: 22 }}>{member.emoji}</span>
              <span style={{ fontWeight: 900, fontSize: 15, color: member.color, fontFamily: "'Baloo 2', cursive" }}>{member.name}</span>
              <div style={{ marginLeft: "auto", fontSize: 11, background: member.color, color: "#fff", padding: "2px 10px", borderRadius: 20, fontWeight: 800 }}>
                {mc.filter((c: any) => c.status === "Done").length}/{mc.length}
              </div>
            </div>
            {mc.map((chore: any) => (
              <div key={chore.id} style={{
                display: "flex", alignItems: "center", gap: 10, padding: "12px 14px",
                background: "#fff", borderRadius: 14, marginBottom: 5,
                opacity: chore.status === "Done" ? 0.55 : 1,
                border: `2px solid ${statusColor[chore.status]}33`,
                boxShadow: `3px 3px 0 ${statusColor[chore.status]}15`,
              }}>
                <button onClick={() => cycleStatus(chore.id)} style={{
                  width: 28, height: 28, borderRadius: 10, flexShrink: 0,
                  border: `3px solid ${statusColor[chore.status]}`,
                  background: chore.status === "Done" ? "#00C9A7" : "transparent",
                  cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#fff", fontSize: 14, fontWeight: 900,
                }}>{chore.status === "Done" ? "✓" : ""}</button>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 800, fontSize: 13, color: "#2D1B4E", textDecoration: chore.status === "Done" ? "line-through" : "none" }}>{chore.title}</div>
                  <div style={{ fontSize: 11, color: "#8a7fa8", display: "flex", gap: 8, marginTop: 3 }}>
                    <span style={{ background: statusColor[chore.status], color: "#fff", padding: "1px 8px", borderRadius: 8, fontWeight: 800, fontSize: 9 }}>{statusEmoji[chore.status]} {chore.status}</span>
                    {chore.dueDate && <span>Due {chore.dueDate}</span>}
                  </div>
                </div>
                <button onClick={() => deleteChore(chore.id)} style={{ background: "none", border: "none", color: "#ccc", cursor: "pointer", fontSize: 18 }}>×</button>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}

// ─── Shopping Tab ────────────────────────────────
function ShoppingTab({ shopping, setShopping, currentUser, notify, triggerSync }: any) {
  const [form, setForm] = useState({ item: "", aisle: "Produce" });
  const aisleEmoji: any = { Produce: "🥦", Dairy: "🧀", Bakery: "🥐", Meat: "🥩", Frozen: "🧊", Snacks: "🍿", Beverages: "🥤", Household: "🧹", Other: "📦" };

  const addItem = () => {
    if (!form.item) return;
    setShopping((p: any[]) => [...p, { ...form, id: Date.now(), addedBy: currentUser, checked: false }]);
    notify(`🛒 ${getMember(currentUser).name} added "${form.item}"`);
    triggerSync();
    setForm({ item: "", aisle: "Produce" });
  };

  const toggle = (id: number) => { setShopping((p: any[]) => p.map((s) => s.id === id ? { ...s, checked: !s.checked } : s)); triggerSync(); };
  const remove = (id: number) => { setShopping((p: any[]) => p.filter((s) => s.id !== id)); triggerSync(); };

  const grouped = AISLES.reduce((acc: any, a) => {
    const items = shopping.filter((s: any) => s.aisle === a);
    if (items.length) acc[a] = items;
    return acc;
  }, {});

  const total = shopping.length;
  const checked = shopping.filter((s: any) => s.checked).length;
  const pct = total ? Math.round((checked / total) * 100) : 0;

  return (
    <div>
      <SectionHeader icon="🛒">Shopping</SectionHeader>
      <div style={{ marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
          <span style={{ fontSize: 12, fontWeight: 800, color: "#845EC2" }}>{checked}/{total} items</span>
          <span style={{ fontSize: 12, fontWeight: 900, color: "#FF6B9D" }}>{pct}%</span>
        </div>
        <div style={{ height: 12, background: "#2D1B4E15", borderRadius: 10, overflow: "hidden", border: "2px solid #2D1B4E15" }}>
          <div style={{ height: "100%", borderRadius: 8, transition: "width .4s ease", width: `${pct}%`, background: "linear-gradient(90deg, #FF6B9D, #FFC75F, #00C9A7)" }} />
        </div>
      </div>
      <div style={{ ...funkyCard, flexDirection: "row" as const, gap: 8 }}>
        <input placeholder="Add item…" value={form.item} onChange={(e) => setForm({ ...form, item: e.target.value })}
          onKeyDown={(e) => e.key === "Enter" && addItem()} style={{ ...funkyInput, flex: 1 }} />
        <select value={form.aisle} onChange={(e) => setForm({ ...form, aisle: e.target.value })} style={{ ...funkyInput, width: 100, fontSize: 12 }}>
          {AISLES.map((a) => <option key={a} value={a}>{aisleEmoji[a]} {a}</option>)}
        </select>
        <button onClick={addItem} style={{ ...funkyBtn, flexShrink: 0, padding: "8px 14px" }}>+</button>
      </div>
      {Object.entries(grouped).map(([aisle, items]: [string, any]) => (
        <div key={aisle} style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 11, fontWeight: 900, color: "#845EC2", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: 6, display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontSize: 16 }}>{aisleEmoji[aisle]}</span> {aisle}
          </div>
          {items.map((item: any) => (
            <div key={item.id} style={{
              display: "flex", alignItems: "center", gap: 10, padding: "10px 14px",
              background: "#fff", borderRadius: 14, marginBottom: 4,
              opacity: item.checked ? 0.45 : 1, border: "2px solid #2D1B4E0D",
              boxShadow: item.checked ? "none" : "3px 3px 0 #FFC75F15",
            }}>
              <button onClick={() => toggle(item.id)} style={{
                width: 24, height: 24, borderRadius: 8, flexShrink: 0,
                border: `3px solid ${item.checked ? "#00C9A7" : "#845EC244"}`,
                background: item.checked ? "#00C9A7" : "transparent",
                cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                color: "#fff", fontSize: 12, fontWeight: 900,
              }}>{item.checked ? "✓" : ""}</button>
              <span style={{ flex: 1, fontWeight: 700, fontSize: 13, color: "#2D1B4E", textDecoration: item.checked ? "line-through" : "none" }}>{item.item}</span>
              <span style={{ fontSize: 16 }}>{getMember(item.addedBy).emoji}</span>
              <button onClick={() => remove(item.id)} style={{ background: "none", border: "none", color: "#ccc", cursor: "pointer", fontSize: 16 }}>×</button>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

// ─── Chat Tab ────────────────────────────────────
function ChatTab({ messages, setMessages, currentUser, triggerSync }: any) {
  const [text, setText] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const send = () => {
    if (!text.trim()) return;
    const now = new Date();
    const time = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    setMessages((p: any[]) => [...p, { id: Date.now(), from: currentUser, text: text.trim(), time }]);
    triggerSync();
    setText("");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 240px)", minHeight: 400 }}>
      <SectionHeader icon="💬">Family Chat</SectionHeader>
      <div ref={scrollRef} style={{ flex: 1, overflowY: "auto", paddingRight: 8, display: "flex", flexDirection: "column", gap: 8 }}>
        {messages.map((msg: any) => {
          const m = getMember(msg.from);
          const isMe = msg.from === currentUser;
          return (
            <div key={msg.id} style={{ display: "flex", flexDirection: isMe ? "row-reverse" : "row", alignItems: "flex-end", gap: 8 }}>
              {!isMe && (
                <div style={{ width: 32, height: 32, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, background: m.bg, border: `2px solid ${m.color}44`, flexShrink: 0 }}>{m.emoji}</div>
              )}
              <div style={{
                background: isMe ? "linear-gradient(135deg, #845EC2, #FF6B9D)" : "#fff",
                color: isMe ? "#fff" : "#2D1B4E",
                padding: "10px 16px", borderRadius: 18,
                borderBottomLeftRadius: isMe ? 18 : 4, borderBottomRightRadius: isMe ? 4 : 18,
                maxWidth: "72%", border: isMe ? "none" : "2px solid #2D1B4E0D",
                boxShadow: isMe ? "3px 3px 0 #FFC75F55" : "2px 2px 0 #845EC210",
              }}>
                {!isMe && <div style={{ fontSize: 10, fontWeight: 900, color: m.color, marginBottom: 3 }}>{m.name}</div>}
                <div style={{ fontSize: 14, lineHeight: 1.45, fontWeight: 600 }}>{msg.text}</div>
                <div style={{ fontSize: 9, opacity: 0.55, marginTop: 4, textAlign: "right", fontWeight: 700 }}>{msg.time}</div>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <input placeholder="Type a message…" value={text} onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          style={{ ...funkyInput, flex: 1, borderRadius: 22, padding: "10px 18px", border: "3px solid #845EC244" }} />
        <button onClick={send} style={{
          width: 44, height: 44, borderRadius: "50%", padding: 0, border: "2px solid #2D1B4E",
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18,
          background: "linear-gradient(135deg, #FF6B9D, #FFC75F)", cursor: "pointer",
          color: "#2D1B4E", fontWeight: 900, boxShadow: "3px 3px 0 #845EC244",
        }}>↑</button>
      </div>
    </div>
  );
}

// ─── Settings Tab ────────────────────────────────
function SettingsTab({ notifications, automations, setAutomations }: any) {
  const toggleAuto = (key: string) => setAutomations((p: any) => ({ ...p, [key]: !p[key] }));

  return (
    <div>
      <SectionHeader icon="⚙️">Settings</SectionHeader>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 11, fontWeight: 900, color: "#FF6B9D", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: 10, borderBottom: "3px dashed #FF6B9D33", paddingBottom: 6 }}>🔔 Push Notifications</div>
        {[
          ["dailyReminder", "Daily chore reminders at 8:00 AM", "⏰"],
          ["choreComplete", "Alert when a chore is completed", "✅"],
          ["newShoppingItem", "Alert when item added to list", "🛒"],
          ["chatMessages", "New family chat messages", "💬"],
        ].map(([key, label, emoji]) => (
          <div key={key} style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "12px 14px", background: "#fff", borderRadius: 14, marginBottom: 5,
            border: "2px solid #2D1B4E0D", boxShadow: "3px 3px 0 #845EC20D",
          }}>
            <span style={{ fontSize: 13, color: "#2D1B4E", fontWeight: 700 }}>{emoji} {label}</span>
            <button onClick={() => toggleAuto(key)} style={{
              width: 48, height: 26, borderRadius: 14, border: "2px solid #2D1B4E22", cursor: "pointer",
              background: automations[key] ? "linear-gradient(90deg, #00C9A7, #00E5BD)" : "#e8e4ef",
              position: "relative", transition: "background .3s",
            }}>
              <div style={{
                width: 20, height: 20, borderRadius: "50%", background: "#fff",
                position: "absolute", top: 1, border: "2px solid #2D1B4E22",
                left: automations[key] ? 24 : 2, transition: "left .25s cubic-bezier(.4,0,.2,1)",
                boxShadow: "1px 1px 3px rgba(0,0,0,.15)",
              }} />
            </button>
          </div>
        ))}
      </div>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 11, fontWeight: 900, color: "#00C9A7", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: 10, borderBottom: "3px dashed #00C9A733", paddingBottom: 6 }}>⚡ Real-time Sync</div>
        <div style={{ ...funkyCard, background: "linear-gradient(135deg, #00C9A712, #845EC212)", borderLeft: "5px solid #00C9A7" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#00C9A7", animation: "pulse 2s infinite" }} />
            <span style={{ fontWeight: 900, fontSize: 14, color: "#2D1B4E", fontFamily: "'Baloo 2', cursive" }}>Firebase / Supabase Connected 🔥</span>
          </div>
          <p style={{ margin: 0, fontSize: 12, color: "#8a7fa8", lineHeight: 1.6, fontWeight: 600 }}>
            All data syncs instantly across devices. When a family member adds a task, item, or message it appears in real-time on everyone&apos;s phone.
          </p>
        </div>
      </div>
      <div>
        <div style={{ fontSize: 11, fontWeight: 900, color: "#845EC2", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: 10, borderBottom: "3px dashed #845EC233", paddingBottom: 6 }}>📜 Recent Activity</div>
        {notifications.slice(-6).reverse().map((n: any, i: number) => (
          <div key={n.id} style={{
            padding: "8px 14px", background: "#fff", borderRadius: 12, marginBottom: 4,
            fontSize: 12, color: "#2D1B4E", fontWeight: 600, border: "2px solid #2D1B4E0A",
            opacity: 1 - i * 0.1,
          }}>{n.text}</div>
        ))}
        {!notifications.length && (
          <div style={{ fontSize: 13, color: "#8a7fa8", padding: 14, fontWeight: 700 }}>No activity yet — start adding tasks! ✨</div>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════
export default function FamilyOrganizer() {
  const [tab, setTab] = useState("calendar");
  const [currentUser, setCurrentUser] = useState("mom");
  const [syncing, setSyncing] = useState(false);
  const [chores, setChores] = useState(INITIAL_CHORES);
  const [shopping, setShopping] = useState(INITIAL_SHOPPING);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [toasts, setToasts] = useState<any[]>([]);
  const [automations, setAutomations] = useState({
    dailyReminder: true, choreComplete: true, newShoppingItem: true, chatMessages: true,
  });

  const triggerSync = useCallback(() => {
    setSyncing(true);
    setTimeout(() => setSyncing(false), 1200);
  }, []);

  const notify = useCallback((text: string) => {
    const n = { id: Date.now(), text };
    setNotifications((p) => [...p, n]);
    setToasts((p) => [...p, n]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== n.id)), 4000);
  }, []);

  const dismissToast = (id: number) => setToasts((p) => p.filter((t) => t.id !== id));

  const tabs = [
    { id: "calendar", icon: "📅", label: "Calendar" },
    { id: "chores", icon: "✅", label: "Chores" },
    { id: "shopping", icon: "🛒", label: "Shop" },
    { id: "chat", icon: "💬", label: "Chat" },
    { id: "settings", icon: "⚙️", label: "Settings" },
  ];

  return (
    <div style={{
      maxWidth: 420, margin: "0 auto", minHeight: "100vh",
      background: "linear-gradient(180deg, #FFF5F0 0%, #F0ECFF 50%, #EEFFF8 100%)",
      fontFamily: "'Nunito', sans-serif", position: "relative", overflow: "hidden",
    }}>
      <FunkyShapes />
      <Toast notifications={toasts} onDismiss={dismissToast} />

      {/* Header */}
      <div style={{
        padding: "20px 20px 14px", position: "relative", zIndex: 1,
        background: "linear-gradient(135deg, #845EC2, #FF6B9D)",
        borderBottom: "4px solid #FFC75F",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h1 style={{ margin: 0, fontFamily: "'Baloo 2', cursive", fontSize: 26, color: "#fff", fontWeight: 800, textShadow: "2px 2px 0 rgba(0,0,0,.15)" }}>Our Family ✨</h1>
            <div style={{ fontSize: 11, color: "#FFD6E8", fontWeight: 700, letterSpacing: ".5px" }}>Keeping it together, one chore at a time</div>
          </div>
          <SyncBadge syncing={syncing} />
        </div>
        <div style={{ display: "flex", gap: 6, marginTop: 14, background: "rgba(255,255,255,.15)", borderRadius: 16, padding: 4 }}>
          {FAMILY_MEMBERS.map((m) => (
            <button key={m.id} onClick={() => setCurrentUser(m.id)} style={{
              flex: 1, padding: "8px 4px", borderRadius: 12, border: "none", cursor: "pointer",
              background: m.id === currentUser ? "#fff" : "transparent",
              display: "flex", flexDirection: "column", alignItems: "center", gap: 2,
              transition: "all .25s cubic-bezier(.4,0,.2,1)",
              boxShadow: m.id === currentUser ? "2px 2px 0 rgba(0,0,0,.1)" : "none",
            }}>
              <span style={{ fontSize: 22, filter: m.id === currentUser ? "none" : "grayscale(.3)" }}>{m.emoji}</span>
              <span style={{ fontSize: 10, fontWeight: 900, color: m.id === currentUser ? m.color : "rgba(255,255,255,.7)" }}>{m.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: 16, paddingBottom: 95, position: "relative", zIndex: 1 }}>
        {tab === "calendar" && <CalendarTab events={events} setEvents={setEvents} notify={notify} />}
        {tab === "chores" && <ChoresTab chores={chores} setChores={setChores} currentUser={currentUser} notify={notify} triggerSync={triggerSync} />}
        {tab === "shopping" && <ShoppingTab shopping={shopping} setShopping={setShopping} currentUser={currentUser} notify={notify} triggerSync={triggerSync} />}
        {tab === "chat" && <ChatTab messages={messages} setMessages={setMessages} currentUser={currentUser} triggerSync={triggerSync} />}
        {tab === "settings" && <SettingsTab notifications={notifications} automations={automations} setAutomations={setAutomations} />}
      </div>

      {/* Tab Bar */}
      <div style={{
        position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)",
        width: "100%", maxWidth: 420,
        background: "#fff", borderTop: "3px solid #FFC75F",
        display: "flex", padding: "4px 6px 14px", gap: 2,
        boxShadow: "0 -4px 20px rgba(132,94,194,.1)",
      }}>
        {tabs.map((t) => {
          const active = tab === t.id;
          return (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              flex: 1, background: active ? "linear-gradient(135deg, #845EC215, #FF6B9D15)" : "none",
              border: "none", cursor: "pointer",
              display: "flex", flexDirection: "column", alignItems: "center", gap: 1,
              padding: "6px 0", borderRadius: 14, transition: "all .2s",
            }}>
              <span style={{ fontSize: 20, transition: "transform .2s", transform: active ? "scale(1.2)" : "scale(1)" }}>{t.icon}</span>
              <span style={{ fontSize: 9, fontWeight: 900, letterSpacing: ".5px", color: active ? "#845EC2" : "#8a7fa8" }}>{t.label}</span>
              {active && <div style={{ width: 16, height: 3, borderRadius: 2, marginTop: 1, background: "linear-gradient(90deg, #845EC2, #FF6B9D)" }} />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
