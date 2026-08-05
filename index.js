const express = require('express');
const app = express();

function getUptime() {
  const s = Math.floor(process.uptime());
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  return [d && `${d}d`, h && `${h}h`, `${m}m`].filter(Boolean).join(' ');
}

app.get('/', (req, res) => {
  res.set('Cache-Control', 'no-store');
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>TannerPlayz · Servers</title>
  <meta name="description" content="Browse all TannerPlayz servers and check their status.">
  <meta property="og:title" content="TannerPlayz Servers">
  <meta property="og:description" content="View available servers and their current status.">
  <meta property="og:type" content="website">
  <meta property="og:image" content="https://tannerplayz.com/tannerplayz-logo.png">
  <meta property="og:url" content="https://tannerplayz.com/servers">
  <link rel="canonical" href="https://tannerplayz.com/servers">
  <link rel="icon" type="image/png" href="https://tannerplayz.com/tannerplayz-logo.png">
  <link rel="apple-touch-icon" href="https://tannerplayz.com/tannerplayz-logo.png">
  <script src="https://tannerplayz.com/theme.js"></script>
  <link rel="stylesheet" href="https://tannerplayz.com/style.css">
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap" rel="stylesheet" />
  <style>
    :root {
      --card-bg: #f9fafb;
      --card-border: #e5e7eb;
    }
    [data-theme="dark"] {
      --card-bg: #1f2937;
      --card-border: #374151;
    }
    .subtitle {
      font-size: 18px;
      color: var(--text-main);
      margin-bottom: 2rem;
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
      gap: 1rem;
      margin-bottom: 0.5rem;
    }
    .stat-card {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: 12px;
      padding: 1.1rem 1.25rem;
      border-top: 3px solid var(--accent-blue);
    }
    .stat-label {
      font-size: 0.7rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--text-main);
      opacity: 0.6;
      margin-bottom: 0.4rem;
    }
    .stat-value {
      font-size: 2rem;
      font-weight: 800;
      color: var(--text-heading);
      line-height: 1;
    }
    .panel {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: 12px;
      overflow: hidden;
      margin-bottom: 1rem;
    }
    .panel-body { padding: 0.5rem 1rem; }
    .row {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.45rem 0;
      border-bottom: 1px solid var(--card-border);
      font-size: 0.9rem;
    }
    .row:last-child { border-bottom: none; }
    .game-name {
      font-family: monospace;
      font-weight: 700;
      color: var(--accent-blue);
      font-size: 1rem;
    }
    .badge {
      font-size: 0.65rem;
      font-weight: 600;
      padding: 0.15rem 0.5rem;
      border-radius: 999px;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    .badge-online { background: #d1fae5; color: #065f46; }
    [data-theme="dark"] .badge-online { background: #022c22; color: #6ee7b7; }
    .row-right { margin-left: auto; font-size: 0.8rem; }
    .row-right a {
      color: var(--accent-blue);
      text-decoration: none;
      font-weight: 600;
    }
    .row-right a:hover { text-decoration: underline; }

    @keyframes rainbow-border {
      0%   { border-color: #ff0000; box-shadow: 0 0 8px #ff000099; }
      17%  { border-color: #ff8800; box-shadow: 0 0 8px #ff880099; }
      33%  { border-color: #ffee00; box-shadow: 0 0 8px #ffee0099; }
      50%  { border-color: #00cc44; box-shadow: 0 0 8px #00cc4499; }
      67%  { border-color: #0088ff; box-shadow: 0 0 8px #0088ff99; }
      83%  { border-color: #9900ff; box-shadow: 0 0 8px #9900ff99; }
      100% { border-color: #ff0000; box-shadow: 0 0 8px #ff000099; }
    }
    .kofi-rainbow {
      display: inline-block;
      padding: 8px 18px;
      border-radius: 10px;
      border: 2px solid;
      font-size: 13px;
      font-weight: 600;
      color: var(--text-heading);
      text-decoration: none;
      animation: rainbow-border 2s linear infinite;
      white-space: nowrap;
    }
  </style>
</head>
<body>
<div class="content-wrapper">
  <h1>Servers</h1>
  <p class="subtitle">All TannerPlayz game servers — status at a glance.</p>
  <button onclick="location.reload()" style="margin-bottom:1.5rem;padding:8px 18px;background:var(--accent-blue);color:#fff;border:none;border-radius:8px;font-size:14px;font-weight:600;cursor:pointer;">Refresh</button>

  <div class="stats-grid">
    <div class="stat-card">
      <div class="stat-label">Games Available</div>
      <div class="stat-value">2</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Servers Online</div>
      <div class="stat-value">1</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Hub Uptime</div>
      <div class="stat-value" style="font-size:1.3rem;padding-top:0.3rem">${getUptime()}</div>
    </div>
  </div>

  <h2>Games</h2>
  <div class="panel">
    <div class="panel-body">
      <div class="row">
        <span class="game-name">Twenty One</span>
        <span class="badge badge-online">Online</span>
        <span class="row-right"><a href="https://servers.tannerplayz.com/twenty-one">View server →</a></span>
      </div>
      <div class="row">
        <span class="game-name">Tiến Lên</span>
        <span class="badge badge-online">Online</span>
        <span class="row-right"><a href="https://servers.tannerplayz.com/tien-len">View server →</a></span>
      </div>
    </div>
  </div>

  <div style="background:var(--card-bg);border:1px solid var(--card-border);border-radius:12px;padding:1rem 1.25rem;margin-bottom:1rem;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
    <div>
      <p style="margin:0;font-weight:600;font-size:14px;color:var(--text-heading);">Enjoying TannerPlayz?</p>
      <p style="margin:4px 0 0;font-size:13px;color:var(--text-main);">Servers cost money to run — every donation helps!</p>
    </div>
    <a href="https://ko-fi.com/tannerplayz" target="_blank" class="kofi-rainbow">Support on Ko-fi ☕</a>
  </div>

  <footer>
    <hr>
    <p>Navigation:</p>
    <nav>
      <a href="https://tannerplayz.com">Home</a> |
      <a href="https://tannerplayz.com/about.html">About</a> |
      <a href="https://tannerplayz.com/games.html">Games</a> |
      <a href="https://servers.tannerplayz.com">Servers</a>
    </nav>
    <p style="margin-top: 10px; font-size: 14px;">Enjoying the games? <a href="https://ko-fi.com/tannerplayz" target="_blank">Support the server on Ko-fi ☕</a></p>
    <div class="toggle-container">
      <span>Dark Mode</span>
      <button id="themeToggleBtn" type="button" aria-label="Toggle dark mode">
        <div class="switch-handle"></div>
      </button>
    </div>
    <p>&copy; 2026 TannerPlayz</p>
  </footer>
</div>
</body>
</html>`);
});

app.listen(3000, () => {
  console.log('Hub running on port 3000');
});