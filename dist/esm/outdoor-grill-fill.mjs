export const name="outdoor-grill-fill";
export const id="dl_c8a22392386e044a00da";
export const url=new URL("../icons/nature/plants-trees/outdoor-grill/outdoor-grill-fill.svg?v=5a86242862d2e38c22034e7eff763770a4483ef8a8d909a75a50a3f24016d031",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
