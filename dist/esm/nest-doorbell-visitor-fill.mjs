export const name="nest-doorbell-visitor-fill";
export const id="dl_0936fff3d2959a5eb9c5";
export const url=new URL("../icons/smart-home/nest-devices/nest-doorbell-visitor/nest-doorbell-visitor-fill.svg?v=0c11f7b82ed820e7faa0cf78933f4a0812c26e95bf8f89d49ff22911448269f8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
