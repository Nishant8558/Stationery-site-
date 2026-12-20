(function () {
  'use strict';
  var WA_BASE = 'https://wa.me/919021025780?text=';

  // Shop time is India time, whatever the visitor's own time zone.
  function indiaNow() {
    var now = new Date();
    return new Date(now.getTime() + (now.getTimezoneOffset() + 330) * 60000);
  }

  function updateOpenStatus() {
    var text = document.getElementById('open-text');
    var dot = document.getElementById('open-dot');
    if (!text || !dot) return;
    var h = indiaNow().getHours();
    var open = h >= 8 && h < 22;
    text.textContent = open ? 'Open now · Nashik Road · closes 10 PM' : 'Closed now · Nashik Road · opens 8 AM';
    dot.style.background = open ? '#16A34A' : '#C2410C';
  }

  function markToday() {
    var today = (indiaNow().getDay() + 6) % 7; // Monday = 0
    document.querySelectorAll('.day').forEach(function (row) {
      var isToday = Number(row.getAttribute('data-day')) === today;
      row.classList.toggle('today', isToday);
      var tag = row.querySelector('.today-tag');
      if (tag) tag.textContent = isToday ? ' · Today' : '';
    });
  }

  function setYear() {
    var y = document.getElementById('yr');
    if (y) y.textContent = String(indiaNow().getFullYear());
  }

  function catalogue() {
    var grid = document.getElementById('grid');
    if (!grid) return;
    var cards = Array.prototype.slice.call(grid.querySelectorAll('.card'));
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.side[data-cat]'));
    var q = document.getElementById('q');
    var count = document.getElementById('shown-count');
    var none = document.getElementById('none');
    var bar = document.getElementById('listbar');
    var cat = 'all';
    var selected = [];

    function filter() {
      var term = (q && q.value || '').trim().toLowerCase();
      var shown = 0;
      cards.forEach(function (card) {
        var ok = (cat === 'all' || card.getAttribute('data-cat') === cat) &&
                 (!term || card.getAttribute('data-search').indexOf(term) !== -1);
        card.hidden = !ok;
        if (ok) shown++;
      });
      if (count) count.textContent = String(shown);
      if (none) none.hidden = shown !== 0;
    }

    function renderList() {
      bar.hidden = selected.length === 0;
      document.getElementById('sel-count').textContent = String(selected.length);
      document.getElementById('sel-label').textContent = selected.length === 1 ? 'item' : 'items';
      document.getElementById('sel-names').textContent = selected.join(', ');
      var msg = 'Hi Panchkrushna Stationery, please share price, availability and discount for:\n- ' + selected.join('\n- ');
      document.getElementById('wa-list').href = WA_BASE + encodeURIComponent(msg);
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        cat = tab.getAttribute('data-cat');
        tabs.forEach(function (t) {
          var on = t === tab;
          t.classList.toggle('on', on);
          t.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        filter();
      });
    });
    if (q) q.addEventListener('input', filter);

    grid.addEventListener('click', function (e) {
      var btn = e.target.closest('.add');
      if (!btn) return;
      var name = btn.getAttribute('data-name');
      var i = selected.indexOf(name);
      if (i === -1) selected.push(name); else selected.splice(i, 1);
      var on = i === -1;
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.textContent = on ? 'Added to list ✓' : 'Add to list';
      renderList();
    });

    var clear = document.getElementById('clear-list');
    if (clear) clear.addEventListener('click', function () {
      selected = [];
      grid.querySelectorAll('.add.on').forEach(function (b) {
        b.classList.remove('on');
        b.setAttribute('aria-pressed', 'false');
        b.textContent = 'Add to list';
      });
      renderList();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    updateOpenStatus();
    markToday();
    setYear();
    catalogue();
    setInterval(updateOpenStatus, 60000);
  });
})();
