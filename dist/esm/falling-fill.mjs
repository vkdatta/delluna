export const name="falling-fill";
export const id="dl_68e580c000beb4b48e5c";
export const url=new URL("../icons/nature/hazards-disasters/falling/falling-fill.svg?v=242ad3ed6a36951281ba6c4c20c9664b67fa255e853a6f0137f4be2481fcc11d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
