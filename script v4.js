// Maya's Mangrove Mission — site script
// This file intentionally stays light: MemberSpace's own install snippet
// (added in <head>) handles all signup/login/gating behavior once you've
// pasted your account's code in and replaced the plan-id placeholders.

document.addEventListener("DOMContentLoaded", () => {
  // "Get the Book" dropdown (Amazon / Apple Books)
  const bookBtn = document.getElementById("getBookBtn");
  const bookMenu = document.getElementById("getBookMenu");
  if (bookBtn && bookMenu) {
    const closeMenu = () => {
      bookMenu.classList.remove("open");
      bookBtn.setAttribute("aria-expanded", "false");
    };
    bookBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = bookMenu.classList.toggle("open");
      bookBtn.setAttribute("aria-expanded", String(isOpen));
    });
    document.addEventListener("click", (e) => {
      if (!bookMenu.contains(e.target) && e.target !== bookBtn) closeMenu();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });
  }

  // Smooth-scroll nav (native `scroll-behavior: smooth` already handles this
  // in supporting browsers; this is just a safe fallback for older ones).
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href").slice(1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // Friendly console note for whoever wires up MemberSpace later.
  if (typeof window.MemberSpace === "undefined") {
    console.info(
      "[Maya's Mangrove Mission] MemberSpace install snippet not detected yet. " +
      "Add it in <head> (Customize > Integrations > Website in your MemberSpace " +
      "dashboard) and replace the REPLACE_WITH_..._PLAN_ID placeholders in index.html."
    );
  }
});
