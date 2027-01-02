export const name="nest-cam-iq-fill";
export const id="dl_bc62af63f71dcd49cfc4";
export const url=new URL("../icons/smart-home/nest-devices/nest-cam-iq/nest-cam-iq-fill.svg?v=74bcdf515f2b0983abf733de99b531697ff84ba77da42d3677c679a34ed509af",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
