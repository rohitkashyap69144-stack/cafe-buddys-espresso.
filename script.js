/*
    Cafe Buddy's Espresso - script.js
    One JavaScript file for all pages. It is loaded at the bottom of each page.

    Features:
    1. Mobile menu toggle (every page)
    2. Menu category filter (menu.html)
    3. "Let Buddy pick" random drink or dish (menu.html)
    4. Photo slider with auto-play (gallery.html)
    5. Booking form check + WhatsApp message (contact.html)

    Each feature first checks that its elements exist on the page,
    because not every page has every feature.
*/

document.addEventListener("DOMContentLoaded", function () {

    /* ---------- 1. Mobile menu toggle ---------- */

    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    if (menuToggle !== null) {
        menuToggle.addEventListener("click", function () {
            // Add the "open" class if it is missing, remove it if it is there
            navLinks.classList.toggle("open");

            // Change the button text so the user knows what it will do
            if (navLinks.classList.contains("open")) {
                menuToggle.innerText = "✕ Close";
            } else {
                menuToggle.innerText = "☰ Menu";
            }
        });
    }


    /* ---------- 2. Menu category filter ---------- */

    const filterButtons = document.getElementsByClassName("filter-btn");
    const menuCards = document.getElementsByClassName("menu-card");
    const filterBar = document.querySelector(".filter-bar");

    if (filterBar !== null) {
        // Event delegation: one listener on the bar handles all the buttons
        filterBar.addEventListener("click", function (e) {
            let clickedButton = e.target;

            // If the photo inside a button was clicked, use its parent button
            if (!clickedButton.classList.contains("filter-btn")) {
                clickedButton = clickedButton.parentElement;
            }

            // Ignore clicks on the empty space between buttons
            if (!clickedButton.classList.contains("filter-btn")) {
                return;
            }

            const category = clickedButton.getAttribute("value");

            // Move the "active" style to the clicked button
            for (const button of filterButtons) {
                button.classList.remove("active");
            }
            clickedButton.classList.add("active");

            // Show cards in the chosen category, hide the others
            for (const card of menuCards) {
                if (category === "all" || card.classList.contains(category)) {
                    card.classList.remove("hidden");
                } else {
                    card.classList.add("hidden");
                }
            }

            // Clear the old random pick when the filter changes
            const randomResult = document.getElementById("random-result");
            randomResult.textContent = "";
        });
    }


    /* ---------- 3. "Let Buddy pick" random item ---------- */

    const randomButton = document.getElementById("random-btn");

    if (randomButton !== null) {
        randomButton.addEventListener("click", function () {
            // Collect only the cards that are visible right now
            const visibleCards = [];
            for (const card of menuCards) {
                card.classList.remove("picked");
                if (!card.classList.contains("hidden")) {
                    visibleCards.push(card);
                }
            }

            // Pick a random index between 0 and (length - 1)
            const randomIndex = Math.floor(Math.random() * visibleCards.length);
            const chosenCard = visibleCards[randomIndex];

            const itemName = chosenCard.querySelector("h3").textContent;
            const itemPrice = chosenCard.querySelector(".price").textContent;

            const randomResult = document.getElementById("random-result");
            randomResult.textContent = `Buddy picks: ${itemName} (${itemPrice}). Great choice! ☕`;

            // Highlight the chosen card for 3 seconds
            chosenCard.classList.add("picked");
            setTimeout(function () {
                chosenCard.classList.remove("picked");
            }, 3000);
        });
    }


    /* ---------- 4. Gallery slider ---------- */

    const slider = document.getElementById("slider");

    if (slider !== null) {
        const slides = document.getElementsByClassName("slide");
        const prevButton = document.getElementById("prev-slide");
        const nextButton = document.getElementById("next-slide");
        const counter = document.getElementById("slide-counter");
        let currentIndex = 0;

        // Shows the slide at position "index" and hides the rest
        function showSlide(index) {
            slides[currentIndex].classList.remove("active");
            // Modular arithmetic: after the last slide we go back to 0
            currentIndex = (index + slides.length) % slides.length;
            slides[currentIndex].classList.add("active");
            counter.textContent = `${currentIndex + 1} / ${slides.length}`;
        }

        nextButton.addEventListener("click", function () {
            showSlide(currentIndex + 1);
        });

        prevButton.addEventListener("click", function () {
            showSlide(currentIndex - 1);
        });

        // Auto-play: move to the next slide every 4 seconds
        setInterval(function () {
            showSlide(currentIndex + 1);
        }, 4000);
    }


    /* ---------- 5. Booking form check ---------- */

    const bookingForm = document.getElementById("booking-form");

    if (bookingForm !== null) {
        const checkButton = document.getElementById("check-btn");
        const sendButton = document.getElementById("send-btn");
        const formMessage = document.getElementById("form-message");
        const whatsappText = document.getElementById("whatsapp-text");

        // Shows a message box under the form (red for error, green for success)
        function showMessage(text, type) {
            formMessage.textContent = text;
            formMessage.classList.remove("hidden", "error", "success");
            formMessage.classList.add(type);
        }

        // Returns true if every character of the text is a digit 0-9
        function isAllDigits(text) {
            const digits = "0123456789";
            for (const character of text) {
                if (digits.indexOf(character) === -1) {
                    return false;
                }
            }
            return true;
        }

        checkButton.addEventListener("click", function () {
            // Read and clean the values the user typed
            const name = document.getElementById("guest-name").value.trim();
            const phone = document.getElementById("guest-phone").value.trim();
            const guests = parseInt(document.getElementById("guest-count").value);
            const when = document.getElementById("guest-when").value.trim();

            // Find which occasion radio button is ticked
            let occasion = "";
            const occasionOptions = bookingForm.querySelectorAll(".choice input");
            for (const option of occasionOptions) {
                if (option.checked) {
                    occasion = option.getAttribute("value");
                }
            }

            // Check each field and collect the problems
            const errors = [];
            if (name.length < 2) {
                errors.push("Please enter your name.");
            }
            if (phone.length !== 10 || !isAllDigits(phone)) {
                errors.push("Please enter a 10-digit phone number (numbers only).");
            }
            // parseInt gives NaN for an empty box, and NaN fails both checks below
            if (!(guests >= 1 && guests <= 30)) {
                errors.push("Number of guests should be between 1 and 30.");
            }
            if (when.length < 3) {
                errors.push("Please tell us the date and time you want.");
            }
            if (occasion === "") {
                errors.push("Please choose an occasion.");
            }

            if (errors.length > 0) {
                // Show every problem on its own line
                showMessage(errors.join("\n"), "error");
                sendButton.classList.add("hidden");
                return;
            }

            // Everything is fine: build the WhatsApp message with a template literal.
            // A text input cannot hold line breaks, so the parts are joined with " | ".
            const message = `Hi Cafe Buddy's Espresso! I'd like to book a table. Name: ${name} | Phone: ${phone} | Guests: ${guests} | When: ${when} | Occasion: ${occasion}`;
            whatsappText.value = message;

            // A friendlier summary for the screen, one detail per line.
            // textContent (not innerHTML) is used because this is user input.
            const summary = `Looks good! Please check your booking:

Name: ${name}
Phone: ${phone}
Guests: ${guests}
When: ${when}
Occasion: ${occasion}

Tick the WhatsApp box, then press "Send on WhatsApp".`;
            showMessage(summary, "success");
            sendButton.classList.remove("hidden");
        });

        // If the user changes anything after checking, they must check again
        bookingForm.addEventListener("keydown", function () {
            sendButton.classList.add("hidden");
            whatsappText.value = "";
        });
    }

});
