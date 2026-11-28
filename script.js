// =====================================
// 1. LOADING SCREEN
// =====================================

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    setTimeout(function () {

        loader.classList.add("hide");

    }, 1000);

});


// =====================================
// 2. NAVIGATION TAB SWITCHING
// =====================================

const navLinks = document.querySelectorAll(".nav-link");

const pages = document.querySelectorAll(".page");


function showPage(pageName) {

    // Hide all pages

    pages.forEach(function (page) {

        page.classList.remove("active-page");

    });


    // Show selected page

    const selectedPage = document.getElementById(pageName);

    if (selectedPage) {

        selectedPage.classList.add("active-page");

    }


    // Update active navigation link

    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.dataset.page === pageName) {

            link.classList.add("active");

        }

    });


    // Close mobile menu

    document.getElementById("navLinks").classList.remove("show");

    document.getElementById("menuIcon").innerHTML =
        '<i class="fas fa-bars"></i>';


    // Scroll to top

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });


    // Start animations

    setTimeout(function () {

        animateProgressBars();

        revealElements();

    }, 100);

}


// Navigation click events

navLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        event.preventDefault();

        const pageName = this.dataset.page;

        showPage(pageName);

    });

});


// =====================================
// 3. HOME PAGE BUTTONS
// =====================================

const pageButtons = document.querySelectorAll("[data-go]");

pageButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const pageName = this.dataset.go;

        showPage(pageName);

    });

});


// =====================================
// 4. MOBILE NAVIGATION MENU
// =====================================

const menuIcon = document.getElementById("menuIcon");

const navLinksContainer = document.getElementById("navLinks");


menuIcon.addEventListener("click", function () {

    navLinksContainer.classList.toggle("show");


    if (navLinksContainer.classList.contains("show")) {

        menuIcon.innerHTML = '<i class="fas fa-times"></i>';

    } else {

        menuIcon.innerHTML = '<i class="fas fa-bars"></i>';

    }

});


// =====================================
// 5. TYPING ANIMATION
// =====================================

const typingElement = document.getElementById("typing");


const typingWords = [

    "Information Technology Student",

    "Aspiring Software Developer",

    "Java Programmer",

    "Tech Enthusiast"

];


let wordIndex = 0;

let characterIndex = 0;

let deleting = false;


function typingAnimation() {

    const currentWord = typingWords[wordIndex];


    if (deleting) {

        characterIndex--;

    } else {

        characterIndex++;

    }


    typingElement.textContent =
        currentWord.substring(0, characterIndex);


    let speed = deleting ? 45 : 90;


    if (!deleting && characterIndex === currentWord.length) {

        deleting = true;

        speed = 1200;

    }


    else if (deleting && characterIndex === 0) {

        deleting = false;

        wordIndex++;

        if (wordIndex >= typingWords.length) {

            wordIndex = 0;

        }

        speed = 400;

    }


    setTimeout(typingAnimation, speed);

}


// Start typing animation

typingAnimation();


// =====================================
// 6. SKILL AND EDUCATION ANIMATIONS
// =====================================

function animateProgressBars() {

    const progressBars = document.querySelectorAll(
        ".progress-fill, .skill-fill"
    );


    progressBars.forEach(function (bar) {

        const parent = bar.closest(".page");


        if (parent && parent.classList.contains("active-page")) {

            bar.style.width = bar.dataset.width;

        } else {

            bar.style.width = "0";

        }

    });

}


// =====================================
// 7. SCROLL REVEAL ANIMATION
// =====================================

function revealElements() {

    const revealItems = document.querySelectorAll(
        ".active-page .reveal"
    );


    revealItems.forEach(function (item, index) {

        setTimeout(function () {

            item.classList.add("show");

        }, index * 100);

    });

}


// Initial animations

window.addEventListener("load", function () {

    setTimeout(function () {

        animateProgressBars();

        revealElements();

    }, 1100);

});


// =====================================
// 8. BACK TO TOP BUTTON
// =====================================

const backToTop = document.getElementById("backToTop");


window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        backToTop.style.display = "grid";

    } else {

        backToTop.style.display = "none";

    }

});


backToTop.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// =====================================
// 9. CLOSE MENU WHEN CLICKING OUTSIDE
// =====================================

document.addEventListener("click", function (event) {

    const clickedInsideMenu =
        navLinksContainer.contains(event.target);

    const clickedMenuIcon =
        menuIcon.contains(event.target);


    if (!clickedInsideMenu && !clickedMenuIcon) {

        navLinksContainer.classList.remove("show");

        menuIcon.innerHTML =
            '<i class="fas fa-bars"></i>';

    }

});


// =====================================
// 10. INITIAL PAGE SETUP
// =====================================

showPage("home");
