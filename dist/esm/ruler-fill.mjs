export const name="ruler-fill";
export const id="dl_fcc24afd6cc9459685d6";
export const url=new URL("../icons/tools-energy/hand-tools/ruler/ruler-fill.svg?v=db6f94d692808befdc0abcfdc5de604da80e7a3530bd781d2376d053f1257cc6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
