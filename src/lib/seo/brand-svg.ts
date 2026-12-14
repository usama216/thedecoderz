/**
 * The Lens mark as an SVG string, for places that need an image rather than a
 * React component (share images, generated icons).
 */
export function lensMarkSvg({
  frame = "#F4EFE6",
  lens = "#FF5A2C",
  background,
}: { frame?: string; lens?: string; background?: string } = {}) {
  const bg = background ? `<rect x="14" y="8" width="96" height="104" fill="${background}"/>` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="14 8 96 104">${bg}<defs><mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="120" height="120"><rect width="120" height="120" fill="#fff"/><path d="M68 72 L98 102" stroke="#000" stroke-width="22" stroke-linecap="round"/></mask></defs><path d="M22 16 H58 A44 44 0 0 1 58 104 H22 Z" fill="none" stroke="${frame}" stroke-width="12" stroke-linejoin="round" mask="url(#m)"/><circle cx="54" cy="58" r="18" fill="none" stroke="${lens}" stroke-width="9"/><path d="M68 72 L98 102" stroke="${lens}" stroke-width="11" stroke-linecap="round"/><path d="M46 50 A11 11 0 0 1 58 46" fill="none" stroke="${frame}" stroke-width="3.5" stroke-linecap="round"/></svg>`;
}

export function svgDataUri(svg: string) {
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}
