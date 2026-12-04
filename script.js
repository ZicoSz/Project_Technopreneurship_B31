
// LINK PROTOTYPE FIGMA
const PROTOTYPE_URL = "https://www.figma.com/design/6RC3QjKSIeQAbO9WrDbEEB/Prototype-Project-Technopreneurship?m=auto&t=GxNhdSQ69Ap7CUbr-6";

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
