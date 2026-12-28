import { z } from 'zod';

export const quoteRequestSchema = z.object({
  fullName: z.string().trim().min(2, 'Ad Soyad en az 2 karakter olmalıdır').max(120),
  contactInfo: z.string().trim().min(5, 'Geçerli bir telefon veya e-posta giriniz').max(120),
  serviceId: z.string().optional(),
  serviceName: z.string().trim().min(1, 'Lütfen bir hizmet seçiniz').max(120),
  materialId: z.string().optional(),
  materialName: z.string().trim().min(1, 'Lütfen bir malzeme seçiniz').max(120),
  projectScale: z.string().trim().min(1, 'Proje ölçeğini seçiniz').max(80),
  details: z.string().trim().min(10, 'Lütfen talebiniz hakkında kısa bilgi veriniz').max(3000),
  website: z.string().max(0).optional(), // Honeypot alanı
});

export const serviceSchema = z.object({
  order: z.number().int().min(0).default(0),
  code: z.string().trim().min(1).max(20),
  name: z.string().trim().min(2).max(120),
  slug: z.string().trim().min(2).max(140),
  shortDescription: z.string().trim().min(5).max(400),
  fullDescription: z.string().trim().min(10).max(2500),
  materials: z.string().trim().min(2).max(300),
  tolerance: z.string().trim().min(2).max(200),
  scope: z.string().trim().min(2).max(400),
  isActive: z.boolean().default(true),
});

export const materialSchema = z.object({
  order: z.number().int().min(0).default(0),
  code: z.string().trim().min(2).max(40),
  name: z.string().trim().min(2).max(120),
  density: z.string().trim().min(2).max(100),
  textureImageUrl: z.string().trim().default(''),
  cncScore: z.number().int().min(0).max(100),
  description: z.string().trim().min(10).max(1500),
  recommendedUses: z.array(z.string().trim().min(1)).default([]),
  finishes: z.array(z.string().trim().min(1)).default([]),
  isActive: z.boolean().default(true),
});

export const projectSchema = z.object({
  order: z.number().int().min(0).default(0),
  title: z.string().trim().min(2).max(160),
  slug: z.string().trim().min(2).max(160),
  category: z.string().trim().min(1).max(60),
  categoryLabel: z.string().trim().min(1).max(80),
  location: z.string().trim().min(2).max(120),
  material: z.string().trim().min(2).max(160),
  technique: z.string().trim().min(2).max(160),
  architecturalNote: z.string().trim().min(5).max(2000),
  coverImageUrl: z.string().trim().min(1),
  gallery: z.array(z.string().trim()).default([]),
  isFeatured: z.boolean().default(false),
  isActive: z.boolean().default(true),
});

export const processStepSchema = z.object({
  stepNumber: z.string().trim().min(2).max(30),
  tag: z.string().trim().min(2).max(40),
  title: z.string().trim().min(2).max(120),
  description: z.string().trim().min(5).max(600),
  order: z.number().int().min(0).default(0),
});

export const quoteStatusSchema = z.object({
  status: z.enum(['new', 'reviewing', 'quoted', 'completed', 'archived']),
  adminNotes: z.string().max(2000).optional(),
});

export const loginSchema = z.object({
  email: z.string().email('Geçerli bir e-posta giriniz'),
  password: z.string().min(6, 'Şifre en az 6 karakter olmalıdır'),
});

export type QuoteRequestInput = z.infer<typeof quoteRequestSchema>;
export type ServiceInput = z.infer<typeof serviceSchema>;
export type MaterialInput = z.infer<typeof materialSchema>;
export type ProjectInput = z.infer<typeof projectSchema>;
export type ProcessStepInput = z.infer<typeof processStepSchema>;
