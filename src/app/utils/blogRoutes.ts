export const blogSlugs = [
  'microsoft-365-outage-email-continuity',
  'access-archived-email-microsoft-365-outage',
  'how-to-open-eml-file',
  'm3c-quantum-transactional-email',
  'trove-m365-email-archiving',
  'upgrade-to-officeconnect',
  'ssl-certificate-errors-dotnet',
  'email-infrastructure-guide',
  'why-email-infrastructure-is-not-just-another-server',
  'choosing-email-delivery-stack',
  'double-opt-in',
  'free-esp',
  'avoid-gmail-spam',
  'email-accounts-expire',
  'gmail-spam-reasons',
  'warming-email-list',
  'big-data-strategies',
  'shun-purchasing-list',
  'gmail-tabs-impact',
  'bulk-mail-best-practices',
  'unsubscribe-mistakes',
  'why-spam-folder',
  'deliverability-best-practices',
  'extend-outlook-storage-microsoft-365',
  'find-oldest-gmail-emails',
  'email-deliverability-best-practices',
  'avoid-spam-filters',
  'build-email-list',
  //'avoid-spam-filters-email-marketing',
  'microsoft-365-vs-google-workspace',
] as const;

export type BlogSlug = typeof blogSlugs[number];

export function getBlogRoute(slug: string): string {
  return `/blog/${slug}/`;
}
