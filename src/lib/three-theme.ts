import * as THREE from 'three';
import { BRAND } from '@/lib/brand';

function readCssColor(name: string, fallback: string): THREE.Color {
  if (typeof document === 'undefined') return new THREE.Color(fallback);
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return new THREE.Color(value || fallback);
}

export function getScenePalette() {
  const isLight = document.documentElement.classList.contains('light');
  return {
    primary: readCssColor('--color-primary', isLight ? BRAND.purple : BRAND.teal),
    secondary: readCssColor('--color-secondary', isLight ? BRAND.teal : BRAND.purple),
    accent: readCssColor('--color-accent', BRAND.orange),
    fog: BRAND.dark,
    isLight,
  };
}
