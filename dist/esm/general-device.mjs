export const name="general-device";
export const id="dl_cb863694a71e9a6e4005";
export const url=new URL("../icons/devices/computers/general-device/general-device.svg?v=8cb4fd953d26e730aec99e145fb56eb04486fb742602e7c191b2bcc01479ca52",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
