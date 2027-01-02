export const name="detector-status-fill";
export const id="dl_e6643d1a8c7a10f726f6";
export const url=new URL("../icons/smart-home/sensors-detectors/detector-status/detector-status-fill.svg?v=a5ed2bf85c8525e699a2f2743ff7ac3c80dbe65c4c4b285d02d53e750f9170df",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
