export const name="segment-fill";
export const id="dl_710883a59eefaf0ae196";
export const url=new URL("../icons/ui/layout-panels/segment/segment-fill.svg?v=926fbb56f4ca62fa4a4226ee94a34821130e0ed81e3b55906e1529df809225b9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
