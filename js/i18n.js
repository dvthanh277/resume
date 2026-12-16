/*
 * Simple two-language support (English / Vietnamese).
 *
 * Mark-up:
 *   data-i18n="key"              -> replaces innerHTML
 *   data-i18n-placeholder="key"  -> replaces the placeholder attribute
 *   data-i18n-aria="key"         -> replaces the aria-label attribute
 *
 * English is the default and is also written directly in the HTML,
 * so the page works without JavaScript and for search engines.
 */
(function () {
  "use strict";

  var STORAGE_KEY = "lang";
  var DEFAULT_LANG = "en";

  var dict = {
    en: {
      "meta.title": "Do Van Thanh – Frontend Developer",
      "meta.thanksTitle": "Thank you – Do Van Thanh",
      skip: "Skip to content",
      "lang.label": "Language",
      "menu.open": "Open menu",
      "menu.close": "Close menu",
      backTop: "Back to top",
      "theme.toDark": "Switch to dark mode",
      "theme.toLight": "Switch to light mode",

      "nav.home": "Home",
      "nav.about": "About me",
      "nav.experience": "Experience",
      "nav.skills": "Skills",
      "nav.works": "Works",
      "nav.contact": "Contact",

      "home.title":
        'Hi,<span class="title_style">My name is <br />DO VAN THANH</span>',
      "home.iam": "I'm a",
      "home.typing": ["Frontend Developer.", "Freelance Developer."],
      "home.thanks": "Thank you for visiting my profile.",
      "home.link": "A little about me",
      "home.scroll": "Scroll to About me",

      "about.title": "About me",
      "about.hello": "Hello!",
      "about.text":
        'I’m Do Van Thanh, <span id="old">30</span> years old, living in Vung Tau, Vietnam. I graduated in Information Technology from Ba Ria - Vung Tau University. I’m a Frontend Developer with over <span id="years-ex">8</span> years of experience building websites and apps — from landing pages to large projects — mostly with HTML, CSS, JavaScript and ReactJS.',
      "about.download": "Download CV",

      "exp.title": "Experience",
      "exp.present": "Present",
      "exp.ongoing": "Ongoing",
      "exp.aiara1":
        "Developed websites and mobile apps for Korean clients, turning Zeplin, Figma and Photoshop designs into interfaces with HTML, CSS/Sass, JavaScript, ReactJS and React Native.",
      "exp.aiara2":
        "Integrated APIs to load and update data and power features across the websites and apps.",
      "exp.hut1":
        "Built and maintained internal websites and software for Hutchison Ports.",
      "exp.hut2":
        "Integrated APIs and built user interfaces with AngularJS, HTML, CSS/Sass, jQuery and Bootstrap.",
      "exp.hut3": "Supported users, shipped updates and fixed bugs.",
      "exp.seec1":
        "Built landing pages for Japanese clients from Photoshop (PSD) designs using HTML/Pug, CSS/Sass, JavaScript/jQuery and PHP.",
      "exp.seec2": "Updated site images and content based on client requests.",
      "exp.free1": "Build websites from clients’ designs and requirements.",
      "exp.education": "Education",
      "exp.university": "Ba Ria - Vung Tau University",
      "exp.major": "Information Technology",

      "skills.title": "Skills",
      "skills.backend": "Backend basics",
      "skills.tools": "Tools",
      "skills.language": "Language",
      "skills.english": "English – reading &amp; writing technical documents",
      "skills.personal": "Personal",
      "skills.p1": "Honest, friendly and sociable",
      "skills.p2": "Careful and focused at work",
      "skills.p3":
        "Proactively learns the skills needed for current and future projects",

      "works.title": "Works",
      "works.filter": "Filter projects",
      "works.all": "All",
      "works.cat.landing": "Landing page",
      "works.cat.corporate": "Corporate",
      "works.cat.webapp": "Web app",
      "works.more": "View details",
      "works.desc.kagura":
        "Website for Kagura, a Japanese furniture maker – product catalogue, showroom list, catalogue requests and visit booking.",
      "works.desc.noukigu":
        "Website for Noukigu Hiroba, a Japanese service that buys used farm machinery, with quick price quotes via LINE.",
      "works.desc.naver":
        "Naver Expert – a Korean platform where users book paid consultations with experts in many fields.",
      "works.desc.reqree":
        "Landing page for a Japanese client, built from a Photoshop design.",
      "works.desc.marubeni":
        "Landing page introducing a cloud & ICT solution service for a Japanese client.",
      "client.japan": "Japan",
      "client.korea": "Korea",
      "modal.close": "Close",
      "modal.company": "Company",
      "modal.role": "Role",
      "modal.client": "Client",
      "modal.visit": "Visit website",
      "modal.offline": "This website is no longer online.",

      "contact.title": "Contact",
      "contact.call": "Call me",
      "contact.email": "Email me",
      "contact.visit": "Visit me",
      "contact.address": "Ba Ria - Vung Tau, Viet Nam",
      "form.email": "Email",
      "form.name": "Name",
      "form.message": "Your Message",
      "form.send": "Send message",
      "form.sending": "Sending...",
      "form.success":
        "Thanks! Your message has been sent. I’ll get back to you soon.",
      "form.error":
        "Sorry, the message could not be sent. Please try again or email me directly.",

      "thanks.title":
        'Hi,<span class="title_style">Thanks for <br />submitting!</span>',
      "thanks.text": "Your message has been sent successfully.",
      "thanks.back": "Go back",
    },

    vi: {
      "meta.title": "Đỗ Văn Thành – Frontend Developer",
      "meta.thanksTitle": "Cảm ơn bạn – Đỗ Văn Thành",
      skip: "Chuyển đến nội dung",
      "lang.label": "Ngôn ngữ",
      "menu.open": "Mở menu",
      "menu.close": "Đóng menu",
      backTop: "Lên đầu trang",
      "theme.toDark": "Chuyển sang giao diện tối",
      "theme.toLight": "Chuyển sang giao diện sáng",

      "nav.home": "Trang chủ",
      "nav.about": "Giới thiệu",
      "nav.experience": "Kinh nghiệm",
      "nav.skills": "Kỹ năng",
      "nav.works": "Dự án",
      "nav.contact": "Liên hệ",

      "home.title":
        'Xin chào,<span class="title_style">Mình là <br />ĐỖ VĂN THÀNH</span>',
      "home.iam": "Mình là",
      "home.typing": ["Frontend Developer.", "Freelancer."],
      "home.thanks": "Cảm ơn bạn đã ghé thăm trang của mình.",
      "home.link": "Đôi chút về mình",
      "home.scroll": "Cuộn xuống phần Giới thiệu",

      "about.title": "Giới thiệu",
      "about.hello": "Xin chào!",
      "about.text":
        'Mình là Đỗ Văn Thành, <span id="old">30</span> tuổi, sống tại Vũng Tàu, Việt Nam. Mình tốt nghiệp ngành Công nghệ Thông tin tại Trường Đại học Bà Rịa - Vũng Tàu. Hiện mình là Frontend Developer với hơn <span id="years-ex">8</span> năm kinh nghiệm xây dựng website và ứng dụng — từ landing page đến các dự án lớn — chủ yếu với HTML, CSS, JavaScript và ReactJS.',
      "about.download": "Tải CV",

      "exp.title": "Kinh nghiệm",
      "exp.present": "Hiện tại",
      "exp.ongoing": "Đang làm",
      "exp.aiara1":
        "Phát triển website và ứng dụng di động cho khách hàng Hàn Quốc, chuyển thiết kế Zeplin, Figma, Photoshop thành giao diện với HTML, CSS/Sass, JavaScript, ReactJS và React Native.",
      "exp.aiara2":
        "Tích hợp API để tải, cập nhật dữ liệu và xây dựng các tính năng cho website và ứng dụng.",
      "exp.hut1":
        "Xây dựng và bảo trì website, phần mềm nội bộ cho Hutchison Ports.",
      "exp.hut2":
        "Tích hợp API và xây dựng giao diện người dùng với AngularJS, HTML, CSS/Sass, jQuery và Bootstrap.",
      "exp.hut3": "Hỗ trợ người dùng, cập nhật tính năng và sửa lỗi.",
      "exp.seec1":
        "Xây dựng landing page cho khách hàng Nhật Bản từ thiết kế Photoshop (PSD) với HTML/Pug, CSS/Sass, JavaScript/jQuery và PHP.",
      "exp.seec2":
        "Cập nhật hình ảnh và nội dung website theo yêu cầu của khách hàng.",
      "exp.free1": "Xây dựng website theo thiết kế và yêu cầu của khách hàng.",
      "exp.education": "Học vấn",
      "exp.university": "Trường Đại học Bà Rịa - Vũng Tàu",
      "exp.major": "Công nghệ Thông tin",

      "skills.title": "Kỹ năng",
      "skills.backend": "Backend cơ bản",
      "skills.tools": "Công cụ",
      "skills.language": "Ngoại ngữ",
      "skills.english": "Tiếng Anh – đọc &amp; viết tài liệu kỹ thuật",
      "skills.personal": "Cá nhân",
      "skills.p1": "Trung thực, thân thiện, hòa đồng",
      "skills.p2": "Cẩn thận, tập trung trong công việc",
      "skills.p3":
        "Chủ động học hỏi các kỹ năng cần thiết cho dự án hiện tại và tương lai",

      "works.title": "Dự án",
      "works.filter": "Lọc dự án",
      "works.all": "Tất cả",
      "works.cat.landing": "Landing page",
      "works.cat.corporate": "Doanh nghiệp",
      "works.cat.webapp": "Web app",
      "works.more": "Xem chi tiết",
      "works.desc.kagura":
        "Website cho Kagura, hãng nội thất Nhật Bản – danh mục sản phẩm, danh sách showroom, đăng ký nhận catalogue và đặt lịch tham quan.",
      "works.desc.noukigu":
        "Website cho Noukigu Hiroba, dịch vụ thu mua máy nông nghiệp cũ tại Nhật Bản, báo giá nhanh qua LINE.",
      "works.desc.naver":
        "Naver Expert – nền tảng của Hàn Quốc giúp người dùng đặt lịch tư vấn trả phí với chuyên gia ở nhiều lĩnh vực.",
      "works.desc.reqree":
        "Landing page cho khách hàng Nhật Bản, dựng từ thiết kế Photoshop.",
      "works.desc.marubeni":
        "Landing page giới thiệu dịch vụ giải pháp cloud & ICT cho khách hàng Nhật Bản.",
      "client.japan": "Nhật Bản",
      "client.korea": "Hàn Quốc",
      "modal.close": "Đóng",
      "modal.company": "Công ty",
      "modal.role": "Vai trò",
      "modal.client": "Khách hàng",
      "modal.visit": "Xem website",
      "modal.offline": "Website này hiện không còn hoạt động.",

      "contact.title": "Liên hệ",
      "contact.call": "Gọi cho mình",
      "contact.email": "Email cho mình",
      "contact.visit": "Địa chỉ",
      "contact.address": "Bà Rịa - Vũng Tàu, Việt Nam",
      "form.email": "Email",
      "form.name": "Họ tên",
      "form.message": "Lời nhắn của bạn",
      "form.send": "Gửi tin nhắn",
      "form.sending": "Đang gửi...",
      "form.success":
        "Cảm ơn bạn! Tin nhắn đã được gửi, mình sẽ phản hồi sớm.",
      "form.error":
        "Xin lỗi, chưa gửi được tin nhắn. Bạn thử lại hoặc email trực tiếp cho mình nhé.",

      "thanks.title":
        'Xin chào,<span class="title_style">Cảm ơn bạn <br />đã gửi tin!</span>',
      "thanks.text": "Tin nhắn của bạn đã được gửi thành công.",
      "thanks.back": "Quay lại",
    },
  };

  var listeners = [];
  var current = DEFAULT_LANG;

  function readSaved() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      return dict[saved] ? saved : DEFAULT_LANG;
    } catch (e) {
      return DEFAULT_LANG;
    }
  }

  function t(key) {
    var table = dict[current] || dict[DEFAULT_LANG];
    return key in table ? table[key] : dict[DEFAULT_LANG][key];
  }

  function apply(lang) {
    current = dict[lang] ? lang : DEFAULT_LANG;
    try {
      localStorage.setItem(STORAGE_KEY, current);
    } catch (e) {
      /* storage unavailable: language just won't be remembered */
    }

    document.documentElement.lang = current;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = t(el.getAttribute("data-i18n"));
      if (typeof value === "string") el.innerHTML = value;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });

    var titleKey = document.body.getAttribute("data-i18n-title");
    if (titleKey) document.title = t(titleKey);

    document.querySelectorAll(".lang_switch [data-lang]").forEach(function (btn) {
      btn.setAttribute(
        "aria-pressed",
        String(btn.getAttribute("data-lang") === current)
      );
    });

    listeners.forEach(function (fn) {
      fn(current);
    });
  }

  window.I18N = {
    t: t,
    apply: apply,
    get lang() {
      return current;
    },
    onChange: function (fn) {
      listeners.push(fn);
    },
    init: function () {
      document.querySelectorAll(".lang_switch [data-lang]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          apply(btn.getAttribute("data-lang"));
        });
      });
      apply(readSaved());
    },
  };
})();
