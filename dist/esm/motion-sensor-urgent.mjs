export const name="motion-sensor-urgent";
export const id="dl_3113f500ab78017be0bb";
export const url=new URL("../icons/smart-home/sensors-detectors/motion-sensor-urgent/motion-sensor-urgent.svg?v=e626acda440a2c78e375a103a22b666206bf7148842eb1da1d182080d50a0890",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
