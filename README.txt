ZimArts Cultural Hub — DSI236 Project
======================================

Student Details
---------------
Module:       DSI236 Introduction to Media Application Development
Assessment:   Individual Project Assessment — Interactive Dynamic Website
Organisation: THE FOUR BROTHERS

Browsers Tested
---------------
- Google Chrome (latest)
- Mozilla Firefox (latest)

Setup Instructions
------------------
1. Unzip the project folder
2. Open in VS Code with Live Server extension, OR
   Copy to XAMPP htdocs folder and start Apache, OR
   Simply open index.html directly in a browser
   (note: some browsers restrict local file access — Live Server recommended)

Project Structure
-----------------
/
├── index.html          (Home page)
├── events.html         (Events Calendar)
├── artists.html        (Artist Profiles)
├── workshops.html      (Workshops & Registration)
├── gallery.html        (Media Gallery)
├── about.html          (About & Contact)
├── README.txt
│
├── css/
│   └── style.css       (Main stylesheet with CSS variables, responsive breakpoints)
│
├── js/
│   ├── data.js         (All data arrays: eventsData, artistsData, workshopsData, galleryData, teamData)
│   ├── main.js         (Shared: navigation, scroll reveal, counter animation, utility functions)
│   ├── events.js       (Event rendering, featured events, category/month filters, accordion)
│   ├── artists.js      (Artist rendering, real-time search filter, modal)
│   ├── workshops.js    (Workshop rendering, form validation, spaces counter)
│   └── gallery.js      (Gallery tab filter, lightbox, HTML5 video controls)
│
└── assets/
    ├── images/         (Image assets — project uses Unsplash CDN URLs)
    ├── audio/          (Audio assets — project uses external CDN)
    └── video/          (Video assets — project uses W3Schools sample video)

Notes
-----
- All images are sourced from Unsplash (free to use, no login required)
- Audio sample sourced from SoundHelix (free sample audio)
- Video sample sourced from W3Schools HTML tutorial sample (freely available)
- No server-side code is required — this is a pure HTML/CSS/JS project
- The registration form uses event.preventDefault() and does NOT submit to a server
- External CDNs used: Google Fonts, Font Awesome 6.5, Unsplash images

Academic Integrity
------------------
All HTML, CSS and JavaScript is original work written for this assessment.
External CDN libraries (Font Awesome, Google Fonts) are credited in code comments.
Image sources are credited in data.js comments.
