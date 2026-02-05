  const menuBtn = document.getElementById('menu-btn');
  const menu = document.getElementById('menu');
  const overlay = document.getElementById('overlay');

  // Toggle menu and overlay
  menuBtn.addEventListener('click', () => {
    menu.classList.toggle('active');
    menuBtn.classList.toggle('open');
    overlay.classList.toggle('active');
  });

  // Close when clicking a link
  document.querySelectorAll('.nav-link a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('active');
      menuBtn.classList.remove('open');
      overlay.classList.remove('active');
    });
  });

  // Close when clicking outside (overlay)
  overlay.addEventListener('click', () => {
    menu.classList.remove('active');
    menuBtn.classList.remove('open');
    overlay.classList.remove('active');
  });
