export const name="nest-remote-comfort-sensor";
export const id="dl_5acd813a00d6a444099f";
export const url=new URL("../icons/smart-home/nest-devices/nest-remote-comfort-sensor/nest-remote-comfort-sensor.svg?v=04f5abff0347298a44c87b9bd66704a9ac37efdb0d2c5e4b230ed75219cb0e89",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
