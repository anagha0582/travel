/**
 * Main Entry Point for Travel Landing Page
 * Initializes all components and utilities
 */

// Import all component classes (they're already in components.js)
// This file serves as the main orchestrator

document.addEventListener('DOMContentLoaded', () => {
  console.log('Travel Landing Page Loaded Successfully');
  
  // All components are initialized in components.js
  // This file can be extended for additional global functionality
  
  // Example: Add global error handling
  window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
  });

  // Example: Add performance monitoring
  if (window.performance && window.performance.timing) {
    window.addEventListener('load', () => {
      const perfData = window.performance.timing;
      const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
      console.log('Page Load Time:', pageLoadTime, 'ms');
    });
  }

  // Add keyboard shortcuts for accessibility
  document.addEventListener('keydown', (e) => {
    // Skip to main content (Alt + M)
    if (e.altKey && e.key === 'm') {
      const mainContent = document.querySelector('main') || document.querySelector('section');
      if (mainContent) {
        mainContent.focus();
        mainContent.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });
});

// Export for use in other modules if needed
export { };
