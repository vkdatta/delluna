export const name="shelf-auto-hide-fill";
export const id="dl_35f128a225a7385dc95e";
export const url=new URL("../icons/ui/layout-panels/shelf-auto-hide/shelf-auto-hide-fill.svg?v=ebec6b1e34a22fea9dcaa758df7be439846f68199030146d7a70e21b687dbe6b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
