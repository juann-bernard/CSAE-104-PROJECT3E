
 // ========================================
 // SPLASH SCREEN
 // ========================================

const splashScreen = document.getElementById("splashScreen");
const skipSplash = document.getElementById("skipSplash");

function hideSplash() {

    if (!splashScreen || splashScreen.classList.contains("is-hidden")) {
        return;
    }

    splashScreen.classList.add("is-hidden");

    window.setTimeout(() => {
        splashScreen.setAttribute("aria-hidden", "true");
    }, 700);

}

// SKIP SPLASH SCREEN
if (skipSplash) {
    skipSplash.addEventListener("click", hideSplash);
}

// AUTOMATICALLY HIDE SPLASH SCREEN
window.addEventListener("load", () => {
    window.setTimeout(hideSplash, 2600);
});


// ========================================
// SHOW LOGIN OR REGISTRATION FORM
// ========================================

function showForm(type) {

    const overlay = document.getElementById("authOverlay");
    const login = document.getElementById("loginForm");
    const register = document.getElementById("registerForm");

    if (!overlay || !login || !register) {
        return;
    }

    overlay.style.display = "flex";

    if (type === "login") {

        login.style.display = "block";
        register.style.display = "none";

    }
    else if (type === "register") {

        login.style.display = "none";
        register.style.display = "block";

    }

}


// ========================================
// CLOSE LOGIN OR REGISTRATION FORM
// ========================================

function closeForm() {

    const overlay = document.getElementById("authOverlay");

    if (overlay) {
        overlay.style.display = "none";
    }

}


// ========================================
// CLOSE WHEN CLICKING OUTSIDE THE FORM
// ========================================

const authOverlay = document.getElementById("authOverlay");

if (authOverlay) {

    authOverlay.addEventListener("click", function(event) {

        if (event.target === this) {
            closeForm();
        }

    });

}


// ========================================
// CLOSE USING ESCAPE KEY
// ========================================

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeForm();
    }

});


// ========================================
// POST A NOTICE FUNCTION
// ========================================

const postNoticeForm = document.querySelector("#submit form");

if (postNoticeForm) {

    postNoticeForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // GET FORM VALUES
        const title = document.getElementById("title").value.trim();
        const category = document.getElementById("category").value;
        const date = document.getElementById("date").value;
        const message = document.getElementById("message").value.trim();
        const email = document.getElementById("email").value.trim();

        // CHECK REQUIRED FIELDS
        if (!title || !message || !email) {
            alert("Please complete all required fields.");
            return;
        }

        // GET LATEST NOTICES CONTAINER
        const noticeContainer = document.querySelector(".notice-container");

        if (!noticeContainer) {
            alert("Latest Notices section was not found.");
            return;
        }

        // CREATE NEW NOTICE
        const newNotice = document.createElement("article");
        newNotice.classList.add("notice");

        // NOTICE TITLE
        const noticeTitle = document.createElement("h3");
        noticeTitle.textContent = title;

        // NOTICE CATEGORY
        const noticeCategory = document.createElement("p");
        noticeCategory.textContent =
            "Category: " + category.charAt(0).toUpperCase() + category.slice(1);

        // NOTICE DATE
        const noticeDate = document.createElement("p");

        if (date) {
            noticeDate.textContent = "Date: " + date;
        } else {
            noticeDate.textContent = "Date: Not specified";
        }

        // NOTICE MESSAGE
        const noticeMessage = document.createElement("p");
        noticeMessage.textContent = message;

        // NOTICE EMAIL
        const noticeEmail = document.createElement("p");
        noticeEmail.textContent = "Posted by: " + email;

        // ADD ELEMENTS TO NOTICE
        newNotice.appendChild(noticeTitle);
        newNotice.appendChild(noticeCategory);
        newNotice.appendChild(noticeDate);
        newNotice.appendChild(noticeMessage);
        newNotice.appendChild(noticeEmail);

        // ADD NOTICE TO THE TOP OF THE LIST
        noticeContainer.prepend(newNotice);

        // SUCCESS MESSAGE
        alert("Your notice has been posted successfully!");

        // CLEAR FORM
        postNoticeForm.reset();

        // SCROLL TO LATEST NOTICES
        document.getElementById("notices").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

}


// ========================================
// LIGHT AND DARK MODE TOGGLE
// ========================================

const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {

    themeToggle.addEventListener("click", function() {

        // SWITCH WEBSITE THEME
        document.body.classList.toggle("dark-mode");

        // CHECK CURRENT THEME
        const isDarkMode = document.body.classList.contains("dark-mode");

        // CHANGE EMOJI AND BUTTON LABEL
        if (isDarkMode) {

            // DARK MODE
            themeToggle.textContent = "🌙";

            themeToggle.setAttribute(
                "aria-label",
                "Switch to light mode"
            );

            themeToggle.setAttribute(
                "title",
                "Switch to light mode"
            );

        } else {

            // LIGHT MODE
            themeToggle.textContent = "☀️";

            themeToggle.setAttribute(
                "aria-label",
                "Switch to dark mode"
            );

            themeToggle.setAttribute(
                "title",
                "Switch to dark mode"
            );

        }

    });

}
