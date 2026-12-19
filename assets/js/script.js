'use strict';



// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }



// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });



// testimonials variables
const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");

// modal variable
const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalText = document.querySelector("[data-modal-text]");

// modal toggle function
const testimonialsModalFunc = function () {
  modalContainer.classList.toggle("active");
  overlay.classList.toggle("active");
}

// add click event to all modal items
for (let i = 0; i < testimonialsItem.length; i++) {

  testimonialsItem[i].addEventListener("click", function () {

    modalImg.src = this.querySelector("[data-testimonials-avatar]").src;
    modalImg.alt = this.querySelector("[data-testimonials-avatar]").alt;
    modalTitle.innerHTML = this.querySelector("[data-testimonials-title]").innerHTML;
    modalText.innerHTML = this.querySelector("[data-testimonials-text]").innerHTML;

    testimonialsModalFunc();

  });

}

// add click event to modal close button
modalCloseBtn.addEventListener("click", testimonialsModalFunc);
overlay.addEventListener("click", testimonialsModalFunc);



// custom select variables
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");

select.addEventListener("click", function () { elementToggleFunc(this); });

// add event in all select items
for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    elementToggleFunc(select);
    filterFunc(selectedValue);

  });
}

// filter variables
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (selectedValue) {

  for (let i = 0; i < filterItems.length; i++) {

    if (selectedValue === "todos") {
      filterItems[i].classList.add("active");
    } else if (selectedValue === filterItems[i].dataset.category) {
      filterItems[i].classList.add("active");
    } else {
      filterItems[i].classList.remove("active");
    }

  }

}

// add event in all filter button items for large screen
let lastClickedBtn = filterBtn[0];

for (let i = 0; i < filterBtn.length; i++) {

  filterBtn[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    filterFunc(selectedValue);

    lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;

  });

}



// snackbar (aviso flotante)
const snackbar = document.querySelector("[data-snackbar]");
const snackbarMessage = document.querySelector("[data-snackbar-message]");
const snackbarClose = document.querySelector("[data-snackbar-close]");
let snackbarTimer;

const hideSnackbar = function () {
  clearTimeout(snackbarTimer);
  snackbar.classList.remove("show");
  snackbar.hidden = true;
};

const showSnackbar = function (message) {
  clearTimeout(snackbarTimer);
  snackbarMessage.textContent = message;
  snackbar.hidden = false;
  // reiniciar la animación si ya estaba visible
  snackbar.classList.remove("show");
  void snackbar.offsetWidth;
  snackbar.classList.add("show");
  snackbarTimer = setTimeout(hideSnackbar, 2500);
};

if (snackbarClose) snackbarClose.addEventListener("click", hideSnackbar);



// copy email button
const copyEmailBtn = document.querySelector("[data-copy-email]");

const copyText = async function (text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // fallback for browsers without the Clipboard API (or without permission)
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    document.execCommand("copy");
    helper.remove();
  }
};

if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async function () {
    await copyText(this.dataset.copyEmail);
    showSnackbar("Correo copiado: " + this.dataset.copyEmail);
  });
}



// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// add event to all nav link
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {

    for (let i = 0; i < pages.length; i++) {
      if (this.innerHTML.toLowerCase() === pages[i].dataset.page) {
        pages[i].classList.add("active");
        navigationLinks[i].classList.add("active");
        window.scrollTo(0, 0);
      } else {
        pages[i].classList.remove("active");
        navigationLinks[i].classList.remove("active");
      }
    }

  });
}



// project side sheet: the detail comes from the card's <template data-project-detail>
const sideSheet = document.querySelector("[data-side-sheet]");
const sheetOverlay = document.querySelector("[data-sheet-overlay]");
const sheetBody = document.querySelector("[data-sheet-body]");
const sheetCloseBtn = document.querySelector("[data-sheet-close]");
let sheetTrigger = null;

const openSheet = function (key, trigger) {
  const tpl = document.querySelector('[data-project-detail="' + key + '"]');
  if (!tpl) return;
  sheetBody.replaceChildren(tpl.content.cloneNode(true));
  sideSheet.scrollTop = 0;
  sideSheet.classList.add("active");
  sheetOverlay.classList.add("active");
  document.body.classList.add("sheet-open");
  sheetTrigger = trigger;
  // the sheet was visibility:hidden and the browser may need a frame or two
  // before the button can take focus, so retry for a few frames
  let tries = 0;
  const focusClose = function () {
    sheetCloseBtn.focus();
    if (document.activeElement !== sheetCloseBtn && ++tries < 10) requestAnimationFrame(focusClose);
  }
  focusClose();
}

const closeSheet = function (restoreFocus) {
  if (!sideSheet.classList.contains("active")) return;
  sideSheet.classList.remove("active");
  sheetOverlay.classList.remove("active");
  document.body.classList.remove("sheet-open");
  if (restoreFocus !== false && sheetTrigger) sheetTrigger.focus();
}

document.querySelectorAll("[data-project-open]").forEach(function (btn) {
  btn.addEventListener("click", function () { openSheet(this.dataset.projectOpen, this); });
});

sheetCloseBtn.addEventListener("click", closeSheet);
sheetOverlay.addEventListener("click", closeSheet);

document.addEventListener("keydown", function (event) {
  if (!sideSheet.classList.contains("active")) return;
  if (event.key === "Escape") { closeSheet(); return; }
  if (event.key !== "Tab") return;
  // keep keyboard focus inside the open sheet
  const focusables = sideSheet.querySelectorAll("a[href], button");
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
  else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
});

// "Ver caso de estudio": go to the Casos page and scroll to that case
sheetBody.addEventListener("click", function (event) {
  const caseBtn = event.target.closest("[data-case-open]");
  if (!caseBtn) return;
  closeSheet(false);
  for (let i = 0; i < navigationLinks.length; i++) {
    if (navigationLinks[i].innerHTML.toLowerCase() === "casos") navigationLinks[i].click();
  }
  const target = document.getElementById(caseBtn.dataset.caseOpen);
  if (target) { target.scrollIntoView(); target.focus({ preventScroll: true }); }
});



// contact map: Google Maps only loads after the visitor asks for it
const mapLoadBtn = document.querySelector("[data-map-load]");

if (mapLoadBtn) {
  mapLoadBtn.addEventListener("click", function () {
    const iframe = document.createElement("iframe");
    iframe.src = this.dataset.mapSrc;
    iframe.title = "Mapa de Lima, Perú";
    iframe.width = "400";
    iframe.height = "300";
    iframe.setAttribute("allowfullscreen", "");
    iframe.setAttribute("referrerpolicy", "no-referrer-when-downgrade");
    this.replaceWith(iframe);
    iframe.focus();
  });
}
