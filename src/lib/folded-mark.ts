/**
 * Geometry of the Parsian IT "P" mark, traced from public/logo.png.
 *
 * The mark is three folded ribbons. They are shared by the static SVG
 * (FoldedMark) and the WebGL scene (FoldedMarkScene) so both always draw
 * the same shape. Coordinates are in a 200 × 260 box, y pointing down.
 * Painting order is back → front: stem, diagonal, top bar.
 */

export type RibbonId = 'stem' | 'diagonal' | 'bar';

export interface Ribbon {
  id: RibbonId;
  /** polygon points, clockwise, y-down */
  points: [number, number][];
  /** brand colour (from Brand Kit v4) and a darker fold shade */
  color: string;
  shade: string;
  light: string;
  /** direction the ribbon slides in from during assembly (unit-ish, y-down) */
  from: [number, number];
}

export const MARK_BOX = { width: 200, height: 260 } as const;

export const RIBBONS: Ribbon[] = [
  {
    id: 'stem',
    points: [[22, 108], [70, 82], [70, 252], [22, 222]],
    color: '#e85d2f',
    shade: '#b8401a',
    light: '#ff9a5c',
    from: [-0.25, 1],
  },
  {
    id: 'diagonal',
    points: [[126, 96], [166, 120], [24, 218], [22, 168]],
    color: '#802392',
    shade: '#4a1356',
    light: '#a54cb8',
    from: [-1, 0.55],
  },
  {
    id: 'bar',
    points: [[15, 18], [98, 18], [166, 64], [166, 120], [126, 96]],
    color: '#00c9a7',
    shade: '#00957d',
    light: '#45e6cb',
    from: [1, -0.7],
  },
];

export function ribbonPath(points: [number, number][]): string {
  return `M${points.map(([x, y]) => `${x},${y}`).join(' L')} Z`;
}
