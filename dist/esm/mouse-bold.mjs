export const name="mouse-bold";
export const id="dl_626f5c93924a4208b0d0";
export const url=new URL("../icons/devices/computers/mouse/mouse-bold.svg?v=ead722a8d65b0e8d82715c6f971b11b40bbaf3ba3d33066a5c26ae96caa5fca7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
