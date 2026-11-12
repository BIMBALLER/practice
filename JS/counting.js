// 1. Number Counter Animation on Website Load
document.addEventListener("DOMContentLoaded", () => {
    const counters = document.querySelectorAll(".counter");
    const duration = 2000;

    counters.forEach(counter => {
        const target = +counter.getAttribute("data-target");
        const startTime = performance.now();

        const updateCounter = (currentTime) => {
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / duration, 1);
            
            // Ease-out effect so numbers decelerate smoothly near the target
            const easeOutProgress = 1 - Math.pow(1 - progress, 3);
            const currentCount = Math.floor(easeOutProgress * target);

            counter.innerText = currentCount;

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                counter.innerText = target;
            }
        };

        requestAnimationFrame(updateCounter);
    });
});

// Loader hiders for iframe elements
function hideHeroLoader() {
    const loader = document.getElementById("heroLoader");
    if (loader) loader.style.display = "none";
}

function hideModalLoader() {
    const loader = document.getElementById("iframeLoader");
    if (loader) loader.style.display = "none";
}

// 2. Project Live Preview Modal Controls (for project cards)
const modal = document.getElementById("previewModal");
const previewFrame = document.getElementById("previewFrame");
const previewTitle = document.getElementById("previewTitle");
const externalLink = document.getElementById("externalLink");
const iframeLoader = document.getElementById("iframeLoader");

function openPreview(url, title) {
    previewTitle.innerText = title;
    externalLink.href = url;
    iframeLoader.style.display = "flex";
    previewFrame.src = url;
    
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden"; 
}

function closePreview() {
    modal.classList.add("hidden");
    previewFrame.src = ""; 
    document.body.style.overflow = "auto";
}

// Close modal when clicking outside the container backdrop
modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        closePreview();
    }
});

// Close modal when pressing the Escape key
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
        closePreview();
    }
});