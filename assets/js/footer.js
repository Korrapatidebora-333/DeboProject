/* Shared footer — injected synchronously into [data-footer] so every
   page stays consistent without duplicating markup. Runs before main.js
   so the subscribe form and scroll-to-top links get wired up. */
(function () {
  var mount = document.querySelector('[data-footer]');
  if (!mount) return;
  var noMargin = mount.hasAttribute('data-footer-flush') ? ' no-margin-footer' : '';
  mount.outerHTML = [
    '<footer class="' + noMargin.trim() + '">',
    '  <div class="container"><div class="row">',
    '    <div class="col-4"><div class="about-widget">',
    '      <a class="brand" href="index.html">Deb<span>o</span></a>',
    '      <p>Debora is a creative interior design studio turning ordinary spaces into extraordinary experiences with thoughtful, timeless design.</p>',
    '    </div></div>',
    '    <div class="col-2 offset-2"><div class="location-widget"><h4>Our Location</h4>',
    '      <p>Sunny Isles Beach,<br><br>Florida 33160,<br>United States</p></div></div>',
    '    <div class="col-2"><div class="customer-care"><h4>Customer Care</h4>',
    '      <ul class="info">',
    '        <li><a href="tel:0100200340">010-020-0340</a></li>',
    '        <li><a href="tel:0900800760">090-080-0760</a></li>',
    '        <li><a href="mailto:hello@Debo.com">hello@Debo.com</a></li>',
    '      </ul></div></div>',
    '    <div class="col-2"><div class="follow-us"><h4>Follow Us</h4>',
    '      <ul class="social-links">',
    '        <li><a href="#" aria-label="Facebook">Facebook</a></li>',
    '        <li><a href="#" aria-label="Twitter">Twitter</a></li>',
    '        <li><a href="#" aria-label="Linkedin">Linkedin</a></li>',
    '      </ul></div></div>',
    '    <div class="col-6 offset-6"><h4>Subscribe To Our Newsletter</h4>',
    '      <form id="subscribe" action="" method="get" novalidate>',
    '        <input name="email" type="text" placeholder="Type your email..." required>',
    '        <button type="submit" class="text-button">Submit →</button>',
    '      </form></div>',
    '    <div class="col-12"><div class="sub-footer">',
    '      <p>Copyright © 2026 Debo Co., Ltd. All Rights Reserved.<br>Design: <a href="index.html">Debo</a></p>',
    '      <a href="#top" class="scroll-to-top">Go to Top ↑</a>',
    '    </div></div>',
    '  </div></div>',
    '</footer>'
  ].join('\n');
})();
