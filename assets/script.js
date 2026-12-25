// EDIT THESE before going live
const CONFIG = {
  email: "",     // e.g. "info@yourdomain.com"
  whatsapp: ""   // digits only with country code, e.g. "234XXXXXXXXXX"
};
document.documentElement.classList.add("js");
const menu = document.querySelector(".menu"), nav = document.getElementById("nav");
menu.addEventListener("click", () => menu.setAttribute("aria-expanded", nav.classList.toggle("open")));
document.querySelector("[data-year]").textContent = new Date().getFullYear();
if (CONFIG.email) document.querySelectorAll("[data-email]").forEach(a => a.href = "mailto:" + CONFIG.email);
if (CONFIG.whatsapp) document.querySelectorAll("[data-wa]").forEach(a => a.href = "https://wa.me/" + CONFIG.whatsapp);
if (CONFIG.whatsapp) {
  const w = document.createElement("a");
  w.className = "float"; w.href = "https://wa.me/" + CONFIG.whatsapp; w.textContent = "WhatsApp us";
  document.body.append(w);
}
const form = document.getElementById("enquiry");
const wanted = new URLSearchParams(location.search).get("interest");
if (form && wanted) form.elements.interest.value = wanted;
if (form) form.addEventListener("submit", e => {
  e.preventDefault();
  if (!CONFIG.email) { document.getElementById("status").textContent = "Online enquiries are not set up yet. Please check back soon."; return; }
  const d = new FormData(form);
  const body = [...d].map(([k, v]) => k + ": " + v).join("\n");
  location.href = "mailto:" + CONFIG.email + "?subject=" + encodeURIComponent("Website enquiry: " + d.get("interest")) + "&body=" + encodeURIComponent(body);
});
