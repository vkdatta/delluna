export const name="weekend-fill";
export const id="dl_d1b8ca9f0c715128f8c1";
export const url=new URL("../icons/smart-home/doors-windows-furniture/weekend/weekend-fill.svg?v=01d544ac139ad56a5038a422d77d9ba58a373b12e224e0c421d12803ee59fc2a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
