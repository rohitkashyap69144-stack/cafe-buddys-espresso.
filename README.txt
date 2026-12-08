CAFE BUDDY'S ESPRESSO - WEBSITE (Web Development Final Project)
Student: Rohit Pandey
Business: Cafe Buddy's Espresso, Sri Krishna Puri (Boring Road), Patna

FOLDER STRUCTURE
cafe-buddys-website/
    index.html        Home page (hero, bestsellers, events, reviews, visit us)
    about.html        Our story, what makes us different, opening hours table
    menu.html         Full menu with category filter, "Let Buddy pick", add-ons table
    gallery.html      Photo slider and photo grid
    contact.html      Book a Table form (sends to WhatsApp) and contact details
    style.css         All the styles for every page (one file)
    script.js         All the JavaScript for every page (one file)
    README.txt        This file
    images/
        logo.webp                  The cafe's real logo
        REAL PHOTOS from the cafe's own Instagram (used with the cafe's permission):
        photo-hot-chocolate.webp, photo-food-spread.webp, photo-celebrate.webp,
        photo-diwali.webp, photo-pasta.webp
        (These are cropped from a phone screenshot. Ask the cafe for the original
        files and replace them with the same names for sharper pictures.)
        All other images are illustrations drawn for this site. Replace them
        with real photos of the cafe (same file name) when you have them:
        hero.webp                  Home hero: cafe front at night (left side dark for the text)
        facade.webp                Cafe front at night (no dark shade)
        outdoor.webp               Lit entrance walkway
        interior-1.webp            Main seating area
        interior-2.webp            Green-panel corner
        coffee-bar.webp            Coffee counter
        frappe.webp                Tiramisu Frappe
        vietnamese-cold-brew.webp  Vietnamese Cold Brew
        cranberry-cold-brew.webp   Cranberry Cold Brew
        hot-chocolate.webp         Hazelnut Hot Chocolate
        grilled-cheese.webp        Grilled Cheese Sandwich
        garlic-bread.webp          Cheese Garlic Bread
        live-music.webp            Live music night
        cupid-fest.webp            Cupid Fest
        lights-and-lattes.webp     Diwali bazaar
        banner-about.webp          Dark photo behind the About page title
        banner-menu.webp           Dark photo behind the Menu page title
        banner-gallery.webp        Dark photo behind the Gallery page title
        banner-book.webp           Dark photo behind the Book page title
        (Banner photos must be dark so the white title stays readable.)

HOW TO REPLACE A PHOTO
1. Take the photo yourself at the cafe, or ask the cafe to send it.
2. Convert it to WebP (free: squoosh.app) and keep it under about 300 KB.
3. Give it EXACTLY the same file name (for example hero.webp).
4. Put it in the images folder and replace the old file. No code changes needed.

BEFORE SUBMITTING - THINGS TO REPLACE
- index.html: [TO REPLACE: reviewer name] in the third review card.
- Confirm with the cafe that 9971980493 is also their WhatsApp number.
- Confirm food prices with the cafe (menu.html note already says prices may change).

HOW THE BOOKING FORM WORKS
- The cafe has no email, so the form sends the booking as a WhatsApp message.
- "Check my booking" checks every field with JavaScript.
- If everything is correct, the "Send on WhatsApp" button appears.
- The form's action is https://wa.me/919971980493 - WhatsApp opens with the
  booking message already typed. The guest just presses send.

OPTIONAL: USE A GOOGLE FORM INSTEAD OF WHATSAPP
1. Make a Google Form with the same questions (name, phone, guests, date/time, occasion).
2. Click the 3 dots > "Get pre-filled link", fill dummy answers, click "Get link".
3. The link shows entry.XXXXXXX numbers for each question.
4. In contact.html change the form action to:
   https://docs.google.com/forms/d/e/YOUR_FORM_ID/formResponse
5. Change each input's name to its entry number, for example name="entry.1234567".
6. Bookings will then appear in the Google Form's Responses tab.

HOW TO TEST ON YOUR COMPUTER
Open the folder and double-click index.html. It opens in your browser.
