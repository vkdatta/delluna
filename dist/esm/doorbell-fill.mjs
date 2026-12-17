export const name="doorbell-fill";
export const id="dl_c5a399d3bf683a2dae05";
export const url=new URL("../icons/smart-home/sensors-detectors/doorbell/doorbell-fill.svg?v=d29641d81b0dbe5f2d94a20e879daf29a919c8831f8fe2d715bad2d43473b98c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
