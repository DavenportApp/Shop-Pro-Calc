import AsyncStorage from '@react-native-async-storage/async-storage';

const PREFERENCES_KEY = '@drill_chart_preferences';
const SEARCH_HISTORY_KEY = '@drill_chart_search_history';

export const PreferencesStorage = {
  // Get all preferences
  async getPreferences() {
    try {
      const jsonValue = await AsyncStorage.getItem(PREFERENCES_KEY);
      return jsonValue != null ? JSON.parse(jsonValue) : {
        drillSizesCategory: 'all',
        drillSizesSearchUnit: 'inch',
        threadChartsCategory: 'metric',
      };
    } catch (e) {
      console.error('Error loading preferences:', e);
      return {
        drillSizesCategory: 'all',
        drillSizesSearchUnit: 'inch',
        threadChartsCategory: 'metric',
      };
    }
  },

  // Save preferences
  async savePreferences(preferences) {
    try {
      await AsyncStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
    } catch (e) {
      console.error('Error saving preferences:', e);
    }
  },

  // Update specific preference
  async updatePreference(key, value) {
    try {
      const preferences = await this.getPreferences();
      preferences[key] = value;
      await this.savePreferences(preferences);
      return preferences;
    } catch (e) {
      console.error('Error updating preference:', e);
    }
  },

  // Get search history
  async getSearchHistory(type = 'drillSizes') {
    try {
      const jsonValue = await AsyncStorage.getItem(SEARCH_HISTORY_KEY);
      const history = jsonValue != null ? JSON.parse(jsonValue) : { drillSizes: [], threads: [] };
      return history[type] || [];
    } catch (e) {
      console.error('Error loading search history:', e);
      return [];
    }
  },

  // Add search to history
  async addSearchToHistory(type, searchTerm) {
    try {
      if (!searchTerm || searchTerm.trim() === '') return;
      
      const jsonValue = await AsyncStorage.getItem(SEARCH_HISTORY_KEY);
      const history = jsonValue != null ? JSON.parse(jsonValue) : { drillSizes: [], threads: [] };
      
      // Remove duplicate if exists
      history[type] = history[type].filter(item => item !== searchTerm);
      
      // Add to beginning
      history[type].unshift(searchTerm);
      
      // Keep only last 10 searches
      history[type] = history[type].slice(0, 10);
      
      await AsyncStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(history));
      return history[type];
    } catch (e) {
      console.error('Error adding search to history:', e);
    }
  },

  // Clear search history
  async clearSearchHistory(type) {
    try {
      const jsonValue = await AsyncStorage.getItem(SEARCH_HISTORY_KEY);
      const history = jsonValue != null ? JSON.parse(jsonValue) : { drillSizes: [], threads: [] };
      history[type] = [];
      await AsyncStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(history));
    } catch (e) {
      console.error('Error clearing search history:', e);
    }
  },
};
