const RECENTLY_VIEWED_KEY = "aurea_demo_recently_viewed";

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
