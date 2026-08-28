import { initialProperties } from "../data/properties.js";

const STORAGE_KEY = "aurea_demo_properties";

/**
 * Ensures property storage is initialized with seed data
 */
function getStorageProperties() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialProperties));
      return [...initialProperties];
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialProperties));
      return [...initialProperties];
    }
    return parsed;
  } catch (err) {
    console.warn("Error reading properties from localStorage, using initialProperties", err);
    return [...initialProperties];
  }
}

/**
 * Save current list to localStorage
 */
function setStorageProperties(properties) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(properties));
  } catch (err) {
    console.error("Error saving properties to localStorage", err);
  }
}

export const PropertyRepository = {
  /**
   * Get all public active properties (excluding DRAFT)
   * @param {boolean} includeDrafts
   */
  getAll(includeDrafts = false) {
    const list = getStorageProperties();
    if (includeDrafts) return list;
    return list.filter((p) => p.published && p.status !== "DRAFT");
  },

  /**
   * Get property by ID
   */
  getById(id) {
    const list = getStorageProperties();
    return list.find((p) => p.id === id) || null;
  },

  /**
   * Get property by Slug
   */
  getBySlug(slug) {
    const list = getStorageProperties();
    return list.find((p) => p.slug === slug && p.published && p.status !== "DRAFT") || null;
  },

  /**
   * Get featured properties for Homepage Private Collection
   */
  getFeatured() {
    const list = this.getAll();
    return list.filter((p) => p.featured === true);
  },

  /**
   * Get properties by location name or slug
   */
  getByLocation(locationQuery) {
    if (!locationQuery) return this.getAll();
    const q = locationQuery.toLowerCase().trim();
    const list = this.getAll();
    return list.filter(
      (p) =>
        p.city.toLowerCase().includes(q) ||
        p.state.toLowerCase().includes(q) ||
        p.neighborhood.toLowerCase().includes(q)
    );
  },

  /**
   * Search properties by keyword
   */
  search(keyword) {
    if (!keyword || !keyword.trim()) return this.getAll();
    const q = keyword.toLowerCase().trim();
    const list = this.getAll();
    return list.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.neighborhood.toLowerCase().includes(q) ||
        p.propertyType.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.lifestyleTags.some((t) => t.toLowerCase().includes(q))
    );
  },

  /**
   * Filter properties by multi-criteria
   * @param {Object} criteria
   */
  filter(criteria = {}) {
    let list = this.getAll();

    // Transaction type
    if (criteria.transactionType && criteria.transactionType !== "TODOS") {
      list = list.filter(
        (p) => p.transactionType.toUpperCase() === criteria.transactionType.toUpperCase()
      );
    }

    // Property Type
    if (criteria.propertyType && criteria.propertyType !== "TODOS") {
      list = list.filter(
        (p) => p.propertyType.toUpperCase() === criteria.propertyType.toUpperCase()
      );
    }

    // Location / City
    if (criteria.city && criteria.city !== "TODAS") {
      list = list.filter(
        (p) =>
          p.city.toLowerCase() === criteria.city.toLowerCase() ||
          p.neighborhood.toLowerCase().includes(criteria.city.toLowerCase())
      );
    }

    // Minimum Price
    if (criteria.minPrice && Number(criteria.minPrice) > 0) {
      list = list.filter((p) => p.price >= Number(criteria.minPrice));
    }

    // Maximum Price
    if (criteria.maxPrice && Number(criteria.maxPrice) > 0) {
      list = list.filter((p) => p.price <= Number(criteria.maxPrice));
    }

    // Minimum Bedrooms
    if (criteria.bedrooms && Number(criteria.bedrooms) > 0) {
      list = list.filter((p) => p.bedrooms >= Number(criteria.bedrooms));
    }

    // Minimum Suites
    if (criteria.suites && Number(criteria.suites) > 0) {
      list = list.filter((p) => p.suites >= Number(criteria.suites));
    }

    // Minimum Parking Spaces
    if (criteria.parkingSpaces && Number(criteria.parkingSpaces) > 0) {
      list = list.filter((p) => p.parkingSpaces >= Number(criteria.parkingSpaces));
    }

    // Minimum Built Area
    if (criteria.minArea && Number(criteria.minArea) > 0) {
      list = list.filter((p) => p.builtArea >= Number(criteria.minArea));
    }

    // Lifestyle Tags (any match)
    if (criteria.lifestyleTag && criteria.lifestyleTag !== "TODAS") {
      list = list.filter((p) =>
        p.lifestyleTags.includes(criteria.lifestyleTag)
      );
    }

    // Boolean flags
    if (criteria.exclusiveOnly) {
      list = list.filter((p) => p.exclusive === true);
    }
    if (criteria.investmentOnly) {
      list = list.filter((p) => p.investment === true);
    }
    if (criteria.furnishedOnly) {
      list = list.filter((p) => p.furnished === true);
    }
    if (criteria.petFriendlyOnly) {
      list = list.filter((p) => p.petFriendly === true);
    }

    // Sorting
    if (criteria.sortBy) {
      switch (criteria.sortBy) {
        case "price_asc":
          list.sort((a, b) => a.price - b.price);
          break;
        case "price_desc":
          list.sort((a, b) => b.price - a.price);
          break;
        case "area_desc":
          list.sort((a, b) => b.builtArea - a.builtArea);
          break;
        case "newest":
        default:
          list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
          break;
      }
    }

    return list;
  },

  /**
   * Get similar properties based on location, price bracket, and lifestyle tags
   */
  getSimilar(currentProperty, limit = 3) {
    if (!currentProperty) return [];
    const all = this.getAll().filter((p) => p.id !== currentProperty.id);

    // Score similarity
    const scored = all.map((item) => {
      let score = 0;
      if (item.city === currentProperty.city) score += 4;
      if (item.propertyType === currentProperty.propertyType) score += 3;
      
      // Price range similarity (within 35%)
      const priceDiffRatio = Math.abs(item.price - currentProperty.price) / currentProperty.price;
      if (priceDiffRatio < 0.35) score += 3;

      // Common lifestyle tags
      const commonTags = item.lifestyleTags.filter((t) =>
        currentProperty.lifestyleTags.includes(t)
      );
      score += commonTags.length * 2;

      return { item, score };
    });

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, limit).map((s) => s.item);
  },

  // ========================================================
  // ADMIN FUNCTIONS (FOR BROKER OS BRIDGE)
  // ========================================================

  /**
   * Create a new property
   */
  createProperty(data) {
    const list = getStorageProperties();
    const newId = `prop-${Date.now()}`;
    const slug = (data.title || "imovel")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const newProp = {
      ...data,
      id: newId,
      slug: data.slug || `${slug}-${Date.now().toString().slice(-4)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      published: data.published ?? true,
      status: data.status || "AVAILABLE"
    };

    const updated = [newProp, ...list];
    setStorageProperties(updated);
    return newProp;
  },

  /**
   * Update existing property
   */
  updateProperty(id, updates) {
    const list = getStorageProperties();
    const index = list.findIndex((p) => p.id === id);
    if (index === -1) return null;

    const updatedProp = {
      ...list[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };

    list[index] = updatedProp;
    setStorageProperties(list);
    return updatedProp;
  },

  /**
   * Delete a property
   */
  deleteProperty(id) {
    const list = getStorageProperties();
    const updated = list.filter((p) => p.id !== id);
    setStorageProperties(updated);
    return true;
  },

  /**
   * Toggle featured flag
   */
  toggleFeatured(id) {
    const list = getStorageProperties();
    const item = list.find((p) => p.id === id);
    if (!item) return null;
    item.featured = !item.featured;
    item.updatedAt = new Date().toISOString();
    setStorageProperties(list);
    return item.featured;
  },

  /**
   * Change property status
   */
  changeStatus(id, newStatus) {
    const list = getStorageProperties();
    const item = list.find((p) => p.id === id);
    if (!item) return null;
    item.status = newStatus;
    item.updatedAt = new Date().toISOString();
    setStorageProperties(list);
    return item;
  },

  /**
   * Reset data to initial seed
   */
  resetToSeed() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialProperties));
    return [...initialProperties];
  }
};
