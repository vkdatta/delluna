export const name="air-freshener-fill";
export const id="dl_9f49eb3a7f6bd5def920";
export const url=new URL("../icons/smart-home/climate-hvac/air-freshener/air-freshener-fill.svg?v=6203aef8c46b85db665b40f8b9e53c906086d9fde2362b64f735f585d7e3da17",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
