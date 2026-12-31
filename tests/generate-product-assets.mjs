/* global console */
import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const OUT_ROOT = path.resolve('public/images/products');

const BASE_STYLES = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: #F8F9FC;
    color: #121826;
    -webkit-font-smoothing: antialiased;
  }
  .badge-concept {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 4px 10px; border-radius: 6px;
    background: #F3F1F8; color: #6254A4;
    font-size: 11px; font-weight: 600; letter-spacing: 0.04em;
    border: 1px solid #E4E6ED;
  }
  .card {
    background: #FFFFFF;
    border: 1px solid #E4E6ED;
    border-radius: 12px;
  }
`;

function gymDesktopHtml() {
  return `<!doctype html><html><head><style>${BASE_STYLES}
    body { width: 1440px; height: 900px; overflow: hidden; background: #F8F9FC; display: grid; grid-template-columns: 240px 1fr; }
    .sidebar { background: #121826; color: #FFFFFF; padding: 28px 20px; display: flex; flex-direction: column; justify-content: space-between; }
    .brand { font-size: 17px; font-weight: 700; letter-spacing: -0.02em; margin-bottom: 28px; display: flex; align-items: center; gap: 10px; }
    .brand-dot { width: 10px; height: 10px; border-radius: 3px; background: #6254A4; }
    .nav-item { padding: 10px 12px; border-radius: 8px; font-size: 13px; color: #98A2B3; margin-bottom: 4px; font-weight: 500; }
    .nav-item.active { background: #1E2538; color: #FFFFFF; border-left: 3px solid #6254A4; }
    .main { padding: 28px 34px; display: flex; flex-direction: column; gap: 20px; }
    .topbar { display: flex; justify-content: space-between; align-items: center; }
    .title { font-size: 22px; font-weight: 700; color: #121826; }
    .sub { font-size: 13px; color: #667085; margin-top: 2px; }
    .kpis { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
    .kpi { padding: 18px 20px; }
    .kpi-label { font-size: 12px; color: #667085; font-weight: 500; }
    .kpi-val { font-size: 26px; font-weight: 700; color: #121826; margin-top: 6px; }
    .kpi-note { font-size: 11px; color: #027A48; margin-top: 4px; font-weight: 600; }
    .kpi-note.warn { color: #B54708; }
    .grid2 { display: grid; grid-template-columns: 1.35fr 1fr; gap: 18px; flex: 1; }
    .panel { padding: 20px; display: flex; flex-direction: column; justify-content: space-between; }
    .panel-title { font-size: 15px; font-weight: 600; color: #121826; margin-bottom: 14px; display: flex; justify-content: space-between; align-items: center; }
    .bars { display: flex; align-items: flex-end; gap: 16px; height: 220px; padding: 12px 8px 0; border-bottom: 1px solid #E4E6ED; }
    .bar-col { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 8px; height: 100%; justify-content: flex-end; }
    .bar { width: 100%; border-radius: 6px 6px 0 0; background: #E4E6ED; }
    .bar.hi { background: #6254A4; }
    .bar-lbl { font-size: 11px; color: #667085; padding-bottom: 8px; }
    .row { display: flex; justify-content: space-between; align-items: center; padding: 11px 0; border-bottom: 1px solid #EEF1F5; font-size: 13px; }
    .row:last-child { border-bottom: none; }
    .pill { padding: 3px 9px; border-radius: 999px; font-size: 11px; font-weight: 600; }
    .pill-ok { background: #ECFDF3; color: #027A48; }
    .pill-due { background: #FFFAEB; color: #B54708; }
    .pill-exp { background: #FEF3F2; color: #B42318; }
  </style></head><body>
    <aside class="sidebar">
      <div>
        <div class="brand"><span class="brand-dot"></span><span>FitPulse Studio</span></div>
        <div class="nav-item active">Overview</div>
        <div class="nav-item">Members</div>
        <div class="nav-item">Attendance</div>
        <div class="nav-item">Renewals</div>
        <div class="nav-item">Payments &amp; Dues</div>
        <div class="nav-item">Revenue Reports</div>
      </div>
      <div style="font-size:11px;color:#667085;">Sample Workspace • Concept Preview</div>
    </aside>
    <main class="main">
      <div class="topbar">
        <div>
          <div class="title">Membership &amp; Fitness Operations</div>
          <div class="sub">Centralised daily overview • Fictional demonstration data</div>
        </div>
        <span class="badge-concept">Concept Preview</span>
      </div>
      <div class="kpis">
        <div class="card kpi"><div class="kpi-label">Active Memberships</div><div class="kpi-val">248</div><div class="kpi-note">+14 renewals this week</div></div>
        <div class="card kpi"><div class="kpi-label">Upcoming Renewals (7d)</div><div class="kpi-val">18</div><div class="kpi-note warn">Reminders scheduled</div></div>
        <div class="card kpi"><div class="kpi-label">Today&apos;s Check-ins</div><div class="kpi-val">96</div><div class="kpi-note">Morning &amp; evening batches</div></div>
        <div class="card kpi"><div class="kpi-label">Outstanding Dues</div><div class="kpi-val">₹14,500</div><div class="kpi-note warn">6 pending balances</div></div>
      </div>
      <div class="grid2">
        <div class="card panel">
          <div class="panel-title"><span>Weekly Attendance Trend</span><span style="font-size:12px;color:#667085;">Check-ins / Day</span></div>
          <div class="bars">
            <div class="bar-col"><div class="bar" style="height:58%"></div><span class="bar-lbl">Mon</span></div>
            <div class="bar-col"><div class="bar" style="height:72%"></div><span class="bar-lbl">Tue</span></div>
            <div class="bar-col"><div class="bar" style="height:64%"></div><span class="bar-lbl">Wed</span></div>
            <div class="bar-col"><div class="bar" style="height:82%"></div><span class="bar-lbl">Thu</span></div>
            <div class="bar-col"><div class="bar" style="height:76%"></div><span class="bar-lbl">Fri</span></div>
            <div class="bar-col"><div class="bar hi" style="height:92%"></div><span class="bar-lbl">Sat</span></div>
            <div class="bar-col"><div class="bar" style="height:44%"></div><span class="bar-lbl">Sun</span></div>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:12px;color:#667085;padding-top:12px;">
            <span>Peak Hours: 6:00 AM – 8:30 AM</span><span>Sample Attendance Log</span>
          </div>
        </div>
        <div class="card panel">
          <div class="panel-title"><span>Recent Member Activity &amp; Renewals</span><span style="font-size:12px;color:#6254A4;">Live Log</span></div>
          <div>
            <div class="row"><div><strong>Rahul Menon</strong><div style="font-size:11px;color:#667085;">Quarterly Plan • Checked in 06:45 AM</div></div><span class="pill pill-ok">Active</span></div>
            <div class="row"><div><strong>Ananya Nair</strong><div style="font-size:11px;color:#667085;">Monthly Plan • Expires in 3 days</div></div><span class="pill pill-due">Renewal Due</span></div>
            <div class="row"><div><strong>Karthik Varma</strong><div style="font-size:11px;color:#667085;">Personal Training • ₹2,500 due</div></div><span class="pill pill-due">Balance</span></div>
            <div class="row"><div><strong>Meera Thomas</strong><div style="font-size:11px;color:#667085;">Annual Fitness • Paid ₹12,000</div></div><span class="pill pill-ok">Paid</span></div>
            <div class="row"><div><strong>Deepak Raj</strong><div style="font-size:11px;color:#667085;">Boxing Club • Renewal overdue</div></div><span class="pill pill-exp">Expired</span></div>
          </div>
        </div>
      </div>
    </main>
  </body></html>`;
}

function gymMobileHtml() {
  return `<!doctype html><html><head><style>${BASE_STYLES}
    body { width: 390px; height: 844px; overflow: hidden; background: #F8F9FC; padding: 24px 20px; display: flex; flex-direction: column; gap: 16px; }
    .hdr { display: flex; justify-content: space-between; align-items: center; }
    .hero-card { background: #121826; color: #FFFFFF; border-radius: 14px; padding: 20px; }
    .lbl { font-size: 11px; color: #D0D5DD; text-transform: uppercase; letter-spacing: 0.06em; }
    .name { font-size: 20px; font-weight: 700; margin-top: 6px; }
    .meta { font-size: 12px; color: #D0D5DD; margin-top: 4px; }
    .valid { margin-top: 14px; padding-top: 12px; border-top: 1px solid rgba(255,255,255,0.14); display: flex; justify-content: space-between; font-size: 12px; }
    .sec { padding: 16px; }
    .sec-t { font-size: 13px; font-weight: 700; margin-bottom: 10px; }
    .item { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #EEF1F5; font-size: 12px; }
    .item:last-child { border-bottom: none; }
  </style></head><body>
    <div class="hdr"><strong style="font-size:15px;">Member Pass</strong><span class="badge-concept">Concept Preview</span></div>
    <div class="hero-card">
      <div class="lbl">Active Membership</div>
      <div class="name">Rahul Menon</div>
      <div class="meta">Quarterly Strength &amp; Conditioning</div>
      <div class="valid"><span>Valid Until: 28 Feb</span><span style="color:#6EE7B7;font-weight:600;">Active</span></div>
    </div>
    <div class="card sec">
      <div class="sec-t">Recent Attendance</div>
      <div class="item"><span>Today • Morning Session</span><span style="color:#027A48;font-weight:600;">06:45 AM</span></div>
      <div class="item"><span>Yesterday • Cardio</span><span style="color:#667085;">07:05 AM</span></div>
      <div class="item"><span>28 Dec • Strength</span><span style="color:#667085;">06:50 AM</span></div>
    </div>
    <div class="card sec">
      <div class="sec-t">Renewal &amp; Payment Summary</div>
      <div class="item"><span>Plan Fee</span><strong>₹4,500 (Paid)</strong></div>
      <div class="item"><span>Outstanding Balance</span><strong style="color:#027A48;">₹0</strong></div>
      <div class="item"><span>Next Renewal</span><span>01 Mar</span></div>
    </div>
  </body></html>`;
}

function laundryDesktopHtml() {
  return `<!doctype html><html><head><style>${BASE_STYLES}
    body { width: 1440px; height: 900px; overflow: hidden; background: #F8F9FC; padding: 28px 34px; display: flex; flex-direction: column; gap: 20px; }
    .topbar { display: flex; justify-content: space-between; align-items: center; }
    .title { font-size: 22px; font-weight: 700; }
    .sub { font-size: 13px; color: #667085; margin-top: 2px; }
    .pipeline { display: grid; grid-template-columns: repeat(5, 1fr); gap: 14px; flex: 1; }
    .col { background: #EEF1F5; border-radius: 12px; padding: 14px; display: flex; flex-direction: column; gap: 12px; }
    .col-hdr { display: flex; justify-content: space-between; align-items: center; font-size: 13px; font-weight: 700; color: #121826; padding-bottom: 6px; }
    .cnt { background: #FFFFFF; border: 1px solid #E4E6ED; border-radius: 999px; padding: 2px 8px; font-size: 11px; }
    .ocard { background: #FFFFFF; border: 1px solid #E4E6ED; border-radius: 10px; padding: 14px; display: flex; flex-direction: column; gap: 8px; }
    .oid { font-size: 11px; font-weight: 700; color: #6254A4; }
    .ocust { font-size: 14px; font-weight: 600; color: #121826; }
    .oitems { font-size: 12px; color: #667085; }
    .ofoot { display: flex; justify-content: space-between; align-items: center; padding-top: 8px; border-top: 1px solid #EEF1F5; font-size: 11px; font-weight: 600; }
    .summary { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
    .scard { padding: 14px 18px; display: flex; justify-content: space-between; align-items: center; }
  </style></head><body>
    <div class="topbar">
      <div><div class="title">CleanWave Laundry — Order &amp; Garment Pipeline</div><div class="sub">From collection to delivery • Fictional demonstration data</div></div>
      <span class="badge-concept">Concept Preview</span>
    </div>
    <div class="summary">
      <div class="card scard"><span style="font-size:12px;color:#667085;">Active Orders</span><strong style="font-size:20px;">34</strong></div>
      <div class="card scard"><span style="font-size:12px;color:#667085;">Garments in Process</span><strong style="font-size:20px;">182</strong></div>
      <div class="card scard"><span style="font-size:12px;color:#667085;">Ready for Pickup</span><strong style="font-size:20px;color:#027A48;">11</strong></div>
      <div class="card scard"><span style="font-size:12px;color:#667085;">Pending Balances</span><strong style="font-size:20px;color:#B54708;">₹3,850</strong></div>
    </div>
    <div class="pipeline">
      <div class="col">
        <div class="col-hdr"><span>Collection</span><span class="cnt">2</span></div>
        <div class="ocard"><span class="oid">#LD-204</span><div class="ocust">Arjun Krishnan</div><div class="oitems">8 Shirts, 4 Trousers • Wash &amp; Fold</div><div class="ofoot"><span>₹640</span><span style="color:#667085;">Pickup 10:30 AM</span></div></div>
        <div class="ocard"><span class="oid">#LD-205</span><div class="ocust">Neha Mathew</div><div class="oitems">2 Silk Sarees • Dry Clean</div><div class="ofoot"><span>₹750</span><span style="color:#B54708;">Due on Delivery</span></div></div>
      </div>
      <div class="col">
        <div class="col-hdr"><span>Washing</span><span class="cnt">2</span></div>
        <div class="ocard"><span class="oid">#LD-201</span><div class="ocust">Hotel Greenview</div><div class="oitems">24 Bed Linens • Commercial Wash</div><div class="ofoot"><span>₹2,400</span><span style="color:#027A48;">Advance Paid</span></div></div>
        <div class="ocard"><span class="oid">#LD-202</span><div class="ocust">Suresh Babu</div><div class="oitems">6 Kurtas, 3 Jeans • Gentle Wash</div><div class="ofoot"><span>₹520</span><span style="color:#027A48;">Paid</span></div></div>
      </div>
      <div class="col">
        <div class="col-hdr"><span>Pressing</span><span class="cnt">2</span></div>
        <div class="ocard"><span class="oid">#LD-198</span><div class="ocust">Priya Nair</div><div class="oitems">5 Formal Suits • Steam Press</div><div class="ofoot"><span>₹950</span><span style="color:#027A48;">Paid</span></div></div>
        <div class="ocard"><span class="oid">#LD-199</span><div class="ocust">Faisal K.</div><div class="oitems">10 Shirts • Starch &amp; Iron</div><div class="ofoot"><span>₹350</span><span style="color:#B54708;">₹150 Balance</span></div></div>
      </div>
      <div class="col" style="background:#F3F1F8;">
        <div class="col-hdr"><span>Ready</span><span class="cnt">2</span></div>
        <div class="ocard"><span class="oid">#LD-194</span><div class="ocust">Lakshmi Menon</div><div class="oitems">4 Curtains • Dry Clean &amp; Fold</div><div class="ofoot"><span>₹1,100</span><span style="color:#027A48;">Counter Pickup</span></div></div>
        <div class="ocard"><span class="oid">#LD-195</span><div class="ocust">Rohan Joseph</div><div class="oitems">7 Casuals • Wash &amp; Press</div><div class="ofoot"><span>₹490</span><span style="color:#6254A4;">Out for Delivery</span></div></div>
      </div>
      <div class="col">
        <div class="col-hdr"><span>Delivered</span><span class="cnt">2</span></div>
        <div class="ocard"><span class="oid">#LD-190</span><div class="ocust">Dr. Vineeth</div><div class="oitems">6 Lab Coats • Sanitised Wash</div><div class="ofoot"><span>₹600</span><span style="color:#027A48;">Settled</span></div></div>
        <div class="ocard"><span class="oid">#LD-191</span><div class="ocust">Maya Devi</div><div class="oitems">3 Jackets • Dry Clean</div><div class="ofoot"><span>₹840</span><span style="color:#027A48;">Settled</span></div></div>
      </div>
    </div>
  </body></html>`;
}

function laundryMobileHtml() {
  return `<!doctype html><html><head><style>${BASE_STYLES}
    body { width: 390px; height: 844px; overflow: hidden; background: #F8F9FC; padding: 24px 20px; display: flex; flex-direction: column; gap: 16px; }
    .hdr { display: flex; justify-content: space-between; align-items: center; }
    .oc { padding: 18px; }
    .step { display: flex; align-items: center; gap: 12px; padding: 10px 0; border-bottom: 1px solid #EEF1F5; font-size: 13px; }
    .step:last-child { border-bottom: none; }
    .dot { width: 10px; height: 10px; border-radius: 999px; background: #E4E6ED; }
    .dot.done { background: #027A48; }
    .dot.now { background: #6254A4; }
  </style></head><body>
    <div class="hdr"><strong style="font-size:15px;">Order Tracking</strong><span class="badge-concept">Concept Preview</span></div>
    <div class="card oc">
      <div style="font-size:11px;font-weight:700;color:#6254A4;">ORDER #LD-195</div>
      <div style="font-size:19px;font-weight:700;margin-top:4px;">Rohan Joseph</div>
      <div style="font-size:12px;color:#667085;margin-top:4px;">7 Garments • Wash &amp; Steam Press</div>
      <div style="margin-top:12px;padding-top:12px;border-top:1px solid #EEF1F5;display:flex;justify-content:space-between;font-size:12px;">
        <span>Total: <strong>₹490</strong></span><span style="color:#027A48;font-weight:600;">Paid</span>
      </div>
    </div>
    <div class="card oc">
      <div style="font-size:13px;font-weight:700;margin-bottom:8px;">Garment Progress</div>
      <div class="step"><span class="dot done"></span><span>Collection Completed</span></div>
      <div class="step"><span class="dot done"></span><span>Washing &amp; Care</span></div>
      <div class="step"><span class="dot done"></span><span>Steam Pressing</span></div>
      <div class="step"><span class="dot now"></span><strong>Ready for Delivery (5:30 PM)</strong></div>
      <div class="step"><span class="dot"></span><span style="color:#667085;">Delivered</span></div>
    </div>
  </body></html>`;
}

function salonDesktopHtml() {
  return `<!doctype html><html><head><style>${BASE_STYLES}
    body { width: 1440px; height: 900px; overflow: hidden; background: #F8F9FC; padding: 28px 34px; display: flex; flex-direction: column; gap: 20px; }
    .topbar { display: flex; justify-content: space-between; align-items: center; }
    .title { font-size: 22px; font-weight: 700; }
    .sub { font-size: 13px; color: #667085; margin-top: 2px; }
    .topgrid { display: grid; grid-template-columns: 1fr 1fr 1.2fr; gap: 18px; }
    .serve { background: #121826; color: #FFFFFF; border-radius: 12px; padding: 24px; }
    .token-big { font-size: 48px; font-weight: 800; letter-spacing: -0.03em; margin-top: 6px; }
    .next-card { padding: 24px; display: flex; flex-direction: column; justify-content: space-between; }
    .chairs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
    .chair { background: #F8F9FC; border: 1px solid #E4E6ED; border-radius: 10px; padding: 14px; }
    .chair.busy { background: #F3F1F8; border-color: #D5CFE8; }
    .qtable { flex: 1; padding: 20px; }
    .qrow { display: grid; grid-template-columns: 100px 1.2fr 1.2fr 1fr 120px; padding: 13px 0; border-bottom: 1px solid #EEF1F5; font-size: 13px; align-items: center; }
    .qrow.hdr { font-size: 11px; font-weight: 700; text-transform: uppercase; color: #667085; }
  </style></head><body>
    <div class="topbar">
      <div><div class="title">StudioTrim — Live Queue &amp; Chair Desk</div><div class="sub">Digital token &amp; wait-time management • Fictional demonstration data</div></div>
      <span class="badge-concept">Concept Preview</span>
    </div>
    <div class="topgrid">
      <div class="serve">
        <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.08em;color:#D0D5DD;">Now Serving</div>
        <div class="token-big">A-12</div>
        <div style="font-size:13px;color:#D0D5DD;margin-top:6px;">Chair 01 • Stylist: Kiran • Haircut &amp; Styling</div>
      </div>
      <div class="card next-card">
        <div>
          <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.08em;color:#6254A4;font-weight:700;">Next in Queue</div>
          <div style="font-size:40px;font-weight:800;color:#121826;margin-top:6px;">A-13</div>
        </div>
        <div style="font-size:13px;color:#667085;">Estimated Wait: <strong style="color:#121826;">~8 mins</strong></div>
      </div>
      <div class="card" style="padding:20px;">
        <div style="font-size:13px;font-weight:700;margin-bottom:12px;">Chair Availability</div>
        <div class="chairs">
          <div class="chair busy"><div style="font-size:11px;color:#6254A4;font-weight:700;">Chair 01</div><div style="font-size:13px;font-weight:600;margin-top:4px;">Occupied</div><div style="font-size:11px;color:#667085;">Token A-12</div></div>
          <div class="chair busy"><div style="font-size:11px;color:#6254A4;font-weight:700;">Chair 02</div><div style="font-size:13px;font-weight:600;margin-top:4px;">Occupied</div><div style="font-size:11px;color:#667085;">Token A-11</div></div>
          <div class="chair"><div style="font-size:11px;color:#027A48;font-weight:700;">Chair 03</div><div style="font-size:13px;font-weight:600;margin-top:4px;">Available</div><div style="font-size:11px;color:#667085;">Ready Next</div></div>
        </div>
      </div>
    </div>
    <div class="card qtable">
      <div style="font-size:15px;font-weight:700;margin-bottom:10px;">Active Waiting Queue</div>
      <div class="qrow hdr"><span>Token</span><span>Customer</span><span>Service</span><span>Assigned Stylist</span><span>Est. Wait</span></div>
      <div class="qrow"><strong>A-13</strong><span>Vikram S.</span><span>Beard Grooming</span><span>Stylist Arun</span><span style="color:#6254A4;font-weight:600;">~8 mins</span></div>
      <div class="qrow"><strong>A-14</strong><span>Nikhil Raj</span><span>Haircut &amp; Wash</span><span>Any Available</span><span>~18 mins</span></div>
      <div class="qrow"><strong>A-15</strong><span>Sanjay K.</span><span>Facial &amp; Cleanup</span><span>Stylist Kiran</span><span>~28 mins</span></div>
      <div class="qrow"><strong>A-16</strong><span>Walk-in Guest</span><span>Haircut</span><span>Any Available</span><span>~35 mins</span></div>
    </div>
  </body></html>`;
}

function salonMobileHtml() {
  return `<!doctype html><html><head><style>${BASE_STYLES}
    body { width: 390px; height: 844px; overflow: hidden; background: #F8F9FC; padding: 24px 20px; display: flex; flex-direction: column; gap: 16px; }
    .hdr { display: flex; justify-content: space-between; align-items: center; }
    .tok { background: #121826; color: #FFFFFF; border-radius: 14px; padding: 24px 20px; text-align: center; }
    .sec { padding: 18px; }
    .row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #EEF1F5; font-size: 13px; }
    .row:last-child { border-bottom: none; }
  </style></head><body>
    <div class="hdr"><strong style="font-size:15px;">Your Digital Token</strong><span class="badge-concept">Concept Preview</span></div>
    <div class="tok">
      <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.1em;color:#D0D5DD;">Your Queue Number</div>
      <div style="font-size:52px;font-weight:800;margin:8px 0;">A-13</div>
      <div style="font-size:13px;color:#6EE7B7;font-weight:600;">You are next in line</div>
    </div>
    <div class="card sec">
      <div class="row"><span>Now Serving</span><strong>Token A-12</strong></div>
      <div class="row"><span>Estimated Wait</span><strong style="color:#6254A4;">~8 mins</strong></div>
      <div class="row"><span>Selected Service</span><span>Beard Grooming</span></div>
      <div class="row"><span>Assigned Stylist</span><span>Arun (Chair 03)</span></div>
    </div>
  </body></html>`;
}

const SPECS = [
  { key: 'gym-management', desktop: gymDesktopHtml(), mobile: gymMobileHtml() },
  { key: 'laundry-management', desktop: laundryDesktopHtml(), mobile: laundryMobileHtml() },
  { key: 'salon-queue', desktop: salonDesktopHtml(), mobile: salonMobileHtml() },
];

const browser = await chromium.launch();
try {
  for (const spec of SPECS) {
    const dir = path.join(OUT_ROOT, spec.key);
    await fs.mkdir(dir, { recursive: true });

    const dCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
    const dPage = await dCtx.newPage();
    await dPage.setContent(spec.desktop, { waitUntil: 'load' });
    const dBuf = await dPage.screenshot();
    await sharp(dBuf).resize(1440, 900).webp({ quality: 88 }).toFile(path.join(dir, 'desktop.webp'));
    await sharp(dBuf).resize(1600, 1067, { fit: 'cover', position: 'top' }).webp({ quality: 88 }).toFile(path.join(dir, 'hero.webp'));
    await sharp(dBuf).resize(960, 600).webp({ quality: 85 }).toFile(path.join(dir, 'thumbnail.webp'));
    await dCtx.close();

    const mCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
    const mPage = await mCtx.newPage();
    await mPage.setContent(spec.mobile, { waitUntil: 'load' });
    const mBuf = await mPage.screenshot();
    await sharp(mBuf).resize(390, 844).webp({ quality: 88 }).toFile(path.join(dir, 'mobile.webp'));
    await mCtx.close();

    console.log(`Generated WebP assets for ${spec.key}`);
  }
} finally {
  await browser.close();
}
