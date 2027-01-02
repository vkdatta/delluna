export const name="temple-hindu-fill";
export const id="dl_914def5c86ba1791fc87";
export const url=new URL("../icons/maps-places/buildings/temple-hindu/temple-hindu-fill.svg?v=f21601f62b03d9c9d90d372eeb67728078288207c7cfbf478b8e63f298e1bf76",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
