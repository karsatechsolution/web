/**
 * ============================================================================
 * KARSATECH SOLUTION - MAIN INTERACTIVE SCRIPT (VANILLA JS ES6+)
 * ============================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
    // 1. Inisialisasi Ikon Lucide
    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }

    // 2. Terapkan Konfigurasi dari config.js (dengan dukungan override localStorage jika ada)
    const config = getActiveConfig();
    applySiteConfiguration(config);

    // 3. Inisialisasi Semua Fitur Interaktif
    initNavigation();
    initCatalog(config);
    initGallery(config);
    initAccordion();
    initScrollEffects();
    initCurrentYear();
});

/**
 * Mengambil konfigurasi dari SITE_CONFIG dan menggabungkan jika ada custom setting di localStorage
 */
function getActiveConfig() {
    let mergedConfig = { ...SITE_CONFIG };
    try {
        const savedOverride = localStorage.getItem("karsatech_site_config");
        if (savedOverride) {
            const parsed = JSON.parse(savedOverride);
            mergedConfig = { ...mergedConfig, ...parsed };
        }
    } catch (error) {
        console.warn("Gagal membaca konfigurasi localStorage:", error);
    }
    return mergedConfig;
}

/**
 * Membuat URL WhatsApp yang valid berdasarkan nomor di config.js
 */
function buildWhatsAppUrl(number, message) {
    const cleanNumber = (number || "").replace(/[^0-9]/g, "");
    const encodedText = encodeURIComponent(message || "");
    if (cleanNumber) {
        return `https://wa.me/${cleanNumber}?text=${encodedText}`;
    }
    // Fallback jika nomor WhatsApp belum diisi di config.js
    return `https://api.whatsapp.com/send?text=${encodedText}`;
}

/**
 * Menerapkan identitas bisnis, link kontak, dan structured data ke DOM
 */
function applySiteConfiguration(config) {
    // Update elemen teks berdasar atribut data-config
    document.querySelectorAll('[data-config="businessName"]').forEach(el => {
        el.textContent = config.businessName;
    });
    document.querySelectorAll('[data-config="tagline"]').forEach(el => {
        el.textContent = config.tagline;
    });

    // Update tombol WhatsApp umum
    const generalWaUrl = buildWhatsAppUrl(config.whatsappNumber, config.defaultWhatsappMessage);
    document.querySelectorAll(".btn-wa-general").forEach(btn => {
        btn.href = generalWaUrl;
    });

    // Update tampilan nomor WhatsApp di bagian Kontak & Footer
    const displayWa = document.getElementById("displayWaNumber");
    const footerWa = document.getElementById("footerWaText");
    if (config.whatsappNumber && config.whatsappNumber.trim() !== "") {
        const formattedWa = `+${config.whatsappNumber.replace(/[^0-9]/g, "")}`;
        if (displayWa) displayWa.textContent = formattedWa;
        if (footerWa) footerWa.textContent = formattedWa;
    } else {
        if (displayWa) displayWa.textContent = "Hubungi via tombol WhatsApp (Atur nomor di config.js)";
        if (footerWa) footerWa.textContent = "WhatsApp (Atur di config.js)";
    }

    // Update Website
    const displayWebsite = document.getElementById("displayWebsite");
    const btnVisitWebsite = document.getElementById("btnVisitWebsite");
    const footerWebsiteLink = document.getElementById("footerWebsiteLink");
    if (config.websiteUrl) {
        if (displayWebsite) displayWebsite.textContent = config.websiteUrl;
        if (btnVisitWebsite) btnVisitWebsite.href = config.websiteUrl;
        if (footerWebsiteLink) {
            footerWebsiteLink.href = config.websiteUrl;
            footerWebsiteLink.textContent = config.websiteUrl.replace(/^https?:\/\//, "");
        }
    }

    // Update TikTok
    const displayTiktok = document.getElementById("displayTiktok");
    const btnVisitTiktok = document.getElementById("btnVisitTiktok");
    const footerTiktokLink = document.getElementById("footerTiktokLink");
    if (config.tiktokHandle) {
        if (displayTiktok) displayTiktok.textContent = config.tiktokHandle;
        if (footerTiktokLink) footerTiktokLink.textContent = config.tiktokHandle;
    }
    if (config.tiktokUrl) {
        if (btnVisitTiktok) btnVisitTiktok.href = config.tiktokUrl;
        if (footerTiktokLink) footerTiktokLink.href = config.tiktokUrl;
    }

    // Update Alamat & Google Maps
    const displayAddress = document.getElementById("displayAddress");
    const footerAddressText = document.getElementById("footerAddressText");
    const btnGoogleMaps = document.getElementById("btnGoogleMaps");

    if (displayAddress) displayAddress.textContent = config.address || "Area layanan belum diatur";
    if (footerAddressText) footerAddressText.textContent = config.address || "Area layanan belum diatur";

    if (btnGoogleMaps) {
        if (config.googleMapsUrl && config.googleMapsUrl.trim() !== "") {
            btnGoogleMaps.href = config.googleMapsUrl;
        } else {
            btnGoogleMaps.href = "#kontak";
            btnGoogleMaps.addEventListener("click", (e) => {
                if (!config.googleMapsUrl) {
                    e.preventDefault();
                    alert("Link Google Maps belum dikonfigurasi. Silakan isi googleMapsUrl pada file js/config.js.");
                }
            });
        }
    }

    // Update Schema.org JSON-LD untuk SEO LocalBusiness
    const schemaScript = document.getElementById("structuredData");
    if (schemaScript) {
        const schemaData = {
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": config.businessName,
            "description": "Jasa percetakan ID Card, kartu PVC custom, kartu pelajar, kartu member, kartu panitia event, kartu nama, dan kebutuhan percetakan lainnya.",
            "url": config.websiteUrl,
            "sameAs": [config.tiktokUrl].filter(Boolean)
        };
        if (config.whatsappNumber) {
            schemaData.telephone = `+${config.whatsappNumber.replace(/[^0-9]/g, "")}`;
        }
        if (config.address) {
            schemaData.address = {
                "@type": "PostalAddress",
                "streetAddress": config.address
            };
        }
        schemaScript.textContent = JSON.stringify(schemaData, null, 2);
    }
}

/**
 * Navigasi Mobile Hamburger & Active Link Highlight
 */
function initNavigation() {
    const hamburgerBtn = document.getElementById("hamburgerBtn");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".nav-link");

    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener("click", () => {
            const isOpen = navMenu.classList.toggle("open");
            hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
        });

        // Tutup menu saat link diklik di layar mobile
        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("open");
                hamburgerBtn.setAttribute("aria-expanded", "false");
            });
        });

        // Tutup menu saat klik di luar area navbar
        document.addEventListener("click", (e) => {
            if (!navMenu.contains(e.target) && !hamburgerBtn.contains(e.target)) {
                navMenu.classList.remove("open");
                hamburgerBtn.setAttribute("aria-expanded", "false");
            }
        });
    }
}

/**
 * Katalog Produk: Render Grid, Filter Kategori, Live Search, dan Modal Detail
 */
function initCatalog(config) {
    const productGrid = document.getElementById("productGrid");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const searchInput = document.getElementById("productSearchInput");
    const clearSearchBtn = document.getElementById("clearSearchBtn");
    const emptyState = document.getElementById("emptyProductState");
    const resetCatalogBtn = document.getElementById("resetCatalogBtn");

    // Elemen Modal Produk
    const modal = document.getElementById("productModal");
    const closeModalBtn = document.getElementById("closeProductModal");
    const modalImg = document.getElementById("modalProductImg");
    const modalCategory = document.getElementById("modalProductCategory");
    const modalTitle = document.getElementById("modalProductTitle");
    const modalPrice = document.getElementById("modalProductPrice");
    const modalDesc = document.getElementById("modalProductDesc");
    const modalSpecs = document.getElementById("modalProductSpecs");
    const modalWaBtn = document.getElementById("modalWaBtn");

    let activeCategory = "all";
    let searchQuery = "";

    function getProductWaLink(product) {
        const msg = `Halo ${config.businessName}, saya tertarik untuk memesan produk *${product.name}* (Kategori: ${product.category}). Mohon informasi harga dan detail pemesanannya.`;
        return buildWhatsAppUrl(config.whatsappNumber, msg);
    }

    function renderProducts() {
        if (!productGrid) return;

        const filtered = config.products.filter(item => {
            const matchesCategory = activeCategory === "all" || item.category === activeCategory;
            const q = searchQuery.toLowerCase().trim();
            const matchesSearch = !q ||
                item.name.toLowerCase().includes(q) ||
                item.category.toLowerCase().includes(q) ||
                item.shortDesc.toLowerCase().includes(q);
            return matchesCategory && matchesSearch;
        });

        productGrid.innerHTML = "";

        if (filtered.length === 0) {
            if (emptyState) emptyState.hidden = false;
            return;
        }

        if (emptyState) emptyState.hidden = true;

        filtered.forEach(product => {
            const displayPrice = product.price && product.price.trim() !== ""
                ? product.price
                : "Hubungi Kami untuk Harga";
            const waUrl = getProductWaLink(product);

            const card = document.createElement("article");
            card.className = "product-card";
            card.innerHTML = `
                <div class="product-thumb">
                    <img src="${product.image}" alt="${product.name} - ${config.businessName}" loading="lazy">
                    <span class="product-badge">${product.category}</span>
                </div>
                <div class="product-body">
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-short-desc">${product.shortDesc}</p>
                    <div class="product-price-tag">${displayPrice}</div>
                    <div class="product-actions">
                        <button type="button" class="btn btn-outline btn-detail" data-id="${product.id}">
                            Detail Produk
                        </button>
                        <a href="${waUrl}" class="btn btn-primary" target="_blank" rel="noopener noreferrer">
                            <i data-lucide="message-circle"></i>
                            <span>Pesan via WA</span>
                        </a>
                    </div>
                </div>
            `;
            productGrid.appendChild(card);
        });

        if (typeof lucide !== "undefined") {
            lucide.createIcons();
        }

        // Pasang event listener untuk tombol Detail Produk
        document.querySelectorAll(".btn-detail").forEach(btn => {
            btn.addEventListener("click", () => {
                const prodId = btn.getAttribute("data-id");
                const selectedProduct = config.products.find(p => p.id === prodId);
                if (selectedProduct) {
                    openProductModal(selectedProduct);
                }
            });
        });
    }

    function openProductModal(product) {
        if (!modal) return;
        modalImg.src = product.image;
        modalImg.alt = product.name;
        modalCategory.textContent = product.category;
        modalTitle.textContent = product.name;
        modalPrice.textContent = product.price && product.price.trim() !== ""
            ? product.price
            : "Hubungi Kami untuk Harga";
        modalDesc.textContent = product.fullDesc || product.shortDesc;

        modalSpecs.innerHTML = "";
        (product.specs || []).forEach(spec => {
            const li = document.createElement("li");
            li.textContent = spec;
            modalSpecs.appendChild(li);
        });

        modalWaBtn.href = getProductWaLink(product);
        modal.hidden = false;
        document.body.style.overflow = "hidden";
    }

    function closeModal() {
        if (!modal) return;
        modal.hidden = true;
        document.body.style.overflow = "";
    }

    // Filter Kategori Click
    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeCategory = btn.getAttribute("data-category");
            renderProducts();
        });
    });

    // Live Search Input
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            searchQuery = e.target.value;
            if (clearSearchBtn) {
                clearSearchBtn.hidden = searchQuery.length === 0;
            }
            renderProducts();
        });
    }

    if (clearSearchBtn) {
        clearSearchBtn.addEventListener("click", () => {
            searchInput.value = "";
            searchQuery = "";
            clearSearchBtn.hidden = true;
            searchInput.focus();
            renderProducts();
        });
    }

    if (resetCatalogBtn) {
        resetCatalogBtn.addEventListener("click", () => {
            searchInput.value = "";
            searchQuery = "";
            if (clearSearchBtn) clearSearchBtn.hidden = true;
            activeCategory = "all";
            filterButtons.forEach(b => {
                b.classList.toggle("active", b.getAttribute("data-category") === "all");
            });
            renderProducts();
        });
    }

    // Modal Close Events
    if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
    if (modal) {
        modal.addEventListener("click", (e) => {
            if (e.target === modal) closeModal();
        });
    }
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal && !modal.hidden) {
            closeModal();
        }
    });

    // Render awal
    renderProducts();
}

/**
 * Galeri Visual & Lightbox Interaktif
 */
function initGallery(config) {
    const galleryGrid = document.getElementById("galleryGrid");
    const lightbox = document.getElementById("galleryLightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const closeBtn = document.getElementById("closeLightbox");
    const prevBtn = document.getElementById("prevLightbox");
    const nextBtn = document.getElementById("nextLightbox");

    if (!galleryGrid || !config.gallery) return;

    let currentIndex = 0;

    config.gallery.forEach((item, index) => {
        const div = document.createElement("div");
        div.className = "gallery-item reveal";
        div.innerHTML = `
            <img src="${item.image}" alt="${item.title}" loading="lazy">
            <div class="gallery-zoom-icon">
                <i data-lucide="zoom-in"></i>
            </div>
            <div class="gallery-overlay">
                <span>${item.category}</span>
                <h4>${item.title}</h4>
            </div>
        `;
        div.addEventListener("click", () => openLightbox(index));
        galleryGrid.appendChild(div);
    });

    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }

    function openLightbox(index) {
        currentIndex = index;
        updateLightboxContent();
        lightbox.hidden = false;
        document.body.style.overflow = "hidden";
    }

    function updateLightboxContent() {
        const item = config.gallery[currentIndex];
        if (!item) return;
        lightboxImg.src = item.image;
        lightboxImg.alt = item.title;
        lightboxCaption.textContent = `${item.category} — ${item.title}`;
    }

    function closeLightbox() {
        lightbox.hidden = true;
        document.body.style.overflow = "";
    }

    function showPrev() {
        currentIndex = (currentIndex - 1 + config.gallery.length) % config.gallery.length;
        updateLightboxContent();
    }

    function showNext() {
        currentIndex = (currentIndex + 1) % config.gallery.length;
        updateLightboxContent();
    }

    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (prevBtn) prevBtn.addEventListener("click", showPrev);
    if (nextBtn) nextBtn.addEventListener("click", showNext);

    if (lightbox) {
        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox) closeLightbox();
        });
    }

    document.addEventListener("keydown", (e) => {
        if (!lightbox || lightbox.hidden) return;
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") showPrev();
        if (e.key === "ArrowRight") showNext();
    });
}

/**
 * FAQ Accordion Interaktif
 */
function initAccordion() {
    const accordionItems = document.querySelectorAll(".accordion-item");

    accordionItems.forEach(item => {
        const header = item.querySelector(".accordion-header");
        const body = item.querySelector(".accordion-body");

        header.addEventListener("click", () => {
            const isOpen = item.classList.contains("active");

            // Tutup item lain agar rapi
            accordionItems.forEach(other => {
                other.classList.remove("active");
                other.querySelector(".accordion-header").setAttribute("aria-expanded", "false");
                other.querySelector(".accordion-body").style.maxHeight = null;
            });

            if (!isOpen) {
                item.classList.add("active");
                header.setAttribute("aria-expanded", "true");
                body.style.maxHeight = body.scrollHeight + "px";
            }
        });
    });
}

/**
 * Sticky Header, Back to Top, dan Scroll Reveal Animation
 */
function initScrollEffects() {
    const header = document.getElementById("header");
    const backToTopBtn = document.getElementById("backToTopBtn");
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {
        const scrollY = window.scrollY;

        // Sticky shadow header
        if (header) {
            header.classList.toggle("scrolled", scrollY > 20);
        }

        // Back to top button visibility
        if (backToTopBtn) {
            backToTopBtn.classList.toggle("visible", scrollY > 450);
        }

        // Highlight menu navigasi sesuai posisi scroll
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 110;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute("id");

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.toggle("active", link.getAttribute("href") === `#${sectionId}`);
                });
            }
        });
    }, { passive: true });

    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // Intersection Observer untuk animasi elemen masuk viewport
    const revealElements = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealElements.forEach(el => observer.observe(el));
    } else {
        revealElements.forEach(el => el.classList.add("active"));
    }
}

/**
 * Tahun Copyright Otomatis
 */
function initCurrentYear() {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
}
