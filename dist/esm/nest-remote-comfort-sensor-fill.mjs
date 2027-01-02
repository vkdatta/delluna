export const name="nest-remote-comfort-sensor-fill";
export const id="dl_e9c35970e52680f4214b";
export const url=new URL("../icons/smart-home/nest-devices/nest-remote-comfort-sensor/nest-remote-comfort-sensor-fill.svg?v=bf352197b7ff18dad6738d55bbac43fac562fb36a40f902d0dce7bc15a2213ef",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
