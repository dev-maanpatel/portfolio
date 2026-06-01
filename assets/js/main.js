(function () {
  "use strict";

  // Highlight current page in header and mobile menu
  var currentPage = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
  var blogPages = ['performance.html', 'perfomace.html', 'firstportfolio.html', 'version.html', 'clintblog.html', 'clientblog.html'];
  if (blogPages.indexOf(currentPage) !== -1) currentPage = 'blog.html';
  document.querySelectorAll('.navmenu a, .offcanvas-body a').forEach(function (link) {
    var href = (link.getAttribute('href') || '').replace('./', '').toLowerCase();
    link.classList.toggle('active', href === currentPage);
  });


  // Close mobile menu after clicking any link
  document.querySelectorAll('.offcanvas a').forEach(function (link) {
    link.addEventListener('click', function () {
      var canvas = document.querySelector('.offcanvas.show');
      if (canvas && window.bootstrap) {
        window.bootstrap.Offcanvas.getOrCreateInstance(canvas).hide();
      }
    });
  });

  // Contact form: prevent blank page reload and save messages locally
  var form = document.querySelector('.form-section');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var fields = Array.from(form.querySelectorAll('input, textarea, select'));
      var data = {};
      fields.forEach(function (field, index) {
        var key = field.name || field.placeholder || ('field_' + index);
        data[key] = field.value.trim ? field.value.trim() : field.value;
      });
      var saved = JSON.parse(localStorage.getItem('portfolioMessages') || '[]');
      saved.push(Object.assign({ createdAt: new Date().toISOString() }, data));
      localStorage.setItem('portfolioMessages', JSON.stringify(saved));
      form.reset();
      var oldMsg = document.querySelector('.form-success-message');
      if (oldMsg) oldMsg.remove();
      var msg = document.createElement('p');
      msg.className = 'form-success-message';
      msg.textContent = 'Thank you! Your message is saved successfully.';
      form.appendChild(msg);
    });
  }

  // Add scrolled class for better header contrast
  var header = document.querySelector('.portfolio-header');
  function updateHeader() {
    if (!header) return;
    header.classList.toggle('header-scrolled', window.scrollY > 20);
  }
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
})();
