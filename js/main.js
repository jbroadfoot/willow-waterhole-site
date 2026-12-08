/* Willow Waterhole — shared behavior (build v3.0; click tracking added v6.13) */
document.addEventListener('DOMContentLoaded', function () {
  var btn = document.querySelector('.nav-toggle');
  var ul = document.getElementById('nav-menu');
  if (btn && ul) {
    btn.addEventListener('click', function () {
      var open = ul.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
});

/* v6.13: named GA4 click events (Black Sheep #4, conversions part one).
   One listener for the whole page. Each click on a matching link sends one event,
   checked in this order: register, volunteer, donate, membership, phone, email.
   After deploy, mark the events that matter as key events in GA4
   (Admin > Data display > Events). */
(function () {
  function classify(href) {
    var h = href.toLowerCase();
    if (h.indexOf('eventbrite.com') > -1) return 'register_click';
    if (h.indexOf('#volunteer') > -1 || h.indexOf('subject=volunteer') > -1) return 'volunteer_click';
    if (/(^|\/)donate\.html/.test(h) || h.indexOf('#donate-form') > -1) return 'donate_click';
    if (/(^|\/)membership\.html/.test(h) || h.indexOf('mailto:membership@') === 0) return 'membership_click';
    if (h.indexOf('tel:') === 0) return 'phone_click';
    if (h.indexOf('mailto:') === 0) return 'email_click';
    return null;
  }
  document.addEventListener('click', function (e) {
    if (typeof window.gtag !== 'function') return;
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var name = classify(a.getAttribute('href') || '');
    if (!name) return;
    var text = (a.getAttribute('aria-label') || a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 100);
    window.gtag('event', name, {
      link_url: a.href,
      link_text: text,
      link_location: a.closest('footer') ? 'footer' : (a.closest('nav') ? 'nav' : 'page')
    });
  });
})();
