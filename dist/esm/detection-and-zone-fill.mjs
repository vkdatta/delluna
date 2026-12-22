export const name="detection-and-zone-fill";
export const id="dl_582c817a965b97b99119";
export const url=new URL("../icons/smart-home/sensors-detectors/detection-and-zone/detection-and-zone-fill.svg?v=81e3f5fbe503ab73f784aef51074fedbbdfcb733c4592e517837407964bc7ce9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
