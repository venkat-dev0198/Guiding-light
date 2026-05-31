/**
 * Guiding Light - Dynamic UI & Animation Engine
 * Built with performance and elegance in mind.
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     STICKY HEADER TRANSITION
     ========================================================================== */
  const header = document.getElementById('main-header');
  
  function handleScroll() {
    if (window.scrollY > 50) {
      header.classList.add('header-shrunk');
    } else {
      header.classList.remove('header-shrunk');
    }
  }

  // Use requestAnimationFrame for high performance scroll listener
  let scrollPending = false;
  window.addEventListener('scroll', () => {
    if (!scrollPending) {
      window.requestAnimationFrame(() => {
        handleScroll();
        scrollPending = false;
      });
      scrollPending = true;
    }
  });

  // Initial trigger in case page starts scrolled
  handleScroll();


  /* ==========================================================================
     MOBILE SIDE NAVIGATION DRAWER
     ========================================================================== */
  const mobileToggle = document.querySelector('.mobile-nav-toggle');
  const drawer = document.querySelector('.mobile-nav-drawer');
  const overlay = document.querySelector('.mobile-drawer-overlay');
  const drawerClose = document.querySelector('.mobile-drawer-close');
  const drawerLinks = document.querySelectorAll('.mobile-nav-link, .mobile-drawer-cta');

  function openDrawer() {
    mobileToggle.classList.add('open');
    mobileToggle.setAttribute('aria-expanded', 'true');
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden'; // Stop page scrolling
  }

  function closeDrawer() {
    mobileToggle.classList.remove('open');
    mobileToggle.setAttribute('aria-expanded', 'false');
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    overlay.classList.open = false;
    overlay.classList.remove('open');
    document.body.style.overflow = ''; // Resume page scrolling
  }

  mobileToggle.addEventListener('click', () => {
    const isOpen = drawer.classList.contains('open');
    if (isOpen) closeDrawer();
    else openDrawer();
  });

  drawerClose.addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);

  drawerLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });


  /* ==========================================================================
     HERO PARALLAX SCROLL DISPLACEMENT
     ========================================================================== */
  const heroBg = document.querySelector('.hero-parallax-bg');
  const heroRight = document.querySelector('.hero-parallax-wrapper');

  window.addEventListener('scroll', () => {
    const depth = window.scrollY;
    // Check if hero is still in view
    if (depth < window.innerHeight) {
      // Soft background slide down
      if (heroBg) {
        heroBg.style.transform = `translateY(${depth * 0.4}px)`;
      }
      // Floating heart container slide slightly slower
      if (heroRight) {
        heroRight.style.transform = `translateY(${depth * 0.15}px)`;
      }
    }
  });


  /* ==========================================================================
     ACTIVE NAVIGATION LINK HIGHLIGHTING
     ========================================================================== */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link');

  const navObserverOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px', // Trigger when section occupies the mid-to-upper screen
    threshold: 0
  };

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, navObserverOptions);

  sections.forEach(section => navObserver.observe(section));


  /* ==========================================================================
     INTERSECTION OBSERVER SCROLL REVEALS
     ========================================================================== */
  const revealElements = document.querySelectorAll('.scroll-reveal');

  const revealObserverOptions = {
    root: null,
    rootMargin: '0px 0px -10% 0px', // Trigger slightly before element enters view
    threshold: 0.1
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('triggered');
        
        // Stagger entrance transitions inside elements if they have them
        const listItems = entry.target.querySelectorAll('.share-list-item');
        if (listItems.length > 0) {
          listItems.forEach((item, index) => {
            item.style.transitionDelay = `${index * 0.12}s`;
          });
        }

        // Once triggered, no need to keep observing
        revealObserver.unobserve(entry.target);
      }
    });
  }, revealObserverOptions);

  revealElements.forEach(el => revealObserver.observe(el));

  // Make sure hero elements are shown immediately after page load
  const heroReveal = document.querySelectorAll('.hero-section .reveal-fade-up');
  setTimeout(() => {
    heroReveal.forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    });
  }, 150);


  /* ==========================================================================
     FREE BADGE COUNTER ROLLUP ANIMATION
     ========================================================================== */
  const counterElement = document.getElementById('free-counter');
  const badgeSection = document.querySelector('.free-badge-section');
  let counterStarted = false;

  function runCounter() {
    let startTimestamp = null;
    const duration = 2200; // Total animation length in milliseconds
    const endVal = 100;

    function step(timestamp) {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Easing function (easeOutQuad)
      const easeProgress = progress * (2 - progress);
      const currentVal = Math.floor(easeProgress * endVal);
      
      counterElement.textContent = currentVal;

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    }
    
    window.requestAnimationFrame(step);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !counterStarted) {
        counterStarted = true;
        runCounter();
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  if (badgeSection && counterElement) {
    counterObserver.observe(badgeSection);
  }

  /* ==========================================================================
     WHATSAPP TIMED POPUP CARD ENGINE
     ========================================================================== */
  const popupCard = document.getElementById('whatsapp-timed-popup');
  const popupClose = document.querySelector('.whatsapp-popup-close');

  if (popupCard && popupClose) {
    // Check session storage to see if it has been shown in this session
    const isShown = sessionStorage.getItem('whatsapp_popup_shown');
    
    if (!isShown) {
      // Trigger slide-in popup card after 30 seconds (30000ms)
      setTimeout(() => {
        popupCard.classList.add('show');
        popupCard.setAttribute('aria-hidden', 'false');
      }, 30000);
    }

    // Close button event listener
    popupClose.addEventListener('click', () => {
      popupCard.classList.remove('show');
      popupCard.setAttribute('aria-hidden', 'true');
      sessionStorage.setItem('whatsapp_popup_shown', 'true');
    });

    // Close when clicking the redirect CTA link
    const popupBtn = popupCard.querySelector('.whatsapp-popup-btn');
    if (popupBtn) {
      popupBtn.addEventListener('click', () => {
        popupCard.classList.remove('show');
        popupCard.setAttribute('aria-hidden', 'true');
        sessionStorage.setItem('whatsapp_popup_shown', 'true');
      });
    }
  }

});
