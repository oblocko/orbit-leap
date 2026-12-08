// CrazyGames build only (inserted by tools/itch.js --portal crazygames, right after the game's main script, which is
// parked as <script type="text/plain" id="orbitMain">). Starts the CrazyGames SDK, restores the save from its data
// module into localStorage, then runs the game. The game keeps using localStorage as everywhere else; every write to
// an orbit.* key is mirrored back to the data module as one JSON blob (the module has no key listing, and the SDK
// syncs it to the player's CrazyGames account when they are logged in).
// It also passes on the game's signals (window events from game.html, see portalSay): 'orbit-gameplay' -> gameplayStart/Stop,
// 'orbit-loading' (a song download) -> loadingStart/Stop, 'orbit-happy' -> happytime, and CrazyGames' mute setting -> 'orbit-mute'.
// If the SDK cannot load or start (blocked, or the page is not on CrazyGames) the game starts anyway after a timeout.
(() => {
  const KEY = 'orbit-save', PREFIX = 'orbit.', WAIT = 8000;
  let sdk = null, started = false, timer = 0;
  const own = () => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith(PREFIX)) o[k] = localStorage.getItem(k); } return o; };
  function push() {
    timer = 0;
    try { sdk.data.setItem(KEY, JSON.stringify(own())); } catch (e) {}
  }
  const later = () => { if (sdk && !timer) timer = setTimeout(push, 400); };
  // mirror the game's writes (Storage.prototype, so localStorage.setItem/removeItem from anywhere are seen)
  const set = Storage.prototype.setItem, del = Storage.prototype.removeItem;
  Storage.prototype.setItem = function (k, v) { set.call(this, k, v); if (this === localStorage && String(k).startsWith(PREFIX)) later(); };
  Storage.prototype.removeItem = function (k) { del.call(this, k); if (this === localStorage && String(k).startsWith(PREFIX)) later(); };
  addEventListener('pagehide', () => { if (timer) { clearTimeout(timer); push(); } });
  const call = f => { if (sdk) try { f(sdk.game); } catch (e) {} };
  addEventListener('orbit-gameplay', e => call(g => e.detail ? g.gameplayStart() : g.gameplayStop()));
  addEventListener('orbit-loading', e => call(g => e.detail ? g.loadingStart() : g.loadingStop()));
  addEventListener('orbit-happy', () => call(g => g.happytime()));   // first clear, all perfect, a new endless best
  const mute = st => dispatchEvent(new CustomEvent('orbit-mute', { detail: !!(st && st.muteAudio) }));
  function start() {
    if (started) return; started = true;
    const main = document.getElementById('orbitMain'), s = document.createElement('script');
    s.textContent = main.textContent; main.remove(); document.body.appendChild(s);
    if (sdk) {
      call(g => { mute(g.settings); g.addSettingsChangeListener(mute); });
      requestAnimationFrame(() => requestAnimationFrame(() => call(g => g.loadingStop())));   // the menu has drawn
    }
  }
  function restore() {
    let saved = null;
    try { saved = JSON.parse(sdk.data.getItem(KEY) || 'null'); } catch (e) {}
    if (saved && typeof saved === 'object') {
      // the account's save wins: drop local orbit.* keys it does not have, then write its values
      for (const k of Object.keys(own())) if (!(k in saved)) del.call(localStorage, k);
      for (const [k, v] of Object.entries(saved)) if (k.startsWith(PREFIX) && typeof v === 'string') set.call(localStorage, k, v);
    } else if (Object.keys(own()).length) push();   // first run with the SDK: keep what this browser already had
  }
  setTimeout(start, WAIT);
  const tag = document.createElement('script');
  tag.src = 'https://sdk.crazygames.com/crazygames-sdk-v3.js';
  tag.onload = async () => {
    try {
      const S = window.CrazyGames && window.CrazyGames.SDK; if (!S) throw new Error('no SDK');
      await S.init();
      if (!started && S.environment !== 'disabled') { sdk = S; call(g => g.loadingStart()); restore(); }
    } catch (e) {}
    start();
  };
  tag.onerror = start;
  document.head.appendChild(tag);
})();
