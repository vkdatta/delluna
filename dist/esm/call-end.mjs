export const name="call-end";
export const id="dl_ad31d62d4240f56b4c81";
export const url=new URL("../icons/communication/calls-contacts/call-end/call-end.svg?v=f6ccc27fee5de551b06559196f89ea9b97bccc18c8ad4537a44a7fa1d60cd33b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
