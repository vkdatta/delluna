export const name="computer-arrow-up-fill";
export const id="dl_e4bc6d8924f7ef6fab53";
export const url=new URL("../icons/devices/computers/computer-arrow-up/computer-arrow-up-fill.svg?v=60ced1a62e0c6b0765869fc6097bba78b882b8056230aaa4ee064148446ee76c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
