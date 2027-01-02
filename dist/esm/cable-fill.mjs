export const name="cable-fill";
export const id="dl_26d3cd2f51d4b89d0042";
export const url=new URL("../icons/devices/peripherals/cable/cable-fill.svg?v=97c54507cdab4d69a57823d72aef8d20355cda59ae99f1824211f0061179c658",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
