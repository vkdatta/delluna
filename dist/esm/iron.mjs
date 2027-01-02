export const name="iron";
export const id="dl_b1d8b5fb52b0e4ed4de1";
export const url=new URL("../icons/smart-home/appliances-kitchen/iron/iron.svg?v=3cc918416a11ff531296e349e39c41c2e0bcbe3bebfce7b0f0c2e70f9fae9683",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
