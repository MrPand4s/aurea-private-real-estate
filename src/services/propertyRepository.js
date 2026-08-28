import { initialProperties } from "../data/properties.js";

const STORAGE_KEY = "aurea_demo_properties";

/**
 * Ensures property storage is initialized with seed data and default properties
 */
function getStorageProperties() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialProperties));
      return normalizeList(initialProperties);
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialProperties));
      return normalizeList(initialProperties);
    }
    return normalizeList(parsed);
  } catch (err) {
    console.warn("Error reading properties from localStorage, using initialProperties", err);
    return normalizeList(initialProperties);
  }
}

/**
 * Normalizes property objects to ensure badges, showPrice, etc. always exist
 */
function normalizeList(list) {
  return list.map((item) => ({
    ...item,
    badges: Array.isArray(item.badges) ? item.badges : [],
    showPrice: item.showPrice !== false,
    images: Array.isArray(item.images) ? item.images : [],
    lifestyleTags: Array.isArray(item.lifestyleTags) ? item.lifestyleTags : [],
    features: Array.isArray(item.features) ? item.features : [],
    amenities: Array.isArray(item.amenities) ? item.amenities : [],
    architecture: Array.isArray(item.architecture) ? item.architecture : []
  }));
}

/**
 * Save current list to localStorage with quota safety
 */
function setStorageProperties(properties) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(properties));
    return { success: true };
  } catch (err) {
    console.error("Error saving properties to localStorage", err);
    if (err.name === "QuotaExceededError" || err.code === 22) {
      return {
        success: false,
        error: "QUOTA_EXCEEDED",
        message: "Limite de armazenamento da demonstração atingido. Remova algumas fotos ou utilize arquivos menores."
      };
    }
    return { success: false, error: err.name, message: err.message };
  }
}

export const PropertyRepository = {
  /**
   * Get all active properties
   * If includeDrafts === false, excludes DRAFT and published === false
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
   */
  filter(criteria = {}) {
    let list = this.getAll();

    if (criteria.transactionType && criteria.transactionType !== "TODOS") {
      list = list.filter(
        (p) => p.transactionType.toUpperCase() === criteria.transactionType.toUpperCase()
      );
    }

    if (criteria.propertyType && criteria.propertyType !== "TODOS") {
      list = list.filter(
        (p) => p.propertyType.toUpperCase() === criteria.propertyType.toUpperCase()
      );
    }

    if (criteria.city && criteria.city !== "TODAS") {
      list = list.filter(
        (p) =>
          p.city.toLowerCase() === criteria.city.toLowerCase() ||
          p.neighborhood.toLowerCase().includes(criteria.city.toLowerCase())
      );
    }

    if (criteria.minPrice && Number(criteria.minPrice) > 0) {
      list = list.filter((p) => p.price >= Number(criteria.minPrice));
    }

    if (criteria.maxPrice && Number(criteria.maxPrice) > 0) {
      list = list.filter((p) => p.price <= Number(criteria.maxPrice));
    }

    if (criteria.bedrooms && Number(criteria.bedrooms) > 0) {
      list = list.filter((p) => p.bedrooms >= Number(criteria.bedrooms));
    }

    if (criteria.suites && Number(criteria.suites) > 0) {
      list = list.filter((p) => p.suites >= Number(criteria.suites));
    }

    if (criteria.parkingSpaces && Number(criteria.parkingSpaces) > 0) {
      list = list.filter((p) => p.parkingSpaces >= Number(criteria.parkingSpaces));
    }

    if (criteria.minArea && Number(criteria.minArea) > 0) {
      list = list.filter((p) => p.builtArea >= Number(criteria.minArea));
    }

    if (criteria.lifestyleTag && criteria.lifestyleTag !== "TODAS") {
      list = list.filter((p) => p.lifestyleTags.includes(criteria.lifestyleTag));
    }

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

    const scored = all.map((item) => {
      let score = 0;
      if (item.city === currentProperty.city) score += 4;
      if (item.propertyType === currentProperty.propertyType) score += 3;
      
      const priceDiffRatio = Math.abs(item.price - currentProperty.price) / currentProperty.price;
      if (priceDiffRatio < 0.35) score += 3;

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
  // BROKER OS MANAGEMENT FUNCTIONS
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
      referenceCode: data.referenceCode || `AUR-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      published: data.published ?? true,
      status: data.status || "AVAILABLE",
      badges: Array.isArray(data.badges) ? data.badges : [],
      showPrice: data.showPrice !== false,
      images: Array.isArray(data.images) ? data.images : [],
      coverImage: data.coverImage || (data.images && data.images[0]?.url) || "",
      features: Array.isArray(data.features) ? data.features : [],
      amenities: Array.isArray(data.amenities) ? data.amenities : [],
      architecture: Array.isArray(data.architecture) ? data.architecture : [],
      lifestyleTags: Array.isArray(data.lifestyleTags) ? data.lifestyleTags : []
    };

    const updated = [newProp, ...list];
    const saveResult = setStorageProperties(updated);
    if (!saveResult.success) {
      throw new Error(saveResult.message);
    }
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

    // If coverImage updated or images updated, ensure consistency
    if (updates.images && updates.images.length > 0 && !updates.coverImage) {
      const cover = updates.images.find((img) => img.isCover) || updates.images[0];
      updatedProp.coverImage = cover ? cover.url : updatedProp.coverImage;
    }

    list[index] = updatedProp;
    const saveResult = setStorageProperties(list);
    if (!saveResult.success) {
      throw new Error(saveResult.message);
    }
    return updatedProp;
  },

  /**
   * Duplicate property (creates a draft copy with - Cópia)
   */
  duplicateProperty(id) {
    const list = getStorageProperties();
    const source = list.find((p) => p.id === id);
    if (!source) return null;

    const newId = `prop-${Date.now()}`;
    const newSlug = `${source.slug}-copia-${Date.now().toString().slice(-4)}`;

    const clone = {
      ...source,
      id: newId,
      slug: newSlug,
      title: `${source.title} — Cópia`,
      referenceCode: `AUR-${Math.floor(1000 + Math.random() * 9000)}`,
      status: "DRAFT",
      published: false,
      featured: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const updated = [clone, ...list];
    const saveResult = setStorageProperties(updated);
    if (!saveResult.success) {
      throw new Error(saveResult.message);
    }
    return clone;
  },

  /**
   * Delete a property
   */
  deleteProperty(id) {
    const list = getStorageProperties();
    const updated = list.filter((p) => p.id !== id);
    const saveResult = setStorageProperties(updated);
    if (!saveResult.success) {
      throw new Error(saveResult.message);
    }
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
   * Toggle published flag
   */
  togglePublished(id) {
    const list = getStorageProperties();
    const item = list.find((p) => p.id === id);
    if (!item) return null;
    item.published = !item.published;
    item.updatedAt = new Date().toISOString();
    setStorageProperties(list);
    return item.published;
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
    return normalizeList([...initialProperties]);
  }
};
