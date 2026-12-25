var $ = function (i) {
    return document.getElementById(i);
  },
  t;
function toast(m) {
  var e = $("toast");
  e.textContent = m;
  e.classList.add("show");
  clearTimeout(t);
  t = setTimeout(function () {
    e.classList.remove("show");
  }, 2200);
}
document.addEventListener("click", function (e) {
  var b = e.target.closest("[data-toast]");
  if (b) {
    e.preventDefault();
    toast(b.dataset.toast);
  }
  if (e.target.closest(".links a")) {
    $("links").classList.remove("open");
    $("burger").setAttribute("aria-expanded", "false");
  }
});
$("burger").onclick = function () {
  var o = $("links").classList.toggle("open");
  this.setAttribute("aria-expanded", o);
};
$("login").onclick = function () {
  $("modal").classList.add("open");
};
$("close").onclick = function () {
  $("modal").classList.remove("open");
};
$("modal").onclick = function (e) {
  if (e.target === this) this.classList.remove("open");
};
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") $("modal").classList.remove("open");
});
