export const name="shades-closed";
export const id="dl_1a1d9f9051005804cdb8";
export const url=new URL("../icons/smart-home/doors-windows-furniture/shades-closed/shades-closed.svg?v=b7f90199cd2f38733fd388428a271c7e6deb43083950de70339a7e29d3786af2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
