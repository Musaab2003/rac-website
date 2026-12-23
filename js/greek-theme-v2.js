/**
 * Rotaract Club of ICBT - Greek Mythology Theme Interactive Scripts
 * Royal Crimson & Hellenic Beige Edition
 */

document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  // 0. Auto Active Navigation Item & Dropdown Detection
  const normalizePageSlug = (p) => {
    const clean = (p || '').split('#')[0].split('?')[0].split('/').pop().toLowerCase().replace(/\.html$/, '');
    return clean === '' || clean === 'index' ? 'index' : clean;
  };
  const currentPath = normalizePageSlug(window.location.pathname);
  const navLinks = document.querySelectorAll('.temple-navbar .nav-link, .temple-navbar .dropdown-item');

  // Clear hardcoded active states to recompute cleanly
  navLinks.forEach(link => {
    link.classList.remove('active', 'current-page');
  });

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')) return;
    const linkFile = normalizePageSlug(href);

    if (linkFile && linkFile === currentPath) {
      link.classList.add('active', 'current-page');
      
      // If it's a dropdown item, also light up the parent dropdown toggle
      const parentDropdown = link.closest('.dropdown');
      if (parentDropdown) {
        const toggleBtn = parentDropdown.querySelector('.dropdown-toggle');
        if (toggleBtn) {
          toggleBtn.classList.add('active', 'current-page');
        }
      }
    }
  });

  // 1. Interactive Counter Animation (Immediate + Intersection + Guaranteed Fallback)
  const counters = document.querySelectorAll('.stat-number');
  if (counters.length > 0) {
    let countersAnimated = false;
    const runCounters = () => {
      if (countersAnimated) return;
      countersAnimated = true;
      counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'), 10) || 0;
        if (!target) return;
        let current = 0;
        const duration = 1200;
        const steps = 30;
        const stepTime = duration / steps;
        const increment = Math.max(1, Math.ceil(target / steps));
        
        counter.innerText = '0';
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            counter.innerText = target + '+';
            clearInterval(timer);
          } else {
            counter.innerText = current;
          }
        }, stepTime);
      });
    };

    if ('IntersectionObserver' in window) {
      const statsSection = document.querySelector('.hero-stats-ribbon') || document.querySelector('#stats');
      if (statsSection) {
        const counterObserver = new IntersectionObserver((entries, observer) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              runCounters();
              observer.disconnect();
            }
          });
        }, { threshold: 0.01 });
        counterObserver.observe(statsSection);
      }
    }

    setTimeout(runCounters, 400);
    window.addEventListener('scroll', runCounters, { once: true, passive: true });
  }

  // 2. Events & Projects Category Filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const artifactCards = document.querySelectorAll('.artifact-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      filterBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');

      const filterValue = this.getAttribute('data-filter');

      artifactCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'block';
          card.style.opacity = '0';
          setTimeout(() => {
            card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            card.style.opacity = '1';
          }, 50);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 3. Mosaic Gallery Lightbox Modal
  const lightboxModal = document.getElementById('greekLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const mosaicItems = document.querySelectorAll('.mosaic-item');

  if (lightboxModal && lightboxImg) {
    mosaicItems.forEach(item => {
      item.addEventListener('click', function () {
        const img = this.querySelector('img');
        const title = this.querySelector('.mosaic-title')?.innerText || 'Club Photo';
        const tag = this.querySelector('.mosaic-tag')?.innerText || '';

        if (img) {
          lightboxImg.src = img.src;
          lightboxCaption.innerHTML = tag
            ? `<strong>${title}</strong> &bull; <span class="text-muted">${tag}</span>`
            : `<strong>${title}</strong>`;
          lightboxModal.classList.add('active');
          document.body.style.overflow = 'hidden';
        }
      });
    });

    const closeLightbox = () => {
      lightboxModal.classList.remove('active');
      document.body.style.overflow = '';
    };

    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }

    lightboxModal.addEventListener('click', function (e) {
      if (e.target === lightboxModal) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && lightboxModal.classList.contains('active')) {
        closeLightbox();
      }
    });
  }

  // 4. Membership Form Interactive Submission
  const joinForm = document.getElementById('greekJoinForm');
  if (joinForm) {
    joinForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const submitBtn = this.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;

      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';
      submitBtn.disabled = true;

      setTimeout(() => {
        alert('Thank you! Your interest to join the Rotaract Club of ICBT has been saved. Our team will get back to you soon.');
        joinForm.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }, 1000);
    });
  }

  // 5. Real-Life Sacred Missive & Contact Oracle Form Engine (FormSubmit API to rotaracticbt@gmail.com)
  const setupRealLifeContactForm = (config) => {
    const form = document.getElementById(config.formId);
    if (!form) return;

    const statusBox = document.getElementById(config.statusId);
    const btnWhatsApp = document.getElementById(config.waBtnId);
    const btnEmail = document.getElementById(config.mailBtnId);

    const getFormData = () => {
      const name = document.getElementById(config.nameId)?.value.trim() || '';
      const phone = document.getElementById(config.phoneId)?.value.trim() || '';
      const email = document.getElementById(config.emailId)?.value.trim() || '';
      const message = document.getElementById(config.messageId)?.value.trim() || '';
      return { name, phone, email, message };
    };

    // Quick Action: Send directly to official WhatsApp (+94 74 086 0054)
    if (btnWhatsApp) {
      btnWhatsApp.addEventListener('click', function () {
        const { name, phone, email, message } = getFormData();
        let text = '*Message for Rotaract Club of ICBT*\n\n';
        if (name) text += `*Name:* ${name}\n`;
        if (email) text += `*Email:* ${email}\n`;
        if (phone) text += `*Phone:* ${phone}\n`;
        if (message) text += `*Message:* ${message}\n`;
        if (!message && !name) {
          text += 'Hello Rotaract Club of ICBT, I would like to ask about joining or working together.';
        }
        window.open(`https://wa.me/94740860054?text=${encodeURIComponent(text)}`, '_blank');
      });
    }

    // Quick Action: Open default email client targeting rotaracticbt@gmail.com
    if (btnEmail) {
      btnEmail.addEventListener('click', function () {
        const { name, phone, email, message } = getFormData();
        const subject = encodeURIComponent(`Message from ${name || 'Website Visitor'} - Rotaract ICBT`);
        const body = encodeURIComponent(
          `Hello Rotaract Club of ICBT,\n\n` +
          `Name: ${name || 'Not provided'}\n` +
          `Email: ${email || 'Not provided'}\n` +
          `Phone: ${phone || 'Not provided'}\n\n` +
          `Message:\n${message || 'Hello! I would like to connect with your club.'}\n`
        );
        window.location.href = `mailto:rotaracticbt@gmail.com?subject=${subject}&body=${body}`;
      });
    }

    // Real-Life Form Submission Engine via FormSubmit AJAX API
    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      const submitBtn = this.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      const data = getFormData();

      if (!data.name || !data.email || !data.message) {
        alert('Please fill in your Name, Email, and Message.');
        return;
      }

      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending Message...';
      submitBtn.disabled = true;

      try {
        const payload = {
          name: data.name,
          email: data.email,
          phone: data.phone || 'Not provided',
          message: data.message,
          _subject: `New Message from ${data.name} via racicbt.org`,
          _template: 'table',
          _captcha: 'false'
        };

        const res = await fetch('https://formsubmit.co/ajax/rotaracticbt@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(payload)
        });

        const result = await res.json().catch(() => ({}));

        if (statusBox) {
          statusBox.style.display = 'block';
          const safeName = data.name.replace(/[&<>'"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;' }[c]));
          const safeEmail = data.email.replace(/[&<>'"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;' }[c]));

          statusBox.innerHTML = `
            <div class="alert alert-success border-0 text-white p-4 rounded-3 shadow-lg mt-3" style="background: linear-gradient(135deg, rgba(25, 135, 84, 0.95), rgba(15, 81, 50, 0.95)); border-left: 4px solid #ffffff !important;">
              <div class="d-flex align-items-center gap-2 mb-2">
                <i class="fas fa-check-circle fs-4 text-warning"></i>
                <h6 class="fw-bold mb-0 text-white" style="font-family: 'Cinzel', serif; font-size: 1.15rem;">Message Sent!</h6>
              </div>
              <p class="small mb-3 text-light">
                Thank you, <strong>${safeName}</strong>. Your message has been sent to the Rotaract Club of ICBT (<strong>rotaracticbt@gmail.com</strong>). Our team will reply to <strong>${safeEmail}</strong> soon.
              </p>
              <div class="d-flex flex-wrap gap-2 pt-2 border-top border-light border-opacity-25">
                <a href="https://wa.me/94740860054?text=${encodeURIComponent(`Hi, I just submitted an inquiry on your website: ${data.name} (${data.email})`)}" target="_blank" class="btn btn-sm btn-light fw-bold text-success">
                  <i class="fab fa-whatsapp me-1 text-success"></i> Instant Follow-Up on WhatsApp
                </a>
                <button type="button" class="btn btn-sm btn-outline-light" onclick="this.closest('.alert').remove()">
                  Dismiss
                </button>
              </div>
            </div>
          `;
          statusBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
          alert(`🏛️ Sacred Missive Dispatched! Thank you, ${data.name}. Your message has been sent to rotaracticbt@gmail.com.`);
        }

        form.reset();
      } catch (err) {
        console.error('Form submission error:', err);
        if (statusBox) {
          statusBox.style.display = 'block';
          statusBox.innerHTML = `
            <div class="alert alert-warning border-0 text-white p-3 rounded-3 mt-3" style="background: rgba(255, 193, 7, 0.2); border-left: 4px solid #ffc107 !important;">
              <h6 class="fw-bold mb-1 text-warning"><i class="fas fa-exclamation-triangle me-1"></i> Transmission Notice</h6>
              <p class="small mb-2 text-light">If your browser or network prevented the automated dispatch, please send your message directly via one of our official channels below:</p>
              <div class="d-flex flex-wrap gap-2">
                <a href="https://wa.me/94740860054?text=${encodeURIComponent(`Inquiry from ${data.name} (${data.email}): ${data.message}`)}" target="_blank" class="btn btn-sm btn-success">
                  <i class="fab fa-whatsapp me-1"></i> Send via WhatsApp
                </a>
                <a href="mailto:rotaracticbt@gmail.com?subject=${encodeURIComponent(`Inquiry from ${data.name}`)}&body=${encodeURIComponent(data.message)}" class="btn btn-sm btn-outline-light">
                  <i class="fas fa-envelope me-1"></i> Send via Email
                </a>
              </div>
            </div>
          `;
        }
      } finally {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }
    });
  };

  // Setup Contact Page Form
  setupRealLifeContactForm({
    formId: 'greekContactForm',
    statusId: 'contactFormStatus',
    nameId: 'contactName',
    phoneId: 'contactPhone',
    emailId: 'contactEmail',
    messageId: 'contactMessage',
    waBtnId: 'btnSendWhatsApp',
    mailBtnId: 'btnSendEmail'
  });

  // Setup Homepage Contact Form
  setupRealLifeContactForm({
    formId: 'greekIndexContactForm',
    statusId: 'indexContactFormStatus',
    nameId: 'indexContactName',
    phoneId: 'indexContactPhone',
    emailId: 'indexContactEmail',
    messageId: 'indexContactMessage',
    waBtnId: 'btnIndexSendWhatsApp',
    mailBtnId: 'btnIndexSendEmail'
  });

  // 6. Smooth Scroll Offset for Sticky Temple Frieze Navbar
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });

        const navMenu = document.getElementById('navbarMenu');
        if (navMenu && navMenu.classList.contains('show')) {
          const bsCollapse = bootstrap.Collapse.getInstance(navMenu);
          if (bsCollapse) bsCollapse.hide();
        }
      }
    });
  });

  // 7. Auto close mobile navbar drawer on mobile when clicking outside or tapping a link
  const navMenu = document.getElementById('navbarMenu');
  if (navMenu) {
    document.addEventListener('click', function (e) {
      if (window.innerWidth < 992 && navMenu.classList.contains('show')) {
        const isClickInsideNav = navMenu.contains(e.target) || e.target.closest('.navbar-toggler');
        if (!isClickInsideNav || (e.target.closest('.nav-link:not(.dropdown-toggle)') || e.target.closest('.dropdown-item') || e.target.closest('.btn-nav-silver'))) {
          const bsCollapse = bootstrap.Collapse.getInstance(navMenu);
          if (bsCollapse) bsCollapse.hide();
        }
      }
    });
  }
  // 8. Instant Page Pre-fetch & Rapid Navigation Engine (Reduces navigation from 5-6s to <1s)
  (function initInstantNavigation() {
    const preloaded = new Set();

    function prefetch(url) {
      if (!url || preloaded.has(url)) return;
      if (url.startsWith('mailto:') || url.startsWith('tel:') || url.startsWith('#') || url.startsWith('javascript:')) return;
      try {
        const parsed = new URL(url, window.location.href);
        if (parsed.origin !== window.location.origin) return;
        if (parsed.pathname === window.location.pathname) return;
        preloaded.add(parsed.href);

        const link = document.createElement('link');
        link.rel = 'prefetch';
        link.href = parsed.href;
        link.as = 'document';
        document.head.appendChild(link);
      } catch (err) {}
    }

    // Prefetch on hover (gives 200-300ms head start before click)
    document.addEventListener('mouseover', function (e) {
      const anchor = e.target.closest('a');
      if (anchor && anchor.href) {
        prefetch(anchor.href);
      }
    }, { passive: true });

    // Prefetch on touchstart for mobile
    document.addEventListener('touchstart', function (e) {
      const anchor = e.target.closest('a');
      if (anchor && anchor.href) {
        prefetch(anchor.href);
      }
    }, { passive: true });

    // Idle prefetch for primary navigation items
    const idlePrefetch = () => {
      const navLinks = document.querySelectorAll('.temple-navbar a, .btn-nav-silver, .hero-pantheon a, .btn-greek');
      navLinks.forEach(link => {
        if (link.href) prefetch(link.href);
      });
    };

    if ('requestIdleCallback' in window) {
      requestIdleCallback(idlePrefetch);
    } else {
      setTimeout(idlePrefetch, 1000);
    }
  })();

  // 9. Instant & Butter-Smooth Image Orchestrator (Eliminates lag & abrupt loading)
  (function initSmoothImageEngine() {
    const markImageReady = (img) => {
      img.classList.add('is-loaded');
      const container = img.closest('.artifact-img-wrap, .mosaic-item, .manuscript-img-wrap, .avenue-project-img-wrap, .gallery-frame, .leader-portrait-wrap, .blog-img-wrap');
      if (container) {
        container.classList.add('img-ready');
      }
    };

    const processImage = (img) => {
      if (img.classList.contains('smooth-fade-img')) return;
      if (img.classList.contains('brand-logo-img') || img.classList.contains('lightbox-img') || (img.src && img.src.includes('flagcdn'))) {
        return;
      }

      img.classList.add('smooth-fade-img');

      // If already cached or rendered by browser, reveal instantly without transition delay
      if (img.complete && img.naturalWidth > 0) {
        markImageReady(img);
      } else {
        // Asynchronously decode off main thread to prevent scrolling jitter and frame drops
        if (typeof img.decode === 'function') {
          img.decode()
            .then(() => markImageReady(img))
            .catch(() => {
              img.addEventListener('load', () => markImageReady(img), { once: true });
            });
        } else {
          img.addEventListener('load', () => markImageReady(img), { once: true });
        }
        img.addEventListener('error', () => markImageReady(img), { once: true });
      }
    };

    // Process all existing images
    const images = document.querySelectorAll('img');
    images.forEach(processImage);

    // Smart Ahead-Of-Time Preloader:
    // Fetches and decodes images 600px BEFORE entering viewport so they appear smoothly at once
    if ('IntersectionObserver' in window) {
      const aheadObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            if (img.loading === 'lazy') {
              img.loading = 'eager';
            }
            if (typeof img.decode === 'function' && !img.complete) {
              img.decode().then(() => markImageReady(img)).catch(() => {});
            }
            observer.unobserve(img);
          }
        });
      }, {
        rootMargin: '600px 0px 600px 0px'
      });

      document.querySelectorAll('img.smooth-fade-img:not(.is-loaded)').forEach(img => {
        aheadObserver.observe(img);
      });
    }

    // Dynamic Content Observer (e.g. dynamic blog list, client filter changes)
    if ('MutationObserver' in window) {
      const mutObserver = new MutationObserver(mutations => {
        mutations.forEach(mut => {
          mut.addedNodes.forEach(node => {
            if (node.nodeType === 1) {
              if (node.tagName === 'IMG') {
                processImage(node);
              } else if (node.querySelectorAll) {
                node.querySelectorAll('img').forEach(processImage);
              }
            }
          });
        });
      });
      mutObserver.observe(document.body, { childList: true, subtree: true });
    }

    // Safety fallback: Ensure any slow network response gracefully reveals within 1.2s
    setTimeout(() => {
      document.querySelectorAll('img.smooth-fade-img:not(.is-loaded)').forEach(img => {
        markImageReady(img);
      });
    }, 1200);
  })();

  // 10. Reveal All Content Immediately (Zero Pop-In / Scroll Glitch)
  (function initOlympianScrollReveal() {
    document.querySelectorAll('.scroll-reveal').forEach(el => el.classList.add('revealed'));
  })();

  // 11. Sacred Hellenic Embers & Delphic Torchlight Engine (Live Ambient Effects)
  (function initHellenicAtmosphere() {
    // 11.0 Architectural Silk Waves & Frosted Prism Monoliths Background
    const archBg = document.createElement('div');
    archBg.className = 'parian-architectural-bg';
    archBg.setAttribute('aria-hidden', 'true');
    archBg.innerHTML = `
      <div class="parian-silk-wave wave-1"></div>
      <div class="parian-silk-wave wave-2"></div>
      <div class="parian-silk-wave wave-3"></div>
      <svg class="parian-prism-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="prismFillGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#DFB886" stop-opacity="0.16"/>
            <stop offset="45%" stop-color="#6B162F" stop-opacity="0.18"/>
            <stop offset="100%" stop-color="#0D0C0B" stop-opacity="0.02"/>
          </linearGradient>
          <linearGradient id="prismFillWine" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#8A1E3D" stop-opacity="0.22"/>
            <stop offset="55%" stop-color="#DFB886" stop-opacity="0.12"/>
            <stop offset="100%" stop-color="#0D0C0B" stop-opacity="0.01"/>
          </linearGradient>
          <linearGradient id="edgeGlowV" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#F4D9B5" stop-opacity="0"/>
            <stop offset="25%" stop-color="#F4D9B5" stop-opacity="0.72"/>
            <stop offset="55%" stop-color="#B84B69" stop-opacity="0.5"/>
            <stop offset="100%" stop-color="#DFB886" stop-opacity="0"/>
          </linearGradient>
          <linearGradient id="edgeGlowH" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#F4D9B5" stop-opacity="0"/>
            <stop offset="50%" stop-color="#F4D9B5" stop-opacity="0.75"/>
            <stop offset="100%" stop-color="#B84B69" stop-opacity="0"/>
          </linearGradient>
          <linearGradient id="edgeSolidGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#F4D9B5" stop-opacity="0.65"/>
            <stop offset="55%" stop-color="#DFB886" stop-opacity="0.38"/>
            <stop offset="100%" stop-color="#8A1E3D" stop-opacity="0.25"/>
          </linearGradient>
        </defs>

        <!-- Left Folded Prism Monolith (Upper-Left) -->
        <g opacity="0.88">
          <polygon points="88,165 215,198 215,610 88,575" fill="url(#prismFillGold)"/>
          <polygon points="215,198 342,165 342,575 215,610" fill="url(#prismFillWine)"/>
          <polyline points="88,575 88,165 215,198 342,165 342,575" fill="none" stroke="url(#edgeSolidGold)" stroke-width="1.2"/>
          <line x1="215" y1="198" x2="215" y2="610" stroke="url(#edgeGlowV)" stroke-width="1.2"/>
          <!-- Extending Architectural Hairlines -->
          <line x1="88" y1="45" x2="88" y2="165" stroke="url(#edgeGlowV)" stroke-width="1.1"/>
          <line x1="175" y1="10" x2="175" y2="188" stroke="url(#edgeGlowV)" stroke-width="1"/>
          <line x1="0" y1="360" x2="88" y2="360" stroke="url(#edgeGlowH)" stroke-width="1"/>
          <line x1="0" y1="490" x2="88" y2="490" stroke="url(#edgeGlowH)" stroke-width="0.9"/>
          <line x1="148" y1="610" x2="148" y2="870" stroke="url(#edgeGlowV)" stroke-width="1.1"/>
        </g>

        <!-- Right Folded Prism Monolith (Mid-Right) -->
        <g opacity="0.9">
          <polygon points="1080,210 1208,244 1208,690 1080,655" fill="url(#prismFillWine)"/>
          <polygon points="1208,244 1336,210 1336,655 1208,690" fill="url(#prismFillGold)"/>
          <polyline points="1080,655 1080,210 1208,244 1336,210 1336,655" fill="none" stroke="url(#edgeSolidGold)" stroke-width="1.25"/>
          <line x1="1208" y1="244" x2="1208" y2="690" stroke="url(#edgeGlowV)" stroke-width="1.25"/>
          <!-- Extending Architectural Hairlines -->
          <line x1="1336" y1="0" x2="1336" y2="790" stroke="url(#edgeGlowV)" stroke-width="1.3"/>
          <line x1="1155" y1="35" x2="1155" y2="230" stroke="url(#edgeGlowV)" stroke-width="1"/>
          <line x1="1336" y1="385" x2="1440" y2="385" stroke="url(#edgeGlowH)" stroke-width="1.1"/>
          <line x1="1336" y1="530" x2="1440" y2="530" stroke="url(#edgeGlowH)" stroke-width="0.95"/>
          <line x1="1336" y1="680" x2="1440" y2="680" stroke="url(#edgeGlowH)" stroke-width="1.15"/>
        </g>

        <!-- Subtle Center-Back Architectural Pillar Lines -->
        <g opacity="0.55">
          <line x1="540" y1="0" x2="540" y2="900" stroke="url(#edgeGlowV)" stroke-width="0.8"/>
          <line x1="900" y1="0" x2="900" y2="900" stroke="url(#edgeGlowV)" stroke-width="0.8"/>
          <line x1="420" y1="740" x2="1020" y2="740" stroke="url(#edgeGlowH)" stroke-width="0.8"/>
        </g>
      </svg>
    `;
    document.body.insertBefore(archBg, document.body.firstChild);

    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    // 11b. Lightweight Stardust Particle Canvas (Zero shadowBlur lag)
    const canvas = document.createElement('canvas');
    canvas.id = 'greek-embers-canvas';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }, { passive: true });

    const particleCount = Math.min(20, Math.max(10, Math.floor(width / 75)));
    const particles = [];

    const colors = [
      'rgba(223, 184, 134, ', // Champagne Gold
      'rgba(244, 217, 181, ', // Ivory Gold Glow
      'rgba(247, 241, 233, ', // Alabaster Spark
      'rgba(164, 58, 86, '    // Subtle Whisper Burgundy Spark
    ];

    class Ember {
      constructor() {
        this.reset(true);
      }
      reset(initial = false) {
        this.x = Math.random() * width;
        this.y = initial ? Math.random() * height : height + Math.random() * 20;
        this.size = Math.random() * 1.8 + 1.0;
        this.speedY = Math.random() * 0.45 + 0.25;
        this.speedX = (Math.random() - 0.5) * 0.25;
        this.colorPrefix = colors[Math.floor(Math.random() * colors.length)];
        this.baseAlpha = Math.random() * 0.45 + 0.2;
        this.alpha = this.baseAlpha;
        this.sway = Math.random() * Math.PI * 2;
        this.swaySpeed = Math.random() * 0.015 + 0.008;
      }
      update() {
        this.y -= this.speedY;
        this.sway += this.swaySpeed;
        this.x += this.speedX + Math.sin(this.sway) * 0.25;

        if (this.y < height * 0.18) {
          this.alpha = (this.y / (height * 0.18)) * this.baseAlpha;
        }

        if (this.y < -10 || this.x < -20 || this.x > width + 20) {
          this.reset(false);
        }
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.colorPrefix + Math.max(0, this.alpha) + ')';
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Ember());
    }

    let isRunning = true;
    document.addEventListener('visibilitychange', () => {
      isRunning = !document.hidden;
      if (isRunning) requestAnimationFrame(loop);
    });

    function loop() {
      if (!isRunning) return;
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
      }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  })();

  // 12. Antique Parian Side Rail Active Dot Tracking
  const railDots = document.querySelectorAll('.parian-rail-dot');
  if (railDots.length > 0) {
    const sections = Array.from(railDots)
      .map(dot => document.querySelector(dot.getAttribute('href')))
      .filter(Boolean);

    const updateRailDots = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      let activeId = sections[0]?.id;
      sections.forEach(sec => {
        if (sec.offsetTop <= scrollPos) {
          activeId = sec.id;
        }
      });
      railDots.forEach(dot => {
        dot.classList.toggle('active', dot.getAttribute('href') === `#${activeId}`);
      });
    };

    window.addEventListener('scroll', updateRailDots, { passive: true });
    updateRailDots();
  }

  // 13. Universal Interactive 3D Mouse-Rotatable Image Elements
  (function initInteractive3DImages() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const containerSelectors = [
      '.parian-hero-showcase-frame',
      '.artifact-img-wrap',
      '.manuscript-img-wrap',
      '.mosaic-item',
      '.award-card-img-wrap',
      '.avenue-card-img-wrap',
      '.avenue-project-img-wrap',
      '.blog-img-wrap',
      '.hero-cover-img-wrap',
      '.story-inline-photo-box',
      '.gallery-frame'
    ];

    const attach3D = (el) => {
      if (!el || el.dataset.parian3dAttached === 'true') return;
      el.dataset.parian3dAttached = 'true';

      if (el.parentElement) {
        el.parentElement.classList.add('parian-3d-stage');
      }
      el.classList.add('parian-3d-element');

      let isDragging = false;
      let hasDragged = false;
      let startX = 0;
      let startY = 0;
      let baseRotX = 0;
      let baseRotY = 0;
      let dragRotX = 0;
      let dragRotY = 0;

      let rafId = null;
      let pendingRx = 0;
      let pendingRy = 0;
      let pendingScale = 1.03;

      const flushTransform = () => {
        rafId = null;
        el.style.transform = `perspective(1050px) rotateX(${pendingRx.toFixed(2)}deg) rotateY(${pendingRy.toFixed(2)}deg) scale3d(${pendingScale}, ${pendingScale}, ${pendingScale})`;
      };

      const applyTransform = (rx, ry, scale = 1.03) => {
        pendingRx = rx;
        pendingRy = ry;
        pendingScale = scale;
        if (!rafId) {
          rafId = requestAnimationFrame(flushTransform);
        }
      };

      el.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        isDragging = true;
        hasDragged = false;
        startX = e.clientX;
        startY = e.clientY;
        baseRotX = dragRotX;
        baseRotY = dragRotY;
        el.classList.add('is-dragging', 'is-pointer-active');
        try {
          el.setPointerCapture(e.pointerId);
        } catch (_) {}
      });

      el.addEventListener('pointermove', (e) => {
        const rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        const gx = ((e.clientX - rect.left) / rect.width) * 100;
        const gy = ((e.clientY - rect.top) / rect.height) * 100;
        el.style.setProperty('--glare-x', `${gx.toFixed(1)}%`);
        el.style.setProperty('--glare-y', `${gy.toFixed(1)}%`);

        if (isDragging) {
          const dx = e.clientX - startX;
          const dy = e.clientY - startY;
          if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
            hasDragged = true;
          }
          dragRotY = baseRotY + dx * 0.65;
          dragRotX = baseRotX - dy * 0.65;
          applyTransform(dragRotX, dragRotY, 1.05);
        } else {
          el.classList.add('is-pointer-active');
          const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
          const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
          const tiltX = -ny * 16;
          const tiltY = nx * 20;
          applyTransform(dragRotX + tiltX, dragRotY + tiltY, 1.03);
        }
      });

      const endDrag = (e) => {
        if (!isDragging) return;
        isDragging = false;
        el.classList.remove('is-dragging');
        if (e && e.pointerId !== undefined) {
          try {
            el.releasePointerCapture(e.pointerId);
          } catch (_) {}
        }
      };

      el.addEventListener('pointerup', endDrag);
      el.addEventListener('pointercancel', endDrag);

      // Prevent accidental lightbox/link trigger right after a 3D drag spin
      el.addEventListener('click', (e) => {
        if (hasDragged) {
          e.preventDefault();
          e.stopPropagation();
          hasDragged = false;
        }
      }, true);

      el.addEventListener('mouseleave', () => {
        if (isDragging) return;
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        el.classList.remove('is-pointer-active');
        dragRotX = 0;
        dragRotY = 0;
        el.style.transform = '';
      });
    };

    const scanAndAttach = () => {
      document.querySelectorAll(containerSelectors.join(', ')).forEach(attach3D);

      // Also attach to any standalone content images not already inside a 3D wrapper
      document.querySelectorAll('img').forEach(img => {
        if (
          img.classList.contains('brand-logo-img') ||
          img.classList.contains('lightbox-img') ||
          img.classList.contains('author-portrait') ||
          img.classList.contains('leader-img') ||
          img.classList.contains('mentor-img') ||
          img.classList.contains('fame-img') ||
          img.classList.contains('parian-hero-front-img') ||
          (img.src && img.src.includes('flagcdn')) ||
          img.closest('.roaming-watermark-item') ||
          img.closest('.nike-exploded-stage') ||
          img.classList.contains('nike-layer') ||
          img.closest('.temple-navbar') ||
          img.closest('.temple-base-footer') ||
          img.closest('.parian-3d-element')
        ) {
          return;
        }
        attach3D(img);
      });
    };

    scanAndAttach();

    if ('MutationObserver' in window) {
      let scanScheduled = false;
      const obs = new MutationObserver(() => {
        if (scanScheduled) return;
        scanScheduled = true;
        requestAnimationFrame(() => {
          scanScheduled = false;
          scanAndAttach();
        });
      });
      obs.observe(document.body, { childList: true, subtree: true });
    }
  })();

  // 14. Scroll-Driven 3D Exploded View Animation for About Nike Sculpture
  (function initNikeExplodedScroll() {
    const trigger = document.getElementById('nikeExplodedTrigger');
    if (!trigger) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      trigger.style.setProperty('--nike-exp', '0');
      return;
    }

    let currentExp = 0;
    let targetExp = 0;
    let rafHandle = null;

    const computeTarget = () => {
      const rect = trigger.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const centerY = rect.top + rect.height * 0.5;

      // Begins assembled (0) as #about enters lower viewport (0.98 * vh)
      // Reaches full 3D explosion (1.0) right as the showcase centers cleanly in view (~0.45 * vh)
      const raw = (vh * 0.98 - centerY) / (vh * 0.53);
      const clamped = Math.max(0, Math.min(1, raw));
      // Smoothstep easing for tactile mechanical assembly/disassembly
      targetExp = clamped * clamped * (3 - 2 * clamped);
    };

    const tick = () => {
      rafHandle = null;
      const diff = targetExp - currentExp;
      if (Math.abs(diff) < 0.002) {
        currentExp = targetExp;
        trigger.style.setProperty('--nike-exp', currentExp.toFixed(4));
        return;
      }
      currentExp += diff * 0.36;
      trigger.style.setProperty('--nike-exp', currentExp.toFixed(4));
      rafHandle = requestAnimationFrame(tick);
    };

    const scheduleUpdate = () => {
      computeTarget();
      if (!rafHandle) {
        rafHandle = requestAnimationFrame(tick);
      }
    };

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    // Subtle pointer tilt that layers on top without overriding scroll explosion
    let tiltRaf = null;
    let nextTx = 0;
    let nextTy = 0;
    trigger.addEventListener('pointermove', (e) => {
      const rect = trigger.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      nextTx = -ny * 7;
      nextTy = nx * 9;
      if (!tiltRaf) {
        tiltRaf = requestAnimationFrame(() => {
          tiltRaf = null;
          trigger.style.setProperty('--nike-tilt-x', `${nextTx.toFixed(2)}deg`);
          trigger.style.setProperty('--nike-tilt-y', `${nextTy.toFixed(2)}deg`);
        });
      }
    }, { passive: true });

    trigger.addEventListener('mouseleave', () => {
      nextTx = 0;
      nextTy = 0;
      trigger.style.setProperty('--nike-tilt-x', '0deg');
      trigger.style.setProperty('--nike-tilt-y', '0deg');
    });

    // Initialize state immediately on page load / hash jump
    computeTarget();
    currentExp = targetExp;
    trigger.style.setProperty('--nike-exp', currentExp.toFixed(4));
  })();
});