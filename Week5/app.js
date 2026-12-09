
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

if (skipSplash) {
    skipSplash.addEventListener("click", hideSplash);
}

window.addEventListener("load", () => {
    window.setTimeout(hideSplash, 2600);
});


// ========================================
// LOGIN AND REGISTRATION MODAL
// ========================================

function showForm(type) {
    const overlay = document.getElementById("authOverlay");
    const login = document.getElementById("loginForm");
    const register = document.getElementById("registerForm");

    if (!overlay || !login || !register) return;

    overlay.style.display = "flex";

    if (type === "login") {
        login.style.display = "block";
        register.style.display = "none";
    } else if (type === "register") {
        login.style.display = "none";
        register.style.display = "block";
    }
}

function closeForm() {
    const overlay = document.getElementById("authOverlay");

    if (overlay) {
        overlay.style.display = "none";
    }
}

const authOverlay = document.getElementById("authOverlay");

if (authOverlay) {
    authOverlay.addEventListener("click", function(event) {
        if (event.target === this) {
            closeForm();
        }
    });
}

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeForm();
    }
});


// ========================================
// POST A NOTICE
// ========================================

const postNoticeForm = document.getElementById("postNoticeForm");

if (postNoticeForm) {
    postNoticeForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const title = document.getElementById("title").value.trim();
        const category = document.getElementById("category").value;
        const date = document.getElementById("date").value;
        const message = document.getElementById("message").value.trim();
        const email = document.getElementById("email").value.trim();

        if (!title || !message || !email) {
            alert("Please complete all required fields.");
            return;
        }

        const noticeContainer = document.querySelector(".notice-container");

        if (!noticeContainer) {
            alert("Latest Notices section was not found.");
            return;
        }

        const newNotice = document.createElement("article");
        newNotice.classList.add("notice");

        const noticeTitle = document.createElement("h3");
        noticeTitle.textContent = title;

        const noticeCategory = document.createElement("p");
        noticeCategory.textContent = "Category: " + category;

        const noticeDate = document.createElement("p");
        noticeDate.textContent = date
            ? "Date: " + date
            : "Date: Not specified";

        const noticeMessage = document.createElement("p");
        noticeMessage.textContent = message;

        const noticeEmail = document.createElement("p");
        noticeEmail.textContent = "Posted by: " + email;

        newNotice.append(
            noticeTitle,
            noticeCategory,
            noticeDate,
            noticeMessage,
            noticeEmail
        );

        noticeContainer.prepend(newNotice);

        alert("Your notice has been posted successfully!");

        postNoticeForm.reset();

        // Update search results if a keyword is active.
        if (searchInput && searchInput.value.trim()) {
            searchWholeWebsite();
        }

        document.getElementById("notices").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
}


// ========================================
// LIGHT AND DARK MODE
// ========================================

const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
    themeToggle.addEventListener("click", function() {
        document.body.classList.toggle("dark-mode");

        const isDarkMode =
            document.body.classList.contains("dark-mode");

        if (isDarkMode) {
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


// ========================================
// FULL WEBSITE SEARCH
// ========================================

const noticeSearchForm =
    document.getElementById("noticeSearchForm");

const searchInput =
    document.getElementById("searchInput");

const clearSearchButton =
    document.getElementById("clearSearch");

const searchResultsMessage =
    document.getElementById("searchResultsMessage");

let searchMatches = [];


// CONTENT AREAS TO SEARCH
const searchableSelectors = [
    ".topbar",
    ".header",
    ".hero",
    ".notices-section",
    ".post-notice-card",
    ".bottom-section",
    ".announcement-details",
    ".footer",

    // ABOUT US PAGE CONTENT
    "main .about-content",
    "main .about-section",
    "main .about-us",
    "main .about-card",
    "main .school-history",
    "main .school-profile",
    "main .school-information",
    "main .mission-vision",

    // FACILITIES PAGE CONTENT
    "main .facilities-section",
    "main .facility-card",

    // GRADE LEVEL PAGE CONTENT
    "main .grade-level-section",
    "main .grade-card",

    // CONTACT PAGE CONTENT
    "main .contact-section",
    "main .contact-card"
];


// GET SEARCHABLE ELEMENTS
function getSearchableElements() {
    const elements = new Set();

    searchableSelectors.forEach(selector => {
        document.querySelectorAll(selector).forEach(element => {
            if (
                !element.closest(".auth-overlay") &&
                !element.closest(".nav-search") &&
                !element.closest(".search-results-message")
            ) {
                elements.add(element);
            }
        });
    });

    // Include every notice, including newly posted notices.
    document.querySelectorAll(".notice").forEach(element => {
        elements.add(element);
    });

    return Array.from(elements);
}


// REMOVE OLD WORD HIGHLIGHTS
function clearWordHighlights() {
    document.querySelectorAll("mark.search-word-highlight").forEach(mark => {
        const parent = mark.parentNode;

        if (parent) {
            mark.replaceWith(document.createTextNode(mark.textContent));
            parent.normalize();
        }
    });
}


// REMOVE SECTION OUTLINES
function clearSectionHighlights() {
    document.querySelectorAll(".search-highlight").forEach(element => {
        element.classList.remove("search-highlight");
    });
}


// CLEAR ALL SEARCH HIGHLIGHTS
function clearSearchHighlights() {
    clearWordHighlights();
    clearSectionHighlights();
}


// HIGHLIGHT WORDS WITHOUT REPLACING ORIGINAL HTML
function highlightWords(root, keyword) {
    if (!root || !keyword) return;

    const escapedKeyword = keyword.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
    );

    const regex = new RegExp(escapedKeyword, "gi");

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
                        "script, style, input, textarea, select, button, mark, .nav-search, .search-results-message, .auth-overlay"
                    )
                ) {
                    return NodeFilter.FILTER_REJECT;
                }

                return NodeFilter.FILTER_ACCEPT;
            }
        }
    );

    const textNodes = [];

    while (walker.nextNode()) {
        textNodes.push(walker.currentNode);
    }

    textNodes.forEach(textNode => {
        const text = textNode.nodeValue;
        const matches = [...text.matchAll(regex)];

        if (!matches.length) return;

        const fragment = document.createDocumentFragment();
        let lastIndex = 0;

        matches.forEach(match => {
            const matchIndex = match.index;
            const matchedText = match[0];

            if (matchIndex > lastIndex) {
                fragment.appendChild(
                    document.createTextNode(
                        text.slice(lastIndex, matchIndex)
                    )
                );
            }

            const mark = document.createElement("mark");
            mark.className = "search-word-highlight";
            mark.textContent = matchedText;

            fragment.appendChild(mark);

            lastIndex = matchIndex + matchedText.length;
        });

        if (lastIndex < text.length) {
            fragment.appendChild(
                document.createTextNode(text.slice(lastIndex))
            );
        }

        textNode.replaceWith(fragment);
    });
}


// SHOW SEARCH MESSAGE
function showSearchMessage(message, isError = false) {
    if (!searchResultsMessage) return;

    searchResultsMessage.hidden = false;
    searchResultsMessage.textContent = message;

    searchResultsMessage.classList.toggle(
        "search-no-results",
        isError
    );
}


// RESET SEARCH
function resetWebsiteSearch() {
    clearSearchHighlights();

    searchMatches = [];

    if (searchResultsMessage) {
        searchResultsMessage.hidden = true;
        searchResultsMessage.textContent = "";
        searchResultsMessage.classList.remove("search-no-results");
    }

    if (clearSearchButton) {
        clearSearchButton.classList.remove("visible");
    }
}


// SEARCH WEBSITE CONTENT
function searchWholeWebsite() {
    if (!searchInput) return;

    const keyword = searchInput.value.trim();

    clearSearchHighlights();
    searchMatches = [];

    if (clearSearchButton) {
        clearSearchButton.classList.toggle(
            "visible",
            keyword.length > 0
        );
    }

    if (!keyword) {
        resetWebsiteSearch();
        return;
    }

    const searchableElements = getSearchableElements();
    const matchedElements = new Set();

    // Find matching sections without counting nested sections twice.
    searchableElements.forEach(element => {
        const text = element.textContent || "";

        if (text.toLowerCase().includes(keyword.toLowerCase())) {
            const hasMatchedParent = [...matchedElements].some(parent =>
                parent.contains(element)
            );

            if (!hasMatchedParent) {
                [...matchedElements].forEach(existing => {
                    if (element.contains(existing)) {
                        matchedElements.delete(existing);
                    }
                });

                matchedElements.add(element);
            }
        }
    });

    searchMatches = [...matchedElements];

    if (searchMatches.length === 0) {
        showSearchMessage(
            'No results found for "' + keyword +
            '". Please try another keyword.',
            true
        );

        return;
    }

    // Highlight the exact matching words.
    searchMatches.forEach(element => {
        element.classList.add("search-highlight");
        highlightWords(element, keyword);
    });

    showSearchMessage(
        searchMatches.length +
        ' matching section(s) found for "' +
        keyword +
        '". The matching words are highlighted.'
    );
}


// SEARCH WHILE TYPING
if (searchInput) {
    searchInput.addEventListener("input", function() {
        searchWholeWebsite();
    });
}


// SEARCH BUTTON
if (noticeSearchForm) {
    noticeSearchForm.addEventListener("submit", function(event) {
        event.preventDefault();

        searchWholeWebsite();

        if (searchMatches.length > 0) {
            searchMatches[0].scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        } else if (searchInput && searchInput.value.trim()) {
            searchInput.focus();
        }
    });
}


// CLEAR SEARCH BUTTON
if (clearSearchButton) {
    clearSearchButton.addEventListener("click", function() {
        if (searchInput) {
            searchInput.value = "";
            searchInput.focus();
        }

        resetWebsiteSearch();
    });
}


// CLEAR SEARCH USING THE KEYBOARD
if (searchInput) {
    searchInput.addEventListener("search", function() {
        if (!this.value.trim()) {
            resetWebsiteSearch();
        }
    });
}


// ========================================
// END OF JAVASCRIPT
// ========================================
