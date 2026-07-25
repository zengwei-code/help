const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      nav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

const filterButtons = document.querySelectorAll(".filter");
const evidenceCards = document.querySelectorAll(".evidence-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const group = button.dataset.filter || "all";
    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    evidenceCards.forEach((card) => {
      const shouldShow = group === "all" || card.dataset.group === group;
      card.hidden = !shouldShow;
    });
  });
});

const modal = document.querySelector(".image-modal");
const modalImage = modal?.querySelector("img");
const closeButton = modal?.querySelector(".modal-close");
let lastFocusedElement = null;

function openImage(src, alt = "资料图片预览") {
  if (!modal || !modalImage) return;
  lastFocusedElement = document.activeElement;
  modalImage.src = src;
  modalImage.alt = alt;
  if (typeof modal.showModal === "function") {
    modal.showModal();
  } else {
    window.open(src, "_blank", "noreferrer");
  }
}

document.querySelectorAll("[data-open-image]").forEach((button) => {
  button.addEventListener("click", () => {
    const src = button.getAttribute("data-open-image");
    if (src) openImage(src, button.closest("article")?.querySelector("h3")?.textContent || "资料图片预览");
  });
});

function closeModal() {
  if (!modal) return;
  modal.close();
  if (lastFocusedElement instanceof HTMLElement) {
    lastFocusedElement.focus();
  }
}

closeButton?.addEventListener("click", closeModal);

modal?.addEventListener("click", (event) => {
  const rect = modal.getBoundingClientRect();
  const isInDialog =
    event.clientX >= rect.left &&
    event.clientX <= rect.right &&
    event.clientY >= rect.top &&
    event.clientY <= rect.bottom;
  if (!isInDialog) closeModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal?.open) {
    closeModal();
  }
});
