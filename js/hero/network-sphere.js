/* ==============================================================
   hero/network-sphere.js
   The 3D wireframe sphere behind the photo (Three.js), drawn into <canvas id="net">. Dragging the photo area also rotates it. Skips itself if WebGL is missing.
   MODIFY: number of dots: N below; sphere size: --net in css/06-hero.css.
   ============================================================== */

(function () {
  var cv = $("net");
  if (!window.THREE || !cv) return;
  /* RENDERER: if the browser cannot do WebGL the sphere is simply skipped */
  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
  } catch (e) {
    return;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  var scene = new THREE.Scene(),
    cam = new THREE.PerspectiveCamera(40, 1, 0.1, 50);
  cam.position.z = 9.5;
  /* N = number of dots, Rs = sphere radius */
  var N = 70,
    Rs = 2.55,
    P = [],
    pos = new Float32Array(N * 3);
  /* DOTS: spread evenly over the sphere (golden-angle spiral) */
  for (var i = 0; i < N; i++) {
    var y = 1 - (i / (N - 1)) * 2,
      r = Math.sqrt(1 - y * y),
      th = i * 2.399963;
    P.push(new THREE.Vector3(Math.cos(th) * r * Rs, y * Rs, Math.sin(th) * r * Rs));
    pos[i * 3] = P[i].x;
    pos[i * 3 + 1] = P[i].y;
    pos[i * 3 + 2] = P[i].z;
  }
  /* LINES: join dots that are close together */
  var segs = [],
    lp = [];
  for (var a = 0; a < N; a++)
    for (var b = a + 1; b < N; b++)
      if (P[a].distanceTo(P[b]) < 1.55) {
        segs.push([a, b]);
        lp.push(P[a].x, P[a].y, P[a].z, P[b].x, P[b].y, P[b].z);
      }
  /* Soft round glow texture used for the dots */
  var tex = (function () {
    var c = document.createElement("canvas");
    c.width = c.height = 64;
    var g = c.getContext("2d"),
      gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, "#fff");
    gr.addColorStop(0.5, "#fff");
    gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  })();
  var pg = new THREE.BufferGeometry();
  pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  var pm = new THREE.PointsMaterial({ size: 0.17, map: tex, transparent: true, depthWrite: false });
  var lg = new THREE.BufferGeometry();
  lg.setAttribute("position", new THREE.BufferAttribute(new Float32Array(lp), 3));
  var lm = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.4 });
  /* PULSES: bright dots that travel along random lines (PN = how many) */
  var pulses = [],
    PN = 16,
    pp = new Float32Array(PN * 3);
  for (var q = 0; q < PN; q++)
    pulses.push({
      s: segs[Math.floor(Math.random() * segs.length)],
      t: Math.random(),
      v: 0.004 + Math.random() * 0.006,
    });
  var qg = new THREE.BufferGeometry();
  qg.setAttribute("position", new THREE.BufferAttribute(pp, 3));
  var qm = new THREE.PointsMaterial({ size: 0.3, map: tex, transparent: true, depthWrite: false });
  var g = new THREE.Group();
  g.add(new THREE.Points(pg, pm), new THREE.LineSegments(lg, lm), new THREE.Points(qg, qm));
  scene.add(g);
  var col = new Float32Array(N * 3);
  pg.setAttribute("color", new THREE.BufferAttribute(col, 3));
  pm.vertexColors = true;
  /* COLOURS: dots and lines take the site accent colours (re-run when the theme changes) */
  function colors() {
    var cs = getComputedStyle(root),
      pal = [1, 2, 3, 4].map(function (k) {
        return new THREE.Color(cs.getPropertyValue("--c" + k).trim() || "#9d8cff");
      });
    for (var i = 0; i < N; i++) {
      var c = pal[i % 4];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    pg.attributes.color.needsUpdate = true;
    pm.needsUpdate = true;
    lm.color.copy(pal[0]);
    qm.color.copy(pal[2]);
    lm.opacity = isDark() ? 0.34 : 0.42;
    if (reduce) draw();
  }
  window.__netColors = colors;
  /* Keeps the drawing sharp when the box is resized */
  function size() {
    var w = cv.clientWidth;
    if (!w) return;
    renderer.setSize(w, w, false);
    if (reduce) draw();
  }
  var mx = 0,
    my = 0,
    tx = 0,
    ty = 0,
    tOff = 0;
  addEventListener(
    "pointermove",
    function (e) {
      tx = e.clientX / innerWidth - 0.5;
      ty = e.clientY / innerHeight - 0.5;
    },
    { passive: true },
  );
  function draw() {
    renderer.render(scene, cam);
  }
  var vis = true,
    raf = 0;
  /* ANIMATION FRAME: moves pulses, then turns the sphere (auto-spin + mouse tilt + drag from orbit.js) */
  function frame() {
    raf = 0;
    if (!vis || document.hidden) return;
    for (var q = 0; q < PN; q++) {
      var p = pulses[q];
      p.t += p.v;
      if (p.t > 1) {
        p.t = 0;
        p.s = segs[Math.floor(Math.random() * segs.length)];
      }
      var A = P[p.s[0]],
        B = P[p.s[1]];
      pp[q * 3] = A.x + (B.x - A.x) * p.t;
      pp[q * 3 + 1] = A.y + (B.y - A.y) * p.t;
      pp[q * 3 + 2] = A.z + (B.z - A.z) * p.t;
    }
    qg.attributes.position.needsUpdate = true;
    mx += (tx - mx) * 0.05;
    my += (ty - my) * 0.05;
    var S = window.__spin || { vx: 0, vy: 0 };
    g.rotation.y += 0.0035 + S.vx * 0.012;
    tOff = Math.max(-0.9, Math.min(0.9, tOff + S.vy * 0.008));
    tOff *= 0.985;
    g.rotation.x = my * 0.5 + 0.25 + tOff;
    g.rotation.z = -mx * 0.25;
    draw();
    raf = requestAnimationFrame(frame);
  }
  /* Starts the animation; it pauses when the sphere is off screen or the tab is hidden */
  function kick() {
    if (!raf && !reduce) raf = requestAnimationFrame(frame);
  }
  if ("ResizeObserver" in window) new ResizeObserver(size).observe(cv);
  else addEventListener("resize", size);
  if ("IntersectionObserver" in window)
    new IntersectionObserver(function (es) {
      vis = es[0].isIntersecting;
      kick();
    }).observe(cv);
  document.addEventListener("visibilitychange", kick);
  size();
  colors();
  draw();
  kick();
})();
