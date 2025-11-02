document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const header = document.querySelector('.site-header');
  const primaryNav = document.querySelector('.primary-navigation');
  const navToggle = document.querySelector('.nav-toggle');
  const floatingCta = document.querySelector('.floating-cta');
  const footer = document.querySelector('.site-footer');
  const mainContent = document.getElementById('main-content');
  const sections = Array.from(document.querySelectorAll('main .section[id]'));
  const navLinks = primaryNav ? Array.from(primaryNav.querySelectorAll('a')) : [];
  const supportsMatchMedia = typeof window.matchMedia === 'function';
  const prefersReducedMotionMedia = supportsMatchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;

  const isReducedMotion = () => (prefersReducedMotionMedia ? prefersReducedMotionMedia.matches : false);
  const getScrollBehavior = () => (isReducedMotion() ? 'auto' : 'smooth');

  if (mainContent && !mainContent.hasAttribute('tabindex')) {
    mainContent.setAttribute('tabindex', '-1');
  }

  if (navToggle && primaryNav) {
    const icon = navToggle.querySelector('.nav-toggle__icon');
    if (icon && !icon.querySelector('span')) {
      const middleLine = document.createElement('span');
      middleLine.setAttribute('aria-hidden', 'true');
      icon.appendChild(middleLine);
    }

    const setNavExpanded = (expanded) => {
      navToggle.setAttribute('aria-expanded', String(expanded));
      primaryNav.classList.toggle('is-open', expanded);
      primaryNav.setAttribute('aria-hidden', String(!expanded));
      body.classList.toggle('nav-open', expanded);
    };

    setNavExpanded(false);

    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      setNavExpanded(!expanded);

      if (!expanded) {
        const focusTarget = navLinks[0] || navToggle;
        focusTarget.focus();
      }
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (window.matchMedia('(max-width: 64rem)').matches) {
          setNavExpanded(false);
          navToggle.focus();
        }
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
        setNavExpanded(false);
        navToggle.focus();
      }
    });

    const trapFocus = (event) => {
      if (event.key !== 'Tab' || navToggle.getAttribute('aria-expanded') !== 'true') {
        return;
      }

      const focusable = [navToggle, ...navLinks].filter(Boolean);
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', trapFocus);
  }

  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const currentId = entry.target.id;
            navLinks.forEach((link) => {
              const targetId = link.getAttribute('href')?.replace('#', '') ?? '';
              if (targetId === currentId) {
                link.setAttribute('aria-current', 'true');
              } else {
                link.removeAttribute('aria-current');
              }
            });
          }
        });
      },
      {
        root: null,
        rootMargin: `-${header ? header.offsetHeight : 72}px 0px -55% 0px`,
        threshold: 0.15,
      }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  } else if (navLinks.length) {
    navLinks[0].setAttribute('aria-current', 'true');
  }

  if (floatingCta) {
    const setCtaVisibility = (visible) => {
      floatingCta.classList.toggle('visible', visible);
    };

    const evaluateScrollThreshold = () => {
      const scrolledPastHero = window.scrollY > window.innerHeight * 0.6;
      const footerVisible = elementOverlapsViewport(footer);
      setCtaVisibility(scrolledPastHero && !footerVisible);
    };

    if ('IntersectionObserver' in window) {
      if (footer) {
        const footerObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                setCtaVisibility(false);
              } else {
                evaluateScrollThreshold();
              }
            });
          },
          { rootMargin: '0px 0px 120px 0px' }
        );
        footerObserver.observe(footer);
      }

      const hero = document.querySelector('.hero');
      if (hero) {
        const heroObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) {
                evaluateScrollThreshold();
              } else {
                setCtaVisibility(false);
              }
            });
          },
          { threshold: 0.4 }
        );
        heroObserver.observe(hero);
      }
    } else {
      window.addEventListener('scroll', evaluateScrollThreshold, { passive: true });
      window.addEventListener('resize', evaluateScrollThreshold);
    }

    evaluateScrollThreshold();
  }

  const forms = document.querySelectorAll('form');
  forms.forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const submitButton = form.querySelector('button[type="submit"]');
      if (!submitButton) return;

      const originalText = submitButton.textContent;
      submitButton.textContent = 'Submitting…';
      submitButton.disabled = true;

      window.setTimeout(() => {
        submitButton.textContent = 'Thank you!';
        form.reset();

        window.setTimeout(() => {
          submitButton.textContent = originalText;
          submitButton.disabled = false;
        }, 3000);
      }, isReducedMotion() ? 600 : 1500);
    });
  });

  const currentYear = document.getElementById('current-year');
  if (currentYear) {
    currentYear.textContent = String(new Date().getFullYear());
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') {
        return;
      }

      const target = document.querySelector(targetId);
      if (!target) {
        return;
      }

      event.preventDefault();

      const headerHeight = header ? header.offsetHeight : 72;
      const targetPosition = target.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = Math.max(targetPosition - headerHeight - 16, 0);

      window.scrollTo({
        top: offsetPosition,
        behavior: getScrollBehavior(),
      });

      if (target.hasAttribute('tabindex')) {
        window.setTimeout(() => {
          target.focus({ preventScroll: true });
        }, isReducedMotion() ? 0 : 400);
      }
    });
  });
});

function elementOverlapsViewport(element) {
  if (!element) return false;
  const rect = element.getBoundingClientRect();
  const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
  return rect.top < viewportHeight && rect.bottom > 0;
}
