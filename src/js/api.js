/**
 * API Module for Travel Landing Page
 * Handles all API calls and data fetching
 */

class APIHandler {
  constructor() {
    this.baseURL = './src/data';
    this.cache = new Map();
  }

  /**
   * Fetch data from JSON files
   * @param {string} endpoint - The endpoint to fetch from
   * @returns {Promise<Object>} - The fetched data
   */
  async fetchData(endpoint) {
    try {
      // Check cache first
      if (this.cache.has(endpoint)) {
        console.log(`Returning cached data for ${endpoint}`);
        return this.cache.get(endpoint);
      }

      const response = await fetch(`${this.baseURL}/${endpoint}.json`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      // Cache the data
      this.cache.set(endpoint, data);
      
      return data;
    } catch (error) {
      console.error(`Error fetching data from ${endpoint}:`, error);
      return null;
    }
  }

  /**
   * Fetch posts data
   * @returns {Promise<Object>} - Posts data with destinations, guides, and services
   */
  async getPosts() {
    return this.fetchData('posts');
  }

  /**
   * Fetch destinations
   * @returns {Promise<Array>} - Array of destination objects
   */
  async getDestinations() {
    const data = await this.getPosts();
    return data ? data.destinations : [];
  }

  /**
   * Fetch guides
   * @returns {Promise<Array>} - Array of guide objects
   */
  async getGuides() {
    const data = await this.getPosts();
    return data ? data.guides : [];
  }

  /**
   * Fetch services
   * @returns {Promise<Array>} - Array of service objects
   */
  async getServices() {
    const data = await this.getPosts();
    return data ? data.services : [];
  }

  /**
   * Search across all data
   * @param {string} query - Search query
   * @returns {Promise<Array>} - Array of matching results
   */
  async search(query) {
    try {
      const data = await this.getPosts();
      if (!data) return [];

      const results = [];
      const lowerQuery = query.toLowerCase();

      // Search destinations
      if (data.destinations) {
        data.destinations.forEach(item => {
          const searchText = `${item.title} ${item.description} ${item.type} ${item.location}`.toLowerCase();
          if (searchText.includes(lowerQuery)) {
            results.push({ ...item, category: 'Destination' });
          }
        });
      }

      // Search guides
      if (data.guides) {
        data.guides.forEach(item => {
          const searchText = `${item.name} ${item.specialty} ${item.description}`.toLowerCase();
          if (searchText.includes(lowerQuery)) {
            results.push({ ...item, category: 'Guide' });
          }
        });
      }

      // Search services
      if (data.services) {
        data.services.forEach(item => {
          const searchText = `${item.title} ${item.description}`.toLowerCase();
          if (searchText.includes(lowerQuery)) {
            results.push({ ...item, category: 'Service' });
          }
        });
      }

      return results;
    } catch (error) {
      console.error('Search error:', error);
      return [];
    }
  }

  /**
   * Clear cache
   */
  clearCache() {
    this.cache.clear();
    console.log('Cache cleared');
  }

  /**
   * Get cache statistics
   * @returns {Object} - Cache statistics
   */
  getCacheStats() {
    return {
      size: this.cache.size,
      keys: Array.from(this.cache.keys())
    };
  }
}

// Create global API instance
const apiHandler = new APIHandler();

// Export for use in other modules
export { APIHandler, apiHandler };
