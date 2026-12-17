(function () {
  "use strict";
  var G = window.GUIDE;
  if (!G) return;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }

  /* ---------------- copy ---------------- */
  function copyText(text, btn) {
    var done = function () {
      var old = btn.textContent;
      btn.textContent = "已复制 ✓";
      btn.classList.add("done");
      setTimeout(function () { btn.textContent = old; btn.classList.remove("done"); }, 1400);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () { fallback(text, done); });
    } else {
      fallback(text, done);
    }
  }
  function fallback(text, cb) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); cb(); } catch (e) {}
    document.body.removeChild(ta);
  }
  function copyBtn(text) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "copy-btn";
    b.textContent = "复制";
    b.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); copyText(text, b); });
    return b;
  }

  /* ---------------- hero stats ---------------- */
  var hs = $("#heroStats");
  if (hs) {
    hs.innerHTML = G.trust.map(function (t) {
      return '<div class="stat"><b>' + t.v + '</b><span>' + t.l + '</span></div>';
    }).join("");
  }

  /* ---------------- funnel ---------------- */
  var fn = $("#funnel");
  if (fn) {
    fn.innerHTML = G.funnel.map(function (s, i) {
      return '<div class="step" style="width:' + s.w + '%;background:linear-gradient(90deg,' + s.c1 + ',' + s.c2 + ')">' +
        '<div class="left"><span class="idx">0' + (i + 1) + '</span><span class="nm">' + s.nm + '</span></div>' +
        '<div class="dt">' + s.dt + '</div></div>';
    }).join("");
  }

  /* ---------------- phases ---------------- */
  var ph = $("#phases");
  if (ph) {
    ph.innerHTML = G.phases.map(function (p) {
      return '<div class="card phase" style="--c:' + p.c + '">' +
        '<div class="p-tag">' + p.tag + '</div><h3>' + p.h + '</h3><ul>' +
        p.items.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul></div>";
    }).join("");
  }

  /* ---------------- trust grid ---------------- */
  var tg = $("#trustGrid");
  if (tg) {
    tg.innerHTML = G.trustAssets.map(function (t) {
      return '<div class="asset"><b>' + t.v + '</b><span>' + t.l + '</span></div>';
    }).join("");
  }

  /* ---------------- names ---------------- */
  var nl = $("#nameList");
  if (nl) {
    nl.innerHTML = G.names.map(function (n, i) {
      return '<div class="name-item"><div class="nm">' + n.nm + '</div><div class="rs">' + n.rs + '</div></div>';
    }).join("");
  }

  /* ---------------- bios ---------------- */
  var bl = $("#bioList");
  if (bl) {
    bl.innerHTML = "";
    G.bios.forEach(function (b) {
      var d = el("div", "bio-item");
      var tag = el("div", "tag", b.tag); tag.style.marginBottom = "6px";
      var pre = el("pre");
      pre.textContent = b.text;
      d.appendChild(tag);
      d.appendChild(pre);
      var btn = copyBtn(b.text);
      d.appendChild(btn);
      bl.appendChild(d);
    });
  }

  /* ---------------- keywords ---------------- */
  var kw = $("#keywordGroups");
  if (kw) {
    kw.innerHTML = G.keywords.map(function (g) {
      return '<div class="kw-group"><div class="kw-label">' + g.label + '</div><div class="chips">' +
        g.items.map(function (x) { return '<span class="chip ' + (g.cls || "") + '">' + x + '</span>'; }).join("") +
        '</div></div>';
    }).join("");
  }

  /* ---------------- mix bar ---------------- */
  var mb = $("#mixBar");
  var ml = $("#mixLegend");
  if (mb) {
    mb.innerHTML = G.contentMix.map(function (m) {
      return '<span style="width:' + m.pct + '%;background:' + m.color + '">' + m.pct + '%</span>';
    }).join("");
  }
  if (ml) {
    ml.innerHTML = G.contentMix.map(function (m) {
      return '<div class="li"><span class="dot" style="background:' + m.color + '"></span>' +
        m.name + ' <b>' + m.pct + '%</b></div>';
    }).join("");
  }

  /* ---------------- calendar ---------------- */
  var calBody = $("#calBody");
  var calTabs = $("#calTabs");
  function renderCal(filter) {
    if (!calBody) return;
    var rows = G.calendar.filter(function (c) { return filter === "all" || c.t === filter; });
    calBody.innerHTML = rows.map(function (c) {
      var ty = G.types[c.t];
      return '<tr><td class="day">' + c.day + '</td>' +
        '<td><span class="badge ' + ty.cls + '">' + ty.label + '</span></td>' +
        '<td class="tt">' + c.title + '</td>' +
        '<td><span class="cv">' + c.cover + '</span></td>' +
        '<td style="font-size:12px;color:#66768f">' + c.goal + '</td></tr>';
    }).join("");
  }
  if (calTabs) {
    var tabs = [{ k: "all", l: "全部 30" }];
    Object.keys(G.types).forEach(function (k) { tabs.push({ k: k, l: G.types[k].label }); });
    calTabs.innerHTML = tabs.map(function (t, i) {
      return '<button type="button" class="tab' + (i === 0 ? " active" : "") + '" data-k="' + t.k + '">' + t.l + '</button>';
    }).join("");
    calTabs.addEventListener("click", function (e) {
      var b = e.target.closest(".tab");
      if (!b) return;
      $$(".tab", calTabs).forEach(function (x) { x.classList.remove("active"); });
      b.classList.add("active");
      renderCal(b.getAttribute("data-k"));
    });
    renderCal("all");
  }

  /* ---------------- formulas ---------------- */
  var fl = $("#formulaList");
  if (fl) {
    fl.innerHTML = G.formulas.map(function (f, i) {
      return '<div class="formula"><div class="fi">0' + (i + 1) + '</div><div><div class="fx">' + f.f + '</div><div class="fe">' + f.e + '</div></div></div>';
    }).join("");
  }

  /* ---------------- post template ---------------- */
  var pt = $("#postTemplate");
  if (pt) {
    pt.innerHTML = G.postTemplate.map(function (p) {
      return '<div class="page-row"><div class="pno">' + p.p + '</div><div class="pt">' + p.t + '</div><div class="pd">' + p.d + '</div></div>';
    }).join("");
  }

  /* ---------------- video ---------------- */
  var vt = $("#videoTemplate");
  if (vt) {
    vt.innerHTML = G.videoTemplate.map(function (v) {
      return '<div class="vt-item"><div class="t">' + v.t + '</div><div class="h">' + v.h + '</div><div class="d">' + v.d + '</div></div>';
    }).join("");
  }

  /* ---------------- conv path ---------------- */
  var cp = $("#convPath");
  if (cp) {
    cp.innerHTML = G.convPath.map(function (c) {
      return '<div class="path-item"><div class="pi">' + c.i + '</div><div class="pn">' + c.n + '</div><div class="pd">' + c.d + '</div></div>';
    }).join("");
  }

  /* ---------------- metrics ---------------- */
  var mbody = $("#metricBody");
  if (mbody) {
    mbody.innerHTML = G.metrics.map(function (m) {
      return '<tr><td style="font-weight:700;color:#16233a">' + m.s + '</td><td>' + m.a + '</td><td style="color:#0f766e;font-weight:600">' + m.m + '</td></tr>';
    }).join("");
  }

  /* ---------------- hooks ---------------- */
  var hl = $("#hookList");
  if (hl) {
    hl.innerHTML = G.hooks.map(function (h) {
      return '<li><b>' + h.b + '</b><br>' + h.d + '</li>';
    }).join("");
  }

  /* ---------------- matrix ---------------- */
  var mx = $("#matrixBody");
  if (mx) {
    mx.innerHTML = G.matrix.map(function (m) {
      return '<tr><td style="font-weight:700;color:#16233a">' + m.p + '</td><td>' + m.say + '</td><td style="color:#b42323">' + m.no + '</td></tr>';
    }).join("");
  }

  /* ---------------- diagnosis SOP ---------------- */
  var sop = $("#diagnosisSOP");
  if (sop) {
    sop.innerHTML = G.diagnosisSOP.map(function (s, i) {
      return '<div class="sop-item"><div class="sn">' + (i + 1) + '</div><h4>' + s.h + '</h4><p>' + s.d + '</p></div>';
    }).join("");
  }

  /* ---------------- scripts ---------------- */
  var sc = $("#scripts");
  if (sc) {
    sc.innerHTML = "";
    G.scripts.forEach(function (s, idx) {
      var d = document.createElement("details");
      d.className = "script";
      if (idx === 0) d.open = true;
      var sm = document.createElement("summary");
      sm.innerHTML = '<span class="s-tag">' + s.tag + '</span><span class="s-scene">' + s.scene + '</span><span class="arrow">▾</span>';
      d.appendChild(sm);
      var body = el("div", "script-body");
      if (s.note) {
        body.appendChild(el("p", "script-note" + (s.note.indexOf("⚠️") === 0 ? " risk" : ""), s.note));
      }
      s.lines.forEach(function (line) {
        var box = el("div", "copy-line");
        box.textContent = line;
        var b = copyBtn(line);
        box.appendChild(b);
        body.appendChild(box);
      });
      d.appendChild(body);
      sc.appendChild(d);
    });
  }

  /* ---------------- redlines ---------------- */
  var rb = $("#redlineBody");
  if (rb) {
    rb.innerHTML = G.redlines.map(function (r) {
      return '<tr><td>' + r.risk + '</td><td>' + r.detail + '</td><td>' + r.fix + '</td></tr>';
    }).join("");
  }

  /* ---------------- word swap ---------------- */
  var sb = $("#swapBody");
  if (sb) {
    sb.innerHTML = G.swaps.map(function (s) {
      return '<tr><td><span class="swap-bad">' + s[0] + '</span></td><td><span class="swap-good">' + s[1] + '</span></td><td style="color:#66768f">' + s[2] + '</td></tr>';
    }).join("");
  }

  /* ---------------- checklist ---------------- */
  var cl = $("#checklist");
  var STORE = "fy-xhs-check-v1";
  function loadChecks() {
    try { return JSON.parse(localStorage.getItem(STORE) || "[]"); } catch (e) { return []; }
  }
  function saveChecks(arr) {
    try { localStorage.setItem(STORE, JSON.stringify(arr)); } catch (e) {}
  }
  if (cl) {
    var state = loadChecks();
    cl.innerHTML = G.checklist.map(function (c, i) {
      var done = state.indexOf(i) !== -1;
      return '<label class="check' + (done ? " done" : "") + '"><input type="checkbox" data-i="' + i + '"' + (done ? " checked" : "") + '><span>' + c + '</span></label>';
    }).join("");
    cl.addEventListener("change", function (e) {
      var cb = e.target;
      if (!cb || cb.tagName !== "INPUT") return;
      var i = parseInt(cb.getAttribute("data-i"), 10);
      var arr = loadChecks();
      if (cb.checked) { if (arr.indexOf(i) === -1) arr.push(i); }
      else { arr = arr.filter(function (x) { return x !== i; }); }
      saveChecks(arr);
      cb.closest(".check").classList.toggle("done", cb.checked);
    });
    var reset = $("#resetCheck");
    if (reset) {
      reset.addEventListener("click", function () {
        saveChecks([]);
        $$("input", cl).forEach(function (cb) { cb.checked = false; cb.closest(".check").classList.remove("done"); });
      });
    }
  }

  /* ---------------- plan ---------------- */
  var pb = $("#planBody");
  if (pb) {
    pb.innerHTML = G.plan.map(function (p) {
      return '<tr><td class="plan-cell-week">' + p.w + '</td><td class="plan-cell-focus">' + p.f + '</td><td>' + p.a + '</td><td style="color:#66768f;font-size:12px">' + p.o + '</td></tr>';
    }).join("");
  }

  /* ---------------- daily ---------------- */
  var dl = $("#dailyList");
  if (dl) {
    dl.innerHTML = G.daily.map(function (d, i) {
      return '<div class="page-row"><div class="pno">' + (i + 1) + '</div><div class="pt">' + d.t + '</div><div class="pd">' + d.d + '</div></div>';
    }).join("");
  }

  /* ---------------- kpi ---------------- */
  var kb = $("#kpiBody");
  if (kb) {
    kb.innerHTML = G.kpi.map(function (k) {
      return '<tr><td style="font-weight:700;color:#16233a">' + k.s + '</td><td>' + k.f + '</td><td>' + k.c + '</td><td>' + k.dm + '</td><td>' + k.dg + '</td><td>' + k.st + '</td></tr>';
    }).join("");
  }

  /* ---------------- record fields ---------------- */
  var rfb = $("#recordFields");
  if (rfb) {
    rfb.innerHTML = G.recordFields.map(function (r) {
      return '<tr><td style="font-weight:700;color:#16233a;white-space:nowrap">' + r[0] + '</td><td>' + r[1] + '</td></tr>';
    }).join("");
  }

  /* ---------------- review ---------------- */
  var rv = $("#reviewList");
  if (rv) {
    rv.innerHTML = G.review.map(function (q, i) {
      return '<div class="page-row"><div class="pno">Q' + (i + 1) + '</div><div class="pd">' + q + '</div></div>';
    }).join("");
  }

  /* ---------------- market benchmark ---------------- */
  if (G.market) {
    var M = G.market;
    var mf = $("#marketFormsBody");
    if (mf) {
      mf.innerHTML = M.forms.map(function (f) {
        return '<tr><td style="font-weight:700;color:#16233a">' + f.type + '</td>' +
          '<td style="font-size:12px;color:#66768f">' + f.sample + '</td>' +
          '<td>' + f.way + '</td>' +
          '<td style="font-size:12.4px;color:#3c4b63">' + f.why + '</td>' +
          '<td><span class="badge b-m">' + f.fit + '</span></td></tr>';
      }).join("");
    }

    var mp = $("#marketPoints");
    if (mp) {
      mp.innerHTML = M.points.map(function (p) {
        return '<div class="asset"><b>' + p[0] + '</b><span><strong>' + p[1] + '</strong>' + p[2] + '</span></div>';
      }).join("");
    }

    var mr = $("#marketReasons");
    if (mr) {
      mr.innerHTML = M.reasons.map(function (r) {
        return '<div class="formula"><div class="fi">' + r.k + '</div><div><div class="fx">' + r.h + '</div><div class="fe">' + r.d + '</div></div></div>';
      }).join("");
    }

    var mcb = $("#marketCopyBody");
    if (mcb) {
      mcb.innerHTML = M.copyBans.map(function (b) {
        return '<tr><td style="color:#b42323;font-weight:600">' + b[0] + '</td><td>' + b[1] + '</td></tr>';
      }).join("");
    }

    var mfl = $("#marketFindList");
    if (mfl) {
      mfl.innerHTML = M.findRules.map(function (x) { return '<li>' + x + '</li>'; }).join("");
    }

    var mtb = $("#marketTearBody");
    if (mtb) {
      mtb.innerHTML = M.tearFields.map(function (r) {
        return '<tr><td style="font-weight:700;color:#16233a;white-space:nowrap">' + r[0] + '</td><td>' + r[1] + '</td></tr>';
      }).join("");
    }

    var mst = $("#marketStructure");
    if (mst) {
      mst.innerHTML = M.structureActions.map(function (x) { return '<li>' + x + '</li>'; }).join("");
    }

    var mbb = $("#marketBottleneckBody");
    if (mbb) {
      mbb.innerHTML = M.bottleneck.map(function (b) {
        return '<tr><td style="font-weight:800;color:#1d4ed8">' + b.s + '</td><td>' + b.p + '</td><td>' + b.a + '</td>' +
          '<td style="color:#0f766e;font-weight:600;font-size:12px">' + b.m + '</td></tr>';
      }).join("");
    }

    var me = $("#marketEdges");
    if (me) {
      me.innerHTML = M.edges.map(function (e) {
        return '<div class="card phase" style="--c:' + e.c + '"><div class="p-tag">' + e.tag + '</div><h3>' + e.h + '</h3><p>' + e.d + '</p></div>';
      }).join("");
    }

    var md = $("#marketDays");
    if (md) {
      md.innerHTML = M.days.map(function (d, i) {
        return '<div class="page-row"><div class="pno">' + (i + 1) + '</div><div class="pt">' + d.d + '</div><div class="pd"><b>' + d.t + '</b> · ' + d.x + '</div></div>';
      }).join("");
    }
  }

  /* ---------------- nav active ---------------- */
  var links = $$("#nav a");
  var secs = links.map(function (a) { return document.getElementById(a.getAttribute("data-target")); }).filter(Boolean);
  function setActive(id) {
    links.forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-target") === id);
    });
  }
  if ("IntersectionObserver" in window && secs.length) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) setActive(en.target.id);
      });
    }, { rootMargin: "-20% 0px -65% 0px", threshold: 0 });
    secs.forEach(function (s) { obs.observe(s); });
  }

  /* ---------------- progress bar ---------------- */
  var bar = $("#progressBar");
  if (bar) {
    var onScroll = function () {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      var p = max > 0 ? (h.scrollTop || document.body.scrollTop) / max : 0;
      bar.style.width = Math.min(100, Math.max(0, p * 100)) + "%";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
})();
