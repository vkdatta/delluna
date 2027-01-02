export const name="data-usage-fill";
export const id="dl_75d4426e0c6e17b97952";
export const url=new URL("../icons/development/code/data-usage/data-usage-fill.svg?v=10d247920f846ee1b2e8511ea1f9735b57da735f2b2ebfb36fa1e7e7ed61943e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
