export type NavItem = {
  label: string;
} & (
  | {
      type: 'link';
      href: string;
    }
  | {
      type: 'dropdown';
      items: { href: string; label: string }[];
    }
);

export const navItems: NavItem[] = [
  {
    type: 'link',
    href: '/',
    label: 'Home',
  },
  {
    type: 'link',
    label: 'Features',
    href: '#features',
  },
  {
    type: 'link',
    label: 'FAQ',
    href: '#faq',
  },
  {
    type: 'link',
    label: 'Contact',
    href: '/contact',
  },
];
