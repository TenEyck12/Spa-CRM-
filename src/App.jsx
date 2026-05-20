import { useState, useCallback, useRef, useEffect } from "react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

// ═══════════════════════════════════════════════════════════════════════════════
// THEME
// ═══════════════════════════════════════════════════════════════════════════════
const T = {
  bg: "#f7f5f2", white: "#ffffff", border: "#ede9e4", accent: "#2d4a3e",
  accentLight: "#e8f0ed", accentMid: "#7aab96", text: "#1a1a1a",
  muted: "#9a9490", faint: "#f0ede8", warn: "#e05a3a", warnLight: "#fef0ee", gold: "#c9a96e",
};

// ═══════════════════════════════════════════════════════════════════════════════
// DAILY QUOTES / VERSES
// ═══════════════════════════════════════════════════════════════════════════════
const QUOTES = {
  affirmations: [
    "You are capable of amazing things today.",
    "Your work brings beauty and confidence to others.",
    "Every client you serve leaves feeling better than before.",
    "You create spaces of healing and transformation.",
    "Your skills grow stronger with every treatment.",
    "Today is full of possibility — embrace it.",
    "You make a real difference in people's lives.",
  ],
  bible: [
    "She is clothed with strength and dignity. — Proverbs 31:25",
    "I can do all things through Christ who strengthens me. — Philippians 4:13",
    "The Lord your God is with you wherever you go. — Joshua 1:9",
    "Trust in the Lord with all your heart. — Proverbs 3:5",
    "For I know the plans I have for you, plans to prosper you. — Jeremiah 29:11",
    "Be strong and courageous. — Deuteronomy 31:6",
    "Give thanks in all circumstances. — 1 Thessalonians 5:18",
  ],
  motivational: [
    "The secret of getting ahead is getting started. — Mark Twain",
    "Success is the sum of small efforts repeated day in and day out.",
    "Do something today that your future self will thank you for.",
    "Excellence is not a destination but a continuous journey.",
    "Your passion is your compass — follow it with intention.",
    "Small daily improvements are the key to staggering long-term results.",
    "The best time to plant a tree was 20 years ago. The second best is today.",
  ],
};

function getDailyQuote(type) {
  const arr = QUOTES[type] || QUOTES.affirmations;
  const idx = new Date().getDate() % arr.length;
  return arr[idx];
}

// ═══════════════════════════════════════════════════════════════════════════════
// INITIAL DATA
// ═══════════════════════════════════════════════════════════════════════════════
const TODAY = new Date(2026, 4, 3);
const mkDate = (off) => { const d = new Date(TODAY); d.setDate(d.getDate() + off); return d; };

const INIT_CLIENTS = [
  { id: 1, name: "Sarah Mitchell", phone: "(555) 210-4422", email: "sarah@email.com", initials: "SM", skin: "Combination", dob: "1992-03-14", notes: "Sensitive around nose. Prefers unscented products.", joined: "2025-01-10", address: "123 Oak St, Portland OR 97201", emergencyContact: "Mark Mitchell (555) 210-4499", allergies: "Fragrance, salicylic acid", medications: "None", referralSource: "Instagram" },
  { id: 2, name: "Diana Torres",   phone: "(555) 871-3301", email: "diana@email.com",  initials: "DT", skin: "Oily/Acne-Prone", dob: "1997-07-22", notes: "On Spironolactone. Avoid high-concentration retinols.", joined: "2025-02-14", address: "456 Maple Ave, Portland OR 97202", emergencyContact: "Carlos Torres (555) 871-3399", allergies: "High-concentration retinols", medications: "Spironolactone 100mg daily", referralSource: "Word of mouth" },
  { id: 3, name: "Olivia Chen",    phone: "(555) 993-6677", email: "olivia@email.com", initials: "OC", skin: "Dry/Sensitive",   dob: "1984-11-05", notes: "Rosacea flare-ups in winter. Reacts to fragrance.", joined: "2025-03-02", address: "789 Pine Rd, Portland OR 97203", emergencyContact: "James Chen (555) 993-6600", allergies: "Fragrance, benzoyl peroxide", medications: "None", referralSource: "Google" },
  { id: 4, name: "Priya Nair",     phone: "(555) 441-8823", email: "priya@email.com",  initials: "PN", skin: "Normal",         dob: "1990-09-30", notes: "", joined: "2025-03-20", address: "321 Elm St, Portland OR 97204", emergencyContact: "Raj Nair (555) 441-8800", allergies: "None known", medications: "None", referralSource: "Yelp" },
  { id: 5, name: "Emma Walsh",     phone: "(555) 762-5510", email: "emma@email.com",   initials: "EW", skin: "Sensitive",      dob: "1995-06-18", notes: "Allergic to salicylic acid.", joined: "2025-04-01", address: "654 Cedar Ln, Portland OR 97205", emergencyContact: "Tom Walsh (555) 762-5599", allergies: "Salicylic acid", medications: "None", referralSource: "Friend referral" },
];

const INIT_SERVICES = [
  { id: 1, name: "HydraFacial",        duration: 75,  price: 150, category: "Facial", active: true },
  { id: 2, name: "Chemical Peel",      duration: 45,  price: 120, category: "Facial", active: true },
  { id: 3, name: "Microneedling",      duration: 90,  price: 250, category: "Advanced", active: true },
  { id: 4, name: "LED Therapy",        duration: 30,  price: 75,  category: "Add-on", active: true },
  { id: 5, name: "Dermaplaning",       duration: 60,  price: 110, category: "Facial", active: true },
  { id: 6, name: "Microdermabrasion",  duration: 60,  price: 100, category: "Facial", active: true },
  { id: 7, name: "Lash Lift & Tint",   duration: 60,  price: 95,  category: "Eye", active: true },
  { id: 8, name: "Brow Lamination",    duration: 45,  price: 85,  category: "Eye", active: true },
  { id: 9, name: "Custom Facial",      duration: 90,  price: 125, category: "Facial", active: true },
  { id: 10, name: "Waxing",            duration: 30,  price: 45,  category: "Body", active: true },
];

const INIT_INVENTORY = [
  { id: 1, name: "Vitamin C Serum",       category: "Serums",    stock: 8,  reorder: 3,  cost: 22, price: 58,  sku: "SER-VC-01" },
  { id: 2, name: "Hyaluronic Acid",       category: "Serums",    stock: 2,  reorder: 3,  cost: 18, price: 48,  sku: "SER-HA-02" },
  { id: 3, name: "SPF 50 Moisturizer",    category: "SPF",       stock: 1,  reorder: 4,  cost: 15, price: 42,  sku: "SPF-50-01" },
  { id: 4, name: "Enzyme Cleanser",       category: "Cleansers", stock: 3,  reorder: 4,  cost: 12, price: 36,  sku: "CLN-EN-01" },
  { id: 5, name: "Retinol 0.5%",          category: "Serums",    stock: 6,  reorder: 3,  cost: 28, price: 72,  sku: "SER-RT-03" },
  { id: 6, name: "Niacinamide 10%",       category: "Serums",    stock: 9,  reorder: 3,  cost: 14, price: 38,  sku: "SER-NI-04" },
  { id: 7, name: "AHA/BHA Peel Pads",     category: "Treatment", stock: 12, reorder: 5,  cost: 20, price: 55,  sku: "TRT-AH-01" },
  { id: 8, name: "Calming Sheet Mask",    category: "Masks",     stock: 20, reorder: 8,  cost: 5,  price: 18,  sku: "MSK-CM-01" },
  { id: 9, name: "Peptide Eye Cream",     category: "Treatment", stock: 4,  reorder: 3,  cost: 32, price: 88,  sku: "TRT-PE-02" },
  { id: 10, name: "Rose Hip Facial Oil",  category: "Oils",      stock: 7,  reorder: 3,  cost: 16, price: 44,  sku: "OIL-RH-01" },
];

const SKIN_CONDITIONS = ["Acne","Rosacea","Hyperpigmentation","Dryness","Oiliness","Sensitivity","Fine Lines","Uneven Texture","Sun Damage","Enlarged Pores"];
const PRODUCTS_USED   = ["Vitamin C Serum","Hyaluronic Acid","Retinol","AHA/BHA Peel","Niacinamide","Peptide Complex","SPF 50","Calming Mask","Enzyme Cleanser","Oxygen Infusion"];

const INIT_CHARTS = [
  { id: 1, clientId: 1, date: "2025-04-18", treatment: "HydraFacial",   skinConditions: ["Hyperpigmentation","Fine Lines"],  productsUsed: ["Vitamin C Serum","Hyaluronic Acid","SPF 50"], notes: "Congestion around T-zone. Extractions on nose/chin. Skin responded well — visibly radiant post-treatment.", followUp: "Book next HydraFacial in 4 weeks. Consider adding LED.", duration: 75, intensity: "Medium", images: [], consentSigned: true, consentDate: "2025-04-18" },
  { id: 2, clientId: 1, date: "2025-03-12", treatment: "Chemical Peel", skinConditions: ["Hyperpigmentation","Sun Damage"],  productsUsed: ["AHA/BHA Peel","Calming Mask","SPF 50"],       notes: "Lactic acid 30% for 3 min. Mild tingling — well tolerated. Slight erythema resolved with mask.", followUp: "3 more peel sessions recommended bi-weekly.", duration: 45, intensity: "Medium-High", images: [], consentSigned: true, consentDate: "2025-03-12" },
  { id: 3, clientId: 2, date: "2025-04-25", treatment: "Custom Facial", skinConditions: ["Acne","Oiliness"],                 productsUsed: ["Enzyme Cleanser","Niacinamide","Calming Mask"], notes: "Active breakouts on forehead/cheeks. Gentle extractions. Blue LED 10 min post. Client reports purging from current routine.", followUp: "Switch to non-comedogenic SPF. Recheck in 3 weeks.", duration: 60, intensity: "Low", images: [], consentSigned: false, consentDate: null },
];

const INIT_APPTS = [
  { id: 1,  clientId: 1, service: "HydraFacial",      date: mkDate(0), startTime: "09:00", duration: 75, price: 150, status: "confirmed", notes: "" },
  { id: 2,  clientId: 2, service: "Chemical Peel",     date: mkDate(0), startTime: "10:30", duration: 45, price: 120, status: "confirmed", notes: "" },
  { id: 3,  clientId: 3, service: "Custom Facial",     date: mkDate(0), startTime: "12:00", duration: 90, price: 125, status: "pending",   notes: "First-time client" },
  { id: 4,  clientId: 4, service: "LED Therapy",       date: mkDate(0), startTime: "14:00", duration: 30, price: 75,  status: "confirmed", notes: "" },
  { id: 5,  clientId: 5, service: "Dermaplaning",      date: mkDate(0), startTime: "15:30", duration: 60, price: 110, status: "confirmed", notes: "" },
  { id: 6,  clientId: 1, service: "LED Therapy",       date: mkDate(1), startTime: "10:00", duration: 30, price: 75,  status: "confirmed", notes: "" },
  { id: 7,  clientId: 3, service: "Microneedling",     date: mkDate(2), startTime: "11:00", duration: 90, price: 250, status: "pending",   notes: "" },
  { id: 8,  clientId: 2, service: "Lash Lift & Tint",  date: mkDate(3), startTime: "13:00", duration: 60, price: 95,  status: "confirmed", notes: "" },
  { id: 9,  clientId: 4, service: "Brow Lamination",   date: mkDate(4), startTime: "09:30", duration: 45, price: 85,  status: "confirmed", notes: "" },
  { id: 10, clientId: 5, service: "HydraFacial",       date: mkDate(5), startTime: "14:00", duration: 75, price: 150, status: "pending",   notes: "" },
];

const INIT_RECEIPTS = [
  { id: 1, clientId: 1, date: "2025-04-18", services: [{ name: "HydraFacial", price: 150, qty: 1 }], products: [], subtotal: 150, tipAmt: 22.50, total: 172.50, method: "card", apptId: null },
  { id: 2, clientId: 2, date: "2025-04-25", services: [{ name: "Chemical Peel", price: 120, qty: 1 }], products: [{ name: "Niacinamide 10%", price: 38, qty: 1 }], subtotal: 158, tipAmt: 0, total: 158, method: "venmo", apptId: null },
];

const INIT_SETTINGS = {
  quoteType: "affirmations", // "affirmations" | "bible" | "motivational"
  businessName: "bloom",
  ownerInitials: "MW",
  googleCalendarLinked: false,
  appleCalendarLinked: false,
};

const WEEK_REVENUE = [
  { day: "Mon", revenue: 420 }, { day: "Tue", revenue: 680 }, { day: "Wed", revenue: 310 },
  { day: "Thu", revenue: 870 }, { day: "Fri", revenue: 1240 }, { day: "Sat", revenue: 1580 }, { day: "Sun", revenue: 290 },
];

// ═══════════════════════════════════════════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════════════════════════════════════════
const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const t2m = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const m2t = (m) => { const h = Math.floor(m / 60), mn = m % 60, ap = h < 12 ? "AM" : "PM"; return `${h > 12 ? h - 12 : h}:${String(mn).padStart(2, "0")} ${ap}`; };
const fmtDate = (d) => d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
const fmtFull = (d) => d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });

const STATUS_META = {
  confirmed: { bg: T.accentLight, text: T.accent,   dot: T.accentMid },
  pending:   { bg: "#fff8e6",     text: "#b07d10",   dot: "#e8c040"   },
  completed: { bg: "#f0f0f0",     text: "#666",      dot: "#bbb"      },
  cancelled: { bg: T.warnLight,   text: T.warn,      dot: T.warn      },
};

// Export data as CSV
function exportCSV(data, filename) {
  if (!data.length) return;
  const headers = Object.keys(data[0]);
  const rows = data.map(row => headers.map(h => {
    const val = row[h];
    const s = Array.isArray(val) ? val.join("; ") : String(val ?? "");
    return `"${s.replace(/"/g, '""')}"`;
  }).join(","));
  const csv = [headers.join(","), ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a"); a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}

// ═══════════════════════════════════════════════════════════════════════════════
// SHARED UI ATOMS
// ═══════════════════════════════════════════════════════════════════════════════
const Avatar = ({ initials, size = 36, color = T.accent }) => (
  <div style={{ width: size, height: size, borderRadius: "50%", background: T.accentLight, border: `1.5px solid ${T.accentMid}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.33, fontWeight: 700, color, flexShrink: 0 }}>{initials}</div>
);

const Badge = ({ status }) => {
  const c = STATUS_META[status] || STATUS_META.confirmed;
  return <span style={{ display: "inline-flex", alignItems: "center", gap: 5, background: c.bg, color: c.text, fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 20, letterSpacing: "0.04em", textTransform: "capitalize" }}><span style={{ width: 5, height: 5, borderRadius: "50%", background: c.dot }} />{status}</span>;
};

const Card = ({ children, style = {}, ...p }) => (
  <div style={{ background: T.white, borderRadius: 14, boxShadow: "0 1px 4px rgba(0,0,0,0.06)", border: `1px solid ${T.border}`, ...style }} {...p}>{children}</div>
);

const Btn = ({ children, variant = "primary", style = {}, ...p }) => {
  const base = { padding: "9px 20px", borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", border: "none", transition: "opacity 0.15s" };
  const variants = {
    primary:   { background: T.accent,   color: "white" },
    secondary: { background: T.faint,    color: T.text,  border: `1px solid ${T.border}` },
    danger:    { background: T.warnLight, color: T.warn },
    ghost:     { background: "transparent", color: T.muted, border: `1px solid ${T.border}` },
  };
  return <button style={{ ...base, ...variants[variant], ...style }} {...p}>{children}</button>;
};

const Label = ({ children }) => (
  <div style={{ fontSize: 11, color: T.muted, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 7, fontWeight: 500 }}>{children}</div>
);

const Input = ({ style = {}, ...p }) => (
  <input style={{ width: "100%", padding: "9px 13px", border: `1.5px solid ${T.border}`, borderRadius: 9, fontSize: 13, color: T.text, outline: "none", background: T.white, fontFamily: "inherit", boxSizing: "border-box", ...style }} {...p} />
);

const Textarea = ({ style = {}, ...p }) => (
  <textarea style={{ width: "100%", padding: "9px 13px", border: `1.5px solid ${T.border}`, borderRadius: 9, fontSize: 13, color: T.text, outline: "none", background: T.white, fontFamily: "inherit", resize: "vertical", boxSizing: "border-box", lineHeight: 1.6, ...style }} {...p} />
);

const Select = ({ style = {}, children, ...p }) => (
  <select style={{ width: "100%", padding: "9px 13px", border: `1.5px solid ${T.border}`, borderRadius: 9, fontSize: 13, color: T.text, outline: "none", background: T.white, fontFamily: "inherit", appearance: "none", ...style }} {...p}>{children}</select>
);

const Modal = ({ children, onClose, width = 520, title, subtitle }) => (
  <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.3)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200, backdropFilter: "blur(2px)" }} onClick={onClose}>
    <div style={{ background: T.white, borderRadius: 20, width, maxHeight: "90vh", overflow: "hidden", boxShadow: "0 24px 80px rgba(0,0,0,0.18)", display: "flex", flexDirection: "column" }} onClick={e => e.stopPropagation()}>
      <div style={{ padding: "24px 28px 0", display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexShrink: 0 }}>
        <div>
          {title && <div style={{ fontSize: 18, fontWeight: 700, color: T.text }}>{title}</div>}
          {subtitle && <div style={{ fontSize: 12, color: T.muted, marginTop: 3 }}>{subtitle}</div>}
        </div>
        <button onClick={onClose} style={{ background: T.faint, border: "none", borderRadius: "50%", width: 30, height: 30, cursor: "pointer", fontSize: 18, color: T.muted, lineHeight: "30px", flexShrink: 0, marginLeft: 16 }}>×</button>
      </div>
      {children}
    </div>
  </div>
);

// ═══════════════════════════════════════════════════════════════════════════════
// NAV
// ═══════════════════════════════════════════════════════════════════════════════
const NAV_ITEMS = [
  { id: "dashboard",  label: "Dashboard",  icon: "⊞" },
  { id: "calendar",   label: "Calendar",   icon: "◫" },
  { id: "clients",    label: "Clients",    icon: "◎" },
  { id: "charts",     label: "Charting",   icon: "✦" },
  { id: "inventory",  label: "Inventory",  icon: "⊟" },
  { id: "checkout",   label: "Checkout",   icon: "◈" },
  { id: "settings",   label: "Settings",   icon: "⚙" },
];

function TopNav({ page, setPage }) {
  return (
    <header style={{ height: 58, background: T.white, borderBottom: `1px solid ${T.border}`, display: "flex", alignItems: "center", padding: "0 28px", justifyContent: "space-between", flexShrink: 0, zIndex: 10 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontFamily: "'DM Serif Display',serif", fontSize: 22, color: T.accent, fontStyle: "italic", marginRight: 20 }}>bloom</span>
        {NAV_ITEMS.map(n => (
          <button key={n.id} onClick={() => setPage(n.id)} style={{ padding: "6px 14px", border: "none", borderRadius: 8, fontSize: 13, fontWeight: page === n.id ? 600 : 400, background: page === n.id ? T.accentLight : "transparent", color: page === n.id ? T.accent : T.muted, cursor: "pointer", fontFamily: "inherit", transition: "all 0.15s" }}>{n.label}</button>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 32, height: 32, borderRadius: "50%", background: T.accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "white", fontWeight: 700 }}>MW</div>
      </div>
    </header>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// DASHBOARD
// ═══════════════════════════════════════════════════════════════════════════════
function Dashboard({ clients, appointments, inventory, setPage, receipts, settings }) {
  const todayAppts = appointments.filter(a => sameDay(a.date, TODAY) && a.status !== "cancelled");
  // Fix: Revenue should only count completed appointments
  const todayRev = receipts
    .filter(r => {
      const d = new Date(r.date);
      return sameDay(d, TODAY);
    })
    .reduce((s, r) => s + r.total, 0);

  const lowStock = inventory.filter(i => i.stock <= i.reorder);
  const quote = getDailyQuote(settings.quoteType);

  return (
    <div style={{ padding: "32px 32px", overflowY: "auto", flex: 1 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, margin: 0, color: T.text, fontFamily: "'DM Serif Display',serif", fontStyle: "italic" }}>Good morning ✦</h1>
        <p style={{ fontSize: 13, color: T.muted, margin: "5px 0 2px" }}>{fmtFull(TODAY)} · {todayAppts.length} appointments today</p>
        <p style={{ fontSize: 12, color: T.muted, margin: 0, fontStyle: "italic", opacity: 0.8 }}>{quote}</p>
      </div>

      {/* Stat cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 }}>
        {[
          { label: "Today's Revenue", value: `$${todayRev.toLocaleString()}`, sub: "From completed checkouts" },
          { label: "Appointments", value: todayAppts.length, sub: `${appointments.filter(a => a.status === "pending").length} pending` },
          { label: "Active Clients", value: clients.length, sub: "Total clients" },
          { label: "Low Stock Alerts", value: lowStock.length, sub: "Need reorder", accent: lowStock.length > 0 },
        ].map(s => (
          <Card key={s.label} style={{ padding: "22px 22px" }}>
            <Label>{s.label}</Label>
            <div style={{ fontSize: 34, fontWeight: 700, color: s.accent ? T.warn : T.accent, lineHeight: 1, marginBottom: 6 }}>{s.value}</div>
            <div style={{ fontSize: 12, color: T.muted }}>{s.sub}</div>
          </Card>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 20, marginBottom: 20 }}>
        <Card style={{ padding: "24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 18 }}>
            <Label>Weekly Revenue</Label>
            <div style={{ fontSize: 22, fontWeight: 700, color: T.text }}>${WEEK_REVENUE.reduce((s, d) => s + d.revenue, 0).toLocaleString()}</div>
          </div>
          <ResponsiveContainer width="100%" height={150}>
            <AreaChart data={WEEK_REVENUE}>
              <defs><linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={T.accent} stopOpacity={0.2} /><stop offset="95%" stopColor={T.accent} stopOpacity={0} /></linearGradient></defs>
              <XAxis dataKey="day" tick={{ fill: T.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: T.white, border: `1px solid ${T.border}`, borderRadius: 8, fontSize: 12 }} />
              <Area type="monotone" dataKey="revenue" stroke={T.accent} strokeWidth={2} fill="url(#gr)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card style={{ padding: "24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
            <Label>Today's Schedule</Label>
            <button onClick={() => setPage("calendar")} style={{ fontSize: 12, color: T.accent, background: "none", border: "none", cursor: "pointer", fontFamily: "inherit" }}>View all →</button>
          </div>
          {todayAppts.slice(0, 5).map((a, i) => {
            const cl = clients.find(c => c.id === a.clientId);
            return (
              <div key={a.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: i < todayAppts.length - 1 ? `1px solid ${T.faint}` : "none" }}>
                <Avatar initials={cl?.initials} size={30} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{cl?.name}</div>
                  <div style={{ fontSize: 11, color: T.muted }}>{a.service}</div>
                </div>
                <div style={{ fontSize: 12, color: T.muted }}>{m2t(t2m(a.startTime))}</div>
              </div>
            );
          })}
        </Card>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <Card style={{ padding: "24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
            <Label>Recent Clients</Label>
            <button onClick={() => setPage("clients")} style={{ fontSize: 12, color: T.accent, background: "none", border: "none", cursor: "pointer", fontFamily: "inherit" }}>View all →</button>
          </div>
          {clients.slice(0, 4).map(c => (
            <div key={c.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: `1px solid ${T.faint}` }}>
              <Avatar initials={c.initials} size={32} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{c.name}</div>
                <div style={{ fontSize: 11, color: T.muted }}>{c.skin}</div>
              </div>
              <div style={{ fontSize: 11, color: T.muted }}>{appointments.filter(a => a.clientId === c.id).length} visits</div>
            </div>
          ))}
        </Card>

        <Card style={{ padding: "24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
            <Label>Low Stock</Label>
            <button onClick={() => setPage("inventory")} style={{ fontSize: 12, color: T.warn, background: "none", border: "none", cursor: "pointer", fontFamily: "inherit" }}>Manage →</button>
          </div>
          {lowStock.length === 0
            ? <div style={{ fontSize: 13, color: T.muted, padding: "16px 0" }}>All stock levels are good ✓</div>
            : lowStock.map(item => (
              <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: `1px solid ${T.faint}` }}>
                <span style={{ fontSize: 13 }}>{item.name}</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: T.warn, background: T.warnLight, padding: "2px 10px", borderRadius: 20 }}>{item.stock} left</span>
              </div>
            ))
          }
        </Card>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// CALENDAR — with drag-to-move
// ═══════════════════════════════════════════════════════════════════════════════
function MiniCal({ selected, onSelect, appointments }) {
  const [vm, setVm] = useState(new Date(TODAY.getFullYear(), TODAY.getMonth(), 1));
  const yr = vm.getFullYear(), mo = vm.getMonth();
  const cells = Array.from({ length: new Date(yr, mo, 1).getDay() }, () => null)
    .concat(Array.from({ length: new Date(yr, mo + 1, 0).getDate() }, (_, i) => new Date(yr, mo, i + 1)));
  return (
    <div style={{ padding: "20px 18px 14px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <button onClick={() => setVm(new Date(yr, mo - 1, 1))} style={{ background: "none", border: "none", cursor: "pointer", color: T.muted, fontSize: 18 }}>‹</button>
        <span style={{ fontSize: 13, fontWeight: 600 }}>{vm.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</span>
        <button onClick={() => setVm(new Date(yr, mo + 1, 1))} style={{ background: "none", border: "none", cursor: "pointer", color: T.muted, fontSize: 18 }}>›</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 1, marginBottom: 2 }}>
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => <div key={i} style={{ textAlign: "center", fontSize: 10, color: T.muted, padding: "3px 0", fontWeight: 600 }}>{d}</div>)}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 1 }}>
        {cells.map((d, i) => {
          if (!d) return <div key={i} />;
          const isT = sameDay(d, TODAY), isSel = sameDay(d, selected), hasA = appointments.some(a => sameDay(a.date, d));
          return (
            <div key={i} onClick={() => onSelect(d)} style={{ textAlign: "center", padding: "5px 2px", borderRadius: 6, cursor: "pointer", background: isSel ? T.accent : isT ? T.accentLight : "transparent", color: isSel ? "white" : isT ? T.accent : T.text, fontSize: 12, fontWeight: isSel || isT ? 700 : 400, position: "relative" }}>
              {d.getDate()}
              {hasA && !isSel && <div style={{ width: 4, height: 4, borderRadius: "50%", background: T.accentMid, margin: "1px auto 0" }} />}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function BookingModal({ date, clients, onClose, onSave, services }) {
  const [step, setStep] = useState(1);
  const [clientId, setClientId] = useState(null);
  const [svc, setSvc] = useState(null);
  const [time, setTime] = useState("09:00");
  const [notes, setNotes] = useState("");
  const [q, setQ] = useState("");
  const [addingNew, setAddingNew] = useState(false);
  const [newClient, setNewClient] = useState({ name: "", phone: "", email: "", skin: "Normal", dob: "", notes: "" });
  const [localClients, setLocalClients] = useState(clients);

  const HOURS = Array.from({ length: 20 }, (_, i) => { const h = Math.floor(i / 2) + 9, m = i % 2 === 0 ? "00" : "30"; return { label: `${h > 12 ? h - 12 : h}:${m} ${h < 12 ? "AM" : "PM"}`, val: `${String(h).padStart(2, "0")}:${m}` }; });
  const fc = localClients.filter(c => c.name.toLowerCase().includes(q.toLowerCase()));
  const service = services.find(s => s.name === svc);
  const client = localClients.find(c => c.id === clientId);

  const saveNewClient = () => {
    const nc = { ...newClient, id: Date.now(), initials: newClient.name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2), joined: new Date().toISOString().split("T")[0], address: "", emergencyContact: "", allergies: "", medications: "", referralSource: "" };
    setLocalClients(p => [...p, nc]);
    setClientId(nc.id);
    setAddingNew(false);
    setStep(2);
    onSave._addClient && onSave._addClient(nc);
  };

  return (
    <Modal onClose={onClose} title="New Appointment" subtitle={fmtFull(date)}>
      <div style={{ display: "flex", gap: 0, padding: "18px 28px 0" }}>
        {["Client", "Service", "Time"].map((s, i) => (
          <div key={s} style={{ display: "flex", alignItems: "center", flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 22, height: 22, borderRadius: "50%", fontSize: 10, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", background: step > i + 1 ? T.accent : step === i + 1 ? T.accent : T.faint, color: step >= i + 1 ? "white" : T.muted }}>
                {step > i + 1 ? "✓" : i + 1}
              </div>
              <span style={{ fontSize: 12, fontWeight: 500, color: step === i + 1 ? T.accent : T.muted }}>{s}</span>
            </div>
            {i < 2 && <div style={{ flex: 1, height: 1, background: step > i + 1 ? T.accentMid : T.border, margin: "0 8px" }} />}
          </div>
        ))}
      </div>

      <div style={{ padding: "20px 28px", flex: 1, overflowY: "auto" }}>
        {step === 1 && (
          <div>
            {!addingNew ? (
              <>
                <Input autoFocus placeholder="Search clients…" value={q} onChange={e => setQ(e.target.value)} style={{ marginBottom: 12 }} />
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {fc.map(c => (
                    <div key={c.id} onClick={() => { setClientId(c.id); setStep(2); }} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 14px", borderRadius: 10, border: `1.5px solid ${clientId === c.id ? T.accent : T.border}`, background: clientId === c.id ? T.accentLight : T.white, cursor: "pointer", transition: "all 0.15s" }}>
                      <Avatar initials={c.initials} size={34} />
                      <div><div style={{ fontSize: 13, fontWeight: 500 }}>{c.name}</div><div style={{ fontSize: 11, color: T.muted }}>{c.skin}</div></div>
                    </div>
                  ))}
                  <button onClick={() => setAddingNew(true)} style={{ padding: "11px 14px", borderRadius: 10, border: `1.5px dashed ${T.border}`, background: "transparent", cursor: "pointer", fontSize: 13, color: T.accent, fontFamily: "inherit", textAlign: "left" }}>+ Add new client</button>
                </div>
              </>
            ) : (
              <div style={{ display: "grid", gap: 12 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: T.accent, marginBottom: 4 }}>New Client Info</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <div><Label>Full Name *</Label><Input value={newClient.name} onChange={e => setNewClient({ ...newClient, name: e.target.value })} placeholder="Jane Smith" /></div>
                  <div><Label>Phone</Label><Input value={newClient.phone} onChange={e => setNewClient({ ...newClient, phone: e.target.value })} placeholder="(555) 000-0000" /></div>
                  <div><Label>Email</Label><Input value={newClient.email} onChange={e => setNewClient({ ...newClient, email: e.target.value })} placeholder="jane@email.com" /></div>
                  <div><Label>Skin Type</Label>
                    <Select value={newClient.skin} onChange={e => setNewClient({ ...newClient, skin: e.target.value })}>
                      {["Normal", "Dry", "Oily", "Combination", "Sensitive", "Dry/Sensitive", "Oily/Acne-Prone"].map(s => <option key={s}>{s}</option>)}
                    </Select>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <Btn onClick={saveNewClient} disabled={!newClient.name}>Save & Continue</Btn>
                  <Btn variant="ghost" onClick={() => setAddingNew(false)}>Cancel</Btn>
                </div>
              </div>
            )}
          </div>
        )}
        {step === 2 && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {services.filter(s => s.active).map(s => (
              <div key={s.name} onClick={() => { setSvc(s.name); setStep(3); }} style={{ padding: "13px", borderRadius: 10, cursor: "pointer", border: `1.5px solid ${svc === s.name ? T.accent : T.border}`, background: svc === s.name ? T.accentLight : T.white, transition: "all 0.15s" }}>
                <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 5 }}>{s.name}</div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 11, color: T.muted }}>{s.duration} min</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: T.accent }}>${s.price}</span>
                </div>
              </div>
            ))}
          </div>
        )}
        {step === 3 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ background: T.accentLight, borderRadius: 12, padding: "14px 16px", display: "flex", gap: 12, alignItems: "center" }}>
              <Avatar initials={client?.initials} />
              <div><div style={{ fontSize: 14, fontWeight: 600, color: T.accent }}>{client?.name}</div><div style={{ fontSize: 12, color: T.accentMid }}>{svc} · {service?.duration} min · ${service?.price}</div></div>
            </div>
            <div>
              <Label>Start Time</Label>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 6 }}>
                {HOURS.map(h => (
                  <button key={h.val} onClick={() => setTime(h.val)} style={{ padding: "8px 4px", borderRadius: 8, fontSize: 11, fontWeight: 500, border: `1.5px solid ${time === h.val ? T.accent : T.border}`, background: time === h.val ? T.accent : T.white, color: time === h.val ? "white" : T.text, cursor: "pointer", fontFamily: "inherit", transition: "all 0.1s" }}>{h.label}</button>
                ))}
              </div>
            </div>
            <div><Label>Notes</Label><Textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Any prep notes…" style={{ height: 60 }} /></div>
          </div>
        )}
      </div>

      <div style={{ padding: "14px 28px 22px", borderTop: `1px solid ${T.border}`, display: "flex", justifyContent: "space-between" }}>
        <Btn variant="ghost" onClick={() => step > 1 ? setStep(step - 1) : onClose()}>{step === 1 ? "Cancel" : "← Back"}</Btn>
        {step === 3 && <Btn onClick={() => { onSave({ clientId, service: svc, time, notes, date, duration: service?.duration || 60, price: service?.price || 0, status: "confirmed" }); onClose(); }}>Confirm Booking</Btn>}
      </div>
    </Modal>
  );
}

function ApptPanel({ appt, clients, onClose, onStatusChange, onCheckout }) {
  const cl = clients.find(c => c.id === appt.clientId);
  const end = t2m(appt.startTime) + appt.duration;
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.2)", display: "flex", justifyContent: "flex-end", zIndex: 150 }} onClick={onClose}>
      <div style={{ background: T.white, width: 340, height: "100vh", boxShadow: "-12px 0 48px rgba(0,0,0,0.1)", display: "flex", flexDirection: "column", overflow: "hidden" }} onClick={e => e.stopPropagation()}>
        <div style={{ padding: "24px 24px 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 16, fontWeight: 700 }}>Appointment</span>
          <button onClick={onClose} style={{ background: T.faint, border: "none", borderRadius: "50%", width: 28, height: 28, cursor: "pointer", color: T.muted, fontSize: 16 }}>×</button>
        </div>
        <div style={{ padding: "20px 24px", flex: 1, overflowY: "auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 22 }}>
            <Avatar initials={cl?.initials} size={46} />
            <div><div style={{ fontSize: 16, fontWeight: 700 }}>{cl?.name}</div><div style={{ fontSize: 12, color: T.muted, marginTop: 2 }}>{cl?.skin} · {cl?.phone}</div></div>
          </div>
          {[["Service", appt.service], ["Date", fmtFull(appt.date)], ["Time", `${m2t(t2m(appt.startTime))} – ${m2t(end)}`], ["Duration", `${appt.duration} min`], ["Price", `$${appt.price}`]].map(([l, v]) => (
            <div key={l} style={{ padding: "11px 0", borderBottom: `1px solid ${T.border}`, display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontSize: 12, color: T.muted }}>{l}</span>
              <span style={{ fontSize: 13, fontWeight: 500 }}>{v}</span>
            </div>
          ))}
          {appt.notes && <div style={{ marginTop: 14, background: T.faint, borderRadius: 10, padding: "11px 13px" }}><Label>Notes</Label><div style={{ fontSize: 13, color: T.text }}>{appt.notes}</div></div>}
          <div style={{ marginTop: 18 }}>
            <Label>Status</Label>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 6 }}>
              {["confirmed", "pending", "completed", "cancelled"].map(s => (
                <button key={s} onClick={() => onStatusChange(appt.id, s)} style={{ padding: "6px 13px", borderRadius: 20, fontSize: 12, fontWeight: 500, border: `1.5px solid ${appt.status === s ? T.accent : T.border}`, background: appt.status === s ? T.accentLight : "transparent", color: appt.status === s ? T.accent : T.muted, cursor: "pointer", fontFamily: "inherit", textTransform: "capitalize" }}>{s}</button>
              ))}
            </div>
          </div>
        </div>
        <div style={{ padding: "14px 24px 22px", borderTop: `1px solid ${T.border}`, display: "flex", gap: 8 }}>
          <Btn style={{ flex: 1 }} onClick={() => onCheckout(appt)}>Checkout</Btn>
          <Btn variant="danger" onClick={() => onStatusChange(appt.id, "cancelled")}>Cancel</Btn>
        </div>
      </div>
    </div>
  );
}

function Calendar({ clients, appointments, setAppointments, openCheckout, services, setClients }) {
  const [selDate, setSelDate] = useState(TODAY);
  const [wkStart, setWkStart] = useState(() => { const d = new Date(TODAY); d.setDate(d.getDate() - d.getDay()); return d; });
  const [view, setView] = useState("week");
  const [showBook, setShowBook] = useState(false);
  const [selAppt, setSelAppt] = useState(null);
  const dragRef = useRef(null);
  const [dragOver, setDragOver] = useState(null); // {dayIndex, minute}

  const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(wkStart); d.setDate(wkStart.getDate() + i); return d; });
  const wkEnd = new Date(wkStart); wkEnd.setDate(wkStart.getDate() + 6);
  const SH = 9, EH = 19, pxm = 1.5, gh = (EH - SH) * 60 * pxm;

  const todayA = appointments.filter(a => sameDay(a.date, TODAY));
  const todayR = todayA.filter(a => a.status !== "cancelled").reduce((s, a) => s + a.price, 0);

  const handleSave = (data) => {
    const newAppt = { id: Date.now(), clientId: data.clientId, service: data.service, date: data.date, startTime: data.time, duration: data.duration, price: data.price, status: data.status, notes: data.notes };
    setAppointments(p => [...p, newAppt]);
    // Also add client if new
    if (data._newClient) setClients(p => [...p, data._newClient]);
  };

  const handleStatus = (id, status) => {
    setAppointments(p => p.map(a => a.id === id ? { ...a, status } : a));
    setSelAppt(p => p ? { ...p, status } : null);
  };

  // Drag handlers
  const handleDragStart = (e, appt) => {
    dragRef.current = appt;
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", appt.id);
  };

  const handleDragOver = (e, dayIndex, gridEl) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    const rect = gridEl.getBoundingClientRect();
    const y = e.clientY - rect.top;
    const minute = Math.round(y / pxm / 15) * 15 + SH * 60;
    setDragOver({ dayIndex, minute });
  };

  const handleDrop = (e, dayIndex) => {
    e.preventDefault();
    if (!dragRef.current) return;
    const appt = dragRef.current;
    const newDate = days[dayIndex];
    const h = Math.floor(dragOver.minute / 60);
    const m = dragOver.minute % 60;
    const newTime = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
    setAppointments(p => p.map(a => a.id === appt.id ? { ...a, date: newDate, startTime: newTime } : a));
    dragRef.current = null;
    setDragOver(null);
  };

  const saveMock = (data) => { handleSave(data); };
  saveMock._addClient = (c) => setClients(p => [...p, c]);

  return (
    <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
      <aside style={{ width: 230, background: T.white, borderRight: `1px solid ${T.border}`, display: "flex", flexDirection: "column", flexShrink: 0, overflowY: "auto" }}>
        <MiniCal selected={selDate} onSelect={d => { setSelDate(d); setView("day"); }} appointments={appointments} />
        <div style={{ borderTop: `1px solid ${T.border}`, padding: "14px 18px" }}>
          <div style={{ fontSize: 10, color: T.muted, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 10 }}>Today</div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}><span style={{ fontSize: 13, color: T.muted }}>Appointments</span><span style={{ fontSize: 13, fontWeight: 700 }}>{todayA.length}</span></div>
          <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ fontSize: 13, color: T.muted }}>Revenue</span><span style={{ fontSize: 13, fontWeight: 700, color: T.accent }}>${todayR}</span></div>
        </div>
        <div style={{ borderTop: `1px solid ${T.border}`, padding: "14px 18px", flex: 1 }}>
          <div style={{ fontSize: 10, color: T.muted, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 10 }}>Upcoming</div>
          {appointments.filter(a => a.date >= TODAY && a.status !== "cancelled").sort((a, b) => a.date - b.date || t2m(a.startTime) - t2m(b.startTime)).slice(0, 6).map(appt => {
            const cl = clients.find(c => c.id === appt.clientId);
            return (
              <div key={appt.id} onClick={() => setSelAppt(appt)} style={{ display: "flex", gap: 8, marginBottom: 10, cursor: "pointer", padding: "5px 0" }}>
                <Avatar initials={cl?.initials} size={26} />
                <div style={{ flex: 1, overflow: "hidden" }}>
                  <div style={{ fontSize: 12, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{cl?.name}</div>
                  <div style={{ fontSize: 10, color: T.muted }}>{fmtDate(appt.date)}</div>
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ padding: "14px 18px", borderTop: `1px solid ${T.border}` }}>
          <Btn style={{ width: "100%", textAlign: "center" }} onClick={() => setShowBook(true)}>+ New Booking</Btn>
        </div>
      </aside>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <div style={{ height: 50, borderBottom: `1px solid ${T.border}`, background: T.white, display: "flex", alignItems: "center", padding: "0 22px", gap: 14, flexShrink: 0 }}>
          <div style={{ display: "flex", gap: 3 }}>
            {["‹", "›"].map((a, i) => <button key={i} onClick={() => { const d = new Date(wkStart); d.setDate(d.getDate() + (i === 0 ? -7 : 7)); setWkStart(d); }} style={{ background: T.faint, border: "none", borderRadius: 7, width: 28, height: 28, cursor: "pointer", fontSize: 16, color: T.muted }}>{a}</button>)}
          </div>
          <span style={{ fontSize: 14, fontWeight: 600, minWidth: 200 }}>
            {view === "week" ? `${wkStart.toLocaleDateString("en-US", { month: "short", day: "numeric" })} – ${wkEnd.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}` : fmtFull(selDate)}
          </span>
          <button onClick={() => { setSelDate(TODAY); const d = new Date(TODAY); d.setDate(d.getDate() - d.getDay()); setWkStart(d); }} style={{ padding: "4px 12px", background: T.faint, border: `1px solid ${T.border}`, borderRadius: 7, fontSize: 12, fontWeight: 500, color: T.muted, cursor: "pointer", fontFamily: "inherit" }}>Today</button>
          <div style={{ flex: 1 }} />
          <div style={{ display: "flex", gap: 2, background: T.faint, borderRadius: 8, padding: 3 }}>
            {["week", "day"].map(m => <button key={m} onClick={() => setView(m)} style={{ padding: "4px 14px", border: "none", borderRadius: 6, fontSize: 12, fontWeight: 500, background: view === m ? T.white : "transparent", color: view === m ? T.text : T.muted, cursor: "pointer", fontFamily: "inherit", boxShadow: view === m ? "0 1px 3px rgba(0,0,0,0.08)" : "none" }}>{m.charAt(0).toUpperCase() + m.slice(1)}</button>)}
          </div>
        </div>

        {view === "week" ? (
          <div style={{ flex: 1, overflowY: "auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: "48px repeat(7,1fr)", borderBottom: `1px solid ${T.border}`, background: T.white, position: "sticky", top: 0, zIndex: 5 }}>
              <div />
              {days.map((d, i) => {
                const isT = sameDay(d, TODAY);
                return (
                  <div key={i} style={{ padding: "10px 6px", textAlign: "center" }}>
                    <div style={{ fontSize: 10, color: T.muted, letterSpacing: "0.08em", textTransform: "uppercase" }}>{d.toLocaleDateString("en-US", { weekday: "short" })}</div>
                    <div style={{ marginTop: 3, width: 28, height: 28, borderRadius: "50%", background: isT ? T.accent : "transparent", color: isT ? "white" : T.text, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: isT ? 700 : 400, margin: "3px auto 0" }}>{d.getDate()}</div>
                  </div>
                );
              })}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "48px repeat(7,1fr)", position: "relative", height: gh }}>
              {Array.from({ length: EH - SH + 1 }, (_, i) => SH + i).map(h => (
                <div key={h} style={{ gridColumn: "1 / -1", position: "absolute", top: (h - SH) * 60 * pxm, left: 0, right: 0, display: "flex", alignItems: "flex-start", pointerEvents: "none" }}>
                  <div style={{ width: 48, paddingRight: 8, textAlign: "right", fontSize: 10, color: T.muted }}>{h > 12 ? h - 12 : h}{h < 12 ? "a" : h === 12 ? "p" : "p"}</div>
                  <div style={{ flex: 1, borderTop: `1px solid ${T.border}` }} />
                </div>
              ))}
              <div />
              {days.map((d, di) => (
                <div
                  key={di}
                  ref={el => { if (el) el._di = di; }}
                  style={{ position: "relative", borderLeft: `1px solid ${T.border}`, cursor: "pointer", background: dragOver?.dayIndex === di ? T.accentLight + "55" : "transparent" }}
                  onClick={() => { setSelDate(d); setShowBook(true); }}
                  onDragOver={e => { e.preventDefault(); const rect = e.currentTarget.getBoundingClientRect(); const y = e.clientY - rect.top; const minute = Math.round(y / pxm / 15) * 15 + SH * 60; setDragOver({ dayIndex: di, minute }); }}
                  onDrop={e => handleDrop(e, di)}
                  onDragLeave={() => setDragOver(null)}
                >
                  {/* Drop indicator */}
                  {dragOver?.dayIndex === di && (
                    <div style={{ position: "absolute", left: 3, right: 3, top: (dragOver.minute - SH * 60) * pxm, height: 2, background: T.accent, borderRadius: 2, zIndex: 2, pointerEvents: "none" }} />
                  )}
                  {appointments.filter(a => sameDay(a.date, d)).map(appt => {
                    const top = (t2m(appt.startTime) - SH * 60) * pxm;
                    const ht = Math.max(appt.duration * pxm - 3, 22);
                    const c = STATUS_META[appt.status];
                    return (
                      <div
                        key={appt.id}
                        draggable
                        onDragStart={e => { e.stopPropagation(); handleDragStart(e, appt); }}
                        onClick={e => { e.stopPropagation(); setSelAppt(appt); }}
                        style={{ position: "absolute", top, left: 3, right: 3, height: ht, background: c.bg, border: `1.5px solid ${c.dot}44`, borderLeft: `3px solid ${c.dot}`, borderRadius: 6, padding: "3px 6px", overflow: "hidden", cursor: "grab", zIndex: 1, userSelect: "none" }}
                      >
                        <div style={{ fontSize: 10, fontWeight: 600, color: c.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{clients.find(cl => cl.id === appt.clientId)?.name.split(" ")[0]}</div>
                        {ht > 26 && <div style={{ fontSize: 9, color: c.text, opacity: 0.7, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{appt.service}</div>}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div style={{ flex: 1, overflowY: "auto", padding: "22px 28px" }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: T.muted, marginBottom: 14, letterSpacing: "0.06em", textTransform: "uppercase" }}>{fmtFull(selDate)}</div>
            {appointments.filter(a => sameDay(a.date, selDate)).sort((a, b) => t2m(a.startTime) - t2m(b.startTime)).map(appt => {
              const cl = clients.find(c => c.id === appt.clientId);
              return (
                <Card key={appt.id} style={{ padding: "16px 20px", marginBottom: 10, display: "flex", alignItems: "center", gap: 16, cursor: "pointer" }} onClick={() => setSelAppt(appt)}>
                  <div style={{ textAlign: "center", width: 56, flexShrink: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 700 }}>{m2t(t2m(appt.startTime))}</div>
                    <div style={{ fontSize: 10, color: T.muted, marginTop: 1 }}>–{m2t(t2m(appt.startTime) + appt.duration)}</div>
                  </div>
                  <div style={{ width: 1, alignSelf: "stretch", background: T.border }} />
                  <Avatar initials={cl?.initials} />
                  <div style={{ flex: 1 }}><div style={{ fontSize: 14, fontWeight: 600 }}>{cl?.name}</div><div style={{ fontSize: 12, color: T.muted }}>{appt.service} · {appt.duration} min</div></div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: T.accent }}>${appt.price}</div>
                  <Badge status={appt.status} />
                </Card>
              );
            })}
          </div>
        )}
      </div>

      {showBook && <BookingModal date={selDate} clients={clients} onClose={() => setShowBook(false)} onSave={saveMock} services={services} />}
      {selAppt && <ApptPanel appt={selAppt} clients={clients} onClose={() => setSelAppt(null)} onStatusChange={handleStatus} onCheckout={(a) => { setSelAppt(null); openCheckout(a); }} />}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// CLIENTS — enhanced info + receipts tab + CSV export + text reminders
// ═══════════════════════════════════════════════════════════════════════════════
function Clients({ clients, setClients, appointments, charts, receipts }) {
  const [sel, setSel] = useState(null);
  const [tab, setTab] = useState("info");
  const [q, setQ] = useState("");
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", skin: "Normal", dob: "", notes: "", address: "", emergencyContact: "", allergies: "", medications: "", referralSource: "" });
  const [showReminder, setShowReminder] = useState(false);
  const [reminderMsg, setReminderMsg] = useState("");
  const [reminderSent, setReminderSent] = useState(false);

  const filtered = clients.filter(c => c.name.toLowerCase().includes(q.toLowerCase()) || c.phone.includes(q));
  const clientAppts = sel ? appointments.filter(a => a.clientId === sel.id).sort((a, b) => b.date - a.date) : [];
  const clientCharts = sel ? charts.filter(c => c.clientId === sel.id) : [];
  const clientReceipts = sel ? receipts.filter(r => r.clientId === sel.id) : [];

  const totalSpent = clientReceipts.reduce((s, r) => s + r.total, 0);

  const saveClient = () => {
    const nc = { ...form, id: Date.now(), initials: form.name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2), joined: new Date().toISOString().split("T")[0] };
    setClients(p => [...p, nc]); setAdding(false);
    setForm({ name: "", phone: "", email: "", skin: "Normal", dob: "", notes: "", address: "", emergencyContact: "", allergies: "", medications: "", referralSource: "" });
  };

  const REMINDER_TEMPLATES = [
    { label: "7-Day Pre-Treatment: Stop Products", msg: `Hi ${sel?.name?.split(" ")[0]}, a friendly reminder from bloom ✦ Your treatment is coming up! Please discontinue retinol, AHA/BHA, and exfoliating products 7 days before your appointment. Questions? Reply anytime!` },
    { label: "Post-Treatment Check-In", msg: `Hi ${sel?.name?.split(" ")[0]}, it's been a few days since your treatment at bloom ✦ How is your skin feeling? Remember to stay hydrated, use SPF daily, and avoid harsh products this week. We're here if you need anything!` },
    { label: "Book Your Next Appointment", msg: `Hi ${sel?.name?.split(" ")[0]}, it's been a while — time for your next treatment at bloom ✦ Your skin will thank you! Reply to this message or visit our booking link to schedule.` },
    { label: "Consent Form Reminder", msg: `Hi ${sel?.name?.split(" ")[0]}, we have a consent form ready for your review before your upcoming appointment at bloom ✦ Please complete it at your earliest convenience. Thank you!` },
  ];

  const sendReminder = () => { setReminderSent(true); setTimeout(() => { setReminderSent(false); setShowReminder(false); }, 2000); };

  const exportClientData = () => {
    const rows = filtered.map(c => ({
      name: c.name, phone: c.phone, email: c.email, skin: c.skin, dob: c.dob,
      joined: c.joined, visits: appointments.filter(a => a.clientId === c.id).length,
      spent: receipts.filter(r => r.clientId === c.id).reduce((s, r) => s + r.total, 0),
      allergies: c.allergies || "", medications: c.medications || ""
    }));
    exportCSV(rows, "bloom-clients.csv");
  };

  return (
    <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
      <div style={{ width: 280, borderRight: `1px solid ${T.border}`, background: T.white, display: "flex", flexDirection: "column", flexShrink: 0 }}>
        <div style={{ padding: "18px 18px 10px" }}>
          <Input placeholder="Search clients…" value={q} onChange={e => setQ(e.target.value)} style={{ marginBottom: 10 }} />
          <div style={{ display: "flex", gap: 6 }}>
            <Btn style={{ flex: 1, textAlign: "center" }} onClick={() => setAdding(true)}>+ New Client</Btn>
            <Btn variant="ghost" style={{ padding: "9px 12px" }} onClick={exportClientData} title="Export CSV">⬇</Btn>
          </div>
        </div>
        <div style={{ flex: 1, overflowY: "auto" }}>
          {filtered.map(c => (
            <div key={c.id} onClick={() => { setSel(c); setTab("info"); }} style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 18px", cursor: "pointer", background: sel?.id === c.id ? T.accentLight : "transparent", borderLeft: `3px solid ${sel?.id === c.id ? T.accent : "transparent"}`, transition: "all 0.15s" }}>
              <Avatar initials={c.initials} size={36} />
              <div style={{ flex: 1, overflow: "hidden" }}>
                <div style={{ fontSize: 13, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.name}</div>
                <div style={{ fontSize: 11, color: T.muted }}>{c.skin}</div>
              </div>
              <div style={{ fontSize: 10, color: T.muted }}>{appointments.filter(a => a.clientId === c.id).length}v</div>
            </div>
          ))}
        </div>
      </div>

      {sel ? (
        <div style={{ flex: 1, overflowY: "auto", padding: "28px 32px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 24 }}>
            <Avatar initials={sel.initials} size={56} />
            <div>
              <h2 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>{sel.name}</h2>
              <div style={{ fontSize: 13, color: T.muted, marginTop: 4 }}>{sel.skin} skin · Client since {new Date(sel.joined).toLocaleDateString("en-US", { month: "long", year: "numeric" })}</div>
            </div>
            <div style={{ flex: 1 }} />
            <div style={{ display: "flex", gap: 8 }}>
              <Btn variant="ghost" onClick={() => setShowReminder(true)}>💬 Send Reminder</Btn>
              <div style={{ background: T.accentLight, borderRadius: 10, padding: "10px 18px", textAlign: "center" }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: T.accent }}>{clientAppts.length}</div>
                <div style={{ fontSize: 11, color: T.accentMid }}>Visits</div>
              </div>
              <div style={{ background: T.faint, borderRadius: 10, padding: "10px 18px", textAlign: "center" }}>
                <div style={{ fontSize: 20, fontWeight: 700 }}>${totalSpent.toFixed(0)}</div>
                <div style={{ fontSize: 11, color: T.muted }}>Spent</div>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", gap: 2, background: T.faint, borderRadius: 10, padding: 4, marginBottom: 22, width: "fit-content" }}>
            {["info", "appointments", "charts", "receipts"].map(t => (
              <button key={t} onClick={() => setTab(t)} style={{ padding: "7px 18px", border: "none", borderRadius: 8, fontSize: 12, fontWeight: 600, background: tab === t ? T.white : "transparent", color: tab === t ? T.text : T.muted, cursor: "pointer", fontFamily: "inherit", boxShadow: tab === t ? "0 1px 3px rgba(0,0,0,0.08)" : "none", textTransform: "capitalize" }}>{t}</button>
            ))}
          </div>

          {tab === "info" && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              <Card style={{ padding: "20px" }}>
                <Label>Contact Information</Label>
                {[["Phone", sel.phone], ["Email", sel.email], ["Date of Birth", sel.dob || "—"], ["Address", sel.address || "—"]].map(([l, v]) => (
                  <div key={l} style={{ padding: "9px 0", borderBottom: `1px solid ${T.faint}`, display: "flex", justifyContent: "space-between", gap: 12 }}>
                    <span style={{ fontSize: 12, color: T.muted, flexShrink: 0 }}>{l}</span>
                    <span style={{ fontSize: 13, fontWeight: 500, textAlign: "right" }}>{v}</span>
                  </div>
                ))}
              </Card>
              <Card style={{ padding: "20px" }}>
                <Label>Emergency & Medical</Label>
                {[["Emergency Contact", sel.emergencyContact || "—"], ["Allergies", sel.allergies || "None known"], ["Medications", sel.medications || "None"]].map(([l, v]) => (
                  <div key={l} style={{ padding: "9px 0", borderBottom: `1px solid ${T.faint}`, display: "flex", justifyContent: "space-between", gap: 12 }}>
                    <span style={{ fontSize: 12, color: T.muted, flexShrink: 0 }}>{l}</span>
                    <span style={{ fontSize: 13, fontWeight: 500, textAlign: "right" }}>{v}</span>
                  </div>
                ))}
              </Card>
              <Card style={{ padding: "20px" }}>
                <Label>Skin Profile</Label>
                <div style={{ fontSize: 13, fontWeight: 600, color: T.accent, marginBottom: 12 }}>{sel.skin}</div>
                <Label>Clinical Notes</Label>
                <div style={{ fontSize: 13, color: T.text, lineHeight: 1.6 }}>{sel.notes || "No notes on file."}</div>
              </Card>
              <Card style={{ padding: "20px" }}>
                <Label>Client Overview</Label>
                {[["Referral Source", sel.referralSource || "—"], ["Total Visits", clientAppts.length], ["Total Spent", `$${totalSpent.toFixed(2)}`], ["Last Visit", clientAppts[0] ? fmtDate(clientAppts[0].date) : "—"]].map(([l, v]) => (
                  <div key={l} style={{ padding: "9px 0", borderBottom: `1px solid ${T.faint}`, display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontSize: 12, color: T.muted }}>{l}</span>
                    <span style={{ fontSize: 13, fontWeight: 500 }}>{v}</span>
                  </div>
                ))}
              </Card>
            </div>
          )}

          {tab === "appointments" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {clientAppts.length === 0 ? <div style={{ color: T.muted, fontSize: 13, padding: "20px 0" }}>No appointments yet.</div>
                : clientAppts.map(a => (
                  <Card key={a.id} style={{ padding: "14px 18px", display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{ fontSize: 12, color: T.muted, width: 80 }}>{fmtDate(a.date)}</div>
                    <div style={{ flex: 1 }}><div style={{ fontSize: 13, fontWeight: 500 }}>{a.service}</div><div style={{ fontSize: 11, color: T.muted }}>{a.duration} min</div></div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: T.accent }}>${a.price}</div>
                    <Badge status={a.status} />
                  </Card>
                ))
              }
            </div>
          )}

          {tab === "charts" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {clientCharts.length === 0 ? <div style={{ color: T.muted, fontSize: 13, padding: "20px 0" }}>No treatment charts yet.</div>
                : clientCharts.map(ch => (
                  <Card key={ch.id} style={{ padding: "18px 20px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, alignItems: "center" }}>
                      <span style={{ fontSize: 15, fontWeight: 600 }}>{ch.treatment}</span>
                      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                        <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 20, background: ch.consentSigned ? T.accentLight : T.warnLight, color: ch.consentSigned ? T.accent : T.warn }}>
                          {ch.consentSigned ? "✓ Consent signed" : "⚠ No consent"}
                        </span>
                        <span style={{ fontSize: 12, color: T.muted }}>{new Date(ch.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</span>
                      </div>
                    </div>
                    <div style={{ fontSize: 13, color: T.muted, lineHeight: 1.6 }}>{ch.notes}</div>
                    {ch.followUp && <div style={{ marginTop: 10, background: T.accentLight, borderRadius: 8, padding: "9px 12px", fontSize: 12, color: T.accent }}><strong>Follow-up:</strong> {ch.followUp}</div>}
                  </Card>
                ))
              }
            </div>
          )}

          {tab === "receipts" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {clientReceipts.length === 0 ? <div style={{ color: T.muted, fontSize: 13, padding: "20px 0" }}>No receipts on file yet.</div>
                : clientReceipts.map(r => (
                  <Card key={r.id} style={{ padding: "18px 20px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 600 }}>Receipt #{r.id}</div>
                        <div style={{ fontSize: 11, color: T.muted }}>{new Date(r.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })} · {r.method}</div>
                      </div>
                      <div style={{ fontSize: 20, fontWeight: 800, color: T.accent }}>${r.total.toFixed(2)}</div>
                    </div>
                    {r.services.length > 0 && (
                      <div style={{ marginBottom: 8 }}>
                        <div style={{ fontSize: 11, color: T.muted, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.08em" }}>Services</div>
                        {r.services.map(s => (
                          <div key={s.name} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, padding: "4px 0", borderBottom: `1px solid ${T.faint}` }}>
                            <span>{s.name}{s.qty > 1 ? ` ×${s.qty}` : ""}</span>
                            <span style={{ fontWeight: 600 }}>${(s.price * s.qty).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                    )}
                    {r.products.length > 0 && (
                      <div style={{ marginBottom: 8 }}>
                        <div style={{ fontSize: 11, color: T.muted, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.08em" }}>Products</div>
                        {r.products.map(p => (
                          <div key={p.name} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, padding: "4px 0", borderBottom: `1px solid ${T.faint}` }}>
                            <span>{p.name}{p.qty > 1 ? ` ×${p.qty}` : ""}</span>
                            <span style={{ fontWeight: 600 }}>${(p.price * p.qty).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                    )}
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, padding: "8px 0 4px", borderTop: `1px solid ${T.border}`, marginTop: 6 }}>
                      <span style={{ color: T.muted }}>Subtotal</span><span>${r.subtotal.toFixed(2)}</span>
                    </div>
                    {r.tipAmt > 0 && <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, padding: "4px 0" }}><span style={{ color: T.muted }}>Tip</span><span>${r.tipAmt.toFixed(2)}</span></div>}
                  </Card>
                ))
              }
            </div>
          )}
        </div>
      ) : (
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", color: T.muted }}>
          <div style={{ textAlign: "center" }}><div style={{ fontSize: 40, marginBottom: 12 }}>◎</div><div style={{ fontSize: 14 }}>Select a client to view profile</div></div>
        </div>
      )}

      {adding && (
        <Modal onClose={() => setAdding(false)} title="New Client" width={520}>
          <div style={{ padding: "20px 28px", display: "flex", flexDirection: "column", gap: 14, overflowY: "auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div><Label>Full Name</Label><Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Jane Smith" /></div>
              <div><Label>Phone</Label><Input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="(555) 000-0000" /></div>
              <div><Label>Email</Label><Input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="jane@email.com" /></div>
              <div><Label>Date of Birth</Label><Input type="date" value={form.dob} onChange={e => setForm({ ...form, dob: e.target.value })} /></div>
              <div style={{ gridColumn: "span 2" }}><Label>Address</Label><Input value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} placeholder="123 Main St, City ST 00000" /></div>
              <div><Label>Emergency Contact</Label><Input value={form.emergencyContact} onChange={e => setForm({ ...form, emergencyContact: e.target.value })} placeholder="Name & phone" /></div>
              <div><Label>Referral Source</Label><Input value={form.referralSource} onChange={e => setForm({ ...form, referralSource: e.target.value })} placeholder="Instagram, Google, etc." /></div>
            </div>
            <div><Label>Skin Type</Label>
              <Select value={form.skin} onChange={e => setForm({ ...form, skin: e.target.value })}>
                {["Normal", "Dry", "Oily", "Combination", "Sensitive", "Dry/Sensitive", "Oily/Acne-Prone"].map(s => <option key={s}>{s}</option>)}
              </Select>
            </div>
            <div><Label>Known Allergies</Label><Input value={form.allergies} onChange={e => setForm({ ...form, allergies: e.target.value })} placeholder="Fragrance, salicylic acid, etc." /></div>
            <div><Label>Current Medications</Label><Input value={form.medications} onChange={e => setForm({ ...form, medications: e.target.value })} placeholder="Medications that may affect treatment" /></div>
            <div><Label>Clinical Notes</Label><Textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Sensitivities, skin history…" style={{ height: 70 }} /></div>
          </div>
          <div style={{ padding: "12px 28px 22px", borderTop: `1px solid ${T.border}`, display: "flex", justifyContent: "flex-end", gap: 10 }}>
            <Btn variant="ghost" onClick={() => setAdding(false)}>Cancel</Btn>
            <Btn onClick={saveClient} disabled={!form.name}>Save Client</Btn>
          </div>
        </Modal>
      )}

      {showReminder && sel && (
        <Modal onClose={() => setShowReminder(false)} title="Send Text Reminder" subtitle={sel.name + " · " + sel.phone} width={480}>
          <div style={{ padding: "20px 28px", display: "flex", flexDirection: "column", gap: 14 }}>
            <Label>Quick Templates</Label>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {REMINDER_TEMPLATES.map(t => (
                <button key={t.label} onClick={() => setReminderMsg(t.msg)} style={{ padding: "10px 14px", borderRadius: 9, border: `1.5px solid ${reminderMsg === t.msg ? T.accent : T.border}`, background: reminderMsg === t.msg ? T.accentLight : T.white, fontSize: 12, fontWeight: 500, cursor: "pointer", fontFamily: "inherit", textAlign: "left", color: reminderMsg === t.msg ? T.accent : T.text }}>{t.label}</button>
              ))}
            </div>
            <div><Label>Message</Label><Textarea value={reminderMsg} onChange={e => setReminderMsg(e.target.value)} placeholder="Type a custom message…" style={{ height: 100 }} /></div>
          </div>
          <div style={{ padding: "12px 28px 22px", borderTop: `1px solid ${T.border}`, display: "flex", justifyContent: "flex-end", gap: 10 }}>
            <Btn variant="ghost" onClick={() => setShowReminder(false)}>Cancel</Btn>
            <Btn onClick={sendReminder} disabled={!reminderMsg || reminderSent}>{reminderSent ? "✓ Sent!" : "Send Text"}</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// CHARTING — image upload + consent tracking + AI Notes fixed
// ═══════════════════════════════════════════════════════════════════════════════
function Charting({ clients, charts, setCharts }) {
  const [selClient, setSelClient] = useState(null);
  const [view, setView] = useState("list");
  const [aiText, setAiText] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiDone, setAiDone] = useState(false);
  const [aiError, setAiError] = useState("");
  const [q, setQ] = useState("");
  const [form, setForm] = useState({ treatment: "", skinConditions: [], productsUsed: [], notes: "", followUp: "", duration: 60, intensity: "Medium", images: [], consentSigned: false, consentDate: "" });
  const fileInputRef = useRef(null);

  const toggle = (arr, val) => arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val];
  const clientCharts = selClient ? charts.filter(c => c.clientId === selClient.id) : [];

  const handleAI = async () => {
    if (!aiText.trim()) return;
    setAiLoading(true); setAiDone(false); setAiError("");
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514", max_tokens: 1000,
          messages: [{ role: "user", content: `You are a medical aesthetics charting assistant. Convert this dictated session note into a structured treatment record. Return ONLY valid JSON (no backticks, no markdown) with these exact fields:\n{"treatment":"string","skinConditions":["array"],"productsUsed":["array"],"notes":"string","followUp":"string","duration":number,"intensity":"Low|Medium|Medium-High|High"}\n\nDictation: "${aiText}"` }]
        })
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error.message);
      const text = data.content?.[0]?.text || "";
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setForm(f => ({ ...f, ...parsed }));
      setAiDone(true);
    } catch (e) {
      setAiError("AI processing failed. Please fill the form manually.");
      console.error(e);
    }
    setAiLoading(false);
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setForm(f => ({ ...f, images: [...f.images, { name: file.name, data: ev.target.result, date: new Date().toISOString() }] }));
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (idx) => setForm(f => ({ ...f, images: f.images.filter((_, i) => i !== idx) }));

  const saveChart = () => {
    setCharts(p => [...p, { ...form, id: Date.now(), clientId: selClient.id, date: new Date().toISOString().split("T")[0] }]);
    setView("list");
    setForm({ treatment: "", skinConditions: [], productsUsed: [], notes: "", followUp: "", duration: 60, intensity: "Medium", images: [], consentSigned: false, consentDate: "" });
    setAiText(""); setAiDone(false); setAiError("");
  };

  const IC = { Low: "#a8c5a0", Medium: "#e8c97e", "Medium-High": "#e8a87c", High: "#e07070" };
  const consentCount = clientCharts.filter(c => c.consentSigned).length;

  return (
    <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
      <div style={{ width: 240, borderRight: `1px solid ${T.border}`, background: T.white, display: "flex", flexDirection: "column", flexShrink: 0 }}>
        <div style={{ padding: "18px 16px 10px" }}>
          <Input placeholder="Search…" value={q} onChange={e => setQ(e.target.value)} />
        </div>
        <div style={{ flex: 1, overflowY: "auto" }}>
          {clients.filter(c => c.name.toLowerCase().includes(q.toLowerCase())).map(c => (
            <div key={c.id} onClick={() => { setSelClient(c); setView("list"); }} style={{ display: "flex", alignItems: "center", gap: 10, padding: "11px 16px", cursor: "pointer", background: selClient?.id === c.id ? T.accentLight : "transparent", borderLeft: `3px solid ${selClient?.id === c.id ? T.accent : "transparent"}` }}>
              <Avatar initials={c.initials} size={32} />
              <div>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{c.name}</div>
                <div style={{ fontSize: 10, color: T.muted }}>{charts.filter(ch => ch.clientId === c.id).length} records</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {!selClient ? (
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", color: T.muted }}><div style={{ textAlign: "center" }}><div style={{ fontSize: 40, marginBottom: 12 }}>✦</div><div style={{ fontSize: 14 }}>Select a client to view charts</div></div></div>
      ) : view === "list" ? (
        <div style={{ flex: 1, overflowY: "auto", padding: "28px 32px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
            <Avatar initials={selClient.initials} size={44} />
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>{selClient.name}</h2>
              <div style={{ fontSize: 12, color: T.muted }}>{selClient.skin} skin · {consentCount}/{clientCharts.length} consents signed</div>
            </div>
            <div style={{ flex: 1 }} />
            <Btn onClick={() => setView("new")}>+ New Chart</Btn>
          </div>

          {/* Consent tracker summary */}
          {clientCharts.some(c => !c.consentSigned) && (
            <div style={{ background: T.warnLight, border: `1px solid ${T.warn}33`, borderRadius: 10, padding: "12px 16px", marginBottom: 20, display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 16 }}>⚠</span>
              <div style={{ fontSize: 13, color: T.warn }}><strong>{clientCharts.filter(c => !c.consentSigned).length} chart(s)</strong> missing consent signature. Send a consent form to the client.</div>
            </div>
          )}

          {clientCharts.length === 0 ? <div style={{ textAlign: "center", padding: "60px 0", color: T.muted }}><div style={{ fontSize: 32, marginBottom: 10 }}>✦</div><div>No charts yet — add the first one</div></div>
            : clientCharts.map(ch => (
              <Card key={ch.id} style={{ marginBottom: 14 }}>
                <div style={{ padding: "16px 20px 12px", borderBottom: `1px solid ${T.border}`, display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ flex: 1 }}>
                    <span style={{ fontSize: 16, fontWeight: 600 }}>{ch.treatment}</span>
                    <span style={{ fontSize: 12, color: T.muted, marginLeft: 12 }}>{new Date(ch.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</span>
                  </div>
                  <span style={{ fontSize: 11, padding: "3px 9px", borderRadius: 20, background: ch.consentSigned ? T.accentLight : T.warnLight, color: ch.consentSigned ? T.accent : T.warn, border: `1px solid ${ch.consentSigned ? T.accentMid + "44" : T.warn + "44"}` }}>{ch.consentSigned ? "✓ Consent" : "No Consent"}</span>
                  <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 20, background: IC[ch.intensity] + "22", color: IC[ch.intensity], border: `1px solid ${IC[ch.intensity]}44` }}>{ch.intensity}</span>
                  <span style={{ fontSize: 11, color: T.muted }}>{ch.duration} min</span>
                </div>
                <div style={{ padding: "16px 20px", display: "grid", gap: 14 }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                    <div><Label>Conditions Treated</Label><div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>{ch.skinConditions.map(s => <span key={s} style={{ fontSize: 11, padding: "2px 9px", borderRadius: 20, background: T.faint, color: T.muted, border: `1px solid ${T.border}` }}>{s}</span>)}</div></div>
                    <div><Label>Products Used</Label><div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>{ch.productsUsed.map(p => <span key={p} style={{ fontSize: 11, padding: "2px 9px", borderRadius: 20, background: T.accentLight, color: T.accent, border: `1px solid ${T.accentMid}33` }}>{p}</span>)}</div></div>
                  </div>
                  <div><Label>Clinical Notes</Label><p style={{ fontSize: 13, color: T.muted, lineHeight: 1.7, margin: 0 }}>{ch.notes}</p></div>
                  {ch.images && ch.images.length > 0 && (
                    <div><Label>Treatment Images ({ch.images.length})</Label>
                      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                        {ch.images.map((img, i) => (
                          <div key={i} style={{ width: 80, height: 80, borderRadius: 8, overflow: "hidden", border: `1px solid ${T.border}` }}>
                            <img src={img.data} alt={img.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {ch.followUp && <div style={{ background: T.accentLight, borderRadius: 8, padding: "10px 14px" }}><Label>Follow-Up</Label><p style={{ fontSize: 13, color: T.accent, margin: 0 }}>{ch.followUp}</p></div>}
                </div>
              </Card>
            ))
          }
        </div>
      ) : (
        <div style={{ flex: 1, overflowY: "auto", padding: "28px 32px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
            <button onClick={() => setView("list")} style={{ background: "none", border: "none", color: T.muted, cursor: "pointer", fontSize: 20 }}>←</button>
            <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>New Chart — {selClient.name}</h2>
          </div>

          {/* AI Dictation */}
          <Card style={{ padding: "22px", marginBottom: 24, border: `1px solid ${T.accentMid}44` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <div style={{ width: 26, height: 26, borderRadius: "50%", background: T.accentLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}>✦</div>
              <span style={{ fontSize: 13, fontWeight: 600, color: T.accent }}>AI Dictation → Auto-Chart</span>
            </div>
            <p style={{ fontSize: 12, color: T.muted, margin: "0 0 12px", lineHeight: 1.6 }}>Type or dictate your session notes naturally — Claude will structure them into a complete chart.</p>
            <Textarea value={aiText} onChange={e => setAiText(e.target.value)} placeholder='e.g. "Did a HydraFacial on Sarah, 75 min. Her skin was congested around the nose. Used Vitamin C booster. Good results, book again in 4 weeks."' style={{ height: 80, marginBottom: 12 }} />
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Btn onClick={handleAI} disabled={aiLoading || !aiText.trim()}>{aiLoading ? "Processing…" : "Process with AI"}</Btn>
              {aiDone && <span style={{ fontSize: 12, color: T.accent }}>✓ Chart filled from dictation</span>}
              {aiError && <span style={{ fontSize: 12, color: T.warn }}>{aiError}</span>}
            </div>
          </Card>

          <div style={{ display: "grid", gap: 18 }}>
            {/* Image Upload */}
            <div>
              <Label>Treatment Images</Label>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
                {form.images.map((img, i) => (
                  <div key={i} style={{ position: "relative", width: 80, height: 80, borderRadius: 8, overflow: "hidden", border: `1px solid ${T.border}` }}>
                    <img src={img.data} alt={img.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    <button onClick={() => removeImage(i)} style={{ position: "absolute", top: 2, right: 2, width: 18, height: 18, borderRadius: "50%", background: "rgba(0,0,0,0.6)", border: "none", color: "white", fontSize: 12, cursor: "pointer", lineHeight: "18px", display: "flex", alignItems: "center", justifyContent: "center" }}>×</button>
                  </div>
                ))}
                <button onClick={() => fileInputRef.current.click()} style={{ width: 80, height: 80, borderRadius: 8, border: `1.5px dashed ${T.border}`, background: T.faint, cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4, color: T.muted, fontSize: 11 }}>
                  <span style={{ fontSize: 22 }}>+</span> Add Photo
                </button>
                <input ref={fileInputRef} type="file" accept="image/*" multiple onChange={handleImageUpload} style={{ display: "none" }} />
              </div>
            </div>

            {/* Consent */}
            <Card style={{ padding: "16px 20px" }}>
              <Label>Consent Form</Label>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <input type="checkbox" id="consent" checked={form.consentSigned} onChange={e => setForm({ ...form, consentSigned: e.target.checked, consentDate: e.target.checked ? new Date().toISOString().split("T")[0] : "" })} style={{ width: 16, height: 16, cursor: "pointer" }} />
                <label htmlFor="consent" style={{ fontSize: 13, cursor: "pointer" }}>Consent form signed</label>
                {form.consentSigned && <Input type="date" value={form.consentDate} onChange={e => setForm({ ...form, consentDate: e.target.value })} style={{ width: 160, marginLeft: "auto" }} />}
              </div>
            </Card>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 120px 150px", gap: 14 }}>
              <div><Label>Treatment</Label>
                <Select value={form.treatment} onChange={e => setForm({ ...form, treatment: e.target.value })}>
                  <option value="">Select…</option>
                  {["HydraFacial", "Chemical Peel", "Microneedling", "LED Therapy", "Dermaplaning", "Microdermabrasion", "Lash Lift & Tint", "Brow Lamination", "Custom Facial", "Waxing"].map(t => <option key={t}>{t}</option>)}
                </Select>
              </div>
              <div><Label>Duration (min)</Label><Input type="number" value={form.duration} onChange={e => setForm({ ...form, duration: +e.target.value })} /></div>
              <div><Label>Intensity</Label>
                <Select value={form.intensity} onChange={e => setForm({ ...form, intensity: e.target.value })}>
                  {["Low", "Medium", "Medium-High", "High"].map(i => <option key={i}>{i}</option>)}
                </Select>
              </div>
            </div>
            <div><Label>Conditions Treated</Label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginTop: 6 }}>
                {SKIN_CONDITIONS.map(s => (
                  <button key={s} onClick={() => setForm({ ...form, skinConditions: toggle(form.skinConditions, s) })} style={{ padding: "5px 13px", borderRadius: 20, fontSize: 12, cursor: "pointer", fontFamily: "inherit", background: form.skinConditions.includes(s) ? T.faint : "transparent", border: `1px solid ${form.skinConditions.includes(s) ? T.muted : T.border}`, color: form.skinConditions.includes(s) ? T.text : T.muted, transition: "all 0.15s" }}>{s}</button>
                ))}
              </div>
            </div>
            <div><Label>Products Used</Label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginTop: 6 }}>
                {PRODUCTS_USED.map(p => (
                  <button key={p} onClick={() => setForm({ ...form, productsUsed: toggle(form.productsUsed, p) })} style={{ padding: "5px 13px", borderRadius: 20, fontSize: 12, cursor: "pointer", fontFamily: "inherit", background: form.productsUsed.includes(p) ? T.accentLight : "transparent", border: `1px solid ${form.productsUsed.includes(p) ? T.accentMid : T.border}`, color: form.productsUsed.includes(p) ? T.accent : T.muted, transition: "all 0.15s" }}>{p}</button>
                ))}
              </div>
            </div>
            <div><Label>Clinical Notes</Label><Textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Observations, reactions, techniques…" style={{ height: 90 }} /></div>
            <div><Label>Follow-Up Plan</Label><Textarea value={form.followUp} onChange={e => setForm({ ...form, followUp: e.target.value })} placeholder="Next visit timing, home care…" style={{ height: 60 }} /></div>
            <div style={{ display: "flex", gap: 10 }}>
              <Btn onClick={saveChart} disabled={!form.treatment}>Save to Client Chart</Btn>
              <Btn variant="ghost" onClick={() => setView("list")}>Cancel</Btn>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// INVENTORY
// ═══════════════════════════════════════════════════════════════════════════════
function Inventory({ inventory, setInventory }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [adding, setAdd] = useState(false);
  const [editing, setEd] = useState(null);
  const [form, setForm] = useState({ name: "", category: "Serums", stock: 0, reorder: 3, cost: 0, price: 0, sku: "" });

  const cats = ["All", ...[...new Set(inventory.map(i => i.category))]];
  const filtered = inventory.filter(i => (cat === "All" || i.category === cat) && i.name.toLowerCase().includes(q.toLowerCase()));
  const totalVal = inventory.reduce((s, i) => s + i.stock * i.price, 0);
  const lowCount = inventory.filter(i => i.stock <= i.reorder).length;

  const save = () => {
    if (editing) { setInventory(p => p.map(i => i.id === editing ? { ...form, id: editing } : i)); setEd(null); }
    else { setInventory(p => [...p, { ...form, id: Date.now() }]); setAdd(false); }
    setForm({ name: "", category: "Serums", stock: 0, reorder: 3, cost: 0, price: 0, sku: "" });
  };
  const openEdit = (item) => { setForm({ ...item }); setEd(item.id); };
  const adjust = (id, delta) => setInventory(p => p.map(i => i.id === id ? { ...i, stock: Math.max(0, i.stock + delta) } : i));

  const exportInventory = () => {
    exportCSV(inventory.map(i => ({ ...i })), "bloom-inventory.csv");
  };

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "28px 32px" }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 22 }}>
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>Inventory</h2>
          <p style={{ fontSize: 13, color: T.muted, margin: "4px 0 0" }}>{inventory.length} products · ${totalVal.toLocaleString()} retail value{lowCount > 0 && <span style={{ color: T.warn }}> · {lowCount} low stock</span>}</p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Btn variant="ghost" onClick={exportInventory}>⬇ Export CSV</Btn>
          <Btn onClick={() => { setForm({ name: "", category: "Serums", stock: 0, reorder: 3, cost: 0, price: 0, sku: "" }); setAdd(true); }}>+ Add Product</Btn>
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 18, alignItems: "center" }}>
        <Input placeholder="Search products…" value={q} onChange={e => setQ(e.target.value)} style={{ maxWidth: 240 }} />
        <div style={{ display: "flex", gap: 4 }}>
          {cats.map(c => <button key={c} onClick={() => setCat(c)} style={{ padding: "7px 14px", borderRadius: 8, border: `1px solid ${cat === c ? T.accent : T.border}`, background: cat === c ? T.accentLight : "white", color: cat === c ? T.accent : T.muted, fontSize: 12, fontWeight: cat === c ? 600 : 400, cursor: "pointer", fontFamily: "inherit" }}>{c}</button>)}
        </div>
      </div>

      <Card>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${T.border}` }}>
              {["Product", "SKU", "Category", "Stock", "Reorder At", "Cost", "Retail", "Margin", ""].map(h => (
                <th key={h} style={{ padding: "11px 14px", textAlign: "left", fontSize: 11, fontWeight: 600, color: T.muted, letterSpacing: "0.08em", textTransform: "uppercase" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((item, i) => {
              const low = item.stock <= item.reorder;
              const margin = item.price > 0 ? Math.round((1 - item.cost / item.price) * 100) : 0;
              return (
                <tr key={item.id} style={{ borderBottom: i < filtered.length - 1 ? `1px solid ${T.faint}` : "none" }}>
                  <td style={{ padding: "12px 14px", fontSize: 13, fontWeight: 500 }}>{item.name}</td>
                  <td style={{ padding: "12px 14px", fontSize: 11, color: T.muted, fontFamily: "monospace" }}>{item.sku}</td>
                  <td style={{ padding: "12px 14px", fontSize: 12, color: T.muted }}>{item.category}</td>
                  <td style={{ padding: "12px 14px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <button onClick={() => adjust(item.id, -1)} style={{ width: 22, height: 22, borderRadius: "50%", border: `1px solid ${T.border}`, background: "white", cursor: "pointer", fontSize: 14, lineHeight: "22px", color: T.muted }}>−</button>
                      <span style={{ fontSize: 13, fontWeight: 700, color: low ? T.warn : T.text, minWidth: 20, textAlign: "center" }}>{item.stock}</span>
                      <button onClick={() => adjust(item.id, 1)} style={{ width: 22, height: 22, borderRadius: "50%", border: `1px solid ${T.border}`, background: "white", cursor: "pointer", fontSize: 14, lineHeight: "22px", color: T.muted }}>+</button>
                      {low && <span style={{ fontSize: 10, background: T.warnLight, color: T.warn, padding: "1px 6px", borderRadius: 10, fontWeight: 600 }}>LOW</span>}
                    </div>
                  </td>
                  <td style={{ padding: "12px 14px", fontSize: 13, color: T.muted }}>{item.reorder}</td>
                  <td style={{ padding: "12px 14px", fontSize: 13 }}>${item.cost}</td>
                  <td style={{ padding: "12px 14px", fontSize: 13, fontWeight: 600 }}>${item.price}</td>
                  <td style={{ padding: "12px 14px" }}><span style={{ fontSize: 12, fontWeight: 600, color: margin > 50 ? T.accent : T.muted }}>{margin}%</span></td>
                  <td style={{ padding: "12px 14px" }}><button onClick={() => openEdit(item)} style={{ fontSize: 12, color: T.accent, background: "none", border: "none", cursor: "pointer", fontFamily: "inherit" }}>Edit</button></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>

      {(adding || editing !== null) && (
        <Modal onClose={() => { setAdd(false); setEd(null); }} title={editing ? "Edit Product" : "Add Product"} width={460}>
          <div style={{ padding: "18px 28px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <div style={{ gridColumn: "span 2" }}><Label>Product Name</Label><Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Vitamin C Serum" /></div>
            <div><Label>SKU</Label><Input value={form.sku} onChange={e => setForm({ ...form, sku: e.target.value })} placeholder="SER-VC-01" /></div>
            <div><Label>Category</Label>
              <Select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                {["Serums", "SPF", "Cleansers", "Treatment", "Masks", "Oils", "Toners", "Moisturizers"].map(c => <option key={c}>{c}</option>)}
              </Select>
            </div>
            <div><Label>Stock Qty</Label><Input type="number" value={form.stock} onChange={e => setForm({ ...form, stock: +e.target.value })} /></div>
            <div><Label>Reorder At</Label><Input type="number" value={form.reorder} onChange={e => setForm({ ...form, reorder: +e.target.value })} /></div>
            <div><Label>Cost ($)</Label><Input type="number" value={form.cost} onChange={e => setForm({ ...form, cost: +e.target.value })} /></div>
            <div><Label>Retail Price ($)</Label><Input type="number" value={form.price} onChange={e => setForm({ ...form, price: +e.target.value })} /></div>
          </div>
          <div style={{ padding: "12px 28px 22px", borderTop: `1px solid ${T.border}`, display: "flex", justifyContent: "flex-end", gap: 10 }}>
            <Btn variant="ghost" onClick={() => { setAdd(false); setEd(null); }}>Cancel</Btn>
            <Btn onClick={save} disabled={!form.name}>Save</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// CHECKOUT — fixed revenue tracking
// ═══════════════════════════════════════════════════════════════════════════════
function Checkout({ clients, appointments, inventory, setInventory, setAppointments, prefillAppt, clearPrefill, setReceipts }) {
  const [selClient, setSelClient] = useState(prefillAppt ? clients.find(c => c.id === prefillAppt.clientId) : null);
  const [services, setSvcs] = useState(prefillAppt ? [{ name: prefillAppt.service, price: prefillAppt.price, qty: 1 }] : []);
  const [products, setProds] = useState([]);
  const [tip, setTip] = useState(0);
  const [customTip, setCustomTip] = useState("");
  const [method, setMethod] = useState("card");
  const [done, setDone] = useState(false);
  const [q, setQ] = useState("");
  const [completedReceipt, setCompletedReceipt] = useState(null);

  const subSvcs = services.reduce((s, i) => s + i.price * i.qty, 0);
  const subProds = products.reduce((s, i) => s + i.price * i.qty, 0);
  const subtotal = subSvcs + subProds;
  const tipAmt = customTip ? parseFloat(customTip) || 0 : Math.round(subtotal * (tip / 100));
  const total = subtotal + tipAmt;

  const addSvc = (svc) => { const ex = services.find(s => s.name === svc.name); setSvcs(ex ? services.map(s => s.name === svc.name ? { ...s, qty: s.qty + 1 } : s) : [...services, { ...svc, qty: 1 }]); };
  const addProd = (item) => { const ex = products.find(p => p.id === item.id); setProds(ex ? products.map(p => p.id === item.id ? { ...p, qty: p.qty + 1 } : p) : [...products, { ...item, qty: 1 }]); };
  const removeSvc = (name) => setSvcs(services.filter(s => s.name !== name));
  const removeProd = (id) => setProds(products.filter(p => p.id !== id));

  const processPayment = () => {
    products.forEach(p => { setInventory(inv => inv.map(i => i.id === p.id ? { ...i, stock: Math.max(0, i.stock - p.qty) } : i)); });
    if (prefillAppt) setAppointments(a => a.map(ap => ap.id === prefillAppt.id ? { ...ap, status: "completed" } : ap));
    const receipt = {
      id: Date.now(), clientId: selClient.id,
      date: new Date().toISOString().split("T")[0],
      services: services.map(s => ({ name: s.name, price: s.price, qty: s.qty })),
      products: products.map(p => ({ name: p.name, price: p.price, qty: p.qty })),
      subtotal, tipAmt, total, method, apptId: prefillAppt?.id || null
    };
    setReceipts(r => [...r, receipt]);
    setCompletedReceipt(receipt);
    setDone(true);
  };

  if (done && completedReceipt) return (
    <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Card style={{ width: 420, padding: "36px 36px 28px", textAlign: "center" }}>
        <div style={{ width: 70, height: 70, borderRadius: "50%", background: T.accentLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, margin: "0 auto 20px" }}>✓</div>
        <h2 style={{ fontSize: 24, fontWeight: 700, margin: "0 0 4px" }}>Payment Complete</h2>
        <p style={{ color: T.muted, margin: "0 0 24px" }}>{selClient?.name} · via {completedReceipt.method}</p>
        <div style={{ borderTop: `1px solid ${T.border}`, borderBottom: `1px solid ${T.border}`, padding: "16px 0", marginBottom: 20 }}>
          {completedReceipt.services.map(s => <div key={s.name} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, padding: "3px 0" }}><span>{s.name}</span><span>${(s.price * s.qty).toFixed(2)}</span></div>)}
          {completedReceipt.products.map(p => <div key={p.name} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, padding: "3px 0" }}><span>{p.name}</span><span>${(p.price * p.qty).toFixed(2)}</span></div>)}
          {completedReceipt.tipAmt > 0 && <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, padding: "3px 0", color: T.muted }}><span>Tip</span><span>${completedReceipt.tipAmt.toFixed(2)}</span></div>}
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, fontWeight: 700, padding: "10px 0 0", color: T.accent }}><span>Total</span><span>${completedReceipt.total.toFixed(2)}</span></div>
        </div>
        <Btn onClick={() => { setDone(false); setSelClient(null); setSvcs([]); setProds([]); setTip(0); setCustomTip(""); clearPrefill(); setCompletedReceipt(null); }}>New Transaction</Btn>
      </Card>
    </div>
  );

  const filtProd = inventory.filter(i => i.name.toLowerCase().includes(q.toLowerCase()));

  return (
    <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
      <div style={{ flex: 1, overflowY: "auto", padding: "28px 28px 28px 32px" }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 20px" }}>Checkout</h2>

        <div style={{ marginBottom: 20 }}>
          <Label>Client</Label>
          <Select value={selClient?.id || ""} onChange={e => setSelClient(clients.find(c => c.id === +e.target.value) || null)}>
            <option value="">Select client…</option>
            {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </Select>
        </div>

        <div style={{ marginBottom: 20 }}>
          <Label>Services</Label>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8, marginTop: 6 }}>
            {INIT_SERVICES.filter(s => s.active).map(s => (
              <button key={s.name} onClick={() => addSvc(s)} style={{ padding: "10px 10px", borderRadius: 10, border: `1px solid ${T.border}`, background: T.white, cursor: "pointer", textAlign: "left", fontFamily: "inherit", transition: "all 0.15s" }}
                onMouseEnter={e => e.currentTarget.style.borderColor = T.accent}
                onMouseLeave={e => e.currentTarget.style.borderColor = T.border}>
                <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 3 }}>{s.name}</div>
                <div style={{ fontSize: 12, color: T.accent, fontWeight: 700 }}>${s.price}</div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <Label>Retail Products</Label>
          <Input placeholder="Search products…" value={q} onChange={e => setQ(e.target.value)} style={{ marginBottom: 8, marginTop: 6 }} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 }}>
            {filtProd.filter(i => i.stock > 0).map(item => (
              <button key={item.id} onClick={() => addProd(item)} style={{ padding: "10px", borderRadius: 10, border: `1px solid ${T.border}`, background: T.white, cursor: "pointer", textAlign: "left", fontFamily: "inherit", transition: "all 0.15s" }}
                onMouseEnter={e => e.currentTarget.style.borderColor = T.accent}
                onMouseLeave={e => e.currentTarget.style.borderColor = T.border}>
                <div style={{ fontSize: 11, fontWeight: 500, marginBottom: 2, lineHeight: 1.3 }}>{item.name}</div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 12, color: T.accent, fontWeight: 700 }}>${item.price}</span>
                  <span style={{ fontSize: 10, color: T.muted }}>{item.stock} left</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ width: 320, borderLeft: `1px solid ${T.border}`, background: T.white, display: "flex", flexDirection: "column", flexShrink: 0 }}>
        <div style={{ padding: "22px 22px 0" }}>
          <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>
            {selClient ? <span style={{ display: "flex", alignItems: "center", gap: 8 }}><Avatar initials={selClient.initials} size={26} />{selClient.name}</span> : "No client selected"}
          </div>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "0 22px" }}>
          {services.length > 0 && (
            <div style={{ marginBottom: 14 }}>
              <Label>Services</Label>
              {services.map(s => (
                <div key={s.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: `1px solid ${T.faint}` }}>
                  <div><div style={{ fontSize: 13 }}>{s.name}</div>{s.qty > 1 && <div style={{ fontSize: 11, color: T.muted }}>×{s.qty}</div>}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 13, fontWeight: 600 }}>${s.price * s.qty}</span>
                    <button onClick={() => removeSvc(s.name)} style={{ background: "none", border: "none", color: T.muted, cursor: "pointer", fontSize: 16 }}>×</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {products.length > 0 && (
            <div style={{ marginBottom: 14 }}>
              <Label>Products</Label>
              {products.map(p => (
                <div key={p.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: `1px solid ${T.faint}` }}>
                  <div><div style={{ fontSize: 13 }}>{p.name}</div>{p.qty > 1 && <div style={{ fontSize: 11, color: T.muted }}>×{p.qty}</div>}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 13, fontWeight: 600 }}>${p.price * p.qty}</span>
                    <button onClick={() => removeProd(p.id)} style={{ background: "none", border: "none", color: T.muted, cursor: "pointer", fontSize: 16 }}>×</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div style={{ marginBottom: 14 }}>
            <Label>Tip</Label>
            <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
              {[0, 15, 20, 25].map(p => (
                <button key={p} onClick={() => { setTip(p); setCustomTip(""); }} style={{ flex: 1, padding: "7px 4px", borderRadius: 8, border: `1.5px solid ${tip === p && !customTip ? T.accent : T.border}`, background: tip === p && !customTip ? T.accentLight : "white", color: tip === p && !customTip ? T.accent : T.muted, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>{p === 0 ? "None" : `${p}%`}</button>
              ))}
            </div>
            <Input type="number" placeholder="Custom tip ($)" value={customTip} onChange={e => { setCustomTip(e.target.value); setTip(0); }} style={{ fontSize: 12 }} />
          </div>

          <div style={{ marginBottom: 14 }}>
            <Label>Payment Method</Label>
            <div style={{ display: "flex", gap: 6 }}>
              {["card", "cash", "venmo", "zelle"].map(m => (
                <button key={m} onClick={() => setMethod(m)} style={{ flex: 1, padding: "7px 4px", borderRadius: 8, border: `1.5px solid ${method === m ? T.accent : T.border}`, background: method === m ? T.accentLight : "white", color: method === m ? T.accent : T.muted, fontSize: 11, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", textTransform: "capitalize" }}>{m}</button>
              ))}
            </div>
          </div>
        </div>

        <div style={{ padding: "16px 22px 24px", borderTop: `1px solid ${T.border}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}><span style={{ fontSize: 13, color: T.muted }}>Subtotal</span><span style={{ fontSize: 13 }}>${subtotal.toFixed(2)}</span></div>
          {tipAmt > 0 && <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}><span style={{ fontSize: 13, color: T.muted }}>Tip</span><span style={{ fontSize: 13 }}>${tipAmt.toFixed(2)}</span></div>}
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16, paddingTop: 8, borderTop: `1px solid ${T.border}` }}>
            <span style={{ fontSize: 16, fontWeight: 700 }}>Total</span>
            <span style={{ fontSize: 22, fontWeight: 800, color: T.accent }}>${total.toFixed(2)}</span>
          </div>
          <Btn style={{ width: "100%", textAlign: "center", padding: "13px" }} onClick={processPayment} disabled={!selClient || (services.length === 0 && products.length === 0)}>
            Charge ${total.toFixed(2)}
          </Btn>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// SETTINGS
// ═══════════════════════════════════════════════════════════════════════════════
function Settings({ settings, setSettings, services, setServices }) {
  const [svcForm, setSvcForm] = useState({ name: "", duration: 60, price: 0, category: "Facial" });
  const [editSvc, setEditSvc] = useState(null);
  const [saved, setSaved] = useState(false);

  const saveSettings = () => { setSaved(true); setTimeout(() => setSaved(false), 1800); };

  const saveSvc = () => {
    if (editSvc) {
      setServices(p => p.map(s => s.id === editSvc ? { ...svcForm, id: editSvc, active: true } : s));
      setEditSvc(null);
    } else {
      setServices(p => [...p, { ...svcForm, id: Date.now(), active: true }]);
    }
    setSvcForm({ name: "", duration: 60, price: 0, category: "Facial" });
  };

  const openEdit = (svc) => { setSvcForm({ name: svc.name, duration: svc.duration, price: svc.price, category: svc.category }); setEditSvc(svc.id); };
  const toggleActive = (id) => setServices(p => p.map(s => s.id === id ? { ...s, active: !s.active } : s));

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "32px 40px" }}>
      <h2 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 28px" }}>Settings</h2>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        {/* Quote / Affirmation setting */}
        <Card style={{ padding: "24px", gridColumn: "span 2" }}>
          <Label>Daily Greeting Style</Label>
          <p style={{ fontSize: 13, color: T.muted, margin: "0 0 16px" }}>Choose what appears under "Good morning" on your dashboard each day.</p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {[
              { key: "affirmations", label: "✨ Daily Affirmations" },
              { key: "bible", label: "✝ Bible Verses" },
              { key: "motivational", label: "💪 Motivational Quotes" },
            ].map(opt => (
              <button key={opt.key} onClick={() => setSettings(s => ({ ...s, quoteType: opt.key }))} style={{ padding: "10px 20px", borderRadius: 10, border: `1.5px solid ${settings.quoteType === opt.key ? T.accent : T.border}`, background: settings.quoteType === opt.key ? T.accentLight : T.white, color: settings.quoteType === opt.key ? T.accent : T.muted, fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>{opt.label}</button>
            ))}
          </div>
          <div style={{ marginTop: 16, background: T.faint, borderRadius: 10, padding: "14px 16px", fontSize: 13, color: T.muted, fontStyle: "italic" }}>
            Preview: {getDailyQuote(settings.quoteType)}
          </div>
        </Card>

        {/* Calendar integrations */}
        <Card style={{ padding: "24px" }}>
          <Label>Calendar Integrations</Label>
          <p style={{ fontSize: 13, color: T.muted, margin: "0 0 16px", lineHeight: 1.6 }}>Sync appointments with your external calendar for easy access on all devices.</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              { key: "googleCalendarLinked", icon: "📅", label: "Google Calendar", desc: "Sync to Google Calendar" },
              { key: "appleCalendarLinked", icon: "🍎", label: "Apple Calendar", desc: "Sync to iCal / Apple Calendar" },
            ].map(cal => (
              <div key={cal.key} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 14px", borderRadius: 10, border: `1px solid ${T.border}`, background: settings[cal.key] ? T.accentLight : T.faint }}>
                <span style={{ fontSize: 22 }}>{cal.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{cal.label}</div>
                  <div style={{ fontSize: 11, color: T.muted }}>{settings[cal.key] ? "Connected" : cal.desc}</div>
                </div>
                <Btn variant={settings[cal.key] ? "danger" : "primary"} style={{ fontSize: 12, padding: "6px 14px" }}
                  onClick={() => setSettings(s => ({ ...s, [cal.key]: !s[cal.key] }))}>
                  {settings[cal.key] ? "Disconnect" : "Connect"}
                </Btn>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 14, background: T.warnLight, borderRadius: 8, padding: "10px 14px", fontSize: 12, color: T.warn }}>
            Note: Calendar sync is a simulated feature in this demo. Full integration requires OAuth setup on your deployment server.
          </div>
        </Card>

        {/* Online booking link */}
        <Card style={{ padding: "24px" }}>
          <Label>Online Booking</Label>
          <p style={{ fontSize: 13, color: T.muted, margin: "0 0 16px", lineHeight: 1.6 }}>Share your booking link with clients so they can schedule appointments online.</p>
          <div style={{ background: T.faint, borderRadius: 10, padding: "12px 14px", fontSize: 12, fontFamily: "monospace", color: T.accent, marginBottom: 12, wordBreak: "break-all" }}>
            https://book.bloom.spa/{settings.businessName || "yourname"}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <Btn variant="secondary" style={{ flex: 1, textAlign: "center", fontSize: 12 }}
              onClick={() => { navigator.clipboard.writeText(`https://book.bloom.spa/${settings.businessName || "yourname"}`); }}>
              📋 Copy Link
            </Btn>
            <Btn style={{ flex: 1, textAlign: "center", fontSize: 12 }}>🔗 Share</Btn>
          </div>
          <div style={{ marginTop: 14 }}>
            <Label>Business URL Slug</Label>
<Input value={settings.businessName || ""} onChange={e => {
  const val = e.target.value.toLowerCase().replace(/\s/g, "");
  setSettings(s => ({ ...s, businessName: val }));
}} placeholder="yourname" />
          </div>
        </Card>

        {/* Service list editor */}
        <Card style={{ padding: "24px", gridColumn: "span 2" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 18 }}>
            <Label>Services Offered</Label>
            <span style={{ fontSize: 12, color: T.muted }}>{services.filter(s => s.active).length} active services</span>
          </div>

          {/* Service editor form */}
          <div style={{ background: T.faint, borderRadius: 12, padding: "16px", marginBottom: 18 }}>
            <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12 }}>{editSvc ? "Edit Service" : "Add New Service"}</div>
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 10, alignItems: "end" }}>
              <div><Label>Service Name</Label><Input value={svcForm.name} onChange={e => setSvcForm({ ...svcForm, name: e.target.value })} placeholder="e.g. Oxygen Facial" /></div>
              <div><Label>Duration (min)</Label><Input type="number" value={svcForm.duration} onChange={e => setSvcForm({ ...svcForm, duration: +e.target.value })} /></div>
              <div><Label>Price ($)</Label><Input type="number" value={svcForm.price} onChange={e => setSvcForm({ ...svcForm, price: +e.target.value })} /></div>
              <div><Label>Category</Label>
                <Select value={svcForm.category} onChange={e => setSvcForm({ ...svcForm, category: e.target.value })}>
                  {["Facial", "Advanced", "Eye", "Body", "Add-on"].map(c => <option key={c}>{c}</option>)}
                </Select>
              </div>
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
              <Btn onClick={saveSvc} disabled={!svcForm.name}>{editSvc ? "Update Service" : "Add Service"}</Btn>
              {editSvc && <Btn variant="ghost" onClick={() => { setEditSvc(null); setSvcForm({ name: "", duration: 60, price: 0, category: "Facial" }); }}>Cancel</Btn>}
            </div>
          </div>

          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${T.border}` }}>
                {["Service", "Category", "Duration", "Price", "Active", ""].map(h => <th key={h} style={{ padding: "8px 12px", textAlign: "left", fontSize: 11, fontWeight: 600, color: T.muted, textTransform: "uppercase", letterSpacing: "0.08em" }}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {services.map((svc, i) => (
                <tr key={svc.id} style={{ borderBottom: i < services.length - 1 ? `1px solid ${T.faint}` : "none" }}>
                  <td style={{ padding: "11px 12px", fontSize: 13, fontWeight: 500 }}>{svc.name}</td>
                  <td style={{ padding: "11px 12px", fontSize: 12, color: T.muted }}>{svc.category}</td>
                  <td style={{ padding: "11px 12px", fontSize: 12, color: T.muted }}>{svc.duration} min</td>
                  <td style={{ padding: "11px 12px", fontSize: 13, fontWeight: 600, color: T.accent }}>${svc.price}</td>
                  <td style={{ padding: "11px 12px" }}>
                    <button onClick={() => toggleActive(svc.id)} style={{ width: 36, height: 20, borderRadius: 10, background: svc.active ? T.accent : T.border, border: "none", cursor: "pointer", position: "relative", transition: "background 0.2s" }}>
                      <span style={{ position: "absolute", top: 2, left: svc.active ? 18 : 2, width: 16, height: 16, borderRadius: "50%", background: "white", transition: "left 0.2s" }} />
                    </button>
                  </td>
                  <td style={{ padding: "11px 12px" }}><button onClick={() => openEdit(svc)} style={{ fontSize: 12, color: T.accent, background: "none", border: "none", cursor: "pointer", fontFamily: "inherit" }}>Edit</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ROOT APP
// ═══════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [page,          setPage]          = useState("dashboard");
  const [clients,       setClients]       = useState(INIT_CLIENTS);
  const [appointments,  setAppointments]  = useState(INIT_APPTS);
  const [charts,        setCharts]        = useState(INIT_CHARTS);
  const [inventory,     setInventory]     = useState(INIT_INVENTORY);
  const [services,      setServices]      = useState(INIT_SERVICES);
  const [receipts,      setReceipts]      = useState(INIT_RECEIPTS);
  const [settings,      setSettings]      = useState(INIT_SETTINGS);
  const [checkoutAppt,  setCheckoutAppt]  = useState(null);

  const openCheckout = useCallback((appt) => { setCheckoutAppt(appt); setPage("checkout"); }, []);

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column", background: T.bg, fontFamily: "'DM Sans','Helvetica Neue',sans-serif", color: T.text, overflow: "hidden" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=DM+Serif+Display:ital@0;1&display=swap'); *{box-sizing:border-box;} body{margin:0;} [draggable="true"]{cursor:grab;} [draggable="true"]:active{cursor:grabbing;}`}</style>
      <TopNav page={page} setPage={setPage} />
      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        {page === "dashboard" && <Dashboard clients={clients} appointments={appointments} inventory={inventory} setPage={setPage} receipts={receipts} settings={settings} />}
        {page === "calendar"  && <Calendar  clients={clients} appointments={appointments} setAppointments={setAppointments} openCheckout={openCheckout} services={services} setClients={setClients} />}
        {page === "clients"   && <Clients   clients={clients} setClients={setClients} appointments={appointments} charts={charts} receipts={receipts} />}
        {page === "charts"    && <Charting  clients={clients} charts={charts} setCharts={setCharts} />}
        {page === "inventory" && <Inventory inventory={inventory} setInventory={setInventory} />}
        {page === "checkout"  && <Checkout  clients={clients} appointments={appointments} inventory={inventory} setInventory={setInventory} setAppointments={setAppointments} prefillAppt={checkoutAppt} clearPrefill={() => setCheckoutAppt(null)} setReceipts={setReceipts} />}
        {page === "settings"  && <Settings  settings={settings} setSettings={setSettings} services={services} setServices={setServices} />}
      </div>
    </div>
  );
}
