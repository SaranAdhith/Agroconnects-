// One iPhone frame, drawn once and laid over every screen. The screen is 390 x 844 with 55px corners.
export const FRAME = { w: 426, h: 874, x: 18, y: 15, sw: 390, sh: 844 };
const rr = (x, y, w, h, r) => `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}z`;
export function frameSVG() {
  const { w, h, x, y, sw, sh } = FRAME, hole = rr(x, y, sw, sh, 55);
  const keys = [[0, 172, 34], [0, 236, 64], [0, 316, 64], [420, 262, 104]].map(([kx, ky, kh]) => `<rect x="${kx}" y="${ky}" width="6" height="${kh}" rx="2" fill="#6F7774"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${keys}<path fill-rule="evenodd" fill="#8D9592" d="${rr(3, 0, 420, 874, 70)}${hole}"/><path fill-rule="evenodd" fill="#C3CAC6" d="${rr(4, 1, 418, 872, 69)}${rr(5.2, 2.2, 415.6, 869.6, 67.8)}"/><path fill-rule="evenodd" fill="#060A09" d="${rr(7, 4, 412, 866, 66)}${hole}"/><rect x="151" y="26" width="124" height="36" rx="18" fill="#060A09"/><circle cx="256" cy="44" r="6.500" fill="#101B22"/><circle cx="256" cy="44" r="2.800" fill="#1D3346"/></svg>`;
}
export const frameURL = () => `url("data:image/svg+xml,${encodeURIComponent(frameSVG())}")`;
