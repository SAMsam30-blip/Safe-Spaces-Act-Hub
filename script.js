document.addEventListener("DOMContentLoaded", function() {
    
    // --- 1. CLEAN RESPONSIVE MENU LOGIC ---
    const menuIcon = document.getElementById("menu-icon");
    const navLinks = document.getElementById("nav-links");
    const navLinksArray = document.querySelectorAll("#nav-links li a");

    if (menuIcon && navLinks) {
        // Toggle the 'show' class when the hamburger is clicked
        menuIcon.addEventListener("click", (e) => {
            navLinks.classList.toggle("show");
            // Prevent event from bubbling up to document
            e.stopPropagation();
        });

        // Close mobile menu when a link is clicked
        navLinksArray.forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("show");
            });
        });

        // Close menu if user clicks anywhere outside the nav
        document.addEventListener("click", (e) => {
            if (!navLinks.contains(e.target) && !menuIcon.contains(e.target)) {
                navLinks.classList.remove("show");
            }
        });
    }

    // --- 2. MODAL LOGIC (Appears only once per visit) ---
    const modal = document.getElementById("welcomeModal");
    const closeBtn = document.getElementById("closeModal");
    const hasVisited = localStorage.getItem("hasVisitedRA11313");

    // Detect if we are on the home page (index.html or root)
    const currentPath = window.location.pathname.split("/").pop();
    const isHomePage = currentPath === "index.html" || currentPath === "";
    
    if (isHomePage && !hasVisited && modal) {
        modal.style.display = "flex";
    }

    if (closeBtn) {
        closeBtn.onclick = function() {
            modal.style.display = "none";
            localStorage.setItem("hasVisitedRA11313", "true");
        }
    }
// Function to handle scroll animations
const revealElements = () => {
    const reveals = document.querySelectorAll('.reveal');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 }); // Trigger when 10% of the element is visible

    reveals.forEach(el => observer.observe(el));
};
window.addEventListener('scroll', reveal);

function reveal() {
    var reveals = document.querySelectorAll('.reveal');
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var revealTop = reveals[i].getBoundingClientRect().top;
        var revealPoint = 150;

        if (revealTop < windowHeight - revealPoint) {
            reveals[i].classList.add('active');
        }
    }
}

// Run once on load to show elements already in view
reveal();

// Initialize animations on load
document.addEventListener('DOMContentLoaded', revealElements);
    // --- 3. AUTO-ACTIVE LINK HIGHLIGHTING ---
    // Automatically adds the 'active' class to the link matching the current page
    navLinksArray.forEach(link => {
        const linkPath = link.getAttribute("href");
        if (linkPath === currentPath || (isHomePage && linkPath === "index.html")) {
            link.classList.add("active");
        }
    });
});