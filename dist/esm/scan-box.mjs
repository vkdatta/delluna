export const name="scan-box";
export const id="dl_8d651e66c35c4cd18929";
export const url=new URL("../icons/devices/scanning/scan-box/scan-box.svg?v=1ca51c3b70b977de72bc59fe8ab58fd2cd5aa5a7794d50e13092600e5ba0306d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
