/**
 * Bus Link Hybrid App - Main Application Script
 * Handles interactivity and user interactions
 */

// ============================================================================
// INITIALIZE APP
// ============================================================================

document.addEventListener('DOMContentLoaded', initializeApp);

function initializeApp() {
  setupExpandableItems();
  setupCardInteractions();
  setupStatusBar();
  handleOrientationChange();
}

// ============================================================================
// EXPANDABLE LIST FUNCTIONALITY
// ============================================================================

function setupExpandableItems() {
  const expandableButtons = document.querySelectorAll('.expandable-item__button');

  expandableButtons.forEach((button) => {
    button.addEventListener('click', handleExpandableToggle);
  });
}

function handleExpandableToggle(event) {
  const button = event.currentTarget;
  const isExpanded = button.getAttribute('aria-expanded') === 'true';
  const content = button.nextElementSibling;

  if (!content || !content.classList.contains('expandable-item__content')) {
    return;
  }

  // Toggle state
  const newState = !isExpanded;
  button.setAttribute('aria-expanded', newState);

  if (newState) {
    content.removeAttribute('hidden');
  } else {
    content.setAttribute('hidden', '');
  }
}

// ============================================================================
// CARD INTERACTIONS
// ============================================================================

function setupCardInteractions() {
  const largeCards = document.querySelectorAll('.card-large');
  const smallCards = document.querySelectorAll('.card-small');
  const allCards = [...largeCards, ...smallCards];

  allCards.forEach((card) => {
    card.addEventListener('click', handleCardClick);
    card.addEventListener('touchstart', handleCardTouchStart);
    card.addEventListener('touchend', handleCardTouchEnd);
  });
}

function handleCardClick(event) {
  const card = event.currentTarget;
  const title = card.querySelector('h2, h3')?.textContent || 'Card';

  console.log(`Card clicked: ${title}`);
  // Future: Add navigation or modal logic here
}

function handleCardTouchStart(event) {
  const card = event.currentTarget;
  card.style.opacity = '0.7';
}

function handleCardTouchEnd(event) {
  const card = event.currentTarget;
  card.style.opacity = '1';
}

// ============================================================================
// STATUS BAR - REAL-TIME CLOCK
// ============================================================================

function setupStatusBar() {
  updateClock();
  setInterval(updateClock, 1000);
}

function updateClock() {
  const timeElement = document.querySelector('.status-bar__time');
  if (!timeElement) return;

  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes().toString().padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours % 12 || 12;

  timeElement.textContent = `${displayHours}:${minutes} ${ampm}`;
}

// ============================================================================
// ORIENTATION & RESPONSIVE HANDLING
// ============================================================================

function handleOrientationChange() {
  window.addEventListener('orientationchange', onOrientationChange);
  window.addEventListener('resize', debounce(onWindowResize, 250));
}

function onOrientationChange() {
  const orientation = window.innerHeight > window.innerWidth ? 'portrait' : 'landscape';
  console.log(`Device orientation: ${orientation}`);

  // Adjust layout if needed
  setTimeout(() => {
    window.scrollTo(0, 0);
  }, 100);
}

function onWindowResize() {
  const width = window.innerWidth;
  console.log(`Window resized to: ${width}px`);

  // Recalculate layouts for responsive design
  updateResponsiveLayout();
}

function updateResponsiveLayout() {
  // Future: Add layout adjustments based on screen size
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Debounce function to limit rate of function execution
 */
function debounce(func, delay) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
}

/**
 * Throttle function for performance-critical operations
 */
function throttle(func, limit) {
  let inThrottle;
  return function (...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

/**
 * Check if device is touch-capable
 */
function isTouchDevice() {
  return (
    !!(
      typeof window !== 'undefined' &&
      ('ontouchstart' in window ||
        (window.DocumentTouch && typeof document !== 'undefined' && document instanceof window.DocumentTouch))
    )
  );
}

/**
 * Get device info for debugging
 */
function getDeviceInfo() {
  return {
    isTouchDevice: isTouchDevice(),
    width: window.innerWidth,
    height: window.innerHeight,
    userAgent: navigator.userAgent,
    platform: navigator.platform,
  };
}

// ============================================================================
// ERROR HANDLING & LOGGING
// ============================================================================

window.addEventListener('error', (event) => {
  console.error('Global error:', event.error);
});

window.addEventListener('unhandledrejection', (event) => {
  console.error('Unhandled promise rejection:', event.reason);
});

// ============================================================================
// PERFORMANCE MONITORING
// ============================================================================

if (window.performance && window.performance.timing) {
  window.addEventListener('load', () => {
    const perfData = window.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    console.log(`Page load time: ${pageLoadTime}ms`);
  });
}

// ============================================================================
// EXPORTS FOR TESTING & INTEGRATION
// ============================================================================

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    setupExpandableItems,
    handleExpandableToggle,
    setupCardInteractions,
    handleCardClick,
    setupStatusBar,
    updateClock,
    handleOrientationChange,
    debounce,
    throttle,
    isTouchDevice,
    getDeviceInfo,
  };
}
