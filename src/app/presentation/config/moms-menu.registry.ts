/**
 * MOMS specification v0.2 (March 11, 2026), Section 3 — menu structure and titles.
 * URL slugs are derived from requirement refs (e.g. 3.1.1 → 3-1-1).
 */

export interface MomsMenuItem {
  momsRef: string;
  slug: string;
  title: string;
  groupId: string;
  groupLabel: string;
  /** When set, sidebar links here instead of `/ops/:slug` (dedicated feature routes). */
  route?: string[];
}

export interface MomsMenuGroup {
  id: string;
  label: string;
  items: MomsMenuItem[];
}

function refToSlug(ref: string): string {
  return ref.replace(/\./g, '-');
}

/** MOMS refs that have real pages in `app.routes` (not the generic `ops/:refSlug` placeholder). */
const DEDICATED_ROUTES: Partial<Record<string, string[]>> = {
  '3.2.1': ['reconnaissance', 'application'],
  '3.2.2': ['reconnaissance', 'approval'],
};

/** [Requirement ref, title] tuples grouped per MOMS §3.x */
const RAW: { id: string; label: string; entries: [string, string][] }[] = [
  {
    id: 'portal-registration',
    label: 'Portal Registration',
    entries: [
      ['3.1.1', 'Cadaster Portal Registration'],
      ['3.1.2', 'Cadaster Portal Registration Approval'],
      ['3.1.3', 'Update Profile and License Details'],
      ['3.1.4', 'Approval of Updated Profile and License Details'],
    ],
  },
  {
    id: 'reconnaissance',
    label: 'Reconnaissance',
    entries: [
      ['3.2.1', 'Reconnaissance License Application'],
      ['3.2.2', 'Reconnaissance License Approval'],
    ],
  },
  {
    id: 'exploration',
    label: 'Exploration',
    entries: [
      ['3.3.1', 'Exploration License Application'],
      ['3.3.2', 'Exploration License Approval'],
      ['3.3.3', 'Exploration License Renewal Application'],
      ['3.3.4', 'Exploration License Renewal Approval'],
    ],
  },
  {
    id: 'artisanal-mining',
    label: 'Artisanal Mining',
    entries: [
      ['3.4.1', 'Artisanal Mining License Application'],
      ['3.4.2', 'Artisanal Mining License Approval'],
      ['3.4.3', 'Artisanal Mining License Renewal Application'],
      ['3.4.4', 'Artisanal Mining License Renewal Approval'],
    ],
  },
  {
    id: 'small-scale-mining',
    label: 'Small-scale Mining',
    entries: [
      ['3.5.1', 'Small-scale Mining License Application'],
      ['3.5.2', 'Small-scale Mining License Approval'],
      ['3.5.3', 'Small-scale Mining License Renewal Application'],
      ['3.5.4', 'Small-scale Mining License Renewal Approval'],
      ['3.5.5', 'Small-scale Mining License Management'],
    ],
  },
  {
    id: 'large-scale-mining',
    label: 'Large-scale Mining',
    entries: [
      ['3.6.1', 'Large-scale Mining License Application'],
      ['3.6.2', 'Large-scale Mining License Approval'],
      ['3.6.3', 'Large-scale Mining License Renewal Application'],
      ['3.6.4', 'Large-scale Mining License Renewal Approval'],
      ['3.6.5', 'Large-scale Mining License Management'],
    ],
  },
  {
    id: 'processing-license',
    label: 'Processing License',
    entries: [
      ['3.7.1', 'Processing License Application'],
      ['3.7.2', 'Processing License Approval'],
      ['3.7.3', 'Processing License Renewal Application'],
      ['3.7.4', 'Processing License Renewal Approval'],
    ],
  },
  {
    id: 'license-transfer',
    label: 'License Transfer',
    entries: [
      ['3.8.1', 'License Transfer Application'],
      ['3.8.2', 'License Transfer Approval'],
    ],
  },
  {
    id: 'retention',
    label: 'Retention',
    entries: [
      ['3.9.1', 'Retention License Application'],
      ['3.9.2', 'Retention License Approval'],
      ['3.9.3', 'Retention License Renewal Application'],
      ['3.9.4', 'Retention License Renewal Approval'],
    ],
  },
  {
    id: 'closure-reclamation',
    label: 'Closure and Reclamation',
    entries: [
      ['3.10.1', 'Mine Closure and Reclamation Application'],
      ['3.10.2', 'Mine Closure and Reclamation Approval'],
      ['3.10.3', 'License Surrender Application'],
      ['3.10.4', 'License Surrender Approval'],
      ['3.10.5', 'License Termination/Revocation Management'],
      ['3.10.6', 'License Area Relinquishment Application'],
      ['3.10.7', 'License Area Relinquishment Approval'],
    ],
  },
  {
    id: 'operational-reporting',
    label: 'Operational Reporting & Follow-up',
    entries: [
      ['3.11.1', 'Annual Exploration Report Submission'],
      ['3.11.2', 'Annual Exploration Report Approval'],
      ['3.11.3', 'Exploration License Reporting Period Follow-up and Reminder'],
      ['3.11.4', 'Exploration License Renewal Follow-up and Reminder'],
      ['3.11.5', 'Annual Work Program Submission'],
      ['3.11.6', 'Annual Work Program Approval'],
      ['3.11.7', 'View Submitted Reports and Licensing Documents'],
      ['3.11.8', 'Upload and Update Compliance Report'],
      ['3.11.9', 'Uploaded and Updated Compliance Report Approval'],
      ['3.11.10', 'Mining License Quarter Performance Report Submission'],
      ['3.11.11', 'Mining License Quarter Performance Report Approval'],
      ['3.11.12', 'Mining License Reporting Period Follow-up and Reminder'],
      ['3.11.13', 'Mining License Renewal Follow-up and Reminder'],
      ['3.11.14', 'Processing License Quarter Performance Report Submission'],
      ['3.11.15', 'Processing License Quarter Performance Report Approval'],
      ['3.11.16', 'License Work Program Modification Application'],
      ['3.11.17', 'License Work Program Modification Approval'],
    ],
  },
  {
    id: 'administrative-support',
    label: 'Administrative Support',
    entries: [
      ['3.12.1', 'Visa Support Request'],
      ['3.12.2', 'Visa Support Provision'],
      ['3.12.3', 'New/renewal Work Permit Support Request'],
      ['3.12.4', 'New/renewal Work Permit Support Provision'],
    ],
  },
  {
    id: 'license-extension',
    label: 'License Extension',
    entries: [
      ['3.13.1', 'License Period Extension (force majeure) Application'],
      ['3.13.2', 'License Period Extension (force majeure) Approval'],
      ['3.13.3', 'License Area Extension Application'],
      ['3.13.4', 'License Area Extension Approval'],
    ],
  },
  {
    id: 'competence-certification',
    label: 'Competence Certification',
    entries: [
      ['3.14.1', 'Certificate of Professional Competency Application'],
      ['3.14.2', 'Certificate of Professional Competency Approval'],
      ['3.14.3', 'Certificate of Technical Competency Application'],
      ['3.14.4', 'Certificate of Technical Competency Approval'],
      ['3.14.5', 'Mineral Exporter Certificate of Competence Application'],
      ['3.14.6', 'Mineral Exporter Certificate of Competence Approval'],
      ['3.14.7', 'Mineral Export Certificate of Competence Renewal Application'],
      ['3.14.8', 'Mineral Export Certificate of Competence Renewal Approval'],
      ['3.14.9', 'Mineral Exporter Certificate of Competence Termination Application'],
      ['3.14.10', 'Mineral Exporter Certificate of Competence Termination Approval'],
      ['3.14.11', 'Mineral Exporter Certificate of Competence Suspension'],
      ['3.14.12', 'Mineral Exporter Certificate of Competence Cancellation'],
    ],
  },
  {
    id: 'land-lease',
    label: 'Land Lease',
    entries: [
      ['3.15.1', 'Land Lease Payment'],
      ['3.15.2', 'Land Lease Payment Approval'],
    ],
  },
  {
    id: 'production',
    label: 'Production',
    entries: [['3.17.1', 'Production Data Tracking']],
  },
  {
    id: 'royalty',
    label: 'Royalty',
    entries: [
      ['3.18.1', 'Royalty Collection'],
      ['3.18.2', 'Royalty Distribution'],
    ],
  },
  {
    id: 'community-fund',
    label: 'Community Fund',
    entries: [
      ['3.19.1', 'Community Fund Collection'],
      ['3.19.2', 'Community Fund Distribution'],
    ],
  },
  {
    id: 'csr',
    label: 'Corporate Social Responsibility',
    entries: [
      ['3.20.1', 'Job Creation Data Management'],
      ['3.20.2', 'Acknowledging Corporate Social Responsibility (CSR) Activities'],
      ['3.20.3', 'Managing Corporate Social Responsibility (CSR)'],
    ],
  },
  {
    id: 'sales',
    label: 'Sales',
    entries: [['3.21.1', 'Mineral Sales']],
  },
  {
    id: 'environmental-assessment',
    label: 'Environmental Assessment',
    entries: [['3.22.1', 'Environmental Assessment Maintenance']],
  },
  {
    id: 'reports-analytics',
    label: 'Reports and Analytics',
    entries: [
      ['3.23.1', 'Online Chat Service'],
      ['3.23.2', 'Generate Standard Reports'],
      ['3.23.3', 'Dashboard Data Analytics'],
    ],
  },
];

export const MOMS_MENU_GROUPS: MomsMenuGroup[] = RAW.map((g) => ({
  id: g.id,
  label: g.label,
  items: g.entries.map(([ref, title]) => ({
    momsRef: ref,
    slug: refToSlug(ref),
    title,
    groupId: g.id,
    groupLabel: g.label,
    route: DEDICATED_ROUTES[ref],
  })),
}));

export const MOMS_MENU_BY_SLUG: Record<string, MomsMenuItem> = Object.fromEntries(
  MOMS_MENU_GROUPS.flatMap((gr) => gr.items.map((it) => [it.slug, it]))
);

export function getMomsMenuItemBySlug(slug: string | null): MomsMenuItem | undefined {
  if (!slug) {
    return undefined;
  }
  return MOMS_MENU_BY_SLUG[slug];
}

/** Which sidebar item slug is active for the current router URL (`/ops/...` or a dedicated `item.route`). */
export function menuSlugForRouterPath(routerUrl: string): string | null {
  const clean = routerUrl.split('?')[0].split('#')[0];
  for (const gr of MOMS_MENU_GROUPS) {
    for (const it of gr.items) {
      if (it.route?.length) {
        const prefix = '/' + it.route.join('/');
        if (clean === prefix || clean.startsWith(prefix + '/')) {
          return it.slug;
        }
      }
    }
  }
  const m = clean.match(/^\/ops\/([^/]+)/);
  return m?.[1] ?? null;
}
