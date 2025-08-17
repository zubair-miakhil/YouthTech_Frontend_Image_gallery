// Gallery Data - Sample images with categories
const galleryData = [
    {
        id: 1,
        title: "Mountain Landscape",
        category: "nature",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        description: "Beautiful mountain landscape with snow-capped peaks"
    },
    {
        id: 2,
        title: "Modern Architecture",
        category: "architecture",
        image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&h=600&fit=crop",
        description: "Contemporary building with glass facade"
    },
    {
        id: 3,
        title: "Portrait Photography",
        category: "people",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop",
        description: "Professional portrait in natural lighting"
    },
    {
        id: 4,
        title: "Tropical Beach",
        category: "travel",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=600&fit=crop",
        description: "Crystal clear waters and white sand beaches"
    },
    {
        id: 5,
        title: "Forest Path",
        category: "nature",
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop",
        description: "Peaceful forest trail surrounded by tall trees"
    },
    {
        id: 6,
        title: "Urban Skyline",
        category: "architecture",
        image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop",
        description: "City skyline at sunset with modern buildings"
    },
    {
        id: 7,
        title: "Street Photography",
        category: "people",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&h=600&fit=crop",
        description: "Candid street photography capturing daily life"
    },
    {
        id: 8,
        title: "Desert Adventure",
        category: "travel",
        image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800&h=600&fit=crop",
        description: "Vast desert landscape with sand dunes"
    },
    {
        id: 9,
        title: "Waterfall",
        category: "nature",
        image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=800&h=600&fit=crop",
        description: "Majestic waterfall in lush green surroundings"
    },
    {
        id: 10,
        title: "Historic Building",
        category: "architecture",
        image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=800&h=600&fit=crop",
        description: "Classical architecture with intricate details"
    },
    {
        id: 11,
        title: "Group Portrait",
        category: "people",
        image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&h=600&fit=crop",
        description: "Diverse group of people in natural setting"
    },
    {
        id: 12,
        title: "Mountain Village",
        category: "travel",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        description: "Charming village nestled in mountain valley"
    }
];

// Global variables
let currentFilter = 'all';
let currentLightboxIndex = 0;
let filteredGalleryData = [...galleryData];

// DOM elements
const galleryGrid = document.getElementById('galleryGrid');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const filterButtons = document.querySelectorAll('.filter-btn');

// Initialize the gallery
document.addEventListener('DOMContentLoaded', function() {
    initializeGallery();
    setupEventListeners();
});

/**
 * Initialize the gallery by rendering all images
 */
function initializeGallery() {
    renderGallery(galleryData);
}

/**
 * Setup all event listeners
 */
function setupEventListeners() {
    // Filter button clicks
    filterButtons.forEach(button => {
        button.addEventListener('click', handleFilterClick);
    });

    // Lightbox controls
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', showPreviousImage);
    lightboxNext.addEventListener('click', showNextImage);

    // Keyboard navigation
    document.addEventListener('keydown', handleKeyboardNavigation);

    // Click outside lightbox to close
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
}

/**
 * Handle filter button clicks
 */
function handleFilterClick(e) {
    const filter = e.target.dataset.filter;
    
    // Update active button
    filterButtons.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    // Filter gallery
    filterGallery(filter);
}

/**
 * Filter gallery based on category
 */
function filterGallery(filter) {
    currentFilter = filter;
    
    if (filter === 'all') {
        filteredGalleryData = [...galleryData];
    } else {
        filteredGalleryData = galleryData.filter(item => item.category === filter);
    }
    
    renderGallery(filteredGalleryData);
}

/**
 * Render gallery items
 */
function renderGallery(data) {
    galleryGrid.innerHTML = '';
    
    data.forEach((item, index) => {
        const galleryItem = createGalleryItem(item, index);
        galleryGrid.appendChild(galleryItem);
    });
}

/**
 * Create a gallery item element
 */
function createGalleryItem(item, index) {
    const galleryItem = document.createElement('div');
    galleryItem.className = 'gallery-item';
    galleryItem.dataset.index = index;
    
    galleryItem.innerHTML = `
        <img src="${item.image}" alt="${item.title}" loading="lazy">
        <div class="gallery-item-overlay">
            <div class="gallery-item-title">${item.title}</div>
            <div class="gallery-item-category">${item.category}</div>
        </div>
    `;
    
    // Add click event to open lightbox
    galleryItem.addEventListener('click', () => {
        openLightbox(index);
    });
    
    return galleryItem;
}

/**
 * Open lightbox with specified image
 */
function openLightbox(index) {
    currentLightboxIndex = index;
    const item = filteredGalleryData[index];
    
    lightboxImage.src = item.image;
    lightboxImage.alt = item.title;
    lightboxCaption.textContent = item.description;
    
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
    
    // Update navigation button states
    updateLightboxNavigation();
}

/**
 * Close lightbox
 */
function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = ''; // Restore scrolling
}

/**
 * Show previous image in lightbox
 */
function showPreviousImage() {
    if (currentLightboxIndex > 0) {
        currentLightboxIndex--;
    } else {
        currentLightboxIndex = filteredGalleryData.length - 1;
    }
    updateLightboxImage();
}

/**
 * Show next image in lightbox
 */
function showNextImage() {
    if (currentLightboxIndex < filteredGalleryData.length - 1) {
        currentLightboxIndex++;
    } else {
        currentLightboxIndex = 0;
    }
    updateLightboxImage();
}

/**
 * Update lightbox image and caption
 */
function updateLightboxImage() {
    const item = filteredGalleryData[currentLightboxIndex];
    lightboxImage.src = item.image;
    lightboxImage.alt = item.title;
    lightboxCaption.textContent = item.description;
    
    updateLightboxNavigation();
}

/**
 * Update lightbox navigation button states
 */
function updateLightboxNavigation() {
    // Show/hide prev button
    if (filteredGalleryData.length <= 1) {
        lightboxPrev.style.display = 'none';
        lightboxNext.style.display = 'none';
    } else {
        lightboxPrev.style.display = 'flex';
        lightboxNext.style.display = 'flex';
    }
}

/**
 * Handle keyboard navigation
 */
function handleKeyboardNavigation(e) {
    if (!lightbox.classList.contains('active')) return;
    
    switch(e.key) {
        case 'Escape':
            closeLightbox();
            break;
        case 'ArrowLeft':
            showPreviousImage();
            break;
        case 'ArrowRight':
            showNextImage();
            break;
    }
}

/**
 * Utility function to debounce scroll events
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Handle responsive behavior
 */
function handleResponsiveBehavior() {
    const isMobile = window.innerWidth <= 768;
    
    // Adjust lightbox navigation for mobile
    if (isMobile) {
        lightboxPrev.style.display = 'none';
        lightboxNext.style.display = 'none';
    } else {
        updateLightboxNavigation();
    }
}

// Add responsive behavior listener
window.addEventListener('resize', debounce(handleResponsiveBehavior, 250));

// Initialize responsive behavior
handleResponsiveBehavior();

/**
 * Add smooth scrolling for better UX
 */
function smoothScrollTo(element) {
    element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

/**
 * Add loading animation for images
 */
function addImageLoadingAnimation() {
    const images = document.querySelectorAll('.gallery-item img');
    
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.parentElement.style.opacity = '1';
        });
        
        img.addEventListener('error', function() {
            this.src = 'https://via.placeholder.com/400x300/cccccc/666666?text=Image+Not+Found';
        });
    });
}

// Initialize image loading animations
document.addEventListener('DOMContentLoaded', addImageLoadingAnimation);

/**
 * Add intersection observer for lazy loading
 */
function setupLazyLoading() {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });

    const lazyImages = document.querySelectorAll('img[data-src]');
    lazyImages.forEach(img => imageObserver.observe(img));
}

// Setup lazy loading if needed
if ('IntersectionObserver' in window) {
    setupLazyLoading();
}

/**
 * Add touch support for mobile lightbox navigation
 */
function setupTouchSupport() {
    let startX = 0;
    let endX = 0;

    lightbox.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
    });

    lightbox.addEventListener('touchend', (e) => {
        endX = e.changedTouches[0].clientX;
        handleSwipe();
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = startX - endX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - next image
                showNextImage();
            } else {
                // Swipe right - previous image
                showPreviousImage();
            }
        }
    }
}

// Setup touch support for mobile
setupTouchSupport();

// Export functions for potential external use
window.GalleryApp = {
    openLightbox,
    closeLightbox,
    filterGallery,
    renderGallery
}; 