export const name="rainbow-cloud";
export const id="dl_a9ef77cb739a4c9ab512";
export const url=new URL("../icons/nature/weather/rainbow-cloud/rainbow-cloud.svg?v=63e81d923818b273c8840444ac63bf8e4e72bddf3022b69fd16fef0485d629a4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
