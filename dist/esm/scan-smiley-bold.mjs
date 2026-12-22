export const name="scan-smiley-bold";
export const id="dl_0f2763f47732a306cc48";
export const url=new URL("../icons/devices/scanning/scan-smiley/scan-smiley-bold.svg?v=24a004f3d9b5b7fbf178dda7bcef990d40c01cf18beb0d69d8ddb1b8d7746048",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
