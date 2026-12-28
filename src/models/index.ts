import mongoose, { Schema, Model } from 'mongoose';

/* ---------------- SiteSettings (Singleton) ---------------- */
const SiteSettingsSchema = new Schema(
  {
    brandName: { type: String, required: true },
    brandSubtitle: { type: String, default: '' },
    logoUrl: { type: String, default: '' },
    hero: {
      badge: String,
      title: String,
      highlightWord: String,
      titleSuffix: String,
      description: String,
      heroImageUrl: String,
      imageBadgeTitle: String,
      imageBadgeMetric: String,
      metrics: [{ value: String, label: String }],
    },
    about: {
      title: String,
      description: String,
      pillars: [{ title: String, text: String }],
    },
    contact: {
      address: String,
      email: String,
      phone: String,
      whatsapp: String,
      workingHours: String,
      coordinates: String,
      mapsUrl: String,
    },
    seo: {
      metaTitle: String,
      metaDescription: String,
    },
  },
  { timestamps: true }
);

/* ---------------- Service ---------------- */
const ServiceSchema = new Schema(
  {
    order: { type: Number, default: 0 },
    code: { type: String, required: true },
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    shortDescription: { type: String, required: true },
    fullDescription: { type: String, required: true },
    materials: { type: String, required: true },
    tolerance: { type: String, required: true },
    scope: { type: String, required: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);
ServiceSchema.index({ isActive: 1, order: 1 });

/* ---------------- Material ---------------- */
const MaterialSchema = new Schema(
  {
    order: { type: Number, default: 0 },
    code: { type: String, required: true },
    name: { type: String, required: true },
    density: { type: String, required: true },
    textureImageUrl: { type: String, default: '' },
    cncScore: { type: Number, min: 0, max: 100, default: 90 },
    description: { type: String, required: true },
    recommendedUses: [{ type: String }],
    finishes: [{ type: String }],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);
MaterialSchema.index({ isActive: 1, order: 1 });

/* ---------------- Project ---------------- */
const ProjectSchema = new Schema(
  {
    order: { type: Number, default: 0 },
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    category: { type: String, required: true },
    categoryLabel: { type: String, required: true },
    location: { type: String, required: true },
    material: { type: String, required: true },
    technique: { type: String, required: true },
    architecturalNote: { type: String, required: true },
    coverImageUrl: { type: String, required: true },
    gallery: [{ type: String }],
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);
ProjectSchema.index({ isActive: 1, category: 1, order: 1 });

/* ---------------- ProcessStep ---------------- */
const ProcessStepSchema = new Schema(
  {
    stepNumber: { type: String, required: true },
    tag: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);
ProcessStepSchema.index({ order: 1 });

/* ---------------- QuoteRequest (Sipariş / Teklif Formu) ---------------- */
const QuoteRequestSchema = new Schema(
  {
    fullName: { type: String, required: true },
    contactInfo: { type: String, required: true },
    serviceId: { type: Schema.Types.ObjectId, ref: 'Service', required: false },
    serviceName: { type: String, required: true },
    materialId: { type: Schema.Types.ObjectId, ref: 'Material', required: false },
    materialName: { type: String, required: true },
    projectScale: { type: String, required: true },
    details: { type: String, required: true },
    status: {
      type: String,
      enum: ['new', 'reviewing', 'quoted', 'completed', 'archived'],
      default: 'new',
    },
    adminNotes: { type: String, default: '' },
  },
  { timestamps: true }
);
QuoteRequestSchema.index({ status: 1, createdAt: -1 });

/* ---------------- User (Admin) ---------------- */
const UserSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String, required: true },
    role: { type: String, default: 'superadmin' },
    tokenVersion: { type: Number, default: 1 },
    lastLoginAt: { type: Date },
  },
  { timestamps: true }
);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const SiteSettings: Model<any> =
  mongoose.models.SiteSettings || mongoose.model('SiteSettings', SiteSettingsSchema);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const Service: Model<any> =
  mongoose.models.Service || mongoose.model('Service', ServiceSchema);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const Material: Model<any> =
  mongoose.models.Material || mongoose.model('Material', MaterialSchema);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const Project: Model<any> =
  mongoose.models.Project || mongoose.model('Project', ProjectSchema);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const ProcessStep: Model<any> =
  mongoose.models.ProcessStep || mongoose.model('ProcessStep', ProcessStepSchema);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const QuoteRequest: Model<any> =
  mongoose.models.QuoteRequest || mongoose.model('QuoteRequest', QuoteRequestSchema);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const User: Model<any> =
  mongoose.models.User || mongoose.model('User', UserSchema);
