const FAVORITES_KEY = "aurea_demo_favorites";
const RECENTLY_VIEWED_KEY = "aurea_demo_recently_viewed";

export const FavoritesRepository = {
  getFavorites() {
    try {
      const raw = localStorage.getItem(FAVORITES_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  },

  isFavorite(id) {
    const list = this.getFavorites();
    return list.includes(id);
  },

  toggleFavorite(id) {
    const list = this.getFavorites();
    let updated;
    const isFav = list.includes(id);
    if (isFav) {
      updated = list.filter((item) => item !== id);
    } else {
      updated = [id, ...list];
    }
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
    return !isFav;
  }
};

export const RecentlyViewedRepository = {
  getRecentlyViewed() {
    try {
      const raw = localStorage.getItem(RECENTLY_VIEWED_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  },

  addRecentlyViewed(id) {
    if (!id) return;
    const list = this.getRecentlyViewed().filter((item) => item !== id);
    const updated = [id, ...list].slice(0, 8);
    try {
      localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  }
};
