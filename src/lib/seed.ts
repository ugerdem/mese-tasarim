import bcrypt from 'bcryptjs';
import { connectDB } from './db';
import {
  SiteSettings,
  Service,
  Material,
  Project,
  ProcessStep,
  User,
} from '../models';
import {
  DEFAULT_SITE_SETTINGS,
  DEFAULT_SERVICES,
  DEFAULT_MATERIALS,
  DEFAULT_PROJECTS,
  DEFAULT_PROCESS_STEPS,
} from './default-data';

async function seed() {
  const conn = await connectDB();
  if (!conn) {
    console.error('HATA: MONGODB_URI tanımlı değil. .env.local dosyasını kontrol edin.');
    process.exit(1);
  }

  console.log('MongoDB bağlantısı başarılı. Başlangıç verileri yükleniyor...');

  const existingSettings = await SiteSettings.findOne();
  if (!existingSettings) {
    await SiteSettings.create(DEFAULT_SITE_SETTINGS);
    console.log('✓ SiteSettings oluşturuldu');
  }

  if ((await Service.countDocuments()) === 0) {
    await Service.insertMany(DEFAULT_SERVICES);
    console.log(`✓ ${DEFAULT_SERVICES.length} hizmet eklendi`);
  }

  if ((await Material.countDocuments()) === 0) {
    await Material.insertMany(DEFAULT_MATERIALS);
    console.log(`✓ ${DEFAULT_MATERIALS.length} malzeme eklendi`);
  }

  if ((await Project.countDocuments()) === 0) {
    await Project.insertMany(DEFAULT_PROJECTS);
    console.log(`✓ ${DEFAULT_PROJECTS.length} proje eklendi`);
  }

  if ((await ProcessStep.countDocuments()) === 0) {
    await ProcessStep.insertMany(DEFAULT_PROCESS_STEPS);
    console.log(`✓ ${DEFAULT_PROCESS_STEPS.length} süreç adımı eklendi`);
  }

  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@meseahsaptasarim.com').toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'MeseAdmin2026!';
  const existingAdmin = await User.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    await User.create({
      name: 'Yönetici',
      email: adminEmail,
      passwordHash,
      role: 'superadmin',
      tokenVersion: 1,
    });
    console.log(`✓ Admin hesabı oluşturuldu (${adminEmail})`);
  }

  console.log('Seed tamamlandı.');
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed hatası:', err);
  process.exit(1);
});
