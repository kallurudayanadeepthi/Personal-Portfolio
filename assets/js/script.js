
'use strict';

// Toggle active class
const elementToggleFunc = function (elem) {
  if (elem) elem.classList.toggle("active");
};


// SIDEBAR
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

if (sidebar && sidebarBtn) {
  sidebarBtn.addEventListener("click", function () {
    elementToggleFunc(sidebar);
  });
}


// PORTFOLIO FILTER
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (selectedValue) {
  filterItems.forEach(function (item) {
    const category = item.dataset.category;

    if (
      selectedValue === "all" ||
      selectedValue === category
    ) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });
};

// Mobile filter dropdown
if (select) {
  select.addEventListener("click", function () {
    elementToggleFunc(this);
  });
}

// Mobile filter options
selectItems.forEach(function (item) {
  item.addEventListener("click", function () {
    const selectedValue = this.innerText.toLowerCase();

    if (selectValue) {
      selectValue.innerText = this.innerText;
    }

    if (select) {
      select.classList.remove("active");
    }

    filterFunc(selectedValue);
  });
});

// Desktop filter buttons
filterBtn.forEach(function (button) {
  button.addEventListener("click", function () {
    const selectedValue = this.innerText.toLowerCase();

    if (selectValue) {
      selectValue.innerText = this.innerText;
    }

    filterFunc(selectedValue);

    filterBtn.forEach(function (btn) {
      btn.classList.remove("active");
    });

    this.classList.add("active");
  });
});


// PAGE NAVIGATION
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

navigationLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    const selectedPage = this.innerText.trim().toLowerCase();

    // Show the selected page
    pages.forEach(function (page) {
      if (page.dataset.page === selectedPage) {
        page.classList.add("active");
      } else {
        page.classList.remove("active");
      }
    });

    // Update active navigation button
    navigationLinks.forEach(function (navLink) {
      navLink.classList.remove("active");
    });

    this.classList.add("active");

    // Scroll to top
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
});


// CONTACT FORM
// Runs only if a contact form exists in the HTML
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

if (form && formBtn) {
  formInputs.forEach(function (input) {
    input.addEventListener("input", function () {
      if (form.checkValidity()) {
        formBtn.removeAttribute("disabled");
      } else {
        formBtn.setAttribute("disabled", "");
      }
    });
  });
}

console.log("Portfolio JavaScript loaded successfully!");
