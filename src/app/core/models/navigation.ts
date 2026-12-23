export type DocsNavIcon =
  | 'overview'
  | 'problem'
  | 'architecture'
  | 'table'
  | 'simulations'
  | 'faq'
  | 'methodology';

export interface NavItem {
  id: string;
  label: string;
  icon: DocsNavIcon;
}

export interface NavGroup {
  group: string;
  items: NavItem[];
}

export interface DocsSidebarNavContent {
  productTitle: string;
  versionBadge: string;
  groups: NavGroup[];
  backLink: {
    label: string;
    route: string;
  };
  contactButtonLabel: string;
}
