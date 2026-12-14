/* Platform slide wire overlay, ported from TylerJewell/presentations/akka-overview.
   Draws the four labelled arrows between the external chips and the platform. Idempotent and
   scope-safe: only runs if the scene exists on the page. */
(function () {
  var SCALE = 0.68; // keep in sync with .rsc-slide .rsc-diagram .scene transform:scale()
  var ACCENT = '#E6C575'; // Saqu gold
  var DEFS =
    '<defs><marker id="rsc-ah" markerWidth="9" markerHeight="9" refX="7.5" refY="3.4" orient="auto">' +
    '<path d="M0,0 L8,3.4 L0,6.8 Z" fill="' + ACCENT + '"/></marker></defs>';
  var WIRES = [
    { from: '.ext-left',      to: '#rsc-gw',     label: 'model calls' },
    { from: '.ext-left',      to: '#rsc-trace',  label: 'traces' },
    { from: '#rsc-consumers', to: '#rsc-agents', label: 'requests' },
    { from: '.platform',      to: '#rsc-sem',    label: 'integrations' },
  ];

  function draw() {
    var scene = document.querySelector('.rsc-slide .rsc-diagram .scene');
    var svg = document.getElementById('rsc-wires');
    var scaler = document.querySelector('.rsc-slide .rsc-scaler');
    if (!scene || !svg) return;

    function rel(el) {
      var x = 0, y = 0, n = el;
      while (n && n !== scene) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
      return {
        left: x, top: y, right: x + el.offsetWidth, bottom: y + el.offsetHeight,
        width: el.offsetWidth, height: el.offsetHeight,
      };
    }
    function cyOf(sel) { var r = rel(scene.querySelector(sel)); return (r.top + r.bottom) / 2; }
    function centerOn(sel, cy) {
      var b = scene.querySelector(sel); if (!b) return;
      b.style.alignSelf = 'start'; b.style.height = ''; b.style.marginTop = '0px';
      var r = rel(b);
      b.style.marginTop = (cy - r.top - r.height / 2) + 'px';
    }
    function alignChildOn(containerSel, childSel, cy) {
      var c = scene.querySelector(containerSel); if (!c) return;
      c.style.alignSelf = 'start'; c.style.marginTop = '0px';
      var chr = rel(scene.querySelector(childSel));
      c.style.marginTop = (cy - (chr.top + chr.height / 2)) + 'px';
    }

    alignChildOn('.ext-right', '#rsc-consumers', cyOf('#rsc-agents'));
    centerOn('.ext-left', (cyOf('#rsc-gw') + cyOf('#rsc-trace')) / 2 - 12);

    var parts = DEFS;
    WIRES.forEach(function (w) {
      var src = scene.querySelector(w.from), el = scene.querySelector(w.to);
      if (!src || !el) return;
      var s = rel(src), r = rel(el);
      var y = r.top + r.height / 2, startX, endX;
      var pointsRight = s.left < r.left;
      if (pointsRight) { startX = s.right + 2; endX = r.left - 1; }
      else { startX = s.left - 2; endX = r.right + 1; }
      parts +=
        '<line x1="' + startX + '" y1="' + y + '" x2="' + endX + '" y2="' + y +
        '" stroke="' + ACCENT + '" stroke-width="2.1" stroke-dasharray="5 4" marker-end="url(#rsc-ah)" opacity="0.9"/>';
      parts +=
        '<text x="' + startX + '" y="' + (y - 7) + '" text-anchor="' + (pointsRight ? 'start' : 'end') +
        '">' + w.label + '</text>';
    });

    svg.setAttribute('viewBox', '0 0 ' + scene.offsetWidth + ' ' + scene.offsetHeight);
    svg.innerHTML = parts;
    if (scaler) {
      scaler.style.width = (scene.offsetWidth * SCALE) + 'px';
      scaler.style.height = (scene.offsetHeight * SCALE) + 'px';
    }
    scene.style.opacity = '1';
  }

  window.addEventListener('load', draw);
  window.addEventListener('resize', draw);
  setTimeout(draw, 400);
})();
