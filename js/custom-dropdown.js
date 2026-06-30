// custom-dropdown.js — Convert native <select class="form-control"> jadi
// dropdown custom. Pake MutationObserver biar select yang di-render
// dinamis sama ES module scripts (yang bisa jalan setelah DOMContentLoaded)
// juga ikut ke-convert.

(function () {
  "use strict";

  /**
   * Convert satu <select> native jadi dropdown custom.
   * Skip yang udah di-convert.
   */
  function convertSelect(select) {
    // Udah di-convert?
    if (select.dataset.customDropdown === "true") return;
    if (!select.classList.contains("form-control")) return;

    select.dataset.customDropdown = "true";

    // 1. Buat wrapper custom
    var wrapper = document.createElement("div");
    wrapper.classList.add("custom-select-wrapper");

    if (select.style.width) {
      wrapper.style.width = select.style.width;
    }

    // 2. Buat trigger custom
    var trigger = document.createElement("div");
    trigger.classList.add("custom-select-trigger");

    var triggerText = document.createElement("span");

    var selectedOption = select.options[select.selectedIndex];
    triggerText.textContent = selectedOption ? selectedOption.text : "Select option";

    if (selectedOption && selectedOption.value === "") {
      triggerText.style.color = "var(--color-ink-muted-48)";
    }

    trigger.appendChild(triggerText);
    wrapper.appendChild(trigger);

    // 3. Buat container options custom
    var optionsContainer = document.createElement("div");
    optionsContainer.classList.add("custom-options");

    function populateOptions() {
      optionsContainer.innerHTML = "";
      Array.from(select.options).forEach(function (option, index) {
        var customOption = document.createElement("div");
        customOption.classList.add("custom-option");
        customOption.textContent = option.text;
        customOption.dataset.value = option.value;
        customOption.dataset.index = index;

        if (index === select.selectedIndex) {
          customOption.classList.add("selected");
        }

        customOption.addEventListener("click", function () {
          triggerText.textContent = this.textContent;
          if (this.dataset.value === "") {
            triggerText.style.color = "var(--color-ink-muted-48)";
          } else {
            triggerText.style.color = "var(--color-ink)";
          }

          optionsContainer.querySelectorAll(".custom-option").forEach(function (opt) {
            opt.classList.remove("selected");
          });
          this.classList.add("selected");

          select.selectedIndex = this.dataset.index;
          select.dispatchEvent(new Event("change", { bubbles: true }));

          wrapper.classList.remove("open");
        });

        optionsContainer.appendChild(customOption);
      });
    }

    populateOptions();
    wrapper.appendChild(optionsContainer);

    // 4. Masukin dropdown custom & sembunyikan select native
    select.parentNode.insertBefore(wrapper, select.nextSibling);
    select.classList.add("custom-select-hidden");

    // Sinkron perubahan dari select asli (kalo diubah sama JS lain)
    select.addEventListener("change", function () {
      var newSelectedOption = select.options[select.selectedIndex];
      triggerText.textContent = newSelectedOption ? newSelectedOption.text : "Select option";
      if (newSelectedOption && newSelectedOption.value === "") {
        triggerText.style.color = "var(--color-ink-muted-48)";
      } else {
        triggerText.style.color = "var(--color-ink)";
      }

      optionsContainer.querySelectorAll(".custom-option").forEach(function (opt) {
        if (parseInt(opt.dataset.index) === select.selectedIndex) {
          opt.classList.add("selected");
        } else {
          opt.classList.remove("selected");
        }
      });
    });

    // 5. Toggle buka/tutup dropdown
    trigger.addEventListener("click", function (e) {
      e.stopPropagation();
      document.querySelectorAll(".custom-select-wrapper.open").forEach(function (openWrapper) {
        if (openWrapper !== wrapper) {
          openWrapper.classList.remove("open");
        }
      });
      wrapper.classList.toggle("open");
    });
  }

  /**
   * Convert semua select yang eligible di halaman.
   */
  function convertAll() {
    document.querySelectorAll("select.form-control").forEach(convertSelect);
  }

  // Convert awal — jalan secepetnya
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", convertAll);
  } else {
    // DOM udah ready (e.g. script loaded dinamis)
    convertAll();
  }

  // MutationObserver — tangkep select elements yang ditambahin dinamis sama module scripts
  var observer = new MutationObserver(function (mutations) {
    mutations.forEach(function (mutation) {
      mutation.addedNodes.forEach(function (node) {
        if (node.nodeType !== Node.ELEMENT_NODE) return;

        // Node-nya sendiri adalah select
        if (node.tagName === "SELECT") {
          convertSelect(node);
        }

        // Node-nya berisi select-select
        node.querySelectorAll && node.querySelectorAll("select.form-control").forEach(convertSelect);
      });
    });
  });

  observer.observe(document.body, { childList: true, subtree: true });

  // Tutup dropdown pas klik di luar
  document.addEventListener("click", function () {
    document.querySelectorAll(".custom-select-wrapper.open").forEach(function (wrapper) {
      wrapper.classList.remove("open");
    });
  });
})();
