export const name="nest-cam-outdoor";
export const id="dl_a6efa63e4ee2c6e77e0f";
export const url=new URL("../icons/smart-home/nest-devices/nest-cam-outdoor/nest-cam-outdoor.svg?v=4db16be848bc278650bfb9556cbcce3d207c8c97594c2177fcb8921d355b9320",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
