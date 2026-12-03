const express = require('express');
const app = express();

// Game servers the hub reports on. Each one serves a small JSON summary at
// /<path>/status.json (added in the game server repos). The visitor's browser
// fetches these directly, so the "PING" column is the real round trip from
// the visitor to that server.
const GAMES = [
  { name: 'Twenty One', path: 'twenty-one' },
  { name: 'Tiến Lên', path: 'tien-len' },
];

function getUptime() {
  const s = Math.floor(process.uptime());
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  return [d && `${d}d`, h && `${h}h`, `${m}m`].filter(Boolean).join(' ');
}

function gameCard(game) {
  return `
      <section class="tp-panel srv" id="srv-${game.path}" data-path="${game.path}">
        <div class="srv-head">
          <h2>${game.name.toUpperCase()}</h2>
          <span class="status status-checking"><span class="dot"></span><span class="status-text">CHECKING</span></span>
        </div>
        <p class="srv-down" hidden>Not responding. Games on this server may be unavailable.</p>
        <div class="stats">
          <div class="stat"><b data-k="players">–</b><span>PLAYERS</span></div>
          <div class="stat"><b data-k="rooms">–</b><span>PUBLIC ROOMS</span></div>
          <div class="stat"><b data-k="uptime">–</b><span>UPTIME</span></div>
          <div class="stat"><b data-k="ping">–</b><span>PING</span></div>
        </div>
        <div class="srv-actions">
          <a class="tp-btn tp-btn-outline" href="/${game.path}">VIEW SERVER</a>
          <a class="tp-btn tp-btn-primary" href="https://tannerplayz.com/${game.path}">PLAY →</a>
        </div>
      </section>`;
}

app.get('/', (req, res) => {
  res.set('Cache-Control', 'no-store');
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>TannerPlayz · Servers</title>
  <meta name="description" content="Live status for every TannerPlayz game server.">
  <meta property="og:title" content="TannerPlayz Servers">
  <meta property="og:description" content="Live status for every TannerPlayz game server.">
  <meta property="og:type" content="website">
  <meta property="og:image" content="https://tannerplayz.com/tannerplayz-logo.png">
  <meta property="og:url" content="https://servers.tannerplayz.com/">
  <meta name="theme-color" content="#0a0a14">
  <link rel="canonical" href="https://servers.tannerplayz.com/">
  <link rel="icon" type="image/svg+xml" href="https://tannerplayz.com/favicon.svg">
  <link rel="icon" type="image/png" sizes="32x32" href="https://tannerplayz.com/favicon-32.png">
  <link rel="apple-touch-icon" href="https://tannerplayz.com/apple-touch-icon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@600;800;900&family=Roboto+Mono:wght@400;500;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://tannerplayz.com/tp.css">
  <style>
    .page { padding-top: 32px; padding-bottom: 72px; display: flex; flex-direction: column; gap: 40px; }
    .head { display: flex; flex-wrap: wrap; gap: 20px; align-items: flex-end; justify-content: space-between; }
    .head-text { display: flex; flex-direction: column; gap: 14px; }
    h1 { font-weight: 900; font-size: clamp(44px, 6vw, 80px); line-height: 1; }
    .head-text p { font-size: 15px; }
    .overall { display: flex; align-items: center; gap: 10px; font-size: 13px; letter-spacing: 3px; }
    .refresh { display: flex; align-items: center; gap: 14px; font-size: 12px; color: #a5a8c8; }

    .dot { width: 10px; height: 10px; border-radius: 50%; flex: none; }
    .ok { color: var(--tp-green); }
    .ok .dot { background: var(--tp-green); animation: pulse 1.8s ease-out infinite; }
    .bad { color: var(--tp-red-bright); }
    .bad .dot { background: var(--tp-red-bright); }
    .wait { color: var(--tp-text-dim); }
    .wait .dot { background: var(--tp-text-dim); }
    @keyframes pulse { 0%, 100% { box-shadow: 0 0 0 0 rgba(74, 222, 128, .6); } 50% { box-shadow: 0 0 0 7px rgba(74, 222, 128, 0); } }

    .chips { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 22px; }
    .chip { background: var(--tp-ivory); color: var(--tp-ink); border-radius: 12px; padding: 16px 20px; box-shadow: 0 10px 22px rgba(0, 0, 0, .5); display: flex; flex-direction: column; gap: 6px; }
    .chip:nth-child(1) { transform: rotate(-1.5deg); }
    .chip:nth-child(2) { transform: rotate(1deg); }
    .chip:nth-child(3) { transform: rotate(-.8deg); }
    .chip:nth-child(4) { transform: rotate(1.6deg); }
    .chip-label { font-size: 11px; letter-spacing: 2px; color: var(--tp-ink-soft); }
    .chip-value { font-family: var(--tp-font-display); font-weight: 900; font-size: 34px; }

    .servers { display: grid; grid-template-columns: repeat(auto-fit, minmax(340px, 1fr)); gap: 24px; }
    .srv { padding: 22px 24px; display: flex; flex-direction: column; gap: 16px; transition: border-color .2s, background .2s; }
    .srv.is-down { border-color: #7f1d1d; background: #160b12; }
    .srv-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
    .srv h2 { font-weight: 900; font-size: 24px; }
    .status { display: flex; align-items: center; gap: 8px; font-size: 11px; font-weight: 700; letter-spacing: 2px; }
    .status-checking { color: var(--tp-text-dim); }
    .status-checking .dot { background: var(--tp-text-dim); }
    .srv-down { font-size: 12px; color: #fca5a5; }
    .stats { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
    .stat { display: flex; flex-direction: column; gap: 2px; }
    .stat b { font-family: var(--tp-font-display); font-size: 20px; color: var(--tp-heading); }
    .stat span { font-size: 10px; letter-spacing: 1px; color: #a5a8c8; }
    .srv-actions { display: flex; gap: 12px; flex-wrap: wrap; }
    .srv-actions .tp-btn { flex: 1; text-align: center; padding-top: 12px; padding-bottom: 12px; font-size: 12px; }

    .support { border: 2px dashed var(--tp-line); border-radius: 14px; padding: 26px 30px; display: flex; flex-wrap: wrap; gap: 20px; align-items: center; justify-content: space-between; }
    .support h2 { font-weight: 800; font-size: 20px; }
    .support p { font-size: 13px; margin-top: 6px; }

    @media (max-width: 640px) {
      .page { padding-top: 20px; }
      .servers { grid-template-columns: minmax(0, 1fr); }
      .stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
  </style>
</head>
<body>
  <div class="tp-stripe"></div>

  <header class="tp-wrap tp-header">
    <a class="tp-logo" href="https://tannerplayz.com" aria-label="TannerPlayz home">
      <span class="tp-logo-mark" aria-hidden="true">TP</span>
      <span class="tp-logo-word">TANNERPLAYZ</span>
    </a>
    <nav class="tp-nav" aria-label="Main">
      <a href="https://tannerplayz.com/games">GAMES</a>
      <a href="https://tannerplayz.com/about">ABOUT</a>
      <a href="/" aria-current="page">SERVERS</a>
      <a href="https://ko-fi.com/tannerplayz">KO-FI</a>
    </nav>
  </header>

  <main class="tp-wrap page">
    <div class="head">
      <div class="head-text">
        <div class="overall wait" id="overall" role="status"><span class="dot"></span><span id="overall-text">CHECKING SERVERS...</span></div>
        <h1 class="tp-glow">SERVERS</h1>
        <p>Every TannerPlayz game server, status at a glance.</p>
      </div>
      <div class="refresh">
        <span id="checked">Not checked yet</span>
        <button class="tp-btn tp-btn-outline" type="button" id="refresh-btn">REFRESH</button>
      </div>
    </div>

    <div class="chips">
      <div class="chip tp-loose"><span class="chip-label">SERVERS ONLINE</span><span class="chip-value" id="t-online">–</span></div>
      <div class="chip tp-loose"><span class="chip-label">PLAYERS ONLINE</span><span class="chip-value" id="t-players">–</span></div>
      <div class="chip tp-loose"><span class="chip-label">PUBLIC ROOMS</span><span class="chip-value" id="t-rooms">–</span></div>
      <div class="chip tp-loose"><span class="chip-label">HUB UPTIME</span><span class="chip-value">${getUptime()}</span></div>
    </div>

    <div class="servers">${GAMES.map(gameCard).join('')}
    </div>

    <div class="support">
      <div>
        <h2>Keep the servers running</h2>
        <p>Servers cost money to run, and every donation helps.</p>
      </div>
      <a class="tp-btn tp-btn-outline-bright" href="https://ko-fi.com/tannerplayz">SUPPORT ON KO-FI</a>
    </div>
  </main>

  <footer class="tp-footer">
    <div class="tp-wrap">
      <span>© ${new Date().getFullYear()} TANNERPLAYZ</span>
      <span>♠ ♥ ♦ ♣ BUILT FROM SCRATCH</span>
    </div>
  </footer>

  <script>
    (function () {
      var CHECK_EVERY_MS = 15000;
      var TIMEOUT_MS = 5000;
      var lastChecked = null;

      function formatUptime(s) {
        var d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60);
        return [d && d + 'd', h && h + 'h', m + 'm'].filter(Boolean).join(' ');
      }

      // Fetch one server's summary and time the round trip.
      function checkServer(card) {
        var path = card.getAttribute('data-path');
        var controller = new AbortController();
        var timer = setTimeout(function () { controller.abort(); }, TIMEOUT_MS);
        var started = performance.now();
        return fetch('/' + path + '/status.json', { cache: 'no-store', signal: controller.signal })
          .then(function (res) { if (!res.ok) throw new Error('HTTP ' + res.status); return res.json(); })
          .then(function (data) { return { card: card, ok: true, data: data, ping: Math.round(performance.now() - started) }; })
          .catch(function () { return { card: card, ok: false }; })
          .finally(function () { clearTimeout(timer); });
      }

      function setStat(card, key, value) {
        card.querySelector('[data-k="' + key + '"]').textContent = value;
      }

      function showResult(r) {
        var card = r.card;
        var status = card.querySelector('.status');
        status.className = 'status ' + (r.ok ? 'ok' : 'bad');
        status.querySelector('.status-text').textContent = r.ok ? 'ONLINE' : 'OFFLINE';
        card.classList.toggle('is-down', !r.ok);
        card.querySelector('.srv-down').hidden = r.ok;
        setStat(card, 'players', r.ok ? r.data.players : '–');
        setStat(card, 'rooms', r.ok ? r.data.publicRooms : '–');
        setStat(card, 'uptime', r.ok ? formatUptime(r.data.uptimeSeconds) : '–');
        setStat(card, 'ping', r.ok ? r.ping + 'ms' : '–');
      }

      function checkAll() {
        var cards = Array.prototype.slice.call(document.querySelectorAll('.srv'));
        return Promise.all(cards.map(checkServer)).then(function (results) {
          results.forEach(showResult);
          var up = results.filter(function (r) { return r.ok; });
          // The hub itself is up (it served this page), so it counts as one online server.
          document.getElementById('t-online').textContent = (up.length + 1) + ' / ' + (results.length + 1);
          document.getElementById('t-players').textContent = up.reduce(function (n, r) { return n + r.data.players; }, 0);
          document.getElementById('t-rooms').textContent = up.reduce(function (n, r) { return n + r.data.publicRooms; }, 0);
          var down = results.length - up.length;
          var overall = document.getElementById('overall');
          overall.className = 'overall ' + (down ? 'bad' : 'ok');
          document.getElementById('overall-text').textContent = down
            ? down + (down === 1 ? ' SERVER IS DOWN' : ' SERVERS ARE DOWN')
            : 'ALL SYSTEMS ONLINE';
          lastChecked = Date.now();
          updateCheckedText();
        });
      }

      function updateCheckedText() {
        if (!lastChecked) return;
        var secs = Math.round((Date.now() - lastChecked) / 1000);
        document.getElementById('checked').textContent = secs < 2 ? 'Checked just now' : 'Checked ' + secs + 's ago';
      }

      document.getElementById('refresh-btn').addEventListener('click', checkAll);
      checkAll();
      setInterval(checkAll, CHECK_EVERY_MS);
      setInterval(updateCheckedText, 1000);
    })();
  </script>
</body>
</html>`);
});

app.listen(3000, () => {
  console.log('Hub running on port 3000');
});
