/* main.js — interaksi website Sei Sapi Ngana. Data diambil dari data.js */
"use strict";

document.documentElement.classList.add("js-ready");

/* ---------- Konstanta Ikon SVG ---------- */
const IKON_WA =
  '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.8 14.2c-.2.7-1.4 1.3-1.9 1.3-.5.1-1.1.1-1.8-.1a15 15 0 0 1-5.8-4.9c-.6-.8-1.3-1.9-1.3-3s.6-1.6.8-1.9c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .5l-.4.6c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2 1.1 1 2 1.3 2.3 1.4.3.1.5.1.6-.1l.9-1.1c.2-.2.4-.2.6-.1l1.8.9c.2.1.4.2.4.3.1.2.1.8-.1 1.4Z"/></svg>';

const IKON_ZOOM =
  '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M11 8v6M8 11h6"/></svg>';

const IKON_PANAH_ATAS =
  '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>';

/* ---------- Fungsi Bantu ---------- */
function buatTautanWA(pesan) {
  return "https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(pesan);
}

function pesanMenu(m) {
  return (
    "Halo Sei Sapi Ngana, saya tertarik untuk memesan menu " +
    m.nama +
    " (varian sambal " +
    m.varian +
    "). Mohon informasi lebih lanjut mengenai pemesanan dan harganya."
  );
}

const PESAN_CATERING =
  "Halo Sei Sapi Ngana, saya ingin menanyakan pemesanan nasi kotak dalam jumlah banyak untuk acara/kantor " +
  "(pilihan sambal: Black Pepper, Matah, Balado, atau Cabai Hijau). Mohon informasi ketersediaan dan pemesanannya.";

function teksHarga(m) {
  return m.harga ? "Rp " + m.harga.toLocaleString("id-ID") : "Hubungi kami untuk informasi harga";
}

function urlPetaEmbed() {
  return (
    SITE.petaEmbedUrl ||
    "https://www.google.com/maps?q=" + encodeURIComponent(SITE.alamat) + "&output=embed"
  );
}

function urlPetaBuka() {
  return (
    SITE.petaBukaUrl ||
    "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(SITE.alamat)
  );
}

/* ---------- Scroll Reveal & Stagger ---------- */
const prefersReducedMotion = () =>
  window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let revealObserver = null;

function applyStaggerDelays(root = document) {
  root.querySelectorAll("[data-stagger]").forEach((container) => {
    const step = Number(container.dataset.stagger) || 85;
    Array.from(container.children).forEach((child, index) => {
      if (!child.hasAttribute("data-reveal")) {
        child.setAttribute("data-reveal", "");
      }
      child.style.setProperty("--reveal-delay", Math.min(index * step, 420) + "ms");
    });
  });
}

function observeReveals(root = document) {
  applyStaggerDelays(root);
  const targets = root.querySelectorAll("[data-reveal]:not(.is-revealed)");
  if (!targets.length) return;

  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-revealed"));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px 20px 0px" }
    );
  }

  targets.forEach((el) => revealObserver.observe(el));
}

/* ---------- Header, Footer & Back-to-Top ---------- */
function renderLayout() {
  const halaman = document.body.dataset.page;
  const navItems = [
    ["beranda", "index.html", "Beranda"],
    ["menu", "menu.html", "Menu"],
    ["galeri", "galeri.html", "Galeri"],
    ["lokasi", "lokasi.html", "Lokasi & Kontak"]
  ];

  const nav = navItems
    .map(
      ([id, href, label]) =>
        '<a href="' +
        href +
        '"' +
        (id === halaman ? ' class="aktif" aria-current="page"' : "") +
        ">" +
        label +
        "</a>"
    )
    .join("");

  const headerEl = document.getElementById("site-header");
  if (headerEl) {
    headerEl.innerHTML =
      '<div class="container header-inner">' +
      '<a class="brand" href="index.html" aria-label="Sei Sapi Ngana, kembali ke beranda">' +
      '<span class="brand-logo-wrap"><img src="assets/logo/logo.webp" alt="Logo Sei Sapi Ngana" width="44" height="44"></span>' +
      '<span class="brand-text"><span class="brand-name">Se\'i Sapi Ngana</span><span class="brand-sub">Khas Kupang · Sejak 2021</span></span></a>' +
      '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-utama" aria-label="Buka menu navigasi">' +
      "<span></span><span></span><span></span></button>" +
      '<div class="nav-backdrop" aria-hidden="true"></div>' +
      '<nav id="nav-utama" class="nav" aria-label="Navigasi utama">' +
      nav +
      '<div class="nav-cta-wrap"><a class="btn btn-wa btn-kecil" data-wa href="#" target="_blank" rel="noopener">' +
      IKON_WA +
      "Pesan via WhatsApp</a></div></nav></div>";
  }

  const footerEl = document.getElementById("site-footer");
  if (footerEl) {
    footerEl.innerHTML =
      '<div class="container footer-grid">' +
      '<div><div class="footer-brand"><img src="assets/logo/logo.webp" alt="Logo Sei Sapi Ngana" width="48" height="48">' +
      '<div><h2 class="footer-judul">Se\'i Sapi Ngana</h2><span class="footer-tagline">Nasi Kotak Siap Saji · Sejak Februari 2021</span></div></div>' +
      "<p>Nasi kotak siap saji berisi nasi, sayur, dan daging se'i sapi dengan empat pilihan sambal khas: black pepper, matah, balado, dan cabai hijau.</p></div>" +
      '<div><h2 class="footer-judul">Navigasi</h2><ul class="daftar-polos">' +
      navItems.map((n) => '<li><a href="' + n[1] + '">' + n[2] + "</a></li>").join("") +
      "</ul></div>" +
      '<div><h2 class="footer-judul">Kontak & Lokasi</h2><ul class="daftar-polos">' +
      '<li><a data-wa href="#" target="_blank" rel="noopener">WhatsApp: ' +
      SITE.whatsappTampil +
      "</a></li>" +
      '<li><a href="' +
      SITE.instagramUrl +
      '" target="_blank" rel="noopener">Instagram: ' +
      SITE.instagramAkun +
      "</a></li>" +
      '<li><a href="mailto:' +
      SITE.email +
      '">Email: ' +
      SITE.email +
      "</a></li>" +
      "<li>" +
      SITE.alamat +
      "</li></ul></div></div>" +
      '<div class="container footer-bawah"><span>© ' +
      new Date().getFullYear() +
      " Sei Sapi Ngana. Hak cipta dilindungi.</span><span>Pemesanan langsung via WhatsApp tanpa biaya layanan platform.</span></div>";
  }

  // Mobile drawer interaksi
  const tombol = document.querySelector(".nav-toggle");
  const menuNav = document.getElementById("nav-utama");
  const backdrop = document.querySelector(".nav-backdrop");

  if (tombol && menuNav && backdrop) {
    function setMenuState(buka) {
      menuNav.classList.toggle("terbuka", buka);
      backdrop.classList.toggle("terbuka", buka);
      tombol.setAttribute("aria-expanded", String(buka));
      tombol.setAttribute("aria-label", buka ? "Tutup menu navigasi" : "Buka menu navigasi");
    }

    tombol.addEventListener("click", () => {
      const sedangBuka = menuNav.classList.contains("terbuka");
      setMenuState(!sedangBuka);
    });

    backdrop.addEventListener("click", () => setMenuState(false));

    menuNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuState(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menuNav.classList.contains("terbuka")) {
        setMenuState(false);
        tombol.focus();
      }
    });
  }

  // Tombol Back-to-Top
  if (!document.querySelector(".back-to-top")) {
    const backBtn = document.createElement("button");
    backBtn.type = "button";
    backBtn.className = "back-to-top";
    backBtn.setAttribute("aria-label", "Kembali ke atas");
    backBtn.innerHTML = IKON_PANAH_ATAS;
    backBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? "auto" : "smooth"
      });
    });
    document.body.appendChild(backBtn);
  }
}

/* ---------- Scroll Effects: Sticky Header, Back-to-Top & Parallax ---------- */
function setupScrollEffects() {
  const headerEl = document.getElementById("site-header");
  const backBtn = document.querySelector(".back-to-top");
  const parallaxItems = document.querySelectorAll("[data-parallax]");
  let ticking = false;

  function updateOnScroll() {
    const y = window.scrollY || window.pageYOffset;

    if (headerEl) {
      headerEl.classList.toggle("is-scrolled", y > 24);
    }
    if (backBtn) {
      backBtn.classList.toggle("is-visible", y > 380);
    }

    if (parallaxItems.length && !prefersReducedMotion() && window.innerWidth >= 900) {
      const clampedY = Math.min(y, 700);
      parallaxItems.forEach((el) => {
        const speed = Number(el.dataset.parallax) || 0.04;
        el.style.transform = "translate3d(0, " + (clampedY * speed).toFixed(1) + "px, 0)";
      });
    } else {
      parallaxItems.forEach((el) => {
        el.style.transform = "";
      });
    }

    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateOnScroll);
        ticking = true;
      }
    },
    { passive: true }
  );

  updateOnScroll();
  observeReveals(document);
}

/* ---------- Tautan WhatsApp ---------- */
function pasangTautanWA() {
  document.querySelectorAll("[data-wa]").forEach((el) => {
    el.href = buatTautanWA(SITE.pesanUmum);
    el.target = "_blank";
    el.rel = "noopener";
    if (el.classList.contains("btn") && !el.querySelector("svg")) {
      el.insertAdjacentHTML("afterbegin", IKON_WA);
    }
  });

  document.querySelectorAll("[data-wa-catering]").forEach((el) => {
    el.href = buatTautanWA(PESAN_CATERING);
    el.target = "_blank";
    el.rel = "noopener";
    if (el.classList.contains("btn") && !el.querySelector("svg")) {
      el.insertAdjacentHTML("afterbegin", IKON_WA);
    }
  });

  document.querySelectorAll("[data-wa-menu]").forEach((el) => {
    const m = MENU.find((x) => x.id === Number(el.dataset.waMenu));
    if (m) {
      el.href = buatTautanWA(pesanMenu(m));
      el.target = "_blank";
      el.rel = "noopener";
    }
  });
}

const IKON_KAMERA =
  '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>';

/* ---------- Kartu Menu ---------- */
function mediaMenuHtml(m, isModal) {
  if (m.foto) {
    return (
      '<img src="' +
      m.foto +
      '" alt="' +
      m.nama +
      '"' +
      (isModal ? "" : ' loading="lazy" width="266" height="287"') +
      ">"
    );
  }
  return (
    '<div class="media-placeholder' +
    (isModal ? " media-placeholder--modal" : "") +
    '" role="img" aria-label="Foto varian ' +
    m.varian +
    ' belum tersedia">' +
    '<div class="media-placeholder-crest">' +
    '<img src="assets/logo/logo.webp" alt="" width="56" height="56">' +
    "</div>" +
    '<span class="media-placeholder-label">Foto Varian Segera Hadir</span>' +
    '<span class="media-placeholder-sub">Sambal ' +
    m.varian +
    "</span></div>"
  );
}

function kartuMenu(m, denganDetail) {
  return (
    '<article class="kartu-menu" data-reveal>' +
    '<div class="kartu-media">' +
    mediaMenuHtml(m, false) +
    '<span class="chip">Sambal ' +
    m.varian +
    "</span></div>" +
    '<div class="kartu-isi">' +
    "<h3>" +
    m.nama +
    "</h3>" +
    "<p>" +
    m.deskripsi +
    "</p>" +
    '<div class="kartu-komposisi" aria-label="Isi paket">' +
    '<span class="tag-mini">Nasi Putih</span>' +
    '<span class="tag-mini">Tumis Daun Singkong</span>' +
    '<span class="tag-mini">Daging Se\'i Sapi</span></div>' +
    '<p class="harga' +
    (m.harga ? "" : " harga-belum") +
    '">' +
    teksHarga(m) +
    "</p>" +
    '<div class="aksi' +
    (denganDetail ? "" : " aksi-tunggal") +
    '">' +
    (denganDetail
      ? '<button type="button" class="btn btn-garis" data-detail="' +
        m.id +
        '">Lihat Detail</button>'
      : "") +
    '<a class="btn btn-wa" data-wa-menu="' +
    m.id +
    '" href="#">' +
    IKON_WA +
    "Pesan via WhatsApp</a></div></div></article>"
  );
}

function renderMenu() {
  const el = document.getElementById("daftar-menu");
  if (!el) return;
  const denganDetail = el.dataset.detail === "ya";
  const data = el.dataset.batas ? MENU.slice(0, Number(el.dataset.batas)) : MENU;
  el.setAttribute("data-stagger", "95");
  el.innerHTML = data.map((m) => kartuMenu(m, denganDetail)).join("");
}

/* ---------- Modal Detail Menu ---------- */
function setupModal() {
  const dlg = document.getElementById("modal-detail");
  const daftarMenu = document.getElementById("daftar-menu");
  if (!dlg || !daftarMenu) return;

  daftarMenu.addEventListener("click", (e) => {
    const b = e.target.closest("[data-detail]");
    if (!b) return;
    const m = MENU.find((x) => x.id === Number(b.dataset.detail));
    if (!m) return;

    dlg.querySelector(".modal-isi").innerHTML =
      '<div class="modal-foto-wrap">' +
      mediaMenuHtml(m, true) +
      "</div>" +
      '<div class="modal-detail-body">' +
      '<span class="chip">Sambal ' +
      m.varian +
      "</span>" +
      '<h2 id="modal-judul">' +
      m.nama +
      "</h2>" +
      "<p>" +
      m.deskripsi +
      "</p>" +
      '<div class="kartu-komposisi">' +
      '<span class="tag-mini">Nasi Putih</span>' +
      '<span class="tag-mini">Tumis Daun Singkong</span>' +
      '<span class="tag-mini">Daging Se\'i Sapi</span>' +
      '<span class="tag-mini">Sambal ' +
      m.varian +
      "</span></div>" +
      '<p class="harga' +
      (m.harga ? "" : " harga-belum") +
      '">' +
      teksHarga(m) +
      "</p>" +
      '<a class="btn btn-wa" target="_blank" rel="noopener" href="' +
      buatTautanWA(pesanMenu(m)) +
      '">' +
      IKON_WA +
      "Pesan via WhatsApp</a></div>";

    dlg.showModal();
  });

  dlg.querySelector(".modal-tutup").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) dlg.close();
  });
}

/* ---------- Galeri Editorial & Lightbox ---------- */
function renderGaleri() {
  const grid = document.getElementById("grid-galeri");
  const featuredWrap = document.getElementById("galeri-featured");
  if (!grid && !featuredWrap) return;

  const lightbox = document.getElementById("modal-lightbox");
  const dotsEl = document.getElementById("galeri-dots");

  // Daftar foto nyata yang dapat dibuka di Lightbox (tanpa slot placeholder)
  const lightboxItems = GALERI.filter((item) => !item.placeholder && item.foto);
  let activeLightboxIndex = 0;

  function indeksLightboxUntukFoto(fotoPath) {
    const idx = lightboxItems.findIndex((x) => x.foto === fotoPath);
    return idx >= 0 ? idx : 0;
  }

  function bukaLightbox(index) {
    if (!lightbox || !lightboxItems[index]) return;
    activeLightboxIndex = index;
    const item = lightboxItems[index];
    const imgEl = lightbox.querySelector("#lightbox-img");
    const kickerEl = lightbox.querySelector("#lightbox-kicker");
    const capEl = lightbox.querySelector("#lightbox-caption");
    const countEl = lightbox.querySelector("#lightbox-counter");

    imgEl.src = item.foto;
    imgEl.alt = item.keterangan || item.judul;
    if (kickerEl) kickerEl.textContent = item.kategori || "";
    capEl.textContent = item.judul + (item.keterangan ? " — " + item.keterangan : "");
    if (countEl) countEl.textContent = index + 1 + " / " + lightboxItems.length;

    if (!lightbox.open) {
      lightbox.showModal();
    }
  }

  // 1. Featured Documentation
  if (featuredWrap && typeof GALERI_SOROTAN !== "undefined") {
    featuredWrap.setAttribute("data-stagger", "110");
    featuredWrap.innerHTML = GALERI_SOROTAN.map((item) => {
      const lbIndex = indeksLightboxUntukFoto(item.foto);
      return (
        '<article class="featured-card featured-card--' +
        (item.orientasi || "square") +
        '" data-reveal>' +
        '<button type="button" class="featured-media-btn" data-lightbox-idx="' +
        lbIndex +
        '" aria-label="Perbesar foto: ' +
        item.judul +
        '">' +
        '<img src="' +
        item.foto +
        '" alt="' +
        (item.alt || item.judul) +
        '" loading="lazy">' +
        '<span class="foto-zoom-hint" aria-hidden="true">' +
        IKON_ZOOM +
        "</span></button>" +
        '<div class="featured-caption">' +
        '<span class="featured-kategori">' +
        item.kategori +
        "</span>" +
        "<h3>" +
        item.judul +
        "</h3>" +
        "<p>" +
        item.deskripsi +
        "</p></div></article>"
      );
    }).join("");

    featuredWrap.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-lightbox-idx]");
      if (!btn) return;
      bukaLightbox(Number(btn.dataset.lightboxIdx));
    });
    observeReveals(featuredWrap);
  }

  // 2. Editorial Gallery Grid + Mobile Horizontal Scroll-Snap
  if (grid) {
    grid.setAttribute("data-stagger", "75");
    grid.innerHTML = GALERI.map((item, idx) => {
      const posisiClass = item.posisi ? " galeri-tile--" + item.posisi : "";
      if (item.placeholder || !item.foto) {
        return (
          '<article class="galeri-tile galeri-tile--slot' +
          posisiClass +
          '" data-tile-index="' +
          idx +
          '" data-reveal>' +
          '<div class="galeri-slot-inner">' +
          '<span class="galeri-slot-icon" aria-hidden="true">' +
          IKON_KAMERA +
          "</span>" +
          '<span class="galeri-tile-kicker">' +
          item.kategori +
          "</span>" +
          "<h3>" +
          item.judul +
          "</h3>" +
          "<p>" +
          item.keterangan +
          "</p>" +
          '<span class="galeri-slot-status">Siap diisi foto dokumentasi</span>' +
          "</div></article>"
        );
      }

      const lbIndex = indeksLightboxUntukFoto(item.foto);
      return (
        '<figure class="galeri-tile' +
        posisiClass +
        '" data-tile-index="' +
        idx +
        '" data-reveal>' +
        '<button type="button" class="galeri-tile-btn" data-lightbox-idx="' +
        lbIndex +
        '" aria-label="Perbesar foto: ' +
        item.judul +
        '">' +
        '<img src="' +
        item.foto +
        '" alt="' +
        item.keterangan +
        '" loading="lazy">' +
        '<span class="foto-zoom-hint" aria-hidden="true">' +
        IKON_ZOOM +
        "</span>" +
        '<figcaption class="galeri-tile-caption">' +
        '<span class="galeri-tile-kicker">' +
        item.kategori +
        "</span>" +
        '<strong class="galeri-tile-title">' +
        item.judul +
        "</strong>" +
        '<span class="galeri-tile-desc">' +
        item.keterangan +
        "</span></figcaption></button></figure>"
      );
    }).join("");

    grid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-lightbox-idx]");
      if (!btn) return;
      bukaLightbox(Number(btn.dataset.lightboxIdx));
    });

    observeReveals(grid);

    // Indikator titik untuk mode geser horizontal di smartphone
    if (dotsEl) {
      dotsEl.innerHTML = GALERI.map(
        (_, i) =>
          '<button type="button" class="galeri-dot' +
          (i === 0 ? " is-active" : "") +
          '" data-dot-index="' +
          i +
          '" aria-label="Geser ke dokumentasi ' +
          (i + 1) +
          '"></button>'
      ).join("");

      const tiles = Array.from(grid.querySelectorAll(".galeri-tile"));
      const dots = Array.from(dotsEl.querySelectorAll(".galeri-dot"));
      let scrollRaf = null;

      function updateActiveDot() {
        scrollRaf = null;
        if (!tiles.length) return;
        const gridRect = grid.getBoundingClientRect();
        const centerX = gridRect.left + gridRect.width / 2;
        let closestIdx = 0;
        let minDist = Infinity;

        tiles.forEach((tile, idx) => {
          const rect = tile.getBoundingClientRect();
          const tileCenter = rect.left + rect.width / 2;
          const dist = Math.abs(tileCenter - centerX);
          if (dist < minDist) {
            minDist = dist;
            closestIdx = idx;
          }
        });

        dots.forEach((dot, idx) => {
          dot.classList.toggle("is-active", idx === closestIdx);
        });
      }

      grid.addEventListener(
        "scroll",
        () => {
          if (!scrollRaf) {
            scrollRaf = window.requestAnimationFrame(updateActiveDot);
          }
        },
        { passive: true }
      );

      dotsEl.addEventListener("click", (e) => {
        const dot = e.target.closest("[data-dot-index]");
        if (!dot) return;
        const idx = Number(dot.dataset.dotIndex);
        const targetTile = tiles[idx];
        if (targetTile) {
          targetTile.scrollIntoView({
            behavior: prefersReducedMotion() ? "auto" : "smooth",
            inline: "center",
            block: "nearest"
          });
        }
      });
    }
  }

  // 3. Lightbox Controls
  if (lightbox) {
    lightbox.querySelector(".modal-tutup").addEventListener("click", () => lightbox.close());
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) lightbox.close();
    });
    lightbox.querySelector("[data-lb-prev]").addEventListener("click", () => {
      bukaLightbox((activeLightboxIndex - 1 + lightboxItems.length) % lightboxItems.length);
    });
    lightbox.querySelector("[data-lb-next]").addEventListener("click", () => {
      bukaLightbox((activeLightboxIndex + 1) % lightboxItems.length);
    });
    lightbox.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        bukaLightbox((activeLightboxIndex - 1 + lightboxItems.length) % lightboxItems.length);
      } else if (e.key === "ArrowRight") {
        bukaLightbox((activeLightboxIndex + 1) % lightboxItems.length);
      }
    });
  }
}

/* ---------- Halaman Lokasi ---------- */
function setupLokasi() {
  const peta = document.getElementById("peta");
  if (!peta) return;

  peta.src = urlPetaEmbed();
  document.querySelectorAll("[data-alamat]").forEach((e) => (e.textContent = SITE.alamat));
  document.querySelectorAll("[data-peta]").forEach((a) => {
    a.href = urlPetaBuka();
    a.target = "_blank";
    a.rel = "noopener";
  });
  document.querySelectorAll("[data-ig]").forEach((a) => {
    a.href = SITE.instagramUrl;
    a.target = "_blank";
    a.rel = "noopener";
  });
  document.querySelectorAll("[data-email]").forEach((a) => {
    a.href = "mailto:" + SITE.email;
    a.textContent = SITE.email;
  });
  document.querySelectorAll("[data-nomor]").forEach((e) => {
    e.textContent = SITE.whatsappTampil;
  });

  const btnSalin = document.querySelector("[data-salin-alamat]");
  if (btnSalin && navigator.clipboard) {
    btnSalin.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(SITE.alamat);
        const teksAsal = btnSalin.textContent;
        btnSalin.textContent = "Alamat tersalin!";
        window.setTimeout(() => {
          btnSalin.textContent = teksAsal;
        }, 2000);
      } catch (_) {
        // Fallback diam bila clipboard diblokir browser
      }
    });
  }
}

/* ---------- Inisialisasi ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderLayout();
  renderMenu();
  setupModal();
  renderGaleri();
  setupLokasi();
  pasangTautanWA();
  setupScrollEffects();
});