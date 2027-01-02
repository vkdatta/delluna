export const name="nest-cam-stand-fill";
export const id="dl_5df9a850001cb3900ae8";
export const url=new URL("../icons/smart-home/nest-devices/nest-cam-stand/nest-cam-stand-fill.svg?v=434453f8ed76d22763b56bc20883098bd4483e555a568a8624898192aaff79c7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
