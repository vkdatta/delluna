export const name="device-mobile-slash-fill";
export const id="dl_e99dc20109ca4b1fbcc5";
export const url=new URL("../icons/mobile/phone/device-mobile-slash/device-mobile-slash-fill.svg?v=df79ce54d0bb72f9f90f26b6bc4d5efa7fd0384bcf56d7a2c5730679bf96f791",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
