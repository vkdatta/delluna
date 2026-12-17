export const name="device-mobile-fill";
export const id="dl_165831da0c704573b698";
export const url=new URL("../icons/mobile/phone/device-mobile/device-mobile-fill.svg?v=cec802e8cbe698b5bdf604770c770e4431f24ad879d441937fc6120b8b29ff28",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
