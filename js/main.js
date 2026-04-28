// FitFusion main script
document.addEventListener('DOMContentLoaded', () => {
  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => menu.classList.toggle('open'));
  }

  // Mark active nav link
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-menu a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });

  // Contact form -> mailto fallback (works without backend)
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = document.getElementById('contactStatus');
      const data = new FormData(contactForm);
      const name = (data.get('name') || '').toString().trim();
      const email = (data.get('email') || '').toString().trim();
      const phone = (data.get('phone') || '').toString().trim();
      const message = (data.get('message') || '').toString().trim();

      if (!name || !email || !message) {
        status.className = 'form-status error';
        status.textContent = 'Please fill in name, email and message.';
        return;
      }
      const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRx.test(email)) {
        status.className = 'form-status error';
        status.textContent = 'Please enter a valid email address.';
        return;
      }

      const subject = encodeURIComponent(`New enquiry from ${name} - FitFusion`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nMessage:\n${message}`
      );
      window.location.href = `mailto:anisgamer226@gmail.com?subject=${subject}&body=${body}`;
      status.className = 'form-status success';
      status.textContent = 'Opening your email client to send the message to anisgamer226@gmail.com...';
      contactForm.reset();
    });
  }

  // Booking form
  const bookingForm = document.getElementById('bookingForm');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = document.getElementById('bookingStatus');
      const data = new FormData(bookingForm);
      const name = (data.get('name') || '').toString().trim();
      const phone = (data.get('phone') || '').toString().trim();
      const plan = data.get('plan') || '';
      const timing = data.get('timing') || '';
      const email = (data.get('email') || '').toString().trim();

      if (!name || !phone || !plan || !timing) {
        status.className = 'form-status error';
        status.textContent = 'Please fill in all required fields.';
        return;
      }
      const subject = encodeURIComponent(`New gym booking - ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nPlan: ${plan}\nPreferred Timing: ${timing}`
      );
      window.location.href = `mailto:anisgamer226@gmail.com?subject=${subject}&body=${body}`;
      status.className = 'form-status success';
      status.textContent = 'Booking received! Opening email to confirm with our team...';
      bookingForm.reset();
    });
  }

  // Newsletter
  const news = document.getElementById('newsletterForm');
  if (news) {
    news.addEventListener('submit', e => {
      e.preventDefault();
      const input = news.querySelector('input');
      if (input.value.includes('@')) {
        alert('Thanks for subscribing! Check your inbox for a welcome message.');
        news.reset();
      } else {
        alert('Please enter a valid email address.');
      }
    });
  }
});
