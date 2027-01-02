export const name="door-open-2";
export const id="dl_81856af8aabc38b88d0b";
export const url=new URL("../icons/smart-home/doors-windows-furniture/door_open/door-open-2/door-open-2.svg?v=d263f05b71ea130b4f88d33dbb73b56d5aa3d4c5da053716d25e5f70b211b938",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
