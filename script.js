
// LINK PROTOTYPE FIGMA
const PROTOTYPE_URL = "https://www.figma.com/proto/6RC3QjKSIeQAbO9WrDbEEB/Prototype-Project-Technopreneurship?node-id=3-2&p=f&t=6EqiQB3VGDt5Wzed-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3%3A2&show-proto-sidebar=1";

// LINK GOOGLE FORM
// Ganti dengan link Google Form kelompok kalian.
const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSd_F0DS_jNukzWn5p4Axf1MEmAscZEz9dyMciqoooB3StrZ-A/viewform";

// HUBUNGKAN TOMBOL PROTOTYPE DAN FORM
document.getElementById("proto").href = PROTOTYPE_URL;
document.getElementById("form").href = GOOGLE_FORM_URL;

// NAVIGASI MENU MOBILE
const toggle = document.getElementById("toggle");
const links = document.getElementById("links");

toggle.addEventListener("click", () => {
  links.classList.toggle("open");

  const isOpen = links.classList.contains("open");

  toggle.textContent = isOpen ? "✕" : "☰";
  toggle.setAttribute("aria-expanded", isOpen);
});

// TUTUP MENU SETELAH LINK DIPILIH
links.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.textContent = "☰";
    toggle.setAttribute("aria-expanded", "false");
  });
});
