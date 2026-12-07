document.addEventListener("DOMContentLoaded", function () {
  // typing effect
  var texts = ["Computer Science Student", "Future Software Developer", "Web Development Learner"];
  var ti = 0, ci = 0, del = false, el = document.querySelector(".typing-text");
  function type() {
    var t = texts[ti], d;
    if (del) { el.textContent = t.substring(0, --ci); d = 50; } else { el.textContent = t.substring(0, ++ci); d = 100; }
    if (!del && ci === t.length) { del = true; d = 1500; }
    else if (del && ci === 0) { del = false; ti = (ti + 1) % texts.length; d = 500; }
    setTimeout(type, d);
  }
  setTimeout(type, 1000);

  // mobile menu
  var tg = document.querySelector(".menu-toggle"), ul = document.querySelector("nav ul");
  tg.addEventListener("click", function () {
    var o = ul.classList.toggle("active"); tg.setAttribute("aria-expanded", o);
    tg.querySelector("i").className = o ? "fas fa-xmark" : "fas fa-bars";
  });
  ul.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () {
    ul.classList.remove("active"); tg.setAttribute("aria-expanded", false); tg.querySelector("i").className = "fas fa-bars"; }); });

  // progress bar, back to top, active link
  var bar = document.getElementById("progressBar"), top = document.getElementById("toTop");
  var links = document.querySelectorAll("nav ul a"), secs = document.querySelectorAll("section[id]");
  function onScroll() {
    var h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? scrollY / h * 100 : 0) + "%";
    top.classList.toggle("show", scrollY > 300);
    var cur = "home";
    secs.forEach(function (s) { if (scrollY + 120 >= s.offsetTop) cur = s.id; });
    links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + cur); });
  }
  addEventListener("scroll", onScroll); onScroll();
  top.addEventListener("click", function () { scrollTo({ top: 0, behavior: "smooth" }); });

  // reveal + skill bars
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add("show");
      var f = e.target.querySelector(".pfill");
      if (f) f.style.width = f.dataset.progress + "%";
      io.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal,.skill-card").forEach(function (x) { io.observe(x); });

  // project filter
  var fb = document.querySelectorAll(".filter-btn"), cards = document.querySelectorAll(".project-card"), none = document.querySelector(".no-projects");
  fb.forEach(function (b) { b.addEventListener("click", function () {
    fb.forEach(function (x) { x.classList.remove("active"); }); b.classList.add("active");
    var n = 0;
    cards.forEach(function (c) { var ok = b.dataset.filter === "all" || b.dataset.filter === c.dataset.category; c.style.display = ok ? "block" : "none"; if (ok) n++; });
    none.style.display = n ? "none" : "block";
  }); });

  // contact form
  var f = document.getElementById("contactForm"), msg = document.getElementById("formMessage");
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = f.name.value.trim(), email = f.email.value.trim(), subject = f.subject.value.trim(), message = f.message.value.trim();
    if (!name || !email || !subject || !message) { msg.textContent = "Please fill in all fields."; msg.className = "error"; return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.textContent = "Please enter a valid email address."; msg.className = "error"; return; }
    msg.textContent = "Opening your email app. Press send there to deliver your message."; msg.className = "success";
    location.href = "mailto:franklynmabalot2@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(message + "\n\nFrom: " + name + " (" + email + ")");
  });
});
