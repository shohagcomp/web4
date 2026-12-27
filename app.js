
/* =========================
   SHO HAG COMPUTER
   সহজে পরিবর্তনের জায়গা
   ========================= */

// Welcome Background Photos
const backgroundPhotos = [
  "./1.jpeg",
  "./3.jpeg",
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1900&q=85",
  "https://images.unsplash.com/photo-1523726491678-bf852e717f6a?auto=format&fit=crop&w=1900&q=85"
];

// Services
const services = [
  {
    title: "প্রিন্টিং ও ফটোকপি",
    description: "কালার ও সাদা-কালো প্রিন্ট, ফটোকপি এবং প্রয়োজনীয় ডকুমেন্ট সেবা।",
    image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "কম্পিউটার সেবা",
    description: "কম্পিউটার টাইপিং, অনলাইন আবেদন, ই-মেইল ও প্রয়োজনীয় ডিজিটাল কাজ।",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "শিক্ষা উপকরণ",
    description: "শিক্ষার্থীদের প্রয়োজনীয় খাতা, কলম ও শিক্ষা সামগ্রী।",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80"
  }
];

// Gallery Photos
const galleryPhotos = [
  "./1.jpeg",
  "./3.jpeg",
  "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80"
];

/* =========================
   নিচের কোড পরিবর্তন করার দরকার নেই
   ========================= */

const $ = selector => document.querySelector(selector);

// Service Cards
function renderCards(selector, items) {
  const container = $(selector);
  if (!container) return;

  container.innerHTML = items.map(item => `
    <article class="info-card">
      <img loading="lazy" src="${item.image}" alt="${item.title}">
      <div class="card-copy">
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      </div>
    </article>
  `).join("");
}

renderCards("#serviceGrid", services);

// Gallery
const gallery = $("#galleryGrid");

if (gallery) {
  gallery.innerHTML = galleryPhotos.map((photo, index) => `
    <img loading="lazy"
         src="${photo}"
         alt="Shohag Computer Gallery ${index + 1}"
         onerror="this.style.display='none'">
  `).join("");
}

// Current Year
const year = $("#year");
if (year) {
  year.textContent = new Date().getFullYear();
}

// Welcome Background Slideshow
let currentSlide = 0;

const heroBg = $("#heroBg");
const heroDots = $("#heroDots");

function showSlide(index) {
  if (!heroBg) return;

  currentSlide = index;

  heroBg.style.backgroundImage =
    `url("${backgroundPhotos[index]}")`;

  if (heroDots) {
    heroDots.querySelectorAll("button").forEach((button, i) => {
      button.classList.toggle("active", i === index);
    });
  }
}

// Create Background Dots
if (heroDots) {
  heroDots.innerHTML = "";

  backgroundPhotos.forEach((photo, index) => {
    const dot = document.createElement("button");

    dot.type = "button";
    dot.setAttribute("aria-label", `Background ${index + 1}`);

    dot.addEventListener("click", () => {
      showSlide(index);
    });

    heroDots.appendChild(dot);
  });
}

// Start Slideshow
showSlide(0);

setInterval(() => {
  if (backgroundPhotos.length > 0) {
    showSlide((currentSlide + 1) % backgroundPhotos.length);
  }
}, 5000);

// Bengali / English Language
let currentLanguage = "bn";

const langBtn = $("#langBtn");

if (langBtn) {
  langBtn.addEventListener("click", () => {

    currentLanguage = currentLanguage === "bn" ? "en" : "bn";

    document.documentElement.lang = currentLanguage;

    document.querySelectorAll("[data-bn][data-en]").forEach(element => {
      element.textContent = element.dataset[currentLanguage];
    });

    langBtn.textContent =
      currentLanguage === "bn" ? "EN" : "বাংলা";
  });
}

// Mobile Menu
const menuBtn = $("#menuBtn");
const mainNav = $("#mainNav");

if (menuBtn && mainNav) {
  menuBtn.addEventListener("click", () => {
    mainNav.classList.toggle("open");
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
    });
  });
}
