import type { CSSProperties } from 'react';

interface AppLogoProps {
  className?: string;
  alt?: string;
  style?: CSSProperties;
  forceTheme?: 'dark' | 'light';
  variant?: 'login' | 'sidebar' | 'icon';
}

export function AppLogo({ className, alt = 'Acelera Genial CRM', style, variant = 'login' }: AppLogoProps) {
  const assets = {
    login: '/AceleraGenial/logo-avatar.png',
    sidebar: '/AceleraGenial/logo-avatar.png',
    icon: '/AceleraGenial/logo-avatar.png',
  };

  return (
    <img
      src={assets[variant]}
      alt={alt}
      className={`acelera-genial-logo ${className ?? ''}`}
      style={{ objectFit: 'contain' as const, ...style }}
    />
  );
}
