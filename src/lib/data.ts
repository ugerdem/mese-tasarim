import { unstable_cache } from 'next/cache';
import { connectDB } from './db';
import {
  SiteSettings,
  Service,
  Material,
  Project,
  ProcessStep,
} from '@/models';
import {
  DEFAULT_SITE_SETTINGS,
  DEFAULT_SERVICES,
  DEFAULT_MATERIALS,
  DEFAULT_PROJECTS,
  DEFAULT_PROCESS_STEPS,
} from './default-data';

export interface HomeData {
  settings: typeof DEFAULT_SITE_SETTINGS & { _id?: string };
  services: Array<(typeof DEFAULT_SERVICES)[number] & { _id: string }>;
  materials: Array<(typeof DEFAULT_MATERIALS)[number] & { _id: string }>;
  projects: Array<(typeof DEFAULT_PROJECTS)[number] & { _id: string }>;
  processSteps: Array<(typeof DEFAULT_PROCESS_STEPS)[number] & { _id: string }>;
  usingFallback: boolean;
}

function getFallbackHomeData(): HomeData {
  return {
    settings: DEFAULT_SITE_SETTINGS,
    services: DEFAULT_SERVICES.map((s, i) => ({ ...s, _id: `fallback-srv-${i}` })),
    materials: DEFAULT_MATERIALS.map((m, i) => ({ ...m, _id: `fallback-mat-${i}` })),
    projects: DEFAULT_PROJECTS.map((p, i) => ({ ...p, _id: `fallback-prj-${i}` })),
    processSteps: DEFAULT_PROCESS_STEPS.map((st, i) => ({ ...st, _id: `fallback-stp-${i}` })),
    usingFallback: true,
  };
}

async function fetchHomeDataFromDB(): Promise<HomeData> {
  try {
    const conn = await connectDB();
    if (!conn) return getFallbackHomeData();

    const [settings, services, materials, projects, processSteps] = await Promise.all([
      SiteSettings.findOne().lean(),
      Service.find({ isActive: true }).sort({ order: 1 }).lean(),
      Material.find({ isActive: true }).sort({ order: 1 }).lean(),
      Project.find({ isActive: true }).sort({ order: 1 }).lean(),
      ProcessStep.find().sort({ order: 1 }).lean(),
    ]);

    if (!settings && services.length === 0) {
      return getFallbackHomeData();
    }

    return JSON.parse(
      JSON.stringify({
        settings: settings || DEFAULT_SITE_SETTINGS,
        services: services.length > 0 ? services : getFallbackHomeData().services,
        materials: materials.length > 0 ? materials : getFallbackHomeData().materials,
        projects: projects.length > 0 ? projects : getFallbackHomeData().projects,
        processSteps: processSteps.length > 0 ? processSteps : getFallbackHomeData().processSteps,
        usingFallback: false,
      })
    );
  } catch (err) {
    console.error('[getHomeData] DB error, falling back to default data:', err);
    return getFallbackHomeData();
  }
}

export const getHomeData = unstable_cache(fetchHomeDataFromDB, ['public-home-data'], {
  revalidate: 60,
  tags: ['home'],
});
