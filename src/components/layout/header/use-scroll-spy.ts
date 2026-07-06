import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export function useScrollSpy() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    if (pathname !== '/') {
      setActiveSection('');
      return;
    }

    if (window.location.hash) {
      setActiveSection(window.location.hash);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id === 'hero' ? '' : `#${entry.target.id}`);
          }
        });
      },
      {
        rootMargin: '-40% 0px -40% 0px',
      }
    );

    const sections = ['hero', 'features', 'faq'];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (pathname === '/') {
      if (href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
          window.history.pushState(null, '', href);
          setActiveSection(href);
        }
      } else if (href === '/') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        window.history.pushState(null, '', '/');
        setActiveSection('');
      }
    }
  };

  const isActive = (href: string) => {
    if (pathname !== '/') {
      return pathname === href;
    }
    if (href === '/') return activeSection === '';
    return activeSection === href;
  };

  return { isActive, handleLinkClick };
}
