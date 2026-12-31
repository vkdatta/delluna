export const name="dew-point-fill";
export const id="dl_364caccf75e95974c5d0";
export const url=new URL("../icons/media/photography-camera/dew-point/dew-point-fill.svg?v=40237c1fb92fe0b07000d9d0d90d1ff97c3771cac18f33af48a3e7f90a44606f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
