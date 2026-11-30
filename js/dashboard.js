
document.addEventListener("DOMContentLoaded", function () {

    const html = document.documentElement;

    /* ==========================================
       1. DARK MODE - CONNECTED WITH ALL PAGES
    ========================================== */

    const themeToggle = document.getElementById(
        "vsDashboardThemeToggle"
    );

    function applyTheme(isDark) {

        html.classList.toggle("dark-mode", isDark);

        if (themeToggle) {

            themeToggle.innerHTML = isDark
                ? '<i class="fas fa-sun"></i>'
                : '<i class="fas fa-moon"></i>';

            themeToggle.setAttribute(
                "aria-label",
                isDark ? "Switch to light mode" : "Switch to dark mode"
            );

            themeToggle.setAttribute(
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
    const savedTheme = localStorage.getItem(
        "vivahasangam-theme"
    );

    applyTheme(savedTheme === "dark");


    // Theme toggle
    if (themeToggle) {

        themeToggle.addEventListener("click", function () {

            const isDark = html.classList.contains("dark-mode");

            applyTheme(!isDark);

        });

    }



    /* ==========================================
       2. RTL - CONNECTED WITH ALL PAGES
    ========================================== */

    const rtlToggle = document.getElementById(
        "vsDashboardRtlToggle"
    );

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


    // RTL toggle
    if (rtlToggle) {

        rtlToggle.addEventListener("click", function () {

            const isRTL = html.getAttribute("dir") === "rtl";

            applyDirection(!isRTL);

        });

    }



    /* ==========================================
       3. SIDEBAR TOGGLE
    ========================================== */

    const sidebar = document.getElementById(
        "vsDashboardSidebar"
    );

    const sidebarToggle = document.getElementById(
        "vsSidebarToggle"
    );

    const sidebarOverlay = document.getElementById(
        "vsSidebarOverlay"
    );


    function openSidebar() {

        if (!sidebar) return;

        sidebar.classList.add("active");

        if (sidebarOverlay) {
            sidebarOverlay.classList.add("active");
        }

        document.body.style.overflow = "hidden";

    }


    function closeSidebar() {

        if (!sidebar) return;

        sidebar.classList.remove("active");

        if (sidebarOverlay) {
            sidebarOverlay.classList.remove("active");
        }

        document.body.style.overflow = "";

    }


    if (sidebarToggle) {

        sidebarToggle.addEventListener("click", function () {

            if (sidebar && sidebar.classList.contains("active")) {
                closeSidebar();
            } else {
                openSidebar();
            }

        });

    }


    if (sidebarOverlay) {

        sidebarOverlay.addEventListener("click", closeSidebar);

    }


    // Close sidebar after clicking a menu link on mobile
    if (sidebar) {

        sidebar.querySelectorAll(".vs-sidebar-menu a").forEach(function (link) {

            link.addEventListener("click", function () {

                if (window.innerWidth <= 1024) {
                    closeSidebar();
                }

            });

        });

    }


    // Close sidebar when switching to desktop
    window.addEventListener("resize", function () {

        if (window.innerWidth > 1024) {
            closeSidebar();
        }

    });



    /* ==========================================
       4. NOTIFICATION DROPDOWN
    ========================================== */

    const notificationButton = document.getElementById(
        "vsNotificationButton"
    );

    const notificationDropdown = document.getElementById(
        "vsNotificationDropdown"
    );


    if (notificationButton && notificationDropdown) {

        notificationButton.addEventListener("click", function (event) {

            event.stopPropagation();

            notificationDropdown.classList.toggle("active");

            if (memberDropdown) {
                memberDropdown.classList.remove("active");
            }

        });

        notificationDropdown.addEventListener("click", function (event) {
            event.stopPropagation();
        });

    }



    /* ==========================================
       5. MEMBER PROFILE DROPDOWN
    ========================================== */

    const memberButton = document.getElementById(
        "vsMemberProfileButton"
    );

    const memberDropdown = document.getElementById(
        "vsMemberDropdown"
    );


    if (memberButton && memberDropdown) {

        memberButton.addEventListener("click", function (event) {

            event.stopPropagation();

            memberDropdown.classList.toggle("active");

            if (notificationDropdown) {
                notificationDropdown.classList.remove("active");
            }

        });

        memberDropdown.addEventListener("click", function (event) {
            event.stopPropagation();
        });

    }



    /* ==========================================
       6. CLOSE DROPDOWNS ON OUTSIDE CLICK
    ========================================== */

    document.addEventListener("click", function () {

        if (notificationDropdown) {
            notificationDropdown.classList.remove("active");
        }

        if (memberDropdown) {
            memberDropdown.classList.remove("active");
        }

    });



    /* ==========================================
       7. LOGOUT CONFIRMATION POPUP
    ========================================== */

    const logoutButton = document.getElementById(
        "vsLogoutButton"
    );

    const logoutModal = document.getElementById(
        "vsLogoutModal"
    );

    const logoutModalOverlay = document.getElementById(
        "vsLogoutModalOverlay"
    );

    const logoutCancel = document.getElementById(
        "vsLogoutCancel"
    );

    const logoutConfirm = document.getElementById(
        "vsLogoutConfirm"
    );


    function openLogoutModal() {

        if (!logoutModal) return;

        logoutModal.classList.add("active");

        document.body.style.overflow = "hidden";

    }


    function closeLogoutModal() {

        if (!logoutModal) return;

        logoutModal.classList.remove("active");

        document.body.style.overflow = "";

    }


    if (logoutButton) {

        logoutButton.addEventListener("click", openLogoutModal);

    }


    if (logoutCancel) {

        logoutCancel.addEventListener("click", closeLogoutModal);

    }


    if (logoutModalOverlay) {

        logoutModalOverlay.addEventListener("click", closeLogoutModal);

    }


    if (logoutConfirm) {

        logoutConfirm.addEventListener("click", function () {

            // Redirect to login page
            window.location.href = "login.html";

        });

    }



    /* ==========================================
       8. ESCAPE KEY
    ========================================== */

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            closeSidebar();

            closeLogoutModal();

            if (notificationDropdown) {
                notificationDropdown.classList.remove("active");
            }

            if (memberDropdown) {
                memberDropdown.classList.remove("active");
            }

        }

    });

});











document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       PROFILE TABS
    ===================================== */

    const profileTabs = document.querySelectorAll(".vs-profile-tab");
    const detailsArea = document.querySelector(".vs-profile-details-area");

    const profileTabContents = [
        ...document.querySelectorAll(".vs-profile-tab-content")
    ];

    profileTabs.forEach(function (tab, index) {

        tab.addEventListener("click", function () {

            profileTabs.forEach(item => item.classList.remove("active"));
            tab.classList.add("active");

            profileTabContents.forEach((content, contentIndex) => {
                content.style.display =
                    contentIndex === index ? "block" : "none";
            });

        });

    });


    /* =====================================
       PROFILE PHOTO UPLOAD
    ===================================== */

    const photoInput = document.getElementById("vsProfilePhotoInput");
    const cameraButton = document.querySelector(".vs-profile-camera-btn");
    const profileImage = document.querySelector(".vs-profile-main-photo");

    if (cameraButton && photoInput && profileImage) {

        cameraButton.addEventListener("click", function () {
            photoInput.click();
        });

        photoInput.addEventListener("change", function () {

            const file = this.files[0];

            if (!file) return;

            if (!file.type.startsWith("image/")) {
                alert("Please select a valid image.");
                return;
            }

            const reader = new FileReader();

            reader.onload = function (event) {
                profileImage.src = event.target.result;
            };

            reader.readAsDataURL(file);

        });

    }


    /* =====================================
       EDIT PROFILE MODAL
    ===================================== */

    const editModal = document.getElementById("vsProfileEditModal");
    const modalTitle = document.getElementById("vsProfileModalTitle");
    const formFields = document.getElementById("vsProfileFormFields");
    const editForm = document.getElementById("vsProfileEditForm");

    const closeEditModal = document.getElementById("vsProfileModalClose");
    const cancelEditModal = document.getElementById("vsProfileModalCancel");

    let activeCard = null;

    function openEditModal(card) {

        activeCard = card;

        const heading = card.querySelector(".vs-info-card-heading h3");
        const items = card.querySelectorAll(".vs-info-item");

        modalTitle.textContent = "Edit " + heading.textContent;
        formFields.innerHTML = "";

        items.forEach(function (item, index) {

            const label = item.querySelector("span").textContent;
            const value = item.querySelector("strong").textContent;

            const field = document.createElement("div");
            field.className = "vs-profile-form-group";

            field.innerHTML = `
                <label for="vsEditField${index}">${label}</label>
                <input
                    type="text"
                    id="vsEditField${index}"
                    value="${value.replace(/"/g, "&quot;")}"
                    data-index="${index}"
                >
            `;

            formFields.appendChild(field);

        });

        editModal.classList.add("active");
        document.body.style.overflow = "hidden";

    }


    document.querySelectorAll(".vs-info-edit-btn").forEach(function (button) {

        button.addEventListener("click", function () {

            const card = button.closest(".vs-profile-info-card");

            if (card) {
                openEditModal(card);
            }

        });

    });


    function closeEdit() {
        editModal.classList.remove("active");
        document.body.style.overflow = "";
        activeCard = null;
    }

    closeEditModal.addEventListener("click", closeEdit);
    cancelEditModal.addEventListener("click", closeEdit);


    /* =====================================
       SAVE PROFILE DETAILS
    ===================================== */

    editForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!activeCard) return;

        const inputs = formFields.querySelectorAll("input");

        inputs.forEach(function (input) {

            const index = Number(input.dataset.index);

            const item = activeCard.querySelectorAll(".vs-info-item")[index];

            if (item) {
                item.querySelector("strong").textContent = input.value.trim();
            }

        });

        closeEdit();

        alert("Profile details updated successfully!");

    });


    /* =====================================
       EDIT PROFILE BUTTON
    ===================================== */

    const mainEditButton = document.querySelector(".vs-edit-profile-main-btn");

    if (mainEditButton) {

        mainEditButton.addEventListener("click", function () {

            const firstCard = document.querySelector(".vs-profile-info-card");

            if (firstCard) {
                openEditModal(firstCard);
            }

        });

    }


    /* =====================================
       PROFILE VISIBILITY MODAL
    ===================================== */

    const visibilityModal = document.getElementById("vsVisibilityModal");
    const visibilityButton = document.querySelector(".vs-visibility-change-btn");

    const visibilityClose = document.getElementById("vsVisibilityModalClose");
    const visibilityCancel = document.getElementById("vsVisibilityCancel");
    const visibilitySave = document.getElementById("vsVisibilitySave");

    const visibilityStatus = document.querySelector(".vs-visibility-status");

    let currentVisibility = "visible";

    function openVisibilityModal() {

        document.querySelectorAll('input[name="profileVisibility"]').forEach(function (radio) {
            radio.checked = radio.value === currentVisibility;
        });

        visibilityModal.classList.add("active");
        document.body.style.overflow = "hidden";

    }

    function closeVisibilityModal() {
        visibilityModal.classList.remove("active");
        document.body.style.overflow = "";
    }

    if (visibilityButton) {
        visibilityButton.addEventListener("click", openVisibilityModal);
    }

    visibilityClose.addEventListener("click", closeVisibilityModal);
    visibilityCancel.addEventListener("click", closeVisibilityModal);

    visibilitySave.addEventListener("click", function () {

        const selected = document.querySelector(
            'input[name="profileVisibility"]:checked'
        );

        if (!selected) return;

        currentVisibility = selected.value;

        if (currentVisibility === "visible") {

            visibilityStatus.innerHTML = `
                <i class="fas fa-check-circle"></i>
                Visible to all members
            `;

        } else {

            visibilityStatus.innerHTML = `
                <i class="fas fa-eye-slash"></i>
                Hidden from members
            `;

        }

        closeVisibilityModal();

    });


    /* =====================================
       MODAL OUTSIDE CLICK
    ===================================== */

    [editModal, visibilityModal].forEach(function (modal) {

        modal.addEventListener("click", function (event) {

            if (event.target === modal) {

                modal.classList.remove("active");
                document.body.style.overflow = "";

            }

        });

    });


    /* =====================================
       ESCAPE KEY
    ===================================== */

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            if (editModal.classList.contains("active")) {
                closeEdit();
            }

            if (visibilityModal.classList.contains("active")) {
                closeVisibilityModal();
            }

        }

    });

});













/* ==========================================
   VIVAHASANGAM - BROWSE MATCHES
   PART 4: JAVASCRIPT FUNCTIONALITY
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* ======================================
       ELEMENTS
    ====================================== */

    const matchGrid = document.getElementById("vsMatchGrid");
    const matchCards = Array.from(
        document.querySelectorAll(".vs-match-card")
    );

    const searchInput = document.getElementById("vsMatchSearch");
    const clearSearch = document.getElementById("vsClearSearch");
    const sortSelect = document.getElementById("vsMatchSort");

    const gridViewBtn = document.getElementById("vsGridView");
    const listViewBtn = document.getElementById("vsListView");

    const ageMin = document.getElementById("vsAgeMin");
    const ageMax = document.getElementById("vsAgeMax");
    const heightMin = document.getElementById("vsHeightMin");
    const heightMax = document.getElementById("vsHeightMax");

    const religionFilter = document.getElementById("vsReligionFilter");
    const communityFilter = document.getElementById("vsCommunityFilter");
    const educationFilter = document.getElementById("vsEducationFilter");
    const occupationFilter = document.getElementById("vsOccupationFilter");
    const locationFilter = document.getElementById("vsLocationFilter");
    const verifiedOnly = document.getElementById("vsVerifiedOnly");

    const applyFiltersBtn = document.getElementById("vsApplyFilters");
    const clearFiltersBtn = document.getElementById("vsClearFilters");

    const noMatches = document.getElementById("vsNoMatches");
    const resetNoMatches = document.getElementById("vsResetNoMatches");

    const showingCount = document.getElementById("vsShowingCount");
    const totalMatches = document.getElementById("vsTotalMatches");

    const previousPage = document.getElementById("vsPreviousPage");
    const nextPage = document.getElementById("vsNextPage");


    /* ======================================
       INITIAL PROFILE COUNT
    ====================================== */

    if (totalMatches) {
        totalMatches.textContent = matchCards.length;
    }

    if (showingCount) {
        showingCount.textContent = matchCards.length > 0
            ? `1 – ${matchCards.length}`
            : "0";
    }


    /* ======================================
       SEARCH FUNCTIONALITY
    ====================================== */

    function updateSearchButton() {

        if (!searchInput) return;

        const searchWrapper = searchInput.closest(".vs-match-search");

        if (searchWrapper) {
            searchWrapper.classList.toggle(
                "has-value",
                searchInput.value.trim().length > 0
            );
        }
    }


    if (searchInput) {

        searchInput.addEventListener("input", function () {

            updateSearchButton();
            applyAllFilters();

        });

    }


    if (clearSearch) {

        clearSearch.addEventListener("click", function () {

            searchInput.value = "";

            updateSearchButton();
            applyAllFilters();

            searchInput.focus();

        });

    }


    /* ======================================
       FILTER FUNCTIONALITY
    ====================================== */

    function getFilterValues() {

        return {

            search: searchInput
                ? searchInput.value.trim().toLowerCase()
                : "",

            minAge: ageMin ? Number(ageMin.value) : 0,
            maxAge: ageMax ? Number(ageMax.value) : 100,

            minHeight: heightMin ? Number(heightMin.value) : 0,
            maxHeight: heightMax ? Number(heightMax.value) : 300,

            religion: religionFilter ? religionFilter.value : "",
            community: communityFilter ? communityFilter.value : "",
            education: educationFilter ? educationFilter.value : "",
            occupation: occupationFilter ? occupationFilter.value : "",
            location: locationFilter ? locationFilter.value : "",

            verified: verifiedOnly ? verifiedOnly.checked : false

        };

    }


    function applyAllFilters() {

        const filters = getFilterValues();

        let visibleCards = [];

        matchCards.forEach(function (card) {

            const name = (card.dataset.name || "").toLowerCase();
            const profileId = (card.dataset.id || "").toLowerCase();

            const age = Number(card.dataset.age || 0);
            const height = Number(card.dataset.height || 0);

            const religion = card.dataset.religion || "";
            const community = card.dataset.community || "";
            const education = card.dataset.education || "";
            const occupation = card.dataset.occupation || "";
            const location = card.dataset.location || "";

            const isVerified = card.dataset.verified === "true";

            /* SEARCH */
            const searchMatch =
                !filters.search ||
                name.includes(filters.search) ||
                profileId.includes(filters.search);

            /* AGE */
            const ageMatch =
                age >= filters.minAge &&
                age <= filters.maxAge;

            /* HEIGHT */
            const heightMatch =
                height >= filters.minHeight &&
                height <= filters.maxHeight;

            /* RELIGION */
            const religionMatch =
                !filters.religion ||
                religion === filters.religion;

            /* COMMUNITY */
            const communityMatch =
                !filters.community ||
                community === filters.community;

            /* EDUCATION */
            const educationMatch =
                !filters.education ||
                education === filters.education;

            /* OCCUPATION */
            const occupationMatch =
                !filters.occupation ||
                occupation === filters.occupation;

            /* LOCATION */
            const locationMatch =
                !filters.location ||
                filters.location === "Tamil Nadu" ||
                location === filters.location;

            /* VERIFIED */
            const verifiedMatch =
                !filters.verified ||
                isVerified;

            const isVisible =
                searchMatch &&
                ageMatch &&
                heightMatch &&
                religionMatch &&
                communityMatch &&
                educationMatch &&
                occupationMatch &&
                locationMatch &&
                verifiedMatch;

            card.style.display = isVisible ? "" : "none";

            if (isVisible) {
                visibleCards.push(card);
            }

        });


        /* SORT VISIBLE PROFILES */

        sortProfiles(visibleCards);


        /* NO MATCHES MESSAGE */

        if (noMatches) {
            noMatches.style.display =
                visibleCards.length === 0 ? "block" : "none";
        }

        if (matchGrid) {
            matchGrid.style.display =
                visibleCards.length === 0 ? "none" : "";
        }


        /* UPDATE COUNTS */

        if (showingCount) {

            showingCount.textContent =
                visibleCards.length > 0
                    ? `1 – ${visibleCards.length}`
                    : "0";

        }

        if (totalMatches) {
            totalMatches.textContent = visibleCards.length;
        }


        /* SAMPLE PAGINATION */

        if (previousPage) {
            previousPage.disabled = true;
        }

        if (nextPage) {
            nextPage.disabled = true;
        }

        const paginationButtons = document.querySelectorAll(
            ".vs-pagination-buttons button:not(#vsPreviousPage):not(#vsNextPage)"
        );

        paginationButtons.forEach(function (button) {

            if (button.textContent.trim() !== "1") {
                button.style.display = "none";
            } else {
                button.style.display = "flex";
                button.classList.add("active");
            }

        });

    }


    /* ======================================
       SORT FUNCTIONALITY
    ====================================== */

    function sortProfiles(cards) {

        const sortValue = sortSelect ? sortSelect.value : "best";

        if (sortValue === "best") {

            cards.sort(function (a, b) {

                return Number(b.dataset.match) -
                       Number(a.dataset.match);

            });

        }

        else if (sortValue === "recent") {

            // Sample profiles retain their original HTML order.

            cards.sort(function (a, b) {

                return matchCards.indexOf(a) -
                       matchCards.indexOf(b);

            });

        }

        else if (sortValue === "active") {

            // No activity timestamp is provided in the sample data.
            // Keep the original profile order.

            cards.sort(function (a, b) {

                return matchCards.indexOf(a) -
                       matchCards.indexOf(b);

            });

        }

        else if (sortValue === "age-low") {

            cards.sort(function (a, b) {

                return Number(a.dataset.age) -
                       Number(b.dataset.age);

            });

        }

        else if (sortValue === "age-high") {

            cards.sort(function (a, b) {

                return Number(b.dataset.age) -
                       Number(a.dataset.age);

            });

        }


        cards.forEach(function (card) {

            matchGrid.appendChild(card);

        });

    }


    if (sortSelect) {

        sortSelect.addEventListener("change", applyAllFilters);

    }


    /* ======================================
       APPLY FILTER BUTTON
    ====================================== */

    if (applyFiltersBtn) {

        applyFiltersBtn.addEventListener("click", function () {

            if (Number(ageMin.value) > Number(ageMax.value)) {

                alert("Please select a valid age range.");

                return;

            }

            if (Number(heightMin.value) > Number(heightMax.value)) {

                alert("Please select a valid height range.");

                return;

            }

            applyAllFilters();

        });

    }


    /* ======================================
       CLEAR ALL FILTERS
    ====================================== */

    function resetAllFilters() {

        if (searchInput) searchInput.value = "";

        if (ageMin) ageMin.selectedIndex = 0;
        if (ageMax) ageMax.value = "32";

        if (heightMin) heightMin.value = "163";
        if (heightMax) heightMax.value = "183";

        if (religionFilter) religionFilter.value = "";
        if (communityFilter) communityFilter.value = "";
        if (educationFilter) educationFilter.value = "";
        if (occupationFilter) occupationFilter.value = "";
        if (locationFilter) locationFilter.value = "";

        if (verifiedOnly) verifiedOnly.checked = false;

        if (sortSelect) sortSelect.value = "best";

        updateSearchButton();

        applyAllFilters();

    }


    if (clearFiltersBtn) {

        clearFiltersBtn.addEventListener("click", resetAllFilters);

    }


    if (resetNoMatches) {

        resetNoMatches.addEventListener("click", resetAllFilters);

    }


    /* ======================================
       GRID VIEW
    ====================================== */

    if (gridViewBtn) {

        gridViewBtn.addEventListener("click", function () {

            matchGrid.classList.remove("list-view");

            gridViewBtn.classList.add("active");
            listViewBtn.classList.remove("active");

        });

    }


    /* ======================================
       LIST VIEW
    ====================================== */

    if (listViewBtn) {

        listViewBtn.addEventListener("click", function () {

            matchGrid.classList.add("list-view");

            listViewBtn.classList.add("active");
            gridViewBtn.classList.remove("active");

        });

    }


    /* ======================================
       SHORTLIST FUNCTIONALITY
    ====================================== */

    let shortlistedProfiles = [];

    try {

        shortlistedProfiles = JSON.parse(
            localStorage.getItem("vivahasangam-shortlisted") || "[]"
        );

        if (!Array.isArray(shortlistedProfiles)) {
            shortlistedProfiles = [];
        }

    } catch (error) {

        shortlistedProfiles = [];

    }


    function updateShortlistButtons(card, isShortlisted) {

        const heartButton = card.querySelector(".vs-shortlist-btn");
        const shortlistButton = card.querySelector(".vs-shortlist-action");

        if (heartButton) {

            heartButton.classList.toggle("active", isShortlisted);

            heartButton.innerHTML = isShortlisted
                ? '<i class="fas fa-heart"></i>'
                : '<i class="far fa-heart"></i>';

            heartButton.setAttribute(
                "aria-pressed",
                String(isShortlisted)
            );

        }

        if (shortlistButton) {

            shortlistButton.classList.toggle("active", isShortlisted);

            shortlistButton.innerHTML = isShortlisted
                ? '<i class="fas fa-bookmark"></i> Shortlisted'
                : '<i class="far fa-bookmark"></i> Shortlist';

        }

    }


    function saveShortlist() {

        localStorage.setItem(
            "vivahasangam-shortlisted",
            JSON.stringify(shortlistedProfiles)
        );

    }


    matchCards.forEach(function (card) {

        const profileId = card.dataset.id;

        const isSaved = shortlistedProfiles.includes(profileId);

        updateShortlistButtons(card, isSaved);


        const shortlistButtons = card.querySelectorAll(
            ".vs-shortlist-btn, .vs-shortlist-action"
        );

        shortlistButtons.forEach(function (button) {

            button.addEventListener("click", function () {

                const alreadySaved =
                    shortlistedProfiles.includes(profileId);

                if (alreadySaved) {

                    shortlistedProfiles =
                        shortlistedProfiles.filter(function (id) {
                            return id !== profileId;
                        });

                    updateShortlistButtons(card, false);

                } else {

                    shortlistedProfiles.push(profileId);

                    updateShortlistButtons(card, true);

                }

                saveShortlist();

            });

        });

    });


    /* ======================================
       SEND INTEREST
    ====================================== */

    matchCards.forEach(function (card) {

        const interestButton = card.querySelector(
            ".vs-send-interest-btn"
        );

        if (!interestButton) return;

        interestButton.addEventListener("click", function () {

            const profileName = card.dataset.name;

            const confirmed = confirm(
                "Do you want to send an interest to " +
                profileName + "?"
            );

            if (!confirmed) return;

            interestButton.innerHTML =
                '<i class="fas fa-check"></i> Interest Sent';

            interestButton.disabled = true;

            interestButton.style.opacity = "0.75";
            interestButton.style.cursor = "not-allowed";

            alert(
                "Your interest for " +
                profileName +
                " has been marked as sent in this demo."
            );

        });

    });


    /* ======================================
       VIEW PROFILE
    ====================================== */

    matchCards.forEach(function (card) {

        const viewButton = card.querySelector(
            ".vs-view-profile-btn"
        );

        if (!viewButton) return;

        viewButton.addEventListener("click", function () {

            const profileName = card.dataset.name;
            const profileId = card.dataset.id;

            alert(
                "Profile: " + profileName +
                "\nProfile ID: " + profileId +
                "\n\nDetailed profile page can be connected here."
            );

        });

    });


    /* ======================================
       INITIALIZE
    ====================================== */

    updateSearchButton();

    applyAllFilters();

});











/* ==========================================
   VIVAHASANGAM - INTERESTS & REQUESTS
   PART 4 - JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* ==========================================
       ELEMENTS
    ========================================== */

    const interestTabs = document.querySelectorAll(".vs-interest-tab");
    const tabContents = document.querySelectorAll(".vs-interest-tab-content");

    const searchInput = document.getElementById("vsInterestSearch");
    const clearSearchButton = document.getElementById("vsClearInterestSearch");

    const statusFilter = document.getElementById("vsInterestStatusFilter");
    const sortSelect = document.getElementById("vsInterestSort");

    const emptyState = document.getElementById("vsInterestEmpty");

    const confirmModal = document.getElementById("vsInterestConfirmModal");
    const modalTitle = document.getElementById("vsInterestModalTitle");
    const modalMessage = document.getElementById("vsInterestModalMessage");
    const modalClose = document.getElementById("vsInterestModalClose");
    const modalCancel = document.getElementById("vsInterestModalCancel");
    const modalConfirm = document.getElementById("vsInterestModalConfirm");

    const receivedList = document.getElementById("vsReceivedList");
    const sentList = document.getElementById("vsSentList");
    const acceptedList = document.getElementById("vsAcceptedList");
    const declinedList = document.getElementById("vsDeclinedList");


    /* ==========================================
       STORE PROFILE CARDS
    ========================================== */

    let interestCards = Array.from(
        document.querySelectorAll(".vs-interest-card")
    );

    let activeTab = "received";
    let pendingAction = null;
    let selectedCard = null;

    interestCards.forEach(function (card) {

        if (card.closest("#vsReceivedList")) {
            card.dataset.source = "received";
        } else if (card.closest("#vsSentList")) {
            card.dataset.source = "sent";
        }

    });


    /* ==========================================
       TAB LIST MAPPING
    ========================================== */

    const tabLists = {
        received: receivedList,
        sent: sentList,
        accepted: acceptedList,
        declined: declinedList
    };


    /* ==========================================
       UPDATE SUMMARY COUNTS
    ========================================== */

    function updateInterestCounts() {

        const receivedCount = interestCards.filter(function (card) {
            return card.dataset.source === "received";
        }).length;

        const sentCount = interestCards.filter(function (card) {
            return card.dataset.source === "sent";
        }).length;

        const acceptedCount = interestCards.filter(function (card) {
            return card.dataset.status === "accepted";
        }).length;

        const pendingCount = interestCards.filter(function (card) {
            return card.dataset.status === "pending";
        }).length;

        const declinedCount = interestCards.filter(function (card) {
            return card.dataset.status === "declined";
        }).length;

        document.getElementById("vsReceivedCount").textContent = receivedCount;
        document.getElementById("vsSentCount").textContent = sentCount;
        document.getElementById("vsAcceptedCount").textContent = acceptedCount;
        document.getElementById("vsPendingCount").textContent = pendingCount;

        document.getElementById("vsTotalInterests").textContent =
            receivedCount + sentCount;

        document.querySelector('[data-tab="received"] .vs-tab-count').textContent =
            receivedCount;

        document.querySelector('[data-tab="sent"] .vs-tab-count').textContent =
            sentCount;

        document.querySelector('[data-tab="accepted"] .vs-tab-count').textContent =
            acceptedCount;

        document.querySelector('[data-tab="declined"] .vs-tab-count').textContent =
            declinedCount;
    }


    /* ==========================================
       RENDER PROFILES FOR SELECTED TAB
    ========================================== */

    function renderInterestTab() {

        Object.values(tabLists).forEach(function (list) {
            if (list) {
                list.innerHTML = "";
            }
        });

        interestCards.forEach(function (card) {

            let targetList = null;

            if (activeTab === "received" &&
                card.dataset.source === "received") {

                targetList = receivedList;

            } else if (activeTab === "sent" &&
                card.dataset.source === "sent") {

                targetList = sentList;

            } else if (activeTab === "accepted" &&
                card.dataset.status === "accepted") {

                targetList = acceptedList;

            } else if (activeTab === "declined" &&
                card.dataset.status === "declined") {

                targetList = declinedList;

            }

            if (targetList) {
                targetList.appendChild(card);
            }

        });

        applyInterestFilters();
    }


    /* ==========================================
       TAB SWITCHING
    ========================================== */

    interestTabs.forEach(function (tab) {

        tab.addEventListener("click", function () {

            activeTab = tab.dataset.tab;

            interestTabs.forEach(function (item) {
                item.classList.remove("active");
            });

            tab.classList.add("active");

            tabContents.forEach(function (content) {
                content.classList.remove("active");
            });

            const selectedContent = document.getElementById(
                "vs" +
                activeTab.charAt(0).toUpperCase() +
                activeTab.slice(1) +
                "Tab"
            );

            if (selectedContent) {
                selectedContent.classList.add("active");
            }

            if (searchInput) {
                searchInput.value = "";
            }

            if (statusFilter) {
                statusFilter.value = "all";
            }

            if (sortSelect) {
                sortSelect.value = "newest";
            }

            renderInterestTab();

        });

    });


    /* ==========================================
       SEARCH, FILTER AND SORT
    ========================================== */

    function applyInterestFilters() {

        const currentList = tabLists[activeTab];

        if (!currentList) return;

        const searchValue = searchInput
            ? searchInput.value.trim().toLowerCase()
            : "";

        const selectedStatus = statusFilter
            ? statusFilter.value
            : "all";

        const selectedSort = sortSelect
            ? sortSelect.value
            : "newest";

        let visibleCards = Array.from(
            currentList.querySelectorAll(".vs-interest-card")
        );

        visibleCards = visibleCards.filter(function (card) {

            const name = card.dataset.name.toLowerCase();
            const profileId = card.dataset.id.toLowerCase();
            const status = card.dataset.status;

            const matchesSearch =
                name.includes(searchValue) ||
                profileId.includes(searchValue);

            const matchesStatus =
                selectedStatus === "all" ||
                status === selectedStatus;

            return matchesSearch && matchesStatus;

        });


        /* SORTING */

        visibleCards.sort(function (a, b) {

            if (selectedSort === "newest") {
                return new Date(b.dataset.date) - new Date(a.dataset.date);
            }

            if (selectedSort === "oldest") {
                return new Date(a.dataset.date) - new Date(b.dataset.date);
            }

            if (selectedSort === "name") {
                return a.dataset.name.localeCompare(b.dataset.name);
            }

            return 0;

        });


        /* HIDE ALL CARDS FIRST */

        currentList.querySelectorAll(".vs-interest-card").forEach(function (card) {
            card.style.display = "none";
        });


        /* SHOW FILTERED CARDS IN SORTED ORDER */

        visibleCards.forEach(function (card) {
            card.style.display = "flex";
            currentList.appendChild(card);
        });


        /* EMPTY STATE */

        if (emptyState) {
            emptyState.style.display =
                visibleCards.length === 0 ? "block" : "none";
        }

    }


    if (searchInput) {
        searchInput.addEventListener("input", applyInterestFilters);
    }

    if (statusFilter) {
        statusFilter.addEventListener("change", applyInterestFilters);
    }

    if (sortSelect) {
        sortSelect.addEventListener("change", applyInterestFilters);
    }


    /* ==========================================
       CLEAR SEARCH
    ========================================== */

    if (clearSearchButton) {

        clearSearchButton.addEventListener("click", function () {

            searchInput.value = "";
            applyInterestFilters();
            searchInput.focus();

        });

    }


    /* ==========================================
       MODAL OPEN
    ========================================== */

    function openInterestModal(action, card) {

        selectedCard = card;
        pendingAction = action;

        const profileName = card.dataset.name;

        if (action === "accept") {

            modalTitle.textContent = "Accept Interest?";
            modalMessage.textContent =
                "Are you sure you want to accept the interest from " +
                profileName + "?";

            modalConfirm.textContent = "Accept";

        } else if (action === "decline") {

            modalTitle.textContent = "Decline Interest?";
            modalMessage.textContent =
                "Are you sure you want to decline the interest from " +
                profileName + "?";

            modalConfirm.textContent = "Decline";

        } else if (action === "withdraw") {

            modalTitle.textContent = "Withdraw Request?";
            modalMessage.textContent =
                "Are you sure you want to withdraw your interest sent to " +
                profileName + "?";

            modalConfirm.textContent = "Withdraw";

        }

        confirmModal.classList.add("show");
        document.body.style.overflow = "hidden";

    }


    /* ==========================================
       CLOSE MODAL
    ========================================== */

    function closeInterestModal() {

        confirmModal.classList.remove("show");
        document.body.style.overflow = "";

        pendingAction = null;
        selectedCard = null;

    }

    modalClose.addEventListener("click", closeInterestModal);
    modalCancel.addEventListener("click", closeInterestModal);

    const modalOverlay = confirmModal.querySelector(
        ".vs-interest-modal-overlay"
    );

    modalOverlay.addEventListener("click", closeInterestModal);


    /* ==========================================
       ACTION BUTTON EVENTS
    ========================================== */

    document.addEventListener("click", function (event) {

        const actionButton = event.target.closest("[data-action]");

        if (!actionButton) return;

        const action = actionButton.dataset.action;

        const card = actionButton.closest(".vs-interest-card");

        if (!card) return;

        if (action === "accept" ||
            action === "decline" ||
            action === "withdraw") {

            openInterestModal(action, card);

        }

        if (action === "view") {

            alert(
                "Viewing profile: " + card.dataset.name +
                "\nProfile ID: " + card.dataset.id
            );

        }

    });


    /* ==========================================
       UPDATE CARD STATUS
    ========================================== */

    function updateCardStatus(card, status) {

        card.dataset.status = status;

        const statusElement = card.querySelector(".vs-interest-status");

        if (statusElement) {

            statusElement.className = "vs-interest-status " + status;

            if (status === "accepted") {

                statusElement.innerHTML =
                    '<i class="fas fa-check-circle"></i> Accepted';

            } else if (status === "declined") {

                statusElement.innerHTML =
                    '<i class="fas fa-times-circle"></i> Declined';

            }

        }


        /* UPDATE ACTION BUTTONS */

        const actionsContainer = card.querySelector(".vs-interest-actions");

        if (actionsContainer) {

            actionsContainer.innerHTML = `
                <button class="vs-interest-view-btn" data-action="view">
                    View Profile
                </button>
            `;

        }

    }


    /* ==========================================
       CONFIRM MODAL ACTION
    ========================================== */

    modalConfirm.addEventListener("click", function () {

        if (!selectedCard || !pendingAction) return;

        const card = selectedCard;
        const action = pendingAction;

        if (action === "accept") {

            updateCardStatus(card, "accepted");

        } else if (action === "decline") {

            updateCardStatus(card, "declined");

        } else if (action === "withdraw") {

            interestCards = interestCards.filter(function (item) {
                return item !== card;
            });

            card.remove();

        }

        closeInterestModal();

        updateInterestCounts();
        renderInterestTab();

    });


    /* ==========================================
       ESCAPE KEY CLOSE MODAL
    ========================================== */

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" &&
            confirmModal.classList.contains("show")) {

            closeInterestModal();

        }

    });


    /* ==========================================
       INITIAL PAGE LOAD
    ========================================== */

    updateInterestCounts();
    renderInterestTab();

});
