// Honor Spread tools: CBM calculator, transit times, FOB checklist
(function () {
  function $(id) { return document.getElementById(id); }
  function fmt(n, d) { return n.toLocaleString('en-GB', { minimumFractionDigits: d, maximumFractionDigits: d }); }

  // CBM calculator
  var lines = $('cbm-lines');
  if (lines) {
    var BOX = [
      { name: '20GP', cbm: 28, kg: 25000 },
      { name: '40GP', cbm: 58, kg: 26000 },
      { name: '40HQ', cbm: 68, kg: 26000 }
    ];
    function row(v) {
      v = v || ['', '', '', '', ''];
      var d = document.createElement('div');
      d.className = 'tool-row'; d.setAttribute('role', 'row');
      var labels = ['Length cm', 'Width cm', 'Height cm', 'Kg per carton', 'Cartons'];
      d.innerHTML = labels.map(function (l, i) {
        return '<label role="cell"><span class="sr">' + l + '</span><input type="number" min="0" step="any" inputmode="decimal" value="' + v[i] + '" placeholder="' + l.split(' ')[0] + '"></label>';
      }).join('') + '<span role="cell"><button type="button" class="x" aria-label="Remove line">×</button></span>';
      d.querySelector('.x').onclick = function () { d.remove(); calc(); };
      d.addEventListener('input', calc);
      lines.appendChild(d);
    }
    function calc() {
      var cbm = 0, kg = 0, vol = 0;
      lines.querySelectorAll('.tool-row').forEach(function (r) {
        var x = Array.prototype.map.call(r.querySelectorAll('input'), function (i) { return parseFloat(i.value) || 0; });
        cbm += x[0] * x[1] * x[2] / 1e6 * x[4];
        kg += x[3] * x[4];
        vol += x[0] * x[1] * x[2] / 6000 * x[4];
      });
      $('r-cbm').textContent = fmt(cbm, 3) + ' cbm';
      $('r-kg').textContent = fmt(kg, 0) + ' kg';
      $('r-wm').textContent = fmt(Math.max(cbm, kg / 1000), 2);
      $('r-air').textContent = fmt(Math.ceil(Math.max(kg, vol)), 0) + ' kg';
      $('fit').innerHTML = BOX.map(function (b) {
        var p = Math.max(cbm / b.cbm, kg / b.kg) * 100;
        var n = Math.max(1, Math.ceil(p / 100));
        var label = p === 0 ? 'Add cartons' : p <= 100 ? fmt(p, 0) + '% full' : n + ' containers needed';
        return '<div class="fit-card' + (p > 0 && p <= 100 ? ' ok' : '') + '"><b>' + b.name + '</b><span>~' + b.cbm + ' cbm · ' + fmt(b.kg, 0) + ' kg usable</span><div class="bar"><i style="width:' + Math.min(p, 100) + '%"></i></div><em>' + label + '</em></div>';
      }).join('');
    }
    $('cbm-add').onclick = function () { row(); };
    $('cbm-reset').onclick = function () { lines.innerHTML = ''; row(['60', '40', '50', '18', '100']); calc(); };
    row(['60', '40', '50', '18', '100']); calc();
  }

  // Transit times
  var tb = $('tt-body');
  if (tb) {
    fetch('../../assets/data/transit-times.json').then(function (r) { return r.json(); }).then(function (data) {
      $('tt-updated').textContent = data.updated;
      function draw() {
        var pol = $('tt-pol').value, lane = $('tt-lane').value;
        var rows = data.routes.filter(function (r) { return (pol === 'all' || r.from === pol) && (lane === 'all' || r.lane === lane); });
        tb.innerHTML = rows.map(function (r) { return '<tr><td>' + r.from + '</td><td>' + r.to + '</td><td>' + r.lane + '</td><td><b>' + r.days + '</b></td></tr>'; }).join('') || '<tr><td colspan="4">No routes for this choice yet. Ask us.</td></tr>';
      }
      $('tt-pol').onchange = draw; $('tt-lane').onchange = draw; draw();
    });
  }

  // FOB checklist
  var ck = $('checklist');
  if (ck) {
    var boxes = ck.querySelectorAll('input[type=checkbox]');
    var KEY = 'hs-fob-checklist';
    var saved = {};
    try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) {}
    function update() {
      var done = 0, state = {};
      boxes.forEach(function (b) { if (b.checked) { done++; state[b.dataset.item] = 1; } });
      $('ck-count').textContent = done + ' of ' + boxes.length;
      $('ck-bar').style.width = (done / boxes.length * 100) + '%';
      try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
    }
    boxes.forEach(function (b) { b.checked = !!saved[b.dataset.item]; b.addEventListener('change', update); });
    $('ck-reset').onclick = function () { boxes.forEach(function (b) { b.checked = false; }); update(); };
    $('ck-email').onclick = function () {
      var body = Array.prototype.map.call(boxes, function (b) { return (b.checked ? '[x] ' : '[ ] ') + b.dataset.item; }).join('\n');
      location.href = 'mailto:shenzhen@honors-logistics.com?subject=' + encodeURIComponent('FOB nomination checklist') + '&body=' + encodeURIComponent(body);
    };
    update();
  }
})();
