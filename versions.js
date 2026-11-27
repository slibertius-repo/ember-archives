// Every archived Ember release, newest first. "origin": "original" = the exact installer that was
// shipped; "rebuilt" = rebuilt later from the matching source state (may differ byte-for-byte).
// Installers are attached to GitHub Releases (one release per version, tagged v<version>).
// Change this one line if they live somewhere else (use 'downloads/' to serve them from this site).
window.EMBER_DOWNLOAD_BASE = 'https://github.com/slibertius-repo/ember-archives/releases/download/';
window.EMBER_VERSIONS = [
  { version: '1.3.2', date: 'Nov 2026', origin: 'rebuilt', file: 'Ember-Setup-1.3.2.exe', bytes: 92981215,
    sha256: '00527c2fb7a09043debbf65e309c925cb1a3be739f00cf45f512c0aa9b832558',
    summary: 'Close workspaces, and the store button sits right on top of “Add to Chrome”.',
    notes: ['Right-click or middle-click a workspace number in the sidebar to close every tab in it (Ctrl+Shift+T brings them back).',
            '“Add to Ember” now overlays the Chrome Web Store’s own disabled “Add to Chrome” button, matching its size and position.'] },
  { version: '1.3.1', date: 'Nov 2026', origin: 'rebuilt', file: 'Ember-Setup-1.3.1.exe', bytes: 92980947,
    sha256: '7da7adaca9df2ac469ff3b9325d1a36a2659350dc7b1fc833a3c271025e7a34e',
    summary: 'Extensions from the Chrome Web Store, and a tidier new-tab address bar.',
    notes: ['New “Add to Ember” button on Chrome Web Store and Opera add-ons pages: confirms, downloads and installs the extension.',
            'The address bar stays blank on a new tab instead of showing the internal file path.',
            'Browser identity string no longer carries Electron / Ember tokens, so sites treat it like plain Chrome.'] },
  { version: '1.3.0', date: 'Nov 2026', origin: 'rebuilt', file: 'Ember-Setup-1.3.0.exe', bytes: 92979656,
    sha256: '81cfc4f267cdc0e9cf9747fe1dfeea49f401b464e3ef09c33ff7e3b364cde633',
    summary: 'Extensions, password pop-ups, a fixed Opera GX import and a pile of customisation.',
    notes: ['Chrome and Opera extension support (ember://extensions): install from a store link, a .crx/.zip, or an unpacked folder.',
            'Password autofill pop-up on login fields, plus a “Save password?” prompt.',
            'Opera GX import rewritten: smarter profile detection and cookie handling (fixes only 3 of 657 cookies arriving).',
            'Shows as “Ember” in Task Manager and the Windows “Open with…” list.',
            'Customisation: light and custom themes, accent colour, tab shape and width, wallpaper, custom CSS, homepage and search engine.'] },
  { version: '1.2.0', date: 'Nov 2026', origin: 'original', file: 'Ember-Setup-1.2.0.exe', bytes: 88948405,
    sha256: '998e0c3d10b86d6b98ea2df2c59cfcf968468123729b12b5b84280d62e0b395c',
    summary: 'The earliest build in the archive: the Opera GX-style, low-memory browser.',
    notes: ['Sidebar workspaces, tab islands, built-in ad and tracker blocking.',
            'Background-tab limiter: tabs idle for 5+ minutes are capped at a tiny slice of CPU and RAM.',
            'Internal ember:// pages, password manager, and import from other browsers.'] },
];
