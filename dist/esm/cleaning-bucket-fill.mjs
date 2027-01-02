export const name="cleaning-bucket-fill";
export const id="dl_107dd467e7672813c76d";
export const url=new URL("../icons/smart-home/appliances-kitchen/cleaning-bucket/cleaning-bucket-fill.svg?v=424b07602c34ae69d7c866c49dd3a0e49cf96da4c2751a4ca50042b02807c635",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
