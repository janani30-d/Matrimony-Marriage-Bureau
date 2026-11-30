
document.addEventListener("DOMContentLoaded", function () {

    /* ==========================================
       1. HEADER ELEMENTS
    ========================================== */

    const headerToggle = document.getElementById("vsHeaderToggle");
    const headerNavigation = document.getElementById("vsHeaderNavigation");

    const homeDropdown = document.querySelector(".vs-header-home");

    const homeDropdownLink = homeDropdown
        ? homeDropdown.querySelector(".vs-header-menu-link")
        : null;


    /* ==========================================
       2. DARK MODE BUTTONS
    ========================================== */

    const themeButtons = [
        document.getElementById("vsThemeToggle"),
        document.getElementById("vsThemeToggleMobile")
    ].filter(Boolean);


    /* ==========================================
       3. RTL BUTTONS
    ========================================== */

    const rtlButtons = [
        document.getElementById("vsRtlToggle"),
        document.getElementById("vsRtlToggleMobile")
    ].filter(Boolean);


    /* ==========================================
       4. HAMBURGER MENU OPEN / CLOSE
    ========================================== */

    function closeMenu() {

        if (!headerNavigation || !headerToggle) return;

        headerNavigation.classList.remove("active");

        headerToggle.setAttribute("aria-expanded", "false");
        headerToggle.setAttribute("aria-label", "Open navigation menu");

        headerToggle.innerHTML = '<i class="fas fa-bars"></i>';

        if (homeDropdown) {
            homeDropdown.classList.remove("dropdown-open");
        }
    }


    function openMenu() {

        if (!headerNavigation || !headerToggle) return;

        headerNavigation.classList.add("active");

        headerToggle.setAttribute("aria-expanded", "true");
        headerToggle.setAttribute("aria-label", "Close navigation menu");

        headerToggle.innerHTML = '<i class="fas fa-times"></i>';
    }


    if (headerToggle && headerNavigation) {

        headerToggle.addEventListener("click", function (event) {

            event.stopPropagation();

            const isOpen = headerNavigation.classList.contains("active");

            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }

        });

    }


    /* ==========================================
       5. HOME DROPDOWN
    ========================================== */

    if (homeDropdown && homeDropdownLink) {

        homeDropdownLink.addEventListener("click", function (event) {

            if (window.innerWidth <= 1024) {

                event.preventDefault();
                event.stopPropagation();

                homeDropdown.classList.toggle("dropdown-open");

            }

        });

    }


    /* ==========================================
       6. CLOSE MENU ON OUTSIDE CLICK
    ========================================== */

    document.addEventListener("click", function (event) {

        if (!headerNavigation || !headerToggle) return;

        const clickedInsideMenu = headerNavigation.contains(event.target);
        const clickedToggle = headerToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {
            closeMenu();
        }

    });


    /* ==========================================
       7. CLOSE MENU AFTER NAVIGATION CLICK
    ========================================== */

    if (headerNavigation) {

        const navigationLinks = headerNavigation.querySelectorAll(
            ".vs-header-menu-item:not(.vs-header-home) .vs-header-menu-link, .vs-header-dropdown a"
        );

        navigationLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                if (window.innerWidth <= 1024) {
                    closeMenu();
                }

            });

        });

    }


    /* ==========================================
       8. DARK MODE - APPLY FUNCTION
    ========================================== */

    function applyTheme(isDark) {

        document.documentElement.classList.toggle("dark-mode", isDark);

        themeButtons.forEach(function (button) {

            button.innerHTML = isDark
                ? '<i class="fas fa-sun"></i>'
                : '<i class="fas fa-moon"></i>';

            button.setAttribute(
                "aria-label",
                isDark ? "Switch to light mode" : "Switch to dark mode"
            );

            button.setAttribute(
                "title",
                isDark ? "Switch to light mode" : "Switch to dark mode"
            );

        });

        localStorage.setItem(
            "vivahasangam-theme",
            isDark ? "dark" : "light"
        );

    }


    /* ==========================================
       9. LOAD SAVED DARK MODE
    ========================================== */

    const savedTheme = localStorage.getItem("vivahasangam-theme");

    applyTheme(savedTheme === "dark");


    /* ==========================================
       10. DARK MODE BUTTON CLICK
    ========================================== */

    themeButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const isDark = document.documentElement.classList.contains("dark-mode");

            applyTheme(!isDark);

        });

    });


    /* ==========================================
       11. RTL - APPLY FUNCTION
    ========================================== */

    function applyDirection(isRTL) {

        document.documentElement.setAttribute(
            "dir",
            isRTL ? "rtl" : "ltr"
        );

        rtlButtons.forEach(function (button) {

            // ICON ONLY - NO RTL / LTR TEXT
            button.innerHTML = '<i class="fas fa-right-left"></i>';

            button.setAttribute(
                "aria-label",
                isRTL ? "Switch to LTR layout" : "Switch to RTL layout"
            );

            button.setAttribute(
                "title",
                isRTL ? "Switch to LTR layout" : "Switch to RTL layout"
            );

        });

        localStorage.setItem(
            "vivahasangam-direction",
            isRTL ? "rtl" : "ltr"
        );

    }


    /* ==========================================
       12. LOAD SAVED RTL SETTING
    ========================================== */

    const savedDirection = localStorage.getItem("vivahasangam-direction");

    applyDirection(savedDirection === "rtl");


    /* ==========================================
       13. RTL BUTTON CLICK
    ========================================== */

    rtlButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const isRTL = document.documentElement.getAttribute("dir") === "rtl";

            applyDirection(!isRTL);

        });

    });


    /* ==========================================
       14. WINDOW RESIZE
    ========================================== */

    window.addEventListener("resize", function () {

        if (window.innerWidth > 1024) {
            closeMenu();
        }

    });


    /* ==========================================
       15. ESCAPE KEY - CLOSE MENU
    ========================================== */

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeMenu();
        }

    });


    /* ==========================================
       16. INITIAL MENU STATE
    ========================================== */

    closeMenu();

});











/* ==========================================
   HOME 2 - HERO SECTION JAVASCRIPT
=========================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* ======================================
       BRIDE / GROOM / ANY TAB SELECTION
    ====================================== */

    const profileTabs = document.querySelectorAll(
        ".vs-home2-search-tab"
    );

    const profileTypeInputs = document.querySelectorAll(
        'input[name="profile_type"]'
    );

    function updateProfileTab() {

        profileTabs.forEach(function (tab) {

            const input = tab.querySelector(
                'input[name="profile_type"]'
            );

            if (input && input.checked) {
                tab.classList.add("active");
            } else {
                tab.classList.remove("active");
            }

        });

    }

    profileTypeInputs.forEach(function (input) {

        input.addEventListener("change", function () {
            updateProfileTab();
        });

    });

    // Initial active tab
    updateProfileTab();


    /* ======================================
       PROFILE SEARCH FORM
    ====================================== */

    const profileSearchForm = document.querySelector(
        ".vs-home2-search-form"
    );

    if (profileSearchForm) {

        profileSearchForm.addEventListener(
            "submit",
            function (event) {

                const selectedProfile = document.querySelector(
                    'input[name="profile_type"]:checked'
                );

                if (!selectedProfile) {
                    event.preventDefault();
                    alert("Please select Bride, Groom or Any.");
                    return;
                }

                // Selected profile type is submitted
                // along with the other search fields.

            }
        );

    }

});














/* ==========================================
   PROFILE FILTER - JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const filterForm = document.querySelector(
        ".vs-profile-filter-form"
    );

    if (!filterForm) return;

    const genderOptions = document.querySelectorAll(
        ".vs-profile-gender-option"
    );

    const ageFrom = document.querySelector("#vs-age-from");
    const ageTo = document.querySelector("#vs-age-to");

    // GENDER SELECTION

    genderOptions.forEach(function (option) {

        option.addEventListener("click", function () {

            genderOptions.forEach(function (item) {
                item.classList.remove("active");
            });

            option.classList.add("active");

            const radio = option.querySelector("input");

            if (radio) {
                radio.checked = true;
            }

        });

    });


    // AGE VALIDATION

    filterForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const from = Number(ageFrom.value);
        const to = Number(ageTo.value);

        if (ageFrom.value && ageTo.value && from > to) {

            alert("Age From should not be greater than Age To.");

            ageFrom.focus();

            return;

        }

        // COLLECT FILTER VALUES

        const formData = new FormData(filterForm);

        const filters = Object.fromEntries(
            formData.entries()
        );

        console.log("Selected Profile Filters:", filters);

        // Custom event for connecting profile search results
        document.dispatchEvent(
            new CustomEvent("vsProfileSearch", {
                detail: filters
            })
        );

    });


    // RESET FILTERS

    filterForm.addEventListener("reset", function () {

        setTimeout(function () {

            genderOptions.forEach(function (option) {
                option.classList.remove("active");

                const radio = option.querySelector("input");

                if (radio && radio.value === "bride") {
                    option.classList.add("active");
                }
            });

        }, 0);

    });

});









/* ==========================================
   VIVAHASANGAM - PROFILE RESULTS JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const profileGrid = document.querySelector(
        "#vs-profile-results-grid"
    );

    if (!profileGrid) return;

    const profileCards = Array.from(
        profileGrid.querySelectorAll(".vs-result-profile-card")
    );

    const viewButtons = document.querySelectorAll(
        ".vs-view-toggle-btn"
    );

    const shortlistButtons = document.querySelectorAll(
        ".vs-profile-shortlist"
    );

    const sortSelect = document.querySelector(
        "#vs-sort-profiles"
    );

    const pagination = document.querySelector(
        ".vs-results-pagination"
    );

    const pageButtons = document.querySelectorAll(
        ".vs-pagination-numbers button"
    );

    const prevButton = document.querySelector(
        ".vs-pagination-prev"
    );

    const nextButton = document.querySelector(
        ".vs-pagination-next"
    );

    const resultsCount = document.querySelector(
        ".vs-results-count span"
    );

    const cardsPerPage = 6;

    let currentPage = 1;

    let currentView = "grid";

    let sortedCards = [...profileCards];

    /* ----------------------------------
       GRID / LIST VIEW
    ---------------------------------- */

    viewButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            viewButtons.forEach(function (item) {
                item.classList.remove("active");
            });

            button.classList.add("active");

            currentView = button.dataset.view;

            if (currentView === "list") {
                profileGrid.classList.add("vs-results-list-view");
            } else {
                profileGrid.classList.remove("vs-results-list-view");
            }

        });

    });


    /* ----------------------------------
       SHORTLIST HEART TOGGLE
    ---------------------------------- */

    shortlistButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            button.classList.toggle("active");

            const heartIcon = button.querySelector("i");

            if (button.classList.contains("active")) {

                heartIcon.classList.remove("far");
                heartIcon.classList.add("fas");

                button.setAttribute("aria-pressed", "true");

            } else {

                heartIcon.classList.remove("fas");
                heartIcon.classList.add("far");

                button.setAttribute("aria-pressed", "false");

            }

        });

    });


    /* ----------------------------------
       SORT PROFILES
    ---------------------------------- */

    function sortProfiles() {

        const sortValue = sortSelect.value;

        sortedCards.sort(function (cardA, cardB) {

            const ageA = parseInt(
                cardA.querySelector(".vs-profile-details p:nth-child(1) span")
                ?.textContent || "0"
            );

            const ageB = parseInt(
                cardB.querySelector(".vs-profile-details p:nth-child(1) span")
                ?.textContent || "0"
            );

            const heightA = parseFloat(
                cardA.querySelector(".vs-profile-details p:nth-child(1) span:last-child")
                ?.textContent.replace(/[^0-9.]/g, "") || "0"
            );

            const heightB = parseFloat(
                cardB.querySelector(".vs-profile-details p:nth-child(1) span:last-child")
                ?.textContent.replace(/[^0-9.]/g, "") || "0"
            );

            if (sortValue === "age-low") {
                return ageA - ageB;
            }

            if (sortValue === "age-high") {
                return ageB - ageA;
            }

            if (sortValue === "height") {
                return heightB - heightA;
            }

            return profileCards.indexOf(cardA) -
                   profileCards.indexOf(cardB);

        });

        currentPage = 1;

        renderProfiles();

    }

    if (sortSelect) {

        sortSelect.addEventListener("change", sortProfiles);

    }


    /* ----------------------------------
       RENDER PROFILES
    ---------------------------------- */

    function renderProfiles() {

        const totalProfiles = sortedCards.length;

        const totalPages = Math.max(
            1,
            Math.ceil(totalProfiles / cardsPerPage)
        );

        if (currentPage > totalPages) {
            currentPage = totalPages;
        }

        const startIndex = (currentPage - 1) * cardsPerPage;

        const endIndex = startIndex + cardsPerPage;

        const visibleCards = sortedCards.slice(
            startIndex,
            endIndex
        );

        profileCards.forEach(function (card) {
            card.style.display = "none";
        });

        visibleCards.forEach(function (card) {

            card.style.display = "";

            profileGrid.appendChild(card);

        });

        if (resultsCount) {
            resultsCount.textContent =
                totalProfiles + " Profiles Found";
        }

        updatePagination(totalPages);

    }


    /* ----------------------------------
       PAGINATION UPDATE
    ---------------------------------- */

    function updatePagination(totalPages) {

        pageButtons.forEach(function (button) {

            const pageNumber = parseInt(button.textContent);

            button.classList.toggle(
                "active",
                pageNumber === currentPage
            );

            button.style.display =
                pageNumber <= totalPages ? "flex" : "none";

        });

        if (prevButton) {
            prevButton.disabled = currentPage === 1;
        }

        if (nextButton) {
            nextButton.disabled = currentPage === totalPages;
        }

    }


    /* ----------------------------------
       PAGE NUMBER CLICK
    ---------------------------------- */

    pageButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            currentPage = parseInt(button.textContent);

            renderProfiles();

        });

    });


    /* ----------------------------------
       PREVIOUS BUTTON
    ---------------------------------- */

    if (prevButton) {

        prevButton.addEventListener("click", function () {

            if (currentPage > 1) {

                currentPage--;

                renderProfiles();

            }

        });

    }


    /* ----------------------------------
       NEXT BUTTON
    ---------------------------------- */

    if (nextButton) {

        nextButton.addEventListener("click", function () {

            const totalPages = Math.ceil(
                sortedCards.length / cardsPerPage
            );

            if (currentPage < totalPages) {

                currentPage++;

                renderProfiles();

            }

        });

    }


    /* ----------------------------------
       INITIAL RENDER
    ---------------------------------- */

    renderProfiles();

});











/* =========================================
   MEMBERSHIP FAQ ACCORDION
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const faqItems = document.querySelectorAll(
        ".vs-membership-faq-item"
    );

    faqItems.forEach(function (item) {

        const question = item.querySelector(
            ".vs-membership-faq-question"
        );

        const toggleIcon = item.querySelector(
            ".vs-membership-faq-toggle i"
        );

        question.addEventListener("click", function () {

            const isActive = item.classList.contains("active");

            // Close all FAQ items
            faqItems.forEach(function (faqItem) {

                faqItem.classList.remove("active");

                const faqButton = faqItem.querySelector(
                    ".vs-membership-faq-question"
                );

                const faqIcon = faqItem.querySelector(
                    ".vs-membership-faq-toggle i"
                );

                faqButton.setAttribute("aria-expanded", "false");

                faqIcon.classList.remove("fa-minus");
                faqIcon.classList.add("fa-plus");

            });

            // Open clicked item if it was not already active
            if (!isActive) {

                item.classList.add("active");

                question.setAttribute("aria-expanded", "true");

                toggleIcon.classList.remove("fa-plus");
                toggleIcon.classList.add("fa-minus");

            }

        });

    });

});

















document.addEventListener("DOMContentLoaded", function () {

    const html = document.documentElement;

    const darkModeToggle = document.getElementById("vsDarkModeToggle");
    const rtlToggle = document.getElementById("vsRtlToggle");


    /* ==========================================
       1. DARK MODE - SAME AS MAIN PAGES
    ========================================== */

    function applyTheme(isDark) {

        html.classList.toggle("dark-mode", isDark);

        if (darkModeToggle) {

            darkModeToggle.innerHTML = isDark
                ? '<i class="fas fa-sun"></i>'
                : '<i class="fas fa-moon"></i>';

            darkModeToggle.setAttribute(
                "aria-label",
                isDark ? "Switch to light mode" : "Switch to dark mode"
            );

            darkModeToggle.setAttribute(
                "title",
                isDark ? "Switch to light mode" : "Switch to dark mode"
            );
        }

        localStorage.setItem(
            "vivahasangam-theme",
            isDark ? "dark" : "light"
        );
    }


    /* ==========================================
       2. LOAD SAVED DARK MODE
    ========================================== */

    const savedTheme = localStorage.getItem("vivahasangam-theme");

    applyTheme(savedTheme === "dark");


    /* ==========================================
       3. DARK MODE BUTTON CLICK
    ========================================== */

    if (darkModeToggle) {

        darkModeToggle.addEventListener("click", function () {

            const isDark = html.classList.contains("dark-mode");

            applyTheme(!isDark);

        });

    }


    
/* ==========================================
   RTL MODE - CONNECTED TO MAIN PAGES
========================================== */

const loginRtlToggle = document.getElementById("vsLoginRtlToggle");

function applyLoginDirection(isRTL) {

    document.documentElement.setAttribute(
        "dir",
        isRTL ? "rtl" : "ltr"
    );

    localStorage.setItem(
        "vivahasangam-direction",
        isRTL ? "rtl" : "ltr"
    );

    if (loginRtlToggle) {

        loginRtlToggle.innerHTML =
            '<i class="fas fa-right-left"></i>';

        loginRtlToggle.title = isRTL
            ? "Switch to LTR layout"
            : "Switch to RTL layout";
    }
}


// Load saved RTL setting
const savedLoginDirection =
    localStorage.getItem("vivahasangam-direction");

applyLoginDirection(savedLoginDirection === "rtl");


// RTL button click
if (loginRtlToggle) {

    loginRtlToggle.addEventListener("click", function () {

        const currentRTL =
            document.documentElement.getAttribute("dir") === "rtl";

        applyLoginDirection(!currentRTL);

    });

}



    /* ==========================================
       5. LOAD SAVED RTL SETTING
    ========================================== */

    const savedDirection =
        localStorage.getItem("vivahasangam-direction");

    applyDirection(savedDirection === "rtl");


    /* ==========================================
       6. RTL BUTTON CLICK
    ========================================== */

    if (rtlToggle) {

        rtlToggle.addEventListener("click", function () {

            const isRTL =
                html.getAttribute("dir") === "rtl";

            applyDirection(!isRTL);

        });

    }


    /* ==========================================
       7. PASSWORD SHOW / HIDE
    ========================================== */

    const passwordToggles =
        document.querySelectorAll(".vs-password-toggle");

    passwordToggles.forEach(function (toggle) {

        toggle.addEventListener("click", function () {

            const targetId =
                toggle.getAttribute("data-password-target");

            const passwordInput =
                document.getElementById(targetId);

            const icon = toggle.querySelector("i");

            if (!passwordInput || !icon) return;

            if (passwordInput.type === "password") {

                passwordInput.type = "text";

                icon.classList.remove("fa-eye");
                icon.classList.add("fa-eye-slash");

                toggle.setAttribute(
                    "aria-label",
                    "Hide password"
                );

            } else {

                passwordInput.type = "password";

                icon.classList.remove("fa-eye-slash");
                icon.classList.add("fa-eye");

                toggle.setAttribute(
                    "aria-label",
                    "Show password"
                );

            }

        });

    });

});











document.addEventListener("DOMContentLoaded", function () {

    const html = document.documentElement;

    /* ==========================================
       DARK MODE - CONNECT WITH MAIN PAGES
    ========================================== */

    const darkModeToggle = document.getElementById("vsRegisterDarkToggle");

    function applyTheme(isDark) {

        html.classList.toggle("dark-mode", isDark);

        if (darkModeToggle) {

            darkModeToggle.innerHTML = isDark
                ? '<i class="fas fa-sun"></i>'
                : '<i class="fas fa-moon"></i>';

            darkModeToggle.setAttribute(
                "aria-label",
                isDark ? "Switch to light mode" : "Switch to dark mode"
            );

            darkModeToggle.setAttribute(
                "title",
                isDark ? "Switch to light mode" : "Switch to dark mode"
            );
        }

        localStorage.setItem(
            "vivahasangam-theme",
            isDark ? "dark" : "light"
        );
    }


    // Load saved theme from other pages
    const savedTheme = localStorage.getItem("vivahasangam-theme");

    applyTheme(savedTheme === "dark");


    // Dark mode button click
    if (darkModeToggle) {

        darkModeToggle.addEventListener("click", function () {

            const isDark = html.classList.contains("dark-mode");

            applyTheme(!isDark);

        });

    }


    /* ==========================================
       RTL - CONNECT WITH MAIN PAGES
    ========================================== */

    const rtlToggle = document.getElementById("vsRegisterRtlToggle");

    function applyDirection(isRTL) {

        html.setAttribute("dir", isRTL ? "rtl" : "ltr");

        if (rtlToggle) {

            rtlToggle.innerHTML =
                '<i class="fas fa-right-left"></i>';

            rtlToggle.setAttribute(
                "aria-label",
                isRTL ? "Switch to LTR layout" : "Switch to RTL layout"
            );

            rtlToggle.setAttribute(
                "title",
                isRTL ? "Switch to LTR layout" : "Switch to RTL layout"
            );
        }

        localStorage.setItem(
            "vivahasangam-direction",
            isRTL ? "rtl" : "ltr"
        );
    }


    // Load saved direction from other pages
    const savedDirection = localStorage.getItem(
        "vivahasangam-direction"
    );

    applyDirection(savedDirection === "rtl");


    // RTL button click
    if (rtlToggle) {

        rtlToggle.addEventListener("click", function () {

            const isRTL = html.getAttribute("dir") === "rtl";

            applyDirection(!isRTL);

        });

    }


    /* ==========================================
       PASSWORD SHOW / HIDE
    ========================================== */

    const passwordToggles = document.querySelectorAll(
        ".vs-register-password-toggle"
    );

    passwordToggles.forEach(function (button) {

        button.addEventListener("click", function () {

            const targetId = button.getAttribute(
                "data-password-target"
            );

            const passwordInput = document.getElementById(targetId);

            if (!passwordInput) return;

            const eyeIcon = button.querySelector("i");

            if (passwordInput.type === "password") {

                passwordInput.type = "text";

                eyeIcon.classList.remove("fa-eye");
                eyeIcon.classList.add("fa-eye-slash");

                button.setAttribute("aria-label", "Hide password");

            } else {

                passwordInput.type = "password";

                eyeIcon.classList.remove("fa-eye-slash");
                eyeIcon.classList.add("fa-eye");

                button.setAttribute("aria-label", "Show password");

            }

        });

    });


    /* ==========================================
       CONFIRM PASSWORD VALIDATION
    ========================================== */

    const registerForm = document.getElementById("vsRegisterForm");

    if (registerForm) {

        registerForm.addEventListener("submit", function (event) {

            const password = document.getElementById("registerPassword");
            const confirmPassword = document.getElementById("confirmPassword");

            if (!password || !confirmPassword) return;

            if (password.value !== confirmPassword.value) {

                event.preventDefault();

                confirmPassword.setCustomValidity(
                    "Passwords do not match."
                );

                confirmPassword.reportValidity();

                confirmPassword.focus();

                return;

            }

            confirmPassword.setCustomValidity("");

        });

        const confirmPassword = document.getElementById("confirmPassword");

        if (confirmPassword) {

            confirmPassword.addEventListener("input", function () {
                confirmPassword.setCustomValidity("");
            });

        }

    }

});















/* =====================================
   SCROLL TO TOP FUNCTIONALITY
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const scrollTopBtn = document.getElementById("vsScrollTop");

    if (!scrollTopBtn) return;

    // Show button after scrolling
    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            scrollTopBtn.classList.add("show");
        } else {
            scrollTopBtn.classList.remove("show");
        }

    });

    // Scroll smoothly to top
    scrollTopBtn.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});