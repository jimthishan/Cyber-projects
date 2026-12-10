/* ================================================================
   CYBERSECURITY PORTFOLIO — script.js
   ================================================================
   WHAT THIS FILE DOES:
   1. Smooth scrolling for all nav links
   2. Navbar highlight (adds .scrolled class on scroll)
   3. Active nav link highlighting based on scroll position
   4. Fade-in animation for project cards (on scroll)
   5. Mobile hamburger menu toggle
   6. Active link tracking as user scrolls through sections
================================================================ */


/* ── Wait for the page to fully load before running anything ── */
document.addEventListener('DOMContentLoaded', function () {


  /* ============================================================
     1. NAVBAR: Add .scrolled class when user scrolls down
        This makes the navbar slightly more opaque for readability.
        See .navbar.scrolled in styles.css to change the effect.
  ============================================================ */
  const navbar = document.getElementById('navbar');

  function handleNavbarScroll() {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll);


  /* ============================================================
     2. SMOOTH SCROLLING
        All <a> links that point to a #section ID will smoothly
        scroll to that section instead of jumping instantly.
        No extra libraries needed — pure JS.
  ============================================================ */
  const allLinks = document.querySelectorAll('a[href^="#"]');

  allLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      const targetId = link.getAttribute('href');

      // Skip if it's just "#" with no target
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (!targetElement) return;

      e.preventDefault();

      // Calculate position accounting for the fixed navbar height
      const navHeight = navbar.offsetHeight;
      const targetTop = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({
        top: targetTop,
        behavior: 'smooth'
      });

      // Close mobile menu if it's open after clicking a link
      navLinks.classList.remove('open');
    });
  });


  /* ============================================================
     3. ACTIVE NAV LINK TRACKING
        Highlights the correct nav link based on which section
        is currently visible in the viewport.

        EDIT: If you add a new section, add its ID to the
        'sections' list below.
  ============================================================ */
  const navLinks = document.getElementById('navLinks');
  const navLinkItems = document.querySelectorAll('.nav-link');

  // EDIT: Add any new section IDs here
  const sectionIds = ['home', 'projects', 'contact'];
  const sectionElements = sectionIds.map(function (id) {
    return document.getElementById(id);
  });

  function updateActiveLink() {
    const scrollY = window.scrollY;
    const navHeight = navbar.offsetHeight;

    let currentSection = 'home';

    sectionElements.forEach(function (section) {
      if (!section) return;
      const sectionTop = section.offsetTop - navHeight - 80;
      if (scrollY >= sectionTop) {
        currentSection = section.id;
      }
    });

    navLinkItems.forEach(function (link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + currentSection) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink);
  updateActiveLink(); // Run once on load


  /* ============================================================
     4. FADE-IN ANIMATION FOR PROJECT CARDS (Intersection Observer)
        Each .project-card starts invisible (opacity: 0 in CSS).
        When it scrolls into view, we add the .visible class
        which triggers the CSS fade + slide animation.

        The delay is staggered so cards appear one after another.
  ============================================================ */
  const projectCards = document.querySelectorAll('.project-card');

  // Check if the browser supports IntersectionObserver (all modern browsers do)
  if ('IntersectionObserver' in window) {

    const cardObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const card = entry.target;
            const index = parseInt(card.getAttribute('data-index')) || 0;

            // Stagger delay: each card waits a bit longer than the one before
            const delay = index * 120; // milliseconds

            setTimeout(function () {
              card.classList.add('visible');
            }, delay);

            // Once visible, stop observing this card
            cardObserver.unobserve(card);
          }
        });
      },
      {
        threshold: 0.1,    // Trigger when 10% of the card is visible
        rootMargin: '0px 0px -40px 0px'  // Trigger slightly before fully in view
      }
    );

    projectCards.forEach(function (card) {
      cardObserver.observe(card);
    });

  } else {
    // Fallback for very old browsers: just show all cards immediately
    projectCards.forEach(function (card) {
      card.classList.add('visible');
    });
  }


  /* ============================================================
     5. MOBILE HAMBURGER MENU TOGGLE
        Clicking the ☰ button opens/closes the nav links on small screens.
  ============================================================ */
  const navToggle = document.getElementById('navToggle');

  if (navToggle) {
    navToggle.addEventListener('click', function () {
      const isOpen = navLinks.classList.toggle('open');

      // Update aria attribute for accessibility
      navToggle.setAttribute('aria-expanded', isOpen.toString());

      // Animate the hamburger icon into an X when open
      const spans = navToggle.querySelectorAll('span');
      if (isOpen) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 6px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -6px)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      }
    });
  }


  /* ============================================================
     6. CLOSE MOBILE MENU ON OUTSIDE CLICK
        If the user clicks anywhere outside the navbar,
        close the mobile menu.
  ============================================================ */
  document.addEventListener('click', function (e) {
    if (!navbar.contains(e.target)) {
      navLinks.classList.remove('open');

      if (navToggle) {
        navToggle.setAttribute('aria-expanded', 'false');
        const spans = navToggle.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      }
    }
  });


  /* ============================================================
     ✏️  WHERE TO ADD THINGS:
     ────────────────────────────────────────────────────────────
     ADD A NEW SECTION:
       1. Create the <section id="your-id"> in index.html
       2. Add "your-id" to the sectionIds array above (step 3)
       3. Add a nav link in index.html: <a href="#your-id">Name</a>

     ADD A NEW PROJECT CARD:
       1. Copy a <div class="project-card" data-index="N"> block in index.html
       2. Set data-index to the next number (e.g., data-index="3")
       3. Update title, description, tags, and file href paths
       4. Put your files in /files/projectN/

     ADD GITHUB LINKS:
       - In each card's "View Project" button, set:
         href="https://github.com/yourusername/repo-name"
       - In the hero section, find the GitHub button and set:
         href="https://github.com/yourusername"

     CHANGE COLORS:
       - Open styles.css, edit the :root { } section at the top
  ============================================================ */


}); // end DOMContentLoaded