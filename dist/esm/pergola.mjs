export const name="pergola";
export const id="dl_b7f557cc72f5bfe13f8c";
export const url=new URL("../icons/maps-places/buildings/pergola/pergola.svg?v=6f1e8db33414c6dbe648a2e6a122189b6f28f0e743c9dbd335729d9c8f1b5528",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
