/* ========================================
   FEMININE INTERACTIVE INVITATION
   JavaScript Logic & Interactivity
   ======================================== */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
  initializeApp();
});

/**
 * Initialize the application
 * Sets up all event listeners and initial state
 */
function initializeApp() {
  // Get DOM elements
  const btnAccept = document.getElementById('btn-accept');
  const btnNo = document.getElementById('btn-no');
  const btnContinue = document.getElementById('btn-continue');

  const viewInvitation = document.getElementById('view-invitation');
  const viewThankYou = document.getElementById('view-thankyou');
  const viewFinal = document.getElementById('view-final');

  // Set up event listeners
  setupAcceptButton(btnAccept, viewInvitation, viewThankYou);
  setupNoButton(btnNo);
  setupContinueButton(btnContinue, viewThankYou, viewFinal);
}

/**
 * Setup "Aceptar" button functionality
 * Transitions from invitation view to thank you view
 */
function setupAcceptButton(btnAccept, currentView, nextView) {
  btnAccept.addEventListener('click', () => {
    transitionViews(currentView, nextView);
  });
}

/**
 * Setup "No" button evasive behavior
 * Button moves randomly on hover/touch to avoid interaction
 */
function setupNoButton(btnNo) {
  // Desktop: mouseenter event
  btnNo.addEventListener('mouseenter', (e) => {
    moveButtonRandomly(btnNo);
  });

  // Mobile: touchstart event
  btnNo.addEventListener('touchstart', (e) => {
    e.preventDefault(); // Prevent default touch behavior
    moveButtonRandomly(btnNo);
  });
}

/**
 * Setup "Continue" button functionality
 * Transitions from thank you view to final view
 */
function setupContinueButton(btnContinue, currentView, nextView) {
  btnContinue.addEventListener('click', () => {
    transitionViews(currentView, nextView);
  });
}

/**
 * Move button to a random position within the viewport
 * Ensures button stays visible and within bounds
 */
function moveButtonRandomly(button) {
  // Get viewport dimensions
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;

  // Get button dimensions
  const btnRect = button.getBoundingClientRect();
  const btnWidth = btnRect.width;
  const btnHeight = btnRect.height;

  // Calculate safe movement boundaries
  // Leave padding to ensure button doesn't go off-screen
  const padding = 20;
  const maxX = viewportWidth - btnWidth - padding;
  const maxY = viewportHeight - btnHeight - padding;

  // Generate random position within safe boundaries
  const randomX = Math.random() * (maxX - padding) + padding;
  const randomY = Math.random() * (maxY - padding) + padding;

  // Calculate translation from current position
  const currentX = btnRect.left;
  const currentY = btnRect.top;
  const translateX = randomX - currentX;
  const translateY = randomY - currentY;

  // Apply smooth transform
  button.style.transform = `translate(${translateX}px, ${translateY}px)`;

  // Add a subtle scale effect for extra playfulness
  button.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
}

/**
 * Transition between views with smooth animations
 * Hides current view and shows next view
 */
function transitionViews(currentView, nextView) {
  // Hide current view
  currentView.classList.remove('active');
  currentView.classList.add('hidden');

  // Show next view after a short delay for smooth transition
  setTimeout(() => {
    nextView.classList.remove('hidden');
    nextView.classList.add('active');
  }, 300); // Match CSS transition duration
}

/**
 * Utility function to get random number in range
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {number} Random number between min and max
 */
function getRandomInRange(min, max) {
  return Math.random() * (max - min) + min;
}

/**
 * Check if device supports touch events
 * @returns {boolean} True if touch is supported
 */
function isTouchDevice() {
  return (('ontouchstart' in window) ||
    (navigator.maxTouchPoints > 0) ||
    (navigator.msMaxTouchPoints > 0));
}

// Log initialization for debugging
console.log('✨ Feminine Interactive Invitation initialized successfully! 💖');
