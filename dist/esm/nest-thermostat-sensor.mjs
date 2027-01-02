export const name="nest-thermostat-sensor";
export const id="dl_5d59943c6db15c94e903";
export const url=new URL("../icons/smart-home/nest-devices/nest-thermostat-sensor/nest-thermostat-sensor.svg?v=a30faaecdbe9e931a643321c7886b42a57c739b1daf9eccf48f3b07dfdf7d9a4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
