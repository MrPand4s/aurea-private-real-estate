import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft,
  Save,
  Eye,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  ArrowLeft as ArrowLeftIcon,
  ArrowRight as ArrowRightIcon,
  Image as ImageIcon,
  Upload,
  Check,
  Star,
  Layers,
  Sparkles
} from "lucide-react";
import { PropertyRepository } from "../../services/propertyRepository.js";
import { compressImage } from "../../utils/imageCompressor.js";
import { formatCurrency, formatArea } from "../../utils/formatters.js";
import { useToast } from "../../context/ToastContext.jsx";
import "./BrokerOS.css";

const DEFAULT_AMENITIES = [
  "Piscina de borda infinita",
  "Espaço gourmet completo",
  "Adega climatizada",
  "Academia privativa",
  "Sauna e spa",
  "Elevador privativo",
  "Home office",
  "Jardim e paisagismo",
  "Vista panorâmica",
  "Segurança armada 24h",
  "Condomínio fechado",
  "Frente mar / Píer náutico",
  "Heliponto homologado"
];

const AVAILABLE_LIFESTYLE_TAGS = [
  { id: "nature", label: "Natureza & Verde" },
  { id: "urban", label: "Vida Urbana / Cosmopolita" },
  { id: "beach", label: "Praia & Mar" },
  { id: "mountain", label: "Serra & Altitude" },
  { id: "privacy", label: "Privacidade Extrema" },
  { id: "family", label: "Família & Acolhimento" },
  { id: "investment", label: "Patrimônio & Investimento" },
  { id: "nightlife", label: "Gastronomia & Noite" },
  { id: "walkability", label: "Conveniência a pé" },
  { id: "golf", label: "Golf & Esportes" },
  { id: "waterfront", label: "Pé na areia / Náutico" },
  { id: "panoramic-view", label: "Vista Panorâmica" }
];

export default function PropertyEditor() {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();
  const { addToast } = useToast();

  const [formData, setFormData] = useState({
    title: "",
    subtitle: "",
    referenceCode: "",
    transactionType: "Venda",
    propertyType: "CASA",
    status: "AVAILABLE",
    price: 15000000,
    previousPrice: "",
    showPrice: true,
    condominiumFee: 2500,
    iptu: 15000,
    published: true,
    featured: false,
    exclusive: true,
    newListing: false,
    investment: false,
    state: "MG",
    city: "Serra do Cipó",
    neighborhood: "",
    addressDisplay: "",
    latitude: -19.345,
    longitude: -43.612,
    bedrooms: 4,
    suites: 4,
    bathrooms: 6,
    parkingSpaces: 4,
    builtArea: 600,
    landArea: 3000,
    shortDescription: "",
    description: "",
    architectureText: "",
    interiorsText: "",
    landscapeText: "",
    experienceText: "",
    coverImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85",
    images: [],
    badges: [
      { id: "b-1", label: "EXCLUSIVO", style: "GOLD", order: 1 }
    ],
    amenities: ["Piscina de borda infinita", "Espaço gourmet completo", "Segurança armada 24h"],
    lifestyleTags: ["mountain", "nature", "privacy", "panoramic-view"]
  });

  // State for new badge form
  const [newBadgeLabel, setNewBadgeLabel] = useState("");
  const [newBadgeStyle, setNewBadgeStyle] = useState("GOLD");

  // State for custom amenity
  const [customAmenityInput, setCustomAmenityInput] = useState("");

  // Loading state
  const [isProcessingImage, setIsProcessingImage] = useState(false);

  useEffect(() => {
    if (isEditing) {
      const existing = PropertyRepository.getById(id);
      if (existing) {
        setFormData({
          ...existing,
          previousPrice: existing.previousPrice || "",
          showPrice: existing.showPrice !== false,
          badges: Array.isArray(existing.badges) ? existing.badges : [],
          architectureText: existing.architecture ? existing.architecture.join("\n") : "",
          interiorsText: existing.features ? existing.features.join("\n") : "",
          landscapeText: existing.amenities ? existing.amenities.join("\n") : "",
          images: Array.isArray(existing.images) ? existing.images : []
        });
        document.title = `Editar ${existing.title} — Broker OS`;
      } else {
        navigate("/admin/properties");
      }
    } else {
      document.title = "Novo Imóvel — Broker OS";
      setFormData((prev) => ({
        ...prev,
        referenceCode: `AUR-${Math.floor(1000 + Math.random() * 9000)}`
      }));
    }
  }, [id, isEditing, navigate]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Cover Image File Upload using Canvas compression
  const handleCoverUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsProcessingImage(true);
      const compressedDataUrl = await compressImage(file, 1600, 0.82);
      setFormData((prev) => ({
        ...prev,
        coverImage: compressedDataUrl,
        images: [
          {
            id: `img-${Date.now()}`,
            url: compressedDataUrl,
            alt: prev.title || "Imagem de Capa",
            order: 1,
            isCover: true
          },
          ...prev.images.filter((img) => !img.isCover)
        ]
      }));
      addToast("Imagem de capa processada e otimizada.");
    } catch (err) {
      addToast(err.message || "Erro ao processar imagem", "info");
    } finally {
      setIsProcessingImage(false);
      e.target.value = "";
    }
  };

  // Gallery File Upload
  const handleGalleryUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    try {
      setIsProcessingImage(true);
      const newImages = [];

      for (let i = 0; i < files.length; i++) {
        const compressed = await compressImage(files[i], 1400, 0.8);
        newImages.push({
          id: `img-${Date.now()}-${i}`,
          url: compressed,
          alt: `${formData.title || "Imóvel"} - Foto ${formData.images.length + i + 1}`,
          order: formData.images.length + i + 1,
          isCover: false
        });
      }

      setFormData((prev) => ({
        ...prev,
        images: [...prev.images, ...newImages]
      }));

      addToast(`${newImages.length} fotos adicionadas à galeria.`);
    } catch (err) {
      addToast(err.message || "Erro ao processar imagens", "info");
    } finally {
      setIsProcessingImage(false);
      e.target.value = "";
    }
  };

  // Gallery Actions
  const setAsCover = (index) => {
    const target = formData.images[index];
    if (!target) return;
    const updatedImages = formData.images.map((img, i) => ({
      ...img,
      isCover: i === index
    }));
    setFormData((prev) => ({
      ...prev,
      coverImage: target.url,
      images: updatedImages
    }));
    addToast("Foto definida como capa.");
  };

  const moveImage = (index, direction) => {
    const newImages = [...formData.images];
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= newImages.length) return;
    const temp = newImages[index];
    newImages[index] = newImages[targetIndex];
    newImages[targetIndex] = temp;
    setFormData((prev) => ({ ...prev, images: newImages }));
  };

  const removeImage = (index) => {
    const filtered = formData.images.filter((_, i) => i !== index);
    setFormData((prev) => ({
      ...prev,
      images: filtered,
      coverImage: filtered[0]?.url || prev.coverImage
    }));
  };

  // Badges Management
  const handleAddBadge = () => {
    if (!newBadgeLabel.trim()) return;
    const newBadge = {
      id: `b-${Date.now()}`,
      label: newBadgeLabel.trim().toUpperCase(),
      style: newBadgeStyle,
      order: formData.badges.length + 1
    };
    setFormData((prev) => ({
      ...prev,
      badges: [...prev.badges, newBadge]
    }));
    setNewBadgeLabel("");
    addToast(`Selo “${newBadge.label}” adicionado.`);
  };

  const handleRemoveBadge = (badgeId) => {
    setFormData((prev) => ({
      ...prev,
      badges: prev.badges.filter((b) => b.id !== badgeId)
    }));
  };

  const handleMoveBadge = (index, direction) => {
    const badges = [...formData.badges];
    const target = index + direction;
    if (target < 0 || target >= badges.length) return;
    const temp = badges[index];
    badges[index] = badges[target];
    badges[target] = temp;
    setFormData((prev) => ({ ...prev, badges }));
  };

  // Amenities and Lifestyle tags
  const toggleAmenity = (amenity) => {
    setFormData((prev) => {
      const exists = prev.amenities.includes(amenity);
      return {
        ...prev,
        amenities: exists
          ? prev.amenities.filter((a) => a !== amenity)
          : [...prev.amenities, amenity]
      };
    });
  };

  const handleAddCustomAmenity = () => {
    if (!customAmenityInput.trim()) return;
    const val = customAmenityInput.trim();
    if (!formData.amenities.includes(val)) {
      setFormData((prev) => ({ ...prev, amenities: [...prev.amenities, val] }));
      setCustomAmenityInput("");
    }
  };

  const toggleLifestyleTag = (tagId) => {
    setFormData((prev) => {
      const exists = prev.lifestyleTags.includes(tagId);
      return {
        ...prev,
        lifestyleTags: exists
          ? prev.lifestyleTags.filter((t) => t !== tagId)
          : [...prev.lifestyleTags, tagId]
      };
    });
  };

  // Save Logic
  const handleSave = (publishState = null, statusOverride = null) => {
    if (!formData.title.trim()) {
      addToast("Preencha o título do imóvel.", "info");
      return;
    }

    const payload = {
      ...formData,
      price: Number(formData.price) || 0,
      previousPrice: formData.previousPrice ? Number(formData.previousPrice) : null,
      builtArea: Number(formData.builtArea) || 0,
      landArea: Number(formData.landArea) || 0,
      suites: Number(formData.suites) || 0,
      bedrooms: Number(formData.bedrooms) || 0,
      bathrooms: Number(formData.bathrooms) || 0,
      parkingSpaces: Number(formData.parkingSpaces) || 0,
      condominiumFee: Number(formData.condominiumFee) || 0,
      iptu: Number(formData.iptu) || 0,
      published: publishState !== null ? publishState : formData.published,
      status: statusOverride !== null ? statusOverride : formData.status,
      architecture: formData.architectureText
        ? formData.architectureText.split("\n").filter((l) => l.trim().length > 0)
        : formData.architecture || [],
      features: formData.interiorsText
        ? formData.interiorsText.split("\n").filter((l) => l.trim().length > 0)
        : formData.features || [],
      amenities: formData.landscapeText
        ? formData.landscapeText.split("\n").filter((l) => l.trim().length > 0)
        : formData.amenities || []
    };

    try {
      if (isEditing) {
        PropertyRepository.updateProperty(id, payload);
        addToast(`“${payload.title}” atualizado com sucesso!`);
      } else {
        const created = PropertyRepository.createProperty(payload);
        addToast(`“${created.title}” cadastrado com sucesso!`);
      }
      navigate("/admin/properties");
    } catch (err) {
      addToast(err.message || "Erro ao salvar propriedade", "info");
    }
  };

  return (
    <div className="broker-property-editor">
      {/* Top Header */}
      <div className="broker-page-header">
        <div className="broker-page-title-wrap">
          <Link to="/admin/properties" className="btn-link-gold" style={{ marginBottom: "0.5rem" }}>
            <ArrowLeft size={14} />
            <span>VOLTAR PARA IMÓVEIS</span>
          </Link>
          <span className="broker-page-eyebrow">
            {isEditing ? `EDIÇÃO DE IMÓVEL • ${formData.referenceCode}` : "NOVO CADASTRO DE ATIVO"}
          </span>
          <h1 className="broker-page-title">
            {isEditing ? formData.title || "Editar Imóvel" : "Cadastrar Propriedade"}
          </h1>
        </div>

        <div className="broker-page-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => handleSave(false, "DRAFT")}
          >
            SALVAR RASCUNHO
          </button>

          <button
            type="button"
            className="btn-solid-gold"
            onClick={() => handleSave(true, "AVAILABLE")}
          >
            <Save size={15} />
            <span>PUBLICAR NO SITE</span>
          </button>
        </div>
      </div>

      {/* Editor Main Form Layout: 2 Columns */}
      <div className="editor-layout-grid">
        {/* Left Column: Form Sections */}
        <div className="editor-form-col">
          {/* Section 1: Informações Principais */}
          <div className="editor-section-card">
            <h2 className="editor-section-title">1. Informações Principais</h2>

            <div className="admin-field-group">
              <label className="admin-field-label">TÍTULO DO IMÓVEL *</label>
              <input
                type="text"
                required
                placeholder="Ex: VILLA ATLÂNTICA"
                value={formData.title}
                onChange={(e) => handleChange("title", e.target.value)}
                className="admin-text-input"
              />
            </div>

            <div className="admin-field-group">
              <label className="admin-field-label">SUBTÍTULO EDITORIAL / CONCEITO</label>
              <input
                type="text"
                placeholder="Ex: Pé na areia absoluto na praia mais exclusiva de Trancoso"
                value={formData.subtitle}
                onChange={(e) => handleChange("subtitle", e.target.value)}
                className="admin-text-input"
              />
            </div>

            <div className="field-grid-3">
              <div className="admin-field-group">
                <label className="admin-field-label">CÓDIGO DE REFERÊNCIA</label>
                <input
                  type="text"
                  value={formData.referenceCode}
                  onChange={(e) => handleChange("referenceCode", e.target.value)}
                  className="admin-text-input"
                />
              </div>

              <div className="admin-field-group">
                <label className="admin-field-label">TIPO DE TRANSAÇÃO</label>
                <select
                  value={formData.transactionType}
                  onChange={(e) => handleChange("transactionType", e.target.value)}
                  className="admin-select-input"
                >
                  <option value="Venda">Venda</option>
                  <option value="Aluguel">Aluguel</option>
                  <option value="Investimento">Investimento</option>
                </select>
              </div>

              <div className="admin-field-group">
                <label className="admin-field-label">TIPO DE IMÓVEL</label>
                <select
                  value={formData.propertyType}
                  onChange={(e) => handleChange("propertyType", e.target.value)}
                  className="admin-select-input"
                >
                  <option value="CASA">Casa</option>
                  <option value="COBERTURA">Cobertura</option>
                  <option value="VILLA">Villa</option>
                  <option value="RESIDÊNCIA">Residência</option>
                  <option value="APARTAMENTO">Apartamento</option>
                  <option value="TERRENO PREMIUM">Terreno Premium</option>
                  <option value="OUTRO">Outro</option>
                </select>
              </div>
            </div>

            <div className="admin-field-group">
              <label className="admin-field-label">STATUS OPERACIONAL</label>
              <select
                value={formData.status}
                onChange={(e) => handleChange("status", e.target.value)}
                className="admin-select-input"
              >
                <option value="AVAILABLE">Disponível (AVAILABLE)</option>
                <option value="RESERVED">Reservado (RESERVED)</option>
                <option value="SOLD">Vendido (SOLD)</option>
                <option value="OFF_MARKET">Off Market</option>
                <option value="DRAFT">Rascunho (DRAFT)</option>
              </select>
            </div>
          </div>

          {/* Section 2: Preço & Custos */}
          <div className="editor-section-card">
            <h2 className="editor-section-title">2. Preço & Parâmetros Financeiros</h2>

            <div className="field-grid-2">
              <div className="admin-field-group">
                <label className="admin-field-label">PREÇO ATUAL (BRL) *</label>
                <input
                  type="number"
                  value={formData.price}
                  onChange={(e) => handleChange("price", e.target.value)}
                  className="admin-text-input"
                />
                <span className="stat-meta">{formatCurrency(formData.price)}</span>
              </div>

              <div className="admin-field-group">
                <label className="admin-field-label">PREÇO ANTERIOR (OPCIONAL)</label>
                <input
                  type="number"
                  placeholder="Ex: 16000000"
                  value={formData.previousPrice}
                  onChange={(e) => handleChange("previousPrice", e.target.value)}
                  className="admin-text-input"
                />
              </div>
            </div>

            <div className="admin-field-group">
              <label className="checkbox-custom-item">
                <input
                  type="checkbox"
                  checked={formData.showPrice}
                  onChange={(e) => handleChange("showPrice", e.target.checked)}
                />
                <span><strong>Mostrar preço publicamente no site</strong> (se desmarcado, exibirá "Valor sob consulta")</span>
              </label>
            </div>

            <div className="field-grid-2">
              <div className="admin-field-group">
                <label className="admin-field-label">CONDOMÍNIO (MENSAL)</label>
                <input
                  type="number"
                  value={formData.condominiumFee}
                  onChange={(e) => handleChange("condominiumFee", e.target.value)}
                  className="admin-text-input"
                />
              </div>

              <div className="admin-field-group">
                <label className="admin-field-label">IPTU (ANUAL)</label>
                <input
                  type="number"
                  value={formData.iptu}
                  onChange={(e) => handleChange("iptu", e.target.value)}
                  className="admin-text-input"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Sistema de Selos (Badges) */}
          <div className="editor-section-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2 className="editor-section-title" style={{ border: "none", padding: 0 }}>
                3. Selos do Imóvel (Property Badges)
              </h2>
              <span className="stat-meta">Aparecem sobre a foto no site</span>
            </div>

            <div className="badges-editor-wrap">
              {/* Badges Preview Strip */}
              <div className="badges-preview-strip">
                {formData.badges.length === 0 ? (
                  <span style={{ color: "var(--color-stone)", fontSize: "0.78rem" }}>
                    Nenhum selo ativo. Adicione um selo abaixo.
                  </span>
                ) : (
                  formData.badges.map((b, idx) => (
                    <div
                      key={b.id || idx}
                      className={`badge-edit-pill badge-${(b.style || "gold").toLowerCase()}`}
                    >
                      <button
                        type="button"
                        className="badge-reorder-btn"
                        onClick={() => handleMoveBadge(idx, -1)}
                        title="Mover para esquerda"
                      >
                        ←
                      </button>
                      <span>{b.label}</span>
                      <button
                        type="button"
                        className="badge-reorder-btn"
                        onClick={() => handleMoveBadge(idx, 1)}
                        title="Mover para direita"
                      >
                        →
                      </button>
                      <button
                        type="button"
                        className="badge-del-btn"
                        onClick={() => handleRemoveBadge(b.id)}
                        title="Remover selo"
                      >
                        ×
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Add New Badge Form */}
              <div className="add-badge-form-row">
                <input
                  type="text"
                  placeholder="Nome do selo (ex: FRENTE MAR, ALTO PADRÃO, LANÇAMENTO)"
                  value={newBadgeLabel}
                  onChange={(e) => setNewBadgeLabel(e.target.value)}
                  className="admin-text-input"
                  style={{ flex: 1, minWidth: "220px" }}
                  onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), handleAddBadge())}
                />

                <select
                  value={newBadgeStyle}
                  onChange={(e) => setNewBadgeStyle(e.target.value)}
                  className="admin-select-input"
                  style={{ width: "130px" }}
                >
                  <option value="GOLD">Estilo Gold</option>
                  <option value="DARK">Estilo Dark</option>
                  <option value="LIGHT">Estilo Light</option>
                  <option value="OUTLINE">Estilo Outline</option>
                </select>

                <button
                  type="button"
                  className="btn-primary"
                  onClick={handleAddBadge}
                >
                  + ADICIONAR
                </button>
              </div>
            </div>
          </div>

          {/* Section 4: Publicação & Exibição */}
          <div className="editor-section-card">
            <h2 className="editor-section-title">4. Parâmetros de Publicação</h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <label className="checkbox-custom-item">
                <input
                  type="checkbox"
                  checked={formData.published}
                  onChange={(e) => handleChange("published", e.target.checked)}
                />
                <span><strong>Publicado no Site</strong> (se desmarcado, não aparecerá em buscas ou páginas públicas)</span>
              </label>

              <label className="checkbox-custom-item">
                <input
                  type="checkbox"
                  checked={formData.featured}
                  onChange={(e) => handleChange("featured", e.target.checked)}
                />
                <span><strong>Destaque na Home</strong> (exibido na seção Private Collection / Seleção Exclusiva)</span>
              </label>

              <label className="checkbox-custom-item">
                <input
                  type="checkbox"
                  checked={formData.exclusive}
                  onChange={(e) => handleChange("exclusive", e.target.checked)}
                />
                <span><strong>Curadoria Exclusiva AUREA</strong> (aplica badge Exclusive e prioridade em filtros)</span>
              </label>

              <label className="checkbox-custom-item">
                <input
                  type="checkbox"
                  checked={formData.investment}
                  onChange={(e) => handleChange("investment", e.target.checked)}
                />
                <span><strong>Ativar Investment Lens</strong> (habilita o simulador patrimonial na página de detalhe)</span>
              </label>
            </div>
          </div>

          {/* Section 5: Imagem de Capa & Galeria */}
          <div className="editor-section-card">
            <h2 className="editor-section-title">5. Imagem de Capa & Galeria de Fotos</h2>

            {/* Cover Image Upload */}
            <div className="admin-field-group">
              <label className="admin-field-label">FOTO DE CAPA PRINCIPAL</label>
              <div style={{ display: "flex", gap: "1.5rem", alignItems: "flex-start", flexWrap: "wrap" }}>
                <div style={{ width: "240px", height: "150px", overflow: "hidden", border: "1px solid var(--color-champagne)", position: "relative" }}>
                  <img
                    src={formData.coverImage}
                    alt="Capa"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", flex: 1, minWidth: "240px" }}>
                  <label className="btn-primary" style={{ cursor: "pointer", display: "inline-flex", width: "fit-content" }}>
                    <Upload size={14} />
                    <span>{isProcessingImage ? "PROCESSANDO..." : "TROCAR CAPA DO DISCO"}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleCoverUpload}
                      style={{ display: "none" }}
                      disabled={isProcessingImage}
                    />
                  </label>

                  <div className="admin-field-group">
                    <label className="admin-field-label">OU COLE A URL DA IMAGEM:</label>
                    <input
                      type="url"
                      placeholder="https://images.unsplash.com/..."
                      value={formData.coverImage}
                      onChange={(e) => handleChange("coverImage", e.target.value)}
                      className="admin-text-input"
                    />
                  </div>
                  <span className="stat-meta">
                    Imagens carregadas via arquivo são redimensionadas nativamente para preservar a cota do navegador.
                  </span>
                </div>
              </div>
            </div>

            {/* Gallery Upload & Reorder */}
            <div className="admin-field-group" style={{ marginTop: "1.5rem", borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "1.5rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                <label className="admin-field-label">GALERIA DE FOTOS ({formData.images.length})</label>
                <label className="btn-solid-gold" style={{ cursor: "pointer", fontSize: "0.68rem", padding: "0.55rem 1rem" }}>
                  <Plus size={14} />
                  <span>+ ADICIONAR FOTOS</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleGalleryUpload}
                    style={{ display: "none" }}
                    disabled={isProcessingImage}
                  />
                </label>
              </div>

              {formData.images.length === 0 ? (
                <div style={{ padding: "2rem", border: "1px dashed rgba(255,255,255,0.1)", textAlign: "center", color: "var(--color-stone)" }}>
                  Nenhuma foto adicional cadastrada na galeria.
                </div>
              ) : (
                <div className="gallery-manager-grid">
                  {formData.images.map((img, i) => (
                    <div key={img.id || i} className={`gallery-item-card ${img.isCover ? "is-cover" : ""}`}>
                      <img src={img.url} alt={img.alt} className="gallery-thumb-img" />
                      <div className="gallery-card-actions">
                        {img.isCover ? (
                          <span className="cover-tag">CAPA</span>
                        ) : (
                          <button
                            type="button"
                            className="btn-link-gold"
                            style={{ fontSize: "0.58rem" }}
                            onClick={() => setAsCover(i)}
                          >
                            SET CAPA
                          </button>
                        )}

                        <div className="gallery-action-btns">
                          <button
                            type="button"
                            onClick={() => moveImage(i, -1)}
                            disabled={i === 0}
                            title="Mover para esquerda"
                          >
                            ←
                          </button>
                          <button
                            type="button"
                            onClick={() => moveImage(i, 1)}
                            disabled={i === formData.images.length - 1}
                            title="Mover para direita"
                          >
                            →
                          </button>
                          <button
                            type="button"
                            onClick={() => removeImage(i)}
                            title="Remover foto"
                            style={{ color: "#ef5350" }}
                          >
                            ×
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Section 6: Localização */}
          <div className="editor-section-card">
            <h2 className="editor-section-title">6. Localização & Endereço</h2>

            <div className="field-grid-3">
              <div className="admin-field-group">
                <label className="admin-field-label">ESTADO (UF)</label>
                <input
                  type="text"
                  placeholder="Ex: MG"
                  value={formData.state}
                  onChange={(e) => handleChange("state", e.target.value)}
                  className="admin-text-input"
                />
              </div>

              <div className="admin-field-group">
                <label className="admin-field-label">CIDADE / REGIÃO</label>
                <input
                  type="text"
                  placeholder="Ex: Trancoso"
                  value={formData.city}
                  onChange={(e) => handleChange("city", e.target.value)}
                  className="admin-text-input"
                />
              </div>

              <div className="admin-field-group">
                <label className="admin-field-label">BAIRRO OU RESERVA</label>
                <input
                  type="text"
                  placeholder="Ex: Praia dos Nativos"
                  value={formData.neighborhood}
                  onChange={(e) => handleChange("neighborhood", e.target.value)}
                  className="admin-text-input"
                />
              </div>
            </div>

            <div className="admin-field-group">
              <label className="admin-field-label">LOCALIZAÇÃO EXIBIDA</label>
              <input
                type="text"
                placeholder="Ex: Praia dos Nativos, Trancoso - BA"
                value={formData.addressDisplay}
                onChange={(e) => handleChange("addressDisplay", e.target.value)}
                className="admin-text-input"
              />
            </div>
          </div>

          {/* Section 7: Características Espaciais */}
          <div className="editor-section-card">
            <h2 className="editor-section-title">7. Características & Dimensões</h2>

            <div className="field-grid-3">
              <div className="admin-field-group">
                <label className="admin-field-label">DORMITÓRIOS</label>
                <input
                  type="number"
                  value={formData.bedrooms}
                  onChange={(e) => handleChange("bedrooms", e.target.value)}
                  className="admin-text-input"
                />
              </div>

              <div className="admin-field-group">
                <label className="admin-field-label">SUÍTES</label>
                <input
                  type="number"
                  value={formData.suites}
                  onChange={(e) => handleChange("suites", e.target.value)}
                  className="admin-text-input"
                />
              </div>

              <div className="admin-field-group">
                <label className="admin-field-label">BANHEIROS TOTAIS</label>
                <input
                  type="number"
                  value={formData.bathrooms}
                  onChange={(e) => handleChange("bathrooms", e.target.value)}
                  className="admin-text-input"
                />
              </div>

              <div className="admin-field-group">
                <label className="admin-field-label">VAGAS DE GARAGEM</label>
                <input
                  type="number"
                  value={formData.parkingSpaces}
                  onChange={(e) => handleChange("parkingSpaces", e.target.value)}
                  className="admin-text-input"
                />
              </div>

              <div className="admin-field-group">
                <label className="admin-field-label">ÁREA CONSTRUÍDA (M²)</label>
                <input
                  type="number"
                  value={formData.builtArea}
                  onChange={(e) => handleChange("builtArea", e.target.value)}
                  className="admin-text-input"
                />
              </div>

              <div className="admin-field-group">
                <label className="admin-field-label">ÁREA DO TERRENO (M²)</label>
                <input
                  type="number"
                  value={formData.landArea}
                  onChange={(e) => handleChange("landArea", e.target.value)}
                  className="admin-text-input"
                />
              </div>
            </div>
          </div>

          {/* Section 8: Comodidades & Lifestyle Tags */}
          <div className="editor-section-card">
            <h2 className="editor-section-title">8. Comodidades & Lifestyle Tags</h2>

            <div className="admin-field-group">
              <label className="admin-field-label">LIFESTYLE TAGS (CRÍTICO PARA LIFESTYLE MATCH)</label>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "0.6rem" }}>
                {AVAILABLE_LIFESTYLE_TAGS.map((tag) => {
                  const isChecked = formData.lifestyleTags.includes(tag.id);
                  return (
                    <label key={tag.id} className="checkbox-custom-item">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleLifestyleTag(tag.id)}
                      />
                      <span>{tag.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="admin-field-group" style={{ marginTop: "1.5rem", borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "1.5rem" }}>
              <label className="admin-field-label">COMODIDADES & DIFERENCIAIS</label>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "0.6rem", marginBottom: "1rem" }}>
                {DEFAULT_AMENITIES.map((amenity) => {
                  const isChecked = formData.amenities.includes(amenity);
                  return (
                    <label key={amenity} className="checkbox-custom-item">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleAmenity(amenity)}
                      />
                      <span>{amenity}</span>
                    </label>
                  );
                })}
              </div>

              <div style={{ display: "flex", gap: "0.5rem" }}>
                <input
                  type="text"
                  placeholder="Adicionar comodidade personalizada..."
                  value={customAmenityInput}
                  onChange={(e) => setCustomAmenityInput(e.target.value)}
                  className="admin-text-input"
                  style={{ flex: 1 }}
                />
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={handleAddCustomAmenity}
                >
                  + ADICIONAR
                </button>
              </div>
            </div>
          </div>

          {/* Section 9: Descrições Editoriais */}
          <div className="editor-section-card">
            <h2 className="editor-section-title">9. Textos Editoriais</h2>

            <div className="admin-field-group">
              <label className="admin-field-label">DESCRIÇÃO CURTA (CARD)</label>
              <textarea
                rows={2}
                value={formData.shortDescription}
                onChange={(e) => handleChange("shortDescription", e.target.value)}
                className="admin-textarea"
              />
            </div>

            <div className="admin-field-group">
              <label className="admin-field-label">DESCRIÇÃO COMPLETA (PÁGINA DO IMÓVEL)</label>
              <textarea
                rows={4}
                value={formData.description}
                onChange={(e) => handleChange("description", e.target.value)}
                className="admin-textarea"
              />
            </div>

            <div className="admin-field-group">
              <label className="admin-field-label">ARQUITETURA (1 ITEM POR LINHA)</label>
              <textarea
                rows={3}
                placeholder="Projeto assinado por escritório premiado&#10;Paisagismo nativo preservado"
                value={formData.architectureText}
                onChange={(e) => handleChange("architectureText", e.target.value)}
                className="admin-textarea"
              />
            </div>

            <div className="admin-field-group">
              <label className="admin-field-label">INTERIORES (1 ITEM POR LINHA)</label>
              <textarea
                rows={3}
                placeholder="Automação Lutron e som ambiente&#10;Marcenaria em nogueira e freijó"
                value={formData.interiorsText}
                onChange={(e) => handleChange("interiorsText", e.target.value)}
                className="admin-textarea"
              />
            </div>
          </div>
        </div>

        {/* Right Column: LIVE PREVIEW & Floating Actions */}
        <div className="editor-sidebar-col">
          {/* Live Preview Card */}
          <div className="editor-section-card" style={{ position: "sticky", top: "90px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3 className="editor-section-title" style={{ border: "none", padding: 0 }}>
                Preview no Site
              </h3>
              <span className="stat-meta">Tempo real</span>
            </div>

            <div style={{ pointerEvents: "none", transform: "scale(0.95)", transformOrigin: "top center" }}>
              <article className="aurea-property-card">
                <div className="property-card-media">
                  <img
                    src={formData.coverImage}
                    alt={formData.title}
                    className="property-card-img"
                  />
                  <div className="property-card-overlay"></div>

                  <div className="property-badges">
                    {formData.status === "RESERVED" && (
                      <span className="badge-item badge-gold">RESERVADO</span>
                    )}
                    {formData.status === "SOLD" && (
                      <span className="badge-item badge-dark">VENDIDO</span>
                    )}
                    {formData.badges.map((b) => (
                      <span
                        key={b.id || b.label}
                        className={`badge-item badge-${(b.style || "gold").toLowerCase()}`}
                      >
                        {b.label}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="property-card-content">
                  <div className="card-header-row">
                    <div className="card-title-block">
                      <h3 className="card-title">{formData.title || "TÍTULO DO IMÓVEL"}</h3>
                      <p className="card-location">
                        {formData.city || "Cidade"}, {formData.state || "UF"}
                      </p>
                    </div>
                    <div className="card-price-block">
                      <span className="card-price">
                        {formData.showPrice === false
                          ? "Valor sob consulta"
                          : formatCurrency(Number(formData.price) || 0)}
                      </span>
                    </div>
                  </div>

                  <div className="card-specs-row">
                    <span>{formatArea(formData.builtArea)}</span>
                    <span className="spec-dot">•</span>
                    <span>{formData.suites} suítes</span>
                    <span className="spec-dot">•</span>
                    <span>{formData.parkingSpaces} vagas</span>
                  </div>
                </div>
              </article>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginTop: "1rem" }}>
              <button
                type="button"
                className="btn-solid-gold"
                style={{ width: "100%" }}
                onClick={() => handleSave()}
              >
                <Save size={15} />
                <span>SALVAR ALTERAÇÕES</span>
              </button>

              <button
                type="button"
                className="btn-secondary"
                style={{ width: "100%" }}
                onClick={() => handleSave(false, "DRAFT")}
              >
                SALVAR COMO RASCUNHO
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
