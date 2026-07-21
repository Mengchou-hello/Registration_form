STMarket Event Registration Template — ready-to-deploy build
==============================================================

Upload the contents of this folder to Netlify (or any static host).

FOLDER STRUCTURE
----------------
index.html          all page content — this is what you edit for each event
assets/style.css     all design/layout styles (colors, spacing, fonts)
assets/script.js     countdown, scroll reveals, seat bar, form UI logic
google-sheets-registration-web-app.gs
                     Google Apps Script endpoint for saving form submissions
assets/fonts/        put your Campton .woff2 files here (see below)
assets/images/       put your own images here (see IMAGES below)
_headers             Netlify caching rules, same pattern as your other builds

IMAGES
------
Drop your files straight into assets/images/ using these exact names,
or edit the matching src="" path in index.html to point at whatever
you actually name them:

  assets/images/speaker-1.jpg    Speaker 1 headshot (circle crop, ~300x300px)
  assets/images/speaker-2.jpg    Speaker 2 headshot (circle crop, ~300x300px)
  assets/images/logo.png         Optional — replaces the text wordmark in
                                  the nav. To use it, uncomment the <img>
                                  line right above the nav brand link in
                                  index.html and remove the text next to it.

If a speaker image file is missing, that circle just shows a plain
"Photo" placeholder instead of a broken image icon — nothing breaks,
so you can drop images in whenever they're ready.

WHAT TO EDIT PER EVENT (all in index.html)
-------------------------------------------
Search for square-bracket placeholders like [EVENT NAME], [Venue Name, City],
[ឈ្មោះវាគ្មិនទី១], etc. and replace with the real event details:
  - Title, description, hero headline/subhead
  - Date, time, venue in the meta row
  - Agenda / timeline rows
  - Speaker names, roles, topics
  - Testimonials
  - Seat count (data-percent on #seatFill) and total seats label
  - Countdown target (data-event-date on #countdown, ISO format e.g. 2026-12-31T14:00:00+07:00)
  - Add to Calendar details inside assets/script.js (event name, location,
    description, duration)

BEFORE GOING LIVE
-----------------
1. Fonts: drop these exact files into assets/fonts/ — the @font-face rules
   at the top of assets/style.css already point at these filenames:
     camptonbook.otf                        (weight 400)
     camptonmedium.otf                      (weight 500)
     camptonsemibold.otf                    (weight 600)
     camptonbold.otf                        (weight 700)
     kantumruypro-variablefont_wght.ttf         (Kantumruy Pro, upright, local fallback)
     kantumruypro-italic-variablefont_wght.ttf  (Kantumruy Pro, italic, local fallback)
   Kantumruy Pro is still loaded from Google Fonts first in index.html for
   speed; the local variable-font files are a fallback/offline copy
   ("Kantumruy Pro Local" in the CSS). If your filenames differ, edit the
   @font-face src paths at the top of assets/style.css to match.

   THEME: the design uses a "gold ledger" palette — warm ink-black
   backgrounds, antique gold/bronze foil accents, and ivory ticket-paper
   panels, echoing the printed-invitation ticket in the hero and
   STMarket's gold-trading branding. All colors are CSS variables at the
   top of assets/style.css (:root) if you want to adjust the palette.

2. Google Sheets registration:
   - Create or open the Google Sheet that should store submissions.
   - In Google Sheets, go to Extensions > Apps Script.
   - Paste the contents of google-sheets-registration-web-app.gs.
   - Deploy it as a Web App with access set to "Anyone".
   - Copy the Web App URL.
   - In assets/script.js, replace:
       PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE
     with that Web App URL.

   The form in index.html (#registerForm) will then save each registration
   into the "Event Registrations" tab.

3. Speaker/event photos: swap the placeholder .speaker-photo divs for
   <img> tags once you have real photos in assets/.
