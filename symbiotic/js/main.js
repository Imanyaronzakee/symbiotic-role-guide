// Tiny interactivity: smooth scroll, expand/collapse cards & roles, nav active highlight

document.addEventListener("DOMContentLoaded", () => {

    /* Smooth scroll for nav links */
    document.querySelectorAll('.nav-link').forEach(a => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(a.getAttribute('href'));
        if (!target) return;
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  
    /* Expandable cards (Special Roles) */
    document.querySelectorAll('[data-expand].card').forEach(card => {
      const btn = card.querySelector('.expand-btn');
      btn.addEventListener('click', () => {
        const isExpanded = card.classList.toggle('expanded');
        btn.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
        // small micro-interaction
        if (isExpanded) {
          card.style.boxShadow = "0 20px 60px rgba(0,255,140,0.06)";
        } else {
          card.style.boxShadow = "";
        }
      });
    });
  
    /* Expandable simple roles (fun roles) */
    document.querySelectorAll('.role').forEach(role => {
      role.addEventListener('click', () => {
        const expanded = role.classList.toggle('expanded');
        if (expanded) role.style.transform = "translateY(-6px)";
        else role.style.transform = "";
      });
    });
  
    /* Nav active highlight while scrolling */
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
  
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(l => l.classList.remove('active'));
          const link = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
          if (link) link.classList.add('active');
        }
      });
    }, { threshold: 0.45 });
  
    sections.forEach(s => observer.observe(s));
  
    /* Small touch: reveal card bodies if reduced motion is off and user prefers animation */
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('.card-body, .role-body').forEach(el => {
        el.style.transition = "opacity .28s ease, transform .28s ease";
        el.style.opacity = 1; // they are hidden by CSS unless .expanded
      });
    }
  
  });
  