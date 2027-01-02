export const name="sensor-window-fill";
export const id="dl_bbab22a438b1be0e2fcc";
export const url=new URL("../icons/smart-home/sensors-detectors/sensor-window/sensor-window-fill.svg?v=c2878fee4cfe7fae7b00c789aa04381961ba1ab9677a602ab2e7ed1b2d62a3dd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
