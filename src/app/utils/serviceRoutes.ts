/**
 * Service Route Mapping Utility
 * 
 * Maps internal service IDs to public /service/* URLs
 * All services are nested under /service/ for clean URL structure
 */

export interface ServiceRouteMap {
  id: string;
  name: string;
  route: string;
  legacyRoute: string;
}

export interface ResourceRouteMap {
  id: string;
  name: string;
  route: string;
  legacyRoute: string;
}

export const serviceRoutes: ServiceRouteMap[] = [
  { id: 'microsoft365', name: 'Microsoft 365', route: 'service/microsoft365', legacyRoute: 'microsoft365' },
  { id: 'googleworkspace', name: 'Google Workspace', route: 'service/google-workspace', legacyRoute: 'googleworkspace' },
  { id: 'officeconnect', name: 'OfficeConnect', route: 'service/officeconnect', legacyRoute: 'officeconnect' },
  { id: 'smarthybrid', name: 'SmartHybrid', route: 'service/smarthybrid', legacyRoute: 'smarthybrid' },
  { id: 'spamfence', name: 'SpamFence', route: 'service/spamfence', legacyRoute: 'spamfence' },
  { id: 'wafence', name: 'WAFence', route: 'service/wafence', legacyRoute: 'wafence' },
  { id: 'dlp', name: 'Data Loss Prevention', route: 'service/data-loss-prevention', legacyRoute: 'dlp' },
  { id: 'esigner', name: 'eSigner.NET', route: 'service/esigner-net', legacyRoute: 'esigner' },
  { id: 'm3c', name: 'M3C Quantum', route: 'service/m3c-quantum', legacyRoute: 'm3c' },
  { id: 'promo', name: 'M3C Promo', route: 'service/m3c-promo', legacyRoute: 'promo' },
  { id: 'trove', name: 'Trove', route: 'service/trove', legacyRoute: 'trove' },
  { id: 'trovem365', name: 'Trove.M365', route: 'service/trove-m365', legacyRoute: 'trovem365' },
  { id: 'flexcloud', name: 'FlexCloud Platform', route: 'service/flexcloud-platform', legacyRoute: 'flexcloud' },
  { id: 'dnssync', name: 'DNSSync', route: 'service/dnssync', legacyRoute: 'dnssync' },
];

export const resourceRoutes: ResourceRouteMap[] = [
  { id: 'blog', name: 'Blog', route: 'blog', legacyRoute: 'resource/blog' },
  { id: 'documentation', name: 'Documentation', route: 'resource/documentation', legacyRoute: 'documentation' },
  { id: 'supportcenter', name: 'Support Center', route: 'resource/support-center', legacyRoute: 'supportcenter' },
  { id: 'emailarchitecture', name: 'Email Architecture', route: 'resource/email-architecture', legacyRoute: 'emailarchitecture' },
  { id: 'emailarchitecturedocs', name: 'Architecture Docs', route: 'resource/email-architecture-docs', legacyRoute: 'emailarchitecturedocs' },
  { id: 'quickfinder', name: 'Quick Finder', route: 'resource/quick-finder', legacyRoute: 'quickfinder' },
];

/**
 * Get the public route for a service ID
 * @param serviceId - Internal service identifier
 * @returns Public /service/* route
 */
export function getServiceRoute(serviceId: string): string {
  const service = serviceRoutes.find(r => r.id === serviceId);
  return service ? service.route : serviceId;
}

/**
 * Get the public route for a resource ID
 * @param resourceId - Internal resource identifier
 * @returns Public /resource/* route
 */
export function getResourceRoute(resourceId: string): string {
  const resource = resourceRoutes.find(r => r.id === resourceId);
  return resource ? resource.route : resourceId;
}

/**
 * Get service details by ID
 * @param serviceId - Internal service identifier
 * @returns Service details or null
 */
export function getServiceById(serviceId: string): ServiceRouteMap | null {
  return serviceRoutes.find(r => r.id === serviceId) || null;
}

/**
 * Get resource details by ID
 * @param resourceId - Internal resource identifier
 * @returns Resource details or null
 */
export function getResourceById(resourceId: string): ResourceRouteMap | null {
  return resourceRoutes.find(r => r.id === resourceId) || null;
}

/**
 * Get the service ID from any route (new or legacy)
 * @param route - Any service route
 * @returns Internal service ID or null
 */
export function getServiceIdFromRoute(route: string): string | null {
  const cleanRoute = route.startsWith('/') ? route.substring(1) : route;
  
  const service = serviceRoutes.find(
    r => r.route === cleanRoute || r.legacyRoute === cleanRoute
  );
  
  return service ? service.id : null;
}

/**
 * Get the resource ID from any route (new or legacy)
 * @param route - Any resource route
 * @returns Internal resource ID or null
 */
export function getResourceIdFromRoute(route: string): string | null {
  const cleanRoute = route.startsWith('/') ? route.substring(1) : route;
  
  const resource = resourceRoutes.find(
    r => r.route === cleanRoute || r.legacyRoute === cleanRoute
  );
  
  return resource ? resource.id : null;
}

/**
 * Check if a route is a service route (new or legacy)
 * @param route - Route to check
 * @returns True if route is a service route
 */
export function isServiceRoute(route: string): boolean {
  const cleanRoute = route.startsWith('/') ? route.substring(1) : route;
  return serviceRoutes.some(
    r => r.route === cleanRoute || r.legacyRoute === cleanRoute
  );
}

/**
 * Check if a route is a resource route (new or legacy)
 * @param route - Route to check
 * @returns True if route is a resource route
 */
export function isResourceRoute(route: string): boolean {
  const cleanRoute = route.startsWith('/') ? route.substring(1) : route;
  return resourceRoutes.some(
    r => r.route === cleanRoute || r.legacyRoute === cleanRoute
  );
}

/**
 * Get breadcrumb items for a service
 * @param serviceId - Internal service identifier
 * @returns Breadcrumb items array
 */
export function getServiceBreadcrumbs(serviceId: string): Array<{ label: string; href?: string }> {
  const service = getServiceById(serviceId);
  
  if (!service) {
    return [{ label: 'Home', href: '' }];
  }
  
  return [
    { label: 'Home', href: '' },
    { label: 'Services', href: 'solutions' },
    { label: service.name }
  ];
}

/**
 * Get breadcrumb items for a resource
 * @param resourceId - Internal resource identifier
 * @returns Breadcrumb items array
 */
export function getResourceBreadcrumbs(resourceId: string): Array<{ label: string; href?: string }> {
  const resource = getResourceById(resourceId);
  
  if (!resource) {
    return [{ label: 'Home', href: '' }];
  }
  
  return [
    { label: 'Home', href: '' },
    { label: 'Resources' },
    { label: resource.name }
  ];
}
