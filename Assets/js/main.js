/* ===== SERVE TAG MODALS ===== */
const serveData = {
  postsurgery: {
    icon: 'fa-bed-pulse',
    title: 'Post-Surgery Patients',
    desc: 'We provide professional in-home nursing support immediately following surgery, helping you recover safely and comfortably without repeated clinic visits.',
    list: ['Wound monitoring and dressing changes', 'Post-op medication reminders', 'Vital sign monitoring', 'Recovery progress assessment', 'Coordination with your surgical team']
  },
  cosmetic: {
    icon: 'fa-star',
    title: 'Cosmetic Surgery Recovery',
    desc: 'Discreet, professional post-cosmetic surgery care delivered privately at your home or hotel — ideal for clients who value confidentiality during recovery.',
    list: ['Swelling and bruising assessment', 'Compression garment assistance', 'Wound site observation', 'Drain management support', 'Private, judgment-free care']
  },
  orthopedic: {
    icon: 'fa-bone',
    title: 'Orthopedic Recovery',
    desc: 'Skilled nursing support following joint replacement, spinal surgery, or other orthopedic procedures — focused on safe recovery and mobility.',
    list: ['Post-surgical wound care', 'Mobility and safety assessment', 'Medication support', 'Discharge instruction follow-through', 'Communication with orthopedic team']
  },
  bariatric: {
    icon: 'fa-weight-scale',
    title: 'Bariatric Surgery Recovery',
    desc: 'Specialized post-bariatric care that supports your recovery journey with clinical expertise and compassionate, non-judgmental nursing support.',
    list: ['Incision site monitoring', 'Nutritional guidance reinforcement', 'Hydration support', 'Complication awareness education', 'Ongoing recovery check-ins']
  },
  professionals: {
    icon: 'fa-briefcase',
    title: 'Busy Professionals',
    desc: 'For clients whose schedules demand flexibility — we work around your calendar to deliver care when and where it suits you best.',
    list: ['Early morning and evening availability', 'Hotel and office-adjacent visits', 'Efficient, time-respecting appointments', 'Discreet and professional service', 'Minimal disruption to your routine']
  },
  seniors: {
    icon: 'fa-person-cane',
    title: 'Aging Parents & Seniors',
    desc: 'Compassionate, patient-centered nursing care for elderly clients and their families — supporting independence, dignity, and quality of life at home.',
    list: ['Routine health monitoring', 'Foot and nail care', 'Chronic condition management', 'Medication oversight', 'Family communication and updates']
  },
  assisted: {
    icon: 'fa-house-medical',
    title: 'Assisted Living Residents',
    desc: 'We complement existing facility care by providing specialized nursing services directly within assisted living or memory care environments.',
    list: ['Specialized foot and nail care', 'Supplemental health assessments', 'IV therapy and hydration', 'Private duty nursing support', 'Coordination with facility staff']
  },
  referrals: {
    icon: 'fa-user-doctor',
    title: 'Provider Referrals',
    desc: 'We work closely with physicians, surgeons, and clinics who refer patients needing high-quality in-home nursing follow-up care.',
    list: ['Seamless discharge-to-home transitions', 'Clinical documentation available', 'HIPAA-compliant communication', 'Reliable follow-up reporting', 'Trusted partner for your patients']
  },
  diabetic: {
    icon: 'fa-syringe',
    title: 'Diabetic Clients',
    desc: 'Specialized care for clients managing diabetes — with a focus on foot health, skin integrity, and preventative nursing education.',
    list: ['Diabetic-safe foot and nail care', 'Foot and skin assessments', 'Circulation and sensation checks', 'Wound risk education', 'Stable diabetic care protocols']
  },
  wellness: {
    icon: 'fa-spa',
    title: 'Wellness Clinic Referrals',
    desc: 'We partner with wellness clinics and integrative health providers to extend IV therapy, hydration, and nursing support into the home setting.',
    list: ['IV hydration and wellness infusions', 'Physician-directed protocols', 'Pre/post-treatment nursing support', 'Discreet in-home administration', 'Consistent clinical standards']
  }
};

const modal = document.getElementById('serve-modal');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalList = document.getElementById('modal-list');
const modalIcon = document.getElementById('modal-icon');
const modalClose = document.querySelector('.serve-modal-close');

document.querySelectorAll('.serve-tag').forEach(tag => {
  tag.addEventListener('click', () => {
    const key = tag.dataset.key;
    const data = serveData[key];
    if (!data) return;
    modalIcon.className = `fa ${data.icon}`;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
    modalList.innerHTML = data.list.map(i => `<li>${i}</li>`).join('');
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  });
});

if (modalClose) {
  modalClose.addEventListener('click', closeModal);
}

if (modal) {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

function closeModal() {
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

/* ===== NAVBAR SCROLL ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

/* ===== ACTIVE NAV LINK ON SCROLL ===== */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const observerOptions = { root: null, rootMargin: '-40% 0px -55% 0px', threshold: 0 };

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${entry.target.id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}, observerOptions);

sections.forEach(section => sectionObserver.observe(section));

/* ===== HAMBURGER MENU ===== */
const hamburger = document.getElementById('hamburger');
const navLinksList = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinksList.classList.toggle('open');
});

// Close menu on nav link click
navLinksList.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinksList.classList.remove('open');
  });
});

/* ===== FAQ ACCORDION ===== */
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const answer = btn.nextElementSibling;
    const isOpen = btn.classList.contains('open');

    // Close all
    document.querySelectorAll('.faq-question').forEach(q => {
      q.classList.remove('open');
      q.nextElementSibling.classList.remove('open');
    });

    // Open clicked if it was closed
    if (!isOpen) {
      btn.classList.add('open');
      answer.classList.add('open');
    }
  });
});

/* ===== CHATBOT ===== */
const chatToggle = document.getElementById('chatbot-toggle');
const chatWindow = document.getElementById('chatbot-window');
const chatClose = document.getElementById('chatbot-close');
const chatInput = document.getElementById('chatbot-input');
const chatSend = document.getElementById('chatbot-send');
const chatBody = document.getElementById('chatbot-body');

chatToggle.addEventListener('click', () => chatWindow.classList.toggle('hidden'));
chatClose.addEventListener('click', () => chatWindow.classList.add('hidden'));

function appendMessage(text, type) {
  const msg = document.createElement('div');
  msg.classList.add('chat-msg', type);
  msg.textContent = text;
  chatBody.appendChild(msg);
  chatBody.scrollTop = chatBody.scrollHeight;
}

const botReplies = {
  default: "Thank you for reaching out! For immediate assistance, please call us at (425) 309-6296 or email info@onyxhealth.com.",
  book: "To book a visit, you can call (425) 309-6296, email info@onyxhealth.com, or fill out the contact form on this page.",
  hours: "We are open Monday–Friday: 7:00 AM – 5:00 PM and Saturday: 10:00 AM – 4:00 PM.",
  services: "We offer Podiatry & Foot Care, Post-Operative Care, IV Therapy & Wellness, In-Home Nursing Care, and Private Duty Nursing.",
  insurance: "We are a private-pay service only. We do not bill insurance directly, but we can provide documentation for potential reimbursement.",
  location: "We serve Fife, Tacoma, and surrounding areas in Washington State. We come to your home, hotel, or residence.",
  cost: "Pricing varies by service. Please contact us at (425) 309-6296 for a personalized quote.",
};

function getBotReply(input) {
  const msg = input.toLowerCase();
  if (msg.includes('book') || msg.includes('appointment') || msg.includes('schedule')) return botReplies.book;
  if (msg.includes('hour') || msg.includes('open') || msg.includes('time')) return botReplies.hours;
  if (msg.includes('service') || msg.includes('offer') || msg.includes('provide')) return botReplies.services;
  if (msg.includes('insurance') || msg.includes('billing') || msg.includes('pay')) return botReplies.insurance;
  if (msg.includes('location') || msg.includes('where') || msg.includes('area') || msg.includes('address')) return botReplies.location;
  if (msg.includes('cost') || msg.includes('price') || msg.includes('rate') || msg.includes('fee')) return botReplies.cost;
  return botReplies.default;
}

function sendMessage() {
  const text = chatInput.value.trim();
  if (!text) return;
  appendMessage(text, 'user');
  chatInput.value = '';
  setTimeout(() => appendMessage(getBotReply(text), 'bot'), 600);
}

chatSend.addEventListener('click', sendMessage);
chatInput.addEventListener('keydown', e => { if (e.key === 'Enter') sendMessage(); });

/* ===== CONTACT FORM ===== */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    btn.textContent = 'Message Sent ✓';
    btn.style.background = 'var(--sage)';
    btn.disabled = true;
    setTimeout(() => {
      btn.innerHTML = 'Send Message <i class="fa fa-paper-plane"></i>';
      btn.style.background = '';
      btn.disabled = false;
      contactForm.reset();
    }, 4000);
  });
}

/* ===== VIDEO PLACEHOLDERS ===== */
document.querySelectorAll('.video-thumb').forEach(thumb => {
  thumb.addEventListener('click', () => {
    const placeholder = thumb.closest('.video-placeholder');
    placeholder.innerHTML = `
      <div style="background:var(--onyx);height:200px;display:flex;align-items:center;justify-content:center;border-radius:4px;">
        <p style="color:#888;font-size:0.9rem;text-align:center;padding:1rem;">
          <i class="fa fa-circle-play" style="color:var(--gold);font-size:2rem;display:block;margin-bottom:0.75rem;"></i>
          Video coming soon.<br/>Check back for updates.
        </p>
      </div>`;
  });
});

/* ===== SCROLL REVEAL ===== */
const revealElements = document.querySelectorAll(
  '.service-card, .why-card, .about-card, .faq-item, .video-placeholder'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  revealObserver.observe(el);
});

/* ===== HERO BRAND ANIMATION LOOP ===== */
(function () {
  const pass1 = document.querySelector('.hero-brand-animate .pass-1');
  const pass2 = document.querySelector('.hero-brand-animate .pass-2');
  const pass3L = document.querySelector('.hero-brand-animate .pass-3-left');
  const pass3R = document.querySelector('.hero-brand-animate .pass-3-right');

  if (!pass1) return;

  const PASS_DUR = 10000;   // duration of each slide pass (ms) — match CSS 10s
  const PASS_GAP = 800;    // gap between passes
  const MEET_DUR = 6000;   // duration of meet+meltdown — match CSS 6s
  const CYCLE    = PASS_DUR + PASS_GAP + PASS_DUR + PASS_GAP + MEET_DUR + 1500;

  function resetEl(el) {
    el.style.animation = 'none';
    el.style.opacity   = '0';
    void el.offsetWidth; // reflow
  }

  function runCycle() {
    // Reset all
    [pass1, pass2, pass3L, pass3R].forEach(resetEl);

    // Pass 1
    pass1.style.animation = `slidePass ${PASS_DUR}ms linear forwards`;

    // Pass 2
    setTimeout(() => {
      pass2.style.animation = `slidePass ${PASS_DUR}ms linear forwards`;
    }, PASS_DUR + PASS_GAP);

    // Pass 3 — meet from both sides then meltdown
    setTimeout(() => {
      pass3L.style.animation = `meetFromLeft ${MEET_DUR}ms ease-in-out forwards`;
      pass3R.style.animation = `meetFromRight ${MEET_DUR}ms ease-in-out forwards`;
    }, (PASS_DUR + PASS_GAP) * 2);
  }

  runCycle();
  setInterval(runCycle, CYCLE);
})();
