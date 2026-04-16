lucide && lucide.createIcons && lucide.createIcons();

const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
let menuOpen = false;
if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', () => {
    menuOpen = !menuOpen;
    mobileMenu && mobileMenu.classList.toggle('hidden');
    mobileMenuBtn.innerHTML = menuOpen
      ? '<i data-lucide="x" class="w-6 h-6"></i>'
      : '<i data-lucide="menu" class="w-6 h-6"></i>';
    lucide.createIcons();
  });
}

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu && mobileMenu.classList.add('hidden');
    menuOpen = false;
    if (mobileMenuBtn) {
      mobileMenuBtn.innerHTML = '<i data-lucide="menu" class="w-6 h-6"></i>';
      lucide.createIcons();
    }
  });
});

function init3D(sceneId, elementId) {
  const scene = document.getElementById(sceneId);
  const el = document.getElementById(elementId);
  if (!scene || !el) return;
  scene.addEventListener('mousemove', (e) => {
    const rect = scene.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `rotateY(${x * 20}deg) rotateX(${-y * 15}deg) translateZ(20px)`;
  });
  scene.addEventListener('mouseleave', () => {
    el.style.transform = 'rotateY(0deg) rotateX(0deg) translateZ(0px)';
  });
}
init3D('heroScene', 'heroShoe');
init3D('craftImage', 'craftImage');
init3D('bookImage', 'bookImage');

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

document.querySelectorAll('.add-to-cart').forEach(btn => {
  btn.addEventListener('click', () => {
    const name = btn.closest('.card-dark')?.querySelector('h3')?.textContent || 'Item';
    showToast(`${name} added to cart!`);
    const originalText = btn.textContent;
    btn.textContent = 'Added ✓';
    btn.style.background = '#22c55e';
    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = '';
    }, 1500);
  });
});

const orderForm = document.getElementById('orderForm');
if (orderForm) {
  orderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    if (!btn) return;
    const originalHTML = btn.innerHTML;
    btn.innerHTML = '<i data-lucide="loader-2" class="w-5 h-5 animate-spin"></i> Processing...';
    btn.disabled = true;
    btn.style.animation = 'none';
    lucide.createIcons();
    setTimeout(() => {
      btn.innerHTML = '<i data-lucide="check" class="w-5 h-5"></i> Order Placed!';
      btn.style.background = '#22c55e';
      lucide.createIcons();
      showToast('Order confirmed! Check your email for details.');
      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.disabled = false;
        btn.style.background = '';
        btn.style.animation = '';
        e.target.reset();
        lucide.createIcons();
      }, 3000);
    }, 2000);
  });
}

const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Welcome to the Haifar family! Check your inbox.');
    e.target.reset();
  });
}

document.querySelectorAll('.collection-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.collection-tab').forEach(t => {
      t.classList.remove('tab-active');
      t.classList.add('tab-inactive');
    });
    tab.classList.remove('tab-inactive');
    tab.classList.add('tab-active');
    document.querySelectorAll('.tab-content').forEach(c => c.classList.add('hidden'));
    const target = document.getElementById('tab-' + tab.dataset.tab);
    target && target.classList.remove('hidden');
  });
});

const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  const currentScroll = window.scrollY;
  if (navbar) {
    navbar.style.borderBottom = currentScroll > 100 ? '1px solid rgba(255,255,255,0.05)' : 'none';
  }
  const heroImg = document.querySelector('.min-h-screen img');
  if (heroImg && currentScroll < window.innerHeight) {
    heroImg.style.transform = `scale(1.1) translateY(${currentScroll * 0.15}px)`;
  }
});

document.documentElement.classList.add('loading');

const loader = document.getElementById('pageLoader');
const progressBar = loader ? loader.querySelector('.page-loader-progress') : null;
let progressValue = 0;
let progressInterval = null;

if (progressBar) {
  progressInterval = window.setInterval(() => {
    progressValue = Math.min(92, progressValue + Math.random() * 8 + 2);
    progressBar.style.width = `${progressValue}%`;
  }, 200);
}

window.addEventListener('load', () => {
  document.documentElement.classList.remove('loading');
  if (!loader || !progressBar) return;
  if (progressInterval) window.clearInterval(progressInterval);
  progressBar.style.width = '100%';
  window.setTimeout(() => {
    loader.classList.add('hidden');
    window.setTimeout(() => loader.style.display = 'none', 450);
  }, 350);
});

const observerOptions = { threshold: 0.15, rootMargin: '0px 0px -50px 0px' };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('section-visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);
document.querySelectorAll('section').forEach(section => observer.observe(section));
