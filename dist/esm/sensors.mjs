export const name="sensors";
export const id="dl_d61381992df10a7bd545";
export const url=new URL("../icons/smart-home/sensors-detectors/sensors/sensors.svg?v=eea5fec154adf720f76c68905c78f6904dc6dd97b4c94e41f1a54df59e2c0f36",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
