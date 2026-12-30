export const name="chevrons-up-fill";
export const id="dl_177e9ed5c2ca4bc79b88";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-up/chevrons-up-fill.svg?v=c57b7d9253a3749ff8d70c6f5159494fe0ca8ef4e18899691e766c82ef4972dd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
