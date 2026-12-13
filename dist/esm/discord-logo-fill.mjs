export const name="discord-logo-fill";
export const id="dl_afe2623dfab14955bc5d";
export const url=new URL("../icons/brands/logos/discord-logo/discord-logo-fill.svg?v=2a7b2d1a0c1d8bc53a54cf8d9c9b70c890455d90d4260b62e79ff640a7e5a610",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
