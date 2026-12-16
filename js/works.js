/*
 * Works section: category filter + project detail dialog.
 * Project texts (description, category) come from js/i18n.js.
 */
(function () {
  "use strict";

  var PROJECTS = {
    kagura: {
      title: "Kagura",
      url: "https://www.kagura.co.jp/",
      image: "./images/works/kagura.webp",
      category: "corporate",
      company: "SEEC Viet Nam",
      client: "client.japan",
      tech: ["HTML / Pug", "CSS / Sass", "JavaScript", "jQuery", "PHP"],
    },
    noukigu: {
      title: "Noukigu Hiroba",
      url: "https://noukigu-hiroba.co.jp/",
      image: "./images/works/noukigu.webp",
      category: "corporate",
      company: "SEEC Viet Nam",
      client: "client.japan",
      tech: ["HTML / Pug", "CSS / Sass", "JavaScript", "jQuery", "PHP"],
    },
    naver: {
      title: "Naver Expert",
      url: "https://expert.naver.com/",
      image: "./images/works/naver.webp",
      category: "webapp",
      company: "Aiara Corp",
      client: "client.korea",
      tech: ["ReactJS", "JavaScript", "CSS / Sass", "REST API"],
    },
    reqree: {
      title: "Reqree",
      url: "https://reqree-lp.com/",
      image: null,
      category: "landing",
      company: "SEEC Viet Nam",
      client: "client.japan",
      tech: ["HTML / Pug", "CSS / Sass", "JavaScript", "jQuery"],
    },
    marubeni: {
      title: "Marubeni Cloud ICT Solution",
      url: null, // site is offline
      image: null,
      category: "landing",
      company: "SEEC Viet Nam",
      client: "client.japan",
      tech: ["HTML / Pug", "CSS / Sass", "JavaScript", "jQuery"],
    },
  };

  var ROLE = "Frontend Developer";

  function t(key) {
    return window.I18N ? window.I18N.t(key) : key;
  }

  // ---------- Filter ----------
  var filterButtons = document.querySelectorAll(".works_filters [data-filter]");
  var cards = document.querySelectorAll(".works_card");

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var filter = btn.getAttribute("data-filter");
      filterButtons.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      cards.forEach(function (card) {
        var show =
          filter === "all" || card.getAttribute("data-category") === filter;
        card.hidden = !show;
      });
    });
  });

  // ---------- Dialog ----------
  var dialog = document.querySelector(".project_modal");
  if (!dialog) return;

  var media = dialog.querySelector(".project_modal_media");
  var cat = dialog.querySelector(".project_modal_cat");
  var title = dialog.querySelector(".project_modal_title");
  var desc = dialog.querySelector(".project_modal_desc");
  var techList = dialog.querySelector(".project_modal_tech");
  var link = dialog.querySelector(".project_modal_link");
  var offline = dialog.querySelector(".project_modal_offline");
  var field = function (name) {
    return dialog.querySelector('[data-field="' + name + '"]');
  };

  var currentId = null;
  var opener = null;

  function initials(text) {
    return text
      .split(" ")
      .map(function (w) {
        return w.charAt(0);
      })
      .slice(0, 2)
      .join("");
  }

  function render(id) {
    var p = PROJECTS[id];
    if (!p) return;

    media.innerHTML = "";
    if (p.image) {
      var img = document.createElement("img");
      img.src = p.image;
      img.alt = p.title;
      img.width = 800;
      img.height = 500;
      media.appendChild(img);
    } else {
      var ph = document.createElement("span");
      ph.className = "works_card_placeholder";
      ph.setAttribute("aria-hidden", "true");
      ph.textContent = initials(p.title);
      media.appendChild(ph);
    }

    cat.textContent = t("works.cat." + p.category);
    title.textContent = p.title;
    desc.textContent = t("works.desc." + id);
    field("company").textContent = p.company;
    field("role").textContent = ROLE;
    field("client").textContent = t(p.client);

    techList.innerHTML = "";
    p.tech.forEach(function (name) {
      var li = document.createElement("li");
      li.textContent = name;
      techList.appendChild(li);
    });

    if (p.url) {
      link.href = p.url;
      link.hidden = false;
      offline.hidden = true;
    } else {
      link.removeAttribute("href");
      link.hidden = true;
      offline.hidden = false;
    }
  }

  function open(id, trigger) {
    currentId = id;
    opener = trigger || null;
    render(id);
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    document.body.classList.add("has-modal");
  }

  function close() {
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  }

  dialog.addEventListener("close", function () {
    currentId = null;
    document.body.classList.remove("has-modal");
    if (opener) opener.focus();
  });

  dialog
    .querySelector(".project_modal_close")
    .addEventListener("click", close);

  // Click on the backdrop closes the dialog
  dialog.addEventListener("click", function (e) {
    if (e.target === dialog) close();
  });

  document.querySelectorAll(".works_card_open").forEach(function (btn) {
    btn.addEventListener("click", function () {
      open(btn.getAttribute("data-project"), btn);
    });
  });

  if (window.I18N) {
    window.I18N.onChange(function () {
      if (currentId) render(currentId);
    });
  }
})();
