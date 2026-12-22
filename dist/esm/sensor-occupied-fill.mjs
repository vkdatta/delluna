export const name="sensor-occupied-fill";
export const id="dl_26c2b2df81f6e9e1e5b9";
export const url=new URL("../icons/smart-home/sensors-detectors/sensor-occupied/sensor-occupied-fill.svg?v=dd1fe2bcf033d884c1abf06b37306b257240111ca90c799e3a2502f717bfdc6a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
