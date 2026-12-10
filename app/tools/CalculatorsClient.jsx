"use client";

import { useState } from "react";
import Link from "next/link";

function fmtMoney(n) {
  return "$" + Math.round(n || 0).toLocaleString("en-US");
}

function StatCard({ label, value, sub, highlight = false, tone = "default" }) {
  const valueClass =
    tone === "money"
      ? "calc-stat__value calc-stat__value--money"
      : tone === "loss"
        ? "calc-stat__value calc-stat__value--loss"
        : "calc-stat__value";

  return (
    <div className={`calc-stat ${highlight ? "calc-stat--highlight" : ""}`}>
      <div className="calc-stat__label">{label}</div>
      <div className={valueClass}>{value}</div>
      {sub ? <div className="calc-stat__sub">{sub}</div> : null}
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

  const liftShowCash = safeBooked * 0.05 * (trueCloseRate / 100) * safeAvgCash;
  const liftCloseCash = safeShows * 0.05 * safeAvgCash;

  return (
    <div className="calc-panel">
      <div className="calc-panel__bar">
        <span className="calc-panel__status">
          <span className="live-dot" aria-hidden="true" />
          Live Show &amp; Close Model
        </span>
        <span className="calc-panel__badge">2026 Benchmarks</span>
      </div>

      <div className="calc-inputs">
        <div>
          <label className="calc-field__label" htmlFor="calc-booked">
            Booked Calls (Monthly)
          </label>
          <input
            id="calc-booked"
            type="number"
            min="1"
            value={booked}
            onChange={(e) => setBooked(e.target.value)}
            className="calc-field__input"
          />
        </div>
        <div>
          <label className="calc-field__label" htmlFor="calc-shows">
            Held Calls / Shows
          </label>
          <input
            id="calc-shows"
            type="number"
            min="0"
            value={shows}
            onChange={(e) => setShows(e.target.value)}
            className="calc-field__input"
          />
        </div>
        <div>
          <label className="calc-field__label" htmlFor="calc-closes">
            Confirmed Paid Closes
          </label>
          <input
            id="calc-closes"
            type="number"
            min="0"
            value={closes}
            onChange={(e) => setCloses(e.target.value)}
            className="calc-field__input"
          />
        </div>
        <div>
          <label className="calc-field__label" htmlFor="calc-avgcash">
            Avg Cash Collected / Close ($)
          </label>
          <input
            id="calc-avgcash"
            type="number"
            min="0"
            step="250"
            value={avgCash}
            onChange={(e) => setAvgCash(e.target.value)}
            className="calc-field__input"
          />
        </div>
      </div>

      <div className="calc-stats">
        <StatCard
          label="Show Rate"
          value={`${showRate.toFixed(1)}%`}
          sub={showRate >= 54.1 ? "Above 2026 median (54.1%)" : "Below 2026 median (54.1%)"}
          tone={showRate >= 54.1 ? "money" : "loss"}
        />
        <StatCard
          label="True Close Rate"
          value={`${trueCloseRate.toFixed(1)}%`}
          sub="Payments ÷ held shows (median: 23.4%)"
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
          sub="2026 median: $1,234 · P75: $2,155"
          tone="money"
        />
        <StatCard
          label="Cash Per Booked Call"
          value={fmtMoney(cashPerBooked)}
          sub={`Total collected: ${fmtMoney(totalCash)}/mo`}
          tone="money"
        />
      </div>

      <div className="calc-callout">
        <p>
          <strong>Impact of a +5 point improvement:</strong> Lifting show rate by +5 points adds{" "}
          <strong>{fmtMoney(liftShowCash)}/mo</strong> ({fmtMoney(liftShowCash * 12)}/yr). Lifting true close rate by +5 points adds{" "}
          <strong>{fmtMoney(liftCloseCash)}/mo</strong> ({fmtMoney(liftCloseCash * 12)}/yr) on the exact same ad spend.{" "}
          <Link href="/demo">Track these automatically in RevPhlo &rarr;</Link>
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
    <div className="calc-panel">
      <div className="calc-panel__bar">
        <span className="calc-panel__status">
          <span className="live-dot" aria-hidden="true" />
          Collected-Cash Payout Model
        </span>
        <span className="calc-panel__badge">Closer + Setter Splits</span>
      </div>

      <div className="calc-inputs">
        <div>
          <label className="calc-field__label" htmlFor="comm-contracted">
            Monthly Contracted Sales ($)
          </label>
          <input
            id="comm-contracted"
            type="number"
            min="0"
            step="5000"
            value={contracted}
            onChange={(e) => setContracted(e.target.value)}
            className="calc-field__input"
          />
        </div>
        <div>
          <label className="calc-field__label" htmlFor="comm-pif">
            Pay-in-Full Share (%)
          </label>
          <input
            id="comm-pif"
            type="number"
            min="0"
            max="100"
            value={pifPct}
            onChange={(e) => setPifPct(e.target.value)}
            className="calc-field__input"
          />
        </div>
        <div>
          <label className="calc-field__label" htmlFor="comm-dep">
            Split-Pay Initial Deposit (%)
          </label>
          <input
            id="comm-dep"
            type="number"
            min="0"
            max="100"
            value={depositPct}
            onChange={(e) => setDepositPct(e.target.value)}
            className="calc-field__input"
          />
        </div>
        <div>
          <label className="calc-field__label" htmlFor="comm-loss">
            Failed Rebill + Refund Rate (%)
          </label>
          <input
            id="comm-loss"
            type="number"
            min="0"
            max="100"
            value={defaultRefundPct}
            onChange={(e) => setDefaultRefundPct(e.target.value)}
            className="calc-field__input"
          />
        </div>
        <div>
          <label className="calc-field__label" htmlFor="comm-closer">
            Closer Commission (%)
          </label>
          <input
            id="comm-closer"
            type="number"
            min="0"
            max="50"
            step="0.5"
            value={closerPct}
            onChange={(e) => setCloserPct(e.target.value)}
            className="calc-field__input"
          />
        </div>
        <div>
          <label className="calc-field__label" htmlFor="comm-setter">
            Setter Commission (%)
          </label>
          <input
            id="comm-setter"
            type="number"
            min="0"
            max="50"
            step="0.5"
            value={setterPct}
            onChange={(e) => setSetterPct(e.target.value)}
            className="calc-field__input"
          />
        </div>
      </div>

      <div className="calc-stats">
        <StatCard label="Initial Cash Collected" value={fmtMoney(initialCash)} sub="Day-1 cash hitting your processor" />
        <StatCard
          label="Net Collected Revenue"
          value={fmtMoney(netCollected)}
          sub={`After ${defaultRefundPct}% defaults & refunds`}
          tone="money"
        />
        <StatCard
          label="Payout on Signed Deals"
          value={fmtMoney(payoutOnSigned)}
          sub="High risk — pays on phantom cash"
          tone="loss"
        />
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
          tone="money"
        />
      </div>

      <div className="calc-callout">
        <p>
          <strong>Why spreadsheets miss this:</strong> Paying commissions from CRM &ldquo;Closed Won&rdquo; instead of matched payment processor cash leaks{" "}
          <strong>{fmtMoney(overpaymentAvoided)}/month</strong> on failed rebills and refunds.{" "}
          <Link href="/features/stripe-payment-matching">Automate payment matching in RevPhlo &rarr;</Link>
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

  const targetContact = Math.max(cPct, 0.85);
  const uncalledLeadLeak = safeLeads * (targetContact - cPct) * bPct * sPct * clPct * cash;

  const targetShow = Math.max(sPct, 0.67);
  const noShowLeak = bookedCalls * (targetShow - sPct) * clPct * cash;

  const eodHoursMonth = (reps * mins * 22) / 60;
  const totalRecoverable = uncalledLeadLeak + noShowLeak;

  return (
    <div className="calc-panel">
      <div className="calc-panel__bar">
        <span className="calc-panel__status">
          <span className="live-dot" aria-hidden="true" />
          Pipeline Leak Diagnostic
        </span>
        <span className="calc-panel__badge">2026 Floor Medians</span>
      </div>

      <div className="calc-inputs">
        <div>
          <label className="calc-field__label" htmlFor="leak-leads">
            Monthly Inbound Leads
          </label>
          <input
            id="leak-leads"
            type="number"
            min="0"
            value={leads}
            onChange={(e) => setLeads(e.target.value)}
            className="calc-field__input"
          />
        </div>
        <div>
          <label className="calc-field__label" htmlFor="leak-called">
            % of Leads Called (Avg: 59%)
          </label>
          <input
            id="leak-called"
            type="number"
            min="0"
            max="100"
            value={calledPct}
            onChange={(e) => setCalledPct(e.target.value)}
            className="calc-field__input"
          />
        </div>
        <div>
          <label className="calc-field__label" htmlFor="leak-book">
            Contact-to-Booked Rate (%)
          </label>
          <input
            id="leak-book"
            type="number"
            min="0"
            max="100"
            value={bookPct}
            onChange={(e) => setBookPct(e.target.value)}
            className="calc-field__input"
          />
        </div>
        <div>
          <label className="calc-field__label" htmlFor="leak-show">
            Show Rate % (Median: 54%)
          </label>
          <input
            id="leak-show"
            type="number"
            min="0"
            max="100"
            value={showPct}
            onChange={(e) => setShowPct(e.target.value)}
            className="calc-field__input"
          />
        </div>
        <div>
          <label className="calc-field__label" htmlFor="leak-close">
            True Close Rate % (Median: 23%)
          </label>
          <input
            id="leak-close"
            type="number"
            min="0"
            max="100"
            value={closePct}
            onChange={(e) => setClosePct(e.target.value)}
            className="calc-field__input"
          />
        </div>
        <div>
          <label className="calc-field__label" htmlFor="leak-cash">
            Avg Cash Collected / Deal ($)
          </label>
          <input
            id="leak-cash"
            type="number"
            min="0"
            step="250"
            value={dealCash}
            onChange={(e) => setDealCash(e.target.value)}
            className="calc-field__input"
          />
        </div>
        <div>
          <label className="calc-field__label" htmlFor="leak-reps">
            Active Sales Closers
          </label>
          <input
            id="leak-reps"
            type="number"
            min="1"
            value={closers}
            onChange={(e) => setClosers(e.target.value)}
            className="calc-field__input"
          />
        </div>
        <div>
          <label className="calc-field__label" htmlFor="leak-eod">
            Daily Manual EOD Mins / Rep
          </label>
          <input
            id="leak-eod"
            type="number"
            min="0"
            value={eodMins}
            onChange={(e) => setEodMins(e.target.value)}
            className="calc-field__input"
          />
        </div>
      </div>

      <div className="calc-stats">
        <StatCard label="Current Monthly Cash" value={fmtMoney(currentCash)} sub={`${Math.round(heldCalls)} held calls / mo`} />
        <StatCard label="Uncalled Lead Leak" value={fmtMoney(uncalledLeadLeak)} sub="Closing contact gap to 85%" tone="loss" />
        <StatCard label="No-Show Revenue Leak" value={fmtMoney(noShowLeak)} sub="Lifting show rate to 67% (P75)" tone="loss" />
        <StatCard
          label="Total Recoverable Cash"
          value={`${fmtMoney(totalRecoverable)}/mo`}
          sub={`${fmtMoney(totalRecoverable * 12)}/yr before buying 1 more lead`}
          highlight
          tone="money"
        />
        <StatCard
          label="Manual EOD Time Burned"
          value={`${Math.round(eodHoursMonth)} hrs/mo`}
          sub={`≈ ${Math.round((eodHoursMonth * 60) / 40)} lost 40-min sales calls`}
        />
      </div>

      <div className="calc-callout">
        <p>
          <strong>Before buying more leads:</strong> Your floor has roughly{" "}
          <strong>{fmtMoney(totalRecoverable)}/month</strong> sitting inside leads and booked calls you already paid for.{" "}
          <Link href="/#book">Book a 20-minute pipeline diagnostic &rarr;</Link>
        </p>
      </div>
    </div>
  );
}
