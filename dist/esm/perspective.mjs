export const name="perspective";
export const id="dl_1a87bd5760614e3f9a52";
export const url=new URL("../icons/drawing-design/color-effects/perspective/perspective.svg?v=96df7ed9d06e992fbfd3ea98932485e1e9729294e3dc3d1df271b528c16cdd92",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
