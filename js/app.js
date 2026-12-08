// Ganti nomor WhatsApp tim ekspor Anda di sini (format internasional tanpa +)
const EXPORT_WHATSAPP_NUMBER = "6281234567890";

const coffeeLots = [{
        id: "GYO-G1-WH",
        name: "Aceh Gayo Grade 1 Specialty",
        nameAr: "أتشيه جايو درجة أولى مختصة",
        type: "Arabica",
        origin: "Aceh Gayo",
        regionDetail: "Bener Meriah & Central Aceh, Sumatra",
        process: "Wet-Hulled (Giling Basah)",
        altitude: "1,400 – 1,650 masl",
        variety: "Timtim, Ateng Super, Bourbon",
        screen: "Screen 16–18 (95% min)",
        moisture: "11.5% max",
        defects: "Max 4 defects / 300g",
        scaScore: 85.5,
        fobPrice: 6.45,
        port: "FOB Belawan",
        harvest: "Main Crop (Oct – Mar)",
        notes: ["Dark Chocolate", "Cedar Spice", "Brown Sugar", "Heavy Body"],
        menaFit: "Ideal for Arabic Qahwa blends & rich milk-based espresso."
    },
    {
        id: "MND-G1-TP",
        name: "Mandailing Grade 1 Triple Picked",
        nameAr: "ماندايلينج درجة أولى فرز ثلاثي",
        type: "Arabica",
        origin: "Mandailing",
        regionDetail: "Mandailing Natal, North Sumatra",
        process: "Wet-Hulled (Giling Basah)",
        altitude: "1,300 – 1,550 masl",
        variety: "Sigarar Utang, Typica",
        screen: "Screen 17–18",
        moisture: "11.6% max",
        defects: "Max 3 defects / 300g",
        scaScore: 86.0,
        fobPrice: 6.80,
        port: "FOB Belawan",
        harvest: "Year-Round (Peak Nov – Apr)",
        notes: ["Herbal Earth", "Molasses", "Toasted Almond", "Low Acidity"],
        menaFit: "High demand in Saudi & UAE specialty roasteries for low-acid dark/medium roasts."
    },
    {
        id: "GYO-NAT-SP",
        name: "Gayo Wine / Anaerobic Natural",
        nameAr: "جايو ناتشورال مجفف لاهوائي",
        type: "Arabica",
        origin: "Aceh Gayo",
        regionDetail: "Pegasing, Takengon, Aceh",
        process: "Natural",
        altitude: "1,500 – 1,700 masl",
        variety: "Ateng Super, Abyssinia",
        screen: "Screen 16–18",
        moisture: "11.2% max",
        defects: "Max 2 defects / 300g",
        scaScore: 87.75,
        fobPrice: 8.90,
        port: "FOB Belawan",
        harvest: "Micro-Lot Release",
        notes: ["Ripe Jackfruit", "Cacao Nibs", "Dried Fig", "Syrupy Finish"],
        menaFit: "Top seller for V60 filter menus in Dubai, Riyadh, and Doha cafes."
    },
    {
        id: "LPG-RB-FR",
        name: "Lampung Fine Robusta Natural",
        nameAr: "روبوستا لامبونج فاخر مجفف",
        type: "Robusta",
        origin: "Lampung",
        regionDetail: "West Lampung & Tanggamus, Sumatra",
        process: "Natural",
        altitude: "800 – 1,100 masl",
        variety: "BP 42, Tugusari",
        screen: "Screen 16–18",
        moisture: "11.8% max",
        defects: "Max 8 defects / 300g",
        scaScore: 82.5,
        fobPrice: 4.55,
        port: "FOB Panjang",
        harvest: "May – Sep",
        notes: ["Roasted Hazelnut", "Bittersweet Cocoa", "Thick Crema", "Clean Finish"],
        menaFit: "Engineered for commercial espresso crema & Turkish coffee blends."
    },
    {
        id: "SDK-RB-G1",
        name: "Sidikalang Robusta Grade 1 EK1",
        nameAr: "روبوستا سيديكالانج درجة أولى",
        type: "Robusta",
        origin: "Sidikalang",
        regionDetail: "Dairi Regency, North Sumatra",
        process: "Full Washed",
        altitude: "950 – 1,250 masl",
        variety: "Local Sidikalang Robusta",
        screen: "Screen 15–17",
        moisture: "11.8% max",
        defects: "Max 11 defects / 300g (EK1)",
        scaScore: 81.0,
        fobPrice: 4.30,
        port: "FOB Belawan",
        harvest: "Apr – Aug",
        notes: ["Caramel Malt", "Dark Cocoa", "Bold Body", "Zero Ashiness"],
        menaFit: "Consistent bulk container supply for industrial roasters across GCC."
    },
    {
        id: "TRJ-HNY-SP",
        name: "Toraja Sapan Honey Process",
        nameAr: "توراجا سابان معالجة عسلية",
        type: "Arabica",
        origin: "Toraja",
        regionDetail: "North Toraja, South Sulawesi",
        process: "Honey",
        altitude: "1,500 – 1,800 masl",
        variety: "S795 (Jember), Typica",
        screen: "Screen 16–18",
        moisture: "11.4% max",
        defects: "Max 3 defects / 300g",
        scaScore: 86.75,
        fobPrice: 7.40,
        port: "FOB Makassar",
        harvest: "May – Oct",
        notes: ["Mandarin Orange", "Palm Sugar", "Floral Honey", "Silky Body"],
        menaFit: "Balanced sweetness suited for omni-roast specialty programs."
    }
];

const i18n = {
    en: {
        topCompliance: "Halal BPJPH Certified • SFDA & SASO Ready • GrainPro 60kg Export Standard",
        navCatalog: "Green Bean Catalog",
        navLogistics: "MENA Logistics & Compliance",
        navRfq: "Request Quote / Sample",
        navCta: "Request Quote",
        heroBadge: "DIRECT INDONESIAN ORIGIN EXPORTER • GCC & MENA SUPPLY",
        heroTitle: "Specialty & Commercial Indonesian Green Coffee Beans for Middle East Roasteries",
        heroDesc: "Traceable single-origin Arabica and Fine Robusta sourced directly from Sumatra, Sulawesi, and Java. Prepared with strict moisture control (<12%), GrainPro hermetic liners, and complete GCC customs documentation.",
        heroBtnCatalog: "Explore Current Crop Catalog",
        heroBtnSample: "Order 500g Roaster Sample",
        metricFcl: "20ft FCL Container Load",
        metricMoisture: "Export Moisture Standard",
        metricTransit: "Transit to Jebel Ali / Jeddah",
        shipCardTitle: "GCC & Middle East Shipping Schedule",
        catalogTitle: "Export Green Coffee Catalog",
        catalogSubtitle: "Filter by species, Indonesian origin region, processing method, or cupping profile.",
        filterAll: "All Lots",
        compTitle: "Middle East Export Standards & Packaging",
        compSub: "Built for GCC customs clearance and high-ambient temperature transit.",
        rfqTitle: "Request FOB / CIF Quotation or Green Sample",
        rfqSub: "Select a lot from the catalog or fill out your target specifications below.",
        btnGenerateRfq: "Generate Pro-Forma Inquiry & Send via WhatsApp",
        sumTitle: "Live Inquiry Summary",
        sumDesc: "Your inquiry details update automatically below and can be sent directly to our export desk."
    },
    ar: {
        topCompliance: "شهادة حلال معتمدة • متوافق مع هيئة الغذاء والدواء السعودية • تعبئة GrainPro 60 كجم",
        navCatalog: "كتالوج البن الأخضر",
        navLogistics: "الشحن والامتثال للشرق الأوسط",
        navRfq: "طلب عرض سعر / عينة",
        navCta: "اطلب عرض سعر",
        heroBadge: "مُصدِّر مباشر من إندونيسيا • توريد لدول الخليج والشرق الأوسط",
        heroTitle: "حبوب البن الإندونيسي الأخضر المختص والتجاري لمحامص الشرق الأوسط",
        heroDesc: "بن أرابيكا مختص وروبوستا فاخر قابل للتتبع مباشرة من سومطرة وسولاويزي وجاوة، مع ضبط صارم للرطوبة (<12%) وأكياس GrainPro وجميع مستندات التخليص الجمركي لدول الخليج.",
        heroBtnCatalog: "تصفح كتالوج المحصول الحالي",
        heroBtnSample: "اطلب عينة تحميص 500 جم",
        metricFcl: "حمولة حاوية 20 قدم",
        metricMoisture: "معيار الرطوبة للتصدير",
        metricTransit: "مدة الشحن إلى جبل علي وجدة",
        shipCardTitle: "جدول الشحن البحري إلى دول الخليج",
        catalogTitle: "كتالوج حبوب البن الأخضر للتصدير",
        catalogSubtitle: "تصفية حسب السلالة، منطقة المنشأ في إندونيسيا، طريقة المعالجة، أو إيحاءات التذوق.",
        filterAll: "جميع المحاصيل",
        compTitle: "معايير التصدير والتعبئة للشرق الأوسط",
        compSub: "مجهزة لتسهيل التخليص الجمركي الخليجي والحفاظ على جودة البن أثناء الشحن.",
        rfqTitle: "طلب عرض سعر FOB / CIF أو عينة بن أخضر",
        rfqSub: "اختر المحصول المطلوب من الكتالوج أو أدخل مواصفاتك أدناه.",
        btnGenerateRfq: "إنشاء طلب عرض سعر وإرساله عبر واتساب",
        sumTitle: "ملخص الطلب المباشر",
        sumDesc: "يتم تحديث تفاصيل طلبك تلقائياً أدناه ويمكن إرسالها مباشرة إلى فريق التصدير."
    }
};

let currentLang = "en";
let activeType = "ALL";
let modalLotId = null;

const catalogGrid = document.getElementById("catalogGrid");
const resultCount = document.getElementById("resultCount");
const searchInput = document.getElementById("searchInput");
const originFilter = document.getElementById("originFilter");
const processFilter = document.getElementById("processFilter");
const sortFilter = document.getElementById("sortFilter");
const selectedLotSelect = document.getElementById("selectedLot");

function populateLotSelect() {
    selectedLotSelect.innerHTML = coffeeLots.map(lot =>
        `<option value="${lot.id}">${lot.name} (${lot.port} — $${lot.fobPrice.toFixed(2)}/kg)</option>`
    ).join("");
}

function renderCatalog() {
    const query = searchInput.value.trim().toLowerCase();
    const origin = originFilter.value;
    const process = processFilter.value;
    const sortBy = sortFilter.value;

    const filtered = coffeeLots.filter(lot => {
        const matchType = activeType === "ALL" || lot.type === activeType;
        const matchOrigin = origin === "ALL" || lot.origin === origin;
        const matchProcess = process === "ALL" || lot.process === process;
        const searchable = `${lot.name} ${lot.nameAr} ${lot.origin} ${lot.variety} ${lot.notes.join(" ")}`.toLowerCase();
        const matchQuery = !query || searchable.includes(query);
        return matchType && matchOrigin && matchProcess && matchQuery;
    });

    if (sortBy === "score-desc") filtered.sort((a, b) => b.scaScore - a.scaScore);
    if (sortBy === "price-asc") filtered.sort((a, b) => a.fobPrice - b.fobPrice);
    if (sortBy === "price-desc") filtered.sort((a, b) => b.fobPrice - a.fobPrice);

    resultCount.textContent = currentLang === "en" ?
        `Showing ${filtered.length} Export Lots` :
        `عرض ${filtered.length} محاصيل متاحة للتصدير`;

    if (filtered.length === 0) {
        catalogGrid.innerHTML = `<p style="grid-column: 1/-1; color: var(--text-secondary);">No matching coffee lots found. Try resetting your filters.</p>`;
        return;
    }

    catalogGrid.innerHTML = filtered.map(lot => {
                const displayName = currentLang === "ar" ? lot.nameAr : lot.name;
                const badgeClass = lot.type === "Arabica" ? "badge-arabica" : "badge-robusta";
                return `
      <article class="coffee-card">
        <div class="card-banner">
          <div class="card-badges">
            <span class="badge ${badgeClass}">${lot.type} • ${lot.process}</span>
            <span class="sca-pill">SCA ${lot.scaScore}</span>
          </div>
          <div class="card-origin-tag">📍 ${lot.regionDetail}</div>
        </div>
        <div class="card-body">
          <h3 class="card-title">${displayName}</h3>
          <div class="notes-list">
            ${lot.notes.map(n => `<span class="note-chip">${n}</span>`).join("")}
          </div>
          <div class="spec-mini">
            <div><span>Altitude</span><strong>${lot.altitude}</strong></div>
            <div><span>Moisture / Screen</span><strong>${lot.moisture} • ${lot.screen.split(" ")[1]}</strong></div>
          </div>
          <div class="card-footer">
            <div class="price-box">
              <small>${lot.port} (Indicative)</small>
              <strong>$${lot.fobPrice.toFixed(2)} / kg</strong>
            </div>
            <div class="card-btns">
              <button class="btn-outline" type="button" onclick="openSpecModal('${lot.id}')">Specs</button>
              <button class="btn-primary" type="button" onclick="selectLotForRfq('${lot.id}')">Quote</button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

window.openSpecModal = function(lotId) {
  const lot = coffeeLots.find(item => item.id === lotId);
  if (!lot) return;
  modalLotId = lot.id;

  document.getElementById("modalBadge").textContent = `${lot.type} • Lot ID: ${lot.id}`;
  document.getElementById("modalTitle").textContent = currentLang === "ar" ? lot.nameAr : lot.name;
  document.getElementById("modalOrigin").textContent = lot.regionDetail;

  document.getElementById("modalTable").innerHTML = `
    <tr><td>Process Method</td><td><strong>${lot.process}</strong></td></tr>
    <tr><td>Botanical Variety</td><td>${lot.variety}</td></tr>
    <tr><td>Altitude</td><td>${lot.altitude}</td></tr>
    <tr><td>Screen Size</td><td>${lot.screen}</td></tr>
    <tr><td>Moisture Content</td><td>${lot.moisture}</td></tr>
    <tr><td>Defect Tolerance</td><td>${lot.defects}</td></tr>
    <tr><td>Cupping Score (SCA)</td><td><strong>${lot.scaScore} pts</strong></td></tr>
    <tr><td>Tasting Notes</td><td>${lot.notes.join(", ")}</td></tr>
    <tr><td>Packaging</td><td>60 kg Jute Bag + GrainPro Hermetic Liner</td></tr>
    <tr><td>Indicative Price</td><td><strong>$${lot.fobPrice.toFixed(2)} / kg (${lot.port})</strong></td></tr>
    <tr><td>MENA Market Fit</td><td>${lot.menaFit}</td></tr>
  `;

  document.getElementById("specModal").classList.add("open");
};

window.selectLotForRfq = function(lotId) {
  selectedLotSelect.value = lotId;
  updateRfqSummary();
  document.getElementById("specModal").classList.remove("open");
  document.getElementById("rfq").scrollIntoView({ behavior: "smooth" });
};

document.getElementById("modalSelectLotBtn").addEventListener("click", () => {
  if (modalLotId) selectLotForRfq(modalLotId);
});

document.getElementById("closeModal").addEventListener("click", () => {
  document.getElementById("specModal").classList.remove("open");
});

document.getElementById("specModal").addEventListener("click", (e) => {
  if (e.target.id === "specModal") e.target.classList.remove("open");
});

document.querySelectorAll("#typeTabs .tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#typeTabs .tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeType = btn.dataset.type;
    renderCatalog();
  });
});

[searchInput, originFilter, processFilter, sortFilter].forEach(el => {
  el.addEventListener("input", renderCatalog);
  el.addEventListener("change", renderCatalog);
});

function buildInquiryText() {
  const company = document.getElementById("companyName").value.trim() || "[Company Name]";
  const contact = document.getElementById("contactPerson").value.trim() || "[Contact Person]";
  const destPort = document.getElementById("destPort").value;
  const lotObj = coffeeLots.find(l => l.id === selectedLotSelect.value) || coffeeLots[0];
  const incoterm = document.getElementById("incoterm").value;
  const volume = document.getElementById("volume").value;
  const notes = document.getElementById("extraNotes").value.trim() || "Standard GCC Export Docs (Halal BPJPH, COO, Phyto, COA) + GrainPro";

  return [
    "INDONESIAN GREEN COFFEE EXPORT INQUIRY",
    `• Company: ${company}`,
    `• Buyer: ${contact}`,
    `• Destination: ${destPort}`,
    `• Coffee Lot: ${lotObj.name} (${lotObj.id})`,
    `• Indicative Base: $${lotObj.fobPrice.toFixed(2)}/kg (${lotObj.port})`,
    `• Trade Term: ${incoterm}`,
    `• Volume: ${volume}`,
    `• Notes: ${notes}`
  ].join("\n");
}

function updateRfqSummary() {
  const text = buildInquiryText();
  document.getElementById("summaryPreview").textContent = text;
  const waUrl = `https://wa.me/${EXPORT_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  document.getElementById("waDirectBtn").href = waUrl;
}

document.getElementById("rfqForm").addEventListener("input", updateRfqSummary);
document.getElementById("rfqForm").addEventListener("change", updateRfqSummary);

document.getElementById("rfqForm").addEventListener("submit", (e) => {
  e.preventDefault();
  updateRfqSummary();
  const waUrl = `https://wa.me/${EXPORT_WHATSAPP_NUMBER}?text=${encodeURIComponent(buildInquiryText())}`;
  window.open(waUrl, "_blank", "noopener");
});

document.getElementById("langToggle").addEventListener("click", () => {
  currentLang = currentLang === "en" ? "ar" : "en";
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
  document.getElementById("langToggle").textContent = currentLang === "en" ? "العربية (AR)" : "English (EN)";

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (i18n[currentLang][key]) {
      el.textContent = i18n[currentLang][key];
    }
  });

  renderCatalog();
});

populateLotSelect();
renderCatalog();
updateRfqSummary();