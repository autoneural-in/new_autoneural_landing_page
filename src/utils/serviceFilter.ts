export type ServiceCategoryId =
  | 'all'
  | 'ai-automation'
  | 'engineering'
  | 'growth-marketing'
  | 'planning-operations'
  | 'advisory-assurance';

export interface ServiceItem {
  id: string;
  number: string;
  name: string;
  url: string;
  categoryId: Exclude<ServiceCategoryId, 'all'>;
  categoryLabel: string;
  bestFor: string;
  description: string;
  deliverables: string[];
  accent: 'red' | 'blue';
  featured?: boolean;
  iconName: string;
}

export function filterServices(
  services: ServiceItem[],
  category: ServiceCategoryId,
  query: string
): ServiceItem[] {
  const normalizedQuery = query.trim().toLowerCase();
  return services.filter((service) => {
    const matchesCategory = category === 'all' || service.categoryId === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      service.name.toLowerCase().includes(normalizedQuery) ||
      service.description.toLowerCase().includes(normalizedQuery) ||
      service.bestFor.toLowerCase().includes(normalizedQuery) ||
      service.categoryLabel.toLowerCase().includes(normalizedQuery) ||
      service.deliverables.some((d) => d.toLowerCase().includes(normalizedQuery))
    );
  });
}
