export const name="branding-watermark";
export const id="dl_1a8e3d6e26d122a203f8";
export const url=new URL("../icons/ui/layout-panels/branding-watermark/branding-watermark.svg?v=30e9a779b75948a46e57da3d3034b55fa74ae1e1114f99c40ac0ecc32c715b62",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
