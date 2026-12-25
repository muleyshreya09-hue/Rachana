(function () {
  function post(m) {
    try {
      m.pg = __PG;
      parent.postMessage(m, "*");
    } catch (e) {}
  }
  document.addEventListener(
    "click",
    function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      var a = t.closest('a[href^="#/"]');
      if (a) {
        e.preventDefault();
        post({ go: a.getAttribute("href").slice(2) });
        return;
      }
      var b = t.closest(".icons button[aria-label]");
      if (b) {
        var l = b.getAttribute("aria-label");
        if (/^Wishlist/.test(l)) {
          e.preventDefault();
          e.stopPropagation();
          post({ go: "wishlist" });
        } else if (/^Shopping bag/.test(l)) {
          e.preventDefault();
          e.stopPropagation();
          post({ go: "bag" });
        } else if (/^Search/.test(l)) {
          e.preventDefault();
          e.stopPropagation();
          post({ go: "search" });
        }
      }
    },
    true,
  );
  var wb = document.querySelector('.icons button[aria-label^="Wishlist"]'),
    cb = document.querySelector('.icons button[aria-label^="Shopping bag"]');
  [wb, cb].forEach(function (b) {
    if (b) b.classList.add("keep");
  });
  function bd(b, n) {
    if (!b) return;
    var e = b.querySelector(".bdg");
    if (!e) {
      e = document.createElement("span");
      e.className = "bdg";
      b.appendChild(e);
    }
    e.textContent = n;
    e.hidden = !n;
  }
  var L = document.getElementById("links");
  if (L && !L.querySelector(".xl")) {
    [
      ["search", "Search"],
      ["about", "About"],
      ["delivery", "Delivery"],
      ["contact", "Contact"],
      ["faq", "Help Centre"],
      ["account", "My Account"],
      ["partner", "Become a Partner"],
    ].forEach(function (x) {
      var a = document.createElement("a");
      a.className = "xl";
      a.href = "#/" + x[0];
      a.textContent = x[1];
      L.appendChild(a);
    });
  }
  var F = document.querySelector("footer .foot");
  if (F && F.textContent.indexOf("FAQ") < 0 && F.children[2]) {
    [
      ["delivery", "Delivery"],
      ["faq", "FAQ & Help Centre"],
      ["account", "My Account"],
      ["wishlist", "Wishlist"],
      ["bag", "Shopping Bag"],
    ].forEach(function (x) {
      var a = document.createElement("a");
      a.href = "#/" + x[0];
      a.textContent = x[1];
      F.children[2].appendChild(a);
    });
  }
  var M = document.querySelector("#modal .box");
  if (M && !M.querySelector(".dm")) {
    var p = document.createElement("p");
    p.className = "dm";
    p.style.margin = "14px 0 0";
    p.innerHTML =
      '<a href="#/account"><b>Explore the demo My Account →</b></a>';
    M.appendChild(p);
  }
  window.addEventListener("message", function (e) {
    var d = e.data;
    if (!d || !d.rx) return;
    if (d.t === "state") {
      bd(wb, d.wish.length);
      bd(
        cb,
        d.cart.reduce(function (s, c) {
          return s + c.qty;
        }, 0),
      );
      if (window.__applyState) window.__applyState(d);
    }
    if (d.scroll === "top") window.scrollTo(0, 0);
    if (d.anchor) {
      var el = document.getElementById(d.anchor);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
    if (window.__onMsg) window.__onMsg(d);
  });
  post({ t: "hello" });
})();
