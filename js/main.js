(function () {
  "use strict";

  var BIRTH_DATE = new Date(1996, 6, 27); // 27/07/1996
  var CAREER_START = new Date(2018, 11, 1); // 12/2018

  function fullYearsSince(date) {
    var now = new Date();
    var years = now.getFullYear() - date.getFullYear();
    var beforeAnniversary =
      now.getMonth() < date.getMonth() ||
      (now.getMonth() === date.getMonth() && now.getDate() < date.getDate());
    return beforeAnniversary ? years - 1 : years;
  }

  function setText(selector, value) {
    document.querySelectorAll(selector).forEach(function (el) {
      el.textContent = value;
    });
  }

  var reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  var i18n = window.I18N;
  function t(key, fallback) {
    return i18n ? i18n.t(key) : fallback;
  }

  // Dynamic numbers (re-run after a language switch rewrites the text)
  function fillNumbers() {
    setText("#old", fullYearsSince(BIRTH_DATE));
    setText("#years-ex", fullYearsSince(CAREER_START));
    setText(".current-year", new Date().getFullYear());
  }

  // Mobile menu
  var header = document.getElementById("header");
  var toggle = document.querySelector(".header_toggle");

  function setMenu(open) {
    if (!header || !toggle) return;
    header.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute(
      "aria-label",
      open ? t("menu.close", "Close menu") : t("menu.open", "Open menu")
    );
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      setMenu(!header.classList.contains("is-open"));
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenu(false);
    });
  }

  document.querySelectorAll(".header_menu a").forEach(function (link) {
    link.addEventListener("click", function () {
      setMenu(false);
    });
  });

  // Highlight the menu item of the section in view
  var menuLinks = Array.prototype.slice.call(
    document.querySelectorAll(".header_menu a")
  );
  var sections = menuLinks
    .map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);

  function setActive(id) {
    menuLinks.forEach(function (link) {
      var isActive = link.getAttribute("href") === "#" + id;
      link.classList.toggle("active", isActive);
      if (isActive) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  var backToTop = document.querySelector(".back_to_top");
  var ticking = false;

  function onScroll() {
    ticking = false;
    var scrollY = window.scrollY;
    var probe = scrollY + window.innerHeight * 0.35;
    var current = sections[0];

    sections.forEach(function (section) {
      if (section.offsetTop <= probe) current = section;
    });
    // At the very bottom the last section may never reach the probe line
    if (
      window.innerHeight + scrollY >=
      document.documentElement.scrollHeight - 2
    ) {
      current = sections[sections.length - 1];
    }
    if (current) setActive(current.id);

    if (backToTop) {
      backToTop.classList.toggle("is-visible", scrollY > window.innerHeight);
    }
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(onScroll);
      }
    },
    { passive: true }
  );
  onScroll();

  // Contact form: send with fetch (FormSubmit AJAX endpoint) and show the
  // result inline. Without fetch it falls back to a normal POST + thanks.html.
  var form = document.querySelector(".contact_form");
  if (form && window.fetch && window.FormData) {
    var button = form.querySelector("button[type=submit]");
    var status = form.querySelector(".form_status");
    var ajaxUrl = form.action.replace("formsubmit.co/", "formsubmit.co/ajax/");

    var showStatus = function (type) {
      if (!status) return;
      status.hidden = false;
      status.className = "form_status is-" + type;
      status.setAttribute("data-i18n", "form." + type);
      status.textContent = t("form." + type, "");
    };

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (button.disabled) return;

      button.disabled = true;
      button.textContent = t("form.sending", "Sending...");
      if (status) status.hidden = true;

      var data = {};
      new FormData(form).forEach(function (value, key) {
        if (key !== "_next") data[key] = value;
      });

      fetch(ajaxUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      })
        .then(function (res) {
          return res.json().then(function (json) {
            if (!res.ok || String(json.success) !== "true") throw new Error();
          });
        })
        .then(function () {
          form.reset();
          showStatus("success");
        })
        .catch(function () {
          showStatus("error");
        })
        .then(function () {
          button.disabled = false;
          button.textContent = t("form.send", "Send message");
        });
    });
  }

  // Third-party libraries (loaded with defer, before this file)
  if (window.AOS) {
    window.AOS.init({ duration: 800, once: true, disable: reduceMotion });
  }

  // Typing effect, restarted with the right phrases on language change
  var typing = document.getElementById("text_typing");
  var typeIt = null;

  function startTyping() {
    if (!typing) return;
    var phrases = t("home.typing", ["Frontend Developer.", "Freelance Developer."]);

    if (typeIt) {
      typeIt.destroy();
      typeIt = null;
    }
    typing.textContent = phrases[0];
    if (!window.TypeIt || reduceMotion) return;

    typing.textContent = "";
    typeIt = new window.TypeIt(typing, { speed: 120, loop: true });
    phrases.forEach(function (phrase, i) {
      if (i > 0) typeIt.delete(null, { delay: 85 });
      typeIt.type(phrase, { delay: 750 });
    });
    typeIt.go();
  }

  // Theme (initial value is set by the inline script in <head>)
  var themeToggle = document.querySelector(".theme_toggle");
  var root = document.documentElement;

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function updateThemeLabel() {
    if (!themeToggle) return;
    themeToggle.setAttribute(
      "aria-label",
      currentTheme() === "dark"
        ? t("theme.toLight", "Switch to light mode")
        : t("theme.toDark", "Switch to dark mode")
    );
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {
        /* not remembered */
      }
      updateThemeLabel();
    });
  }

  // Follow the system setting until the visitor picks a theme
  var darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
  var onSystemTheme = function (e) {
    var saved = null;
    try {
      saved = localStorage.getItem("theme");
    } catch (err) {
      /* ignore */
    }
    if (saved) return;
    root.setAttribute("data-theme", e.matches ? "dark" : "light");
    updateThemeLabel();
  };
  if (darkQuery.addEventListener) darkQuery.addEventListener("change", onSystemTheme);

  // Language
  if (i18n) {
    i18n.onChange(function () {
      fillNumbers();
      startTyping();
      updateThemeLabel();
      setMenu(header ? header.classList.contains("is-open") : false);
    });
    i18n.init(); // applies the saved language and triggers the handler above
  } else {
    fillNumbers();
    startTyping();
  }
})();
