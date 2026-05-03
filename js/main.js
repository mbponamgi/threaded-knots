  // Fill dots grid
  const grid = document.getElementById('dots-grid');
  for (let i = 0; i < 20; i++) {
    const d = document.createElement('div');
    d.className = 'yarn-dot';
    d.style.animationDelay = (Math.random() * 3) + 's';
    grid.appendChild(d);
  }

  // Order modal
  const PHONE = '919885007354'; // ← Replace with Sailaja's WhatsApp number (91 + 10 digits)

  function openOrder(product) {
    document.getElementById('modal-product').textContent = product;
    const msg = encodeURIComponent(`Hi Sailaja! I saw your Threaded Knots store and I'd love to order: ${product}. Could you share details and availability? 🧶`);
    document.getElementById('modal-wa-link').href = `https://wa.me/${PHONE}?text=${msg}`;
    document.getElementById('modal').classList.add('open');
    return false;
  }

  function closeModal() {
    document.getElementById('modal').classList.remove('open');
  }

  document.getElementById('modal').addEventListener('click', function(e) {
    if (e.target === this) closeModal();
  });

  // Intersection observer for fade-in on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.animation = 'fadeUp 0.6s ease both';
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.category-card, .product-card, .testimonial-card, .process-step').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
  });
