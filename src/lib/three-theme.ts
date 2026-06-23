import * as THREE from 'three';

function readCssColor(name: string, fallback: string): THREE.Color {
  if (typeof document === 'undefined') return new THREE.Color(fallback);
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return new THREE.Color(value || fallback);
}

export function getScenePalette() {
  const isLight = document.documentElement.classList.contains('light');
  return {
    primary: readCssColor('--color-primary', isLight ? '#7C3AED' : '#A78BFA'),
    secondary: readCssColor('--color-secondary', isLight ? '#6D28D9' : '#7C3AED'),
    accent: readCssColor('--color-accent', isLight ? '#A78BFA' : '#C4B5FD'),
    fog: '#171626',
    isLight,
  };
}
