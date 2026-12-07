/* ===== Edit this one line to change your LinkedIn link on every page ===== */
var LINKEDIN_URL = "https://www.linkedin.com/in/REPLACE-WITH-YOUR-ID/";
/* ======================================================================== */

(function () {
  document.querySelectorAll("[data-linkedin]").forEach(function (a) { a.href = LINKEDIN_URL; });

  var nav = document.querySelector(".nav");
  var onScroll = function () { nav && nav.classList.toggle("scrolled", window.scrollY > 8); };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  var btn = document.querySelector(".menu-btn"), links = document.querySelector(".nav-links");
  if (btn && links) {
    btn.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
      btn.textContent = open ? "Close" : "Menu";
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { links.classList.remove("open"); btn.textContent = "Menu"; });
    });
  }

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
  }

  var toc = document.querySelectorAll(".toc a");
  if (toc.length && "IntersectionObserver" in window) {
    var map = {};
    toc.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { toc.forEach(function (a) { a.classList.remove("active"); }); map[e.target.id] && map[e.target.id].classList.add("active"); }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    Object.keys(map).forEach(function (id) { var el = document.getElementById(id); el && so.observe(el); });
  }

  var lb = document.createElement("div"); lb.className = "lb"; lb.innerHTML = '<img alt="">';
  document.body.appendChild(lb);
  document.querySelectorAll(".shot img").forEach(function (img) {
    img.addEventListener("click", function () { lb.firstChild.src = img.src; lb.firstChild.alt = img.alt; lb.classList.add("open"); });
  });
  lb.addEventListener("click", function () { lb.classList.remove("open"); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") lb.classList.remove("open"); });

  var y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();
})();
