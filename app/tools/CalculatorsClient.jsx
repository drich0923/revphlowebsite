"use client";

import { useState } from "react";
import Link from "next/link";

const box = {
  background: "#FFFFFF",
  border: "1px solid #E5E7EB",
  borderRadius: 16,
  padding: "28px 28px",
  margin: "24px 0 36px",
  boxShadow: "0 4px 18px rgba(15,17,23,0.04)",
};

const grid2 = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: 18,
  marginBottom: 24,
};

const labelStyle = {
  display: "block",
  fontSize: 13,
  fontWeight: 600,
  color: "#374151",
  marginBottom: 6,
};

const inputStyle = {
  width: "100%",
  padding: "10px 12px",
  borderRadius: 10,
  border: "1px solid #D1D5DB",
  fontSize: 15,
  color: "#111827",
  background: "#F9FAFB",
  boxSizing: "border-box",
};

const statGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
  gap: 14,
  marginTop: 18,
};

function fmtMoney(n) {
  return "$" + Math.round(n || 0).toLocaleString("en-US");
}

function StatCard({ label, value, sub, highlight = false }) {
  return (
    <div
      style={{
        background: highlight ? "#0F1117" : "#F8FAFC",
        color: highlight ? "#FFFFFF" : "#111827",
        border: highlight ? "1px solid #1E293B" : "1px solid #E5E7EB",
        borderRadius: 12,
        padding: "16px 16px",
      }}
    >
      <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, color: highlight ? "#93C5FD" : "#6B7280", marginBottom: 6 }}>
        {label}
      </div>
      <div style={{ fontFamily: "var(--font-dm-serif), Georgia, serif", fontSize: 28, lineHeight: 1.1 }}>
        {value}
      </div>
      {sub ? (
        <div style={{ fontSize: 12.5, color: highlight ? "#CBD5E1" : "#6B7280", marginTop: 6, lineHeight: 1.4 }}>
          {sub}
        </div>
      ) : null}
    </div>
  );
}

export function CloseRateCalculator() {
  const [booked, setBooked] = useState(120);
  const [shows, setShows] = useState(68);
  const [closes, setCloses] = useState(16);
  const [avgCash, setAvgCash] = useState(6500);

  const safeBooked = Math.max(1, Number(booked) || 0);
  const safeShows = Math.min(safeBooked, Math.max(0, Number(shows) || 0));
  const safeCloses = Math.min(safeShows, Math.max(0, Number(closes) || 0));
  const safeAvgCash = Math.max(0, Number(avgCash) || 0);

  const showRate = (safeShows / safeBooked) * 100;
  const trueCloseRate = safeShows > 0 ? (safeCloses / safeShows) * 100 : 0;
  const bookedToClose = (safeCloses / safeBooked) * 100;
  const totalCash = safeCloses * safeAvgCash;
  const cashPerShow = safeShows > 0 ? totalCash / safeShows : 0;
  const cashPerBooked = totalCash / safeBooked;

  // Lift scenarios (+5 pts show rate OR +5 pts close rate)
  const liftShowCash = safeBooked * 0.05 * (trueCloseRate / 100) * safeAvgCash;
  const liftCloseCash = safeShows * 0.05 * safeAvgCash;

  return (
    <div style={box}>
      <div style={grid2}>
        <div>
          <label style={labelStyle} htmlFor="calc-booked">Booked Calls (Monthly)</label>
          <input id="calc-booked" type="number" min="1" value={booked} onChange={(e) => setBooked(e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle} htmlFor="calc-shows">Held Calls / Shows</label>
          <input id="calc-shows" type="number" min="0" value={shows} onChange={(e) => setShows(e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle} htmlFor="calc-closes">Confirmed Paid Closes</label>
          <input id="calc-closes" type="number" min="0" value={closes} onChange={(e) => setCloses(e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle} htmlFor="calc-avgcash">Avg Cash Collected / Close ($)</label>
          <input id="calc-avgcash" type="number" min="0" step="250" value={avgCash} onChange={(e) => setAvgCash(e.target.value)} style={inputStyle} />
        </div>
      </div>

      <div style={statGrid}>
        <StatCard
          label="Show Rate"
          value={`${showRate.toFixed(1)}%`}
          sub={showRate >= 54.1 ? "Above 2026 median (54.1%)" : "Below 2026 median (54.1%)"}
        />
        <StatCard
          label="True Close Rate"
          value={`${trueCloseRate.toFixed(1)}%`}
          sub={`Payments ÷ held shows (2026 median: 23.4%)`}
          highlight
        />
        <StatCard
          label="Booked-to-Close"
          value={`${bookedToClose.toFixed(1)}%`}
          sub="What blended CRM reports distort"
        />
        <StatCard
          label="Cash Per Show"
          value={fmtMoney(cashPerShow)}
          sub={`2026 median: $1,234 · P75: $2,155`}
        />
        <StatCard
          label="Cash Per Booked Call"
          value={fmtMoney(cashPerBooked)}
          sub={`Total collected: ${fmtMoney(totalCash)}/mo`}
        />
      </div>

      <div style={{ marginTop: 22, padding: "18px 20px", borderRadius: 12, background: "rgba(51,97,255,0.06)", border: "1px solid rgba(51,97,255,0.16)" }}>
        <p style={{ margin: 0, fontSize: 14.5, color: "#111827", lineHeight: 1.6 }}>
          <strong>Impact of a +5 point improvement:</strong> Lifting show rate by +5 points adds{" "}
          <strong>{fmtMoney(liftShowCash)}/mo</strong> ({fmtMoney(liftShowCash * 12)}/yr). Lifting true close rate by +5 points adds{" "}
          <strong>{fmtMoney(liftCloseCash)}/mo</strong> ({fmtMoney(liftCloseCash * 12)}/yr) on the exact same ad spend.{" "}
          <Link href="/demo" style={{ color: "#3361FF", fontWeight: 600 }}>Track these automatically in RevPhlo &rarr;</Link>
        </p>
      </div>
    </div>
  );
}

export function CommissionCalculator() {
  const [contracted, setContracted] = useState(250000);
  const [pifPct, setPifPct] = useState(45);
  const [depositPct, setDepositPct] = useState(35);
  const [defaultRefundPct, setDefaultRefundPct] = useState(14);
  const [closerPct, setCloserPct] = useState(10);
  const [setterPct, setSetterPct] = useState(5);

  const safeContracted = Math.max(0, Number(contracted) || 0);
  const pifShare = Math.min(100, Math.max(0, Number(pifPct) || 0)) / 100;
  const depShare = Math.min(100, Math.max(0, Number(depositPct) || 0)) / 100;
  const lossShare = Math.min(100, Math.max(0, Number(defaultRefundPct) || 0)) / 100;
  const cRate = Math.max(0, Number(closerPct) || 0) / 100;
  const sRate = Math.max(0, Number(setterPct) || 0) / 100;

  const pifCash = safeContracted * pifShare;
  const splitContracted = safeContracted * (1 - pifShare);
  const initialCash = pifCash + splitContracted * depShare;
  const netCollected = safeContracted * (1 - lossShare);

  const payoutOnSigned = safeContracted * (cRate + sRate);
  const payoutOnInitialCash = initialCash * (cRate + sRate);
  const payoutOnNetCollected = netCollected * (cRate + sRate);
  const overpaymentAvoided = Math.max(0, payoutOnSigned - payoutOnNetCollected);

  return (
    <div style={box}>
      <div style={grid2}>
        <div>
          <label style={labelStyle} htmlFor="comm-contracted">Monthly Contracted Sales ($)</label>
          <input id="comm-contracted" type="number" min="0" step="5000" value={contracted} onChange={(e) => setContracted(e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle} htmlFor="comm-pif">Pay-in-Full Share (%)</label>
          <input id="comm-pif" type="number" min="0" max="100" value={pifPct} onChange={(e) => setPifPct(e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle} htmlFor="comm-dep">Split-Pay Initial Deposit (%)</label>
          <input id="comm-dep" type="number" min="0" max="100" value={depositPct} onChange={(e) => setDepositPct(e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle} htmlFor="comm-loss">Failed Rebill + Refund Rate (%)</label>
          <input id="comm-loss" type="number" min="0" max="100" value={defaultRefundPct} onChange={(e) => setDefaultRefundPct(e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle} htmlFor="comm-closer">Closer Commission (%)</label>
          <input id="comm-closer" type="number" min="0" max="50" step="0.5" value={closerPct} onChange={(e) => setCloserPct(e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle} htmlFor="comm-setter">Setter Commission (%)</label>
          <input id="comm-setter" type="number" min="0" max="50" step="0.5" value={setterPct} onChange={(e) => setSetterPct(e.target.value)} style={inputStyle} />
        </div>
      </div>

      <div style={statGrid}>
        <StatCard label="Initial Cash Collected" value={fmtMoney(initialCash)} sub="Day-1 cash hitting Stripe / Whop" />
        <StatCard label="Net Collected Revenue" value={fmtMoney(netCollected)} sub={`After ${defaultRefundPct}% defaults & refunds`} />
        <StatCard label="Payout on Signed Deals" value={fmtMoney(payoutOnSigned)} sub="High risk — pays on phantom cash" />
        <StatCard
          label="Payout on Net Cash"
          value={fmtMoney(payoutOnNetCollected)}
          sub={`Day-1 cash payout: ${fmtMoney(payoutOnInitialCash)}`}
          highlight
        />
        <StatCard
          label="Overpayment Avoided"
          value={fmtMoney(overpaymentAvoided)}
          sub={`${fmtMoney(overpaymentAvoided * 12)}/yr saved vs. signed-deal comp`}
        />
      </div>

      <div style={{ marginTop: 22, padding: "18px 20px", borderRadius: 12, background: "rgba(51,97,255,0.06)", border: "1px solid rgba(51,97,255,0.16)" }}>
        <p style={{ margin: 0, fontSize: 14.5, color: "#111827", lineHeight: 1.6 }}>
          <strong>Why spreadsheets miss this:</strong> Paying commissions from CRM &ldquo;Closed Won&rdquo; instead of matched Stripe, Whop, or Fanbasis cash leaks{" "}
          <strong>{fmtMoney(overpaymentAvoided)}/month</strong> on failed rebills and refunds.{" "}
          <Link href="/features/stripe-payment-matching" style={{ color: "#3361FF", fontWeight: 600 }}>Automate payment matching in RevPhlo &rarr;</Link>
        </p>
      </div>
    </div>
  );
}

export function FunnelLeakCalculator() {
  const [leads, setLeads] = useState(400);
  const [calledPct, setCalledPct] = useState(59);
  const [bookPct, setBookPct] = useState(28);
  const [showPct, setShowPct] = useState(54);
  const [closePct, setClosePct] = useState(23);
  const [dealCash, setDealCash] = useState(6900);
  const [closers, setClosers] = useState(5);
  const [eodMins, setEodMins] = useState(30);

  const safeLeads = Math.max(0, Number(leads) || 0);
  const cPct = Math.min(100, Math.max(0, Number(calledPct) || 0)) / 100;
  const bPct = Math.min(100, Math.max(0, Number(bookPct) || 0)) / 100;
  const sPct = Math.min(100, Math.max(0, Number(showPct) || 0)) / 100;
  const clPct = Math.min(100, Math.max(0, Number(closePct) || 0)) / 100;
  const cash = Math.max(0, Number(dealCash) || 0);
  const reps = Math.max(1, Number(closers) || 1);
  const mins = Math.max(0, Number(eodMins) || 0);

  const calledLeads = safeLeads * cPct;
  const bookedCalls = calledLeads * bPct;
  const heldCalls = bookedCalls * sPct;
  const currentCash = heldCalls * clPct * cash;

  // Leak 1: Lifting lead contact coverage from current to 85%
  const targetContact = Math.max(cPct, 0.85);
  const uncalledLeadLeak = safeLeads * (targetContact - cPct) * bPct * sPct * clPct * cash;

  // Leak 2: Lifting show rate toward top-quartile 67%
  const targetShow = Math.max(sPct, 0.67);
  const noShowLeak = bookedCalls * (targetShow - sPct) * clPct * cash;

  // Leak 3: Monthly rep hours burned on manual EOD reporting (22 selling days)
  const eodHoursMonth = (reps * mins * 22) / 60;
  const totalRecoverable = uncalledLeadLeak + noShowLeak;

  return (
    <div style={box}>
      <div style={grid2}>
        <div>
          <label style={labelStyle} htmlFor="leak-leads">Monthly Inbound Leads</label>
          <input id="leak-leads" type="number" min="0" value={leads} onChange={(e) => setLeads(e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle} htmlFor="leak-called">% of Leads Called (2026 avg: 59%)</label>
          <input id="leak-called" type="number" min="0" max="100" value={calledPct} onChange={(e) => setCalledPct(e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle} htmlFor="leak-book">Contact-to-Booked Rate (%)</label>
          <input id="leak-book" type="number" min="0" max="100" value={bookPct} onChange={(e) => setBookPct(e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle} htmlFor="leak-show">Show Rate (%, 2026 median: 54%)</label>
          <input id="leak-show" type="number" min="0" max="100" value={showPct} onChange={(e) => setShowPct(e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle} htmlFor="leak-close">True Close Rate (%, 2026 median: 23%)</label>
          <input id="leak-close" type="number" min="0" max="100" value={closePct} onChange={(e) => setClosePct(e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle} htmlFor="leak-cash">Avg Cash Collected / Deal ($)</label>
          <input id="leak-cash" type="number" min="0" step="250" value={dealCash} onChange={(e) => setDealCash(e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle} htmlFor="leak-reps">Active Sales Closers</label>
          <input id="leak-reps" type="number" min="1" value={closers} onChange={(e) => setClosers(e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle} htmlFor="leak-eod">Daily Manual EOD Mins / Rep</label>
          <input id="leak-eod" type="number" min="0" value={eodMins} onChange={(e) => setEodMins(e.target.value)} style={inputStyle} />
        </div>
      </div>

      <div style={statGrid}>
        <StatCard label="Current Monthly Cash" value={fmtMoney(currentCash)} sub={`${Math.round(heldCalls)} held calls / mo`} />
        <StatCard label="Uncalled Lead Leak" value={fmtMoney(uncalledLeadLeak)} sub="Closing contact gap to 85%" />
        <StatCard label="No-Show Revenue Leak" value={fmtMoney(noShowLeak)} sub="Lifting show rate to 67% (P75)" />
        <StatCard
          label="Total Recoverable Cash"
          value={`${fmtMoney(totalRecoverable)}/mo`}
          sub={`${fmtMoney(totalRecoverable * 12)}/yr before buying 1 more lead`}
          highlight
        />
        <StatCard
          label="Manual EOD Time Burned"
          value={`${Math.round(eodHoursMonth)} hrs/mo`}
          sub={`≈ ${Math.round((eodHoursMonth * 60) / 40)} lost 40-min sales calls`}
        />
      </div>

      <div style={{ marginTop: 22, padding: "18px 20px", borderRadius: 12, background: "rgba(51,97,255,0.06)", border: "1px solid rgba(51,97,255,0.16)" }}>
        <p style={{ margin: 0, fontSize: 14.5, color: "#111827", lineHeight: 1.6 }}>
          <strong>Before buying more leads:</strong> Your floor has roughly{" "}
          <strong>{fmtMoney(totalRecoverable)}/month</strong> sitting inside leads and booked calls you already paid for.{" "}
          <Link href="/#book" style={{ color: "#3361FF", fontWeight: 600 }}>Book a 20-minute pipeline diagnostic &rarr;</Link>
        </p>
      </div>
    </div>
  );
}
