const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = document.querySelectorAll(".site-nav a");
const revealItems = document.querySelectorAll(".reveal");
const yearTarget = document.getElementById("year");
const contactForm = document.querySelector(".contact-form");
const backToTopLink = document.querySelector('.site-footer a[href="#top"]');

if (yearTarget) {
  yearTarget.textContent = new Date().getFullYear();
}

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const submitButton = contactForm.querySelector(".submit-button");
    const note = contactForm.querySelector(".form-note");

    if (submitButton) {
      submitButton.textContent = "Message Sent";
      submitButton.disabled = true;
    }

    if (note) {
      note.textContent = "Thanks. This demo form is styled for your portfolio layout and can be connected to a real backend later.";
    }
  });
}

if (backToTopLink) {
  backToTopLink.addEventListener("click", (event) => {
    event.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.16
  }
);

revealItems.forEach((item) => revealObserver.observe(item));

const previewTriggers = document.querySelectorAll('.preview-trigger');
const projectModal = document.getElementById('projectModal');
const projectModalTitle = document.getElementById('projectModalTitle');
const projectModalBody = document.getElementById('projectModalBody');
const modalCloseTargets = document.querySelectorAll('[data-close-modal]');

const closeProjectModal = () => {
  if (!projectModal || !projectModalBody) return;
  projectModal.classList.remove('is-open');
  projectModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  projectModalBody.innerHTML = '';
};

if (previewTriggers.length && projectModal && projectModalTitle && projectModalBody) {
  previewTriggers.forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      const title = trigger.dataset.previewTitle || 'Project';
      const url = trigger.dataset.previewUrl || '';
      const size = trigger.dataset.previewSize || '';

      projectModalTitle.textContent = title;
      projectModalBody.innerHTML = `
        <iframe class="preview-frame ${size}" src="${url}" title="${title}" loading="lazy"></iframe>
      `;

      projectModal.classList.add('is-open');
      projectModal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
    });
  });

  modalCloseTargets.forEach((item) => {
    item.addEventListener('click', closeProjectModal);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && projectModal.classList.contains('is-open')) {
      closeProjectModal();
    }
  });
}
