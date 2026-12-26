/* =========================
   সহজে পরিবর্তনের জায়গা
   ১) নিচের ছবি বদলালে Welcome পেজের ব্যাকগ্রাউন্ড বদলাবে।
   ২) সার্ভিস/পণ্য/গ্যালারির ছবি ও লেখা এখানেই বদলাতে পারবেন।
   ========================= */

const backgroundPhotos = [
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1900&q=85",
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1900&q=85",
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1900&q=85",
  "https://images.unsplash.com/photo-1523726491678-bf852e717f6a?auto=format&fit=crop&w=1900&q=85"
];

const services = [
  { title:"প্রিন্টিং ও ফটোকপি", description:"কালার ও সাদা-কালো প্রিন্ট, ফটোকপি এবং প্রয়োজনীয় ডকুমেন্ট সেবা।", image:"https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=900&q=80" },
  { title:"কম্পিউটার সেবা", description:"কম্পিউটার টাইপিং, অনলাইন আবেদন, ই-মেইল ও প্রয়োজনীয় ডিজিটাল কাজ।", image:"https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80" },
  { title:"শিক্ষা উপকরণ", description:"শিক্ষার্থীদের প্রয়োজনীয় খাতা, কলম ও শিক্ষা সামগ্রী।", image:"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80" }
];

const products = [
  { title:"কম্পিউটার এক্সেসরিজ", description:"কিবোর্ড, মাউস ও প্রয়োজনীয় কম্পিউটার সামগ্রী।", image:"https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80" },
  { title:"অডিও এক্সেসরিজ", description:"হেডফোন, স্পিকার ও অন্যান্য এক্সেসরিজ।", image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80" },
  { title:"স্টেশনারি", description:"খাতা, কলম ও দৈনন্দিন শিক্ষা উপকরণ।", image:"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80" }
];

const galleryPhotos = [
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80"
];

/* নিচের অংশ সাধারণত পরিবর্তন করার প্রয়োজন নেই */
const $ = (selector) => document.querySelector(selector);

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
    </article>`).join("");
}

renderCards("#serviceGrid", services);
renderCards("#productGrid", products);

const gallery = $("#galleryGrid");
if (gallery) {
  gallery.innerHTML = galleryPhotos.map((photo, index) =>
    `<img loading="lazy" src="${photo}" alt="Shohag Computer gallery ${index + 1}">`
  ).join("");
}

$("#year").textContent = new Date().getFullYear();

/* Welcome background auto slideshow */
let currentSlide = 0;
const heroBg = $("#heroBg");
const heroDots = $("#heroDots");

function showSlide(index) {
  currentSlide = index;
  heroBg.style.backgroundImage = `url("${backgroundPhotos[index]}")`;
  heroDots.querySelectorAll("button").forEach((button, i) => {
    button.classList.toggle("active", i === index);
  });
}

backgroundPhotos.forEach((photo, index) => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.setAttribute("aria-label", `Show background image ${index + 1}`);
  dot.addEventListener("click", () => showSlide(index));
  heroDots.appendChild(dot);
});
showSlide(0);
setInterval(() => showSlide((currentSlide + 1) % backgroundPhotos.length), 5000);

/* বাংলা / English button */
let currentLanguage = "bn";
$("#langBtn").addEventListener("click", () => {
  currentLanguage = currentLanguage === "bn" ? "en" : "bn";
  document.documentElement.lang = currentLanguage;
  document.querySelectorAll("[data-bn][data-en]").forEach(element => {
    element.textContent = element.dataset[currentLanguage];
  });
  $("#langBtn").textContent = currentLanguage === "bn" ? "EN" : "বাংলা";
});

/* Mobile menu */
$("#menuBtn").addEventListener("click", () => $("#mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(link => {
  link.addEventListener("click", () => $("#mainNav").classList.remove("open"));
});
