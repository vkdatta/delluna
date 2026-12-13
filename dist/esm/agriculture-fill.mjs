export const name="agriculture-fill";
export const id="dl_db3c2216cee20f8b5533";
export const url=new URL("../icons/nature/plants-trees/agriculture/agriculture-fill.svg?v=3483b8ca2c127866bb36fedb4bd7e290503f724dcb10f15e3778ff03053601bc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
