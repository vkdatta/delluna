export const name="cloud-snow-duotone";
export const id="dl_1364c59225e14335a27b";
export const url=new URL("../icons/nature/weather/cloud-snow/cloud-snow-duotone.svg?v=538d41a27d912d5a133d0b9b5073b807fe905f11cb51987b4baf4fb5a929df61",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
