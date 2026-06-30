// custom-dropdown.js — Converts native <select class="form-control"> into
// custom-styled dropdowns. Uses a MutationObserver so that select elements
// rendered dynamically by ES module scripts (which may run after the initial
// DOMContentLoaded sweep) are also converted.

(function () {
  "use strict";

  /**
   * Convert a single native <select> into a custom dropdown.
   * Skips selects that have already been converted.
   */
  function convertSelect(select) {
    // Already converted?
    if (select.dataset.customDropdown === "true") return;
    if (!select.classList.contains("form-control")) return;

    select.dataset.customDropdown = "true";

    // 1. Create custom wrapper
    var wrapper = document.createElement("div");
    wrapper.classList.add("custom-select-wrapper");

    if (select.style.width) {
      wrapper.style.width = select.style.width;
    }

    // 2. Create custom trigger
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

    // 3. Create custom options container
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

    // 4. Insert custom dropdown and hide native select
    select.parentNode.insertBefore(wrapper, select.nextSibling);
    select.classList.add("custom-select-hidden");

    // Sync changes from the original select (if changed by other JS)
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

    // 5. Toggle dropdown open/close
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
   * Convert all eligible selects on the page.
   */
  function convertAll() {
    document.querySelectorAll("select.form-control").forEach(convertSelect);
  }

  // Initial conversion — runs as soon as possible
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", convertAll);
  } else {
    // DOM already parsed (e.g. script loaded dynamically)
    convertAll();
  }

  // MutationObserver — catch select elements added dynamically by module scripts
  var observer = new MutationObserver(function (mutations) {
    mutations.forEach(function (mutation) {
      mutation.addedNodes.forEach(function (node) {
        if (node.nodeType !== Node.ELEMENT_NODE) return;

        // The node itself is a select
        if (node.tagName === "SELECT") {
          convertSelect(node);
        }

        // The node contains selects
        node.querySelectorAll && node.querySelectorAll("select.form-control").forEach(convertSelect);
      });
    });
  });

  observer.observe(document.body, { childList: true, subtree: true });

  // Close dropdown when clicking outside
  document.addEventListener("click", function () {
    document.querySelectorAll(".custom-select-wrapper.open").forEach(function (wrapper) {
      wrapper.classList.remove("open");
    });
  });
})();
