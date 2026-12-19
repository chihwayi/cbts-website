// CBTS site interactions: mobile nav, study-mode switcher, FAQ is native <details>.
(function(){
  "use strict";

  // Mobile nav toggle
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector("nav.main");
  if (toggle && nav) {
    toggle.addEventListener("click", function(){
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Study-mode switcher (index.html)
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".mode-tabs button"));
  var panels = Array.prototype.slice.call(document.querySelectorAll(".mode-panel"));
  if (tabs.length && panels.length) {
    tabs.forEach(function(tab){
      tab.addEventListener("click", function(){
        tabs.forEach(function(t){ t.setAttribute("aria-selected","false"); });
        tab.setAttribute("aria-selected","true");
        panels.forEach(function(p){ p.hidden = (p.id !== "panel-" + tab.dataset.mode); });
        var shown = document.getElementById("panel-" + tab.dataset.mode);
        if (shown) {
          shown.classList.remove("fade-in");
          void shown.offsetWidth; // restart animation (respects reduced-motion via CSS)
          shown.classList.add("fade-in");
        }
      });
    });
  }

  // Front-end-only forms: build a WhatsApp deep link with the enquiry text.
  document.querySelectorAll("form[data-whatsapp]").forEach(function(form){
    form.addEventListener("submit", function(ev){
      ev.preventDefault();
      var data = new FormData(form);
      var lines = ["Hello CBTS, I would like to enquire:"];
      ["Name","Phone","Course","Message"].forEach(function(k){
        var v = (data.get(k) || "").toString().trim();
        if (v) lines.push(k + ": " + v);
      });
      var url = "https://wa.me/263772784656?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");
      var note = form.querySelector(".form-note");
      if (note) note.textContent = "Opening WhatsApp with your enquiry… if nothing opened, message +263 77 278 4656 directly.";
    });
  });

  // Footer year
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
