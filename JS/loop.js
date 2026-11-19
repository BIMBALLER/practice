// 1. Scroll Slide-In / Ease-In Animation
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && revealElements.length > 0) {
  const scrollObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((el) => scrollObserver.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add("show"));
}

// 2. Search and Category Filter
const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");
const cards = document.querySelectorAll(".card");
const sections = document.querySelectorAll(".topic-section");
const noResults = document.getElementById("noResults");

function filterContent() {
  const searchText = searchInput ? searchInput.value.toLowerCase().trim() : "";
  const selectedCategory = categorySelect ? categorySelect.value : "all";
  let visibleCards = 0;

  cards.forEach((card) => {
    const cardCategory = card.getAttribute("data-category");
    const cardText = card.textContent.toLowerCase();

    const matchesCategory =
      selectedCategory === "all" || cardCategory === selectedCategory;
    const matchesSearch = searchText === "" || cardText.includes(searchText);

    if (matchesCategory && matchesSearch) {
      card.style.display = "block";
      card.classList.add("show");
      visibleCards++;
    } else {
      card.style.display = "none";
    }
  });

  // Hide section headings if all cards inside that section are hidden
  sections.forEach((section) => {
    const hasVisibleCard = Array.from(section.querySelectorAll(".card")).some(
      (card) => card.style.display !== "none"
    );
    section.style.display = hasVisibleCard ? "block" : "none";
  });

  // Show message if nothing matches
  if (noResults) {
    noResults.style.display = visibleCards === 0 ? "block" : "none";
  }
}

if (searchInput) {
  searchInput.addEventListener("input", filterContent);
}

if (categorySelect) {
  categorySelect.addEventListener("change", filterContent);
}