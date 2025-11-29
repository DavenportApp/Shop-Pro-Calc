import AsyncStorage from '@react-native-async-storage/async-storage';

const FAVORITES_KEY = '@drill_chart_favorites';

export const FavoritesStorage = {
  // Get all favorites
  async getFavorites() {
    try {
      const jsonValue = await AsyncStorage.getItem(FAVORITES_KEY);
      return jsonValue != null ? JSON.parse(jsonValue) : { drillSizes: [], threads: [] };
    } catch (e) {
      console.error('Error loading favorites:', e);
      return { drillSizes: [], threads: [] };
    }
  },

  // Add a drill size to favorites
  async addDrillSizeFavorite(drillSize) {
    try {
      const favorites = await this.getFavorites();
      if (!favorites.drillSizes.find(item => item.size === drillSize.size)) {
        favorites.drillSizes.push(drillSize);
        await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
      }
      return favorites;
    } catch (e) {
      console.error('Error adding drill size favorite:', e);
    }
  },

  // Remove a drill size from favorites
  async removeDrillSizeFavorite(drillSize) {
    try {
      const favorites = await this.getFavorites();
      favorites.drillSizes = favorites.drillSizes.filter(item => item.size !== drillSize.size);
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
      return favorites;
    } catch (e) {
      console.error('Error removing drill size favorite:', e);
    }
  },

  // Add a thread to favorites
  async addThreadFavorite(thread, category) {
    try {
      const favorites = await this.getFavorites();
      const threadWithCategory = { ...thread, category };
      if (!favorites.threads.find(item => item.size === thread.size && item.category === category)) {
        favorites.threads.push(threadWithCategory);
        await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
      }
      return favorites;
    } catch (e) {
      console.error('Error adding thread favorite:', e);
    }
  },

  // Remove a thread from favorites
  async removeThreadFavorite(thread, category) {
    try {
      const favorites = await this.getFavorites();
      favorites.threads = favorites.threads.filter(
        item => !(item.size === thread.size && item.category === category)
      );
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
      return favorites;
    } catch (e) {
      console.error('Error removing thread favorite:', e);
    }
  },

  // Check if a drill size is favorited
  async isDrillSizeFavorited(drillSize, favorites) {
    const favs = favorites || await this.getFavorites();
    return favs.drillSizes.some(item => item.size === drillSize.size);
  },

  // Check if a thread is favorited
  async isThreadFavorited(thread, category, favorites) {
    const favs = favorites || await this.getFavorites();
    return favs.threads.some(item => item.size === thread.size && item.category === category);
  },
};
