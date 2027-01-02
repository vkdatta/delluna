export const name="ice-skating-fill";
export const id="dl_dc8d1759bbf7367a2a0c";
export const url=new URL("../icons/leisure/sports/ice-skating/ice-skating-fill.svg?v=cb853789dad9bc9fb83f681ff1e0aecd5e369a2da88b39eb2b0a6e7e0cd3bc70",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
