
/* ========================================
   ANDUYAN NATIONAL HIGH SCHOOL
   MAIN JAVASCRIPT
======================================== */


/* ========================================
   1. SPLASH SCREEN
======================================== */

const splashScreen = document.getElementById("splashScreen");
const skipSplash = document.getElementById("skipSplash");

function hideSplash() {
    if (!splashScreen) return;

    splashScreen.classList.add("is-hidden");
    splashScreen.setAttribute("aria-hidden", "true");
}

if (skipSplash) {
    skipSplash.addEventListener("click", hideSplash);
}

if (splashScreen) {
    window.addEventListener("load", () => {
        setTimeout(hideSplash, 2600);
    });
}


/* ========================================
   2. PAGE NAVIGATION
======================================== */

const navLinks = document.querySelectorAll(".nav-link");

const pages = document.querySelectorAll(".page-content");

function showPage(pageName, updateAddress = true) {

    const selectedPage = document.getElementById("page-" + pageName);

    if (!selectedPage) return;

    // Hide all pages
    pages.forEach(page => {
        page.classList.remove("active-page");
    });

    // Show selected page
    selectedPage.classList.add("active-page");

    // Update active navigation
    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.dataset.page === pageName) {
            link.classList.add("active");
        }

    });

    // Update URL hash
    if (updateAddress) {
        history.pushState(null, "", "#" + pageName);
    }

    // Clear previous search highlights
    clearSearchHighlights();

    // Hide old search results
    const searchResultsMessage =
        document.getElementById("searchResultsMessage");

    if (searchResultsMessage) {
        searchResultsMessage.hidden = true;
        searchResultsMessage.textContent = "";
    }

    // Scroll to top
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// Navigation click events
navLinks.forEach(link => {

    link.addEventListener("click", event => {

        event.preventDefault();

        const pageName = link.dataset.page;

        showPage(pageName);

    });

});


// Load page based on URL hash
function loadPageFromHash() {

    const pageName = location.hash.replace("#", "") || "home";

    const validPages = [
        "home",
        "about",
        "facilities",
        "gradelevel",
        "contact"
    ];

    showPage(
        validPages.includes(pageName) ? pageName : "home",
        false
    );
}

window.addEventListener("DOMContentLoaded", loadPageFromHash);

window.addEventListener("popstate", loadPageFromHash);
window.addEventListener("hashchange", loadPageFromHash);


/* ========================================
   3. LOGIN AND REGISTRATION
======================================== */

const authOverlay = document.getElementById("authOverlay");

const loginFormSection = document.getElementById("loginForm");

const registerFormSection = document.getElementById("registerForm");

const loginLink = document.getElementById("loginLink");

const registerLink = document.getElementById("registerLink");

const closeAuth = document.getElementById("closeAuth");

const switchToRegister = document.getElementById("switchToRegister");

const switchToLogin = document.getElementById("switchToLogin");


function showForm(type) {

    if (!authOverlay) return;

    authOverlay.style.display = "flex";

    loginFormSection.style.display =
        type === "login" ? "block" : "none";

    registerFormSection.style.display =
        type === "register" ? "block" : "none";

}


function closeForm() {

    if (authOverlay) {
        authOverlay.style.display = "none";
    }

}


if (loginLink) {
    loginLink.addEventListener("click", event => {
        event.preventDefault();
        showForm("login");
    });
}

if (registerLink) {
    registerLink.addEventListener("click", event => {
        event.preventDefault();
        showForm("register");
    });
}

if (closeAuth) {
    closeAuth.addEventListener("click", closeForm);
}

if (switchToRegister) {
    switchToRegister.addEventListener("click", event => {
        event.preventDefault();
        showForm("register");
    });
}

if (switchToLogin) {
    switchToLogin.addEventListener("click", event => {
        event.preventDefault();
        showForm("login");
    });
}


// Close modal when clicking outside
if (authOverlay) {

    authOverlay.addEventListener("click", event => {

        if (event.target === authOverlay) {
            closeForm();
        }

    });

}


// Close modal using Escape
document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeForm();
    }

});


/* ========================================
   4. REGISTRATION PASSWORD VALIDATION
======================================== */

const registerForm = document.getElementById("registerFormSubmit");

if (registerForm) {

    registerForm.addEventListener("submit", event => {

        event.preventDefault();

        const password =
            document.getElementById("regPassword").value;

        const confirmPassword =
            document.getElementById("confirmPassword").value;

        if (password !== confirmPassword) {

            alert("Passwords do not match!");

            return;

        }

        alert(
            "Registration form submitted! " +
            "A database is needed to save your account."
        );

        registerForm.reset();

        closeForm();

    });

}


/* ========================================
   5. LOGIN DEMONSTRATION
======================================== */

const loginForm = document.getElementById("loginFormSubmit");

if (loginForm) {

    loginForm.addEventListener("submit", event => {

        event.preventDefault();

        alert(
            "Login demonstration only. " +
            "Connect a secure authentication system " +
            "to enable real login."
        );

        loginForm.reset();

        closeForm();

    });

}


/* ========================================
   6. POST A NOTICE
======================================== */

const postNoticeForm = document.getElementById("postNoticeForm");

if (postNoticeForm) {

    postNoticeForm.addEventListener("submit", event => {

        event.preventDefault();

        const title =
            document.getElementById("title").value.trim();

        const category =
            document.getElementById("category").value;

        const date =
            document.getElementById("date").value;

        const message =
            document.getElementById("message").value.trim();

        const email =
            document.getElementById("email").value.trim();


        if (!title || !message || !email) {

            alert("Please complete all required fields.");

            return;

        }


        const noticeContainer =
            document.querySelector(".notice-container");

        if (!noticeContainer) return;


        // Create new notice
        const newNotice = document.createElement("article");

        newNotice.className = "notice";


        const heading = document.createElement("h3");

        heading.textContent = title;


        const categoryText = document.createElement("p");

        categoryText.textContent = "Category: " + category;


        const dateText = document.createElement("p");

        dateText.textContent = date
            ? "Date: " + date
            : "Date: Not specified";


        const messageText = document.createElement("p");

        messageText.textContent = message;


        const emailText = document.createElement("p");

        emailText.textContent = "Posted by: " + email;


        newNotice.append(
            heading,
            categoryText,
            dateText,
            messageText,
            emailText
        );


        // Add notice to Latest Notices
        noticeContainer.prepend(newNotice);


        alert("Notice added to the current page!");


        postNoticeForm.reset();


        // Go to Home page
        showPage("home");

        document.getElementById("notices").scrollIntoView({
            behavior: "smooth"
        });

    });

}


/* ========================================
   7. LIGHT AND DARK MODE
   COMPLETE THEME FUNCTIONALITY
======================================== */

const themeToggle = document.getElementById("themeToggle");

// Restore saved theme when website loads
function loadSavedTheme() {

    let savedTheme = "light";

    try {
        savedTheme = localStorage.getItem("anhs-theme") || "light";
    } catch (error) {
        console.warn("Unable to load saved theme.");
    }

    document.body.classList.toggle(
        "dark-mode",
        savedTheme === "dark"
    );

    updateThemeButton();
}


// Update theme toggle icon and accessibility label
function updateThemeButton() {

    if (!themeToggle) return;

    const isDarkMode =
        document.body.classList.contains("dark-mode");

    if (isDarkMode) {

        themeToggle.textContent = "🌙";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

        themeToggle.title = "Switch to light mode";

    } else {

        themeToggle.textContent = "☀️";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );

        themeToggle.title = "Switch to dark mode";

    }

}


// Toggle between light and dark mode
if (themeToggle) {

    themeToggle.addEventListener("click", function() {

        const isDarkMode =
            document.body.classList.toggle("dark-mode");

        // Save selected theme
        try {

            localStorage.setItem(
                "anhs-theme",
                isDarkMode ? "dark" : "light"
            );

        } catch (error) {

            console.warn("Unable to save theme preference.");

        }

        // Update icon
        updateThemeButton();

    });

}


// Apply saved theme on page load
loadSavedTheme();


/* ========================================
   8. WEBSITE SEARCH
   SEARCH ALL FIVE SECTIONS
======================================== */

const noticeSearchForm =
    document.getElementById("noticeSearchForm");

const searchInput =
    document.getElementById("searchInput");

const clearSearchButton =
    document.getElementById("clearSearch");

const searchResultsMessage =
    document.getElementById("searchResultsMessage");


const searchablePages = {

    home: "Home",

    about: "About Us",

    facilities: "Facilities",

    gradelevel: "Grade Levels",

    contact: "Contact Us"

};


let searchTimer;


/* ========================================
   CLEAR SEARCH HIGHLIGHTS
======================================== */

function clearWordHighlights() {

    document.querySelectorAll("mark.search-word-highlight")
        .forEach(mark => {

            const parent = mark.parentNode;

            if (parent) {

                mark.replaceWith(
                    document.createTextNode(mark.textContent)
                );

                parent.normalize();

            }

        });

}


function clearSectionHighlights() {

    document.querySelectorAll(".search-highlight")
        .forEach(element => {

            element.classList.remove("search-highlight");

        });

}


function clearSearchHighlights() {

    clearWordHighlights();

    clearSectionHighlights();

}


/* ========================================
   HIGHLIGHT MATCHING WORDS
======================================== */

function highlightWords(root, keyword) {

    if (!root || !keyword) return;

    const escaped = keyword.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
    );

    const regex = new RegExp(escaped, "gi");

    const walker = document.createTreeWalker(
        root,
        NodeFilter.SHOW_TEXT,
        {

            acceptNode(node) {

                const parent = node.parentElement;

                if (!parent || !node.nodeValue.trim()) {
                    return NodeFilter.FILTER_REJECT;
                }

                if (
                    parent.closest(
                        "script, style, input, textarea, select, button, mark"
                    )
                ) {

                    return NodeFilter.FILTER_REJECT;

                }

                return NodeFilter.FILTER_ACCEPT;

            }

        }
    );


    const nodes = [];

    while (walker.nextNode()) {

        nodes.push(walker.currentNode);

    }


    nodes.forEach(node => {

        const text = node.nodeValue;

        const matches = [...text.matchAll(regex)];

        if (!matches.length) return;


        const fragment = document.createDocumentFragment();

        let lastIndex = 0;


        matches.forEach(match => {

            const index = match.index;

            fragment.appendChild(
                document.createTextNode(
                    text.slice(lastIndex, index)
                )
            );


            const mark = document.createElement("mark");

            mark.className = "search-word-highlight";

            mark.textContent = match[0];

            fragment.appendChild(mark);


            lastIndex = index + match[0].length;

        });


        fragment.appendChild(
            document.createTextNode(
                text.slice(lastIndex)
            )
        );


        node.replaceWith(fragment);

    });

}


/* ========================================
   SEARCH ALL WEBSITE PAGES
======================================== */

function searchWholeWebsite() {

    if (!searchInput) return;

    const keyword = searchInput.value.trim();

    clearSearchHighlights();


    if (clearSearchButton) {

        clearSearchButton.classList.toggle(
            "visible",
            keyword.length > 0
        );

    }


    if (!keyword) {

        searchResultsMessage.hidden = true;

        searchResultsMessage.textContent = "";

        return;

    }


    const lowerKeyword = keyword.toLowerCase();

    let results = [];

    let firstMatchingPage = null;


    // Search all five pages
    Object.keys(searchablePages).forEach(pageName => {

        const page = document.getElementById(
            "page-" + pageName
        );

        if (!page) return;


        const text = page.textContent.toLowerCase();

        if (text.includes(lowerKeyword)) {

            results.push({
                name: searchablePages[pageName],
                page: page,
                pageName: pageName
            });

            if (!firstMatchingPage) {

                firstMatchingPage = pageName;

            }

        }

    });


    // No results
    if (results.length === 0) {

        searchResultsMessage.hidden = false;

        searchResultsMessage.classList.add("search-no-results");

        searchResultsMessage.textContent =
            'No results found for "' + keyword +
            '". Try another keyword.';

        return;

    }


    // Display first matching page
    showPage(firstMatchingPage, true);


    // Highlight matching sections
    const activePage = document.getElementById(
        "page-" + firstMatchingPage
    );

    highlightWords(activePage, keyword);


    // Show search results
    searchResultsMessage.hidden = false;

    searchResultsMessage.classList.remove("search-no-results");

    searchResultsMessage.textContent =
        results.length +
        ' matching page(s) found for "' +
        keyword +
        '": ' +
        results.map(result => result.name).join(", ") +
        ". The first matching page is displayed.";


    // Scroll to matching page
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* ========================================
   SEARCH WHILE TYPING
======================================== */

if (searchInput) {

    searchInput.addEventListener("input", () => {

        clearTimeout(searchTimer);

        searchTimer = setTimeout(() => {

            if (searchInput.value.trim()) {

                searchWholeWebsite();

            } else {

                resetWebsiteSearch();

            }

        }, 400);

    });

}


/* ========================================
   SEARCH BUTTON
======================================== */

if (noticeSearchForm) {

    noticeSearchForm.addEventListener("submit", event => {

        event.preventDefault();

        clearTimeout(searchTimer);

        searchWholeWebsite();

    });

}


/* ========================================
   CLEAR SEARCH
======================================== */

function resetWebsiteSearch() {

    clearSearchHighlights();

    if (searchInput) {

        searchInput.value = "";

    }

    if (searchResultsMessage) {

        searchResultsMessage.hidden = true;

        searchResultsMessage.textContent = "";

        searchResultsMessage.classList.remove(
            "search-no-results"
        );

    }

    if (clearSearchButton) {

        clearSearchButton.classList.remove("visible");

    }

}


if (clearSearchButton) {

    clearSearchButton.addEventListener("click", () => {

        resetWebsiteSearch();

        searchInput.focus();

    });

}


/* ========================================
   END OF APP.JS
======================================== */
