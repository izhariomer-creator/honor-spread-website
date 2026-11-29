// Trade lane tabs (accessible: click + arrow keys)
(function () {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  if (!tabs.length) return;
  function select(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) panel.hidden = !on;
    });
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { select(tab); });
    tab.addEventListener('keydown', function (e) {
      var n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!n) return;
      e.preventDefault();
      var next = tabs[(i + n + tabs.length) % tabs.length];
      select(next); next.focus();
    });
  });
})();

// Rate / nomination form.
// Set data-endpoint on the form to post to a form service (pick one that works in China).
// Without it, the form opens a pre-filled email to the Shenzhen desk.
(function () {
  var form = document.getElementById('quote');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = new FormData(form);
    var endpoint = form.getAttribute('data-endpoint');
    if (endpoint) {
      fetch(endpoint, { method: 'POST', body: d, headers: { Accept: 'application/json' } })
        .then(function () { form.innerHTML = '<p class="rate-head"><b>Thank you. We will reply shortly.</b></p>'; });
      return;
    }
    var to = form.getAttribute('data-mailto');
    var body = 'POL: ' + d.get('pol') + '\nPOD: ' + d.get('pod') + '\nEquipment: ' + d.get('equip') + '\nFrom: ' + d.get('email');
    window.location.href = 'mailto:' + to + '?subject=' + encodeURIComponent('Rate / nomination: ' + d.get('pol') + ' to ' + d.get('pod')) + '&body=' + encodeURIComponent(body);
  });
})();
