export const name="usb_off-fill";
export const id="dl_940a4231447ac5a84da4";
export const url=new URL("../icons/mobile/connectivity/usb_off/usb_off-fill.svg?v=22effec813b1a6fa3387b3360e584aed6d333f316ef72303053f99d11b4e4cd1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
