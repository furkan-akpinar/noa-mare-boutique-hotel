(() => {
  const init = () => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const header = document.querySelector('[data-site-header]');
    const menu = document.querySelector('#site-menu');
    const openMenuButton = document.querySelector('[data-menu-open]');
    const closeMenuButton = document.querySelector('[data-menu-close]');
    let lastFocused = null;

    const updateHeader = () =>
      header?.classList.toggle('is-scrolled', window.scrollY > 80);
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });

    const openMenu = () => {
      if (!menu) return;
      lastFocused = document.activeElement;
      menu.hidden = false;
      menu.classList.add('is-opening');
      document.body.classList.add('menu-open');
      openMenuButton?.setAttribute('aria-expanded', 'true');
      window.setTimeout(() => closeMenuButton?.focus(), 30);
    };

    const closeMenu = () => {
      if (!menu) return;
      menu.hidden = true;
      menu.classList.remove('is-opening');
      document.body.classList.remove('menu-open');
      openMenuButton?.setAttribute('aria-expanded', 'false');
      lastFocused?.focus?.();
    };

    openMenuButton?.addEventListener('click', openMenu);
    closeMenuButton?.addEventListener('click', closeMenu);
    menu
      ?.querySelectorAll('a')
      .forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !menu?.hidden) closeMenu();
      if (event.key !== 'Tab' || menu?.hidden) return;
      const focusable = [...menu.querySelectorAll('a, button')];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      }
      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    const revealItems = document.querySelectorAll('[data-reveal]');
    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-visible'));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.13, rootMargin: '0px 0px -5% 0px' },
      );
      revealItems.forEach((item) => observer.observe(item));
    }

    if (!reducedMotion) {
      const parallaxItems = document.querySelectorAll('[data-parallax]');
      let ticking = false;
      const renderParallax = () => {
        parallaxItems.forEach((item) => {
          const rect = item.parentElement.getBoundingClientRect();
          if (rect.bottom < 0 || rect.top > window.innerHeight) return;
          const amount = item.dataset.parallax === 'hero' ? 0.07 : 0.04;
          item.style.transform = `scale(1.06) translate3d(0, ${window.scrollY * amount}px, 0)`;
        });
        ticking = false;
      };
      window.addEventListener(
        'scroll',
        () => {
          if (!ticking) {
            window.requestAnimationFrame(renderParallax);
            ticking = true;
          }
        },
        { passive: true },
      );
    }

    const experienceTargets = document.querySelectorAll(
      '[data-experience-target]',
    );
    experienceTargets.forEach((target) => {
      const activate = () => {
        const index = target.dataset.experienceTarget;
        experienceTargets.forEach((item) =>
          item.classList.toggle('is-active', item === target),
        );
        document
          .querySelectorAll('[data-experience-image]')
          .forEach((image) =>
            image.classList.toggle(
              'is-active',
              image.dataset.experienceImage === index,
            ),
          );
      };
      target.addEventListener('mouseenter', activate);
      target.addEventListener('focus', activate);
    });

    const galleryButtons = document.querySelectorAll('[data-gallery-filter]');
    galleryButtons.forEach((button) =>
      button.addEventListener('click', () => {
        const category = button.dataset.galleryFilter;
        galleryButtons.forEach((item) =>
          item.classList.toggle('is-active', item === button),
        );
        document
          .querySelectorAll('[data-gallery-item]')
          .forEach((item) =>
            item.classList.toggle(
              'is-hidden',
              category !== 'all' && item.dataset.galleryItem !== category,
            ),
          );
      }),
    );

    const inquiryForm = document.querySelector('[data-inquiry-form]');
    inquiryForm?.addEventListener('submit', (event) => {
      event.preventDefault();
      const status = inquiryForm.querySelector('[data-form-status]');
      if (!inquiryForm.checkValidity()) {
        inquiryForm.reportValidity();
        if (status)
          status.textContent = 'Göndermeden önce gerekli bilgileri doldurun.';
        return;
      }
      if (status)
        status.textContent =
          'Teşekkür ederiz. Talebiniz alındı — bir gün içinde sizinle iletişime geçeceğiz.';
      inquiryForm.reset();
    });

    document.querySelectorAll('[data-newsletter]').forEach((form) =>
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        const input = form.querySelector('input');
        if (!input?.checkValidity()) {
          input?.reportValidity();
          return;
        }
        const previous = input.value;
        input.value = 'TEŞEKKÜR EDERİZ — LİSTEYE EKLENDİNİZ';
        input.setAttribute('disabled', '');
        form.querySelector('button')?.setAttribute('disabled', '');
        form.dataset.subscriber = previous;
      }),
    );

    document.querySelectorAll('a[href^="/"]').forEach((link) =>
      link.addEventListener('click', (event) => {
        if (
          reducedMotion ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          link.target === '_blank'
        )
          return;
        const target = new URL(link.href, window.location.href);
        if (target.pathname === window.location.pathname && target.hash) return;
        event.preventDefault();
        document.documentElement.classList.add('is-leaving');
        window.setTimeout(() => {
          window.location.href = link.href;
        }, 300);
      }),
    );
  };

  if (document.readyState === 'complete') {
    window.requestAnimationFrame(init);
  } else {
    window.addEventListener('load', () => window.requestAnimationFrame(init), {
      once: true,
    });
  }
})();
