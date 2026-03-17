OE Clock
A personal browser-based clock application built as a learning project using vanilla HTML, CSS, and JavaScript. No frameworks, no dependencies — just one HTML file and a few supporting files.

Features
1) Clock

Live time updated every second
Toggle between 12-hour and 24-hour format
Displays full date — weekday, day, month, year

2) Time Progress

Visual progress bars showing how much of the day, week, month, and year has passed
Shows exact time remaining for each period

3) Alarms

Set multiple alarms with a date, time, and custom label
Choose snooze duration (5, 10, 15, or 30 minutes)
One-time alarms (auto-deleted after ringing) or daily repeating alarms
Upload a custom MP3 as the alarm sound
Next alarm countdown shown on the Clock page

4) Timer

Set a countdown with hours, minutes, and seconds
Quick preset buttons: 1m, 5m, 10m, 15m, 30m, 1h
Start, Pause, Resume, and Reset controls
Animated circular progress ring
Upload a custom MP3 as the timer sound

5) Stopwatch

Counts up to hours with centisecond precision (HH:MM:SS.cs)
Lap tracking with fastest/slowest lap highlighting and per-lap delta times
Sound Cues — set specific times where a sound plays automatically:

Input hours, minutes, seconds, and milliseconds
Choose from 4 built-in sounds: Beep, Ding, Low tone, Double beep
Or upload your own custom MP3 per cue
Cues re-arm automatically on reset so they fire again next run



6) Progressive Web App (PWA)

Installable on Android, iPhone, and desktop Chrome
Works fully offline after first load
App icon, standalone window, no browser bar


 File Structure
 clock-app/
   ├── index.html          ← The entire app (rename from clock-dashboard.html)
   ├── manifest.json       ← PWA metadata (name, icons, colours)
   ├── sw.js               ← Service worker (offline caching)
   ├── icon-192.png        ← App icon (home screen, small)
   ├── icon-512.png        ← App icon (splash screen, large)
   └── README.md           ← This file

How to Use
Run locally
Just open index.html in any modern browser. Everything works without a server except the PWA install feature (which requires HTTPS).
Install as an app (PWA)
On Android (Chrome):

Open the site URL in Chrome
Tap the three-dot menu (⋮) in the top right
Tap "Add to Home screen"
Tap Add — the app appears on your home screen

On iPhone (Safari):

Open the site URL in Safari
Tap the Share button (box with arrow) at the bottom
Scroll down and tap "Add to Home Screen"
Tap Add

On Desktop (Chrome):

Open the site URL in Chrome
Look for the ⊕ install icon in the right side of the address bar
Click it and then click Install
Or: three-dot menu → Cast, save, and share → Install Clock Dashboard as app


Want to Download or Install?
The app is hosted privately on Netlify.
To get access:

Contact baibhabnag707@gmail.com and ask for the link
I will send you the Netlify URL and the site password
Open the URL, enter the password, and follow the install steps above


Built With
TechnologyPurposeHTML5Structure and layoutCSS3 (custom properties, grid, flexbox)Styling and animationsVanilla JavaScript (ES6+)All app logicWeb Audio APIBuilt-in synthesised alarm/timer soundslocalStoragePersisting alarms and custom sounds across sessionsService Worker APIOffline caching and PWA install

Concepts Practised

Single Page Application (SPA) architecture — showing/hiding sections without page reloads
Module pattern — organising code into ClockModule, AlarmModule, TimerModule, etc.
Deadline-based timers — using Date.now() targets instead of decrement counters for accuracy
State machines — idle / running / paused states for timer and stopwatch
localStorage — persisting data across browser sessions as JSON strings
FileReader API — reading uploaded MP3 files as base64 strings for storage
Service Workers — caching strategy and PWA lifecycle (install → activate → fetch)
SVG animation — circular progress ring using stroke-dashoffset


License
Personal learning project — feel free to study the code.
