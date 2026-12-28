import mongoose, { Schema, Model } from 'mongoose';

const EbatRowSchema = new Schema(
  {
    malzeme: { type: String, default: '' },
    pvc: { type: String, default: '' },
    boy1: { type: String, default: '' },
    en1: { type: String, default: '' },
    adet: { type: Number, default: 0 },
    boy2: { type: String, default: '' },
    en2: { type: String, default: '' },
    pvcBoy1: { type: Boolean, default: false },
    pvcBoy2: { type: Boolean, default: false },
    pvcEn1: { type: Boolean, default: false },
    pvcEn2: { type: Boolean, default: false },
  },
  { _id: false }
);

const EbatlamaFormSchema = new Schema(
  {
    formNo: { type: String, required: true, unique: true, index: true },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    firma: { type: String, required: true, trim: true },
    telefon: { type: String, required: true, trim: true },
    yetkili: { type: String, required: true, trim: true },
    adres: { type: String, default: '', trim: true },
    formTarihi: { type: Date, default: Date.now },
    pvcSecim: { type: [String], default: [] },
    rows: {
      type: [EbatRowSchema],
      default: () => Array.from({ length: 44 }, () => ({})),
    },
    durum: {
      type: String,
      enum: ['ilk_girildi', 'isleme_alindi', 'tamamlandi'],
      default: 'ilk_girildi',
      index: true,
    },
    durumGecmisi: [
      {
        durum: String,
        tarih: { type: Date, default: Date.now },
        aciklama: { type: String, default: '' },
      },
    ],
    notlar: { type: String, default: '' },
  },
  { timestamps: true }
);

const EbatlamaSettingSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, index: true },
    values: { type: [String], default: [] },
  },
  { timestamps: true }
);

const CounterSchema = new Schema({
  _id: String,
  seq: { type: Number, default: 0 },
});

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const EbatlamaForm: Model<any> =
  mongoose.models.Form || mongoose.model('Form', EbatlamaFormSchema);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const EbatlamaSetting: Model<any> =
  mongoose.models.Setting || mongoose.model('Setting', EbatlamaSettingSchema);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const Counter: Model<any> =
  mongoose.models.Counter || mongoose.model('Counter', CounterSchema);

export const EBATLAMA_SETTING_DEFAULTS: Record<string, string[]> = {
  pvc_tipleri: ['0.40mm PVC', '0.80mm PVC', '2mm PVC'],
  malzeme_tipleri: ['MDFLAM', 'SUNTALAM', 'Masif Panel'],
};

export async function getSettingValues(key: 'pvc_tipleri' | 'malzeme_tipleri'): Promise<string[]> {
  let doc = await EbatlamaSetting.findOne({ key });
  if (!doc) {
    doc = await EbatlamaSetting.findOneAndUpdate(
      { key },
      { $setOnInsert: { key, values: EBATLAMA_SETTING_DEFAULTS[key] || [] } },
      { new: true, upsert: true }
    );
  }
  return doc.values || [];
}

export async function generateFormNo(): Promise<string> {
  const timeZone = process.env.FORM_TIMEZONE || 'Europe/Istanbul';
  const now = new Date();
  let dateKey: string;
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(now);
    const get = (t: string) => parts.find((p) => p.type === t)?.value || '';
    dateKey = `${get('year')}${get('month')}${get('day')}`;
  } catch {
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    dateKey = `${yyyy}${mm}${dd}`;
  }

  const result = await Counter.findByIdAndUpdate(
    dateKey,
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );
  const seq = String(result.seq).padStart(4, '0');
  return `MT-${dateKey}-${seq}`;
}
